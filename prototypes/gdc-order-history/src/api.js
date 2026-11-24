// MOCK API. All sorting, filtering, totals and pagination happen here, never in the UI.
// The shapes below double as the DRAFT API CONTRACT (see CONTRACT at the bottom).
import { CURR_ORDER, dayStart, fmtDT } from 'format.js';
import { DAY, LIMITS, NOW_MS } from 'limits.js';

const H = 3600e3;
export { LIMITS };
export const CATEGORIES = ['Live', 'Slots', 'YoPlay', 'Fish Hunter', 'Ocean Hunter'];
export const GAME_TREE = {
  'Live': ['Baccarat', 'Roulette', 'Dragon Tiger', 'Sic Bo', 'Blackjack', 'Bull Bull'],
  'Slots': ['Lucky Fortune', 'Golden Dragon', 'Mega Spin', 'Fruit Party', 'Pharaoh Gold', 'Thunder Reels', 'Wild West'],
  'YoPlay': ['Plinko Plus', 'Crash Rocket', 'Hi-Lo Cards'],
  'Fish Hunter': ['Fish Hunter Classic', 'Fish Hunter Deluxe'],
  'Ocean Hunter': ['Ocean Hunter Classic', 'Ocean Hunter Royal'],
};
export const SLOT_TYPES = ['Classic', 'Video', 'Megaways', 'Jackpot slot', 'Fruit', 'Adventure', 'Mythology', 'Asian'];
export const PIDS_ALL = ['TST', 'PT01', 'PT02', 'EZ01', 'EZ02', 'LK01', 'LK02', 'GD01', 'GD02', 'GD03', 'AS01', 'AS02', 'AS03', 'EU01', 'EU02', 'NA01', 'NA02', 'SA01'];
export const ROLES = {
  root: { label: 'Root (internal administrator)', pids: PIDS_ALL },
  cs: { label: 'Customer service (admin)', pids: PIDS_ALL.slice(0, 9) },
  operator: { label: 'Game operator', pids: ['TST', 'PT01'] },
};
// CNY per 1 unit of currency (mock rates)
const CNY_PER = { CNY: 1, USD: 7.2, KRW: 0.0052, VND: 0.00029, VND2: 0.00029, MYR: 1.55, THB: 0.2, IDR: 0.00045, IDR2: 0.00045, INR: 0.086, JPY: 0.047, MMK: 0.0034, MMK2: 0.0034, AUD: 4.7, EUR: 7.8, GBP: 9.1, SGD: 5.3, CAD: 5.2, HKD: 0.92, BRL: 1.3, ARS: 0.0072, BTC: 650000, ETH: 24000, PHP: 0.13, RUB: 0.078, TRY: 0.21, USDT: 7.2 };
const DATA_CCY = ['CNY', 'USD', 'KRW', 'VND', 'MYR', 'THB', 'IDR', 'JPY', 'EUR', 'GBP', 'SGD', 'HKD'];
const CCY_W = [.30, .18, .10, .06, .06, .06, .05, .05, .04, .03, .03, .04];

