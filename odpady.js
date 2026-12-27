/* Daty zgodne z oficjalnym harmonogramem. Nie obliczamy dat przez powtarzanie cyklu. */
(() => {
  const panel = document.getElementById('waste-next');
  const list = document.getElementById('waste-list');
  const period = document.getElementById('waste-period');
  const source = document.getElementById('waste-source');
  const calendar = document.getElementById('waste-calendar');
  const calendarHint = document.getElementById('waste-calendar-hint');
  if (!panel || !list || !period || !source || !calendar || !calendarHint) return;

  const types = {
    posortownicze: {label: 'Odpady posortownicze', color: 'residual'},
    bio: {label: 'Bioodpady', color: 'bio'},
    surowce: {label: 'Surowce wtórne', color: 'recycling'}
  };
  const timeZone = 'Europe/Warsaw';
  const latestNews = 'https://lesna.pl/odpady/';
  const dateFormatter = new Intl.DateTimeFormat('pl-PL', {day:'numeric', month:'long', year:'numeric', timeZone});
  const shortFormatter = new Intl.DateTimeFormat('pl-PL', {day:'numeric', month:'long', timeZone});
  const weekdayFormatter = new Intl.DateTimeFormat('pl-PL', {weekday:'long', timeZone});
  const dayFormatter = new Intl.DateTimeFormat('en-CA', {year:'numeric', month:'2-digit', day:'2-digit', timeZone});

  const dateObj = (date) => new Date(date + 'T12:00:00Z');
  function localDate(now = new Date()) {
    const parts = Object.fromEntries(dayFormatter.formatToParts(now).map(({type,value}) => [type,value]));
    return parts.year + '-' + parts.month + '-' + parts.day;
  }
  function isDate(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      !Number.isNaN(dateObj(value).getTime()) && dateObj(value).toISOString().slice(0,10) === value;
  }
  function daysBetween(a,b) {
    return Math.round((dateObj(b) - dateObj(a)) / 86400000);
  }
  function create(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }
  function dateNode(day, short = false) {
    const node = create('time', 'waste-date', (short ? shortFormatter : dateFormatter).format(dateObj(day)));
    node.dateTime = day;
    return node;
  }
  function typeNode(type) {
    const row = create('span','waste-type');
    const dot = create('span','waste-dot ' + types[type].color);
    dot.setAttribute('aria-hidden','true');
    row.append(dot, create('span','',types[type].label));
    return row;
  }
  function showCalendar(visible) {
    calendar.hidden = !visible;
    calendarHint.hidden = !visible;
  }
  /* Plik .ics z potwierdzonymi terminami: wydarzenia całodniowe, alarm 6 godzin przed północą. */
  function calendarFile(data, today) {
    const compact = day => day.replaceAll('-','');
    const nextDay = day => new Date(dateObj(day).getTime() + 86400000).toISOString().slice(0,10);
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Zloty Potok//Odpady//PL','CALSCALE:GREGORIAN'];
    data.entries.filter(e => e.date >= today).forEach(e => {
      const title = 'Wywóz: ' + types[e.type].label;
      lines.push('BEGIN:VEVENT',
        'UID:' + e.date + '-' + e.type + '@zloty-potok',
        'DTSTAMP:' + compact(data.published || data.validFrom) + 'T000000Z',
        'DTSTART;VALUE=DATE:' + compact(e.date),
        'DTEND;VALUE=DATE:' + compact(nextDay(e.date)),
        'SUMMARY:' + title,
        'TRANSP:TRANSPARENT',
        'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:' + title,'TRIGGER:-PT6H','END:VALARM',
        'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n') + '\r\n';
  }
  function message(text) {
    showCalendar(false);
    panel.replaceChildren(create('span','waste-message',text));
    list.replaceChildren(create('li','waste-empty','Sprawdź aktualne komunikaty gminy.'));
    source.href = latestNews;
    source.textContent = 'Aktualne komunikaty gminy';
  }
  function verify(data) {
    if (!data || !isDate(data.validFrom) || !isDate(data.validThrough) ||
        data.validThrough < data.validFrom || !Array.isArray(data.entries)) throw Error('Nieprawidłowy harmonogram');
    const seen = new Set();
    for (const e of data.entries) {
      if (!isDate(e.date) || e.date < data.validFrom || e.date > data.validThrough || !Object.hasOwn(types,e.type)) throw Error('Nieprawidłowy termin');
      const key = e.date + '|' + e.type;
      if (seen.has(key)) throw Error('Powtórzony termin');
      seen.add(key);
    }
    const url = new URL(data.sourceUrl);
    if (url.protocol !== 'https:' || url.hostname !== 'lesna.pl') throw Error('Nieprawidłowe źródło');
    return data;
  }
  function groupedUpcoming(data, today) {
    const groups = new Map();
    const sorted = data.entries.filter(e => e.date >= today).sort((a,b) => a.date.localeCompare(b.date));
    sorted.forEach(e => {
      if (!groups.has(e.date)) groups.set(e.date,[]);
      groups.get(e.date).push(e.type);
    });
    return [...groups].map(([date, kinds]) => ({date,kinds}));
  }
  function render(data) {
    const today = localDate();
    period.textContent = 'Dane do ' + dateFormatter.format(dateObj(data.validThrough)) + '.';
    source.href = data.sourceUrl;
    source.textContent = 'Oficjalny harmonogram gminy (PDF)';
    if (today > data.validThrough) {
      message('Oczekujemy na aktualny harmonogram. Sprawdź najnowsze informacje w gminie lub aplikacji Moje Odpady.');
      return;
    }
    const upcoming = groupedUpcoming(data,today);
    if (!upcoming.length) {
      message('Nie ma kolejnych terminów w zapisanym harmonogramie. Sprawdź najnowsze informacje w gminie lub aplikacji.');
      return;
    }
    const next = upcoming[0];
    const days = daysBetween(today,next.date);
    const when = days === 0 ? 'dzisiaj' : days === 1 ? 'jutro' : 'za ' + days + ' dni';
    const badge = create('span', days <= 1 ? 'waste-when soon' : 'waste-when', when);
    const mainDate = dateNode(next.date, true);
    mainDate.classList.add('waste-big-date');
    const dayBlock = create('span','waste-next-date');
    dayBlock.append(create('span','waste-day',weekdayFormatter.format(dateObj(next.date)) + ','),mainDate);
    const kinds = create('span','waste-types');
    next.kinds.forEach(kind => kinds.append(typeNode(kind)));
    panel.replaceChildren(badge,dayBlock,kinds);
    showCalendar(true);
    list.replaceChildren();
    upcoming.slice(1,4).forEach(item => {
      const row = create('li','waste-list-row');
      const date = create('div','waste-list-date');
      date.append(dateNode(item.date,true),create('span','waste-weekday',weekdayFormatter.format(dateObj(item.date))));
      const labels = create('div','waste-types');
      item.kinds.forEach(kind => labels.append(typeNode(kind)));
      row.append(date,labels);
      list.append(row);
    });
    if (upcoming.length === 1) list.append(create('li','waste-empty','Brak dalszych terminów w zapisanym harmonogramie.'));
  }
  let schedule;
  let lastDay;
  calendar.addEventListener('click', () => {
    if (!schedule) return;
    const url = URL.createObjectURL(new Blob([calendarFile(schedule,localDate())],{type:'text/calendar;charset=utf-8'}));
    const link = create('a');
    link.href = url;
    link.download = 'wywoz-odpadow-zloty-potok.ics';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  function refreshDate() {
    if (!schedule) return;
    const day = localDate();
    if (day !== lastDay) {lastDay = day;render(schedule);}
  }
  fetch('data/odpady.json',{cache:'no-cache'}).then(response => {
    if (!response.ok) throw Error('Nie można pobrać harmonogramu');
    return response.json();
  }).then(verify).then(data => {
    schedule = data;refreshDate();
    window.setInterval(refreshDate,60000);
    window.addEventListener('focus',refreshDate);
    document.addEventListener('visibilitychange',refreshDate);
  }).catch(() => message('Nie udało się wczytać harmonogramu. Skorzystaj z informacji gminy lub aplikacji Moje Odpady.'));
})();
