const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const rooms = ['study', 'studio', 'commons'];
const files = { '/': ['index.html', 'text/html; charset=utf-8'], '/app.js': ['app.js', 'text/javascript; charset=utf-8'], '/style.css': ['style.css', 'text/css; charset=utf-8'] };
const db = new DatabaseSync(process.env.RESERVATIONS_DB || path.join(__dirname, 'reservations.sqlite'));
db.exec('PRAGMA busy_timeout = 5000; CREATE TABLE IF NOT EXISTS reservations (id INTEGER PRIMARY KEY, room TEXT NOT NULL, date TEXT NOT NULL, start INTEGER NOT NULL, end INTEGER NOT NULL)');
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value + 'T00:00:00Z')) && new Date(value + 'T00:00:00Z').toISOString().slice(0, 10) === value;
const json = (res, status, body) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/reservations' && req.method === 'GET') {
    const date = url.searchParams.get('date');
    if (!validDate(date)) return json(res, 400, { error: 'Choose a valid date.' });
    return json(res, 200, db.prepare('SELECT id, room, date, start, end FROM reservations WHERE date = ? ORDER BY start').all(date));
  }
  if (url.pathname === '/api/reservations' && req.method === 'POST') {
    let body = '';
    try {
      for await (const chunk of req) { body += chunk; if (body.length > 4096) return json(res, 413, { error: 'Request too large.' }); }
      const data = JSON.parse(body);
      if (!data || !rooms.includes(data.room) || !validDate(data.date) || !Number.isInteger(data.start) || !Number.isInteger(data.end) || data.start < 540 || data.end > 1020 || data.start >= data.end || data.start % 30 || data.end % 30) return json(res, 400, { error: 'Choose a room, valid date and a time between 9 AM and 5 PM in 30-minute increments.' });
      db.exec('BEGIN IMMEDIATE');
      try {
        if (data.end - data.start < 30) { db.exec('ROLLBACK'); return json(res, 400, { error: 'Reservations must last at least 30 minutes.' }); }
        const conflict = db.prepare('SELECT 1 FROM reservations WHERE room = ? AND date = ? AND start < ? AND end > ? LIMIT 1').get(data.room, data.date, data.end, data.start);
        if (conflict) { db.exec('ROLLBACK'); return json(res, 409, { error: 'That room is already reserved during this time.' }); }
        const result = db.prepare('INSERT INTO reservations (room, date, start, end) VALUES (?, ?, ?, ?)').run(data.room, data.date, data.start, data.end);
        db.exec('COMMIT');
        return json(res, 201, { id: Number(result.lastInsertRowid), ...data });
      } catch (error) { db.exec('ROLLBACK'); throw error; }
    } catch (error) {
      if (error instanceof SyntaxError) return json(res, 400, { error: 'Invalid request.' });
      console.error(error); return json(res, 500, { error: 'Unable to save reservation.' });
    }
  }
  const file = files[url.pathname];
  if (!file || !['GET', 'HEAD'].includes(req.method)) return res.writeHead(404).end('Not found');
  fs.readFile(path.join(__dirname, 'public', file[0]), (error, data) => {
    if (error) return res.writeHead(500).end('Unable to load page');
    res.writeHead(200, { 'Content-Type': file[1] }); res.end(req.method === 'HEAD' ? undefined : data);
  });
});
if (require.main === module) server.listen(process.env.PORT || 3000, '0.0.0.0', () => console.log(`Room reservations running on port ${process.env.PORT || 3000}`));
module.exports = server;
