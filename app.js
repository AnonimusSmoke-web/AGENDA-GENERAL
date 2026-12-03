'use strict';
const APP_VERSION = '1.0.0';
const APP_NAME = 'Mi Agenda Financiera';
const KEY = 'agenda.v1';
const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const KINDS = { pago: 'Pago fijo / deuda', gasto: 'Gasto del mes', ahorro: 'Ahorro', imprevistos: 'Efectivo para gastar' };
const ST = { pendiente: 'Pendiente', pagado: 'Pagado', atrasado: 'Atrasado', noaplica: 'No aplica' };
const CATS0 = ['Comida fuera', 'Salidas / ocio', 'Transporte', 'Compras', 'Regalos', 'Salud', 'Otros'];
const CURS = [['DOP', 'RD$', 'Peso dominicano'], ['USD', 'US$', 'Dólar'], ['EUR', '€', 'Euro'], ['MXN', 'MX$', 'Peso mexicano'], ['COP', 'COL$', 'Peso colombiano'], ['ARS', 'AR$', 'Peso argentino'], ['CLP', 'CL$', 'Peso chileno'], ['PEN', 'S/', 'Sol peruano'], ['UYU', '$U', 'Peso uruguayo'], ['BOB', 'Bs', 'Boliviano'], ['PYG', '₲', 'Guaraní'], ['GTQ', 'Q', 'Quetzal'], ['HNL', 'L', 'Lempira'], ['CRC', '₡', 'Colón'], ['NIO', 'C$', 'Córdoba'], ['PAB', 'B/.', 'Balboa'], ['VES', 'Bs.S', 'Bolívar'], ['CUP', '$MN', 'Peso cubano']];
const MODS = [
  ['debts', 'Deudas y tarjetas', 'Saldos pendientes; tus pagos los van descontando'],
  ['savings', 'Ahorro y metas', 'Cuánto llevas ahorrado y para qué'],
  ['extras', 'Ingresos extra', 'Lo que te entra aparte de tu sueldo'],
  ['weekly', 'Límite de efectivo semanal', 'Un tope para lo que gastas cada semana'],
  ['notes', 'Comentarios', 'Una libreta de notas en la pantalla de inicio'],
  ['checkins', 'Check-in semanal', 'Una pregunta cada semana: ¿cómo vas?'],
  ['track', 'Presupuestos con seguimiento', 'Para cosas como transporte o gasolina: anotas cada gasto y ves cuánto te queda en el período']
];
const MODS0 = { debts: true, savings: true, extras: true, weekly: true, notes: true, checkins: false, track: false };
const SUGG = [['Alquiler o vivienda', 'pago', 1], ['Luz', 'pago', 0], ['Agua', 'pago', 0], ['Internet', 'pago', 1], ['Teléfono', 'pago', 0], ['Suscripciones', 'pago', 0], ['Salud / seguro', 'pago', 0], ['Estudios', 'pago', 0], ['Comida / supermercado', 'gasto', 1], ['Transporte', 'gasto', 1], ['Ahorro', 'ahorro', 1], ['Efectivo para gastar', 'imprevistos', 1]];

/* ---------- temas (skins) ---------- */
const SK = {
  neutro: { name: 'Neutro', d: 'Limpio y sencillo', segs: 4, ok: '¡Pagado!', sav: '¡Ahorro guardado!', dbt: n => '¡' + n + ' saldada!', ext: 'Ingreso sumado', cls: 'Mes cerrado', clsBtn: m => 'Cerrar ' + m, pipsL: 'Límite', pipsOut: 'límite superado', over: 'Te pasaste', progT: 'Progreso de deudas', prog: (p, c) => 'Llevas ' + Math.round(p * 100) + '% pagado', won: '¡Sin deudas!', rowT: 'Pagos del mes', allPaid: 'Todo pagado este mes', mark: 'ahorro' },
  futbol: { name: 'Fútbol', d: 'Goles, tarjetas y cancha', segs: 4, ok: '¡Gooool!', sav: '¡Penal convertido! Ahorro guardado', dbt: n => '¡Hat-trick! ' + n + ' saldada', ext: '¡Asistencia! Ingreso sumado', cls: 'Final del partido: mes cerrado', clsBtn: m => 'Final del partido: cerrar ' + m, pipsL: 'Tarjetas', pipsOut: 'tarjeta roja', over: 'Tarjeta roja: te pasaste', progT: 'Marcador de deudas', prog: (p) => 'Vas en el minuto ' + Math.round(p * 90), won: '¡Campeones!', rowT: 'Balones en juego', allPaid: '¡Goleada! Todo pagado este mes' },
  autos: { name: 'Autos', d: 'Carreras y gasolina', segs: 4, ok: '¡Vuelta completada!', sav: '¡Tanque lleno! Ahorro guardado', dbt: n => '¡Bandera a cuadros! ' + n + ' saldada', ext: '¡Turbo! Ingreso sumado', cls: 'Fin de la carrera: mes cerrado', clsBtn: m => 'Bandera a cuadros: cerrar ' + m, pipsL: 'Daños', pipsOut: 'fuera de pista', over: 'Fuera de pista: te pasaste', progT: 'Vueltas para salir de deudas', prog: (p, c, n) => 'Vas en la vuelta ' + c + ' de ' + n, won: '¡Bandera a cuadros!', rowT: 'Autos en pista', allPaid: '¡Carrera completa! Todo pagado este mes' },
  gatos: { name: 'Gatos', d: 'Siete vidas y mucho cariño', segs: 9, ok: '¡Miau! Pagado', sav: '¡Purrr! Ahorro guardado', dbt: n => '¡Miau! ' + n + ' saldada', ext: '¡Pescadito extra! Ingreso sumado', cls: 'Mes cerrado. ¡A la siesta!', clsBtn: m => 'A la siesta: cerrar ' + m, pipsL: 'Vidas gastadas', pipsOut: 'sin vidas', over: 'Sin vidas: te pasaste', progT: 'Vidas recuperadas', prog: (p) => 'Has recuperado ' + Math.floor(p * 9) + ' de 9 vidas', won: '¡Libre! Las 9 vidas recuperadas', rowT: 'Gatitos en fila', allPaid: '¡Miau! Todo pagado este mes' },
  baloncesto: { name: 'Baloncesto', d: 'Canastas, faltas y cuartos', segs: 4, ok: '¡Canasta!', sav: '¡Tiro libre! Ahorro guardado', dbt: n => '¡Triple! ' + n + ' saldada', ext: '¡Rebote ganado! Ingreso sumado', cls: 'Final del cuarto: mes cerrado', clsBtn: m => 'Final del cuarto: cerrar ' + m, pipsL: 'Faltas', pipsOut: 'expulsado', over: 'Expulsado: te pasaste', progT: 'Marcador de deudas', prog: (p, c) => 'Vas en el ' + c + '.º cuarto', won: '¡Campeonato ganado!', rowT: 'Balones en la cancha', allPaid: '¡Canasta perfecta! Todo pagado este mes' }
};
const T = () => SK[(S.settings && S.settings.skin) || 'neutro'] || SK.neutro;
function mascot(size = 24, gray = false, skin) {
  skin = skin || (S && S.settings && S.settings.skin) || 'neutro';
  const g1 = 'var(--dg)', g2 = 'var(--dg2)', o = (inner) => `<svg class="mas" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${inner}</svg>`;
  if (skin === 'baloncesto') { const f = gray ? g1 : '#E8702A', k = gray ? g2 : '#3a1d0c'; return o(`<circle cx="32" cy="32" r="28.5" fill="${f}" stroke="${k}" stroke-width="2.4"/><g fill="none" stroke="${k}" stroke-width="2.2" stroke-linecap="round"><path d="M32 3.5V60.5M3.5 32H60.5"/><path d="M11 10Q27 32 11 54M53 10Q37 32 53 54"/></g>${gray ? '' : '<path d="M17 21Q21 14 29 11" fill="none" stroke="#FFB680" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>'}`); }
  if (skin === 'futbol') { const f = gray ? g1 : '#fff', k = gray ? g2 : '#1d2a1f'; return o(`<circle cx="32" cy="32" r="28.5" fill="${f}" stroke="${k}" stroke-width="2.4"/><polygon points="32,20 42.5,27.5 38.5,39.5 25.5,39.5 21.5,27.5" fill="${k}"/><g fill="none" stroke="${k}" stroke-width="2.2" stroke-linecap="round"><path d="M32 20V6.5M42.5 27.5L55 22.5M38.5 39.5L46 51M25.5 39.5L18 51M21.5 27.5L9 22.5"/></g>`); }
  if (skin === 'autos') { const f = gray ? g1 : '#E23B2E', k = gray ? g2 : '#2a1210', w = gray ? g2 : '#BFE3F5', r = gray ? g1 : '#e6e6e6'; return o(`<path d="M5 41V34Q5 30.5 9 29.8L18 27.5 24 19.5Q25.5 17.5 28.5 17.5H41.5Q45 17.5 47 20L52 27.5 57.5 29.5Q60 30.5 60 34V41Z" fill="${f}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/><path d="M26.5 21 21.5 27.5H33V21ZM36 21V27.5H50L45.5 21.5Q44.5 21 43 21Z" fill="${w}"/><circle cx="19" cy="42" r="7" fill="${k}"/><circle cx="19" cy="42" r="2.8" fill="${r}"/><circle cx="46" cy="42" r="7" fill="${k}"/><circle cx="46" cy="42" r="2.8" fill="${r}"/>`); }
  if (skin === 'gatos') { const f = gray ? g1 : '#F2A154', k = gray ? g2 : '#3a2210', n = gray ? g2 : '#E8808A'; return o(`<path d="M10 31 12 8 26 18Q32 16.5 38 18L52 8 54 31Q57.5 39 52 46.5 46 56 32 56 18 56 12 46.5 6.5 39 10 31Z" fill="${f}" stroke="${k}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="24" cy="33" rx="2.6" ry="3.4" fill="${k}"/><ellipse cx="40" cy="33" rx="2.6" ry="3.4" fill="${k}"/><path d="M29.5 39H34.5L32 42.3Z" fill="${n}"/><path d="M32 42.3V45M32 45Q28.5 48.2 26 45.5M32 45Q35.5 48.2 38 45.5M8 38 19 40M8 45 19 43M56 38 45 40M56 45 45 43" fill="none" stroke="${k}" stroke-width="1.8" stroke-linecap="round"/>`); }
  const f = gray ? g1 : '#F2C14E', k = gray ? g2 : '#7a5a10';
  return o(`<circle cx="32" cy="32" r="28.5" fill="${f}" stroke="${k}" stroke-width="2.4"/><circle cx="32" cy="32" r="21" fill="none" stroke="${k}" stroke-width="1.8" opacity=".55"/><path d="M23 33.5 29.5 40 41.5 25" fill="none" stroke="${k}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`);
}
function mascotRow(done, total) {
  const n = Math.min(total, 20); let h = '';
  for (let i = 0; i < n; i++) h += mascot(26, i >= Math.round(done / total * n));
  return `<div class="masrow">${h}</div>`;
}
function pips(sp, wk) {
  const n = wk > 0 ? Math.min(5, Math.floor(sp * 5 / wk)) : 0; let h = '';
  for (let i = 0; i < 5; i++) h += `<span class="pip ${i < n ? 'on' : ''}"></span>`;
  return `<div class="pips"><span>${T().pipsL}</span>${h}<em>${n} de 5${n >= 5 ? ' · ' + T().pipsOut : ''}</em></div>`;
}

/* ---------- utilidades ---------- */
const $ = (s, e = document) => e.querySelector(s);
const n0 = x => Math.round(x || 0).toLocaleString('en-US');
const sym = () => (S && S.settings && S.settings.sym) || '$';
const money = x => sym() + ' ' + n0(x);
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
const pad = n => String(n).padStart(2, '0');
const isoDate = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const todayISO = () => isoDate(new Date());
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = s => +(String(s == null ? '' : s).replace(/[^0-9.\-]/g, '')) || 0;
const monthName = k => MES[+k.split('-')[1] - 1] + ' ' + k.split('-')[0];
const monthShort = k => MES[+k.split('-')[1] - 1].slice(0, 3);
const nextKey = k => { let [y, m] = k.split('-').map(Number); m++; if (m > 12) { m = 1; y++; } return y + '-' + pad(m); };
const fdate = s => { if (!s) return ''; const [y, m, d] = s.split('-'); return +d + ' ' + MES[+m - 1].slice(0, 3).toLowerCase(); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const cap1 = t => t.charAt(0).toUpperCase() + t.slice(1);
const parseDays = t => [...new Set(String(t).split(/[^0-9]+/).map(Number).filter(x => x >= 1 && x <= 31))].sort((a, b) => a - b);
function weekStart(d = new Date()) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }

/* ---------- estado y guardado ---------- */
function blank() {
  return { v: 1, settings: { setup: false, name: '', cur: 'DOP', sym: 'RD$', paydays: [30], paycheck: 0, weekly: 0, cats: null, mods: Object.assign({}, MODS0), skin: 'neutro', theme: 'auto', pinHash: null, pinSalt: null, lastBackup: null, steps: null, stepsHide: false, tour: true }, debts: [], months: {}, expenses: [], checkins: [], extras: [], smoves: [], sgoals: [], notes: [] };
}
function load() {
  try { const r = localStorage.getItem(KEY); if (r) { const s = JSON.parse(r), b = blank(); return Object.assign(b, s, { settings: Object.assign(b.settings, s.settings || {}, { mods: Object.assign({}, MODS0, (s.settings || {}).mods || {}) }) }); } } catch (e) { }
  return blank();
}
let S = load();
let storageOk = true;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storageOk = false; toast('No se pudo guardar en este teléfono'); } }
const mod = n => !!S.settings.mods[n];
const cats = () => (S.settings.cats && S.settings.cats.length ? S.settings.cats : CATS0);