// ---------------------------------------------------------------- seeded data
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const R = rng(20261124);
const pick = (a) => a[Math.floor(R() * a.length)];
const wpick = (items, w) => { let x = R(), s = 0; for (let i = 0; i < items.length; i++) { s += w[i]; if (x < s) return items[i]; } return items[items.length - 1]; };
const digits = (n) => { let s = ''; for (let i = 0; i < n; i++) s += Math.floor(R() * 10); return s; };
const letters = (n) => { let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(65 + Math.floor(R() * 26)); return s; };
const r4 = (x) => Math.round(x * 1e4) / 1e4;
const NOW = NOW_MS, START = NOW - 21 * DAY;
const players = ['Dave', 'DAVE', 'daVe', 'Dave123', 'eezeDave'];
for (let i = 0; i < 300; i++) players.push('u' + digits(4));
const pickPlayer = () => (R() < 0.08 ? pick(players.slice(0, 5)) : pick(players.slice(5)));
const pickPid = () => wpick(PIDS_ALL, [.22, ...Array(17).fill(.78 / 17)]);
const ip = () => (R() < 0.05 ? `2001:db8::${Math.floor(R() * 65535).toString(16)}` : `${1 + Math.floor(R() * 222)}.${Math.floor(R() * 256)}.${Math.floor(R() * 256)}.${Math.floor(R() * 254)}`);
const scale = (cur) => 1 / CNY_PER[cur];
const money = (cur, baseCny) => r4(baseCny * scale(cur));
const PLAY = { 'Baccarat': ['Banker', 'Player', 'Tie', 'Banker pair'], 'Roulette': ['Red', 'Black', 'Straight', 'Odd'], 'Dragon Tiger': ['Dragon', 'Tiger', 'Tie'], 'Sic Bo': ['Big', 'Small', 'Triple'], 'Blackjack': ['Main', 'Pair'], 'Bull Bull': ['Banker', 'Player'] };
const LIVE_ROOMS = ['S-Speed Dragon Tiger P08', 'Speed Baccarat B12', 'VIP Roulette R03', 'Classic Baccarat B01', 'Sic Bo Lounge S02', 'Blackjack Royal J05'];
const PREY = ['Shark', 'Crab', 'Turtle', 'Dragon', 'Jellyfish', 'Squid', 'Golden toad'];
const LEVELS = ['Mini', 'Minor', 'Major', 'Grand'];

