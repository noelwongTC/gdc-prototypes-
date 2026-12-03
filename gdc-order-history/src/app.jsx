import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import CFG from '../config/requirements.config.json';
import TRK from '../config/tracker.seed.json';
import VERS from '../config/prd-versions.json';
import KD from '../config/known-deviations.json';
import * as api from './api.js';
import { NOW_MS } from 'limits.js';
import { AppCtx, useApp, Icon, Reg, Button, Skeleton, StatusBadge, MultiSelect, TwoLayerSelect, SingleSelect, DateFilter, TagSearch, DataTable, Dialog, FloatingPagination, Toast, resolveTime, quickLabel } from 'kit.jsx';
import { fmtMoney, fmtPct, fmtRate, fmtInt, fmtDate, fmtTime, fmtDT, TZS, dayStart, DAY } from 'format.js';

const tid = (s) => { const r = TRK.find((t) => t.title.startsWith(s)); return r ? r.id : null; };
const tids = (...s) => s.map(tid).filter(Boolean);
const REQS = CFG.requirements;
const reqsFor = (p) => REQS.filter((r) => r.id === p || r.id.startsWith(p + '.'));
const cap = (s) => s;

// ------------------------------------------------------------------ state machine (phases: pristine | loading | results | empty | error)
const defaultDraft = () => ({ pids: [], time: { key: 'today' }, categories: [], gameTypes: [], devices: [], currencies: [], statuses: [], yoplay: 'All', slotTypes: [], tags: [], condition: 'ANY', prefix: false });
const initState = (displayAs) => ({ draft: defaultDraft(), phase: 'pristine', result: null, error: null, reqId: 0, query: { applied: null, sort: null, page: 1, displayAs }, dlg: { game: null, exchange: false, grand: false } });
function reducer(s, a) {
  switch (a.type) {
    case 'DRAFT': return { ...s, draft: { ...s.draft, ...a.patch } };
    case 'FULL_RESET': return { ...initState(a.displayAs) };
    case 'LOAD_START': return { ...s, phase: 'loading', reqId: a.id, error: null, query: { applied: a.applied, sort: a.sort, page: a.page, displayAs: a.displayAs } };
    case 'LOAD_OK': return a.id !== s.reqId ? s : { ...s, phase: a.result.meta.total ? 'results' : 'empty', result: a.result };
    case 'LOAD_ERR': return a.id !== s.reqId ? s : { ...s, phase: 'error', error: a.error };   // FR-3.1-023: previous result stays in state
    case 'DLG': return { ...s, dlg: { ...s.dlg, ...a.patch } };
    default: return s;
  }
}
const searchFieldsFor = (cats) => {
  const B = api.caseOf(cats);
  return [
    { key: 'orderId', label: 'Order ID', prefix: '$' }, { key: 'playerName', label: 'Player name', prefix: '@' },
    ...(B === 'A' ? [{ key: 'roundId', label: 'Round ID', prefix: '#' }, { key: 'bettingIp', label: 'Betting IP', prefix: '#' }] : []),
    ...(cats.includes('Slots') ? [{ key: 'mainBillNo', label: 'Main bill no.', prefix: '$' }] : []),
    ...(B === 'B' ? [{ key: 'sceneId', label: 'Scene ID', prefix: '#' }] : []),
  ];
};
function validateDraft(d, tz) {
  const errs = [], r = resolveTime(d.time, tz);
  if (r.end - r.start > api.LIMITS.queryMs) errs.push({ field: 'time', msg: `Date & time: the selected period exceeds the maximum range of ${api.LIMITS.queryMs / DAY} days. Choose a shorter period. [copy TBC]` });
  if (r.end < r.start) errs.push({ field: 'time', msg: 'Date & time: end time must be after start time. [copy TBC]' });
  if (r.end > dayStart(NOW_MS, TZS[tz].min) + DAY) errs.push({ field: 'time', msg: 'Date & time: end date must not exceed today. [copy TBC]' });
  return errs;
}
const buildReq = (q) => { const a = q.applied; return { pids: a.pids, categories: a.categories, gameTypes: a.gameTypes, devices: a.devices, currencies: a.currencies, statuses: a.statuses, slotTypes: a.slotTypes, yoplay: a.yoplay, time: a.timeResolved, tags: a.tags, condition: a.condition, prefix: a.prefix, sort: q.sort, page: q.page, displayAs: q.displayAs }; };

// ------------------------------------------------------------------ cells
function Money({ v, ccy, prefs }) {
  const t = fmtMoney(v, { decimals: prefs.decimals, neg: prefs.neg });
  const isNeg = v < 0 && prefs.negColour;
  return <span className="money"><span className={`num ${isNeg ? 'neg' : ''}`}>{t}</span>{v !== 0 && v != null && <span className="ccy">{ccy}</span>}</span>;
}
const NA = <span className="na">N/A</span>;
const Stack = ({ a, b }) => <div className="stack"><b>{a}</b>{b !== undefined && <span className="cap">{b}</span>}</div>;
const dt = (ms, tzm) => <div className="stack"><b>{fmtDate(ms, tzm)}</b><span className="cap"><Icon.Clock size={12} /> {fmtTime(ms, tzm)}</span></div>;

