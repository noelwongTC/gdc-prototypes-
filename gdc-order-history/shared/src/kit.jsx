import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DAY, dayStart, fmtDate, fmtTime, fmtDT, fromYmdHm, parts, validHm, ymd, TZS } from 'format.js';
import { LIMITS, NOW_MS } from 'limits.js';

export const AppCtx = createContext(null);
export const useApp = () => useContext(AppCtx);

// ------------------------------------------------------------------ icons (generic set; Janus icon export not available, see KD-002)
const I = (d, extra) => ({ size = 16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>{d}{extra}</svg>
);
export const Icon = {
  Search: I(<><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" /></>),
  X: I(<path d="M4 4l8 8M12 4l-8 8" />),
  Chevron: I(<path d="M4 6l4 4 4-4" />),
  Left: I(<path d="M10 3L5 8l5 5" />),
  Right: I(<path d="M6 3l5 5-5 5" />),
  Up: I(<path d="M8 13V3M4 7l4-4 4 4" />),
  Down: I(<path d="M8 3v10M4 9l4 4 4-4" />),
  Clock: I(<><circle cx="8" cy="8" r="6" /><path d="M8 5v3.2l2 1.3" /></>),
  Check: I(<path d="M3 8.5l3.2 3L13 4.5" />),
  Info: I(<><circle cx="8" cy="8" r="6" /><path d="M8 7.2V11M8 5v.2" /></>),
  Alert: I(<><path d="M8 2l6.5 11.5h-13z" /><path d="M8 6.5v3M8 11.5v.1" /></>),
  Download: I(<path d="M8 2v8M4.5 7L8 10.5 11.5 7M3 13h10" />),
  Table: I(<><rect x="2" y="3" width="12" height="10" rx="1.5" /><path d="M2 7h12M6.5 3v10" /></>),
  Exchange: I(<><circle cx="8" cy="8" r="6" /><path d="M5.5 7h5l-1.5-1.5M10.5 9h-5l1.5 1.5" /></>),
  Dash: I(<path d="M4 8h8" />),
  List: I(<><path d="M6 4h8M6 8h8M6 12h8" /><circle cx="3" cy="4" r=".7" /><circle cx="3" cy="8" r=".7" /><circle cx="3" cy="12" r=".7" /></>),
  Wallet: I(<><rect x="2" y="4" width="12" height="9" rx="1.5" /><path d="M10.5 8.5h1.5" /></>),
  Cog: I(<><circle cx="8" cy="8" r="2" /><path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.8 3.8l1.4 1.4M10.8 10.8l1.4 1.4M3.8 12.2l1.4-1.4M10.8 5.2l1.4-1.4" /></>),
  Ext: I(<><path d="M9 3h4v4M13 3L7 9" /><path d="M11 9v4H3V5h4" /></>),
  Globe: I(<><circle cx="8" cy="8" r="6" /><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" /></>),
  User: I(<><circle cx="8" cy="6" r="2.5" /><path d="M3 14c.8-2.4 2.7-3.5 5-3.5s4.2 1.1 5 3.5" /></>),
  Menu: I(<path d="M3 5h10M3 8h10M3 11h10" />),
  Dbl: ({ dir = 'l', size = 16 }) => (<svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={dir === 'l' ? 'M8 3L3 8l5 5M13 3L8 8l5 5' : 'M8 3l5 5-5 5M3 3l5 5-5 5'} /></svg>),
};

export function useOutside(ref, handler, active = true) {
  useEffect(() => {
    if (!active) return undefined;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) handler(e); };
    const k = (e) => { if (e.key === 'Escape') handler(e); };
    document.addEventListener('mousedown', h); document.addEventListener('keydown', k);
    return () => { document.removeEventListener('mousedown', h); document.removeEventListener('keydown', k); };
  }, [ref, handler, active]);
}

// ------------------------------------------------------------------ spec overlay region: requirement IDs and assumption markers
export function Reg({ req, trk, children, inline, className = '' }) {
  const { overlay, openSpec } = useApp();
  const on = overlay.spec || (overlay.assume && trk && trk.length);
  const reqs = [].concat(req || []), trks = [].concat(trk || []);
  return (
    <div className={`reg ${on ? 'reg-on' : ''} ${inline ? 'reg-inline' : ''} ${className}`} data-req={reqs.join(' ')}>
      {on && (
        <div className="reg-tags">
          {overlay.spec && reqs.length > 0 && <button className="reg-tag" onClick={(e) => { e.stopPropagation(); openSpec({ req: reqs, trk: trks }); }}>{reqs[0]}{reqs.length > 1 ? ` +${reqs.length - 1}` : ''}</button>}
          {overlay.assume && trks.length > 0 && <button className="reg-tag reg-assume" onClick={(e) => { e.stopPropagation(); openSpec({ req: reqs, trk: trks }); }}>A · {trks.join(' ')}</button>}
        </div>
      )}
      {children}
    </div>
  );
}

// ------------------------------------------------------------------ basic controls
export const Button = ({ kind = 'primary', children, className = '', ...p }) => <button className={`btn btn-${kind} ${className}`} {...p}>{children}</button>;
export const Skeleton = ({ w = '100%', h = 14, r = 6, style }) => <span className="skel" style={{ width: w, height: h, borderRadius: r, ...style }} />;

export function StatusBadge({ status }) {
  const m = { Settled: ['ok', Icon.Check], Unsettled: ['info', Icon.Info], Cancelled: ['warn', Icon.Alert] }[status] || ['info', Icon.Info];
  const Ic = m[1];
  return <span className={`status status-${m[0]}`}><span className="status-ic"><Ic size={10} strokeWidth={2.2} /></span>{status}</span>;
}

// Two chip kinds, from LCBO: mandatory = default chip (rounded rectangle, 1px subdued border, dark label);
// optional = filter chip (pill, grey label, accent value tag, +N count, 2px secondary border when selected).
export function Chip({ kind = 'optional', label, value, more, onClear, onClick, open, error, disabled, tbc }) {
  const cls = `chip chip-${kind} ${value ? 'chip-sel' : ''} ${open ? 'chip-open' : ''} ${error ? 'chip-error' : ''} ${disabled ? 'chip-disabled' : ''}`;
  return (
    <div className={cls}>
      <button className="chip-main" onClick={onClick} disabled={disabled} aria-expanded={!!open}>
        {kind === 'mandatory'
          ? <span className="chip-label chip-label-m">{value || label}</span>
          : <>
              <span className="chip-label">{label}</span>
              {value && <span className="chip-val">{value}</span>}
              {more && <span className="chip-val chip-cnt">{more}</span>}
            </>}
        {tbc && <span className="chip-tbc">TBC</span>}
        <Icon.Chevron size={16} />
      </button>
      {onClear && <button className="chip-x" onClick={onClear} aria-label={`Clear ${label || value || 'filter'}`}><Icon.X size={12} /></button>}
    </div>
  );
}

const Check = ({ on, mixed }) => <span className={`cb ${on ? 'cb-on' : ''} ${mixed ? 'cb-mixed' : ''}`}>{on && <Icon.Check size={12} strokeWidth={2.2} />}{mixed && !on && <Icon.Dash size={12} strokeWidth={2.2} />}</span>;

// Multi-select with PRD semantics (FR-3.1-001 rows 9-13): chip shows default label; opening shows nothing selected; leaving commits; empty = all.
export function MultiSelect({ label, allLabel, options, value, onChange, searchFrom = 16, error, kind = 'optional' }) {
  const [open, setOpen] = useState(false);
  const [temp, setTemp] = useState([]);
  const [q, setQ] = useState('');
  const ref = useRef(null);
  const commit = useCallback(() => { onChange(temp); setOpen(false); setQ(''); }, [temp, onChange]);
  useOutside(ref, commit, open);
  const byVal = useMemo(() => Object.fromEntries(options.map((o) => [o.value, o.label])), [options]);
  const shown = q ? options.filter((o) => o.label.toLowerCase().includes(q.toLowerCase())) : options;
  const allOn = temp.length === options.length;
  const allSel = value.length > 0 && value.length === options.length;
  const chipValue = value.length === 0 ? null : allSel ? 'All' : byVal[value[0]];
  const chipMore = value.length > 1 && !allSel ? `+${value.length - 1}` : null;
  return (
    <div className="pop-wrap" ref={ref}>
      <Chip kind={kind} label={kind === 'mandatory' ? allLabel : label} value={chipValue} more={chipMore} open={open} error={error}
        onClick={() => { if (open) commit(); else { setTemp([]); setOpen(true); } }} onClear={value.length ? () => onChange([]) : null} />
      {open && (
        <div className="popover">
          {options.length > searchFrom && <div className="pop-search"><Icon.Search size={14} /><input autoFocus placeholder={`Search ${label.toLowerCase()}`} value={q} onChange={(e) => setQ(e.target.value)} /></div>}
          <div className="pop-list">
            <button className="pop-item" onClick={() => setTemp(allOn ? [] : options.map((o) => o.value))}><Check on={allOn} mixed={temp.length > 0 && !allOn} /><span>Select all</span></button>
            {shown.map((o) => { const on = temp.includes(o.value); return (
              <button key={o.value} className="pop-item" onClick={() => setTemp(on ? temp.filter((x) => x !== o.value) : [...temp, o.value])}><Check on={on} /><span>{o.label}</span></button>); })}
            {shown.length === 0 && <div className="pop-empty">No matches</div>}
          </div>
        </div>
      )}
    </div>
  );
}

// Two-layer multi-select (Game type: category, then games)
export function TwoLayerSelect({ label, allLabel, groups, value, onChange, searchFrom = 16 }) {
  const [open, setOpen] = useState(false);
  const [temp, setTemp] = useState([]);
  const [q, setQ] = useState('');
  const ref = useRef(null);
  const commit = useCallback(() => { onChange(temp); setOpen(false); setQ(''); }, [temp, onChange]);
  useOutside(ref, commit, open);
  const total = groups.reduce((s, g) => s + g.items.length, 0);
  const toggle = (v) => setTemp(temp.includes(v) ? temp.filter((x) => x !== v) : [...temp, v]);
  return (
    <div className="pop-wrap" ref={ref}>
      <Chip kind="optional" label={label} value={value.length ? value[0].split('|')[1] : null} more={value.length > 1 ? `+${value.length - 1}` : null} open={open}
        onClick={() => { if (open) commit(); else { setTemp([]); setOpen(true); } }} onClear={value.length ? () => onChange([]) : null} />
      {open && (
        <div className="popover popover-wide">
          {total > searchFrom && <div className="pop-search"><Icon.Search size={14} /><input autoFocus placeholder="Search game type" value={q} onChange={(e) => setQ(e.target.value)} /></div>}
          <div className="pop-list">
            {groups.map((g) => {
              const items = q ? g.items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase())) : g.items;
              if (!items.length) return null;
              const sel = g.items.filter((i) => temp.includes(i.value)).length;
              return (
                <div key={g.key}>
                  <button className="pop-group" onClick={() => setTemp(sel === g.items.length ? temp.filter((x) => !g.items.some((i) => i.value === x)) : Array.from(new Set([...temp, ...g.items.map((i) => i.value)])))}>
                    <Check on={sel === g.items.length} mixed={sel > 0 && sel < g.items.length} /><strong>{g.label}</strong></button>
                  {items.map((i) => <button key={i.value} className="pop-item pop-sub" onClick={() => toggle(i.value)}><Check on={temp.includes(i.value)} /><span>{i.label}</span></button>)}
                </div>);
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function SingleSelect({ label, options, value, onChange, defaultValue, chip = true, small }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useOutside(ref, () => setOpen(false), open);
  return (
    <div className="pop-wrap" ref={ref}>
      {chip
        ? <Chip label={label} value={value} open={open} onClick={() => setOpen(!open)} onClear={defaultValue !== undefined && value !== defaultValue ? () => onChange(defaultValue) : null} />
        : <button className={`inline-select ${small ? 'is-small' : ''}`} onClick={() => setOpen(!open)}>{label && <span className="muted">{label}</span>}<span className="chip-val">{value}</span><Icon.Chevron size={12} /></button>}
      {open && <div className="popover popover-narrow">{options.map((o) => <button key={o} className={`pop-item ${o === value ? 'pop-item-on' : ''}`} onClick={() => { onChange(o); setOpen(false); }}><span>{o}</span>{o === value && <Icon.Check size={14} />}</button>)}</div>}
    </div>
  );
}

// ------------------------------------------------------------------ date filter
export const QUICK = [['today', 'Today'], ['last24h', 'Last 24 hours'], ['yesterday', 'Yesterday'], ['last3', 'Last 3 days'], ['last7', 'Last 7 days'], ['last30', 'Last 30 days'], ['custom', 'Custom date range']];
export function quickRange(key, tzKey) {
  const tz = typeof tzKey === 'number' ? tzKey : TZS[tzKey].min;
  const sod = dayStart(NOW_MS, tz), eod = sod + DAY - 1000;
  return { today: [sod, eod], last24h: [NOW_MS - DAY, NOW_MS], yesterday: [sod - DAY, sod - 1000], last3: [sod - 2 * DAY, eod], last7: [sod - 6 * DAY, eod], last30: [sod - 29 * DAY, eod] }[key];
}
export function resolveTime(t, tz) {
  if (t.key === 'custom') return { start: t.start, end: t.end };
  const [start, end] = quickRange(t.key, tz); return { start, end };
}
export const quickLabel = (k) => QUICK.find((q) => q[0] === k)[1];

function Calendar({ a, b, setA, setB, tz }) {
  const tzm = TZS[tz].min;
  const todayY = ymd(NOW_MS, tzm), minY = ymd(NOW_MS - LIMITS.availMs, tzm);
  const [view, setView] = useState(() => { const p = (a || todayY).split('-'); return { y: +p[0], m: +p[1] }; });
  const first = new Date(Date.UTC(view.y, view.m - 1, 1)), startDow = first.getUTCDay(), dim = new Date(Date.UTC(view.y, view.m, 0)).getUTCDate();
  const cells = []; for (let i = 0; i < startDow; i++) cells.push(null); for (let d = 1; d <= dim; d++) cells.push(d);
  const yy = (d) => `${view.y}-${String(view.m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const spanDays = Math.round(LIMITS.queryMs / DAY) - 1;
  const diff = (x, y) => Math.abs(Date.parse(x) - Date.parse(y)) / DAY;
  const disabled = (s) => s > todayY || s < minY || (a && !b && diff(s, a) > spanDays);
  const click = (s) => { if (disabled(s)) return; if (!a || (a && b)) { setA(s); setB(null); } else setB(s); };
  const lo = a && b ? (a < b ? a : b) : a, hi = a && b ? (a < b ? b : a) : a;
  const shift = (n) => { let m = view.m + n, y = view.y; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } setView({ y, m }); };
  return (
    <div className="cal">
      <div className="cal-head"><button onClick={() => shift(-1)} aria-label="Previous month"><Icon.Left /></button><strong>{new Date(Date.UTC(view.y, view.m - 1, 1)).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</strong><button onClick={() => shift(1)} aria-label="Next month"><Icon.Right /></button></div>
      <div className="cal-grid">{['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} className="cal-dow">{d}</span>)}
        {cells.map((d, i) => { if (!d) return <span key={i} />; const s = yy(d); const inR = lo && hi && s >= lo && s <= hi; const edge = s === lo || s === hi;
          return <button key={i} disabled={disabled(s)} className={`cal-day ${inR ? 'cal-in' : ''} ${edge ? 'cal-edge' : ''} ${s === todayY ? 'cal-today' : ''}`} onClick={() => click(s)}>{d}</button>; })}
      </div>
    </div>
  );
}

export function DateFilter({ value, onChange, tz, error }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('quick');
  const [a, setA] = useState(null), [b, setB] = useState(null);
  const [fromHm, setFromHm] = useState('00:00'), [toHm, setToHm] = useState('23:59');
  const ref = useRef(null);
  useOutside(ref, () => setOpen(false), open);
  const r = resolveTime(value, tz);
  const label = value.key === 'custom' ? `${fmtDT(r.start, TZS[tz].min)} to ${fmtDT(r.end, TZS[tz].min)}` : quickLabel(value.key);
  const tzm = TZS[tz].min;
  const limitDays = LIMITS.queryMs / DAY;
  const errs = [];
  if (!validHm(fromHm)) errs.push('Enter a valid start time (HH:MM)');
  if (!validHm(toHm)) errs.push('Enter a valid end time (HH:MM)');
  if (a && b && validHm(fromHm) && validHm(toHm)) { const lo = a < b ? a : b, hi = a < b ? b : a; if (lo === hi && toHm <= fromHm) errs.push('End time must be after start time'); }
  const canApply = a && b && errs.length === 0;
  const apply = () => { const lo = a < b ? a : b, hi = a < b ? b : a; onChange({ key: 'custom', start: fromYmdHm(lo, fromHm, tzm, 0), end: fromYmdHm(hi, toHm, tzm, 59) }); setOpen(false); };
  const openIt = () => { setOpen(!open); setView('quick'); if (value.key === 'custom') { setA(ymd(value.start, tzm)); setB(ymd(value.end, tzm)); } else { setA(null); setB(null); } };
  return (
    <div className="pop-wrap" ref={ref}>
      <Chip kind="mandatory" value={label} open={open} error={error} onClick={openIt} />
      {open && view === 'quick' && (
        <div className="popover popover-time">
          <div className="pop-title">Date &amp; time</div>
          {QUICK.map(([k, l]) => {
            const rg = k === 'custom' ? null : quickRange(k, tz); const tooLong = rg && rg[1] - rg[0] > LIMITS.queryMs;
            return (
              <button key={k} className={`pop-item pop-time ${value.key === k ? 'pop-item-on' : ''}`} disabled={tooLong} onClick={() => { if (k === 'custom') setView('custom'); else { onChange({ key: k }); setOpen(false); } }}>
                <span><span className="pt-main">{l}</span>{rg && <span className="pt-sub">{fmtDT(rg[0], tzm)} to {fmtDT(rg[1], tzm)}</span>}{tooLong && <span className="pt-sub warn-text">Exceeds the {limitDays}-day query limit (TRK-004)</span>}</span>
                {value.key === k && <Icon.Check size={14} />}
              </button>);
          })}
        </div>
      )}
      {open && view === 'custom' && (
        <div className="popover popover-cal">
          <div className="pop-title"><button className="icon-btn" onClick={() => setView('quick')} aria-label="Back"><Icon.Left /></button>Custom date range</div>
          <Calendar a={a} b={b} setA={setA} setB={setB} tz={tz} />
          <div className="time-row"><label>From<span className="date-mini">{a ? (b && b < a ? b : a) : '-'}</span><input value={fromHm} onChange={(e) => setFromHm(e.target.value)} className={validHm(fromHm) ? '' : 'bad'} /><em>:00</em></label>
            <label>To<span className="date-mini">{b ? (a && a > b ? a : b) : '-'}</span><input value={toHm} onChange={(e) => setToHm(e.target.value)} className={validHm(toHm) ? '' : 'bad'} /><em>:59</em></label></div>
          <div className="hint">Pick a start date, then an end date within {limitDays} days. Dates cannot be typed; only time can.</div>
          {errs.map((e) => <div key={e} className="field-error">{e}</div>)}
          <div className="pop-foot"><Button kind="ghost" onClick={() => { setA(null); setB(null); setFromHm('00:00'); setToHm('23:59'); }}>Clear</Button><Button disabled={!canApply} onClick={apply}>Apply</Button></div>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ tag search (FR-3.1-008..016; shared 10-keyword limit; $ @ # prefixes)
export function TagSearch({ fields, tags, onTags, condition, onCondition, prefixMatch, onPrefix, placeholder, max = LIMITS.maxTags, id }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [active, setActive] = useState(null);
  const [sel, setSel] = useState(null);
  const [msg, setMsg] = useState('');
  const [picker, setPicker] = useState(null);
  const ref = useRef(null), inp = useRef(null);
  const byKey = Object.fromEntries(fields.map((f) => [f.key, f]));
  const full = tags.length >= max;
  const commit = useCallback((raw, field) => {
    const v = raw.trim(); if (!v) return tags;
    if (tags.length >= max) { setMsg(`Maximum ${max} keywords reached. Remove a keyword to add more.`); return tags; }
    if (tags.some((t) => t.field === field && t.value.toLowerCase() === v.toLowerCase())) return tags;
    const next = [...tags, { field, value: v }]; onTags(next); return next;
  }, [tags, max, onTags]);
  const collapse = useCallback(() => { if (text.trim()) { commit(text, active); setText(''); setActive(null); } setOpen(false); setSel(null); setPicker(null); setMsg(''); }, [text, active, commit]);
  useOutside(ref, collapse, open);
  useEffect(() => { if (open && inp.current) inp.current.focus(); }, [open]);

  const choose = (f) => { setActive(f.key); setPicker(null); setMsg(''); setSel(null); if (inp.current) inp.current.focus(); };
  const onChange = (e) => {
    let v = e.target.value; setMsg('');
    if (text === '' && v.length === 1 && '$@#'.includes(v)) { const c = fields.filter((f) => f.prefix === v); if (c.length === 1) choose(c[0]); else if (c.length > 1) setPicker(v); return; }
    if (/[$@#]/.test(v)) { setMsg('The characters $, @ and # are not supported in keywords. [copy TBC]'); v = v.replace(/[$@#]/g, ''); }
    if (active === 'bettingIp' && /[^0-9a-fA-F.:\s]/.test(v)) { setMsg('Betting IP accepts digits, “.”, “:” and letters a-f only. [copy TBC]'); v = v.replace(/[^0-9a-fA-F.:\s]/g, ''); }
    if (/\s/.test(v)) { const toks = v.split(/\s+/); const last = toks.pop(); let cur = tags; toks.filter(Boolean).forEach((t) => { if (cur.length < max && !cur.some((x) => x.field === active && x.value.toLowerCase() === t.toLowerCase())) cur = [...cur, { field: active, value: t }]; }); if (cur !== tags) onTags(cur); if (toks.filter(Boolean).length) setActive(null); v = last; if (cur.length >= max) setMsg(`Maximum ${max} keywords reached. Remove a keyword to add more.`); }
    setText(v);
  };
  const onKey = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); collapse(); return; }
    if (e.key === ' ') { if (text.trim()) { e.preventDefault(); commit(text, active); setText(''); setActive(null); } return; }
    if (e.key === 'Backspace' || e.key === 'Delete') {
      if (sel !== null) { e.preventDefault(); onTags(tags.filter((_, i) => i !== sel)); setSel(null); return; }
      if (e.key === 'Backspace' && text === '') { e.preventDefault(); if (active) setActive(null); else if (tags.length) setSel(tags.length - 1); }
      return;
    }
    if (e.key === 'ArrowLeft' && text === '' && tags.length) { e.preventDefault(); setSel(sel === null ? tags.length - 1 : Math.max(0, sel - 1)); }
    if (e.key === 'ArrowRight' && sel !== null) { e.preventDefault(); setSel(sel + 1 < tags.length ? sel + 1 : null); }
  };
  const TagPill = ({ t, i, clip }) => {
    const f = byKey[t.field];
    return (
      <span className={`tag ${sel === i ? 'tag-sel' : ''} ${clip ? 'tag-clip' : ''}`} onClick={(e) => { e.stopPropagation(); setSel(i); setOpen(true); }} title={f ? `${f.label}: ${t.value}` : t.value}>
        <span className="tag-ic">{f ? f.prefix : <Icon.Search size={11} />}</span>
        <span className="tag-txt">{f ? `${f.label}: ` : ''}{t.value}</span>
        {!clip && <button className="tag-x" aria-label={`Remove ${t.value}`} onClick={(e) => { e.stopPropagation(); onTags(tags.filter((_, k) => k !== i)); setSel(null); }}><Icon.X size={11} /></button>}
      </span>);
  };
  const hasPlayer = fields.some((f) => f.key === 'playerName');
  return (
    <div className="search" ref={ref} data-search={id}>
      {!open && (
        <div className="search-bar" onClick={() => setOpen(true)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setOpen(true); }}>
          <Icon.Search size={16} />
          {tags.length === 0 ? <span className="placeholder">{placeholder}</span> : (
            <span className="tags-row">{tags.slice(0, 2).map((t, i) => <TagPill key={i} t={t} i={i} clip />)}{tags.length > 2 && <span className="tag-more">+{tags.length - 2}</span>}</span>)}
          {tags.length > 0 && <button className="search-x" aria-label="Clear all keywords" onClick={(e) => { e.stopPropagation(); onTags([]); }}><Icon.X size={14} /></button>}
        </div>)}
      {open && (
        <div className="search-panel">
          <div className="search-bar search-bar-open" onClick={() => inp.current && inp.current.focus()}>
            <Icon.Search size={16} />
            <span className="tags-row tags-wrap">
              {tags.map((t, i) => <TagPill key={i} t={t} i={i} />)}
              {active && <span className="active-prefix">{byKey[active].prefix} {byKey[active].label}</span>}
              <input ref={inp} value={text} onChange={onChange} onKeyDown={onKey} disabled={full} placeholder={tags.length || active ? '' : placeholder} aria-label="Search keywords" />
            </span>
          </div>
          {picker && <div className="picker">{fields.filter((f) => f.prefix === picker).map((f) => <button key={f.key} onClick={() => choose(f)}>{f.prefix} {f.label}</button>)}</div>}
          {msg && <div className={full ? 'info-msg' : 'field-error'}>{msg}</div>}
          {full && !msg && <div className="info-msg">Maximum {max} keywords reached. Remove a keyword to add more.</div>}
          <div className="search-tools">
            <div className="cats"><span className="muted">Search by</span>{fields.map((f) => <button key={f.key} className={`cat ${active === f.key ? 'cat-on' : ''}`} onClick={() => choose(f)}><b>{f.prefix}</b> {f.label}</button>)}</div>
            <div className="search-opts">
              {hasPlayer && onPrefix && <label className="check-row"><input type="checkbox" checked={!!prefixMatch} onChange={(e) => onPrefix(e.target.checked)} /> Prefix match (player name)</label>}
              <SingleSelect chip={false} small label="Match" options={['ANY', 'ALL']} value={condition} onChange={onCondition} />
              <Button kind="ghost" onClick={() => { onTags([]); setActive(null); setText(''); setMsg(''); }}>Clear</Button>
            </div>
          </div>
        </div>)}
    </div>
  );
}

// ------------------------------------------------------------------ data table
export function DataTable({ columns, rows, rowKey, sort, onSort, loading, skeletonRows = 8 }) {
  const widths = columns.map((c) => {
    if (c.width) return c.width;
    const chars = Math.max(c.label.length, ...rows.map((r) => (c.measure ? c.measure(r) : 10)));
    return Math.min(c.max, Math.max(c.min, Math.round(chars * 8.2 + 34)));
  });
  let left = 0; const lefts = columns.map((c, i) => { if (!c.frozen) return null; const l = left; left += widths[i]; return l; });
  const lastFrozen = columns.reduce((m, c, i) => (c.frozen ? i : m), -1);
  const fCls = (i) => (columns[i].frozen ? `sticky ${i === lastFrozen ? 'sticky-last' : ''}` : '');
  const total = widths.reduce((s, w) => s + w, 0);
  return (
    <div className="tbl-scroll">
      <table className="tbl" style={{ width: total, minWidth: '100%' }}>
        <colgroup>{widths.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup>
        <thead><tr>{columns.map((c, i) => {
          const active = sort && sort.key === c.key;
          return (
            <th key={c.key} className={`${fCls(i)} ${c.align === 'right' ? 'r' : ''} ${c.sortable ? 'sortable' : ''} ${active ? 'sorted' : ''}`} style={c.frozen ? { left: lefts[i] } : undefined}
              onClick={c.sortable && onSort && !loading ? () => onSort(c.key) : undefined} aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}>
              <div className="th-in">
                <div><div className="th-main">{c.label}{c.chip && <span className="th-chip">{c.chip}</span>}{c.sortable && <span className="sort-ic">{active ? (sort.dir === 'asc' ? <Icon.Up size={13} /> : <Icon.Down size={13} />) : <Icon.Up size={13} />}</span>}</div>
                  {c.sub && (c.subSort
                    ? <button className={`th-sub th-sub-btn ${sort && sort.key === c.subSort ? 'sorted' : ''}`} onClick={(e) => { e.stopPropagation(); if (onSort && !loading) onSort(c.subSort); }}>{c.sub}{sort && sort.key === c.subSort && (sort.dir === 'asc' ? <Icon.Up size={11} /> : <Icon.Down size={11} />)}</button>
                    : <div className="th-sub">{c.sub}</div>)}</div>
              </div>
            </th>);
        })}</tr></thead>
        <tbody>
          {loading
            ? Array.from({ length: skeletonRows }).map((_, ri) => <tr key={ri}>{columns.map((c, i) => <td key={c.key} className={fCls(i)} style={c.frozen ? { left: lefts[i] } : undefined}><Skeleton w={c.align === 'right' ? '70%' : '80%'} /><Skeleton w="45%" h={10} style={{ marginTop: 8 }} /></td>)}</tr>)
            : rows.map((r, ri) => (
              <tr key={rowKey(r, ri)} className={ri % 2 ? 'odd' : ''}>{columns.map((c, i) => <td key={c.key} className={`${fCls(i)} ${c.align === 'right' ? 'r' : ''}`} style={c.frozen ? { left: lefts[i] } : undefined}>{c.cell(r)}</td>)}</tr>))}
        </tbody>
      </table>
    </div>
  );
}

// ------------------------------------------------------------------ dialog and floating pagination
export function Dialog({ title, onClose, children, wide, footer = true }) {
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') onClose(); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`dialog ${wide ? 'dialog-wide' : ''}`} role="dialog" aria-label={title}>
        <div className="dialog-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><Icon.X size={18} /></button></div>
        <div className="dialog-body">{children}</div>
        {footer && <div className="dialog-foot"><Button onClick={onClose}>Done</Button></div>}
      </div>
    </div>
  );
}

export function FloatingPagination({ page, pages, onPage }) {
  const [hidden, setHidden] = useState(false);
  const [val, setVal] = useState(String(page));
  useEffect(() => setVal(String(page)), [page]);
  useEffect(() => {
    let last = window.scrollY;
    const h = () => { const y = window.scrollY, bottom = window.innerHeight + y >= document.documentElement.scrollHeight - 4; if (bottom || y < last - 2) setHidden(false); else if (y > last + 6) setHidden(true); last = y; };
    window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h);
  }, []);
  if (pages <= 1) return null; // FR-7-001 row 8
  const go = (p) => onPage(Math.min(pages, Math.max(1, p)));
  return (
    <div className={`pager ${hidden ? 'pager-hidden' : ''}`} role="navigation" aria-label="Pagination">
      <button disabled={page === 1} onClick={() => go(1)} aria-label="First page"><Icon.Dbl dir="l" /></button>
      <button disabled={page === 1} onClick={() => go(page - 1)} aria-label="Previous page"><Icon.Left /></button>
      <input value={val} onChange={(e) => setVal(e.target.value.replace(/\D/g, ''))} onKeyDown={(e) => { if (e.key === 'Enter') go(parseInt(val || '1', 10)); }} onBlur={() => setVal(String(page))} aria-label="Current page" />
      <span className="pager-of">of {pages.toLocaleString('en-US')}</span>
      <button disabled={page === pages} onClick={() => go(page + 1)} aria-label="Next page"><Icon.Right /></button>
      <button disabled={page === pages} onClick={() => go(pages)} aria-label="Last page"><Icon.Dbl dir="r" /></button>
    </div>
  );
}

export function Toast({ toast, onClose }) {
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(onClose, 4500); return () => clearTimeout(t); }, [toast, onClose]);
  if (!toast) return null;
  return <div className={`toast toast-${toast.kind || 'info'}`}><Icon.Info size={16} /> <span>{toast.text}</span><button className="icon-btn" onClick={onClose} aria-label="Dismiss"><Icon.X size={14} /></button></div>;
}
