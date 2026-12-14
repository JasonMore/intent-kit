const rooms = [
  { id: 'study', name: 'The Study', detail: 'A quiet space for focused conversations.', capacity: 4, features: 'Display · Whiteboard' },
  { id: 'studio', name: 'The Studio', detail: 'A little more room to think out loud.', capacity: 8, features: 'Display · Video conferencing' },
  { id: 'commons', name: 'The Commons', detail: 'Bring the whole team together.', capacity: 12, features: 'Display · Video conferencing · Whiteboard' },
];
const date = document.getElementById('date');
const message = document.getElementById('message');
const now = new Date();
date.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
function formatTime(minutes) { const h = Math.floor(minutes / 60); return `${h % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; }
function periods(bookings) {
  const points = [540, 1020, ...bookings.flatMap(b => [b.start, b.end])].sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < points.length - 1; i++) {
    const start = points[i], end = points[i + 1]; if (start === end) continue;
    const occupied = bookings.some(b => b.start < end && b.end > start);
    const last = result[result.length - 1];
    if (last && last.occupied === occupied) last.end = end; else result.push({ start, end, occupied });
  }
  return result;
}
let requestId = 0;
async function render() {
  const id = ++requestId;
  const container = document.getElementById('rooms');
  if (!date.value) { container.replaceChildren(); message.textContent = 'Choose a date.'; return; }
  try {
    const response = await fetch(`/api/reservations?date=${encodeURIComponent(date.value)}`);
    if (!response.ok) throw new Error('Unable to load availability.');
    const reservations = await response.json();
    if (id !== requestId) return;
    container.replaceChildren();
    for (const [index, room] of rooms.entries()) {
      const card = document.createElement('article'); card.className = 'room';
      const segments = periods(reservations.filter(r => r.room === room.id));
      card.innerHTML = `<div class="room-number">0${index + 1} <span> / SPACE</span></div><div class="room-main"><div class="room-title"><div><h3>${room.name}</h3><p>${room.detail}</p></div><span class="capacity">UP TO ${room.capacity} PEOPLE</span></div><div class="features">${room.features}</div><div class="timeline" aria-hidden="true">${segments.map(s => `<span class="${s.occupied ? 'busy' : 'available'}" style="flex:${s.end - s.start}"></span>`).join('')}</div><div class="time-labels"><span>9 AM</span><span>11 AM</span><span>1 PM</span><span>3 PM</span><span>5 PM</span></div><p class="periods"></p></div>`;
      card.querySelector('.periods').innerHTML = segments.map(s => `<span><b>${s.occupied ? 'Occupied' : 'Available'}</b> ${formatTime(s.start)}–${formatTime(s.end)}</span>`).join('');
      const form = document.createElement('form'); form.className = 'reserve-form';
      const startOptions = Array.from({length: 31}, (_, i) => { const n = 540 + i * 15; return `<option value="${n}">${formatTime(n)}</option>`; }).join('');
      form.innerHTML = `<label>Start <select name="start">${startOptions}</select></label><label>End <select name="end"></select></label><button type="submit">Reserve ${room.name}</button>`;
      function updateEnds() {
        const start = Number(form.elements.start.value);
        const previous = Number(form.elements.end.value);
        form.elements.end.innerHTML = Array.from({length: (1020 - start - 30) / 15 + 1}, (_, i) => { const n = start + 30 + i * 15; return `<option value="${n}">${formatTime(n)}</option>`; }).join('');
        if (previous >= start + 30 && previous <= 1020 && previous % 15 === 0) form.elements.end.value = String(previous);
      }
      form.elements.start.addEventListener('change', updateEnds);
      updateEnds();
      form.elements.end.value = '600';
      form.addEventListener('submit', async event => {
        event.preventDefault(); const selectedDate = date.value; const button = form.querySelector('button'); button.disabled = true;
        try {
          const res = await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ room: room.id, date: selectedDate, start: Number(form.elements.start.value), end: Number(form.elements.end.value) }) });
          const result = await res.json();
          message.textContent = res.ok ? `${room.name} reserved for ${selectedDate}, ${formatTime(Number(form.elements.start.value))}–${formatTime(Number(form.elements.end.value))}.` : result.error;
          if (res.ok || res.status === 409) await render();
        } catch { message.textContent = 'Unable to save reservation. Please try again.'; }
        finally { button.disabled = false; }
      });
      card.querySelector('.room-main').append(form); container.append(card);
    }
  } catch { if (id === requestId) { container.replaceChildren(); message.textContent = 'Unable to load availability. Please try again.'; } }
}
date.addEventListener('change', () => { message.textContent = ''; render(); });
render();
