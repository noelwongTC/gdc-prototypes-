// Formatting rules from PRD FR-6-001 rows 8-12 and the Data Availability doc.
export const CURR_ORDER = ['CNY','USD','KRW','VND','VND2','MYR','THB','IDR','IDR2','INR','JPY','MMK','MMK2','AUD','EUR','GBP','SGD','CAD','HKD','BRL','ARS','BTC','ETH','PHP','RUB','TRY','USDT'];

export const TZS = {
  'GMT+8': { label: 'UTC+8', min: 480 },
  'UTC': { label: 'UTC', min: 0 },
  'UTC-4': { label: 'UTC-4', min: -240 },
};

const nf = (d) => ({ minimumFractionDigits: d, maximumFractionDigits: d });

// value -> display text. 0 -> '-' (empty value), null -> 'null', |v|<1 rounding to zero -> '~' form.
export function fmtMoney(v, { decimals = 4, neg = '-' } = {}) {
  if (v === null || v === undefined) return 'null';
  if (v === 0) return '-';
  const abs = Math.abs(v), isNeg = v < 0, unit = Math.pow(10, -decimals);
  let body, tilde = '';
  if (abs < 1 && Math.round(abs / unit) === 0) { tilde = '~'; body = unit.toFixed(decimals); }
  else body = abs.toLocaleString('en-US', nf(decimals));
  if (!isNeg) return tilde + body;
  return neg === '()' ? `${tilde}(${body})` : `${tilde}-${body}`;
}
export const fmtPct = (v, decimals = 4) => (v === null || v === undefined ? 'null' : `${v.toFixed(decimals)}%`);
export const fmtRate = (v) => (v >= 1000 ? v.toLocaleString('en-US', nf(2)) : v >= 0.0001 ? v.toFixed(4) : v.toExponential(2));
export const fmtInt = (n) => n.toLocaleString('en-US');

const p2 = (n) => String(n).padStart(2, '0');
export function parts(ms, tzMin) {
  const d = new Date(ms + tzMin * 60000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes(), s: d.getUTCSeconds(), dow: d.getUTCDay() };
}
export const fmtDate = (ms, tz) => { const p = parts(ms, tz); return `${p.y}/${p2(p.m)}/${p2(p.d)}`; };
export const fmtTime = (ms, tz, secs = true) => { const p = parts(ms, tz); return `${p2(p.h)}:${p2(p.mi)}${secs ? ':' + p2(p.s) : ''}`; };
export const fmtDT = (ms, tz) => `${fmtDate(ms, tz)} ${fmtTime(ms, tz, false)}`;
// midnight (in tz) of the day containing ms, as epoch ms
export function dayStart(ms, tz) { const p = parts(ms, tz); return Date.UTC(p.y, p.m - 1, p.d) - tz * 60000; }
export const DAY = 86400000;
export const ymd = (ms, tz) => { const p = parts(ms, tz); return `${p.y}-${p2(p.m)}-${p2(p.d)}`; };
export function fromYmdHm(ymdStr, hm, tz, sec) {
  const [y, m, d] = ymdStr.split('-').map(Number); const [h, mi] = hm.split(':').map(Number);
  return Date.UTC(y, m - 1, d, h, mi, sec) - tz * 60000;
}
export const validHm = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