function mainColumns(caseKey, meta, prefs, tz, openGame, allowNameLink) {
  const tzm = TZS[tz].min, ccyChip = meta.displayAs === 'Original' ? 'ORD' : meta.displayAs, tzChip = TZS[tz].label;
  const fin = (key, label, extra = {}) => ({ key, label, chip: ccyChip, align: 'right', min: 180, max: 228, measure: (r) => fmtMoney(r.display[key], { decimals: prefs.decimals, neg: prefs.neg }).length + 4, cell: (r) => <Money v={r.display[key]} ccy={r.display.currency} prefs={prefs} />, ...extra });
  const sortable = new Set(api.SORTABLE[caseKey]);
  const S = (c) => ({ sortable: sortable.has(c.key), ...c });
  const long = (key, label, fn) => ({ key, label, min: 160, max: 320, measure: (r) => String(fn(r) || 'N/A').length, cell: (r) => (fn(r) ? <b className="wrap">{fn(r)}</b> : NA) });
  if (caseKey === 'B') return [
    S({ key: 'startTime', label: 'Start time', chip: tzChip, frozen: true, width: 149, cell: (r) => dt(r.startTime, tzm) }),
    { key: 'endTime', label: 'End time', chip: tzChip, frozen: true, width: 149, cell: (r) => dt(r.endTime, tzm) },
    { key: 'sceneId', label: 'Scene ID', width: 150, cell: (r) => <b>{r.sceneId}</b> },
    { key: 'roomNumber', label: 'Room number', width: 120, cell: (r) => <b>{r.roomNumber}</b> },
    S({ key: 'playerName', label: 'Player name', width: 160, cell: (r) => (allowNameLink ? <button className="link" onClick={() => openGame(r)}>{r.playerName}</button> : <b>{r.playerName}</b>) }),
    S({ key: 'originalCurrency', label: 'Original currency', width: 116, cell: (r) => <b>{r.originalCurrency}</b> }),
    S(fin('wagered', 'Wagered')),
    { key: 'bulletCount', label: 'Bullet count', width: 110, cell: (r) => <b>{fmtInt(r.bulletCount)}</b> },
    S(fin('grossAmount', 'Gross amount')), fin('jackpotSettlement', 'Jackpot settlement'), fin('jackpotContribute', 'Jackpot contribute'), fin('jackpotPayout', 'Jackpot payout'),
    S({ key: 'pid', label: 'PID', width: 77, cell: (r) => <b>{r.pid}</b> }),
    { key: 'gameType', label: 'Game type', width: 160, cell: (r) => <b>{r.gameType}</b> },
    { key: 'device', label: 'Device', width: 103, cell: (r) => <b>{r.device}</b> },
    { key: 'gameResult', label: 'Game result', min: 160, max: 320, measure: () => 16, cell: (r) => (r.gameResult ? <button className="link" onClick={() => openGame(r)}>View game result</button> : <span className="na">null</span>) },
  ];
  return [
    S({ key: 'billTime', label: 'Bill time', sub: 'Settle time', subSort: 'settleTime', chip: tzChip, frozen: true, width: 149, cell: (r) => <div className="stack"><b>{fmtDate(r.billTime, tzm)}</b><span className="cap"><Icon.Clock size={12} /> {fmtTime(r.billTime, tzm)}</span><span className="cap muted">Settle {r.settleTime ? fmtTime(r.settleTime, tzm) : '-'}</span></div> }),
    S({ key: 'orderId', label: 'Order ID', sub: 'Status', frozen: true, width: 153, cell: (r) => <div className="stack"><b className="mono">{r.orderId}</b><StatusBadge status={r.status} /></div> }),
    ...(meta.hasSlotRecords ? [S({ key: 'mainOrderId', label: 'Main order ID', width: 160, cell: (r) => (r.mainOrderId ? <b className="mono">{r.mainOrderId}</b> : NA) })] : []),
    S({ key: 'playerName', label: 'Player name', sub: 'Betting IP', width: 160, cell: (r) => <Stack a={r.playerName} b={r.bettingIp} /> }),
    S({ key: 'originalCurrency', label: 'Original currency', width: 116, cell: (r) => <b>{r.originalCurrency}</b> }),
    S(fin('grossAmount', 'Gross amount')),
    S({ ...fin('wagered', 'Wagered'), sub: 'Valid wagered', subSort: 'validWagered', cell: (r) => <div className="stack r"><Money v={r.display.wagered} ccy={r.display.currency} prefs={prefs} /><span className="cap"><Money v={r.display.validWagered} ccy={r.display.currency} prefs={prefs} /></span></div> }),
    fin('jackpotSettlement', 'Jackpot settlement'), fin('jackpotContribute', 'Jackpot contribute'), fin('jackpotPayout', 'Jackpot payout'),
    S({ key: 'pid', label: 'PID', width: 77, cell: (r) => <b>{r.pid}</b> }),
    { key: 'platformType', label: 'Platform type', width: 120, cell: (r) => <b>{r.platformType}</b> },
    S({ key: 'gameType', label: 'Game type', sub: 'Play type', width: 160, cell: (r) => <Stack a={r.gameType} b={r.playType || 'N/A'} /> }),
    { key: 'roundId', label: 'Round ID', width: 160, cell: (r) => <b className="mono">{r.roundId}</b> },
    long('videoRoom', 'Video ID / room number', (r) => r.videoRoom),
    { key: 'device', label: 'Device', width: 103, cell: (r) => <b>{r.device}</b> },
  ];
}
function popupColumns(kind, tz, prefs, ccyLabel, sortKeys) {
  const tzm = TZS[tz].min, S = (c) => ({ sortable: sortKeys.includes(c.key), ...c });
  const fin = (key, label, extra = {}) => S({ key, label, chip: ccyLabel, align: 'right', min: 180, max: 228, measure: (r) => fmtMoney(r.display[key], { decimals: prefs.decimals, neg: prefs.neg }).length + 4, cell: (r) => <Money v={r.display[key]} ccy={ccyLabel} prefs={prefs} />, ...extra });
  const time = S({ key: 'billTime', label: 'Bill time', chip: TZS[tz].label, frozen: true, width: 149, cell: (r) => dt(r.billTime, tzm) });
  const oid = S({ key: 'orderId', label: 'Order ID', frozen: true, width: 153, cell: (r) => <b className="mono">{r.orderId}</b> });
  const base = [
    { key: 'sceneId', label: 'Scene ID', width: 150, cell: (r) => <b>{r.sceneId}</b> }, { key: 'roomNumber', label: 'Room number', width: 120, cell: (r) => <b>{r.roomNumber}</b> },
    { key: 'roomRatio', label: 'Room ratio', width: 110, cell: (r) => <b>{r.roomRatio.toFixed(4)}</b> }, { key: 'playerName', label: 'Player name', width: 160, cell: (r) => <b>{r.playerName}</b> },
  ];
  if (kind === 'general') return [time, oid, ...base,
    S({ key: 'preyType', label: 'Prey type', sub: 'Prey ID', subSort: 'preyId', width: 140, cell: (r) => <div className="stack"><b><span className="prey-ic" />{r.preyType}</b><span className="cap">{r.preyId}</span></div> }),
    fin('wagered', 'Wagered'), fin('grossAmount', 'Gross amount'), fin('jackpotCommission', 'Jackpot commission'),
    S({ key: 'jackpotCommissionPct', label: 'Jackpot commission %', align: 'right', min: 180, max: 228, measure: () => 8, cell: (r) => <b>{fmtPct(r.jackpotCommissionPct, prefs.decimals)}</b> }),
    fin('jackpotPayout', 'Jackpot payout'),
    { key: 'hitStatus', label: 'Hit status', width: 110, cell: (r) => <b>{r.hitStatus}</b> }, { key: 'device', label: 'Device', width: 103, cell: (r) => <b>{r.device}</b> }];
  if (kind === 'jackpot') return [time, oid, ...base, fin('jackpotPayout', 'Jackpot payout'), { key: 'prizeLevel', label: 'Prize level', width: 120, cell: (r) => <b>{r.prizeLevel}</b> }];
  return [time, base[1], base[2], base[3], { key: 'weaponId', label: 'Weapon ID', sub: 'Weapon level', width: 140, cell: (r) => <Stack a={r.weaponId} b={`Level ${r.weaponLevel}`} /> },
    { key: 'power', label: 'Power', width: 90, cell: (r) => <b>x{r.power}</b> }, fin('weaponHuntCredit', 'Weapon hunt credit')];
}

// ------------------------------------------------------------------ dialogs
function Banner({ kind = 'error', children, action }) { return <div className={`banner banner-${kind}`}><Icon.Alert size={16} /><span>{children}</span>{action}</div>; }

