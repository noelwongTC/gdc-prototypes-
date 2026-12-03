import { JSDOM, VirtualConsole } from 'jsdom';
import fs from 'fs';
const html = fs.readFileSync('/mnt/user-data/outputs/gdc-oh-prototype/prototype/index.html', 'utf8').replace(/<link[^>]*fonts[^>]*>/g, '');
const errors = [];
const vc = new VirtualConsole(); vc.on('jsdomError', (e) => errors.push('jsdomError: ' + (e.detail || e.message))); vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ').slice(0, 300)));
const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.test/', virtualConsole: vc });
const { window } = dom; const doc = window.document;
window.HTMLElement.prototype.scrollIntoView = () => {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s) => doc.querySelector(s); const $$ = (s) => [...doc.querySelectorAll(s)];
const byText = (sel, t) => $$(sel).find((e) => e.textContent.trim().startsWith(t));
const click = (e) => { if (!e) throw new Error('missing element'); e.dispatchEvent(new window.MouseEvent('mousedown', { bubbles: true })); e.click(); };
const log = (...a) => console.log(...a);
await sleep(300);
log('intro title:', $('.intro-card h1')?.textContent);
log('agreed box:', byText('.box h3', 'Agreed')?.parentElement.textContent.slice(0, 90));
click(byText('button', 'Open the prototype')); await sleep(1200);
log('page title:', $('.page-title')?.textContent, '| chips:', $$('.chip').length);
// pristine
log('pristine panel:', $('.state-panel b')?.textContent);
// apply default
click(byText('button.btn-primary', 'Apply')); await sleep(300);
log('loading skeleton rows:', $$('.skel').length > 0);
await sleep(1600);
log('rows:', $$('.tbl tbody tr').length, '| result line:', $('.result-count')?.textContent);
log('header cols:', $$('.tbl thead th').map((t) => t.querySelector('.th-main')?.childNodes[0]?.textContent).join(' | '));
log('first row Time/ID:', $('.tbl tbody tr')?.children[0].textContent, '/', $('.tbl tbody tr')?.children[1].textContent);
log('pager:', $('.pager')?.textContent.replace(/\s+/g, ' '));
// sort by Gross amount
click(byText('.tbl thead th', 'Gross amount')); await sleep(1600);
log('after sort, sorted header:', $('.tbl thead th.sorted .th-main')?.textContent, '| page rows', $$('.tbl tbody tr').length);
// page 2
const pg = $('.pager input'); 
click($$('.pager button')[3]); await sleep(1600);
log('page now:', $('.pager input')?.value, '| count:', $('.result-count')?.textContent);
// Grand total
click(byText('button.tool', 'Grand total')); await sleep(1500);
log('grand total dialog rows:', $$('.dialog .tbl tbody tr').length, '| total row:', $('.dialog .total-row')?.textContent.slice(0, 60));
click($('.dialog .icon-btn')); await sleep(100);
// exchange
click($('button[aria-label="Exchange rate"]')); await sleep(1500);
log('exchange rows:', $$('.dialog .tbl tbody tr').length, '| first:', $('.dialog .tbl tbody tr')?.textContent.slice(0, 40));
click($('.dialog .icon-btn')); await sleep(100);
// scenario panel + presets
click(byText('.protobar button', 'Scenarios')); await sleep(200);
const run = async (label, wait = 2500) => { click(byText('.preset', label)); await sleep(wait); };
await run('Results, Case B');
log('Case B headers:', $$('.tbl thead th').map((t) => t.querySelector('.th-main')?.childNodes[0]?.textContent).join(' | '));
log('Case B filters hidden Device?', !byText('.chip-label', 'Device'));
// Game result popup
click(byText('button.link', 'View game result')); await sleep(1500);
log('game dialog tables:', $$('.dialog .pop-section h3').map((h) => h.textContent).join(', '), '| general rows:', $$('.dialog .pop-section')[0]?.querySelectorAll('tbody tr').length);
click($('.dialog .icon-btn')); await sleep(100);
await run('Empty result'); log('empty:', $('.state-panel b')?.textContent);
await run('Search error (no previous', 1800); log('error panel:', $('.state-panel b')?.textContent, '| banner:', $('.banner')?.textContent.slice(0, 80));
await run('Error with previous', 4200); log('error keep: rows', $$('.tbl tbody tr').length, '| banner:', $('.banner')?.textContent.slice(0, 90));
await run('Validation error', 400); log('validation banner:', $('.banner-warn')?.textContent.slice(0, 100), '| apply disabled:', byText('button.btn-primary', 'Apply')?.disabled);
await run('Player “Dave”, exact', 2500); log('Dave exact rows:', $$('.tbl tbody tr').length, '| names:', [...new Set($$('.tbl tbody tr').map((r) => r.children[3]?.querySelector('b')?.textContent))].join(','));
await run('Player “Dave”, prefix', 2500); log('Dave prefix names:', [...new Set($$('.tbl tbody tr').map((r) => r.children[3]?.querySelector('b')?.textContent))].join(','));
await run('Unauthorised PID', 2500); log('403 banner:', $('.banner')?.textContent.slice(0, 90));
await run('Operator user', 1500); log('operator PID options ok; chips:', $$('.chip').length);
click(byText('.protobar button', 'Spec')); await sleep(200);
log('spec tags:', $$('.reg-tag').length);
click(byText('.protobar button', 'Assumptions')); await sleep(200);
log('assumption tags:', $$('.reg-assume').length);
click($$('.reg-tag')[0]); await sleep(200);
log('spec panel reqs:', $$('.spec-panel .rq').length, 'trk:', $$('.spec-panel .trk').length);
log('ERRORS:', errors.length ? errors.slice(0, 8) : 'none');
process.exit(0);
