// The overview page: twelve headline indicators for 2025, each a card
// with a trend sparkline that links to its section page.

import { headlineCards, OVERVIEW_SOURCE } from '../data/overview.js';
import { sparkline } from '../charts.js';
import { bigFigure, sourceNote } from '../helpers.js';

export function render() {
  const cards = headlineCards
    .map(
      (card) => `<a class="card" href="${card.link}">
${bigFigure(card.label, card.value, card.unit, card.change)}
${sparkline(card.spark, { color: '#b3402f' })}
<p class="card-source">${card.source}</p>
</a>`,
    )
    .join('');

  return `<section class="hero">
<h1>China in Numbers</h1>
<p class="hero-sub">The country's key statistics, in one place — population, the economy, prices, income, trade and energy, with the official figures behind every number.</p>
<p class="hero-meta">All figures for 2025 unless stated · Mainland China · Yuan (¥) unless stated</p>
</section>

<section class="glance" aria-label="2025 at a glance">
<div><b>GDP +5.0%</b><span>¥140.19 trillion</span></div>
<div><b>Population −3.39m</b><span>1,404.89 million</span></div>
<div><b>Consumer prices 0.0%</b><span>flat for the year</span></div>
<div><b>Goods trade +3.8%</b><span>¥45.47 trillion</span></div>
</section>

<h2 class="section-title">Headline indicators, 2025</h2>
<p class="lede">Twelve numbers that sum up the year. Select a card to see the full section behind it.</p>
<div class="cards">${cards}</div>

<section class="panel about">
<h2>About the figures</h2>
<p>Every figure on this site comes from an official release: the National Bureau of Statistics of China (NBS) and the General Administration of Customs. Each chart and table names its source and reference date underneath it.</p>
<p>2025 figures are the preliminary estimates published in January and February 2026. Growth rates are in real terms (constant prices) unless stated. Population and regional figures cover mainland China. The site is an independent presentation of public statistics and is not affiliated with any government body.</p>
${sourceNote(OVERVIEW_SOURCE)}
<p class="about-links">Explore: <a href="#/population">Population</a> · <a href="#/economy">Economy</a> · <a href="#/prices-income">Prices &amp; Income</a> · <a href="#/trade-industry">Trade &amp; Industry</a> · <a href="#/explorer">Data Explorer</a></p>
</section>`;
}
