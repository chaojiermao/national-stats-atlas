// The Economy page: GDP, sectors, regions, industry, investment and
// consumption.

import {
  gdp,
  quarterlyGrowth2025,
  sectors2025,
  regions2025,
  industryGrowth,
  investmentGrowth,
  investment2025,
  retailSales,
  SOURCE_ECONOMY,
} from '../data/economy.js';
import { lineChart, barChart, donutChart } from '../charts.js';
import { fmtNum, fmtPct, fmtChange } from '../format.js';
import { sectionHead, sourceNote, statTable } from '../helpers.js';

export function render() {
  const sectorSegments = sectors2025.map((s) => ({
    label: `${s.label} — ¥${fmtNum(s.value, 1)}bn (${fmtChange(s.growth)})`,
    value: s.share,
  }));

  const sectorRows = sectors2025.map((s) => [
    s.label,
    `¥${fmtNum(s.value, 1)}bn`,
    fmtPct(s.share),
    fmtChange(s.growth),
  ]);

  const regionRows = regions2025.map((r) => [
    r.label,
    `¥${fmtNum(r.value, 1)}bn`,
    fmtChange(r.growth),
  ]);

  return `<h1>Economy</h1>
<p class="lede">GDP reached ¥140.19 trillion in 2025, up 5.0% in real terms — the first year above ¥140 trillion. Growth eased through the year, from 5.4% in the first quarter to 4.5% in the fourth.</p>

<section class="panel">
${sectionHead('GDP, 2016–2025', 'The economy has nearly doubled in nominal terms over ten years, crossing ¥110 trillion in 2021, ¥120 trillion in 2022, ¥130 trillion in 2023 and ¥140 trillion in 2025.')}
${lineChart({
  years: gdp.years,
  series: [{ label: 'GDP (trillion yuan)', values: gdp.total, color: '#b3402f' }],
})}
${sourceNote(SOURCE_ECONOMY)}
</section>

<section class="panel">
${sectionHead('Real GDP growth, 2016–2025', 'Growth averaged 5.4% a year across the 14th Five-Year Plan period (2021–2025). The 2020 dip and 2021 rebound are the pandemic years.')}
${barChart({
  labels: gdp.years.map(String),
  values: gdp.growth,
  color: '#3a6ea5',
  valueFormat: (v) => `${v.toFixed(1)}%`,
})}
${sourceNote(SOURCE_ECONOMY)}
</section>

<section class="panel">
${sectionHead('Growth by quarter, 2025', 'Quarterly growth slowed through 2025 as exports faced headwinds and domestic demand stayed soft.')}
${barChart({
  labels: quarterlyGrowth2025.map((q) => q.label),
  values: quarterlyGrowth2025.map((q) => q.value),
  color: '#2e7d6b',
  valueFormat: (v) => `${v.toFixed(1)}%`,
})}
${sourceNote(SOURCE_ECONOMY)}
</section>

<section class="panel">
${sectionHead('GDP by sector, 2025', 'Services produced 57.7% of GDP; industry (including manufacturing and construction) 35.6%; farming, forestry, fishing and mining 6.7%.')}
${donutChart({ segments: sectorSegments, centerValue: '57.7%', centerLabel: 'services share' })}
${statTable(['Sector', 'Value added', 'Share of GDP', 'Growth'], sectorRows)}
${sourceNote(SOURCE_ECONOMY)}
</section>

<section class="panel">
${sectionHead('GDP by region, 2025', 'The eastern region alone produced ¥73.09 trillion — more than half of national GDP.')}
${statTable(['Region', 'GDP', 'Growth'], regionRows)}
<p>Other regional economies in 2025: the Yangtze River Economic Belt ¥65.83 trillion (+5.2%), the Yangtze River Delta ¥34.66 trillion (+5.4%) and Beijing-Tianjin-Hebei ¥11.99 trillion (+5.4%).</p>
${sourceNote(SOURCE_ECONOMY)}
</section>

<section class="panel">
${sectionHead('Industry and consumption', 'Industrial output grew 5.9% in 2025; retail sales passed ¥50 trillion for the first time.')}
${lineChart({
  years: industryGrowth.years,
  series: [
    { label: 'Industrial output growth (%)', values: industryGrowth.values, color: '#3a6ea5' },
  ],
})}
<p class="chart-caption">Value added of industrial enterprises above designated size, annual change, %.</p>
${lineChart({
  years: retailSales.years,
  series: [{ label: 'Retail sales (trillion yuan)', values: retailSales.values, color: '#c08a2d' }],
})}
<p>Total retail sales of consumer goods were <b>¥50.12 trillion</b> in 2025 (+3.7%): goods ¥44.32 trillion (+3.8%) and catering ¥5.80 trillion (+3.2%). Online retail sales reached ¥15.97 trillion (+8.6%).</p>
${sourceNote(SOURCE_ECONOMY)}
</section>

<section class="panel">
${sectionHead('Fixed-asset investment, 2025', 'Investment fell for the first time in the series: ¥49.11 trillion for the whole country, down 3.9%. Equipment purchases bucked the trend, up 11.8%.')}
${barChart({
  labels: investmentGrowth.years.map(String),
  values: investmentGrowth.values,
  color: '#557a3f',
  valueFormat: (v) => `${v.toFixed(1)}%`,
})}
<p class="chart-caption">Fixed-asset investment growth (excluding rural households), % per year. 2025 is on a comparable basis after a methodology reform.</p>
${statTable(
  ['Investment in 2025', 'Billion yuan', 'Change on 2024'],
  [
    ['Primary industry', `¥${fmtNum(investment2025.primary, 1)}`, '+2.3%'],
    ['Secondary industry', `¥${fmtNum(investment2025.secondary, 1)}`, '+2.5%'],
    ['Tertiary industry', `¥${fmtNum(investment2025.tertiary, 1)}`, '−7.4%'],
    ['Real estate development', `¥${fmtNum(investment2025.realEstate, 1)}`, '−17.2%'],
    ['Infrastructure', '—', '−2.2%'],
    ['Private investment', '—', '−6.4%'],
  ],
)}
${sourceNote(SOURCE_ECONOMY)}
</section>`;
}