function GameResultDialog({ scene, onClose, ctx, displayAs0, prefs, tz, nameLink }) {
  const [displayAs, setDisplayAs] = useState(displayAs0);
  const [draft, setDraft] = useState({ tags: [], condition: 'ANY', prefix: false });
  const [applied, setApplied] = useState({ tags: [], condition: 'ANY', prefix: false });
  const [tables, setTables] = useState({});
  const [state, setState] = useState({ phase: 'loading', data: null, error: null });
  const load = useCallback(async (a, t, d) => {
    setState((s) => ({ ...s, phase: 'loading', error: null }));
    try { const data = await api.getGameResult({ sceneId: scene.sceneId, ...a, tables: t, displayAs: d }, ctx); setState({ phase: 'ready', data, error: null }); }
    catch (e) { setState((s) => ({ ...s, phase: 'error', error: e })); }
  }, [scene.sceneId, ctx]);
  useEffect(() => { load(applied, tables, displayAs); }, []); // eslint-disable-line
  const reload = (a = applied, t = tables, d = displayAs) => load(a, t, d);
  const ccy = displayAs === 'Original' ? scene.currency : displayAs;
  const data = state.data;
  const fields = [{ key: 'orderId', label: 'Order ID', prefix: '$' }, { key: 'playerName', label: 'Player name', prefix: '@' }];
  const section = (kind, title, req) => {
    const t = data && data[kind];
    if (kind !== 'general' && data && t.total === 0) return null;   // FR-4.2-001 row 7
    const keys = { general: ['billTime', 'orderId', 'preyId', 'wagered', 'grossAmount', 'jackpotCommission', 'jackpotCommissionPct', 'jackpotPayout'], jackpot: ['billTime', 'orderId', 'jackpotPayout'], weapon: ['billTime'] }[kind];
    const cols = popupColumns(kind, tz, prefs, displayAs === 'Original' ? 'ORD' : displayAs, keys);
    const cur = t ? t.sort : { key: 'billTime', dir: 'desc' };
    const onSort = (k) => { const nt = { ...tables, [kind]: { sort: { key: k, dir: cur.key === k && cur.dir === 'asc' ? 'desc' : 'asc' }, page: 1 } }; setTables(nt); reload(applied, nt); };
    return (
      <Reg req={req} trk={tids('Pop-up paging, page size', 'Sorting fallback')} key={kind}>
        <section className="pop-section">
          <div className="pop-section-head"><h3>{title}</h3>{t && <span className="muted">{fmtInt(t.total)} record{t.total === 1 ? '' : 's'}</span>}</div>
          <DataTable columns={cols} rows={t ? t.rows : []} rowKey={(r, i) => `${kind}${i}`} sort={cur} onSort={onSort} loading={state.phase === 'loading' && !data} skeletonRows={3} />
          {t && t.pages > 1 && <div className="mini-pager"><Button kind="ghost" disabled={t.page === 1} onClick={() => { const nt = { ...tables, [kind]: { sort: t.sort, page: t.page - 1 } }; setTables(nt); reload(applied, nt); }}>Previous</Button><span>Page {t.page} of {t.pages}</span><Button kind="ghost" disabled={t.page === t.pages} onClick={() => { const nt = { ...tables, [kind]: { sort: t.sort, page: t.page + 1 } }; setTables(nt); reload(applied, nt); }}>Next</Button></div>}
        </section>
      </Reg>);
  };
  return (
    <Dialog title="Game result" onClose={onClose} wide>
      <Reg req={['FR-4.1-001', 'FR-4.1-002', 'FR-4.1-003', 'FR-4.1-006']} trk={tids('Prefix Matching toggle has no UI', 'Reset removed')}>
        <div className="pop-search-row">
          <TagSearch id="popup" fields={fields} tags={draft.tags} onTags={(t) => setDraft({ ...draft, tags: t })} condition={draft.condition} onCondition={(c) => setDraft({ ...draft, condition: c })} prefixMatch={draft.prefix} onPrefix={(p) => setDraft({ ...draft, prefix: p })} placeholder="Search order ID and player name" />
          <Button onClick={() => { setApplied(draft); setTables({}); reload(draft, {}); }}>Apply</Button>
        </div>
      </Reg>
      <div className="pop-meta"><span className="muted">Scene</span> <b>{scene.sceneId}</b> <span className="muted">PID</span> <b>{scene.pid}</b>
        <span className="spacer" /><SingleSelect chip={false} small label="Display as" options={['CNY', 'USD', 'KRW', 'Original']} value={displayAs} onChange={(v) => { setDisplayAs(v); reload(applied, tables, v); }} /></div>
      {state.phase === 'error' && <Banner action={<Button kind="ghost" onClick={() => reload()}>Retry</Button>}>{state.error.message}. Your filters are unchanged. [copy TBC]</Banner>}
      {data && data.general.total === 0 && state.phase !== 'loading' && <div className="empty-mini"><b>No results found</b><span>Adjust your search or filters and try again.</span></div>}
      {section('general', 'General order records', ['FR-4.2-001', 'FR-4.2-002', 'FR-4.3-001'])}
      {section('jackpot', 'Jackpot details', ['FR-4.2-001'])}
      {section('weapon', 'Weapon prize details', ['FR-4.2-001'])}
      {!data && state.phase === 'loading' && <div className="muted pad">Loading results...</div>}
    </Dialog>
  );
}

function ExchangeDialog({ onClose, tz, ctx }) {
  const todayIso = new Date(dayStart(NOW_MS, TZS[tz].min) + TZS[tz].min * 60000).toISOString().slice(0, 10);
  const minIso = new Date(dayStart(NOW_MS, TZS[tz].min) - 730 * DAY + TZS[tz].min * 60000).toISOString().slice(0, 10);
  const [date, setDate] = useState(todayIso);
  const [st, setSt] = useState({ loading: true, data: null, error: null });
  const load = useCallback(async (d) => { setSt((s) => ({ ...s, loading: true, error: null })); try { setSt({ loading: false, data: await api.getExchangeRates(d, TZS[tz].min), error: null }); } catch (e) { setSt((s) => ({ ...s, loading: false, error: e })); } }, [tz]);
  useEffect(() => { load(date); }, []); // eslint-disable-line
  return (
    <Dialog title="Exchange rate" onClose={onClose}>
      <Reg req={['FR-5-001', 'FR-5-002', 'FR-5-003']} trk={tids('Exchange rate date range', 'Naming of the original')}>
        <div className="pop-meta"><label className="date-pick">Date <input type="date" value={date} min={minIso} max={todayIso} onChange={(e) => { if (!e.target.value) return; setDate(e.target.value); load(e.target.value); }} /></label><span className="muted">Rates apply to this report’s data. Not affected by the decimal-places setting.</span></div>
        {st.error && <Banner action={<Button kind="ghost" onClick={() => load(date)}>Retry</Button>}>{st.error.message}. [copy TBC]</Banner>}
        <div className="tbl-scroll narrow"><table className="tbl simple"><thead><tr><th>Currency</th>{['KRW', 'CNY', 'USD'].map((c) => <th key={c} className="r">1 {c} =</th>)}</tr></thead>
          <tbody>{st.loading ? Array.from({ length: 8 }).map((_, i) => <tr key={i}><td><Skeleton w="50%" /></td><td><Skeleton w="60%" /></td><td><Skeleton w="60%" /></td><td><Skeleton w="60%" /></td></tr>)
            : st.data && st.data.rows.map((r, i) => <tr key={r.currency + i} className={i % 2 ? 'odd' : ''}><td><b>{r.currency}</b></td>{r.values.map((v, k) => <td key={k} className="r">{fmtRate(v)}</td>)}</tr>)}</tbody></table></div>
      </Reg>
    </Dialog>
  );
}

