// DealCheck v2 — filtering and sorting. Pure functions, one job: turn the deal
// list plus the shopper's choices into the ordered list the page shows.
// Filters: text search, category, store, minimum discount, verdict.
// Sorts: biggest saving first (default — the best deals first), biggest discount,
// lowest sale price, name A–Z.

import { DEALS, discountPct, saving } from './data.js';

export const SORTS = [
  { id: 'saving', label: 'Biggest saving' },
  { id: 'discount', label: 'Biggest discount' },
  { id: 'price', label: 'Lowest price' },
  { id: 'name', label: 'Name A–Z' },
];

export function defaultState() {
  return { query: '', category: 'All', store: 'All', minDiscount: 0, verdict: 'All', sort: 'saving', view: 'grid' };
}

function matchesQuery(d, query) {
  if (!query) return true;
  const hay = (d.name + ' ' + d.store + ' ' + d.cat + ' ' + d.verdict).toLowerCase();
  return query.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
}

export function applyFilters(state) {
  let list = DEALS.filter((d) => matchesQuery(d, state.query));
  if (state.category !== 'All') list = list.filter((d) => d.cat === state.category);
  if (state.store !== 'All') list = list.filter((d) => d.store === state.store);
  if (state.minDiscount > 0) list = list.filter((d) => discountPct(d) >= state.minDiscount);
  if (state.verdict !== 'All') list = list.filter((d) => d.verdict === state.verdict);
  return sortDeals(list, state.sort);
}

export function sortDeals(list, sort) {
  const out = [...list];
  if (sort === 'saving') out.sort((a, b) => saving(b) - saving(a));
  else if (sort === 'discount') out.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === 'price') out.sort((a, b) => a.sale - b.sale);
  else if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

export function categoryCounts() {
  const counts = { All: DEALS.length };
  for (const d of DEALS) counts[d.cat] = (counts[d.cat] || 0) + 1;
  return counts;
}

export function storeCounts() {
  const counts = { All: DEALS.length };
  for (const d of DEALS) counts[d.store] = (counts[d.store] || 0) + 1;
  return counts;
}
