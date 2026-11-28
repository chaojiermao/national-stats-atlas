// The economy: GDP, industry and investment, 2016-2025.
// Source: National Bureau of Statistics of China, Statistical Communiqué on
// the 2025 National Economic and Social Development, 28 February 2026, and
// the NBS annual data release of 19 January 2026 (earlier years from the
// matching annual communiqués; 2024 GDP as revised).

export const SOURCE_ECONOMY =
  'National Bureau of Statistics of China, Statistical Communiqué on the 2025 National Economic and Social Development, 28 February 2026';

// GDP in trillion yuan (current prices) and real growth, %.
export const gdp = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  total: [74.64, 83.2, 91.93, 98.65, 101.36, 114.92, 120.47, 126.06, 134.91, 140.19],
  growth: [6.7, 6.9, 6.7, 6.0, 2.2, 8.6, 3.0, 5.2, 5.0, 5.0],
};

// Real GDP growth by quarter in 2025, % year on year.
export const quarterlyGrowth2025 = [
  { label: 'Q1', value: 5.4 },
  { label: 'Q2', value: 5.2 },
  { label: 'Q3', value: 4.8 },
  { label: 'Q4', value: 4.5 },
];

// Value added by sector in 2025, billion yuan, with real growth and share.
export const sectors2025 = [
  { label: 'Primary industry', value: 9334.7, share: 6.7, growth: 3.9 },
  { label: 'Secondary industry', value: 49965.3, share: 35.6, growth: 4.5 },
  { label: 'Tertiary industry (services)', value: 80887.9, share: 57.7, growth: 5.4 },
];

// GDP by region in 2025, billion yuan, with real growth.
export const regions2025 = [
  { label: 'Eastern region', value: 73087.6, growth: 5.0 },
  { label: 'Central region', value: 29910.8, growth: 5.2 },
  { label: 'Western region', value: 29875.0, growth: 5.1 },
  { label: 'Northeastern region', value: 6503.5, growth: 4.1 },
];

// Growth of value added of industrial enterprises above designated size, %.
export const industryGrowth = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [6.0, 6.6, 6.2, 5.7, 2.8, 9.6, 3.6, 4.6, 5.8, 5.9],
};

// Fixed-asset investment (excluding rural households): growth, %.
// 2025 growth is on a comparable basis after a methodology reform.
export const investmentGrowth = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [8.1, 7.2, 5.9, 5.4, 2.9, 4.9, 5.1, 3.0, 3.2, -3.8],
};

// Fixed-asset investment in 2025, billion yuan.
export const investment2025 = {
  total: 49110.9, // whole country, -3.9% on 2024
  excludingRural: 48518.6, // -3.8% on 2024
  primary: 957.0,
  secondary: 17736.8,
  tertiary: 29824.8,
  realEstate: 8278.8, // investment in real estate development, -17.2%
};

// Total retail sales of consumer goods, trillion yuan.
export const retailSales = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [33.23, 36.63, 38.1, 41.16, 39.2, 44.08, 43.97, 47.15, 48.79, 50.12],
};
