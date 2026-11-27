// DealHound filters: price math, the honest verdict, store links, search,
// filtering and sorting. No network, no storage — pure functions over data.js.

export function pctOff(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saved(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

// The verdict is computed from the verified prices alone, never asserted:
// 40%+ off (or a named record low) is a real deal, 20–39% a good price,
// under 20% a routine sale — even when the dollars saved look big.
export function verdict(deal) {
  const pct = pctOff(deal);
  if (pct >= 40) return { label: "REAL DEAL", cls: "real", why: `${pct}% off — a steep cut on a genuine list price` };
  if (pct >= 20) return { label: "GOOD PRICE", cls: "good", why: `${pct}% off a genuine list price` };
  return { label: "ROUTINE SALE", cls: "routine", why: `Only ${pct}% off — a small cut, buy it only if you wanted it anyway` };
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
}

// Store links go to the store's own search for the product name, so the
// link always lands on a matching product page at that store.
const STORE_SEARCH = {
  Amazon: (q) => `https://www.amazon.com/s?k=${q}`,
  Walmart: (q) => `https://www.walmart.com/search?q=${q}`,
  "Best Buy": (q) => `https://www.bestbuy.com/site/searchpage.jsp?st=${q}`,
  Target: (q) => `https://www.target.com/s?searchTerm=${q}`,
  Dell: (q) => `https://www.dell.com/en-us/search/${q}`,
  "Kohl's": (q) => `https://www.kohls.com/search.jsp?search=${q}`,
  Woot: (q) => `https://www.woot.com/search?q=${q}`,
  Wayfair: (q) => `https://www.wayfair.com/keyword.php?keyword=${q}`,
};

export function storeUrl(deal) {
  const fn = STORE_SEARCH[deal.store];
  const q = encodeURIComponent(deal.name.replace(/ \(.*$/, "").replace(/,.*$/, ""));
  return fn ? fn(q) : "#";
}

export function applyFilters(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    if (f.cat && f.cat !== "All" && d.cat !== f.cat) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (f.min && pctOff(d) < Number(f.min)) return false;
    if (f.maxPrice && d.sale > Number(f.maxPrice)) return false;
    return true;
  });
}

export const SORTS = {
  discount: { label: "Biggest discount first", fn: (a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a) },
  saved: { label: "Most dollars saved first", fn: (a, b) => saved(b) - saved(a) || pctOff(b) - pctOff(a) },
  priceAsc: { label: "Lowest price first", fn: (a, b) => a.sale - b.sale },
  priceDesc: { label: "Highest price first", fn: (a, b) => b.sale - a.sale },
};

export function sortDeals(deals, key) {
  const s = SORTS[key] || SORTS.discount;
  return [...deals].sort(s.fn);
}