function GrandTotalDialog({ onClose, query, ctx, prefs }) {
  const [st, setSt] = useState({ loading: true, data: null, error: null });
  const load = useCallback(async () => { setSt((s) => ({ ...s, loading: true, error: null })); try { const a = query.applied; const data = await api.getGrandTotal({ pids: a.pids, categories: a.categories, gameTypes: a.gameTypes, devices: a.devices, currencies: a.currencies, statuses: a.statuses, slotTypes: a.slotTypes, yoplay: a.yoplay, time: a.timeResolved, tags: a.tags, condition: a.condition, prefix: a.prefix, displayAs: query.displayAs }, ctx); setSt({ loading: false, data, error: null }); } catch (e) { setSt((s) => ({ ...s, loading: false, error: e })); } }, [query, ctx]);
  useEffect(() => { load(); }, []); // eslint-disable-line
  const L = { grossAmount: 'Gross amount', validWagered: 'Valid wagered', wagered: 'Wagered', jackpotSettlement: 'Jackpot settlement', jackpotContribute: 'Jackpot contribute', jackpotPayout: 'Jackpot payout' };
  const d = st.data, lbl = query.displayAs === 'Original' ? 'ORD' : query.displayAs;
  return (
    <Dialog title="Grand total" onClose={onClose}>
      <Reg req={['FR-6-001', 'FR-6-002', 'FR-6-003']} trk={tids('Grand total layout', 'Pop-up copies main-page')}>
        {st.error && <Banner action={<Button kind="ghost" onClick={load}>Retry</Button>}>{st.error.message}. [copy TBC]</Banner>}
        <div className="tbl-scroll"><table className="tbl simple"><thead><tr><th>Currency</th>{(d ? d.keys : ['grossAmount', 'valid', 'wagered']).map((k) => <th key={k} className="r">{L[k] || '...'} {d && <span className="th-chip">{lbl}</span>}</th>)}</tr></thead>
          <tbody>{st.loading ? Array.from({ length: 5 }).map((_, i) => <tr key={i}>{Array.from({ length: 7 }).map((__, k) => <td key={k}><Skeleton w="60%" /></td>)}</tr>) : (<>
            {d.portions.map((p, i) => <tr key={p.currency} className={i % 2 ? 'odd' : ''}><td><b>{p.currency}</b></td>{d.keys.map((k) => <td key={k} className="r"><Money v={p.values[k]} ccy={p.currency} prefs={prefs} /></td>)}</tr>)}
            {d.total ? <tr className="total-row"><td><b>Total ({lbl})</b></td>{d.keys.map((k) => <td key={k} className="r"><Money v={d.total[k]} ccy={lbl} prefs={prefs} /></td>)}</tr> : <tr className="total-row"><td colSpan={d.keys.length + 1} className="muted">Total is not shown when Display as is Original.</td></tr>}
          </>)}</tbody></table></div>
        {d && <div className="muted pad">{fmtInt(d.records)} records across {d.portions.length} currencies. Per-currency rows follow the Currency filter.</div>}
      </Reg>
    </Dialog>
  );
}