/* ---------- cálculos ---------- */
const amt = it => +it.amount || 0;
const extraTotal = k => (S.extras || []).filter(e => e.date.startsWith(k)).reduce((a, e) => a + (+e.amount || 0), 0);
const baseInc = m => +m.income || 0;
const inc = m => baseInc(m) + extraTotal(m.key);
const act = m => m.items.filter(i => i.status !== 'noaplica');
const sumI = arr => arr.reduce((a, i) => a + amt(i), 0);
const planTotal = m => sumI(act(m));
const libre = m => inc(m) - planTotal(m);
const impr = m => sumI(act(m).filter(i => i.kind === 'imprevistos'));
const disponible = m => libre(m) + impr(m);
const expOf = k => S.expenses.filter(e => e.date.startsWith(k));
const spentFree = k => expOf(k).filter(e => !e.track).reduce((a, e) => a + e.amount, 0);
const spentAll = k => expOf(k).reduce((a, e) => a + e.amount, 0);
const spentTrack = (k, key) => expOf(k).filter(e => e.track === key).reduce((a, e) => a + e.amount, 0);
const trackItems = m => m ? m.items.filter(i => i.trackKey && i.status !== 'noaplica') : [];
const paidTotal = m => sumI(m.items.filter(i => i.status === 'pagado'));
const monthKeys = () => Object.keys(S.months).sort();
const debt = id => S.debts.find(d => d.id === id);
const debtTotal = () => S.debts.reduce((a, d) => a + d.saldo, 0);
const anyEst = () => S.debts.some(d => d.est);
const savedTotal = () => (S.smoves || []).reduce((a, x) => a + x.amount, 0);
const savedIn = k => (S.smoves || []).filter(x => x.date.startsWith(k) && x.amount > 0).reduce((a, x) => a + x.amount, 0);
const goalSaved = id => (S.smoves || []).filter(x => x.goalId === id).reduce((a, x) => a + x.amount, 0);
function curKey() {
  const k = todayISO().slice(0, 7), ks = monthKeys();
  if (S.months[k]) return k;
  const open = ks.filter(x => !S.months[x].closed);
  if (open.length) return open[0];
  return ks.length ? ks[ks.length - 1] : null;
}
function dueDate(k, it) {
  if (!it.due) return null;
  const [y, m] = k.split('-').map(Number);
  return new Date(y, m - 1, Math.min(+it.due, new Date(y, m, 0).getDate()));
}
function daysTo(d) { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((d - t) / 864e5); }
function weekSpent() {
  const a = isoDate(weekStart()), b = isoDate(addDays(weekStart(), 6));
  return S.expenses.filter(e => e.date >= a && e.date <= b && !e.track).reduce((s, e) => s + e.amount, 0);
}
function payDays() { return S.settings.paydays && S.settings.paydays.length ? S.settings.paydays : [30]; }
function payPeriod() {
  const t = new Date(); t.setHours(0, 0, 0, 0); const days = payDays();
  const hit = d => { const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); return days.some(x => Math.min(x, dim) === d.getDate()); };
  let start = null, next = null;
  for (let i = 0; i < 62 && !start; i++) { const d = addDays(t, -i); if (hit(d)) start = d; }
  for (let i = 1; i < 62 && !next; i++) { const d = addDays(t, i); if (hit(d)) next = d; }
  if (!start) start = addDays(t, -15); if (!next) next = addDays(t, 15);
  return { start, next, daysLeft: Math.round((next - t) / 864e5) };
}
function nextPayday() {
  const t = new Date(); t.setHours(0, 0, 0, 0); const days = payDays();
  for (let off = 0; off < 62; off++) { const d = addDays(t, off), dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); if (days.some(x => Math.min(x, dim) === d.getDate())) return { d, n: off }; }
  return null;
}
function applyPay(pc, days) {
  const oldN = payDays().length, oldPc = +S.settings.paycheck || 0;
  Object.values(S.months).forEach(m => { if (m.closed) return; if (!m.income || m.income === oldPc * oldN) m.income = pc * days.length; });
  S.settings.paycheck = pc; S.settings.paydays = days;
}
function setStatus(it, st, date) {
  const was = it.status;
  if (was === 'pagado' && st !== 'pagado') {
    if (it.applied && it.debtId) { const d = debt(it.debtId); if (d) d.saldo += it.applied; }
    it.applied = 0; it.paidDate = null;
    S.smoves = (S.smoves || []).filter(x => x.itemId !== it.id);
  }
  if (st === 'pagado' && was !== 'pagado') {
    it.paidDate = date || todayISO();
    if (it.debtId) { const d = debt(it.debtId); if (d) { const a = Math.min(amt(it), d.saldo); d.saldo -= a; it.applied = a; } }
    if (it.kind === 'ahorro') { const cg = (S.sgoals || []).find(g => g.colchon); (S.smoves = S.smoves || []).push({ id: uid(), date: it.paidDate, amount: amt(it), note: it.concept, goalId: cg ? cg.id : null, itemId: it.id }); }
  }
  it.status = st;
}
function makeNext(fromKey) {
  const from = S.months[fromKey], nk = nextKey(fromKey);
  if (S.months[nk]) return S.months[nk];
  const items = from.items.filter(i => i.recurring).map(i => Object.assign({}, i, { id: uid(), status: 'pendiente', paidDate: null, applied: 0 }));
  S.months[nk] = { key: nk, income: from.income || 0, closed: false, items };
  return S.months[nk];
}
function snapshot(m) {
  const byCat = {}; expOf(m.key).forEach(e => byCat[e.cat] = (byCat[e.cat] || 0) + e.amount);
  return { income: inc(m), planned: planTotal(m), paid: paidTotal(m), libre: libre(m), spentFree: spentAll(m.key), byCat, available: disponible(m),
    saved: sumI(m.items.filter(i => i.kind === 'ahorro' && i.status === 'pagado')), debts: S.debts.map(d => ({ name: d.name, saldo: d.saldo })), closedAt: todayISO() };
}

/* ---------- interfaz base ---------- */
let view = { tab: 'hoy', sub: null, month: null, lmonth: null, hmonth: null };
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); }
function closeSheet() { const o = $('#sheet'); if (o) o.remove(); }
function sheet(title, body, handlers = {}) {
  closeSheet();
  const o = document.createElement('div'); o.id = 'sheet'; o.className = 'ov';
  o.innerHTML = `<div class="panel"><div class="ph"><b>${title}</b><button class="x" data-sa="close">✕</button></div><div class="pb">${body}</div></div>`;
  o.addEventListener('click', e => {
    if (e.target === o) return closeSheet();
    const b = e.target.closest('[data-sa]'); if (!b) return;
    const a = b.dataset.sa; if (a === 'close') return closeSheet();
    if (handlers[a]) handlers[a](b, o);
  });
  document.body.appendChild(o); return o;
}
const val = (o, n) => (o.querySelector('[name=' + n + ']') || {}).value;
const chkv = (o, n) => !!(o.querySelector('[name=' + n + ']') || {}).checked;
function ask(text, okLabel, fn, danger) {
  sheet('Confirmar', `<p style="line-height:1.45">${text}</p><button class="btn ${danger ? 'd' : ''}" data-sa="ok">${okLabel}</button><button class="btn s" data-sa="close">Cancelar</button>`, { ok: () => { closeSheet(); fn(); } });
}
function pillFor(m, it) {
  if (it.status === 'pagado') return '<span class="pill ok">Pagado</span>';
  if (it.status === 'noaplica') return '<span class="pill na">No aplica</span>';
  if (it.status === 'atrasado') return '<span class="pill late">Atrasado</span>';
  const d = dueDate(m.key, it);
  if (d && daysTo(d) < 0) return '<span class="pill late">Vencido</span>';
  return '<span class="pill pen">Pendiente</span>';
}
function dueTxt(m, it) {
  if (!it.due) return it.status === 'atrasado' ? 'vencido' : 'sin fecha';
  const d = dueDate(m.key, it), n = daysTo(d);
  let t = 'día ' + it.due;
  if (it.status !== 'pagado' && it.status !== 'noaplica') t += n === 0 ? ' · hoy' : n === 1 ? ' · mañana' : n > 1 && n <= 10 ? ' · en ' + n + ' días' : n < 0 ? ' · hace ' + (-n) + ' d' : '';
  return t;
}
const chips = (keys, sel, a, fmt = monthShort) => `<div class="chips">${keys.map(k => `<button class="${k === sel ? 'on' : ''}" data-act="${a}" data-k="${k}">${fmt(k)}</button>`).join('')}</div>`;
function selMonth(prop = 'month') {
  const ks = monthKeys(); if (!ks.length) return null;
  if (view[prop] && S.months[view[prop]]) return view[prop];
  return curKey();
}
function debtProgress() {
  const ds = S.debts.filter(d => d.original > 0); if (!ds.length) return '';
  const t = T(), n = t.segs, orig = ds.reduce((a, d) => a + d.original, 0), paid = ds.reduce((a, d) => a + Math.max(0, d.original - d.saldo), 0), p = Math.max(0, Math.min(1, paid / orig));
  const q = Array.from({ length: n }, (_, i) => Math.max(0, Math.min(1, p * n - i))), cur = p >= 1 ? n : Math.floor(p * n) + 1;
  return `<div class="card"><h3>${t.progT} <small>${anyEst() ? 'aprox.' : ''}</small></h3><div style="display:flex;justify-content:space-between;align-items:baseline"><span>${p >= 1 ? t.won : t.prog(p, cur, n)}</span><b class="big">${Math.round(p * 100)}%</b></div><div class="qtr" style="grid-template-columns:repeat(${n},1fr)">${q.map((f, i) => `<div><i style="width:${f * 100}%"></i>${n <= 4 ? `<b>${i + 1}</b>` : ''}</div>`).join('')}</div><div class="note">Pagado ${money(paid)} de ${money(orig)} originales.</div></div>`;
}

/* ---------- tema ---------- */
function applyTheme() {
  const r = document.documentElement, s = S.settings, t = s.theme || 'auto';
  r.dataset.skin = SK[s.skin] ? s.skin : 'neutro';
  if (t === 'auto') { if (r.dataset.mine) { r.removeAttribute('data-theme'); delete r.dataset.mine; } } else { r.dataset.theme = t; r.dataset.mine = '1'; }
  try {
    const hd = getComputedStyle(r).getPropertyValue('--hd').trim(); let m = document.querySelector('meta[name=theme-color]'); if (m && hd) m.content = hd;
    r.style.setProperty('--empty', 'url("data:image/svg+xml,' + encodeURIComponent(mascot(34).replace('class="mas" ', 'xmlns="http://www.w3.org/2000/svg" ')) + '")');
  } catch (e) { }
}
if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

