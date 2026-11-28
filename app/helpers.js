// Small shared HTML builders: escaping, source notes, section headings
// and data tables. Every figure on the site is followed by its source.

// Escape text before it goes into the page.
export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// A source line under a figure, chart or table.
export function sourceNote(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

// A page section heading with an optional introduction.
export function sectionHead(title, intro = '') {
  return `<h2>${esc(title)}</h2>${intro ? `<p class="lede">${esc(intro)}</p>` : ''}`;
}

// A simple data table. headers is an array of strings; rows is an array of
// arrays of strings (already escaped or plain numbers).
export function statTable(headers, rows, caption = '') {
  const head = headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('');
  const body = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="table-wrap"><table>${caption ? `<caption>${esc(caption)}</caption>` : ''}<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

// A big figure with a label and a change line, used inside cards.
export function bigFigure(label, value, unit, change) {
  return `<p class="figure-label">${esc(label)}</p>
<p class="figure-value">${esc(value)}</p>
<p class="figure-unit">${esc(unit)}</p>
<p class="figure-change">${esc(change)}</p>`;
}
