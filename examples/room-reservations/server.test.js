const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const server = require('./server');

test('serves the room directory and its assets, and rejects unknown paths', async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const page = await fetch(base);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Rooms &amp; availability/);
  const script = await fetch(`${base}/app.js`);
  assert.match(script.headers.get('content-type'), /javascript/);
  assert.match(await script.text(), /The Study/);
  assert.equal((await fetch(`${base}/missing`)).status, 404);
});
after(() => server.close());
