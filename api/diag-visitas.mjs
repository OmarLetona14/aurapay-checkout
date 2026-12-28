// TEMPORAL: solo para la vista previa. Compara variantes de consulta a Web Analytics.
const BASE = 'https://api.vercel.com/v1/query/web-analytics/visits/';
const H = 3600e3, D = 24 * H;

export async function GET() {
  if (process.env.VERCEL_ENV === 'production') return new Response(null, { status: 404 });
  const now = Date.now();
  const hoy = Math.floor((now - 6 * H) / D) * D + 6 * H;
  const iso = (t) => new Date(t).toISOString();
  const s = iso(hoy), u = iso(now), sem = iso(hoy - 6 * D);
  const casos = {
    count_sin_until: ['count', { since: s }],
    count_until_ahora: ['count', { since: s, until: u }],
    count_until_manana: ['count', { since: s, until: iso(now + D) }],
    count_ms: ['count', { since: hoy, until: now }],
    count_total: ['count', {}],
    agg_hora: ['aggregate', { since: s, until: u, by: 'hour', limit: 100 }],
    agg_hora_semana: ['aggregate', { since: sem, until: u, by: 'hour', limit: 100 }],
    agg_dia: ['aggregate', { since: sem, until: u, by: 'day' }],
    agg_env: ['aggregate', { since: s, until: u, by: 'environment' }],
    agg_env_futuro: ['aggregate', { since: s, until: iso(now + H), by: 'environment' }],
    // Ventana que termina antes de las visitas de hoy: debe dar 0 si respeta la hora.
    agg_env_control: ['aggregate', { since: s, until: iso(hoy + 6 * H), by: 'environment' }],
    agg_hora_env: ['aggregate', { since: s, until: u, by: 'hour,environment' }],
  };
  const out = { ahora: u };
  for (const [k, [ruta, p]] of Object.entries(casos)) {
    const q = new URLSearchParams({ projectId: process.env.VERCEL_PROJECT_ID, ...p });
    if (process.env.VERCEL_TEAM_ID) q.set('teamId', process.env.VERCEL_TEAM_ID.trim());
    try {
      const r = await fetch(`${BASE}${ruta}?${q}`, {
        headers: { Authorization: `Bearer ${process.env.VERCEL_ANALYTICS_TOKEN?.trim()}` },
        signal: AbortSignal.timeout(8000),
      });
      const j = await r.json();
      const { since, until, groupBy } = j.query ?? {};
      const data = Array.isArray(j.data)
        ? { filas: j.data.length, primera: j.data[0], ultima: j.data.at(-1), conVistas: j.data.filter((x) => x.pageviews) }
        : j.data;
      out[k] = { http: r.status, since, until, groupBy, data, error: j.error?.code };
    } catch (e) {
      out[k] = { fallo: e?.name };
    }
  }
  return Response.json(out, { headers: { 'Cache-Control': 'private, no-store' } });
}