const ORDERS = [], SCENES = [];
for (let i = 0; i < 14000; i++) {
  const category = wpick(['Live', 'Slots', 'YoPlay'], [.55, .30, .15]);
  const gameType = pick(GAME_TREE[category]);
  const cur = wpick(DATA_CCY, CCY_W);
  const billTime = START + Math.floor(R() * (NOW - START));
  const status = wpick(['Settled', 'Unsettled', 'Cancelled'], [.82, .09, .09]);
  const wagered = money(cur, Math.exp(3 + R() * 5));
  const win = R() < 0.46;
  const gross = status === 'Settled' ? r4(win ? wagered * (0.5 + R() * 7) : -wagered) : 0;
  const hasJp = category !== 'Live' || R() < 0.1;
  const contribute = status === 'Settled' && hasJp ? r4(wagered * 0.01) : 0;
  const payout = status === 'Settled' && hasJp && R() < 0.006 ? r4(wagered * (50 + R() * 400)) : 0;
  ORDERS.push({
    kind: 'order', category, gameType, originalCurrency: cur, billTime, status,
    settleTime: status === 'Settled' ? billTime + (20 + Math.floor(R() * 70)) * 1000 : null,
    orderId: '26' + digits(13), mainOrderId: category === 'Slots' ? '26' + digits(13) : null,
    playerName: pickPlayer(), bettingIp: ip(), pid: pickPid(), device: R() < 0.55 ? 'Mobile' : 'PC',
    grossAmount: gross, wagered, validWagered: status === 'Settled' ? r4(wagered * (0.6 + R() * 0.4)) : 0,
    jackpotContribute: contribute, jackpotPayout: payout, jackpotSettlement: r4(contribute - payout),
    platformType: category, playType: category === 'Live' ? pick(PLAY[gameType]) : null,
    roundId: 'GD0' + digits(8) + letters(2), videoRoom: category === 'Live' ? pick(LIVE_ROOMS) : null,
    slotType: category === 'Slots' ? pick(SLOT_TYPES) : null, yoplayJackpot: category === 'YoPlay' ? R() < 0.3 : false,
  });
}
for (let i = 0; i < 2400; i++) {
  const category = R() < 0.6 ? 'Fish Hunter' : 'Ocean Hunter';
  const cur = wpick(DATA_CCY, CCY_W);
  const startTime = START + Math.floor(R() * (NOW - START - 300000));
  const endTime = startTime + (30 + Math.floor(R() * 210)) * 1000;
  const n = 3 + Math.floor(R() * 6), bullets = [];
  for (let b = 0; b < n; b++) {
    const wag = money(cur, 5 + R() * 120), hit = R() < 0.35;
    const normal = hit ? r4(wag * (1 + R() * 29)) : 0;
    const jp = R() < 0.03 ? r4(wag * 100) : 0;
    bullets.push({
      orderId: '26' + digits(13), billTime: startTime + Math.floor(R() * (endTime - startTime)), preyType: pick(PREY), preyId: 'P' + digits(3),
      wagered: wag, grossAmount: r4(normal - wag), jackpotCommission: r4(wag * 0.01), jackpotCommissionPct: 1, jackpotPayout: jp,
      prizeLevel: jp ? pick(LEVELS) : null, hitStatus: hit ? 'Hit' : 'Miss',
    });
  }
  bullets.sort((a, b) => a.billTime - b.billTime);
  const sum = (k) => r4(bullets.reduce((s, x) => s + x[k], 0));
  const contribute = sum('jackpotCommission'), payout = sum('jackpotPayout');
  const weapons = R() < 0.25 ? Array.from({ length: 1 + Math.floor(R() * 2) }, () => ({ weaponId: 'W' + digits(4), weaponLevel: 1 + Math.floor(R() * 5), power: 2 + Math.floor(R() * 9), weaponHuntCredit: money(cur, 20 + R() * 400) })) : [];
  SCENES.push({
    kind: 'scene', category, gameType: pick(GAME_TREE[category]), originalCurrency: cur, startTime, endTime,
    sceneId: 'SC' + digits(9), roomNumber: 'R' + String(1 + Math.floor(R() * 8)).padStart(2, '0'), roomRatio: r4(0.92 + R() * 0.06),
    playerName: pickPlayer(), bettingIp: ip(), pid: pickPid(), device: R() < 0.55 ? 'Mobile' : 'PC',
    bulletCount: n, wagered: sum('wagered'), grossAmount: sum('grossAmount'), jackpotContribute: contribute, jackpotPayout: payout,
    jackpotSettlement: r4(contribute - payout), bullets, weapons,
  });
}
// Case A projection of a scene (FR-3.2-002 Case A: Bill Time = end time for FH/OH; Round ID = Scene ID; Video/Room = room number)
const sceneToA = (s) => ({
  kind: 'scene', category: s.category, platformType: s.category, gameType: s.gameType, originalCurrency: s.originalCurrency,
  billTime: s.endTime, settleTime: s.endTime, status: 'Settled', orderId: s.bullets[0].orderId, mainOrderId: null,
  playerName: s.playerName, bettingIp: s.bettingIp, pid: s.pid, device: s.device, grossAmount: s.grossAmount, wagered: s.wagered,
  validWagered: s.wagered, jackpotContribute: s.jackpotContribute, jackpotPayout: s.jackpotPayout, jackpotSettlement: s.jackpotSettlement,
  playType: null, roundId: s.sceneId, sceneId: s.sceneId, videoRoom: s.roomNumber, slotType: null, yoplayJackpot: false,
});
const ROWS_A = ORDERS.concat(SCENES.map(sceneToA));

// ---------------------------------------------------------------- control (scenario picker)
export const control = { failSearch: 0, failPopup: 0, thirdParty: true, speed: 'normal' };
const LAT = { fast: 120, normal: 650, slow: 3500 };
const wait = () => new Promise((r) => setTimeout(r, LAT[control.speed] + Math.random() * 120));
export class ApiError extends Error { constructor(code, message, field) { super(message); this.code = code; this.field = field; } }