/* ---------- vista: HOY ---------- */
function vHoy() {
  const k = curKey(), m = k && S.months[k], t = T();
  if (!m) return { title: 'Hoy', body: `<div class="card"><h3>Bienvenido</h3><p style="line-height:1.5">Aún no tienes tu primer mes. El asistente te lo prepara en un minuto, o puedes importar un respaldo que hayas guardado.</p><button class="btn" data-act="wizard">Empezar con el asistente</button><button class="btn s" data-act="importPick">Importar un respaldo</button></div>` };
  let h = stepsCard();
  const bk = S.settings.lastBackup, bd = bk ? Math.floor((Date.now() - new Date(bk)) / 864e5) : 999;
  if (bd >= 7) h += `<div class="ban c-yl"><span>${bk ? 'Último respaldo hace ' + bd + ' días.' : 'Aún no has guardado un respaldo.'}</span><button data-act="backupNow">Respaldar</button></div>`;
  const confirmN = mod('debts') ? S.debts.filter(d => d.est).length : 0;
  if (confirmN) h += `<div class="ban c-hd"><span>${confirmN} saldo${confirmN > 1 ? 's' : ''} de deuda por confirmar.</span><button data-act="go" data-sub="deudas">Ver</button></div>`;
  const ws = isoDate(weekStart());
  if (mod('checkins') && !S.checkins.some(c => c.week === ws)) h += `<div class="ban c-or"><span>Check-in de la semana: ¿cómo vas?</span><button data-act="checkin">Responder</button></div>`;
  const zero = act(m).filter(i => amt(i) <= 0).length;
  if (zero && !(Array.isArray(S.settings.steps) && !S.settings.stepsHide)) h += `<div class="ban c-yl"><span>${zero} concepto${zero > 1 ? 's' : ''} sin monto todavía. Ponles su monto en Pagos.</span><button data-act="tab" data-t="pag">Ir</button></div>`;
  const np = nextPayday(), pc = +S.settings.paycheck || 0;
  if (np) h += `<div class="card c-yl tap" data-act="payEdit"><div class="row" style="border:0;padding:0"><div class="mid"><small style="color:var(--ylt);margin:0">Próximo pago ✎</small><div class="t" style="font-size:18px;margin-top:2px">${cap1(np.d.toLocaleDateString('es-DO', { weekday: 'long', day: 'numeric', month: 'long' }))}</div><small style="color:var(--ylt)">${np.n === 0 ? '¡Es hoy!' : np.n === 1 ? 'Mañana' : 'En ' + np.n + ' días'}</small></div><div class="r">${pc ? '<b style="font-size:19px">' + money(pc) + '</b>' : ''}</div></div></div>`;
  const list = [];
  Object.keys(S.months).sort().forEach(mk => { const mm = S.months[mk]; if (mm.closed) return; mm.items.forEach(it => {
    if (it.status === 'pagado' || it.status === 'noaplica' || amt(it) <= 0 || it.kind !== 'pago') return;
    const d = dueDate(mk, it), n = d ? daysTo(d) : null;
    if (it.status === 'atrasado' || (n != null && n <= 10)) list.push({ mm, it, n: n == null ? -999 : n });
  }); });
  list.sort((a, b) => a.n - b.n);
  h += `<div class="card"><h3>Pagos próximos y atrasados <small>10 días</small></h3>` + (list.length ? list.map(({ mm, it }) => `
    <div class="row"><span class="chk" data-act="toggle" data-m="${mm.key}" data-i="${it.id}"></span>
    <div class="mid tap" data-act="itemEdit" data-m="${mm.key}" data-i="${it.id}"><div class="t">${esc(it.concept)}</div><small>${dueTxt(mm, it)}${mm.key !== k ? ' · ' + monthShort(mm.key) : ''}</small></div>
    <div class="r"><b>${money(amt(it))}</b>${pillFor(mm, it)}</div></div>`).join('') : `<div class="empty">Nada pendiente en los próximos 10 días.</div>`) + `</div>`;
  if (mod('track')) h += trackCards(k);
  const its = act(m).filter(i => amt(i) > 0), dn = its.filter(i => i.status === 'pagado').length;
  if (its.length) h += `<div class="card"><h3>${t.rowT} <small>${dn} de ${its.length} listos</small></h3>${mascotRow(dn, its.length)}${dn === its.length ? `<div class="note g" style="font-weight:700">${t.allPaid}</div>` : ''}</div>`;
  const wk = +S.settings.weekly || 0;
  if (mod('weekly')) {
    const sp = weekSpent(), pc2 = wk ? Math.min(100, sp / wk * 100) : 0;
    h += `<div class="card"><h3>Efectivo de esta semana <small>lun – dom</small></h3>` + (wk ? `<div style="display:flex;justify-content:space-between;font-size:13px"><span>Gastado ${money(sp)}</span><span>Límite ${money(wk)}</span></div><div class="bar"><i class="${sp > wk ? 'w' : ''}" style="width:${pc2}%"></i></div>
      <div class="big ${sp > wk ? 'rd' : 'g'}" style="margin-top:8px">${sp > wk ? t.over + ' ' + money(sp - wk) : 'Queda ' + money(wk - sp)}</div>${pips(sp, wk)}` : `<div class="empty">Define tu límite semanal en Ajustes.</div>`) + `</div>`;
  }
  const gs = spentFree(k), dsp = disponible(m);
  h += `<div class="card"><h3>Para gastar en ${monthName(k).split(' ')[0].toLowerCase()}</h3><div style="display:flex;justify-content:space-between;font-size:13px"><span>Gastado ${money(gs)}</span><span>Disponible ${money(dsp)}</span></div>
    <div class="bar"><i class="${gs > dsp ? 'w' : ''}" style="width:${dsp > 0 ? Math.min(100, gs / dsp * 100) : (gs ? 100 : 0)}%"></i></div>
    <div class="big ${dsp - gs < 0 ? 'rd' : 'g'}" style="margin-top:8px">${dsp - gs < 0 ? 'Te pasaste ' + money(gs - dsp) : 'Queda ' + money(dsp - gs)}</div>
    <div class="${mod('extras') ? 'two' : ''}"><button class="btn" data-act="expNew">+ Anotar gasto</button>${mod('extras') ? '<button class="btn s" data-act="extraNew">+ Ingreso extra</button>' : ''}</div></div>`;
  if (mod('notes')) h += notesCard();
  const nm = (S.settings.name || '').trim();
  return { title: nm ? 'Hola, ' + esc(nm) : 'Hoy', sub: cap1(new Date().toLocaleDateString('es-DO', { weekday: 'long', day: 'numeric', month: 'long' })), body: h };
}
function trackCards(k) {
  const m = S.months[k]; if (!m) return '';
  const per = payPeriod(), a = isoDate(per.start), bEnd = addDays(per.next, -1), b = isoDate(bEnd), np = payDays().length || 1;
  return trackItems(m).map(it => {
    const bud = Math.round(amt(it) / np), ex = S.expenses.filter(e => e.track === it.trackKey && e.date >= a && e.date <= b);
    const sp = ex.reduce((s, e) => s + e.amount, 0), left = bud - sp, n = ex.length, avg = n ? sp / n : 0, dl = per.daysLeft;
    return `<div class="card"><h3>${esc(it.concept)} <small>del ${fdate(a)} al ${fdate(b)}</small></h3>
      <div style="display:flex;justify-content:space-between;font-size:13px"><span>Gastado ${money(sp)}</span><span>de ${money(bud)}</span></div>
      <div class="bar"><i class="${sp > bud ? 'w' : ''}" style="width:${bud > 0 ? Math.min(100, sp / bud * 100) : (sp > 0 ? 100 : 0)}%"></i></div>
      <div class="big ${left < 0 ? 'rd' : 'g'}" style="margin-top:8px">${left < 0 ? 'Te pasaste ' + money(-left) : 'Queda ' + money(left)}</div>
      <div class="note">${n} anotado${n === 1 ? '' : 's'} · promedio ${money(avg)}${left > 0 && dl > 0 ? '. Hasta tu próximo pago (en ' + dl + ' día' + (dl === 1 ? '' : 's') + ') puedes gastar unos ' + money(left / dl) + ' por día.' : ''}</div>
      <div class="note" style="margin-top:2px">En el mes: ${money(spentTrack(k, it.trackKey))} de ${money(amt(it))}</div>
      <button class="btn" data-act="trackNew" data-key="${it.trackKey}">+ Anotar en ${esc(it.concept)}</button></div>`;
  }).join('');
}
function trackSheet(key) {
  const it = Object.values(S.months).flatMap(m => m.items).find(i => i.trackKey === key), nm = it ? it.concept : 'presupuesto';
  const rec = [...new Set(S.expenses.filter(e => e.track === key).sort((a, b) => b.date.localeCompare(a.date)).map(e => e.amount))].slice(0, 5);
  sheet('Anotar en ' + esc(nm), `<label>¿Cuánto costó?</label><input name="amount" inputmode="decimal" autofocus>${rec.length ? `<div class="chips" style="margin:8px 0 0">${rec.map(a => `<button data-sa="pick" data-v="${a}">${n0(a)}</button>`).join('')}</div>` : ''}
   <label class="sw"><input name="rt" type="checkbox"> Anotar dos veces (por ejemplo ida y vuelta)</label>
   <label>Comentario (opcional)</label><input name="note" placeholder="Ej: al trabajo">
   <label>Fecha</label><input name="date" type="date" value="${todayISO()}">
   <button class="btn" data-sa="save">Guardar</button>`, {
    pick: (b, o) => { o.querySelector('[name=amount]').value = b.dataset.v; },
    save: (b, o) => {
      const a = num(val(o, 'amount')); if (a <= 0) return toast('Pon el monto');
      const d = val(o, 'date') || todayISO(), note = val(o, 'note').trim(), rt = chkv(o, 'rt');
      const mk = lab => ({ id: uid(), date: d, desc: lab, cat: 'Transporte', amount: a, track: key, note });
      if (rt) S.expenses.push(mk(nm + ' (1)'), mk(nm + ' (2)')); else S.expenses.push(mk(nm));
      save(); closeSheet(); render(); toast(rt ? 'Dos gastos anotados' : 'Anotado');
    }
  });
}

/* ---------- vista: RESUMEN ---------- */
function vRes() {
  const ks = monthKeys(), k = curKey(), m = k && S.months[k], t = T();
  if (!m) return { title: 'Resumen', body: '<div class="empty">Sin datos todavía.</div>' };
  const star = anyEst() ? '*' : '';
  let kp = `<div class="k c-yl tap" data-act="incEdit" data-m="${k}"><small>Ingreso del mes ✎</small><div>${money(inc(m))}</div>${extraTotal(k) ? '<em>incluye extras ' + n0(extraTotal(k)) + '</em>' : ''}</div>
   <div class="k ${libre(m) < 0 ? 'c-wr' : 'c-gr'}"><small>Te sobra del plan</small><div class="${libre(m) < 0 ? 'neg' : ''}">${money(libre(m))}</div></div>`;
  if (mod('debts')) kp += `<div class="k c-or tap" data-act="go" data-sub="deudas"><small>Saldo de deudas</small><div>${money(debtTotal())}${star}</div>${star ? '<em>incluye estimados</em>' : ''}</div>`;
  if (mod('savings')) kp += `<div class="k c-hd tap" data-act="tab" data-t="aho"><small>Ahorrado</small><div>${money(savedTotal())}</div><em>este mes ${n0(savedIn(k))}</em></div>`;
  const sum = kk => sumI(act(m).filter(i => i.kind === kk)), wkSug = Math.floor(impr(m) / 4 / 50) * 50;
  let h = `<div class="kpis">${kp}</div>
   <div class="card"><h3>Cómo se reparte tu ingreso <small>${monthName(k).split(' ')[0].toLowerCase()}</small></h3>
    <div class="row"><div class="mid"><div class="t">Ingreso</div></div><div class="r"><b>${money(inc(m))}</b></div></div>
    <div class="row"><div class="mid"><div class="t">Pagos fijos y deudas</div></div><div class="r"><b>− ${money(sum('pago'))}</b></div></div>
    <div class="row"><div class="mid"><div class="t">Gastos del mes</div></div><div class="r"><b>− ${money(sum('gasto'))}</b></div></div>
    ${mod('savings') ? `<div class="row"><div class="mid"><div class="t">Ahorro</div></div><div class="r"><b>− ${money(sum('ahorro'))}</b></div></div>` : ''}
    <div class="row"><div class="mid"><div class="t">Efectivo para gastar</div></div><div class="r"><b>− ${money(sum('imprevistos'))}</b></div></div>
    <div class="row"><div class="mid"><div class="t">Sobrante</div><small>${libre(m) > 0 ? 'Asígnalo hoy a una deuda o a tu ahorro; si lo dejas suelto, se gasta' : libre(m) < 0 ? 'El plan pasa del ingreso: ajusta algún concepto' : ''}</small></div><div class="r"><b class="${libre(m) < 0 ? 'rd' : 'g'}">${money(libre(m))}</b></div></div>
    ${mod('weekly') && wkSug > 0 ? `<button class="btn s" data-act="useWeekly" data-v="${wkSug}">Usar ${money(wkSug)} como límite semanal</button>` : ''}</div>`;
  if (mod('debts') && S.debts.length) h += debtProgress() + `<div class="card"><h3>Deudas</h3>${S.debts.map(d => `<div class="row tap" data-act="debtEdit" data-id="${d.id}"><div class="mid"><div class="t">${esc(d.name)}</div><small>${d.est ? 'Por confirmar' : 'Confirmado'}</small></div><div class="r"><b>${money(d.saldo)}${d.est ? '*' : ''}</b></div></div>`).join('')}</div>`;
  h += `<div class="card"><h3>Mes a mes <small>lo que te sobra del plan</small></h3>${ks.map(x => { const mm = S.months[x], l = libre(mm); return `<div class="row"><div class="mid"><div class="t">${monthName(x)}${mm.closed ? ' · cerrado' : ''}</div></div><div class="r"><b class="${l < 0 ? 'rd' : ''}">${money(l)}</b>${l >= 0 && l < inc(mm) * 0.1 ? '<span class="pill pen">ajustado</span>' : ''}</div></div>`; }).join('')}</div>`;
  return { title: 'Resumen', sub: monthName(k), body: h };
}

/* ---------- vista: PAGOS ---------- */
function vPag() {
  const ks = monthKeys(); if (!ks.length) return { title: 'Pagos', body: '<div class="empty">Sin meses todavía.</div>' };
  const k = selMonth('month'), m = S.months[k], items = m.items.slice();
  const withDue = items.filter(i => i.due || i.status === 'atrasado').sort((a, b) => (a.due || 0) - (b.due || 0));
  const rest = items.filter(i => !(i.due || i.status === 'atrasado'));
  const row = it => `<div class="row">
    <span class="chk ${it.status === 'pagado' ? 'd' : ''}" data-act="toggle" data-m="${k}" data-i="${it.id}">${it.status === 'pagado' ? mascot(19) : ''}</span>
    <div class="mid tap" data-act="itemEdit" data-m="${k}" data-i="${it.id}"><div class="t" style="${it.status === 'noaplica' ? 'opacity:.5' : ''}">${esc(it.concept)}</div><small>${dueTxt(m, it)}${it.trackKey ? ' · con seguimiento' : ''}</small></div>
    <div class="r tap" data-act="itemEdit" data-m="${k}" data-i="${it.id}"><b>${money(amt(it))}</b>${pillFor(m, it)}</div></div>`;
  const paid = paidTotal(m), tot = planTotal(m);
  let h = chips(ks, k, 'setMonth') + `<div class="card"><div class="two"><div class="tap" data-act="incEdit" data-m="${k}"><small class="mu">Ingreso ✎</small><div class="big">${money(inc(m))}</div></div><div><small class="mu">Te sobra del plan</small><div class="big ${libre(m) < 0 ? 'rd' : 'g'}">${money(libre(m))}</div></div></div>
   <div style="display:flex;justify-content:space-between;font-size:13px;margin-top:10px"><span>Pagado ${money(paid)}</span><span>Plan ${money(tot)}</span></div><div class="bar"><i style="width:${tot ? Math.min(100, paid / tot * 100) : 0}%"></i></div>
   ${m.closed ? '<div class="note">Mes cerrado. Puedes ver el detalle en Más → Historial.</div>' : ''}</div>`;
  if (mod('extras')) h += extraCard(k);
  h += `<div class="card"><h3>Con fecha de pago</h3>${withDue.map(row).join('') || '<div class="empty">Ninguno</div>'}</div>`;
  h += `<div class="card"><h3>Presupuesto sin fecha</h3>${rest.map(row).join('') || '<div class="empty">Ninguno</div>'}</div>`;
  h += `<button class="btn s" data-act="itemNew" data-m="${k}">+ Agregar concepto</button>`;
  if (!m.closed) h += `<button class="btn" data-act="closeMonth" data-m="${k}">${T().clsBtn(monthName(k).split(' ')[0].toLowerCase())}</button>`;
  h += `<button class="btn s" data-act="planMonth">+ Planificar mes siguiente</button>`;
  return { title: 'Pagos', sub: 'Toca el cuadro para marcar pagado', body: h };
}

