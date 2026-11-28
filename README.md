[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/chaojiermao/national-stats-atlas/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/chaojiermao/national-stats-atlas/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# China in Numbers

An original national statistics site for China — built for make.fun's
["Make the best national statistics site" competition](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

[![make.fun competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

The site presents China's key official statistics for 2016–2025 in plain
English: twelve headline indicators on the overview, five section pages
with charts and tables, and a Data Explorer that redraws any of sixteen
indicators over a chosen year range. It is static files only — no build
step, no network requests, no external libraries. Charts are inline SVG
drawn by the site's own code. Serve `app/` with any static server
(`node serve.ts` serves it at http://localhost:8080) and open `index.html`.

## Sections

- **Overview** (`#/`): twelve headline indicators for 2025 — population,
  GDP and growth, GDP per capita, CPI, surveyed urban unemployment, retail
  sales, industrial output growth, fixed-asset investment, goods trade,
  disposable income per capita, grain output and the energy mix — each as a
  card with a trend sparkline linking to its section.
- **Population** (`#/population`): age structure, births and deaths,
  total population and urbanisation trends, composition at year end, and
  employment and unemployment.
- **Economy** (`#/economy`): GDP 2016–2025, real growth, quarterly growth
  in 2025, GDP by sector and by region, industry and consumption, and
  fixed-asset investment.
- **Prices & Income** (`#/prices-income`): CPI and PPI trends, what moved
  in 2025 by category, household income 2016–2025, and income by quintile.
- **Trade & Industry** (`#/trade-industry`): exports and imports,
  trading partners, main export and import commodities, industrial output,
  grain, and the energy mix.
- **Data Explorer** (`#/explorer`): pick one of sixteen indicators, a
  year range and a chart type (line or bars); the chart and the data table
  redraw from the site's own data files.

## Data sources

Every figure on the site names its source and reference date underneath
it. The figures are the published official releases:

- National Bureau of Statistics of China, *Statistical Communiqué on
  the 2025 National Economic and Social Development*, 28 February 2026
  (population, GDP, prices, income, industry, investment, grain, energy)
- National Bureau of Statistics of China, annual data release,
  19 January 2026 (GDP, CPI, retail sales, income, unemployment)
- General Administration of Customs of China, 14 January 2026
  (goods trade)

2025 figures are preliminary estimates for mainland China. Growth rates
are in real terms (constant prices) unless stated. The site is an
independent presentation of public statistics and is not affiliated with
any government body.

## Layout

```
app/
  index.html            page shell: header, navigation, footer
  style.css             all styling, including the phone layout
  main.js               hash router (overview loads first; sections load on demand)
  charts.js             inline-SVG chart builders (line, bars, grouped bars, donut, sparklines)
  format.js             number formatting
  helpers.js            shared HTML builders (source notes, tables, sections)
  data/                 one file per topic: population, economy, prices, trade, overview
  views/                one file per page: overview, population, economy, prices, trade, explorer
screenshots/           4 renders of the site in headless Chrome (see shots.json)
main.ts                 hands the site in: copies app/ and screenshots/ and writes dossier.json
serve.ts                local static server for app/
vendor/makefun-frontend.ts   the kit's dossier library, unchanged
```

## License

MIT — see `LICENSE`.
