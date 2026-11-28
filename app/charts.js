// Inline SVG charts, drawn by this file alone: no chart library, no
// network, no canvas. Every function returns an SVG string ready to drop
// into the page. Charts scale to their container through viewBox.

import { fmtTick } from './format.js';

const INK = '#22303f';
const GRID = '#e3ddd2';
const AXIS = '#8a94a0';

const PALETTE = ['#b3402f', '#3a6ea5', '#2e7d6b', '#c08a2d', '#557a3f', '#7a5a8c'];

function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const magnitude = 10 ** Math.floor(Math.log10(step));
  const norm = step / magnitude;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * magnitude;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.5; v += size) ticks.push(v);
  return ticks;
}

// A small trend sparkline for an overview card.
export function sparkline(values, { width = 140, height = 40, color = '#b3402f' } = {}) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const stepX = width / (values.length - 1);
  const points = values
    .map((v, i) => `${(i * stepX).toFixed(1)},${(height - 4 - ((v - min) / span) * (height - 8)).toFixed(1)}`)
    .join(' ');
  const last = values[values.length - 1];
  const lastY = height - 4 - ((last - min) / span) * (height - 8);
  return `<svg class="spark" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Trend chart">
<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="${width}" cy="${lastY.toFixed(1)}" r="3" fill="${color}"/>
</svg>`;
}

// A line chart with years on the x axis. series is an array of
// { label, values, color } sharing one years array.
export function lineChart({ years, series, height = 280, yFormat = fmtTick }) {
  const width = 680;
  const padL = 58;
  const padR = 70;
  const padT = 30;
  const padB = 32;
  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all);
  let max = Math.max(...all);
  if (min > 0) min = Math.min(0, min - (max - min) * 0.1);
  const span = max - min || 1;
  min -= span * 0.05;
  max += span * 0.05;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const x = (i) => padL + (i / (years.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * innerH;
  const ticks = niceTicks(min, max);

  let svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart">`;
  for (const t of ticks) {
    svg += `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${width - padR}" y2="${y(t).toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${AXIS}">${esc(yFormat(t))}</text>`;
  }
  for (let i = 0; i < years.length; i += 1) {
    const show = years.length <= 10 || i % 2 === 0;
    if (show) {
      svg += `<text x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="${AXIS}">${years[i]}</text>`;
    }
  }
  series.forEach((s, si) => {
    const color = s.color || PALETTE[si % PALETTE.length];
    const points = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    svg += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    s.values.forEach((v, i) => {
      svg += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    });
    const lastV = s.values[s.values.length - 1];
    svg += `<text x="${(width - padR + 6).toFixed(1)}" y="${(y(lastV) + 4).toFixed(1)}" font-size="12" font-weight="600" fill="${color}">${esc(yFormat(lastV))}</text>`;
  });
  // Legend, top left.
  series.forEach((s, si) => {
    const color = s.color || PALETTE[si % PALETTE.length];
    const lx = padL + si * 170;
    svg += `<rect x="${lx}" y="8" width="12" height="12" rx="2" fill="${color}"/><text x="${lx + 17}" y="18" font-size="12" fill="${INK}">${esc(s.label)}</text>`;
  });
  svg += '</svg>';
  return svg;
}

// Vertical bars, one value per label.
export function barChart({ labels, values, height = 260, color = '#b3402f', yFormat = fmtTick, valueFormat = null }) {
  const width = 680;
  const padL = 58;
  const padR = 16;
  const padT = 16;
  const padB = 32;
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const y = (v) => padT + (1 - (v - min) / span) * innerH;
  const ticks = niceTicks(min, max);
  const slot = innerW / values.length;
  const barW = Math.min(64, slot * 0.62);

  let svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">`;
  for (const t of ticks) {
    svg += `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${width - padR}" y2="${y(t).toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${AXIS}">${esc(yFormat(t))}</text>`;
  }
  svg += `<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${width - padR}" y2="${y(0).toFixed(1)}" stroke="${AXIS}" stroke-width="1"/>`;
  values.forEach((v, i) => {
    const bx = padL + i * slot + (slot - barW) / 2;
    const by = v >= 0 ? y(v) : y(0);
    const bh = Math.abs(y(v) - y(0));
    svg += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="3" fill="${v < 0 ? '#8a94a0' : color}"/>`;
    const text = valueFormat ? valueFormat(v) : yFormat(v);
    svg += `<text x="${(bx + barW / 2).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${INK}">${esc(text)}</text>`;
    svg += `<text x="${(bx + barW / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="${AXIS}">${esc(labels[i])}</text>`;
  });
  svg += '</svg>';
  return svg;
}

// Grouped vertical bars: two or more series over the same labels.
export function groupedBarChart({ labels, series, height = 280, yFormat = fmtTick }) {
  const width = 680;
  const padL = 58;
  const padR = 16;
  const padT = 30;
  const padB = 32;
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all, 0);
  const min = 0;
  const span = max - min || 1;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const y = (v) => padT + (1 - (v - min) / span) * innerH;
  const ticks = niceTicks(min, max);
  const slot = innerW / labels.length;
  const groupW = Math.min(72, slot * 0.72);
  const barW = groupW / series.length;

  let svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grouped bar chart">`;
  for (const t of ticks) {
    svg += `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${width - padR}" y2="${y(t).toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${AXIS}">${esc(yFormat(t))}</text>`;
  }
  labels.forEach((label, i) => {
    series.forEach((s, si) => {
      const color = s.color || PALETTE[si % PALETTE.length];
      const bx = padL + i * slot + (slot - groupW) / 2 + si * barW;
      svg += `<rect x="${bx.toFixed(1)}" y="${y(s.values[i]).toFixed(1)}" width="${(barW - 2).toFixed(1)}" height="${(innerH - (y(s.values[i]) - padT)).toFixed(1)}" rx="2" fill="${color}"/>`;
    });
    const show = labels.length <= 10 || i % 2 === 0;
    if (show) {
      svg += `<text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="${AXIS}">${esc(label)}</text>`;
    }
  });
  series.forEach((s, si) => {
    const color = s.color || PALETTE[si % PALETTE.length];
    const lx = padL + si * 170;
    svg += `<rect x="${lx}" y="8" width="12" height="12" rx="2" fill="${color}"/><text x="${lx + 17}" y="18" font-size="12" fill="${INK}">${esc(s.label)}</text>`;
  });
  svg += '</svg>';
  return svg;
}

