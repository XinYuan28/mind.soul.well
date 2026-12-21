/* ===== EDIT CLIENT DETAILS HERE ===== */
// Paste the WhatsApp GROUP invite link (https://chat.whatsapp.com/...) when the client sends it.
const GROUP_LINK = "";

// Events: use date "YYYY-MM-DD" once confirmed. Dated events show on the calendar.
const EVENTS = [
  // { title: "Stress Detox", date: "2027-01-16" },
];

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

const group = document.getElementById('group-btn');
if (group && GROUP_LINK) group.href = GROUP_LINK;

const cal = document.getElementById('cal');
if (cal) {
  const view = new Date(); view.setDate(1);
  const title = document.getElementById('cal-title');
  const list = document.getElementById('cal-list');
  const draw = () => {
    const y = view.getFullYear(), m = view.getMonth();
    title.textContent = view.toLocaleString('en-GB', { month: 'long', year: 'numeric' });
    const prefix = `${y}-${String(m + 1).padStart(2, '0')}-`;
    const found = EVENTS.filter(e => e.date.startsWith(prefix));
    let html = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<span class="head">${d}</span>`).join('');
    html += '<span class="empty"></span>'.repeat(view.getDay());
    for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
      const has = found.some(e => +e.date.slice(8) === d);
      html += `<span${has ? ' class="has"' : ''}>${d}</span>`;
    }
    cal.innerHTML = html;
    list.textContent = found.length
      ? found.map(e => `${+e.date.slice(8)}: ${e.title}`).join(' · ')
      : 'No confirmed dates this month. WhatsApp us for the next session.';
  };
  document.getElementById('prev').onclick = () => { view.setMonth(view.getMonth() - 1); draw(); };
  document.getElementById('next').onclick = () => { view.setMonth(view.getMonth() + 1); draw(); };
  draw();
}