// ------------------------------------------------------------------ the page
function OrderHistoryPage({ scenarioApi }) {
  const { scenario, prefs, toast, setToast, registerPresets, assumptions } = useApp();
  const ctx = useMemo(() => ({ role: scenario.role, tz: scenario.tz }), [scenario.role, scenario.tz]);
  const [state, dispatch] = useReducer(reducer, prefs.displayAs, initState);
  const [init, setInit] = useState(null);
  const stateRef = useRef(state); stateRef.current = state;
  const rid = useRef(0);
  const tzm = TZS[scenario.tz].min;
  useEffect(() => { let on = true; setInit(null); api.getInit(scenario.role).then((i) => { if (on) setInit(i); }); return () => { on = false; }; }, [scenario.role]);

  const run = useCallback(async (patch = {}) => {
    const s = stateRef.current;
    const applied = patch.applied || s.query.applied;
    if (!applied) return null;
    const sort = patch.sort !== undefined ? patch.sort : s.query.sort;
    const q = { applied, sort, page: patch.page || 1, displayAs: patch.displayAs || s.query.displayAs };
    const id = ++rid.current;
    dispatch({ type: 'LOAD_START', id, ...q });
    try { const res = await api.search(buildReq(q), patch.role ? { ...ctx, role: patch.role } : ctx); dispatch({ type: 'LOAD_OK', id, result: res }); return res; }
    catch (e) { dispatch({ type: 'LOAD_ERR', id, error: { code: e.code || 500, message: e.message } }); return null; }
  }, [ctx]);
  const snapshot = (d) => ({ ...d, timeResolved: resolveTime(d.time, scenario.tz) });
  const draft = state.draft;
  const errors = validateDraft(draft, scenario.tz);
  const setDraft = (patch) => {
    const next = { ...patch };
    if (patch.categories) {
      const cats = patch.categories, B = api.caseOf(cats), fields = searchFieldsFor(cats).map((f) => f.key);
      if (!cats.includes('YoPlay')) next.yoplay = 'All';
      if (!cats.includes('Slots')) next.slotTypes = [];
      if (B === 'B') { next.devices = []; next.currencies = []; next.statuses = []; }
      const gt = (patch.gameTypes || draft.gameTypes).filter((g) => !cats.length || cats.includes(g.split('|')[0]));
      next.gameTypes = gt;
      next.tags = (patch.tags || draft.tags).filter((t) => !t.field || fields.includes(t.field));
    }
    dispatch({ type: 'DRAFT', patch: next });
  };
  const apply = () => { if (errors.length) return; run({ applied: snapshot(draft) }); };
  const openGame = (row) => dispatch({ type: 'DLG', patch: { game: { sceneId: row.sceneId, pid: row.pid, currency: row.originalCurrency } } });

  // scenario presets: every state reachable (FR/AC states list in the intro)
  useEffect(() => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const base = defaultDraft();
    const doApply = (d, p = {}) => run({ applied: snapshot(d), ...p });
    registerPresets([
      { id: 'initial', group: 'States', label: 'Initial (before first search)', hint: 'FR-3.2-001 row 1', fn: async () => { dispatch({ type: 'FULL_RESET', displayAs: prefs.displayAs }); } },
      { id: 'caseA', group: 'States', label: 'Results, Case A (Live / Slots / YoPlay)', hint: 'Default draft, Apply', fn: async () => { dispatch({ type: 'DRAFT', patch: base }); await doApply(base); } },
      { id: 'caseB', group: 'States', label: 'Results, Case B (Fish / Ocean Hunter only)', hint: 'FR-3.2-002 Case B', fn: async () => { const d = { ...base, categories: ['Fish Hunter', 'Ocean Hunter'] }; dispatch({ type: 'DRAFT', patch: d }); await doApply(d); } },
      { id: 'loading', group: 'States', label: 'Loading (skeleton, slow)', hint: 'FR-3.4-001', fn: async () => { api.control.speed = 'slow'; scenarioApi.setSpeed('slow'); dispatch({ type: 'DRAFT', patch: base }); const p = doApply(base); await wait(300); await p; api.control.speed = 'normal'; scenarioApi.setSpeed('normal'); } },
      { id: 'empty', group: 'States', label: 'Empty result', hint: 'FR-3.1-022, FR-8.1-001', fn: async () => { const d = { ...base, tags: [{ field: 'orderId', value: '0000000000' }] }; dispatch({ type: 'DRAFT', patch: d }); await doApply(d); } },
      { id: 'error', group: 'States', label: 'Search error (no previous results)', hint: 'FR-3.1-023, FR-8.2-001', fn: async () => { dispatch({ type: 'FULL_RESET', displayAs: prefs.displayAs }); api.control.failSearch = 1; dispatch({ type: 'DRAFT', patch: base }); await doApply(base); } },
      { id: 'errorKeep', group: 'States', label: 'Error with previous results kept', hint: 'FR-3.1-023 row 3', fn: async () => { dispatch({ type: 'DRAFT', patch: base }); await doApply(base); api.control.failSearch = 1; await run({ sort: { key: 'grossAmount', dir: 'desc' } }); } },
      { id: 'validation', group: 'States', label: 'Validation error (10-day range)', hint: 'FR-3.1-018, FR-3.1-019', fn: async () => { dispatch({ type: 'DRAFT', patch: { ...base, time: { key: 'custom', start: dayStart(NOW_MS, tzm) - 9 * DAY, end: dayStart(NOW_MS, tzm) + DAY - 1000 } } }); } },
      { id: 'tagLimit', group: 'Search', label: '10 keywords reached', hint: 'FR-3.1-008 row 8', fn: async () => { dispatch({ type: 'DRAFT', patch: { ...base, tags: ['Dave', 'DAVE', 'daVe', 'Dave123', 'eezeDave', 'u1001', 'u1002', 'u1003', 'u1004', 'u1005'].map((v) => ({ field: 'playerName', value: v })) } }); } },
      { id: 'exact', group: 'Search', label: 'Player “Dave”, exact match', hint: 'FR-3.1-009 row 5', fn: async () => { const d = { ...base, tags: [{ field: 'playerName', value: 'Dave' }], time: { key: 'last7' } }; dispatch({ type: 'DRAFT', patch: d }); await doApply(d); } },
      { id: 'prefix', group: 'Search', label: 'Player “Dave”, prefix match', hint: 'FR-3.1-009 row 6', fn: async () => { const d = { ...base, tags: [{ field: 'playerName', value: 'Dave' }], prefix: true, time: { key: 'last7' } }; dispatch({ type: 'DRAFT', patch: d }); await doApply(d); } },
      { id: 'restricted', group: 'Permissions', label: 'Operator user (2 PIDs)', hint: 'FR-12-003', fn: async () => { scenarioApi.setRole('operator'); dispatch({ type: 'DRAFT', patch: base }); } },
      { id: 'unauth', group: 'Permissions', label: 'Unauthorised PID rejected (403)', hint: 'FR-3.1-020', fn: async () => { scenarioApi.setRole('operator'); await wait(50); const d = { ...base, pids: ['EZ01'] }; await run({ applied: snapshot(d), role: 'operator' }); } },
      { id: 'noApi', group: 'Pop-ups', label: 'Game result API not ready (no link)', hint: 'FR-3.2-002 Case B', fn: async () => { api.control.thirdParty = false; scenarioApi.setThirdParty(false); const d = { ...base, categories: ['Fish Hunter'] }; dispatch({ type: 'DRAFT', patch: d }); await doApply(d); } },
      { id: 'popGame', group: 'Pop-ups', label: 'Game result pop-up', hint: 'FR-4', fn: async () => { api.control.thirdParty = true; scenarioApi.setThirdParty(true); const d = { ...base, categories: ['Fish Hunter', 'Ocean Hunter'] }; dispatch({ type: 'DRAFT', patch: d }); const r = await doApply(d); if (r && r.rows[0]) openGame(r.rows[0]); } },
      { id: 'popGameErr', group: 'Pop-ups', label: 'Game result pop-up fails to load', hint: 'FR-4.1-008', fn: async () => { api.control.thirdParty = true; const d = { ...base, categories: ['Fish Hunter', 'Ocean Hunter'] }; dispatch({ type: 'DRAFT', patch: d }); const r = await doApply(d); api.control.failPopup = 1; if (r && r.rows[0]) openGame(r.rows[0]); } },
      { id: 'popEx', group: 'Pop-ups', label: 'Exchange rate pop-up', hint: 'FR-5', fn: async () => dispatch({ type: 'DLG', patch: { exchange: true } }) },
      { id: 'popGT', group: 'Pop-ups', label: 'Grand total pop-up', hint: 'FR-6', fn: async () => { dispatch({ type: 'DRAFT', patch: base }); const r = await doApply(base); if (r) dispatch({ type: 'DLG', patch: { grand: true } }); } },
    ]);
  }, [run, prefs.displayAs, scenario.tz, scenario.role]); // eslint-disable-line

  const { phase, result, error, query } = state;
  const meta = result && result.meta;
  const cats = draft.categories, B = api.caseOf(cats);
  const showResult = result && (phase === 'results' || phase === 'empty' || (phase === 'error'));
  const rowsVisible = result && phase !== 'loading';
  const toolbarOn = (phase === 'results') || (phase === 'error' && result && result.meta.total > 0);
  const onSort = (key) => { const cur = meta ? meta.sort : { key: 'billTime', dir: 'desc' }; run({ sort: { key, dir: cur.key === key && cur.dir === 'asc' ? 'desc' : 'asc' } }); };
  const fields = searchFieldsFor(cats);
  const groups = init ? Object.entries(init.gameTree).filter(([c]) => !cats.length || cats.includes(c)).map(([c, items]) => ({ key: c, label: c, items: items.map((i) => ({ value: `${c}|${i}`, label: i })) })) : [];
  const opt = (arr) => arr.map((x) => ({ value: x, label: x }));
  const timeErr = errors.some((e) => e.field === 'time');
  const columns = meta ? mainColumns(meta.case, meta, prefs, scenario.tz, openGame, assumptions.nameLink) : [];
  const resultRange = meta ? `${fmtInt((meta.page - 1) * meta.pageSize + 1)}-${fmtInt(Math.min(meta.total, meta.page * meta.pageSize))} of ${fmtInt(meta.total)}` : '';
  const displayAsVal = query.displayAs;

  if (!init) return <div className="page-pad"><Skeleton w={220} h={28} /><div style={{ height: 16 }} /><Skeleton w="100%" h={44} r={22} /><div style={{ height: 16 }} /><Skeleton w="70%" h={32} r={16} /></div>;
  return (
    <div className="page-pad">
      <h1 className="page-title">Order history</h1>
      <Reg req={['FR-3.1-008', 'FR-3.1-009', 'FR-3.1-010', 'FR-3.1-011', 'FR-3.1-015', 'FR-3.1-016']} trk={tids('Scope of the Match ANY', 'Betting IP does not follow', 'Prefix mapping for Main', 'Prefix Matching toggle', 'Player Name panel collapse', 'Case B hides')}>
        <TagSearch id="main" fields={fields} tags={draft.tags} onTags={(t) => setDraft({ tags: t })} condition={draft.condition} onCondition={(c) => setDraft({ condition: c })} prefixMatch={draft.prefix} onPrefix={(p) => setDraft({ prefix: p })} placeholder="Search order ID, player name and round ID" />
      </Reg>
      <div className="filters">
        <Reg req="FR-3.1-001" inline><MultiSelect kind="mandatory" label="PID" allLabel="All PIDs" options={opt(init.pids)} value={draft.pids} onChange={(v) => setDraft({ pids: v })} /></Reg>
        <Reg req="FR-3.1-002" trk={tids('Query limit vs Last 30', "'Search panel active'", 'Timezone source')} inline><DateFilter value={draft.time} onChange={(v) => setDraft({ time: v })} tz={scenario.tz} error={timeErr} /></Reg>
        <span className="chip-sep" aria-hidden="true" />
        <Reg req="FR-3.1-003" inline><MultiSelect label="Game category" allLabel="All game categories" options={opt(init.categories)} value={draft.categories} onChange={(v) => setDraft({ categories: v })} /></Reg>
        <Reg req="FR-3.1-004" trk={tids('Game Type options undefined')} inline><TwoLayerSelect label="Game type" allLabel="Game type" groups={groups} value={draft.gameTypes} onChange={(v) => setDraft({ gameTypes: v })} /></Reg>
        {B === 'A' && <>
          <Reg req="FR-3.1-005" trk={tids('Phase tags missing')} inline><MultiSelect label="Device" allLabel="Device" options={opt(init.devices)} value={draft.devices} onChange={(v) => setDraft({ devices: v })} /></Reg>
          <Reg req="FR-3.1-006" inline><MultiSelect label="Currency" allLabel="Currency" options={opt(init.currencies)} value={draft.currencies} onChange={(v) => setDraft({ currencies: v })} /></Reg>
          <Reg req="FR-3.1-007" inline><MultiSelect label="Status" allLabel="Status" options={opt(init.statuses)} value={draft.statuses} onChange={(v) => setDraft({ statuses: v })} /></Reg></>}
        {cats.includes('YoPlay') && <>
          <Reg req="FR-3.1-012" trk={tids('YoPlay / Slot type visibility')} inline><SingleSelect label="YoPlay data category" options={init.yoplayCategories} value={draft.yoplay} defaultValue="All" onChange={(v) => setDraft({ yoplay: v })} /></Reg>
          <Reg req="FR-3.1-013" trk={tids('Apply Prod Stat')} inline><div className="chip chip-optional chip-disabled" title="No behaviour defined in the PRD yet (TBC)"><button className="chip-main" disabled><span className="chip-label">Apply prod stat time range</span><span className="chip-tbc">TBC</span></button></div></Reg></>}
        {cats.includes('Slots') && <Reg req="FR-3.1-014" trk={tids('Slot type options undefined', 'YoPlay / Slot type visibility')} inline><MultiSelect label="Slot type" allLabel="Slot type" options={opt(init.slotTypes)} value={draft.slotTypes} onChange={(v) => setDraft({ slotTypes: v })} /></Reg>}
        <span className="spacer" />
        <Reg req={['FR-3.1-021', 'FR-3.1-018', 'FR-3.1-017']} trk={tids('Reset removed')} inline>
          <div className="actions"><Button onClick={apply} disabled={errors.length > 0 || phase === 'loading'}>Apply</Button></div></Reg>
      </div>
      {errors.map((e) => <Banner key={e.msg} kind="warn">{e.msg}</Banner>)}

      <Reg req={['FR-3.2-005', 'FR-3.2-006', 'FR-3.4-001', 'FR-9-001']} trk={tids('Toolbar layout', 'Toolbar buttons in pre-search')}>
        <div className="toolbar">
          {phase === 'loading' ? <span className="muted">Loading results...</span> : meta ? <span className="result-count">Result: <b>{resultRange}</b></span> : <span className="muted">No search yet</span>}
          {toolbarOn && <SingleSelect chip={false} label="Display as:" options={['CNY', 'USD', 'KRW', 'Original']} value={displayAsVal} onChange={(v) => run({ displayAs: v })} />}
          <span className="spacer" />
          {toolbarOn && <><button className="tool" onClick={() => setToast({ text: 'Export CSV is a stub in this prototype (FR-9). Export uses the current criteria and the selected timezone.' })}><Icon.Download size={14} /> Export</button>
            <button className="tool" onClick={() => dispatch({ type: 'DLG', patch: { grand: true } })}><Icon.Table size={14} /> Grand total</button></>}
          <button className="tool tool-icon" onClick={() => dispatch({ type: 'DLG', patch: { exchange: true } })} aria-label="Exchange rate" title="Exchange rate"><Icon.Exchange size={16} /></button>
        </div>
      </Reg>

      {phase === 'error' && <Banner action={<Button kind="ghost" onClick={() => run({ applied: query.applied, sort: query.sort, page: query.page, displayAs: query.displayAs })}>Retry</Button>}>
        {error.code === 403 ? error.message : `We could not load the results. ${error.message}.`} {result ? 'Showing the previous results until a search succeeds.' : ''} [copy TBC]</Banner>}

      <Reg req={['FR-3.2-001', 'FR-3.2-002', 'FR-3.3-001', 'FR-7-001', 'FR-7-002']} trk={tids('Column pairing', 'Column width rule', 'Which marker applies', 'Sort click cycle', 'Sorting fallback', 'Multi-level rows')} className="tbl-reg">
        {phase === 'pristine' && <div className="state-panel"><Icon.Search size={28} /><b>Apply filters to view results</b><span>Nothing is searched until you select Apply.</span></div>}
        {phase === 'error' && !result && <div className="state-panel state-error"><Icon.Alert size={28} /><b>Something went wrong</b><span>The results could not be loaded. Your filters are unchanged.</span><Button onClick={() => run({ applied: query.applied, sort: query.sort, page: query.page, displayAs: query.displayAs })}>Retry</Button></div>}
        {phase === 'empty' && <div className="state-panel"><Icon.Search size={28} /><b>No results found</b><span>Adjust your search or filters and try again.</span></div>}
        {phase === 'loading' && <DataTable columns={result ? columns : mainColumns('A', { displayAs: displayAsVal, hasSlotRecords: false }, prefs, scenario.tz, openGame, false)} rows={[]} rowKey={() => 0} loading sort={null} />}
        {rowsVisible && meta.total > 0 && <div className={phase === 'error' ? 'dim' : ''}><DataTable columns={columns} rows={result.rows} rowKey={(r, i) => `${meta.page}-${i}`} sort={meta.sort} onSort={onSort} /></div>}
      </Reg>
      <div style={{ height: 120 }} />
      {meta && phase === 'results' && <Reg req="FR-7-001" inline><FloatingPagination page={meta.page} pages={meta.pages} onPage={(p) => run({ page: p })} /></Reg>}

      {state.dlg.game && <GameResultDialog scene={state.dlg.game} ctx={ctx} displayAs0={displayAsVal} prefs={prefs} tz={scenario.tz} onClose={() => dispatch({ type: 'DLG', patch: { game: null } })} />}
      {state.dlg.exchange && <ExchangeDialog tz={scenario.tz} ctx={ctx} onClose={() => dispatch({ type: 'DLG', patch: { exchange: false } })} />}
      {state.dlg.grand && query.applied && <GrandTotalDialog query={query} ctx={ctx} prefs={prefs} onClose={() => dispatch({ type: 'DLG', patch: { grand: false } })} />}
      {state.dlg.grand && !query.applied && <Dialog title="Grand total" onClose={() => dispatch({ type: 'DLG', patch: { grand: false } })}><div className="muted pad">Apply a search first. The Grand total uses the applied filters.</div></Dialog>}
    </div>
  );
}