// ---------------------------------------------------------------- rates
export function rate(from, to, dayOffset = 0) {
  if (from === to) return 1;
  const j = (c) => 1 + 0.015 * Math.sin(dayOffset / 3 + c.charCodeAt(0));
  return (CNY_PER[from] * j(from)) / (CNY_PER[to] * j(to));
}
export async function getExchangeRates(isoDate, tz) {
  await wait(); if (control.failPopup > 0) { control.failPopup--; throw new ApiError(500, 'Exchange rates could not be loaded'); }
  const day = Math.round((dayStart(NOW, tz) - Date.parse(isoDate + 'T00:00:00Z') + tz * 60000) / DAY);
  return { date: isoDate, columns: ['KRW', 'CNY', 'USD'], rows: CURR_ORDER.map((c) => ({ currency: c === 'KER' ? 'KRW' : c, values: ['KRW', 'CNY', 'USD'].map((b) => rate(b, c, day)) })) };
}

// ---------------------------------------------------------------- init
export async function getInit(role) {
  await wait();
  const r = ROLES[role] || ROLES.root;
  return { pids: r.pids, categories: CATEGORIES, gameTree: GAME_TREE, currencies: CURR_ORDER, statuses: ['Settled', 'Unsettled', 'Cancelled'], devices: ['PC', 'Mobile'], slotTypes: SLOT_TYPES, yoplayCategories: ['All', 'Jackpot'], displayCurrencies: ['CNY', 'USD', 'KRW', 'Original'], limits: LIMITS };
}

// ---------------------------------------------------------------- search
const SORT_A = { billTime: (r) => r.billTime, settleTime: (r) => r.settleTime ?? -1, mainOrderId: (r) => r.mainOrderId || '', orderId: (r) => r.orderId, playerName: (r) => r.playerName.toLowerCase(), originalCurrency: (r) => r.originalCurrency, grossAmount: (r) => r._d.grossAmount, wagered: (r) => r._d.wagered, validWagered: (r) => r._d.validWagered, pid: (r) => r.pid, gameType: (r) => r.gameType };
const SORT_B = { startTime: (r) => r.startTime, playerName: (r) => r.playerName.toLowerCase(), originalCurrency: (r) => r.originalCurrency, wagered: (r) => r._d.wagered, grossAmount: (r) => r._d.grossAmount, pid: (r) => r.pid };
const DEFAULT_SORT = { A: { key: 'billTime', dir: 'desc' }, B: { key: 'startTime', dir: 'desc' } };
const FALLBACK = { A: [['billTime', 'desc'], ['orderId', 'asc']], B: [['startTime', 'desc'], ['sceneId', 'asc']] };
export const SORTABLE = { A: Object.keys(SORT_A), B: Object.keys(SORT_B) };

