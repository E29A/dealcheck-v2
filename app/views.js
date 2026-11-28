// DealCheck v2 — views. One job: turn deals and state into HTML strings.
// Original SVG category icons (simple geometric marks, no brand art), compact
// cards built to stay readable when the screenshot is shrunk, a featured top-deal
// strip, a dense list view, and the per-deal detail page with its evidence and
// cross-store compare table.

import { DEALS, CHECKED_LABEL, discountPct, saving, storeUrl, totalSaving, newLowCount } from './data.js';

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, '');
}

// Original geometric icon per category: one 24x24 line drawing each.
const ICONS = {
  TVs: '<rect x="2" y="4" width="20" height="13" rx="2"/><line x1="9" y1="21" x2="15" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  Audio: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8a5 5 0 0 1 0 8"/>',
  Laptops: '<rect x="3" y="5" width="18" height="11" rx="1"/><line x1="1" y1="19" x2="23" y2="19"/>',
  Gaming: '<rect x="2" y="7" width="20" height="10" rx="5"/><line x1="7" y1="10" x2="7" y2="14"/><line x1="5" y1="12" x2="9" y2="12"/><circle cx="16" cy="11" r="1"/><circle cx="18.5" cy="13.5" r="1"/>',
  Phones: '<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="10" y1="18.5" x2="14" y2="18.5"/>',
  Wearables: '<rect x="8" y="7" width="8" height="10" rx="2"/><line x1="10" y1="7" x2="10" y2="3"/><line x1="14" y1="7" x2="14" y2="3"/><line x1="10" y1="21" x2="10" y2="17"/><line x1="14" y1="21" x2="14" y2="17"/>',
  Tablets: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="18" r="1"/>',
  'Smart home': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><circle cx="12" cy="14" r="1.5"/>',
  Kitchen: '<path d="M5 3v8a3 3 0 0 0 6 0V3"/><path d="M8 3v18"/><path d="M17 3c-2 0-3 2-3 5v4h3v9"/>',
  Toys: '<rect x="7" y="7" width="10" height="10" rx="1"/><circle cx="9" cy="5" r="1.5"/><circle cx="15" cy="5" r="1.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="15" cy="19" r="1.5"/>',
  'PC & Components': '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="10" height="6" rx="1"/><line x1="7" y1="17" x2="17" y2="17"/>',
};

export function icon(cat, size) {
  const inner = ICONS[cat] || ICONS['PC & Components'];
  return '<svg class="ic" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
}

const VERDICT_CLASS = { 'NEW LOW': 'v-low', STRONG: 'v-strong', ROUTINE: 'v-routine' };

export function verdictPill(v) {
  return '<span class="pill ' + VERDICT_CLASS[v] + '">' + esc(v) + '</span>';
}

export function dealCard(d) {
  const pct = discountPct(d);
  return (
    '<article class="card" data-id="' + esc(d.id) + '">' +
    '<div class="card-top"><span class="tile cat-' + esc(d.cat.replace(/[^a-z]/gi, '')) + '">' + icon(d.cat, 20) + '</span>' + verdictPill(d.verdict) + '</div>' +
    '<h3 class="card-name"><a href="#/deal/' + esc(d.id) + '">' + esc(d.name) + '</a></h3>' +
    '<p class="card-meta">' + esc(d.store) + ' · ' + esc(d.cat) + '</p>' +
    '<p class="card-price"><span class="sale">' + money(d.sale) + '</span> <span class="was">' + money(d.was) + '</span> <span class="off">-' + pct + '%</span></p>' +
    '<p class="card-save">Save ' + money(saving(d)) + ' · Checked Nov 28</p>' +
    '<a class="card-cta" href="' + esc(storeUrl(d.store, d.q)) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + ' ›</a>' +
    '</article>'
  );
}

export function dealRow(d) {
  const pct = discountPct(d);
  return (
    '<article class="row" data-id="' + esc(d.id) + '">' +
    '<span class="tile cat-' + esc(d.cat.replace(/[^a-z]/gi, '')) + '">' + icon(d.cat, 20) + '</span>' +
    '<div class="row-main"><h3 class="row-name"><a href="#/deal/' + esc(d.id) + '">' + esc(d.name) + '</a></h3>' +
    '<p class="row-meta">' + esc(d.store) + ' · ' + esc(d.cat) + ' · Checked Nov 28</p></div>' +
    verdictPill(d.verdict) +
    '<p class="row-price"><span class="sale">' + money(d.sale) + '</span> <span class="was">' + money(d.was) + '</span></p>' +
    '<span class="off">-' + pct + '%</span>' +
    '<a class="card-cta" href="' + esc(storeUrl(d.store, d.q)) + '" target="_blank" rel="noopener">View ›</a>' +
    '</article>'
  );
}