// ------------------------------------------------------------------ intro, spec panel, scenario panel
function Intro({ onStart, onScenarios }) {
  const agreed = TRK.filter((t) => t.status === 'Agreed' && !t.prdVersionLanded);
  const open = TRK.filter((t) => t.status === 'Open').length, parked = TRK.filter((t) => t.status === 'Parked').length;
  const sc = REQS.reduce((m, r) => { m[r.scope] = (m[r.scope] || 0) + 1; return m; }, {});
  return (
    <div className="intro">
      <div className="intro-card">
        <span className="eyebrow">Prototype v0.1 · first version</span>
        <h1>GDC back office: Order history</h1>
        <p className="lead">A clickable prototype built from the PRD. The PRD is the single source of truth: anything not in the PRD is shown as a tagged assumption.</p>
        <div className="intro-grid">
          <div className="box"><h3>PRD implemented</h3><div className="big">{VERS.prd.current}</div><div className="muted">Dated {VERS.prd.history[0].date} · page last updated {VERS.prd.pageLastUpdated}</div><div className="muted">Data availability and query-limit doc {VERS.dataAvailabilityDoc.current}</div><div className="muted">Config build {CFG.meta.configHash}</div></div>
          <div className="box"><h3>Agreed, not yet in the PRD</h3>{agreed.length === 0 ? <div className="muted">None. No tracker row has PM status “Agreed” yet.</div> : agreed.map((t) => <div key={t.id}><b>{t.id}</b> {t.title}</div>)}
            <div className="muted spaced">{TRK.length} tracker rows: {open} open, {parked} parked. Changes follow: tracker row, PM decision (Agreed), PRD updated, prototype follows.</div></div>
          <div className="box"><h3>What is built</h3><div className="muted">{sc.main} requirements in the main flow, {sc.stub} stubs (CSV export, translation, module access), {sc.policy} policy notes, {sc.excluded} excluded (LCBO or Phase 1 only).</div><div className="muted spaced">Case A and B, filters, search tags, Apply, loading, results, sorting, pagination, empty, error, validation, and the Game result, Exchange rate and Grand total pop-ups. Sorting, totals and paging run in a mock API.</div></div>
          <div className="box"><h3>Known limits of this version</h3>{KD.map((k) => <div key={k.id} className="kd"><b>{k.id}</b> {k.item}: {k.detail}</div>)}<div className="kd"><b>KD-007</b> Navigation follows the GDC-BO IA file. The logo is a text placeholder (IA uses a PlayTech asset; GDC logo not supplied). Language, My account and the other groups are stubs.</div><div className="kd"><b>KD-006</b> Side-by-side check against Janus and LCBO is not done yet; chip, dialog and date picker measurements are approximated.</div></div>
        </div>
        <div className="intro-actions"><Button onClick={onStart}>Open the prototype</Button><Button kind="ghost" onClick={onScenarios}>Choose a scenario</Button></div>
        <p className="muted small">Use <b>Spec</b> to see requirement IDs on each region and <b>Assumptions</b> to see where the prototype filled a PRD gap. Try searching for the player “Dave”.</p>
      </div>
    </div>
  );
}

