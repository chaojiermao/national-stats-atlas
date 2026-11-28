// The Trade & Industry page: goods trade, partners, what China buys and
// sells, grain and energy.

import { industryGrowth } from '../data/economy.js';
import {
  trade,
  partners2025,
  topExports2025,
  topImports2025,
  grain,
  grainCrops2025,
  energyMix,
  energy2025,
  SOURCE_TRADE,
} from '../data/trade.js';
import { groupedBarChart, lineChart } from '../charts.js';
import { fmtNum, fmtChange } from '../format.js';
import { sectionHead, sourceNote, statTable } from '../helpers.js';

export function render() {
  const partnerRows = partners2025.map((p) => [
    p.label,
    `¥${fmtNum(p.exports, 1)}bn`,
    fmtChange(p.exportGrowth),
    `¥${fmtNum(p.imports, 1)}bn`,
    fmtChange(p.importGrowth),
  ]);

  const exportRows = topExports2025.map((c) => [
    c.label,
    `¥${fmtNum(c.value, 1)}bn`,
    fmtChange(c.growth),
  ]);

  const importRows = topImports2025.map((c) => [
    c.label,
    `¥${fmtNum(c.value, 1)}bn`,
    fmtChange(c.growth),
  ]);

  const cropRows = grainCrops2025.map((c) => [
    c.label,
    `${fmtNum(c.value, 2)}m t`,
    fmtChange(c.growth),
  ]);

  return `<h1>Trade &amp; Industry</h1>
<p class="lede">Goods trade hit a record ¥45.47 trillion in 2025, up 3.8% — exports ¥26.99 trillion (+6.1%), imports ¥18.48 trillion (+0.5%), a surplus of ¥8.51 trillion. China stayed the world's largest goods trading nation.</p>

<section class="panel">
${sectionHead('Exports and imports, 2016–2025', 'Exports have outpaced imports in every year of the decade, and the gap widened sharply after 2020.')}
${groupedBarChart({
  labels: trade.years.map(String),
  series: [
    { label: 'Exports (trillion yuan)', values: trade.exports, color: '#2e7d6b' },
    { label: 'Imports (trillion yuan)', values: trade.imports, color: '#3a6ea5' },
  ],
})}
<p>Trade with Belt and Road partners reached ¥23.60 trillion in 2025 (+6.3%), 51.9% of the total. Private enterprises handled ¥26.04 trillion (+7.1%), 57.3% of the total. Services trade totalled ¥8.08 trillion (+7.4%).</p>
${sourceNote(SOURCE_TRADE)}
</section>

<section class="panel">
${sectionHead('Trading partners, 2025', 'ASEAN is the largest partner; exports to the United States fell 19.5% in the year.')}
${statTable(
  ['Partner', 'Exports', 'Change', 'Imports', 'Change'],
  partnerRows,
  'Goods trade with major partners, 2025 (billion yuan)',
)}
${sourceNote(SOURCE_TRADE)}
</section>

<section class="panel">
${sectionHead('What China sells and buys, 2025', 'Integrated circuits top both lists. Vehicle exports jumped 22.0% by value; high-tech product exports rose 13.2% to ¥5.25 trillion.')}
${statTable(['Main exports, 2025', 'Value', 'Change'], exportRows)}
${statTable(['Main imports, 2025', 'Value', 'Change'], importRows)}
${sourceNote(SOURCE_TRADE)}
</section>

<section class="panel">
${sectionHead('Industry in 2025', 'Value added of industry rose 5.8%; enterprises above designated size grew 5.9%. Equipment manufacturing grew 9.2% and high-tech manufacturing 9.4%. New-energy vehicle output reached 16.52 million (+25.1%), and 43.97 million new-energy vehicles were on the road by year end.')}
${lineChart({
  years: industryGrowth.years,
  series: [
    { label: 'Industrial output growth (%)', values: industryGrowth.values, color: '#3a6ea5' },
  ],
})}
<p class="chart-caption">Value added of industrial enterprises above designated size, annual change, %.</p>
${sourceNote(SOURCE_TRADE)}
</section>

<section class="panel">
${sectionHead('Grain, 2016–2025', 'The harvest reached 714.88 million tonnes in 2025, up 1.2% — the second straight year above 700 million tonnes.')}
${lineChart({
  years: grain.years,
  series: [{ label: 'Grain output (million tonnes)', values: grain.output, color: '#c08a2d' }],
})}
${statTable(['Crop, 2025', 'Output', 'Change'], cropRows)}
<p>Summer grain was 149.75 million tonnes (−0.1%), early rice 28.51 million tonnes (+1.2%) and autumn grain 536.62 million tonnes (+1.5%). Cotton output was 6.64 million tonnes (+7.7%); meat output 100.72 million tonnes (+4.2%).</p>
${sourceNote(SOURCE_TRADE)}
</section>

<section class="panel">
${sectionHead('Energy mix, 2020–2025', 'Coal still supplies just over half of all energy, but its share fell 1.8 points in 2025 alone, while clean energy — natural gas, hydro, nuclear, wind and solar — reached 30.4%.')}
${lineChart({
  years: energyMix.years,
  series: [
    { label: 'Coal share (%)', values: energyMix.coalShare, color: '#22303f' },
    { label: 'Clean energy share (%)', values: energyMix.cleanShare, color: '#2e7d6b' },
  ],
})}
<p>Total energy consumption in 2025 was <b>${energy2025.totalConsumption} billion tonnes of standard coal equivalent</b> (+3.5%). Primary energy output was ${energy2025.primaryOutput} billion tonnes (+3.6%), raw coal output ${energy2025.rawCoalOutput} billion tonnes (+1.4%). Electricity from clean sources reached ${fmtNum(energy2025.cleanElectricity, 1)} billion kWh (+14.4%), and carbon dioxide per ¥10,000 of GDP fell 5.0%.</p>
${sourceNote(SOURCE_TRADE)}
</section>`;
}
