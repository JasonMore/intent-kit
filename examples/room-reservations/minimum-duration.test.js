const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { mkdtempSync, rmSync } = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const dir = mkdtempSync(path.join(os.tmpdir(), 'room-minimum-'));
process.env.RESERVATIONS_DB = path.join(dir, 'reservations.sqlite');
const server = require('./server');
test('requires at least 30 minutes', async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const reserve = (start, end) => fetch(`${base}/api/reservations`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ room: 'study', date: '2030-06-01', start, end }) });
  const short = await reserve(540, 555);
  assert.equal(short.status, 400);
  assert.equal((await reserve(540, 570)).status, 201);
  assert.equal((await reserve(570, 630)).status, 201);
});
after(async () => { await new Promise(resolve => server.close(resolve)); rmSync(dir, { recursive: true, force: true }); });