function SpecPanel({ spec, onClose, feedback, addFeedback }) {
  const reqs = useMemo(() => Array.from(new Map(spec.req.flatMap((p) => reqsFor(p)).map((r) => [r.id, r])).values()), [spec]);
  const trks = useMemo(() => TRK.filter((t) => spec.trk.includes(t.id) || reqs.some((r) => r.tracker.includes(t.id))), [spec, reqs]);
  const [sel, setSel] = useState(''), [kind, setKind] = useState('Tracker row'), [note, setNote] = useState(''), [showCsv, setShowCsv] = useState(false);
  const [expand, setExpand] = useState(false);
  const list = expand ? reqs : reqs.slice(0, 40);
  const csv = ['requirement,type,note'].concat(feedback.map((f) => `${f.req},${f.kind},"${f.note.replace(/"/g, '""')}"`)).join('\n');
  return (
    <aside className="spec-panel">
      <div className="spec-head"><strong>Spec</strong><button className="icon-btn" onClick={onClose} aria-label="Close spec"><Icon.X size={16} /></button></div>
      <div className="spec-body">
        {trks.length > 0 && <><h4>Assumptions and tracker rows</h4>{trks.map((t) => <div key={t.id} className="trk"><div><b>{t.id}</b> <span className={`pill pill-${t.severity.toLowerCase()}`}>{t.severity}</span> <span className="pill">{t.type}</span> <span className="pill">{t.status}</span></div><div className="trk-title">{t.title}</div><div className="muted">{t.prototypeAssumption}</div><div className="muted">Proposed: {t.proposedResolution}</div></div>)}</>}
        <h4>Requirements ({reqs.length})</h4>
        {list.map((r) => <div key={r.id} className={`rq rq-${r.status}`}><div><code>{r.id}</code> <span className="pill">{r.scope}</span> {r.status !== 'clear' && <span className="pill">{r.status}</span>} {r.tracker.map((t) => <span key={t} className="pill pill-trk">{t}</span>)}</div><div>{r.text}</div></div>)}
        {reqs.length > 40 && !expand && <Button kind="ghost" onClick={() => setExpand(true)}>Show all {reqs.length}</Button>}
        <h4>Feedback on a requirement</h4>
        <select value={sel} onChange={(e) => setSel(e.target.value)}><option value="">Choose a requirement ID</option>{reqs.map((r) => <option key={r.id} value={r.id}>{r.id}</option>)}</select>
        <select value={kind} onChange={(e) => setKind(e.target.value)}><option>Tracker row</option><option>No change</option></select>
        <textarea placeholder="What did you notice? If nothing needs to change, say why." value={note} onChange={(e) => setNote(e.target.value)} />
        <Button disabled={!sel || !note.trim()} onClick={() => { addFeedback({ req: sel, kind, note: note.trim() }); setNote(''); }}>Save feedback</Button>
        {feedback.length > 0 && <><div className="muted spaced">{feedback.length} saved on this device (not yet in the tracker)</div><Button kind="ghost" onClick={() => setShowCsv(!showCsv)}>{showCsv ? 'Hide' : 'Show'} as CSV to paste</Button>{showCsv && <textarea readOnly rows={6} value={csv} onFocus={(e) => e.target.select()} />}</>}
      </div>
    </aside>
  );
}