export function caseOf(categories) {
  const c = categories || [];
  return c.length > 0 && c.every((x) => x === 'Fish Hunter' || x === 'Ocean Hunter') ? 'B' : 'A';
}
function validate(q, tz, allowed) {
  const t = q.time || {};
  if (!t.start || !t.end) throw new ApiError(422, 'Date & time is required', 'time');
  if (t.end < t.start) throw new ApiError(422, 'End time must be after start time', 'time');
  if (t.end - t.start > LIMITS.queryMs) throw new ApiError(422, 'The selected period exceeds the maximum range of 7 days', 'time');
  if (t.end > dayStart(NOW, tz) + DAY) throw new ApiError(422, 'End date must not exceed today', 'time');
  if (t.start < NOW - LIMITS.availMs) throw new ApiError(422, 'Start date is outside the 24 months of available data', 'time');
  const bad = (q.pids || []).filter((p) => !allowed.includes(p));
  if (bad.length) throw new ApiError(403, `You do not have permission to search PID ${bad.join(', ')}`, 'pids');
}
function tagTest(tag, rec, caseKey, prefix) {
  const v = tag.value.toLowerCase();
  const eq = (x) => x != null && String(x).toLowerCase() === v;
  const pn = (x) => (prefix ? String(x).toLowerCase().startsWith(v) : eq(x));
  const f = tag.field;
  const orderHit = caseKey === 'B' ? rec.bullets.some((b) => eq(b.orderId)) : eq(rec.orderId);
  if (f === 'orderId') return orderHit;
  if (f === 'playerName') return pn(rec.playerName);
  if (f === 'roundId') return eq(rec.roundId);
  if (f === 'bettingIp') return eq(rec.bettingIp);
  if (f === 'mainBillNo') return eq(rec.mainOrderId);
  if (f === 'sceneId') return eq(rec.sceneId);
  return orderHit || eq(rec.playerName) || eq(rec.roundId) || eq(rec.bettingIp) || eq(rec.mainOrderId) || eq(rec.sceneId);
}
function convert(rec, target) {
  const f = target === 'Original' ? 1 : rate(rec.originalCurrency, target);
  const x = (v) => (v == null ? v : r4(v * f));
  return { grossAmount: x(rec.grossAmount), wagered: x(rec.wagered), validWagered: x(rec.validWagered), jackpotSettlement: x(rec.jackpotSettlement), jackpotContribute: x(rec.jackpotContribute), jackpotPayout: x(rec.jackpotPayout) };
}
function filterRows(q, tz, allowed) {
  validate(q, tz, allowed);
  const cats = q.categories?.length ? q.categories : CATEGORIES;
  const caseKey = caseOf(q.categories);
  const pids = q.pids?.length ? q.pids : allowed;
  const types = q.gameTypes?.length ? new Set(q.gameTypes.map((g) => g.split('|')[1])) : null;
  const tags = q.tags || [];
  const test = (rec) => (q.condition === 'ALL' ? tags.every((t) => tagTest(t, rec, caseKey, q.prefix)) : tags.some((t) => tagTest(t, rec, caseKey, q.prefix)));
  let rows;
  if (caseKey === 'B') rows = SCENES.filter((s) => cats.includes(s.category) && s.startTime >= q.time.start && s.startTime <= q.time.end);
  else rows = ROWS_A.filter((r) => cats.includes(r.category) && r.billTime >= q.time.start && r.billTime <= q.time.end);
  rows = rows.filter((r) => pids.includes(r.pid));
  if (types) rows = rows.filter((r) => types.has(r.gameType));
  if (caseKey === 'A') {
    if (q.devices?.length) rows = rows.filter((r) => q.devices.includes(r.device));
    if (q.currencies?.length) rows = rows.filter((r) => q.currencies.includes(r.originalCurrency));
    if (q.statuses?.length) rows = rows.filter((r) => q.statuses.includes(r.status));
    if (q.slotTypes?.length && cats.includes('Slots') && q.categories?.includes('Slots')) rows = rows.filter((r) => r.category !== 'Slots' || q.slotTypes.includes(r.slotType));
    if (q.yoplay === 'Jackpot' && q.categories?.includes('YoPlay')) rows = rows.filter((r) => r.category !== 'YoPlay' || r.yoplayJackpot);
  }
  if (tags.length) rows = rows.filter(test);
  return { rows, caseKey };
}
function cmp(a, b, fn, dir) { const x = fn(a), y = fn(b); const c = x < y ? -1 : x > y ? 1 : 0; return dir === 'desc' ? -c : c; }

export async function search(q, ctx) {
  await wait();
  if (control.failSearch > 0) { control.failSearch--; throw new ApiError(500, 'The search service did not respond'); }
  const allowed = (ROLES[ctx.role] || ROLES.root).pids, tz = ctx.tz;
  const { rows: found, caseKey } = filterRows(q, tz, allowed);
  const target = q.displayAs || 'CNY';
  const withD = found.map((r) => Object.assign({}, r, { _d: convert(r, target) }));
  const sortMap = caseKey === 'B' ? SORT_B : SORT_A;
  const s = q.sort && sortMap[q.sort.key] ? q.sort : DEFAULT_SORT[caseKey];
  const keyFns = { ...sortMap, orderId: (r) => r.orderId, sceneId: (r) => r.sceneId };
  const chain = [[s.key, s.dir]];
  FALLBACK[caseKey].forEach(([k, d]) => { if (!chain.some((c) => c[0] === k)) chain.push([k, d]); });
  withD.sort((a, b) => { for (const [k, d] of chain) { const c = cmp(a, b, keyFns[k] || sortMap[k], d); if (c) return c; } return 0; });
  const total = withD.length, pages = Math.max(1, Math.ceil(total / LIMITS.pageSize));
  const page = Math.min(Math.max(1, q.page || 1), pages);
  const slice = withD.slice((page - 1) * LIMITS.pageSize, page * LIMITS.pageSize);
  const hasSlotRecords = caseKey === 'A' && withD.some((r) => r.category === 'Slots');
  const rows = slice.map((r) => ({ ...r, display: { ...r._d, currency: target === 'Original' ? r.originalCurrency : target }, _d: undefined, bullets: undefined, weapons: undefined, gameResult: caseKey === 'B' ? control.thirdParty : undefined }));
  return { meta: { case: caseKey, total, page, pages, pageSize: LIMITS.pageSize, hasSlotRecords, displayAs: target, sort: s, tz }, rows };
}

