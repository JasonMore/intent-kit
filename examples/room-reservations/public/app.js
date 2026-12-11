// Example schedules repeat daily; they are not reservations or real availability.
const rooms = [
  { name: 'The Study', detail: 'A quiet space for focused conversations.', capacity: 4, features: 'Display · Whiteboard', busy: [[10, 11], [14, 15]] },
  { name: 'The Studio', detail: 'A little more room to think out loud.', capacity: 8, features: 'Display · Video conferencing', busy: [[9, 10], [11, 13], [15, 16]] },
  { name: 'The Commons', detail: 'Bring the whole team together.', capacity: 12, features: 'Display · Video conferencing · Whiteboard', busy: [[10, 12], [13, 14], [16, 17]] },
];

function formatHour(hour) {
  return `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`;
}

function periods(busy) {
  const result = [];
  for (let hour = 9; hour < 17; hour++) {
    const occupied = busy.some(([start, end]) => hour >= start && hour < end);
    const previous = result[result.length - 1];
    if (previous && previous.occupied === occupied) previous.end = hour + 1;
    else result.push({ start: hour, end: hour + 1, occupied });
  }
  return result;
}

function render() {
  const container = document.getElementById('rooms');
  container.replaceChildren();
  for (const [index, room] of rooms.entries()) {
    const card = document.createElement('article');
    card.className = 'room';
    const segments = periods(room.busy);
    card.innerHTML = `<div class="room-number">0${index + 1} <span> / SPACE</span></div><div class="room-main"><div class="room-title"><div><h3>${room.name}</h3><p>${room.detail}</p></div><span class="capacity">UP TO ${room.capacity} PEOPLE</span></div><div class="features">${room.features}</div><div class="timeline" aria-hidden="true">${segments.map(segment => `<span class="${segment.occupied ? 'busy' : 'available'}" style="flex:${segment.end - segment.start}"></span>`).join('')}</div><div class="time-labels"><span>9 AM</span><span>11 AM</span><span>1 PM</span><span>3 PM</span><span>5 PM</span></div><p class="periods">${segments.map(segment => `<span><b>${segment.occupied ? 'Occupied' : 'Available'}</b> ${formatHour(segment.start)}–${formatHour(segment.end)}</span>`).join('')}</p></div>`;
    container.append(card);
  }
}

const date = document.getElementById('date');
const now = new Date();
date.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
date.addEventListener('change', render);
render();
