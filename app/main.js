// DealHound main: hash routing, filter state, rendering. The list route
// reads its filters from the hash query (e.g. #/?min=40&sort=saved), so a
// filtered view is a shareable link and the screenshots show real state.
import { DEALS, CATEGORIES, STORES, CHECKED, CHECKED_NOTE, SOURCES } from "./data.js";
import { applyFilters, sortDeals, SORTS, pctOff, saved, money } from "./filters.js";
import { listHtml, detailHtml } from "./views.js";

const root = document.getElementById("app");
const searchBox = document.getElementById("q");
const catBox = document.getElementById("cat");
const storeBox = document.getElementById("store");
const minBox = document.getElementById("min");
const sortBox = document.getElementById("sort");
const statsBox = document.getElementById("stats");

const DEFAULTS = { q: "", cat: "All", store: "All", min: "", sort: "discount" };

function readHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  const f = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS)) {
    const v = params.get(key);
    if (v !== null) f[key] = v;
  }
  return { path: path || "", f };
}

function writeHash(path, f) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) {
    if (v && v !== DEFAULTS[k]) params.set(k, v);
  }
  const qs = params.toString();
  location.hash = "#/" + path + (qs ? "?" + qs : "");
}

function fillSelect(box, items, current) {
  box.innerHTML = items
    .map((it) => `<option value="${it}"${it === current ? " selected" : ""}>${it}</option>`)
    .join("");
}

function renderStats() {
  const real = DEALS.filter((d) => pctOff(d) >= 40).length;
  const totalSaved = DEALS.reduce((sum, d) => sum + saved(d), 0);
  statsBox.innerHTML = `<span><strong>${DEALS.length}</strong> deals checked</span>
    <span><strong>${real}</strong> real deals (40%+ off)</span>
    <span><strong>${STORES.length}</strong> stores · <strong>${CATEGORIES.length}</strong> categories</span>
    <span>Up to <strong>${money(totalSaved)}</strong> total savings</span>
    <span>Checked ${CHECKED}</span>`;
}

function render() {
  const { path, f } = readHash();
  searchBox.value = f.q;
  fillSelect(catBox, ["All", ...CATEGORIES], f.cat);
  fillSelect(storeBox, ["All", ...STORES], f.store);
  fillSelect(minBox, ["", "20", "30", "40", "50"], f.min);
  fillSelect(
    sortBox,
    Object.keys(SORTS),
    SORTS[f.sort] ? f.sort : "discount"
  );
  sortBox.querySelectorAll("option").forEach((o) => (o.textContent = SORTS[o.value].label));
  minBox.querySelectorAll("option").forEach((o) => {
    o.textContent = o.value === "" ? "Any discount" : `At least ${o.value}% off`;
  });

  if (path.startsWith("deal/")) {
    const deal = DEALS.find((d) => d.id === path.slice(5));
    if (deal) {
      root.innerHTML = detailHtml(deal, DEALS.filter((d) => d.cat === deal.cat));
      document.title = `${deal.name} — DealHound`;
      return;
    }
  }
  const shown = sortDeals(applyFilters(DEALS, f), SORTS[f.sort] ? f.sort : "discount");
  root.innerHTML = listHtml(shown, DEALS.length, f);
  document.title = "DealHound — Black Friday 2026 deal finder";
}

function currentFilters() {
  return {
    q: searchBox.value,
    cat: catBox.value,
    store: storeBox.value,
    min: minBox.value,
    sort: sortBox.value,
  };
}

for (const box of [searchBox, catBox, storeBox, minBox, sortBox]) {
  box.addEventListener("input", () => writeHash("", currentFilters()));
}

document.getElementById("clear").addEventListener("click", () => writeHash("", DEFAULTS));
window.addEventListener("hashchange", render);

const foot = document.getElementById("sources");
foot.innerHTML =
  `<p>${CHECKED_NOTE}</p><p>Price sources: ` +
  SOURCES.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join(" · ") +
  `</p><p>DealHound is an independent deal finder. Store names belong to their owners; prices change — always confirm on the store page before buying.</p>`;

renderStats();
render();