export function featuredStrip() {
  const top = [...DEALS].sort((a, b) => saving(b) - saving(a))[0];
  const pct = discountPct(top);
  return (
    '<section class="featured" aria-label="Top deal">' +
    '<span class="tile big cat-' + esc(top.cat.replace(/[^a-z]/gi, '')) + '">' + icon(top.cat, 28) + '</span>' +
    '<div class="feat-main"><p class="feat-kicker">TOP DEAL · BIGGEST SAVING · ' + esc(top.store.toUpperCase()) + '</p>' +
    '<h2 class="feat-name"><a href="#/deal/' + esc(top.id) + '">' + esc(top.name) + '</a></h2>' +
    '<p class="feat-price"><span class="sale">' + money(top.sale) + '</span> <span class="was">' + money(top.was) + '</span> <span class="off">-' + pct + '%</span> <span class="feat-save">Save ' + money(saving(top)) + '</span></p>' +
    '<p class="feat-ev">Checked ' + esc(CHECKED_LABEL) + ' · ' + esc(top.source) + '</p></div>' +
    verdictPill(top.verdict) +
    '<a class="cta" href="' + esc(storeUrl(top.store, top.q)) + '" target="_blank" rel="noopener">View at ' + esc(top.store) + '</a>' +
    '</section>'
  );
}

export function statsStrip() {
  return (
    '<p class="stats"><strong>' + DEALS.length + ' deals</strong> · ' + totalSaving().toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }) + ' total savings · <strong>' + newLowCount() + ' new lows</strong> · 6 stores · 11 categories · Checked ' + esc(CHECKED_LABEL) + '</p>'
  );
}

export function compareTable(d) {
  if (!d.compare || !d.compare.length) return '';
  const rows = [{ store: d.store, price: d.sale }, ...d.compare]
    .sort((a, b) => a.price - b.price)
    .map((c, i) => {
      const best = i === 0 ? ' <span class="best">lowest</span>' : '';
      return '<tr><td>' + esc(c.store) + best + '</td><td class="num">' + money(c.price) + '</td><td><a href="' + esc(storeUrl(c.store, d.q)) + '" target="_blank" rel="noopener">View ›</a></td></tr>';
    })
    .join('');
  return '<section class="compare"><h2>Same product, other stores</h2><table><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></section>';
}

export function relatedStrip(d) {
  const related = DEALS.filter((x) => x.cat === d.cat && x.id !== d.id)
    .sort((a, b) => saving(b) - saving(a))
    .slice(0, 4);
  if (!related.length) return '';
  return '<section class="related"><h2>More ' + esc(d.cat) + ' deals</h2><div class="grid related-grid">' + related.map(dealCard).join('') + '</div></section>';
}

export function detailPage(d) {
  const pct = discountPct(d);
  const verdictText =
    d.verdict === 'NEW LOW'
      ? 'New low: the source calls this the lowest price ever for this product.'
      : d.verdict === 'STRONG'
        ? 'Strong deal: a deep discount on a real sale price, backed by the source below.'
        : 'Routine sale: a real discount, but a modest one — the console alone is not discounted.';
  return (
    '<div class="detail">' +
    '<p class="back"><a href="#/">‹ All deals</a></p>' +
    '<div class="detail-card">' +
    '<div class="detail-head"><span class="tile big cat-' + esc(d.cat.replace(/[^a-z]/gi, '')) + '">' + icon(d.cat, 28) + '</span><div><p class="detail-cat">' + esc(d.cat) + ' · ' + esc(d.store) + '</p><h2>' + esc(d.name) + '</h2></div>' + verdictPill(d.verdict) + '</div>' +
    '<p class="detail-price"><span class="sale">' + money(d.sale) + '</span> <span class="was">' + money(d.was) + '</span> <span class="off">-' + pct + '%</span> <span class="detail-save">You save ' + money(saving(d)) + '</span></p>' +
    '<p class="verdict-why">' + esc(verdictText) + '</p>' +
    (d.note ? '<p class="deal-note">Note: ' + esc(d.note) + '</p>' : '') +
    '<a class="cta" href="' + esc(storeUrl(d.store, d.q)) + '" target="_blank" rel="noopener">View at ' + esc(d.store) + '</a>' +
    '<section class="evidence"><h2>Evidence</h2><dl>' +
    '<dt>Price checked</dt><dd>' + esc(CHECKED_LABEL) + '</dd>' +
    '<dt>Source</dt><dd>' + esc(d.source) + '</dd>' +
    '<dt>Sale price</dt><dd>' + money(d.sale) + ' at ' + esc(d.store) + '</dd>' +
    '<dt>Usual price</dt><dd>' + money(d.was) + '</dd>' +
    '<dt>Discount</dt><dd>-' + pct + '% (' + money(saving(d)) + ' off)</dd>' +
    '</dl></section>' +
    compareTable(d) +
    '</div>' +
    relatedStrip(d) +
    '</div>'
  );
}

export function emptyState() {
  return '<p class="empty">No deals match those filters. <a href="#/" id="clear-filters">Clear all filters</a>.</p>';
}
