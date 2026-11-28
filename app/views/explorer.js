// The Data Explorer: pick an indicator and a year range, and the chart
// and table redraw from the site's own data files. Nothing is fetched.

import { population, unemployment } from '../data/population.js';
import { gdp, industryGrowth, investmentGrowth, retailSales } from '../data/economy.js';
import { cpi, ppi, income } from '../data/prices.js';
import { trade, grain, energyMix } from '../data/trade.js';
import { lineChart, barChart, groupedBarChart } from '../charts.js';
import { fmtNum, fmtChange } from '../format.js';
import { esc, sourceNote } from '../helpers.js';

const NBS = 'National Bureau of Statistics of China, Statistical Communiqué on the 2025 National Economic and Social Development, 28 February 2026';
const CUSTOMS = 'General Administration of Customs of China, 14 January 2026; National Bureau of Statistics of China, 28 February 2026';

function perCapitaGdp() {
  return gdp.total.map((total, i) => Math.round((total * 1000) / population.total[i]));
}

// Every indicator the explorer can chart. years and each series' values
// line up by position.
const INDICATORS = [
  { id: 'gdp', label: 'GDP (trillion yuan)', years: gdp.years, series: [{ label: 'GDP', values: gdp.total, color: '#b3402f' }], unit: 'trillion yuan', source: NBS },
  { id: 'gdp-growth', label: 'Real GDP growth (%)', years: gdp.years, series: [{ label: 'Growth', values: gdp.growth, color: '#3a6ea5' }], unit: '%', source: NBS },
  { id: 'gdp-per-capita', label: 'GDP per capita (yuan)', years: gdp.years, series: [{ label: 'Per capita GDP', values: perCapitaGdp(), color: '#b3402f' }], unit: 'yuan', source: NBS },
  { id: 'population', label: 'Year-end population (millions)', years: population.years, series: [{ label: 'Population', values: population.total, color: '#3a6ea5' }], unit: 'million people', source: NBS },
  { id: 'births-deaths', label: 'Births and deaths (millions)', years: population.years, series: [
    { label: 'Births', values: population.births, color: '#2e7d6b' },
    { label: 'Deaths', values: population.deaths, color: '#b3402f' },
  ], unit: 'million people', source: NBS },
  { id: 'urbanisation', label: 'Urban share of population (%)', years: population.years, series: [{ label: 'Urban share', values: population.urbanisation, color: '#c08a2d' }], unit: '%', source: NBS },
  { id: 'unemployment', label: 'Surveyed urban unemployment, average (%)', years: unemployment.years, series: [{ label: 'Unemployment rate', values: unemployment.values, color: '#3a6ea5' }], unit: '%', source: NBS },
  { id: 'cpi', label: 'Consumer prices, CPI (%)', years: cpi.years, series: [{ label: 'CPI', values: cpi.values, color: '#b3402f' }], unit: '%', source: NBS },
  { id: 'ppi', label: 'Producer prices, PPI (%)', years: ppi.years, series: [{ label: 'PPI', values: ppi.values, color: '#3a6ea5' }], unit: '%', source: NBS },
  { id: 'income', label: 'Disposable income per capita (yuan)', years: income.years, series: [
    { label: 'National', values: income.national, color: '#b3402f' },
    { label: 'Urban', values: income.urban, color: '#3a6ea5' },
    { label: 'Rural', values: income.rural, color: '#2e7d6b' },
  ], unit: 'yuan per year', source: NBS },
  { id: 'retail', label: 'Retail sales (trillion yuan)', years: retailSales.years, series: [{ label: 'Retail sales', values: retailSales.values, color: '#c08a2d' }], unit: 'trillion yuan', source: NBS },
  { id: 'industry', label: 'Industrial output growth (%)', years: industryGrowth.years, series: [{ label: 'Growth', values: industryGrowth.values, color: '#3a6ea5' }], unit: '%', source: NBS },
  { id: 'investment', label: 'Fixed-asset investment growth (%)', years: investmentGrowth.years, series: [{ label: 'Growth', values: investmentGrowth.values, color: '#557a3f' }], unit: '%', source: NBS },
  { id: 'trade', label: 'Goods trade (trillion yuan)', years: trade.years, series: [
    { label: 'Total trade', values: trade.total, color: '#22303f' },
    { label: 'Exports', values: trade.exports, color: '#2e7d6b' },
    { label: 'Imports', values: trade.imports, color: '#3a6ea5' },
  ], unit: 'trillion yuan', source: CUSTOMS },
  { id: 'grain', label: 'Grain output (million tonnes)', years: grain.years, series: [{ label: 'Grain output', values: grain.output, color: '#c08a2d' }], unit: 'million tonnes', source: NBS },
  { id: 'energy', label: 'Energy mix, shares of consumption (%)', years: energyMix.years, series: [
    { label: 'Coal share', values: energyMix.coalShare, color: '#22303f' },
    { label: 'Clean energy share', values: energyMix.cleanShare, color: '#2e7d6b' },
  ], unit: '%', source: NBS },
];

const ALL_YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