/* ---------- vista: GASTOS ---------- */
function vLib() {
  const ks = monthKeys(); if (!ks.length) return { title: 'Gastos', body: '<div class="empty">Sin meses todavía.</div>' };
  const k = selMonth('lmonth'), m = S.months[k], dsp = disponible(m), gs = spentFree(k), gsAll = spentAll(k), t = T();
  const ex = expOf(k).sort((a, b) => b.date.localeCompare(a.date));
  const byCat = {}; ex.forEach(e => byCat[e.cat] = (byCat[e.cat] || 0) + e.amount);
  const wk = +S.settings.weekly || 0, sp = weekSpent();
  let h = chips(ks, k, 'setLMonth') + `<div class="card"><h3>Disponible en el mes</h3>
   <div style="display:flex;justify-content:space-between;font-size:13px"><span>Gastado ${money(gs)}</span><span>de ${money(dsp)}</span></div>
   <div class="bar"><i class="${gs > dsp ? 'w' : ''}" style="width:${dsp > 0 ? Math.min(100, gs / dsp * 100) : 100}%"></i></div>
   <div class="big ${dsp - gs < 0 ? 'rd' : 'g'}" style="margin-top:8px">${dsp - gs < 0 ? 'Te pasaste ' + money(gs - dsp) : 'Queda ' + money(dsp - gs)}</div>
   <div class="note">Sobrante del plan ${money(libre(m))} + efectivo para gastar ${money(impr(m))}</div></div>`;
  if (mod('weekly') && wk) h += `<div class="card"><h3>Esta semana <small>límite ${money(wk)}</small></h3><div class="bar"><i class="${sp > wk ? 'w' : ''}" style="width:${Math.min(100, sp / wk * 100)}%"></i></div><div class="${sp > wk ? 'rd' : 'g'}" style="margin-top:6px;font-weight:700">${sp > wk ? t.over + ' ' + money(sp - wk) : 'Quedan ' + money(wk - sp)}</div>${pips(sp, wk)}</div>`;
  const cs = Object.keys(byCat).sort((a, b) => byCat[b] - byCat[a]);
  if (cs.length) h += `<div class="card"><h3>Por categoría</h3>${cs.map(c => `<div class="row"><div class="mid"><div class="t">${esc(c)}</div><div class="bar" style="margin-top:4px"><i style="width:${gsAll ? byCat[c] / gsAll * 100 : 0}%"></i></div></div><div class="r"><b>${money(byCat[c])}</b></div></div>`).join('')}</div>`;
  h += `<div class="card"><h3>Movimientos <small>${ex.length}</small></h3>${ex.map(e => `<div class="row tap" data-act="expEdit" data-id="${e.id}"><div class="mid"><div class="t">${esc(e.desc || e.cat)}</div><small>${fdate(e.date)} · ${esc(e.cat)}${e.track ? ' · de un presupuesto' : ''}</small>${e.note ? '<small style="white-space:pre-wrap">💬 ' + esc(e.note) + '</small>' : ''}</div><div class="r"><b>${money(e.amount)}</b></div></div>`).join('') || '<div class="empty">Aún no hay gastos anotados este mes.</div>'}</div>`;
  h += `<button class="fab" data-act="expNew" aria-label="Anotar gasto">+</button>`;
  return { title: 'Gastos', sub: monthName(k), body: h };
}

/* ---------- vista: AHORRO ---------- */
function vAho() {
  const k = curKey(), m = k && S.months[k], tot = savedTotal(), plan = m ? sumI(act(m).filter(i => i.kind === 'ahorro')) : 0, did = m ? savedIn(k) : 0;
  const goals = S.sgoals || [], inGoals = goals.reduce((a, g) => a + goalSaved(g.id), 0);
  let h = `<div class="card c-yl" style="text-align:center"><div class="bigmas">${mascot(70)}</div><small style="color:var(--ylt)">Llevas ahorrado</small><div class="big" style="font-size:30px">${money(tot)}</div>${(S.smoves || []).length ? '' : '<div class="note">Si ya tenías ahorro, anótalo como primer aporte con la nota "Saldo inicial".</div>'}</div>`;
  if (m) h += `<div class="card"><h3>Ahorro de ${monthName(k).split(' ')[0].toLowerCase()} <small>plan ${money(plan)}</small></h3><div style="display:flex;justify-content:space-between;font-size:13px"><span>Ahorrado ${money(did)}</span><span>${plan ? Math.min(100, Math.round(did / plan * 100)) + '%' : ''}</span></div><div class="bar"><i style="width:${plan ? Math.min(100, did / plan * 100) : 0}%"></i></div><div class="note">Los conceptos de tipo Ahorro que marcas como pagados en Pagos se suman aquí solos.${plan && did >= plan ? ' ¡Cumpliste el plan del mes!' : ''}</div></div>`;
  h += `<div class="two"><button class="btn" data-act="saveIn" style="margin-top:0">+ Guardar ahorro</button><button class="btn s" data-act="saveOut" style="margin-top:0">− Sacar</button></div>`;
  h += `<div class="card" style="margin-top:12px"><h3>Mis metas</h3>${goals.map(g => { const sv = goalSaved(g.id), p = g.target ? Math.max(0, Math.min(1, sv / g.target)) : 0; return `<div class="tap" data-act="goalEdit" data-id="${g.id}" style="padding:9px 0;border-bottom:1px solid var(--row)"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(g.name)}${g.colchon ? ' <span class="pill conf">principal</span>' : ''}</b><span class="mu">${money(sv)} / ${money(g.target)}</span></div>${mascotRow(Math.round(p * 10), 10)}<div class="note" style="margin-top:4px">${Math.round(p * 100)}%${g.target > sv ? ' · faltan ' + money(g.target - sv) : ' · ¡meta cumplida!'}</div></div>`; }).join('') || '<div class="empty">Crea una meta (un viaje, un fondo de emergencia, algo que quieras comprar…) y mira cómo se llena.</div>'}${goals.length ? `<div class="note">Sin meta específica: ${money(tot - inGoals)}</div>` : ''}<button class="btn s" data-act="goalNew">+ Nueva meta</button></div>`;
  const mv = (S.smoves || []).slice().sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 20);
  h += `<div class="card"><h3>Movimientos <small>${(S.smoves || []).length}</small></h3>${mv.map(x => { const g = goals.find(y => y.id === x.goalId); return `<div class="row tap" data-act="moveEdit" data-id="${x.id}"><div class="mid"><div class="t">${esc(x.note || (x.amount < 0 ? 'Retiro' : 'Ahorro'))}</div><small>${fdate(x.date)}${g ? ' · ' + esc(g.name) : ''}${x.itemId ? ' · desde Pagos' : ''}</small></div><div class="r"><b class="${x.amount < 0 ? 'rd' : 'g'}">${x.amount < 0 ? '−' : '+'}${money(Math.abs(x.amount))}</b></div></div>`; }).join('') || '<div class="empty">Aún no hay ahorros anotados.</div>'}</div>`;
  return { title: 'Ahorro', sub: 'Tu dinero guardado y tus metas', body: h };
}

