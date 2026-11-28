// The Prices & Income page: inflation, what got dearer or cheaper, and
// what households earn.

import {
  cpi,
  ppi,
  cpiCategories2025,
  income,
  income2025,
  quintiles2025,
  SOURCE_PRICES,
} from '../data/prices.js';
import { lineChart, barChart, hbarChart } from '../charts.js';
import { fmtNum, fmtPct, fmtChange } from '../format.js';
import { sectionHead, sourceNote, statTable } from '../helpers.js';

export function render() {
  const categoryRows = cpiCategories2025.map((c) => [c.label, fmtChange(c.value)]);

  const incomeRows = [
    ['National', `¥${fmtNum(income2025.national)}`, '+5.0% nominal · +5.0% real'],
    ['Median (national)', `¥${fmtNum(income2025.median)}`, '+4.4%'],
    ['Urban households', `¥${fmtNum(income2025.urban)}`, '+4.3% nominal · +4.2% real'],
    ['Rural households', `¥${fmtNum(income2025.rural)}`, '+5.8% nominal · +6.0% real'],
  ];

  return `<h1>Prices &amp; Income</h1>
<p class="lede">Consumer prices were flat in 2025 — 0.0% for the year — while factory-gate prices fell 2.6% for a third straight year. Households still earned more: disposable income per person reached ¥43,377, up 5.0% in real terms.</p>

<section class="panel">
${sectionHead('Consumer and producer prices, 2016–2025', 'Inflation has stayed below 3% for the whole decade. Producer prices swung from the 2021 commodity boom (+8.1%) to three years of decline.')}
${lineChart({
  years: cpi.years,
  series: [
    { label: 'CPI (%)', values: cpi.values, color: '#b3402f' },
    { label: 'PPI (%)', values: ppi.values, color: '#3a6ea5' },
  ],
})}
<p>Core CPI, excluding food and energy, rose 0.7% in 2025. Consumer prices were 0.8% higher in December 2025 than a year earlier.</p>
${sourceNote(SOURCE_PRICES)}
</section>

<section class="panel">
${sectionHead('What moved in 2025', 'The flat headline hides big moves: other services — led by gold jewellery — jumped 9.3%, while transport and communication fell 2.6% and food prices eased 0.7%.')}
${barChart({
  labels: cpiCategories2025.map((c) => c.label.split(',')[0]),
  values: cpiCategories2025.map((c) => c.value),
  color: '#2e7d6b',
  valueFormat: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`,
})}
${statTable(['CPI category, 2025', 'Change on 2024'], categoryRows)}
${sourceNote(SOURCE_PRICES)}
</section>

<section class="panel">
${sectionHead('Household income, 2016–2025', 'Per capita disposable income has risen every year of the decade. The urban–rural gap narrowed: urban income was 2.31 times rural income in 2025, down 0.03 on 2024.')}
${lineChart({
  years: income.years,
  series: [
    { label: 'National (yuan)', values: income.national, color: '#b3402f' },
    { label: 'Urban (yuan)', values: income.urban, color: '#3a6ea5' },
    { label: 'Rural (yuan)', values: income.rural, color: '#2e7d6b' },
  ],
})}
${statTable(['Per capita disposable income, 2025', 'Yuan per year', 'Change'], incomeRows)}
${sourceNote(SOURCE_PRICES)}
</section>

<section class="panel">
${sectionHead('Income by quintile, 2025', 'Households ranked by income and split into five equal groups. The top fifth earned about ten times the bottom fifth.')}
${hbarChart({
  items: quintiles2025,
  height: 250,
  valueFormat: (v) => `¥${fmtNum(v)}`,
})}
<p>Per capita disposable income by income quintile, yuan per year. The bottom 20% of households averaged ¥10,150; the top 20% averaged ¥103,778.</p>
${sourceNote(SOURCE_PRICES)}
</section>`;
}