export async function getGrandTotal(q, ctx) {
  await wait();
  if (control.failPopup > 0) { control.failPopup--; throw new ApiError(500, 'Grand total could not be loaded'); }
  const allowed = (ROLES[ctx.role] || ROLES.root).pids;
  const { rows, caseKey } = filterRows(q, ctx.tz, allowed);
  const keys = caseKey === 'B' ? ['grossAmount', 'wagered', 'jackpotSettlement', 'jackpotContribute', 'jackpotPayout'] : ['grossAmount', 'validWagered', 'wagered', 'jackpotSettlement', 'jackpotContribute', 'jackpotPayout'];
  const by = {};
  rows.forEach((r) => { const c = r.originalCurrency; by[c] = by[c] || Object.fromEntries(keys.map((k) => [k, 0])); keys.forEach((k) => { by[c][k] += r[k]; }); });
  const target = q.displayAs || 'CNY';
  const order = CURR_ORDER.filter((c) => by[c]);
  const portions = order.map((c) => ({ currency: c, values: Object.fromEntries(keys.map((k) => [k, r4(by[c][k])])) }));
  let total = null;
  if (target !== 'Original') total = Object.fromEntries(keys.map((k) => [k, r4(order.reduce((s, c) => s + by[c][k] * rate(c, target), 0))]));
  return { case: caseKey, keys, portions, total, displayAs: target, records: rows.length };
}