/* ---------- vista: MÁS ---------- */
function vMas() {
  const mi = (ic, bg, t, s, sub) => `<div class="row tap" data-act="go" data-sub="${sub}"><span class="ico" style="background:${bg}">${ic}</span><div class="mid"><div class="t">${t}</div><small>${s}</small></div><span class="mu">›</span></div>`;
  return { title: 'Más', body: `<div class="card menu">
   ${mod('debts') ? mi('💳', 'var(--or)', 'Deudas y tarjetas', 'Saldos, confirmar datos, bitácora', 'deudas') : ''}
   ${mi('📅', 'var(--hds)', 'Historial', 'Meses cerrados y gráficos', 'hist')}
   ${mod('checkins') ? mi('📝', 'var(--yl)', 'Check-ins semanales', S.checkins.length + ' registrados', 'checkins') : ''}
   ${mi('💾', 'var(--gr)', 'Respaldo y datos', 'Exportar, importar, compartir', 'respaldo')}
   ${mi('⚙️', 'var(--gy)', 'Ajustes', 'Moneda, tema, módulos, PIN', 'ajustes')}
   ${mi('❓', 'var(--yl)', 'Cómo funciona', 'Guía rápida de la app', 'ayuda')}</div>
   <div class="note" style="text-align:center">${APP_NAME} · versión ${APP_VERSION}</div>` };
}
function vDeudas() {
  return { title: 'Deudas', back: 1, body: S.debts.map(d => `<div class="card tap" data-act="debtEdit" data-id="${d.id}"><div style="display:flex;justify-content:space-between;align-items:center"><b>${esc(d.name)}</b>${d.est ? '<span class="pill conf">Por confirmar</span>' : '<span class="pill ok">Confirmado</span>'}</div>
    <div class="big" style="margin:6px 0">${money(d.saldo)}${d.est ? '*' : ''}</div><div class="note">${esc(d.nota || '')}</div><div class="note">${d.notes.length} nota${d.notes.length === 1 ? '' : 's'} en la bitácora</div></div>`).join('') + (S.debts.length ? '' : '<div class="empty">Aún no tienes deudas registradas.</div>') + `<button class="btn s" data-act="debtNew">+ Agregar deuda</button>` };
}
function barChart(rows) {
  if (!rows.length) return '<div class="empty">Aún no hay datos.</div>';
  const W = 320, H = 150, mx = Math.max(1, ...rows.flatMap(r => [r.a, r.b])), gw = (W - 20) / rows.length;
  let s = `<svg viewBox="0 0 ${W} ${H + 24}" width="100%">`;
  rows.forEach((r, i) => {
    const x = 10 + i * gw, bw = Math.min(26, gw / 2 - 4), ha = Math.max(1, r.a / mx * H), hb = Math.max(1, r.b / mx * H);
    s += `<rect x="${x + gw / 2 - bw - 1}" y="${H - ha}" width="${bw}" height="${ha}" rx="4" style="fill:var(--b1)"/><rect x="${x + gw / 2 + 1}" y="${H - hb}" width="${bw}" height="${hb}" rx="4" style="fill:var(--b2)"/>
    <text x="${x + gw / 2}" y="${H + 16}" font-size="11" text-anchor="middle">${r.l}</text>`;
  });
  return s + '</svg><div class="note"><span style="color:var(--b1)">■</span> Te sobra del plan &nbsp; <span style="color:var(--b2)">■</span> Gastado</div>';
}
function vHist() {
  const ks = monthKeys(), closed = ks.filter(k => S.months[k].closed);
  const sel = view.hmonth && S.months[view.hmonth] ? view.hmonth : (ks[ks.length - 1] || null);
  let h = `<div class="card"><h3>Te sobra del plan vs. gastado</h3>${barChart(ks.map(k => ({ l: monthShort(k), a: Math.max(0, libre(S.months[k])), b: spentAll(k) })))}</div>`;
  if (sel) {
    const byCat = {}; expOf(sel).forEach(e => byCat[e.cat] = (byCat[e.cat] || 0) + e.amount);
    const cs = Object.keys(byCat).sort((a, b) => byCat[b] - byCat[a]), tot = spentAll(sel);
    h += chips(ks, sel, 'setHMonth') + `<div class="card"><h3>Gasto por categoría <small>${monthName(sel)}</small></h3>${cs.map(c => `<div class="row"><div class="mid"><div class="t">${esc(c)}</div><div class="bar" style="margin-top:4px"><i style="width:${byCat[c] / tot * 100}%"></i></div></div><div class="r"><b>${money(byCat[c])}</b></div></div>`).join('') || '<div class="empty">Sin gastos ese mes.</div>'}</div>`;
  }
  h += `<div class="card"><h3>Meses cerrados</h3>${closed.map(k => { const s = S.months[k].snapshot || {}; return `<div class="row tap" data-act="histDetail" data-k="${k}"><div class="mid"><div class="t">${monthName(k)}</div><small>Pagado ${money(s.paid)} · Gastos ${money(s.spentFree)}</small></div><div class="r"><b>${money((s.income || 0) - (s.paid || 0) - (s.spentFree || 0))}</b><small>sobrante real</small></div></div>`; }).join('') || '<div class="empty">Cuando cierres un mes aparecerá aquí.</div>'}</div>`;
  return { title: 'Historial', back: 1, body: h };
}
function vCheckins() {
  return { title: 'Check-ins', back: 1, body: `<button class="btn" data-act="checkin" style="margin:0 0 12px">Hacer el check-in de esta semana</button>` + `<div class="card">${S.checkins.slice().sort((a, b) => b.week.localeCompare(a.week)).map(c => `<div class="row"><span class="pill ${c.mood === 'bien' ? 'ok' : c.mood === 'regular' ? 'pen' : 'late'}">${c.mood}</span><div class="mid"><div class="t">Semana del ${fdate(c.week)}</div><small>Gastado ${money(c.spent)} de ${money(c.limit)}${c.note ? ' · ' + esc(c.note) : ''}</small></div></div>`).join('') || '<div class="empty">Aún no hay check-ins.</div>'}</div>` };
}
function vRespaldo() {
  const bk = S.settings.lastBackup;
  return { title: 'Respaldo y datos', back: 1, body: `<div class="card"><h3>Estado</h3><div class="note" style="margin:0">Último respaldo: <b>${bk ? new Date(bk).toLocaleDateString('es-DO') : 'nunca'}</b>.<br>Tus datos viven solo en este teléfono. Si borras los datos del navegador o desinstalas la app, se pierden. Respalda seguido.</div></div>
   <button class="btn" data-act="backupNow">Guardar respaldo (.json)</button>
   ${navigator.canShare ? '<button class="btn s" data-act="shareBackup">Compartir respaldo (WhatsApp, Drive…)</button>' : ''}
   <button class="btn s" data-act="csv">Exportar para Excel (.csv)</button>
   <button class="btn s" data-act="importPick">Importar respaldo</button>
   <button class="btn d" data-act="wipe">Borrar todos los datos</button>` };
}
function curName() { const c = CURS.find(x => x[1] === S.settings.sym); return c ? c[2] : 'Personalizada'; }
function vAjustes() {
  const s = S.settings;
  return { title: 'Ajustes', back: 1, body: `<div class="card"><label style="margin-top:0">Tu nombre (opcional)</label><input id="s_name" value="${esc(s.name)}">
   <label>Lo que recibes en cada pago (${esc(s.sym)})</label><input id="s_pc" inputmode="decimal" value="${s.paycheck || ''}">
   <label>Días del mes en que te pagan (separados por coma)</label><input id="s_pd" value="${payDays().join(', ')}">
   ${mod('weekly') ? `<label>Límite de efectivo por semana (${esc(s.sym)})</label><input id="s_wk" inputmode="numeric" value="${s.weekly || ''}">` : ''}
   <div class="note">Al guardar, el ingreso de los meses abiertos se recalcula (pago × días de pago). Si cambiaste a mano el ingreso de un mes, ese mes no se toca.</div>
   <button class="btn" data-act="saveSettings">Guardar</button></div>
   <div class="card"><h3>Moneda</h3><div class="row" style="border:0;padding:0"><div class="mid"><div class="t">${esc(s.sym)}</div><small>${esc(curName())}</small></div><button class="btn s sm" data-act="curPick">Cambiar</button></div><div class="note">Solo cambia el símbolo; no convierte tus montos.</div></div>
   <div class="card"><h3>Tema</h3>${skinGrid(s.skin, 's')}</div>
   <div class="card"><h3>Apariencia</h3><div class="seg" style="margin-top:0">${[['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Oscuro']].map(x => `<button data-act="setTheme" data-t="${x[0]}" class="${(s.theme || 'auto') === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div><div class="note">Automático sigue el modo claro u oscuro de tu teléfono.</div></div>
   <div class="card"><h3>Qué quieres usar</h3>${MODS.map(x => `<div class="row tap" data-act="setMod" data-m="${x[0]}"><div class="mid"><div class="t">${x[1]}</div><small>${x[2]}</small></div><span class="pill ${mod(x[0]) ? 'ok' : 'na'}">${mod(x[0]) ? 'Activado' : 'Apagado'}</span></div>`).join('')}<div class="note">Apagar algo solo lo esconde; no borra tus datos.</div></div>
   <div class="card"><h3>Categorías de gastos</h3><div class="note" style="margin:0 0 8px">${cats().map(esc).join(' · ')}</div><button class="btn s" data-act="catsEdit">Editar categorías</button></div>
   <div class="card"><h3>Seguridad</h3><div class="note" style="margin:0 0 8px">El PIN evita que alguien abra la app en tu teléfono. No cifra los datos.</div>
   <button class="btn s" data-act="pinSet">${s.pinHash ? 'Cambiar PIN' : 'Crear PIN'}</button>${s.pinHash ? '<button class="btn d" data-act="pinOff">Quitar PIN</button>' : ''}</div>` };
}
function vAyuda() {
  const li = (t, d) => `<div class="row" style="align-items:flex-start"><div class="mid"><div class="t">${t}</div><small style="font-size:13px;line-height:1.4">${d}</small></div></div>`;
  return { title: 'Cómo funciona', back: 1, body: `<div class="card">
   ${li('1. Pagos', 'Aquí está todo lo que pagas o reservas cada mes: renta, luz, comida, ahorro… Toca el cuadro de cada concepto cuando lo pagues.')}
   ${li('2. Gastos', 'Anota lo que gastas día a día (el café, un taxi, una salida). Se resta de tu "efectivo para gastar".')}
   ${li('3. Hoy', 'Tu pantalla de inicio: qué vence pronto, cuánto te queda esta semana y este mes.')}
   ${li('4. Cierra el mes', 'Al terminar el mes, ciérralo en Pagos. Se guarda una foto en el Historial y se prepara el mes siguiente con tus conceptos repetidos.')}
   ${li('5. Respaldo', 'Tus datos viven solo en tu teléfono. Guarda un respaldo de vez en cuando (Más → Respaldo y datos) y mándatelo por WhatsApp o correo.')}
   ${li('6. Instalarla', 'En Android (Chrome): menú ⋮ → "Instalar app". En iPhone (Safari): botón Compartir → "Agregar a pantalla de inicio".')}</div>
   <button class="btn" data-act="tour">Ver el recorrido otra vez</button>
   <button class="btn s" data-act="wizard">Volver a ver el asistente de inicio</button>` };
}

/* ---------- primeros pasos y recorrido ---------- */
const STEPS = [
  ['monto', 'Ponle monto a tus conceptos', 'Toca cada uno en Pagos', () => { const m = S.months[curKey()]; return !!m && m.items.length > 0 && act(m).every(i => amt(i) > 0); }, () => A.tab({ t: 'pag' })],
  ['pago', 'Marca tu primer pago', 'Toca el cuadro de un concepto', () => Object.values(S.months).some(m => m.items.some(i => i.status === 'pagado')), () => A.tab({ t: 'pag' })],
  ['gasto', 'Anota tu primer gasto', 'Lo que gastaste hoy', () => S.expenses.length > 0, () => expSheet()],
  ['resp', 'Guarda tu primer respaldo', 'Para no perder tus datos', () => !!S.settings.lastBackup, () => A.go({ sub: 'respaldo' })]
];
function checkSteps() {
  const s = S.settings; if (!Array.isArray(s.steps)) return;
  let ch = false; STEPS.forEach(x => { if (!s.steps.includes(x[0]) && x[3]()) { s.steps.push(x[0]); ch = true; } });
  if (ch) save();
}
function stepsCard() {
  const s = S.settings; if (!Array.isArray(s.steps) || s.stepsHide) return '';
  const n = s.steps.length, all = n >= STEPS.length;
  return `<div class="card steps"><h3>Primeros pasos <small>${n} de ${STEPS.length}</small></h3><div class="bar" style="margin:0 0 6px"><i style="width:${n / STEPS.length * 100}%"></i></div>` +
    (all ? `<div class="note g" style="font-weight:700;font-size:14px">¡Completaste los primeros pasos! Ya dominas lo básico.</div><button class="btn s" data-act="stepsHide">Cerrar esta tarjeta</button>`
      : STEPS.map((x, i) => { const d = s.steps.includes(x[0]); return `<div class="row ${d ? 'sd' : 'tap'}" ${d ? '' : `data-act="step" data-i="${i}"`}><span class="chk ${d ? 'd' : ''}">${d ? mascot(19) : ''}</span><div class="mid"><div class="t">${x[1]}</div><small>${x[2]}</small></div>${d ? '' : '<span class="mu">›</span>'}</div>`; }).join('') + `<button class="lnk sm" data-act="stepsHide">Ocultar</button>`) + `</div>`;
}
let tour = null, tourHl = [];
const TOUR = [
  { tab: 'pag', hl: ['pag'], t: 'Pagos: tu plan del mes', d: 'Aquí está todo lo que pagas o reservas cada mes. Toca un concepto para ponerle su monto, y toca el cuadro de la izquierda cuando lo pagues.' },
  { tab: 'lib', hl: ['lib'], t: 'Gastos: anota el día a día', d: 'Con el botón + registras lo que gastas (el café, un taxi, una salida). Se resta de tu efectivo para gastar.' },
  { tab: 'hoy', hl: ['hoy', 'res'], t: 'Hoy y Resumen', d: 'Hoy te dice qué vence pronto y cuánto te queda. Resumen te muestra cómo se reparte tu ingreso y cómo vas con tus deudas.' },
  { tab: 'mas', hl: ['mas'], t: 'Cuida tus datos', d: 'Todo vive solo en este teléfono. En Más → Respaldo y datos guarda un respaldo de vez en cuando. Ahí también cambias el tema y lo que usas.' }
];
function startTour() { tour = { i: 0 }; document.body.classList.add('touron'); tourRender(); }
function tourRender() {
  const st = TOUR[tour.i], el = $('#tour'); tourHl = st.hl; view.tab = st.tab; view.sub = null; render();
  el.hidden = false; el.style.bottom = ($('#nav').offsetHeight || 60) + 'px';
  el.innerHTML = `<div class="tcard"><button class="lnk sk" data-t="end">Saltar</button><div class="bigmas">${mascot(76)}</div><h2>${st.t}</h2><p>${st.d}</p><div class="dots">${TOUR.map((_, i) => `<i class="${i === tour.i ? 'on' : ''}"></i>`).join('')}</div><button class="btn" data-t="next">${tour.i === TOUR.length - 1 ? '¡Empezar!' : 'Siguiente'}</button></div>`;
}
function tourEnd() {
  tour = null; tourHl = []; S.settings.tour = true; save(); $('#tour').hidden = true; $('#tour').innerHTML = ''; document.body.classList.remove('touron');
  view = { tab: 'hoy', sub: null, month: null, lmonth: null, hmonth: null }; render();
}
document.addEventListener('click', e => { const b = e.target.closest('#tour [data-t]'); if (!b || !tour) return; if (b.dataset.t === 'end') return tourEnd(); if (tour.i >= TOUR.length - 1) return tourEnd(); tour.i++; tourRender(); });

/* ---------- render ---------- */
function tabs() {
  const t = [['hoy', mascot(21), 'Hoy'], ['res', '▦', 'Resumen'], ['pag', '✓', 'Pagos'], ['lib', '＄', 'Gastos']];
  if (mod('savings')) t.push(['aho', '🐷', 'Ahorro']);
  t.push(['mas', '☰', 'Más']); return t;
}
function render() {
  if (view.tab === 'aho' && !mod('savings')) view.tab = 'hoy';
  if (view.sub === 'deudas' && !mod('debts')) view.sub = null;
  checkSteps();
  let v;
  if (view.tab === 'mas' && view.sub) v = { deudas: vDeudas, hist: vHist, checkins: vCheckins, respaldo: vRespaldo, ajustes: vAjustes, ayuda: vAyuda }[view.sub]();
  else v = { hoy: vHoy, res: vRes, pag: vPag, lib: vLib, aho: vAho, mas: vMas }[view.tab]();
  $('#top').innerHTML = `${v.back ? '<button data-act="back">‹ Atrás</button>' : ''}<div class="tt"><h1>${v.title}</h1>${v.sub ? `<p>${esc(v.sub)}</p>` : ''}</div><span class="topmas">${mascot(34)}</span>`;
  const keep = $('#app').scrollTop;
  $('#app').innerHTML = v.body;
  $('#app').scrollTop = keep;
  document.querySelectorAll('#app .empty').forEach(e => { if (e.textContent.trim().length > 14) e.classList.add('em'); });
  $('#nav').innerHTML = tabs().map(t => `<button class="${view.tab === t[0] ? 'on' : ''}${tourHl.includes(t[0]) ? ' hl' : ''}" data-act="tab" data-t="${t[0]}"><b>${t[1]}</b>${t[2]}</button>`).join('');
}

/* ---------- hojas (formularios) ---------- */
function itemSheet(mk, id) {
  const m = S.months[mk], it = id ? m.items.find(i => i.id === id) : { id: uid(), concept: '', kind: 'gasto', amount: 0, due: null, debtId: null, recurring: true, status: 'pendiente', paidDate: null, applied: 0, _new: true };
  const kinds = Object.keys(KINDS).filter(x => x !== 'ahorro' || mod('savings') || it.kind === 'ahorro');
  const body = `<label>Concepto</label><input name="concept" value="${esc(it.concept)}" placeholder="Ej: Alquiler, Luz, Supermercado">
   <div class="two"><div><label>Monto (${esc(sym())})</label><input name="amount" inputmode="decimal" value="${it.amount || ''}" placeholder="0"></div><div><label>Día de vencimiento</label><input name="due" inputmode="numeric" value="${it.due || ''}" placeholder="1–31"></div></div>
   <label>Tipo</label><select name="kind">${kinds.map(s => `<option value="${s}" ${it.kind === s ? 'selected' : ''}>${KINDS[s]}</option>`).join('')}</select>
   <label>Estado</label><select name="status">${Object.keys(ST).map(s => `<option value="${s}" ${it.status === s ? 'selected' : ''}>${ST[s]}</option>`).join('')}</select>
   ${mod('debts') && S.debts.length ? `<label>Descuenta del saldo de la deuda</label><select name="debtId"><option value="">— ninguna —</option>${S.debts.map(d => `<option value="${d.id}" ${it.debtId === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select>` : ''}
   <label>Fecha de pago</label><input name="paidDate" type="date" value="${it.paidDate || ''}">
   ${mod('track') ? `<label class="sw"><input name="track" type="checkbox" ${it.trackKey ? 'checked' : ''}> Anotar gastos contra este presupuesto (como transporte)</label>` : ''}
   <label class="sw"><input name="recurring" type="checkbox" ${it.recurring ? 'checked' : ''}> Repetir cada mes (se copia al cerrar)</label>
   <button class="btn" data-sa="save">Guardar</button>${it._new ? '' : '<button class="btn d" data-sa="del">Eliminar concepto</button>'}`;
  sheet(it._new ? 'Nuevo concepto' : 'Editar concepto', body, {
    save: (b, o) => {
      const c = val(o, 'concept').trim(); if (!c) return toast('Escribe el concepto');
      if (!it._new) setStatus(it, 'pendiente');
      it.concept = c; it.amount = num(val(o, 'amount'));
      it.due = num(val(o, 'due')) || null; it.kind = val(o, 'kind'); it.debtId = val(o, 'debtId') || null; it.recurring = chkv(o, 'recurring');
      if (o.querySelector('[name=track]')) it.trackKey = chkv(o, 'track') ? (it.trackKey || 'k' + uid()) : null;
      const st = val(o, 'status'), pd = val(o, 'paidDate') || null;
      delete it._new; if (!m.items.includes(it)) m.items.push(it);
      it.status = 'pendiente'; setStatus(it, st, pd);
      save(); closeSheet(); render();
    },
    del: () => ask('¿Eliminar este concepto del mes?' + (it.applied ? ' Se revertirá el pago aplicado a la deuda.' : ''), 'Eliminar', () => { setStatus(it, 'pendiente'); m.items = m.items.filter(i => i !== it); save(); closeSheet(); render(); }, true)
  });
}
function expSheet(id) {
  const cl = cats(), e = id ? S.expenses.find(x => x.id === id) : { id: uid(), date: todayISO(), desc: '', cat: cl[0], amount: 0, _new: true };
  const tk = mod('track') ? trackItems(S.months[curKey()]) : [], list = cl.includes(e.cat) ? cl : cl.concat([e.cat]);
  sheet(e._new ? 'Anotar gasto' : 'Editar gasto', `<label>Monto (${esc(sym())})</label><input name="amount" inputmode="decimal" value="${e.amount || ''}" autofocus>
   <label>Descripción</label><input name="desc" value="${esc(e.desc)}" placeholder="¿En qué fue?">
   <label>Categoría</label><select name="cat">${list.map(c => `<option ${e.cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
   ${tk.length ? `<label>Se descuenta de</label><select name="track"><option value="">Efectivo para gastar (libre)</option>${tk.map(i => `<option value="${i.trackKey}" ${e.track === i.trackKey ? 'selected' : ''}>${esc(i.concept)}</option>`).join('')}</select>` : ''}
   <label>Comentario (opcional)</label><input name="note" value="${esc(e.note || '')}" placeholder="Algo que quieras recordar">
   <label>Fecha</label><input name="date" type="date" value="${e.date}">
   <button class="btn" data-sa="save">Guardar</button>${e._new ? '' : '<button class="btn d" data-sa="del">Eliminar</button>'}`, {
    save: (b, o) => {
      const a = num(val(o, 'amount')); if (a <= 0) return toast('Pon el monto');
      e.amount = a; e.desc = val(o, 'desc').trim(); e.cat = val(o, 'cat'); e.date = val(o, 'date') || todayISO(); e.note = val(o, 'note').trim();
      const t = o.querySelector('[name=track]'); if (t) { if (t.value) e.track = t.value; else delete e.track; }
      if (e._new) { delete e._new; S.expenses.push(e); }
      const k = e.date.slice(0, 7); if (!S.months[k]) toast('Ese mes no está en tu plan; el gasto cuenta solo en la semana.');
      save(); closeSheet(); render();
    },
    del: () => { S.expenses = S.expenses.filter(x => x !== e); save(); closeSheet(); render(); }
  });
}
function debtSheet(id) {
  const d = id ? debt(id) : { id: uid(), name: '', original: 0, saldo: 0, est: false, nota: '', notes: [], _new: true };
  const logs = () => d.notes.slice().reverse().map(n => `<div class="row"><div class="mid"><div class="t" style="font-weight:500">${esc(n.t)}</div><small>${fdate(n.d)}</small></div></div>`).join('') || '<div class="empty" style="padding:8px">Sin notas.</div>';
  sheet(d._new ? 'Nueva deuda' : esc(d.name), `<label>Nombre</label><input name="name" value="${esc(d.name)}" placeholder="Ej: Tarjeta, préstamo del banco">
   <div class="two"><div><label>Monto original</label><input name="original" inputmode="decimal" value="${d.original || ''}"></div><div><label>Saldo actual</label><input name="saldo" inputmode="decimal" value="${d.saldo || ''}"></div></div>
   <label class="sw"><input name="est" type="checkbox" ${d.est ? 'checked' : ''}> Saldo por confirmar (estimado)</label>
   <label>Detalles</label><textarea name="nota">${esc(d.nota)}</textarea>
   <button class="btn" data-sa="save">Guardar</button>
   ${d._new ? '' : `<label style="margin-top:16px">Bitácora (llamadas, acuerdos, referencias)</label><div class="two" style="grid-template-columns:1fr auto"><input name="newnote" placeholder="Escribe una nota"><button class="btn sm" data-sa="addnote">Agregar</button></div><div id="logs">${logs()}</div><button class="btn d" data-sa="del">Eliminar deuda</button>`}`, {
    save: (b, o) => {
      const nm = val(o, 'name').trim(); if (!nm) return toast('Pon un nombre');
      d.name = nm; d.original = num(val(o, 'original')); d.saldo = num(val(o, 'saldo')); d.est = chkv(o, 'est'); d.nota = val(o, 'nota');
      if (d._new) { delete d._new; S.debts.push(d); } save(); closeSheet(); render();
    },
    addnote: (b, o) => { const t = val(o, 'newnote').trim(); if (!t) return; d.notes.push({ d: todayISO(), t }); save(); o.querySelector('#logs').innerHTML = logs(); o.querySelector('[name=newnote]').value = ''; render(); },
    del: () => ask('¿Eliminar esta deuda? Los pagos vinculados dejarán de descontar.', 'Eliminar', () => { S.debts = S.debts.filter(x => x !== d); Object.values(S.months).forEach(m => m.items.forEach(i => { if (i.debtId === d.id) i.debtId = null; })); save(); closeSheet(); render(); }, true)
  });
}
function checkinSheet() {
  const ws = isoDate(weekStart()), sp = weekSpent(), lim = +S.settings.weekly || 0; let mood = !lim || sp <= lim ? 'bien' : 'mal';
  sheet('Check-in semanal', `<p style="line-height:1.4">Esta semana gastaste <b>${money(sp)}</b>${lim ? ' de un límite de <b>' + money(lim) + '</b>' : ''}. ¿Cómo te fue?</p>
   <div class="seg"><button data-sa="m_bien" class="g1 ${mood === 'bien' ? 'on' : ''}">Bien</button><button data-sa="m_regular" class="g2">Regular</button><button data-sa="m_mal" class="g3 ${mood === 'mal' ? 'on' : ''}">Mal</button></div>
   <label>¿Qué pasó? (opcional)</label><textarea name="note"></textarea><button class="btn" data-sa="save">Guardar check-in</button>`, (() => {
    const setM = v => (b, o) => { mood = v; o.querySelectorAll('.seg button').forEach(x => x.classList.remove('on')); b.classList.add('on'); };
    return { m_bien: setM('bien'), m_regular: setM('regular'), m_mal: setM('mal'), save: (b, o) => { S.checkins = S.checkins.filter(c => c.week !== ws); S.checkins.push({ week: ws, mood, spent: sp, limit: lim, note: val(o, 'note').trim() }); save(); closeSheet(); render(); toast('Check-in guardado'); } };
  })());
}
function closeSheetMonth(k) {
  const m = S.months[k], carry = m.items.filter(i => i.kind === 'pago' && (i.status === 'pendiente' || i.status === 'atrasado') && amt(i) > 0);
  const nk = nextKey(k);
  sheet('Cerrar ' + monthName(k), `<p style="line-height:1.45">Se guarda una foto del mes en el Historial: plan, pagado y gastos por categoría. Se crea <b>${monthName(nk)}</b> con tus conceptos repetidos.</p>
   <div class="row"><div class="mid"><div class="t">Pagado</div></div><div class="r"><b>${money(paidTotal(m))}</b></div></div>
   <div class="row"><div class="mid"><div class="t">Gastos anotados</div></div><div class="r"><b>${money(spentAll(k))}</b></div></div>
   <div class="row"><div class="mid"><div class="t">Pagos sin hacer que pasan al mes siguiente</div><small>${carry.map(i => esc(i.concept)).join(', ') || 'ninguno'}</small></div><div class="r"><b>${money(sumI(carry))}</b></div></div>
   <button class="btn" data-sa="ok">Cerrar mes</button>`, {
    ok: () => {
      m.snapshot = snapshot(m); m.closed = true;
      const n = S.months[nk] || makeNext(k);
      carry.forEach(i => n.items.push({ id: uid(), concept: i.concept + ' (atraso)', kind: 'pago', amount: amt(i), due: null, debtId: i.debtId, recurring: false, status: 'atrasado', paidDate: null, applied: 0 }));
      view.month = nk; save(); closeSheet(); render(); toast(T().cls);
    }
  });
}
function extraSheet(id) {
  const e = id ? S.extras.find(x => x.id === id) : { id: uid(), date: todayISO(), desc: '', amount: 0, _new: true };
  sheet(e._new ? 'Ingreso extra' : 'Editar ingreso extra', `<label>Monto (${esc(sym())})</label><input name="amount" inputmode="decimal" value="${e.amount || ''}"><label>¿De dónde vino?</label><input name="desc" value="${esc(e.desc)}" placeholder="Trabajo extra, venta, regalo…"><label>Fecha</label><input name="date" type="date" value="${e.date}"><button class="btn" data-sa="save">Guardar</button>${e._new ? '' : '<button class="btn d" data-sa="del">Eliminar</button>'}`, {
    save: (b, o) => {
      const a = num(val(o, 'amount')); if (a <= 0) return toast('Pon el monto');
      e.amount = a; e.desc = val(o, 'desc').trim(); e.date = val(o, 'date') || todayISO();
      if (e._new) { delete e._new; S.extras.push(e); }
      save(); closeSheet(); render(); toast(S.months[e.date.slice(0, 7)] ? T().ext : 'Guardado, pero ese mes no está en tu plan todavía');
    },
    del: () => { S.extras = S.extras.filter(x => x !== e); save(); closeSheet(); render(); }
  });
}
function extraCard(k) {
  const ex = (S.extras || []).filter(e => e.date.startsWith(k)).sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="card"><h3>Ingresos extra <small>${ex.length ? '+' + money(extraTotal(k)) : ''}</small></h3>${ex.map(e => `<div class="row tap" data-act="extraEdit" data-id="${e.id}"><div class="mid"><div class="t">${esc(e.desc || 'Ingreso extra')}</div><small>${fdate(e.date)}</small></div><div class="r"><b class="g">+${money(e.amount)}</b></div></div>`).join('') || '<div class="note" style="margin:0 0 4px">Lo que te entre aparte del sueldo se suma al ingreso del mes.</div>'}<button class="btn s" data-act="extraNew">+ Agregar ingreso extra</button></div>`;
}
function notesCard() {
  const all = S.notes || [], ns = all.slice().sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 4);
  return `<div class="card"><h3>Comentarios <small>${all.length ? all.length + ' en total' : ''}</small></h3>
   <textarea id="hnote" rows="2" placeholder="¿Algo que anotar de hoy? Una idea, un pendiente, cómo te fue con tus gastos…"></textarea>
   <button class="btn s" data-act="noteAdd">Guardar comentario</button>
   ${ns.map(n => `<div class="row tap" data-act="noteEdit" data-id="${n.id}"><div class="mid"><div class="t" style="font-weight:500;white-space:pre-wrap">${esc(n.text)}</div><small>${fdate(n.date)}</small></div></div>`).join('')}
   ${all.length > 4 ? '<button class="btn s sm" data-act="notesAll" style="margin-top:8px">Ver todos</button>' : ''}</div>`;
}
function noteSheet(id) {
  const n = S.notes.find(x => x.id === id); if (!n) return;
  sheet('Comentario', `<label>Comentario</label><textarea name="text" rows="4">${esc(n.text)}</textarea><label>Fecha</label><input name="date" type="date" value="${n.date}"><button class="btn" data-sa="save">Guardar</button><button class="btn d" data-sa="del">Eliminar</button>`, {
    save: (b, o) => { const t = val(o, 'text').trim(); if (!t) return toast('Escribe algo'); n.text = t; n.date = val(o, 'date') || n.date; save(); closeSheet(); render(); },
    del: () => { S.notes = S.notes.filter(x => x !== n); save(); closeSheet(); render(); }
  });
}
function moveSheet(id, out) {
  const x = id ? S.smoves.find(y => y.id === id) : { id: uid(), date: todayISO(), amount: 0, note: '', goalId: null, _new: true };
  if (!x) return; if (id) out = x.amount < 0;
  const auto = !!x.itemId;
  sheet(x._new ? (out ? 'Sacar del ahorro' : 'Guardar ahorro') : 'Editar movimiento', `<label>Monto (${esc(sym())})</label><input name="amount" inputmode="decimal" value="${x._new ? '' : Math.abs(x.amount)}" ${auto ? 'readonly' : ''}>
   ${auto ? '<div class="note">Este aporte viene de un pago marcado en Pagos. Para quitarlo, desmarca ese pago.</div>' : ''}
   <label>Para qué meta</label><select name="goal"><option value="">Sin meta específica</option>${(S.sgoals || []).map(g => `<option value="${g.id}" ${x.goalId === g.id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select>
   <label>Nota (opcional)</label><input name="note" value="${esc(x.note)}" placeholder="${out ? 'Ej: emergencia' : 'Ej: extra de la semana'}">
   <label>Fecha</label><input name="date" type="date" value="${x.date}">
   <button class="btn" data-sa="save">Guardar</button>${x._new || auto ? '' : '<button class="btn d" data-sa="del">Eliminar</button>'}`, {
    save: (b, o) => { if (!auto) { const a = num(val(o, 'amount')); if (a <= 0) return toast('Pon el monto'); x.amount = out ? -a : a; } x.goalId = val(o, 'goal') || null; x.note = val(o, 'note').trim(); x.date = val(o, 'date') || todayISO(); if (x._new) { delete x._new; S.smoves.push(x); } save(); closeSheet(); render(); toast(out ? 'Retiro anotado' : T().sav); },
    del: () => { S.smoves = S.smoves.filter(y => y !== x); save(); closeSheet(); render(); }
  });
}
function goalSheet(id) {
  const g = id ? S.sgoals.find(y => y.id === id) : { id: uid(), name: '', target: 0, colchon: false, _new: true };
  sheet(g._new ? 'Nueva meta' : 'Editar meta', `<label>¿Qué quieres lograr?</label><input name="name" value="${esc(g.name)}" placeholder="Ej: fondo de emergencia, viaje, celular nuevo"><label>¿Cuánto necesitas? (${esc(sym())})</label><input name="target" inputmode="decimal" value="${g.target || ''}"><label class="sw"><input name="colchon" type="checkbox" ${g.colchon ? 'checked' : ''}> Es mi meta principal (los pagos tipo Ahorro entran aquí)</label><button class="btn" data-sa="save">Guardar</button>${g._new ? '' : '<button class="btn d" data-sa="del">Eliminar meta</button><div class="note">Lo que ya ahorraste para esta meta no se pierde: pasa a "sin meta específica".</div>'}`, {
    save: (b, o) => { const n = val(o, 'name').trim(); if (!n) return toast('Ponle nombre'); g.name = n; g.target = num(val(o, 'target')); g.colchon = chkv(o, 'colchon'); if (g._new) { delete g._new; S.sgoals.push(g); } if (g.colchon) S.sgoals.forEach(y => { if (y !== g) y.colchon = false; }); save(); closeSheet(); render(); },
    del: () => { S.sgoals = S.sgoals.filter(y => y !== g); S.smoves.forEach(y => { if (y.goalId === g.id) y.goalId = null; }); save(); closeSheet(); render(); }
  });
}

/* ---------- selectores de moneda y tema ---------- */
function curGrid(sel, a) {
  const known = CURS.some(c => c[1] === sel);
  return `<div class="curg">${CURS.map(c => `<button class="cb ${c[1] === sel ? 'on' : ''}" data-${a === 'w' ? 'w' : 'sa'}="cur" data-c="${c[0]}" data-s="${esc(c[1])}"><b>${esc(c[1])}</b><small>${c[2]}</small></button>`).join('')}</div>
   <label>¿Otra moneda? Escribe su símbolo</label><input name="othersym" maxlength="6" value="${known ? '' : esc(sel)}" placeholder="Ej: $, £, R$">`;
}
function skinGrid(sel, mode) {
  return `<div class="skg">${Object.keys(SK).map(k => `<button class="sb ${k === sel ? 'on' : ''}" ${mode === 'w' ? 'data-w="skin"' : 'data-act="setSkin"'} data-k="${k}"><span>${mascot(44, false, k)}</span><b>${SK[k].name}</b><small>${SK[k].d}</small></button>`).join('')}</div>`;
}

/* ---------- asistente de bienvenida ---------- */
let W = null;
const WSTEPS = 5;
function wizard() {
  const s = S.settings;
  W = { step: 0, sym: s.sym || 'RD$', name: s.name || '', freq: payDays().length === 2 ? 'q' : payDays().length === 1 ? 'm' : 'o', days: payDays().join(', '), pay: s.paycheck || '', mods: Object.assign({}, S.settings.mods), skin: s.skin || 'neutro', pick: {}, weekly: s.weekly || '' };
  SUGG.forEach((x, i) => W.pick[i] = !!x[2]);
  wizRender();
}
function wizRead() {
  const el = $('#wiz'); if (!el || !W) return;
  const g = n => (el.querySelector('[name=' + n + ']') || {}).value;
  if (W.step === 0) { W.name = (g('name') || '').trim(); const o = (g('othersym') || '').trim(); if (o) W.sym = o; }
  if (W.step === 1) { W.pay = num(g('pay')) || ''; W.days = g('days') || W.days; }
  if (W.step === 4) { W.weekly = num(g('weekly')) || ''; W.extra = (g('extra') || '').trim(); }
}
function wizRender() {
  const el = $('#wiz'); el.hidden = false; document.body.classList.add('wizon');
  const st = W.step; let title, sub, body;
  if (st === 0) {
    title = '¡Hola! Vamos a preparar tu agenda'; sub = 'Paso 1 de ' + WSTEPS;
    body = `<p class="wq">¿Con qué moneda manejas tu dinero?</p>${curGrid(W.sym, 'w')}
      <label>¿Cómo te llamas? (opcional)</label><input name="name" value="${esc(W.name)}" placeholder="Para saludarte en la pantalla de inicio">
      <button class="lnk" data-w="import">Ya tengo un respaldo: importarlo</button>`;
  } else if (st === 1) {
    title = '¿Cómo y cuánto cobras?'; sub = 'Paso 2 de ' + WSTEPS;
    const f = W.freq, mp = f === 'm' ? '30' : f === 'q' ? '15, 30' : W.days;
    body = `<p class="wq">¿Cada cuánto te pagan?</p><div class="seg" style="margin-top:0">${[['m', 'Una vez al mes'], ['q', 'Cada quincena'], ['o', 'Otro']].map(x => `<button data-w="freq" data-f="${x[0]}" class="${f === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
      <label>Días del mes en que te pagan</label><input name="days" value="${esc(f === 'o' ? W.days : mp)}" ${f === 'o' ? '' : 'readonly'} placeholder="Ej: 5, 20">
      <label>¿Cuánto recibes en cada pago? (${esc(W.sym)})</label><input name="pay" inputmode="decimal" value="${W.pay || ''}" placeholder="0">
      <div class="note">Con esto calculo tu ingreso del mes. Luego lo puedes cambiar cuando quieras.</div>`;
  } else if (st === 2) {
    title = '¿Qué quieres usar?'; sub = 'Paso 3 de ' + WSTEPS;
    body = `<p class="wq">Activa solo lo que te sirva. Puedes cambiarlo después en Ajustes.</p>${MODS.map(x => `<div class="row tap mod" data-w="mod" data-m="${x[0]}"><div class="mid"><div class="t">${x[1]}</div><small>${x[2]}</small></div><span class="pill ${W.mods[x[0]] ? 'ok' : 'na'}">${W.mods[x[0]] ? 'Sí' : 'No'}</span></div>`).join('')}`;
  } else if (st === 3) {
    title = 'Escoge tu tema'; sub = 'Paso 4 de ' + WSTEPS;
    body = `<p class="wq">¿Qué te gusta más? Lo ves aplicado ahora mismo.</p>${skinGrid(W.skin, 'w')}`;
  } else {
    title = '¿Qué pagas cada mes?'; sub = 'Paso 5 de ' + WSTEPS;
    const ok = SUGG.map((x, i) => [x, i]).filter(([x]) => x[1] !== 'ahorro' || W.mods.savings);
    body = monthKeys().length ? `<p class="wq">Ya tienes meses creados, así que no agrego conceptos nuevos. Puedes agregarlos en Pagos.</p>${W.mods.weekly ? `<label>Límite de efectivo por semana (${esc(W.sym)}, opcional)</label><input name="weekly" inputmode="decimal" value="${W.weekly || ''}">` : ''}` : `<p class="wq">Toca lo que aplique a ti. Los montos los pones después, en Pagos.</p><div class="chips wrap">${ok.map(([x, i]) => `<button class="${W.pick[i] ? 'on' : ''}" data-w="pick" data-i="${i}">${x[0]}</button>`).join('')}</div>
      <label>Algo más (opcional)</label><input name="extra" placeholder="Ej: Gimnasio" value="${esc(W.extra || '')}">
      ${W.mods.weekly ? `<label>Límite de efectivo por semana (${esc(W.sym)}, opcional)</label><input name="weekly" inputmode="decimal" value="${W.weekly || ''}">` : ''}`;
  }
  el.innerHTML = `<div class="wz"><div class="wz-top"><span class="wz-mas">${mascot(46, false, W.skin)}</span><div><h2>${title}</h2><p>${sub}</p></div></div>
    <div class="wz-body">${body}</div>
    <div class="wz-foot"><div class="dots">${Array.from({ length: WSTEPS }, (_, i) => `<i class="${i === st ? 'on' : ''}"></i>`).join('')}</div>
    <div class="${st > 0 ? 'two' : ''}">${st > 0 ? '<button class="btn s" data-w="back">Atrás</button>' : ''}<button class="btn" data-w="next">${st === WSTEPS - 1 ? 'Crear mi agenda' : 'Siguiente'}</button></div></div></div>`;
  el.querySelector('.wz-body').scrollTop = 0;
}
function wizFinish() {
  const s = S.settings, first = !s.setup, days = parseDays(W.days).length ? parseDays(W.days) : [30], pay = +W.pay || 0;
  s.sym = W.sym; const c = CURS.find(x => x[1] === W.sym); s.cur = c ? c[0] : 'OTRA';
  s.name = W.name; s.mods = Object.assign({}, W.mods); s.skin = W.skin; s.weekly = W.mods.weekly ? (+W.weekly || 0) : 0; s.paycheck = pay; s.paydays = days; s.setup = true; if (first) { s.steps = []; s.stepsHide = false; s.tour = false; }
  const k = todayISO().slice(0, 7);
  if (!S.months[k] && !monthKeys().length) {
    const items = SUGG.map((x, i) => [x, i]).filter(([x, i]) => W.pick[i] && (x[1] !== 'ahorro' || W.mods.savings)).map(([x]) => ({ id: uid(), concept: x[0], kind: x[1], amount: 0, due: null, debtId: null, recurring: true, status: 'pendiente', paidDate: null, applied: 0, trackKey: W.mods.track && x[0] === 'Transporte' ? 'k' + uid() : null }));
    const ex = (W.extra || '').trim(); if (ex) items.push({ id: uid(), concept: ex, kind: 'gasto', amount: 0, due: null, debtId: null, recurring: true, status: 'pendiente', paidDate: null, applied: 0 });
    S.months[k] = { key: k, income: pay * days.length, closed: false, items };
  } else if (monthKeys().length) { applyPay(pay, days); }
  save(); $('#wiz').hidden = true; $('#wiz').innerHTML = ''; document.body.classList.remove('wizon'); W = null;
  view = { tab: 'hoy', sub: null, month: null, lmonth: null, hmonth: null }; applyTheme(); render(); if (first) startTour(); else toast('Cambios guardados');
}
function wizClick(e) {
  const b = e.target.closest('[data-w]'); if (!b || !W) return;
  const a = b.dataset.w;
  if (a === 'cur') { wizRead(); W.sym = b.dataset.s; wizRender(); return; }
  if (a === 'import') { $('#file').click(); return; }
  if (a === 'freq') { wizRead(); W.freq = b.dataset.f; if (W.freq === 'm') W.days = '30'; else if (W.freq === 'q') W.days = '15, 30'; wizRender(); return; }
  if (a === 'mod') { W.mods[b.dataset.m] = !W.mods[b.dataset.m]; wizRender(); return; }
  if (a === 'skin') { W.skin = b.dataset.k; S.settings.skin = W.skin; applyTheme(); wizRender(); return; }
  if (a === 'pick') { wizRead(); W.pick[b.dataset.i] = !W.pick[b.dataset.i]; wizRender(); return; }
  if (a === 'back') { wizRead(); W.step = Math.max(0, W.step - 1); wizRender(); return; }
  if (a === 'next') {
    wizRead();
    if (W.step === 1 && !(+W.pay > 0)) return toast('Pon cuánto recibes en cada pago');
    if (W.step === 1 && !parseDays(W.days).length) return toast('Pon al menos un día de pago');
    if (W.step === WSTEPS - 1) return wizFinish();
    W.step++; wizRender();
  }
}
document.addEventListener('click', e => { if (e.target.closest('#wiz')) wizClick(e); });
document.addEventListener('input', e => { if (e.target.name === 'othersym' && W) { const o = e.target.value.trim(); if (o) { W.sym = o; document.querySelectorAll('#wiz .cb.on').forEach(x => x.classList.remove('on')); } } });

/* ---------- respaldo / importar ---------- */
function exportData() { const c = JSON.parse(JSON.stringify(S)); c.settings.pinHash = null; c.settings.pinSalt = null; return JSON.stringify({ app: 'agenda', version: APP_VERSION, exported: new Date().toISOString(), data: c }, null, 1); }
function fileName() { return 'agenda-respaldo-' + todayISO() + '.json'; }
function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function backupNow() { download(fileName(), exportData(), 'application/json'); S.settings.lastBackup = new Date().toISOString(); save(); toast('Respaldo guardado en Descargas'); render(); }
async function shareBackup() {
  try { const f = new File([exportData()], fileName(), { type: 'application/json' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Respaldo de ' + APP_NAME }); S.settings.lastBackup = new Date().toISOString(); save(); render(); } else toast('Tu navegador no puede compartir archivos'); } catch (e) { }
}
function csv() {
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; const L = [], m = 'Monto ' + sym();
  L.push(['PAGOS'].map(q).join(',')); L.push(['Mes', 'Concepto', 'Tipo', m, 'Estado', 'Vence (día)', 'Fecha pagado'].map(q).join(','));
  monthKeys().forEach(k => S.months[k].items.forEach(i => L.push([monthName(k), i.concept, KINDS[i.kind], amt(i), ST[i.status], i.due || '', i.paidDate || ''].map(q).join(','))));
  L.push(''); L.push(['GASTOS'].map(q).join(',')); L.push(['Fecha', 'Descripción', 'Categoría', m, 'Comentario'].map(q).join(','));
  S.expenses.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(e => L.push([e.date, e.desc, e.cat, e.amount, e.note || ''].map(q).join(',')));
  L.push(''); L.push(['DEUDAS'].map(q).join(',')); L.push(['Deuda', 'Saldo', 'Estimado'].map(q).join(','));
  S.debts.forEach(d => L.push([d.name, d.saldo, d.est ? 'sí' : 'no'].map(q).join(',')));
  L.push(''); L.push(['INGRESOS EXTRA'].map(q).join(',')); L.push(['Fecha', 'Descripción', m].map(q).join(','));
  (S.extras || []).slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(e => L.push([e.date, e.desc, e.amount].map(q).join(',')));
  L.push(''); L.push(['AHORRO'].map(q).join(',')); L.push(['Fecha', 'Nota', 'Meta', m].map(q).join(','));
  (S.smoves || []).slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(x => { const g = (S.sgoals || []).find(y => y.id === x.goalId); L.push([x.date, x.note, g ? g.name : '', x.amount].map(q).join(',')); });
  L.push(''); L.push(['COMENTARIOS'].map(q).join(',')); L.push(['Fecha', 'Comentario'].map(q).join(','));
  (S.notes || []).slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(n => L.push([n.date, n.text].map(q).join(',')));
  download('agenda-' + todayISO() + '.csv', '﻿' + L.join('\n'), 'text/csv;charset=utf-8'); toast('CSV listo (ábrelo con Excel)');
}
function importText(t) {
  try {
    const j = JSON.parse(t), d = j.data; if (j.app !== 'agenda' || !d || !d.months || !d.debts) throw 0;
    ask(`Se reemplazarán los datos de esta app con el archivo (${Object.keys(d.months).length} meses, ${d.debts.length} deudas, ${(d.expenses || []).length} gastos). ¿Continuar?`, 'Importar', () => {
      const pin = { pinHash: S.settings.pinHash, pinSalt: S.settings.pinSalt }, b = blank();
      S = Object.assign(b, d, { settings: Object.assign(b.settings, d.settings || {}, { mods: Object.assign({}, MODS0, (d.settings || {}).mods || {}) }, pin) }); S.settings.setup = true; S.settings.lastBackup = new Date().toISOString();
      if (W) { W = null; $('#wiz').hidden = true; $('#wiz').innerHTML = ''; document.body.classList.remove('wizon'); }
      view = { tab: 'hoy', sub: null, month: null, lmonth: null, hmonth: null }; save(); applyTheme(); render(); toast('Datos importados');
    });
  } catch (e) { toast('Ese archivo no es un respaldo válido de esta app'); }
}

/* ---------- PIN ---------- */
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); }
let hiddenAt = 0;
function showLock() {
  if (!S.settings.pinHash) return;
  const l = $('#lock'); l.hidden = false;
  l.innerHTML = `<div class="bigmas">${mascot(64)}</div><h2>${APP_NAME}</h2><div>Ingresa tu PIN</div><input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off"><div class="err" id="perr"></div><button class="btn" id="pgo">Entrar</button>`;
  const go = async () => { const v = $('#pin').value; if (await sha(S.settings.pinSalt + v) === S.settings.pinHash) { l.hidden = true; l.innerHTML = ''; } else { $('#perr').textContent = 'PIN incorrecto'; $('#pin').value = ''; } };
  $('#pgo').onclick = go; $('#pin').addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); setTimeout(() => $('#pin') && $('#pin').focus(), 50);
}
function pinSheet() {
  sheet(S.settings.pinHash ? 'Cambiar PIN' : 'Crear PIN', `<label>Nuevo PIN (4 a 8 números)</label><input name="p1" type="password" inputmode="numeric" maxlength="8"><label>Repítelo</label><input name="p2" type="password" inputmode="numeric" maxlength="8"><div class="note">Si lo olvidas, la única salida es borrar los datos y restaurar un respaldo. Haz uno antes.</div><button class="btn" data-sa="ok">Guardar PIN</button>`, {
    ok: async (b, o) => { const a = val(o, 'p1'), c = val(o, 'p2'); if (!/^\d{4,8}$/.test(a)) return toast('Usa de 4 a 8 números'); if (a !== c) return toast('No coinciden'); const salt = uid() + uid(); S.settings.pinSalt = salt; S.settings.pinHash = await sha(salt + a); save(); closeSheet(); render(); toast('PIN activado'); }
  });
}
function pinOff() {
  sheet('Quitar PIN', `<label>PIN actual</label><input name="p" type="password" inputmode="numeric" maxlength="8"><button class="btn d" data-sa="ok">Quitar PIN</button>`, {
    ok: async (b, o) => { if (await sha(S.settings.pinSalt + val(o, 'p')) !== S.settings.pinHash) return toast('PIN incorrecto'); S.settings.pinHash = null; S.settings.pinSalt = null; save(); closeSheet(); render(); toast('PIN quitado'); }
  });
}

/* ---------- acciones ---------- */
const A = {
  tab: d => { view.tab = d.t; view.sub = null; render(); $('#app').scrollTop = 0; },
  go: d => { view.tab = 'mas'; view.sub = d.sub; render(); $('#app').scrollTop = 0; },
  back: () => { view.sub = null; render(); },
  setMonth: d => { view.month = d.k; render(); }, setLMonth: d => { view.lmonth = d.k; render(); }, setHMonth: d => { view.hmonth = d.k; render(); },
  toggle: d => { const it = S.months[d.m].items.find(i => i.id === d.i); setStatus(it, it.status === 'pagado' ? 'pendiente' : 'pagado'); save(); render(); const dd = it.debtId && debt(it.debtId), t = T(); toast(it.status !== 'pagado' ? 'Pago deshecho' : dd && dd.saldo <= 0 ? t.dbt(dd.name) : it.kind === 'ahorro' ? t.sav : t.ok); },
  itemEdit: d => itemSheet(d.m, d.i), itemNew: d => itemSheet(d.m),
  expNew: () => expSheet(), expEdit: d => expSheet(d.id),
  debtEdit: d => debtSheet(d.id), debtNew: () => debtSheet(),
  checkin: () => checkinSheet(),
  closeMonth: d => closeSheetMonth(d.m),
  planMonth: () => { const ks = monthKeys(); if (!ks.length) return; const n = makeNext(ks[ks.length - 1]); view.month = n.key; save(); render(); toast(monthName(n.key) + ' creado'); },
  histDetail: d => { const m = S.months[d.k], s = m.snapshot || {}; sheet(monthName(d.k), `<div class="row"><div class="mid"><div class="t">Ingreso</div></div><div class="r"><b>${money(s.income)}</b></div></div><div class="row"><div class="mid"><div class="t">Plan</div></div><div class="r"><b>${money(s.planned)}</b></div></div><div class="row"><div class="mid"><div class="t">Pagado</div></div><div class="r"><b>${money(s.paid)}</b></div></div><div class="row"><div class="mid"><div class="t">Gastos anotados</div></div><div class="r"><b>${money(s.spentFree)}</b></div></div><div class="row"><div class="mid"><div class="t">Ahorrado desde Pagos</div></div><div class="r"><b>${money(s.saved)}</b></div></div>
    <h3 style="margin:14px 0 4px;font-size:13px">Conceptos</h3>${m.items.map(i => `<div class="row"><div class="mid"><div class="t" style="font-weight:500">${esc(i.concept)}</div></div><div class="r"><b>${money(amt(i))}</b>${pillFor(m, i)}</div></div>`).join('')}
    <h3 style="margin:14px 0 4px;font-size:13px">Gastos por categoría</h3>${Object.keys(s.byCat || {}).map(c => `<div class="row"><div class="mid">${esc(c)}</div><div class="r"><b>${money(s.byCat[c])}</b></div></div>`).join('') || '<div class="empty">Sin gastos.</div>'}
    <button class="btn s" data-sa="reopen">Reabrir mes</button>`, { reopen: () => { m.closed = false; save(); closeSheet(); render(); } }); },
  saveSettings: () => {
    const pd = parseDays($('#s_pd').value), pc = num($('#s_pc').value);
    S.settings.name = ($('#s_name').value || '').trim();
    applyPay(pc, pd.length ? pd : payDays());
    if ($('#s_wk')) S.settings.weekly = num($('#s_wk').value);
    save(); toast('Ajustes guardados'); render();
  },
  useWeekly: d => { S.settings.weekly = +d.v; save(); render(); toast('Límite semanal: ' + money(+d.v)); },
  setTheme: d => { S.settings.theme = d.t; save(); applyTheme(); render(); },
  setSkin: d => { S.settings.skin = d.k; save(); applyTheme(); render(); toast('Tema: ' + SK[d.k].name); },
  setMod: d => { S.settings.mods[d.m] = !S.settings.mods[d.m]; save(); render(); },
  curPick: () => sheet('Moneda', curGrid(S.settings.sym, 's') + '<button class="btn" data-sa="okc">Guardar</button>', {
    cur: (b, o) => { o.querySelectorAll('.cb').forEach(x => x.classList.remove('on')); b.classList.add('on'); o.querySelector('[name=othersym]').value = ''; o._sym = b.dataset.s; },
    okc: (b, o) => { const x = (val(o, 'othersym') || '').trim() || o._sym; if (!x) return closeSheet(); S.settings.sym = x; const c = CURS.find(y => y[1] === x); S.settings.cur = c ? c[0] : 'OTRA'; save(); closeSheet(); render(); toast('Moneda: ' + x); }
  }),
  catsEdit: () => sheet('Categorías de gastos', `<label>Una por línea</label><textarea name="c" rows="9">${esc(cats().join('\n'))}</textarea><div class="note">Los gastos que ya anotaste conservan su categoría aunque la quites de la lista.</div><button class="btn" data-sa="ok">Guardar</button><button class="btn s" data-sa="reset">Volver a las de fábrica</button>`, {
    ok: (b, o) => { const l = val(o, 'c').split('\n').map(x => x.trim()).filter(Boolean); if (!l.length) return toast('Deja al menos una categoría'); S.settings.cats = [...new Set(l)]; save(); closeSheet(); render(); toast('Categorías guardadas'); },
    reset: () => { S.settings.cats = null; save(); closeSheet(); render(); }
  }),
  backupNow, shareBackup, csv,
  importPick: () => $('#file').click(),
  wizard: () => { closeSheet(); wizard(); },
  tour: () => startTour(),
  step: d => STEPS[+d.i][4](),
  stepsHide: () => { S.settings.stepsHide = true; save(); render(); },
  wipe: () => ask('Se borrarán TODOS los datos de este teléfono (deudas, meses, gastos). Esto no se puede deshacer. ¿Hiciste un respaldo?', 'Borrar todo', () => { const pin = { pinHash: S.settings.pinHash, pinSalt: S.settings.pinSalt }; S = blank(); Object.assign(S.settings, pin); save(); view = { tab: 'hoy', sub: null }; applyTheme(); render(); wizard(); }, true),
  extraNew: () => extraSheet(), extraEdit: d => extraSheet(d.id),
  noteAdd: () => { const t = ($('#hnote').value || '').trim(); if (!t) return toast('Escribe un comentario'); S.notes.push({ id: uid(), date: todayISO(), text: t }); save(); render(); toast('Comentario guardado'); },
  noteEdit: d => noteSheet(d.id),
  notesAll: () => { const all = S.notes.slice().sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)); sheet('Todos los comentarios', all.map(n => `<div class="row tap" data-sa="ed" data-id="${n.id}"><div class="mid"><div class="t" style="font-weight:500;white-space:pre-wrap">${esc(n.text)}</div><small>${fdate(n.date)}</small></div></div>`).join(''), { ed: b => noteSheet(b.dataset.id) }); },
  saveIn: () => moveSheet(null, false), saveOut: () => moveSheet(null, true), moveEdit: d => moveSheet(d.id),
  goalNew: () => goalSheet(), goalEdit: d => goalSheet(d.id),
  trackNew: d => trackSheet(d.key),
  payEdit: () => sheet('Mi sueldo', `<label>Lo que recibo en cada pago (${esc(sym())})</label><input name="q" inputmode="decimal" value="${S.settings.paycheck || ''}"><label>Días del mes en que me pagan (separados por coma)</label><input name="d" value="${payDays().join(', ')}"><div class="note">Al guardar, el ingreso de los meses abiertos se recalcula (pago × días de pago). Si cambiaste a mano el ingreso de un mes, ese mes no se toca.</div><button class="btn" data-sa="ok">Guardar</button>`, { ok: (b, o) => { const d = parseDays(val(o, 'd')); applyPay(num(val(o, 'q')), d.length ? d : payDays()); save(); closeSheet(); render(); toast('Sueldo actualizado'); } }),
  incEdit: d => { const m = S.months[d.m]; if (!m) return; sheet('Ingreso de ' + monthName(d.m), `<label>Ingreso del mes (${esc(sym())})</label><input name="i" inputmode="decimal" value="${m.income || ''}"><div class="note">Los ingresos extra se suman aparte.</div><label class="sw"><input name="fut" type="checkbox"> Aplicar también a los meses siguientes sin cerrar</label><button class="btn" data-sa="ok">Guardar</button>`, { ok: (b, o) => { const i = num(val(o, 'i')); if (i <= 0) return toast('Pon un monto'); const fut = chkv(o, 'fut'); monthKeys().forEach(k => { if (k === d.m || (fut && k > d.m && !S.months[k].closed)) S.months[k].income = i; }); save(); closeSheet(); render(); toast('Ingreso actualizado'); } }); },
  pinSet: pinSheet, pinOff
};
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (!t || t.closest('#sheet') || t.closest('#wiz')) return; const f = A[t.dataset.act]; if (f) f(t.dataset); });
$('#file').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => importText(r.result); r.readAsText(f); e.target.value = ''; });
document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = Date.now(); else { if (S.settings.pinHash && hiddenAt && Date.now() - hiddenAt > 60000) showLock(); if (swReg) swReg.update().catch(() => { }); if (!W) render(); } });

/* ---------- inicio y actualizaciones ---------- */
let swReg = null;
function showUpdate(w) {
  const u = $('#upd'); u.hidden = false; u.innerHTML = '<span>Hay una versión nueva</span><button id="updgo">Actualizar</button>';
  $('#updgo').onclick = () => { w.postMessage('SKIP_WAITING'); };
}
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloading) return; reloading = true; location.reload(); });
  navigator.serviceWorker.register('sw.js').then(reg => {
    swReg = reg;
    if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
    reg.addEventListener('updatefound', () => { const w = reg.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(w); }); });
  }).catch(() => { });
}
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
applyTheme();
render();
showLock();
if (!S.settings.setup && !monthKeys().length) wizard();