export function render() {
  const indicatorOptions = INDICATORS.map(
    (ind) => `<option value="${ind.id}">${esc(ind.label)}</option>`,
  ).join('');
  const yearOptions = ALL_YEARS.map(
    (y) => `<option value="${y}">${y}</option>`,
  ).join('');

  return `<h1>Data Explorer</h1>
<p class="lede">Choose an indicator and a year range. The chart and the table redraw from the site's own data files — sixteen indicators, 2016 to 2025.</p>

<section class="panel explorer-controls">
<div class="control">
<label for="explorer-indicator">Indicator</label>
<select id="explorer-indicator">${indicatorOptions}</select>
</div>
<div class="control">
<label for="explorer-start">From year</label>
<select id="explorer-start">${yearOptions}</select>
</div>
<div class="control">
<label for="explorer-end">To year</label>
<select id="explorer-end">${yearOptions}</select>
</div>
<div class="control">
<label for="explorer-type">Chart type</label>
<select id="explorer-type">
<option value="line">Line chart</option>
<option value="bars">Bar chart</option>
</select>
</div>
</section>

<section class="panel">
<h2 id="explorer-title">GDP (trillion yuan)</h2>
<p id="explorer-readout" class="readout"></p>
<div id="explorer-chart"></div>
<div id="explorer-table"></div>
<p id="explorer-source"></p>
</section>`;
}

// Wire the controls once the page is in the document.
export function mount(root) {
  const indicatorEl = root.querySelector('#explorer-indicator');
  const startEl = root.querySelector('#explorer-start');
  const endEl = root.querySelector('#explorer-end');
  const typeEl = root.querySelector('#explorer-type');
  const titleEl = root.querySelector('#explorer-title');
  const readoutEl = root.querySelector('#explorer-readout');
  const chartEl = root.querySelector('#explorer-chart');
  const tableEl = root.querySelector('#explorer-table');
  const sourceEl = root.querySelector('#explorer-source');

  function currentIndicator() {
    return INDICATORS.find((ind) => ind.id === indicatorEl.value) || INDICATORS[0];
  }

  // Keep the range inside the indicator's years and at least two years wide.
  // The year selects only hold real options, so the corrected range must
  // always name years the selects actually offer.
  function validRange(ind) {
    let start = Number(startEl.value);
    let end = Number(endEl.value);
    const first = ind.years[0];
    const last = ind.years[ind.years.length - 1];
    if (!Number.isInteger(start)) start = first;
    if (!Number.isInteger(end)) end = last;
    if (start < first) start = first;
    if (start > last) start = last;
    if (end < first) end = first;
    if (end > last) end = last;
    if (start >= end) {
      if (start < last) end = start + 1;
      else start = end - 1;
    }
    startEl.value = String(start);
    endEl.value = String(end);
    return { start, end };
  }

  // Whole numbers without decimals, other values with two.
  function fmtVal(value) {
    return Number.isInteger(value) ? fmtNum(value, 0) : fmtNum(value, 2);
  }

  function draw() {
    const ind = currentIndicator();
    const { start, end } = validRange(ind);
    const years = ind.years.filter((y) => y >= start && y <= end);
    const series = ind.series.map((s) => ({
      ...s,
      values: s.values.filter((_, i) => ind.years[i] >= start && ind.years[i] <= end),
    }));

    titleEl.textContent = ind.label;
    const first = series[0].values[0];
    const lastV = series[0].values[series[0].values.length - 1];
    const change = first === 0 ? 0 : ((lastV - first) / Math.abs(first)) * 100;
    readoutEl.textContent =
      `${series[0].label}: ${fmtVal(lastV)} ${ind.unit} in ${end} — ${fmtChange(change)} since ${start} (${fmtVal(first)} ${ind.unit}).`;

    if (typeEl.value === 'bars') {
      chartEl.innerHTML =
        series.length === 1
          ? barChart({
              labels: years.map(String),
              values: series[0].values,
              color: series[0].color,
              valueFormat: (v) => fmtVal(v),
            })
          : groupedBarChart({ labels: years.map(String), series });
    } else {
      chartEl.innerHTML = lineChart({ years, series });
    }

    const head = ['Year', ...series.map((s) => `${s.label} (${ind.unit})`)];
    const rows = years.map((y, i) => [String(y), ...series.map((s) => fmtVal(s.values[i]))]);
    tableEl.innerHTML = `<div class="table-wrap"><table><thead><tr>${head
      .map((h) => `<th scope="col">${esc(h)}</th>`)
      .join('')}</tr></thead><tbody>${rows
      .map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
      .join('')}</tbody></table></div>`;
    sourceEl.innerHTML = sourceNote(ind.source);
  }

  function onIndicatorChange() {
    const ind = currentIndicator();
    startEl.value = String(ind.years[0]);
    endEl.value = String(ind.years[ind.years.length - 1]);
    draw();
  }

  indicatorEl.addEventListener('change', onIndicatorChange);
  startEl.addEventListener('change', draw);
  endEl.addEventListener('change', draw);
  typeEl.addEventListener('change', draw);

  // Default view: GDP over the full decade.
  indicatorEl.value = 'gdp';
  startEl.value = '2016';
  endEl.value = '2025';
  draw();
}