function ScenarioPanel({ onClose, presets, scenario, setScenario, prefs, setPrefs, assumptions, setAssumptions, scenarioApi }) {
  const groups = presets.reduce((m, p) => { (m[p.group] = m[p.group] || []).push(p); return m; }, {});
  return (
    <aside className="spec-panel scen-panel">
      <div className="spec-head"><strong>Scenarios and settings</strong><button className="icon-btn" onClick={onClose} aria-label="Close"><Icon.X size={16} /></button></div>
      <div className="spec-body">
        {Object.entries(groups).map(([g, items]) => <div key={g}><h4>{g}</h4>{items.map((p) => <button key={p.id} className="preset" onClick={() => p.fn()}><span>{p.label}</span><em>{p.hint}</em></button>)}</div>)}
        <h4>User and environment</h4>
        <label className="row-l">User role<select value={scenario.role} onChange={(e) => scenarioApi.setRole(e.target.value)}>{Object.entries(api.ROLES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></label>
        <label className="row-l">Timezone<select value={scenario.tz} onChange={(e) => setScenario({ ...scenario, tz: e.target.value })}>{Object.keys(TZS).map((k) => <option key={k} value={k}>{TZS[k].label}</option>)}</select></label>
        <label className="row-l">Mock API speed<select value={scenario.speed} onChange={(e) => scenarioApi.setSpeed(e.target.value)}><option value="fast">Fast</option><option value="normal">Normal</option><option value="slow">Slow</option></select></label>
        <div className="row-l">Failure injection<span><Button kind="ghost" onClick={() => { api.control.failSearch = 1; }}>Fail next search</Button><Button kind="ghost" onClick={() => { api.control.failPopup = 1; }}>Fail next pop-up</Button></span></div>
        <label className="check-row"><input type="checkbox" checked={scenario.thirdParty} onChange={(e) => scenarioApi.setThirdParty(e.target.checked)} /> Game result 3rd-party API is ready</label>
        <h4>Preferences (prototype only)</h4>
        <label className="row-l">Decimal places<select value={prefs.decimals} onChange={(e) => setPrefs({ ...prefs, decimals: +e.target.value })}>{[0, 1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label className="row-l">Negative format<select value={prefs.neg} onChange={(e) => setPrefs({ ...prefs, neg: e.target.value })}><option value="-">-1,234.00</option><option value="()">(1,234.00)</option></select></label>
        <label className="check-row"><input type="checkbox" checked={prefs.negColour} onChange={(e) => setPrefs({ ...prefs, negColour: e.target.checked })} /> Negative values in colour</label>
        <h4>Assumption switches</h4>
        <label className="check-row"><input type="checkbox" checked={assumptions.nameLink} onChange={(e) => setAssumptions({ ...assumptions, nameLink: e.target.checked })} /> Player name also opens Game result ({tid('What opens the Game result')})</label>
      </div>
    </aside>
  );
}

// ------------------------------------------------------------------ navigation (from GDC-BO IA file, node 67:272)
const NAV = [
  { key: 'order', label: 'Order History', icon: 'List', children: [{ key: 'oh', label: 'Order history' }, { key: 'th', label: 'Transaction history', stub: true }] },
  { key: 'fin', label: 'Finance Management', icon: 'Wallet', children: [] },
  { key: 'sys', label: 'System Management', icon: 'Cog', children: [] },
];
const SCOPE = { root: 'All PIDs', cs: '9 PIDs', operator: '2 PIDs' };
function Sidebar({ open, setOpen, active, setActive, scenario, onStub }) {
  const group = (NAV.find((n) => n.children.some((c) => c.key === active)) || {}).key;
  const [exp, setExp] = useState({ order: true, fin: false, sys: false });
  const railBtn = (n) => { const I = Icon[n.icon]; return (
    <button key={n.key} className={`rail-btn ${group === n.key ? 'rail-on' : ''}`} aria-label={n.label} onClick={() => { setOpen(true); setExp({ ...exp, [n.key]: true }); }}><I size={20} /><span className="rail-tip">{n.label}</span></button>); };
  const L1 = [{ key: 'set', label: 'Setting', icon: 'Cog' }, { key: 'portal', label: 'Other portal', icon: 'Ext' }];
  return (
    <>
      <nav className="rail" aria-label="Main navigation">
        <button className="rail-btn rail-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Collapse navigation panel' : 'Expand navigation panel'}><Icon.Menu size={18} /></button>
        {NAV.map(railBtn)}
        <span className="spacer" />
        {L1.map((n) => { const I = Icon[n.icon]; return <button key={n.key} className="rail-btn" aria-label={n.label} onClick={() => onStub(`${n.label} is outside this prototype.`)}><I size={20} /><span className="rail-tip">{n.label}</span></button>; })}
        <button className="rail-btn" aria-label="Language" onClick={() => onStub('Language switching is outside this prototype. Translation is a stub (FR-10).')}><Icon.Globe size={20} /><span className="rail-tip">Language</span></button>
        <button className="rail-btn" aria-label="My account" onClick={() => onStub('My account is outside this prototype.')}><Icon.User size={20} /><span className="rail-tip">My account</span></button>
      </nav>
      {open && (
        <aside className="nav-panel" aria-label="Navigation panel">
          <div className="nav-logo"><span className="logo-ph">GDC</span><span className="logo-sub">Back office</span></div>
          <div className="nav-core">
            {NAV.map((n) => { const I = Icon[n.icon]; const on = group === n.key; const isOpen = !!exp[n.key]; return (
              <div key={n.key} className="nav-group">
                <button className={`nav-l1 ${on ? 'on' : ''}`} onClick={() => setExp({ ...exp, [n.key]: !isOpen })} aria-expanded={isOpen}><I size={20} /><span>{n.label}</span><Icon.Chevron size={16} /></button>
                {isOpen && n.children.map((c) => (
                  <button key={c.key} className={`nav-l2 ${active === c.key ? 'on' : ''}`} onClick={() => (c.stub ? onStub(`${c.label} is outside this prototype.`) : setActive(c.key))}>{c.label}</button>))}
              </div>); })}
            <div className="nav-divider" />
            {L1.map((n) => { const I = Icon[n.icon]; return <button key={n.key} className="nav-l1" onClick={() => onStub(`${n.label} is outside this prototype.`)}><I size={20} /><span>{n.label}</span></button>; })}
          </div>
          <div className="nav-foot">
            <button className="lang-chip" onClick={() => onStub('Language switching is outside this prototype.')}><Icon.Globe size={16} /><span>English</span><Icon.Chevron size={14} /></button>
            <div className="profile">
              <b>Prototype user</b>
              <span className="muted">Scope: {SCOPE[scenario.role]}</span>
              <span className="muted">Role: {api.ROLES[scenario.role].label}</span>
              <button className="logout" onClick={() => onStub('Log out is not wired in this prototype.')}>Log out</button>
            </div>
            <div className="version">Version 1.0.10 · prototype 0.1</div>
          </div>
        </aside>)}
    </>
  );
}

export default function App() {
  const [screen, setScreen] = useState('intro');
  const [overlay, setOverlay] = useState({ spec: false, assume: false });
  const [scenario, setScenario] = useState({ role: 'root', tz: 'GMT+8', speed: 'normal', thirdParty: true });
  const [prefs, setPrefs] = useState({ decimals: 4, neg: '-', negColour: true, displayAs: 'CNY' });
  const [assumptions, setAssumptions] = useState({ nameLink: false });
  const [panel, setPanel] = useState(null);   // null | 'spec' | 'scen'
  const [navOpen, setNavOpen] = useState(true);
  const [navActive, setNavActive] = useState('oh');
  const [spec, setSpec] = useState({ req: [], trk: [] });
  const [toast, setToast] = useState(null);
  const [presets, setPresets] = useState([]);
  const [feedback, setFeedback] = useState(() => { try { return JSON.parse(localStorage.getItem('gdc-oh-feedback') || '[]'); } catch (e) { return []; } });
  const addFeedback = (f) => setFeedback((x) => { const n = [...x, f]; try { localStorage.setItem('gdc-oh-feedback', JSON.stringify(n)); } catch (e) { /* storage unavailable */ } return n; });
  const scenarioApi = useMemo(() => ({
    setRole: (r) => setScenario((s) => ({ ...s, role: r })),
    setSpeed: (v) => { api.control.speed = v; setScenario((s) => ({ ...s, speed: v })); },
    setThirdParty: (v) => { api.control.thirdParty = v; setScenario((s) => ({ ...s, thirdParty: v })); },
  }), []);
  const registerPresets = useCallback((p) => setPresets(p), []);
  const value = useMemo(() => ({ overlay, scenario, prefs, toast, setToast, registerPresets, assumptions, openSpec: (s) => { setSpec(s); setPanel('spec'); } }), [overlay, scenario, prefs, toast, registerPresets, assumptions]);
  useEffect(() => { document.body.classList.toggle('panel-open', !!panel && screen === 'page'); }, [panel, screen]);
  return (
    <AppCtx.Provider value={value}>
      {screen === 'intro' && <Intro onStart={() => setScreen('page')} onScenarios={() => { setScreen('page'); setPanel('scen'); }} />}
      {screen === 'page' && (
        <div className="shell">
          <Sidebar open={navOpen} setOpen={setNavOpen} active={navActive} setActive={setNavActive} scenario={scenario} onStub={(t) => setToast({ text: t })} />
          <main className="main"><div className="crumbs">Order History <span>/</span> <b>Order history</b></div><OrderHistoryPage scenarioApi={scenarioApi} /></main>
        </div>)}
      {screen === 'page' && panel === 'spec' && <SpecPanel spec={spec} onClose={() => setPanel(null)} feedback={feedback} addFeedback={addFeedback} />}
      {screen === 'page' && panel === 'scen' && <ScenarioPanel onClose={() => setPanel(null)} presets={presets} scenario={scenario} setScenario={setScenario} prefs={prefs} setPrefs={setPrefs} assumptions={assumptions} setAssumptions={setAssumptions} scenarioApi={scenarioApi} />}
      <div className="protobar" role="toolbar" aria-label="Prototype controls">
        <span className="pb-ver">PRD {VERS.prd.current}</span>
        <button className={`pb ${overlay.spec ? 'pb-on' : ''}`} onClick={() => { setOverlay({ ...overlay, spec: !overlay.spec }); setScreen('page'); }}>Spec</button>
        <button className={`pb ${overlay.assume ? 'pb-on' : ''}`} onClick={() => { setOverlay({ ...overlay, assume: !overlay.assume }); setScreen('page'); }}>Assumptions</button>
        <button className={`pb ${panel === 'scen' ? 'pb-on' : ''}`} onClick={() => { setScreen('page'); setPanel(panel === 'scen' ? null : 'scen'); }}>Scenarios</button>
        <button className="pb" onClick={() => { setScreen('intro'); setPanel(null); }}>About</button>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </AppCtx.Provider>
  );
}
