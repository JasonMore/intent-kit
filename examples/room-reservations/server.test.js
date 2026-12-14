const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');
const dir = mkdtempSync(path.join(os.tmpdir(), 'rooms-'));
const db = path.join(dir, 'test.sqlite');
const processes = [];
async function start() {
  const port = await new Promise(resolve => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); }); });
  const child = spawn(process.execPath, ['server.js'], { cwd: __dirname, env: { ...process.env, PORT: String(port), RESERVATIONS_DB: db }, stdio: ['ignore', 'pipe', 'pipe'] }); processes.push(child);
  await new Promise((resolve, reject) => { child.stdout.once('data', resolve); child.once('exit', () => reject(new Error('Server exited'))); });
  return `http://127.0.0.1:${port}`;
}
const post = (base, data) => fetch(base + '/api/reservations', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
test('reservations persist, validate intervals, and serialize conflicts across servers', async () => {
  const a = await start(), b = await start();
  assert.equal((await fetch(a)).status, 200);
  const slot = { room: 'study', date: '2030-05-10', start: 600, end: 660 };
  assert.equal((await post(a, { ...slot, room: 'commons', start: 555, end: 570 })).status, 201);
  assert.equal((await post(a, { ...slot, room: 'commons', start: 570, end: 585 })).status, 201);
  assert.equal((await post(a, { ...slot, room: 'commons', start: 560, end: 570 })).status, 400);
  const responses = await Promise.all([post(a, slot), post(b, slot)]);
  assert.deepEqual(responses.map(r => r.status).sort(), [201, 409]);
  assert.equal((await post(a, { ...slot, start: 660, end: 690 })).status, 201);
  assert.equal((await post(a, { ...slot, start: 630, end: 690 })).status, 409);
  assert.equal((await post(a, { ...slot, room: 'studio' })).status, 201);
  assert.equal((await post(a, { ...slot, date: '2030-02-30' })).status, 400);
  assert.equal((await post(a, { ...slot, start: 660, end: 600 })).status, 400);
  assert.equal((await post(a, { ...slot, start: 601 })).status, 400);
  await Promise.all(processes.splice(0).map(child => new Promise(resolve => { child.once('exit', resolve); child.kill(); })));
  const restarted = await start();
  const saved = await (await fetch(restarted + '/api/reservations?date=2030-05-10')).json();
  assert.equal(saved.length, 5);
  assert.equal((await post(restarted, slot)).status, 409);
});
after(async () => { await Promise.all(processes.map(child => new Promise(resolve => { child.once('exit', resolve); child.kill(); }))); rmSync(dir, { recursive: true, force: true }); });