// A donut with a legend beside it. segments: { label, value, color }.
export function donutChart({ segments, centerValue, centerLabel }) {
  const size = 220;
  const r = 82;
  const cx = size / 2;
  const cy = size / 2;
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  let rings = '';
  segments.forEach((s, si) => {
    const color = s.color || PALETTE[si % PALETTE.length];
    const frac = s.value / total;
    const dash = frac * circumference;
    rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="34" stroke-dasharray="${dash.toFixed(1)} ${(circumference - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += dash;
  });
  const legend = segments
    .map((s, si) => {
      const color = s.color || PALETTE[si % PALETTE.length];
      return `<li><span class="swatch" style="background:${color}"></span>${esc(s.label)}<b>${Number(s.value).toFixed(1)}%</b></li>`;
    })
    .join('');
  return `<div class="donut-wrap">
<svg class="donut" viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart">${rings}
<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="${INK}">${esc(centerValue)}</text>
<text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="12" fill="${AXIS}">${esc(centerLabel)}</text>
</svg>
<ul class="donut-legend">${legend}</ul>
</div>`;
}

// Horizontal bars with labels on the left, for ranked values.
export function hbarChart({ items, height = 240, valueFormat }) {
  const width = 680;
  const labelW = 210;
  const padR = 90;
  const padT = 10;
  const padB = 10;
  const max = Math.max(...items.map((i) => i.value));
  const rowH = (height - padT - padB) / items.length;
  const barH = Math.min(30, rowH * 0.55);
  let svg = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart">`;
  items.forEach((item, i) => {
    const y = padT + i * rowH + (rowH - barH) / 2;
    const w = ((width - labelW - padR) * item.value) / max;
    const color = item.color || PALETTE[i % PALETTE.length];
    svg += `<text x="${labelW - 10}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="13" fill="${INK}">${esc(item.label)}</text>`;
    svg += `<rect x="${labelW}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${barH}" rx="3" fill="${color}"/>`;
    svg += `<text x="${(labelW + w + 8).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="13" font-weight="600" fill="${INK}">${esc(valueFormat(item.value))}</text>`;
  });
  svg += '</svg>';
  return svg;
}
