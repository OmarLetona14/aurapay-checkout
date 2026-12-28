// GET /api/visitas: totales públicos de visitas para el widget de iPhone.
// Solo expone conteos agregados. No recibe la petición a propósito: ningún
// parámetro del usuario puede cambiar la consulta.
// Docs: https://vercel.com/docs/rest-api/web-analytics/aggregates-page-views

const API_URL = 'https://api.vercel.com/v1/query/web-analytics/visits/aggregate';
const CACHE_MS = 5 * 60 * 1000;
const TIMEOUT_MS = 8000;
const DIA_MS = 24 * 60 * 60 * 1000;
// America/Guatemala es UTC-6 todo el año (sin horario de verano).
const GUATEMALA_MS = 6 * 60 * 60 * 1000;

class ErrorVisitas extends Error {}

const SIN_DATOS = { visitantes: null, vistas: null };

// La caché del CDN distingue por query string; esta evita que alguien agote
// la API de Vercel pidiendo /api/visitas?x=1, ?x=2, etc.
let cache = null;
let enCurso = null;

function inicioDeHoy(ahora) {
  return Math.floor((ahora - GUATEMALA_MS) / DIA_MS) * DIA_MS + GUATEMALA_MS;
}

function esConteo(n) {
  return Number.isFinite(n) && n >= 0;
}

async function contar(nombre, desde, hasta, { token, projectId, teamId }) {
  try {
    const since = new Date(desde).toISOString();
    const params = new URLSearchParams({
      projectId,
      since,
      until: new Date(hasta).toISOString(),
      // visits/count redondea las fechas al día UTC y deja fuera el día en curso;
      // visits/aggregate respeta la hora. Por defecto solo incluye producción, así
      // que "environment" da una sola fila con los visitantes sin duplicar.
      by: 'environment',
    });
    if (teamId) params.set('teamId', teamId);

    const res = await fetch(`${API_URL}?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new ErrorVisitas(`Vercel respondió HTTP ${res.status}`);

    const { data, query } = await res.json();
    // Si Vercel usó otro inicio, el total no corresponde al periodo: mejor null.
    if (Date.parse(query?.since) !== desde) {
      throw new ErrorVisitas(`se pidió since=${since} y Vercel usó ${query?.since}`);
    }
    if (!Array.isArray(data) || data.length > 1) {
      throw new ErrorVisitas('formato de respuesta inesperado');
    }
    // Sin filas significa que no hubo visitas en el periodo: es un cero real.
    const { visitors, pageviews } = data[0] ?? { visitors: 0, pageviews: 0 };
    if (!esConteo(visitors) || !esConteo(pageviews)) {
      throw new ErrorVisitas('formato de respuesta inesperado');
    }
    return { visitantes: visitors, vistas: pageviews };
  } catch (error) {
    // Los mensajes ajenos no se registran: el de un encabezado inválido incluye el token.
    const motivo = error instanceof ErrorVisitas ? error.message : error?.cause?.code ?? error?.name;
    console.error(`[visitas] ${nombre}: ${motivo}`);
    return { ...SIN_DATOS };
  }
}

async function consultar() {
  const ahora = Date.now();
  const config = {
    token: process.env.VERCEL_ANALYTICS_TOKEN?.trim(),
    projectId: process.env.VERCEL_PROJECT_ID?.trim(),
    teamId: process.env.VERCEL_TEAM_ID?.trim(),
  };

  let hoy = { ...SIN_DATOS };
  let semana = { ...SIN_DATOS };
  if (!config.token || !config.projectId) {
    console.error('[visitas] falta VERCEL_ANALYTICS_TOKEN o VERCEL_PROJECT_ID');
  } else {
    const inicio = inicioDeHoy(ahora);
    // La semana se consulta aparte: sumar visitantes por día duplicaría personas.
    [hoy, semana] = await Promise.all([
      contar('hoy', inicio, ahora, config),
      contar('semana', inicio - 6 * DIA_MS, ahora, config),
    ]);
  }
  return { hoy, semana, actualizado: new Date(ahora).toISOString() };
}

export async function GET() {
  if (!cache || Date.now() >= cache.vence) {
    enCurso ??= consultar()
      .then((cuerpo) => {
        cache = { cuerpo, vence: Date.now() + CACHE_MS };
      })
      .finally(() => {
        enCurso = null;
      });
    await enCurso;
  }
  // El CDN guarda solo lo que le queda de vida, para no pasar de 5 minutos.
  const restante = Math.max(1, Math.ceil((cache.vence - Date.now()) / 1000));
  return Response.json(cache.cuerpo, {
    headers: { 'Cache-Control': `public, max-age=0, s-maxage=${restante}` },
  });
}
