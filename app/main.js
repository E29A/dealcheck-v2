// DealCheck v2 — main. One job: own the page state, wire the controls, route
// between the list and the per-deal detail pages, and re-render on every change.
// No network calls: everything the page shows comes from data.js.

import { DEALS, CATEGORIES, STORES, CHECKED_LABEL } from './data.js';
import { applyFilters, defaultState, categoryCounts, storeCounts, SORTS } from './filters.js';
import { dealCard, dealRow, featuredStrip, statsStrip, detailPage, emptyState, esc } from './views.js';

const state = defaultState();
const root = document.getElementById('app');

function chip(label, count, active, kind, value) {
  return '<button type="button" class="chip' + (active ? ' on' : '') + '" data-' + kind + '="' + esc(value) + '">' + esc(label) + ' <span>' + count + '</span></button>';
}

function controlsHTML() {
  const cats = categoryCounts();
  const stores = storeCounts();
  const catChips = ['All', ...CATEGORIES]
    .map((c) => chip(c === 'All' ? 'All categories' : c, cats[c] || 0, state.category === c, 'cat', c))
    .join('');
  const storeOptions = ['All', ...STORES]
    .map((s) => '<option value="' + esc(s) + '"' + (state.store === s ? ' selected' : '') + '>' + esc(s) + (s === 'All' ? ' stores' : ' (' + (stores[s] || 0) + ')') + '</option>')
    .join('');
  const sortOptions = SORTS.map((s) => '<option value="' + s.id + '"' + (state.sort === s.id ? ' selected' : '') + '>' + esc(s.label) + '</option>').join('');
  const verdictOptions = ['All', 'NEW LOW', 'STRONG', 'ROUTINE']
    .map((v) => '<option value="' + esc(v) + '"' + (state.verdict === v ? ' selected' : '') + '>' + (v === 'All' ? 'All verdicts' : v) + '</option>')
    .join('');
  const discountOptions = [0, 40, 50, 60]
    .map((n) => '<option value="' + n + '"' + (state.minDiscount === n ? ' selected' : '') + '>' + (n === 0 ? 'Any discount' : n + '% off or more') + '</option>')
    .join('');
  const viewButtons = ['grid', 'featured', 'list']
    .map((v) => '<button type="button" class="seg' + (state.view === v ? ' on' : '') + '" data-view="' + v + '">' + (v === 'grid' ? 'Grid' : v === 'featured' ? 'Top deal' : 'List') + '</button>')
    .join('');
  return (
    '<div class="controls" role="search">' +
    '<label class="search"><span class="sr">Search deals</span><input id="q" type="search" placeholder="Search deals, stores, categories…" value="' + esc(state.query) + '" autocomplete="off"></label>' +
    '<label class="sel"><span class="sr">Sort</span><select id="sort">' + sortOptions + '</select></label>' +
    '<label class="sel"><span class="sr">Verdict</span><select id="verdict">' + verdictOptions + '</select></label>' +
    '<label class="sel"><span class="sr">Discount</span><select id="mindisc">' + discountOptions + '</select></label>' +
    '<label class="sel"><span class="sr">Store</span><select id="store">' + storeOptions + '</select></label>' +
    '<div class="segrow" role="group" aria-label="View">' + viewButtons + '</div>' +
    '</div>' +
    '<div class="chips" role="group" aria-label="Categories">' + catChips + '</div>'
  );
}

function listHTML() {
  const list = applyFilters(state);
  const countLine =
    '<p class="count">Showing <strong>' + list.length + '</strong> of ' + DEALS.length + ' deals' +
    (state.category !== 'All' ? ' in ' + esc(state.category) : '') +
    (state.store !== 'All' ? ' at ' + esc(state.store) : '') +
    (state.minDiscount > 0 ? ' at ' + state.minDiscount + '% off or more' : '') +
    (state.verdict !== 'All' ? ' · ' + esc(state.verdict) : '') +
    (state.query ? ' matching “' + esc(state.query) + '”' : '') +
    '</p>';
  let body = '';
  if (list.length === 0) {
    body = emptyState();
  } else if (state.view === 'list') {
    body = '<div class="rows">' + list.map(dealRow).join('') + '</div>';
  } else {
    body = (state.view === 'featured' ? featuredStrip() : '') + '<div class="grid">' + list.map(dealCard).join('') + '</div>';
  }
  return countLine + body;
}

function render() {
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const d = DEALS.find((x) => x.id === m[1]);
    root.innerHTML = d ? detailPage(d) : '<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a>.</p>';
    document.title = d ? d.name + ' — DealCheck' : 'DealCheck';
    window.scrollTo(0, 0);
    return;
  }
  document.title = 'DealCheck — Black Friday 2026, checked live';
  root.innerHTML =
    '<header class="mast">' +
    '<div class="brand"><span class="mark" aria-hidden="true">✓</span><div><h1>DealCheck</h1><p>Black Friday 2026 · checked live · ' + esc(CHECKED_LABEL) + '</p></div></div>' +
    '<p class="mast-note">Real deals, checked today. Every price names its store and source; every verdict says why.</p>' +
    '</header>' +
    statsStrip() +
    controlsHTML() +
    '<main id="list">' + listHTML() + '</main>' +
    '<footer><p>DealCheck is an independent deal finder. Prices change fast — check the store before you buy. Store links open the store’s own search for the product. All prices in USD, checked ' + esc(CHECKED_LABEL) + '.</p></footer>';
  wireControls();
}

function wireControls() {
  const q = document.getElementById('q');
  q.addEventListener('input', () => {
    state.query = q.value;
    refreshList();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    refreshList();
  });
  document.getElementById('verdict').addEventListener('change', (e) => {
    state.verdict = e.target.value;
    refreshList();
  });
  document.getElementById('mindisc').addEventListener('change', (e) => {
    state.minDiscount = Number(e.target.value);
    refreshList();
  });
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    refreshList();
  });
  root.querySelectorAll('[data-cat]').forEach((b) =>
    b.addEventListener('click', () => {
      state.category = b.dataset.cat;
      render();
    }),
  );
  root.querySelectorAll('[data-view]').forEach((b) =>
    b.addEventListener('click', () => {
      state.view = b.dataset.view;
      refreshList();
    }),
  );
  const clear = document.getElementById('clear-filters');
  if (clear) clear.addEventListener('click', (e) => {
    e.preventDefault();
    Object.assign(state, defaultState());
    render();
  });
}

function refreshList() {
  const list = document.getElementById('list');
  if (list) list.innerHTML = listHTML();
  root.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === state.view));
}

window.addEventListener('hashchange', render);

// Initial state from the URL (?view= / ?verdict= / ?mindisc= / ?category= /
// ?store= / ?sort= / ?q=) so each layout and filter state is a real state of
// the site, not a mock-up — screenshots are taken of these real states.
const params = new URLSearchParams(location.search);
if (['grid', 'featured', 'list'].includes(params.get('view'))) state.view = params.get('view');
if (['NEW LOW', 'STRONG', 'ROUTINE'].includes(params.get('verdict'))) state.verdict = params.get('verdict');
if (params.get('mindisc') && [0, 40, 50, 60].includes(Number(params.get('mindisc')))) state.minDiscount = Number(params.get('mindisc'));
if (params.get('category') && (params.get('category') === 'All' || CATEGORIES.includes(params.get('category')))) state.category = params.get('category');
if (params.get('store') && (params.get('store') === 'All' || STORES.includes(params.get('store')))) state.store = params.get('store');
if (SORTS.map((s) => s.id).includes(params.get('sort'))) state.sort = params.get('sort');
if (params.get('q')) state.query = params.get('q');

render();
