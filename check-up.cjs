const bases = ['http://127.0.0.1:4321', 'http://localhost:4321'];
const routes = ['/', '/blog', '/catalog/printer-x1', '/usecases/serialization', '/projects', '/team', '/privacy', '/404.html'];

(async () => {
  for (const base of bases) {
    for (const u of routes) {
      try {
        const r = await fetch(base + u, { signal: AbortSignal.timeout(20000) });
        const body = await r.text();
        const ok = r.status === 200 && body.includes('DioElectronic');
        console.log((ok ? 'OK  ' : 'FAIL') + ' ' + r.status + '  ' + base + u);
      } catch (e) {
        console.log('ОШИБКА ' + base + u + ' → ' + e.message);
      }
    }
    console.log('---');
  }
})();
