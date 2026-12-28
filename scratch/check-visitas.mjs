// Pruebas de /api/visitas con la API de Vercel simulada.
// Uso: node --test scratch/check-visitas.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

const TOKEN = 'token-falso-de-prueba';
const NULOS = { visitantes: null, vistas: null };
let n = 0;

async function preparar(t, { ahora = '2026-12-28T19:09:00Z', env = {}, api }) {
  for (const k of ['VERCEL_ANALYTICS_TOKEN', 'VERCEL_PROJECT_ID', 'VERCEL_TEAM_ID']) delete process.env[k];
  Object.assign(process.env, env);
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse(ahora) });
  const llamadas = [];
  const logs = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    llamadas.push({ url: new URL(url), init });
    return api(new URL(url), llamadas.length);
  });
  for (const m of ['error', 'warn', 'log']) t.mock.method(console, m, (...a) => logs.push(a.join(' ')));
  const { GET } = await import(`../api/visitas.mjs?n=${n++}`);
  return { GET, llamadas, logs };
}
const ENV = { VERCEL_ANALYTICS_TOKEN: TOKEN, VERCEL_PROJECT_ID: 'prj_prueba' };
const ok = (url) => {
  const since = url.searchParams.get('since');
  const semana = Date.parse(url.searchParams.get('until')) - Date.parse(since) > 2 * 864e5;
  return Response.json({ version: 1, query: { since }, data: [{ environment: 'production', ...(semana ? { pageviews: 90, visitors: 40 } : { pageviews: 12, visitors: 7 }) }] });
};

test('caso correcto: forma, fechas, autorización y caché', async (t) => {
  const { GET, llamadas, logs } = await preparar(t, { env: ENV, api: ok });
  const res = await GET();
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.equal(res.headers.get('cache-control'), 'public, max-age=0, s-maxage=300');
  assert.deepEqual(await res.json(), {
    hoy: { visitantes: 7, vistas: 12 },
    semana: { visitantes: 40, vistas: 90 },
    actualizado: '2026-12-28T19:09:00.000Z',
  });
  assert.deepEqual(llamadas.map((l) => l.url.searchParams.get('since')), ['2026-12-28T06:00:00.000Z', '2026-12-22T06:00:00.000Z']);
  assert.equal(llamadas[0].url.pathname, '/v1/query/web-analytics/visits/aggregate');
  assert.equal(llamadas[0].url.searchParams.get('by'), 'environment');
  assert.equal(llamadas[0].init.headers.Authorization, `Bearer ${TOKEN}`);
  assert.equal(llamadas[0].url.searchParams.has('teamId'), false);
  assert.equal(logs.length, 0);
  t.mock.timers.tick(299_000);
  assert.equal((await GET()).headers.get('cache-control'), 'public, max-age=0, s-maxage=1');
  assert.equal(llamadas.length, 2);
  t.mock.timers.tick(1_000);
  await GET();
  assert.equal(llamadas.length, 4);
});

test('medianoche de Guatemala: 05:59Z es ayer y 06:00Z es hoy', async (t) => {
  const a = await preparar(t, { ahora: '2026-12-29T05:59:59Z', env: ENV, api: ok });
  await a.GET();
  assert.equal(a.llamadas[0].url.searchParams.get('since'), '2026-12-28T06:00:00.000Z');
  t.mock.timers.tick(301_000);
  await a.GET();
  assert.equal(a.llamadas[2].url.searchParams.get('since'), '2026-12-29T06:00:00.000Z');
});

test('envía teamId si existe y conserva los ceros reales', async (t) => {
  const { GET, llamadas } = await preparar(t, { env: { ...ENV, VERCEL_TEAM_ID: 'team_prueba' }, api: (u) => Response.json({ data: [], query: { since: u.searchParams.get('since') } }) });
  assert.deepEqual((await (await GET()).json()).hoy, { visitantes: 0, vistas: 0 });
  assert.equal(llamadas[0].url.searchParams.get('teamId'), 'team_prueba');
});

for (const falta of ['VERCEL_ANALYTICS_TOKEN', 'VERCEL_PROJECT_ID']) {
  test(`sin ${falta}: 200 con null y sin llamar a Vercel`, async (t) => {
    const env = { ...ENV };
    delete env[falta];
    const { GET, llamadas, logs } = await preparar(t, { env, api: ok });
    const res = await GET();
    const cuerpo = await res.json();
    assert.equal(res.status, 200);
    assert.deepEqual([cuerpo.hoy, cuerpo.semana], [NULOS, NULOS]);
    assert.equal(llamadas.length, 0);
    assert.equal(logs.length, 1);
  });
}

const fallas = {
  'HTTP 401': () => Response.json({ error: { message: TOKEN } }, { status: 401 }),
  'HTTP 503': () => new Response('x', { status: 503 }),
  'red caída': () => { throw new TypeError('fetch failed'); },
  'JSON inválido': () => new Response('<html>'),
  'formato inesperado': (u) => Response.json({ data: [{ pageviews: null }], query: { since: u.searchParams.get('since') } }),
  'inicio redondeado al día UTC': (u) => Response.json({ data: [{ pageviews: 5, visitors: 5 }], query: { since: u.searchParams.get('since').slice(0, 10) + 'T00:00:00.000Z' } }),
};
for (const [nombre, api] of Object.entries(fallas)) {
  test(`error de Vercel (${nombre}): 200 con null, sin filtrar datos`, async (t) => {
    const { GET, logs } = await preparar(t, { env: ENV, api });
    const res = await GET();
    const texto = await res.text();
    const cuerpo = JSON.parse(texto);
    assert.equal(res.status, 200);
    assert.deepEqual([cuerpo.hoy, cuerpo.semana], [NULOS, NULOS]);
    assert.equal(logs.length, 2);
    assert.ok(!(texto + logs.join()).includes(TOKEN));
    assert.ok(!(texto + logs.join()).includes('prj_prueba'));
  });
}

test('peticiones simultáneas comparten una sola consulta', async (t) => {
  const { GET, llamadas } = await preparar(t, { env: ENV, api: ok });
  await Promise.all([GET(), GET(), GET()]);
  assert.equal(llamadas.length, 2);
});

test('token mal pegado (salto de línea interno): no aparece en los logs', async (t) => {
  const malo = 'secreto\npartido';
  const { GET, logs } = await preparar(t, {
    env: { ...ENV, VERCEL_ANALYTICS_TOKEN: malo },
    api: () => new Response(null, { headers: { Authorization: `Bearer ${malo}` } }),
  });
  assert.deepEqual((await (await GET()).json()).hoy, NULOS);
  assert.ok(!logs.join().includes('secreto'));
});
