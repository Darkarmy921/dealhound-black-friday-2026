// DealHound views: HTML for the deal list, the deal detail page and the
// cross-store comparison. Escapes every deal field before it hits the page.
import { pctOff, saved, verdict, money, storeUrl } from "./filters.js";
import { SOURCES, CHECKED, COMPARE } from "./data.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function verdictPill(deal) {
  const v = verdict(deal);
  return `<span class="pill ${v.cls}">${v.label}</span>`;
}

export function cardHtml(deal) {
  const v = verdict(deal);
  const src = SOURCES[deal.src];
  return `<article class="card">
    <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="cat">${esc(deal.cat)}</span></div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.name)}</a></h3>
    <div class="prices"><span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="off">−${pctOff(deal)}%</span></div>
    <div class="verdict">${verdictPill(deal)}<span class="save">Save ${money(saved(deal))}</span></div>
    <p class="why">${esc(v.why)}${deal.note ? ` — ${esc(deal.note)}` : ""}</p>
    <p class="meta">Price from ${esc(src.name)} · checked ${esc(CHECKED)}</p>
    <div class="card-actions">
      <a class="btn primary" href="${esc(storeUrl(deal))}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <a class="btn" href="#/deal/${deal.id}">Details</a>
    </div>
  </article>`;
}

export function compareHtml() {
  const rows = COMPARE.rows
    .map((r) => {
      const src = SOURCES[r.src];
      const off = Math.round((1 - r.sale / r.usual) * 100);
      return `<tr><td>${esc(r.store)}</td><td class="num">${money(r.sale)}</td>
        <td class="num">${money(r.usual)}</td><td class="num">−${off}%</td>
        <td>${esc(src.name)}</td></tr>`;
    })
    .join("");
  const best = Math.min(...COMPARE.rows.map((r) => r.sale));
  return `<section class="compare">
    <h2>${esc(COMPARE.title)}</h2>
    <p class="compare-product">${esc(COMPARE.product)} — the same configuration at two stores, both prices checked ${esc(CHECKED)}. Amazon wins by ${money(COMPARE.rows[1].sale - best)}.</p>
    <table><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Off</th><th>Source</th></tr></thead>
    <tbody>${rows}</tbody></table>
  </section>`;
}

export function listHtml(deals, total, f) {
  const cards = deals.map(cardHtml).join("");
  const empty = `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  return `${compareHtml()}
  <p class="count"><strong>${deals.length}</strong> of ${total} deals shown${f.min ? ` · at least ${f.min}% off` : ""}${f.cat && f.cat !== "All" ? ` · ${esc(f.cat)}` : ""}${f.store && f.store !== "All" ? ` · ${esc(f.store)}` : ""}${f.q ? ` · matching “${esc(f.q)}”` : ""}</p>
  <div class="grid">${deals.length ? cards : empty}</div>`;
}

export function detailHtml(deal, sameCat) {
  const v = verdict(deal);
  const src = SOURCES[deal.src];
  const others = sameCat
    .filter((d) => d.id !== deal.id)
    .slice(0, 3)
    .map((d) => `<li><a href="#/deal/${d.id}">${esc(d.name)}</a> — ${money(d.sale)} at ${esc(d.store)} (−${pctOff(d)}%)</li>`)
    .join("");
  return `<article class="detail">
    <p><a href="#/">&larr; All deals</a></p>
    <div class="card-top"><span class="store">${esc(deal.store)}</span><span class="cat">${esc(deal.cat)}</span></div>
    <h2>${esc(deal.name)}</h2>
    <div class="prices big"><span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="off">−${pctOff(deal)}%</span></div>
    <div class="verdict">${verdictPill(deal)}<span class="save">You save ${money(saved(deal))}</span></div>
    <dl class="facts">
      <div><dt>Verdict</dt><dd>${esc(v.why)}${deal.note ? `. ${esc(deal.note)}` : "."}</dd></div>
      <div><dt>Sale price</dt><dd>${money(deal.sale)} at ${esc(deal.store)}</dd></div>
      <div><dt>Usual price</dt><dd>${money(deal.usual)} (list price as the source showed it)</dd></div>
      <div><dt>Discount</dt><dd>${pctOff(deal)}% — ${money(deal.usual)} − ${money(deal.sale)} = ${money(saved(deal))} saved</dd></div>
      <div><dt>Price source</dt><dd><a href="${esc(src.url)}" target="_blank" rel="noopener">${esc(src.name)}</a></dd></div>
      <div><dt>Checked</dt><dd>${esc(CHECKED)}</dd></div>
    </dl>
    <div class="card-actions">
      <a class="btn primary" href="${esc(storeUrl(deal))}" target="_blank" rel="noopener">Buy at ${esc(deal.store)} ↗</a>
      <a class="btn" href="#/">Back to all deals</a>
    </div>
    ${others ? `<h3>More in ${esc(deal.cat)}</h3><ul class="more">${others}</ul>` : ""}
  </article>`;
}