// Game result pop-up (FR-4): tables for one FH/OH scene
const GEN_SORT = { billTime: (r) => r.billTime, orderId: (r) => r.orderId, preyId: (r) => r.preyId, wagered: (r) => r._d.wagered, grossAmount: (r) => r._d.grossAmount, jackpotCommission: (r) => r._d.jackpotCommission, jackpotCommissionPct: (r) => r.jackpotCommissionPct, jackpotPayout: (r) => r._d.jackpotPayout };
const JP_SORT = { billTime: (r) => r.billTime, orderId: (r) => r.orderId, jackpotPayout: (r) => r._d.jackpotPayout };
const WP_SORT = { billTime: (r) => r.billTime };
export async function getGameResult(req, ctx) {
  await wait();
  if (control.failPopup > 0) { control.failPopup--; throw new ApiError(500, 'Game result could not be loaded'); }
  const sc = SCENES.find((s) => s.sceneId === req.sceneId);
  if (!sc) throw new ApiError(404, 'Scene not found');
  if (!(ROLES[ctx.role] || ROLES.root).pids.includes(sc.pid)) throw new ApiError(403, `You do not have permission for PID ${sc.pid}`);
  const target = req.displayAs || 'CNY', f = target === 'Original' ? 1 : rate(sc.originalCurrency, target);
  const x = (v) => (v == null ? v : r4(v * f));
  const tags = req.tags || [];
  const t1 = (tag, row) => { const v = tag.value.toLowerCase(); if (tag.field === 'orderId') return row.orderId.toLowerCase() === v; if (tag.field === 'playerName') return req.prefix ? sc.playerName.toLowerCase().startsWith(v) : sc.playerName.toLowerCase() === v; return row.orderId.toLowerCase() === v || sc.playerName.toLowerCase() === v; };
  const match = (row) => (!tags.length ? true : req.condition === 'ALL' ? tags.every((t) => t1(t, row)) : tags.some((t) => t1(t, row)));
  const base = sc.bullets.map((b) => ({ ...b, sceneId: sc.sceneId, roomNumber: sc.roomNumber, roomRatio: sc.roomRatio, playerName: sc.playerName, device: sc.device, _d: { wagered: x(b.wagered), grossAmount: x(b.grossAmount), jackpotCommission: x(b.jackpotCommission), jackpotPayout: x(b.jackpotPayout), jackpotCommissionPct: b.jackpotCommissionPct } })).filter(match);
  const table = (rows, sortMap, sort, page, fallback) => {
    const s = sort && sortMap[sort.key] ? sort : { key: 'billTime', dir: 'desc' };
    const chain = [[s.key, s.dir], ['billTime', 'desc'], ['orderId', 'asc']];
    const seen = new Set(), ch = chain.filter(([k]) => (seen.has(k) ? false : seen.add(k)));
    const all = fallback ? rows : rows;
    all.sort((a, b) => { for (const [k, d] of ch) { const fn = sortMap[k] || ((r) => r[k]); const c = cmp(a, b, fn, d); if (c) return c; } return 0; });
    const pages = Math.max(1, Math.ceil(all.length / LIMITS.pageSize)), p = Math.min(Math.max(1, page || 1), pages);
    return { total: all.length, page: p, pages, sort: s, rows: all.slice((p - 1) * LIMITS.pageSize, p * LIMITS.pageSize).map((r) => ({ ...r, display: r._d, _d: undefined })) };
  };
  const jp = base.filter((b) => b.jackpotPayout > 0).map((b) => ({ ...b, prizeLevel: b.prizeLevel }));
  const wp = sc.weapons.map((w, i) => ({ ...w, billTime: sc.startTime + i * 1000, roomNumber: sc.roomNumber, roomRatio: sc.roomRatio, playerName: sc.playerName, _d: { weaponHuntCredit: x(w.weaponHuntCredit) } }));
  const tp = req.tables || {};
  return {
    scene: { sceneId: sc.sceneId, pid: sc.pid, category: sc.category, currency: sc.originalCurrency, displayAs: target },
    general: table(base, GEN_SORT, tp.general?.sort, tp.general?.page),
    jackpot: table(jp, JP_SORT, tp.jackpot?.sort, tp.jackpot?.page),
    weapon: table(wp, WP_SORT, tp.weapon?.sort, tp.weapon?.page),
  };
}

// Draft API contract (documentation only; rendered in the spec overlay)
export const CONTRACT = {
  'POST /order-history/search': { request: '{ pids[], categories[], gameTypes[] ("Category|Type"), devices[], currencies[], statuses[], slotTypes[], yoplay, time{start,end epoch ms}, tags[{field,value}], condition ANY|ALL, prefix, sort{key,dir}, page, displayAs }', response: '{ meta{case A|B,total,page,pages,pageSize 100,hasSlotRecords,displayAs,sort,tz}, rows[] }' },
  'POST /order-history/grand-total': { request: 'same filter body (no sort/page)', response: '{ case, keys[], portions[{currency,values}], total|null, displayAs, records }' },
  'GET /exchange-rates?date=YYYY-MM-DD': { response: '{ date, columns[KRW,CNY,USD], rows[{currency,values[]}] }' },
  'POST /game-result': { request: '{ sceneId, tags[], condition, prefix, tables{general|jackpot|weapon:{sort,page}}, displayAs }', response: '{ scene, general{rows,total,page,pages,sort}, jackpot{...}, weapon{...} }' },
  errors: '{ code 403 permission | 422 validation(field) | 500 failure, message }',
};
export { fmtDT };
