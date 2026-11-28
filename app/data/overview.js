// Headline indicators for the overview page: the twelve numbers that sum up
// China in 2025. Each card takes its value and trend from the topic data
// files, so the overview can never disagree with the section pages.
// Sources are the NBS Statistical Communiqué on the 2025 National Economic
// and Social Development (28 February 2026) and the General Administration
// of Customs release of 14 January 2026.

import { population, unemployment } from './population.js';
import { gdp, industryGrowth, investmentGrowth, retailSales } from './economy.js';
import { cpi, income } from './prices.js';
import { trade, grain, energyMix } from './trade.js';

function last(values) {
  return values[values.length - 1];
}

function perCapitaGdp() {
  return gdp.total.map((total, i) => Math.round((total * 1000) / population.total[i]));
}

// Each card: label, big value, unit, change line, sparkline series, the
// section page it links to, and a short source note.
export const headlineCards = [
  {
    label: 'Population',
    value: '1,404.89m',
    unit: 'people at year end',
    change: '−3.39m on 2024 · fourth yearly fall',
    spark: population.total,
    sparkUnit: 'm',
    link: '#/population',
    source: 'NBS, 28 Feb 2026',
  },
  {
    label: 'GDP',
    value: '¥140.19trn',
    unit: 'gross domestic product',
    change: '+5.0% in real terms',
    spark: gdp.total,
    sparkUnit: '¥trn',
    link: '#/economy',
    source: 'NBS, 19 Jan 2026',
  },
  {
    label: 'GDP per capita',
    value: '¥99,665',
    unit: 'per person',
    change: '+5.1% on 2024 · about $13,950',
    spark: perCapitaGdp(),
    sparkUnit: '¥',
    link: '#/economy',
    source: 'NBS, 28 Feb 2026',
  },
  {
    label: 'Consumer prices (CPI)',
    value: '0.0%',
    unit: 'annual change',
    change: 'Flat for the year · core CPI +0.7%',
    spark: cpi.values,
    sparkUnit: '%',
    link: '#/prices-income',
    source: 'NBS, 19 Jan 2026',
  },
  {
    label: 'Surveyed urban unemployment',
    value: '5.2%',
    unit: 'annual average',
    change: '12.67m new urban jobs in 2025',
    spark: unemployment.values,
    sparkUnit: '%',
    link: '#/population',
    source: 'NBS, 28 Feb 2026',
  },
  {
    label: 'Retail sales',
    value: '¥50.12trn',
    unit: 'consumer goods',
    change: '+3.7% on 2024 · first year over ¥50trn',
    spark: retailSales.values,
    sparkUnit: '¥trn',
    link: '#/economy',
    source: 'NBS, 19 Jan 2026',
  },
  {
    label: 'Industrial output growth',
    value: '+5.9%',
    unit: 'enterprises above designated size',
    change: 'High-tech manufacturing +9.4%',
    spark: industryGrowth.values,
    sparkUnit: '%',
    link: '#/trade-industry',
    source: 'NBS, 28 Feb 2026',
  },
  {
    label: 'Fixed-asset investment',
    value: '¥49.11trn',
    unit: 'whole country',
    change: '−3.9% on 2024 · real estate −17.2%',
    spark: investmentGrowth.values,
    sparkUnit: '%',
    link: '#/economy',
    source: 'NBS, 28 Feb 2026',
  },
  {
    label: 'Goods trade',
    value: '¥45.47trn',
    unit: 'imports plus exports',
    change: '+3.8% · surplus ¥8.51trn',
    spark: trade.total,
    sparkUnit: '¥trn',
    link: '#/trade-industry',
    source: 'Customs, 14 Jan 2026',
  },
  {
    label: 'Disposable income per capita',
    value: '¥43,377',
    unit: 'per person per year',
    change: '+5.0% in nominal and real terms',
    spark: income.national,
    sparkUnit: '¥',
    link: '#/prices-income',
    source: 'NBS, 19 Jan 2026',
  },
  {
    label: 'Grain output',
    value: '714.88m t',
    unit: 'total grain harvest',
    change: '+1.2% on 2024 · second year over 700m t',
    spark: grain.output,
    sparkUnit: 'm t',
    link: '#/trade-industry',
    source: 'NBS, 28 Feb 2026',
  },
  {
    label: 'Coal share of energy use',
    value: '51.4%',
    unit: 'of total energy consumption',
    change: '−1.8 points · clean energy 30.4%',
    spark: energyMix.coalShare,
    sparkUnit: '%',
    link: '#/trade-industry',
    source: 'NBS, 28 Feb 2026',
  },
];

export const OVERVIEW_SOURCE =
  'National Bureau of Statistics of China, Statistical Communiqué on the 2025 National Economic and Social Development, 28 February 2026; General Administration of Customs of China, 14 January 2026. Figures are preliminary estimates for mainland China.';
