// The Population page: age structure, urbanisation, births and deaths,
// and work.

import {
  population,
  ageStructure2025,
  age65Plus2025,
  composition2025,
  employment2025,
  unemployment,
  SOURCE_POPULATION,
} from '../data/population.js';
import { lineChart, barChart, groupedBarChart, donutChart } from '../charts.js';
import { fmtNum, fmtPct } from '../format.js';
import { sectionHead, sourceNote, statTable } from '../helpers.js';

export function render() {
  const ageSegments = ageStructure2025.map((a) => ({
    label: `${a.label} — ${fmtNum(a.value, 2)}m`,
    value: a.share,
    color: undefined,
  }));

  const compositionRows = [
    ['Urban permanent residents', `${fmtNum(composition2025.urban, 2)}m`, '67.9%'],
    ['Rural residents', `${fmtNum(composition2025.rural, 2)}m`, '32.1%'],
    ['Male', `${fmtNum(composition2025.male, 2)}m`, '51.0%'],
    ['Female', `${fmtNum(composition2025.female, 2)}m`, '49.0%'],
    ['Aged 0–15', '230.15m', '16.4%'],
    ['Aged 16–59', '851.36m', '60.6%'],
    ['Aged 60 and over', '323.38m', '23.0%'],
    ['Aged 65 and over', '223.65m', '15.9%'],
  ];

  return `<h1>Population</h1>
<p class="lede">1,404.89 million people at the end of 2025 — down 3.39 million on the year before, the fourth yearly fall in a row. Births fell to a record low of 7.92 million while deaths rose to 11.31 million.</p>

<section class="panel">
${sectionHead('Age structure, end of 2025', 'Nearly a quarter of the population is now 60 or older. The working-age group (16–59) still holds three in five people.')}
${donutChart({ segments: ageSegments, centerValue: '23.0%', centerLabel: 'aged 60 and over' })}
<p>People aged 65 and over numbered ${fmtNum(age65Plus2025.value, 2)} million — ${fmtPct(age65Plus2025.share)} of the population.</p>
${sourceNote(SOURCE_POPULATION)}
</section>

<section class="panel">
${sectionHead('Births and deaths, 2016–2025', 'Births have fallen every year since 2016 except 2024; deaths have risen as the population ages. Since 2022 deaths have outnumbered births.')}
${groupedBarChart({
  labels: population.years.map(String),
  series: [
    { label: 'Births (millions)', values: population.births, color: '#2e7d6b' },
    { label: 'Deaths (millions)', values: population.deaths, color: '#b3402f' },
  ],
})}
${sourceNote(SOURCE_POPULATION)}
</section>

<section class="panel">
${sectionHead('Total population, 2016–2025', 'The population peaked at 1,412.60 million at the end of 2021 and has fallen in each of the four years since.')}
${lineChart({
  years: population.years,
  series: [{ label: 'Year-end population (millions)', values: population.total, color: '#3a6ea5' }],
})}
${sourceNote(SOURCE_POPULATION)}
</section>

<section class="panel">
${sectionHead('Urbanisation, 2016–2025', 'The share of permanent residents living in urban areas reached 67.89% at the end of 2025 — 953.80 million people, up 0.89 points on the year.')}
${lineChart({
  years: population.years,
  series: [{ label: 'Urban share of population (%)', values: population.urbanisation, color: '#c08a2d' }],
})}
${sourceNote(SOURCE_POPULATION)}
</section>

<section class="panel">
${sectionHead('Who lives where, end of 2025')}
${statTable(
  ['Group', 'People', 'Share'],
  compositionRows,
  'Population composition at the end of 2025',
)}
${sourceNote(SOURCE_POPULATION)}
</section>

<section class="panel">
${sectionHead('Work and unemployment', 'Employment held up even as the population shrank.')}
<p><b>${fmtNum(employment2025.employed, 2)} million</b> people were employed at the end of 2025, ${fmtNum(employment2025.urbanEmployed, 2)} million of them in urban areas. <b>${fmtNum(employment2025.newUrbanJobs, 2)} million</b> new urban jobs were created during the year. The surveyed urban unemployment rate averaged <b>${fmtPct(employment2025.unemploymentAvg)}</b> (5.1% in December). Migrant workers numbered <b>${fmtNum(employment2025.migrantWorkers, 2)} million</b>, up 0.5% on 2024.</p>
${barChart({
  labels: unemployment.years.map(String),
  values: unemployment.values,
  color: '#3a6ea5',
  valueFormat: (v) => `${v.toFixed(1)}%`,
})}
<p class="chart-caption">Average surveyed urban unemployment rate, % per year.</p>
${sourceNote(SOURCE_POPULATION)}
</section>`;
}
