// Prices and household income, 2016-2025.
// Source: National Bureau of Statistics of China, Statistical Communiqué on
// the 2025 National Economic and Social Development, 28 February 2026, and
// the NBS annual data release of 19 January 2026 (earlier years from the
// matching annual communiqués).

export const SOURCE_PRICES =
  'National Bureau of Statistics of China, Statistical Communiqué on the 2025 National Economic and Social Development, 28 February 2026';

// Consumer price index, annual change, %.
export const cpi = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2, 0.0],
};

// Producer price index for industrial products, annual change, %.
export const ppi = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [-1.4, 6.3, 3.5, -0.3, -1.8, 8.1, 4.1, -3.0, -2.2, -2.6],
};

// CPI by category in 2025, annual change, %.
export const cpiCategories2025 = [
  { label: 'Food, tobacco and alcohol', value: -0.7 },
  { label: 'Clothing', value: 1.5 },
  { label: 'Housing', value: 0.1 },
  { label: 'Articles and services for daily use', value: 0.9 },
  { label: 'Transport and communication', value: -2.6 },
  { label: 'Education, culture and recreation', value: 0.8 },
  { label: 'Medical services and health care', value: 0.8 },
  { label: 'Other articles and services', value: 9.3 },
];

// Per capita disposable income, yuan per year.
export const income = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  national: [23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314, 43377],
  urban: [33616, 36396, 39251, 42359, 43834, 47412, 49283, 51821, 54188, 56502],
  rural: [12363, 13432, 14617, 16021, 17131, 18931, 20133, 21691, 23119, 24456],
};

// Income in 2025, yuan per person per year.
export const income2025 = {
  national: 43377, // +5.0% nominal and real on 2024
  median: 36231, // median per capita disposable income, +4.4%
  urban: 56502, // +4.3% nominal, +4.2% real
  rural: 24456, // +5.8% nominal, +6.0% real
  urbanRuralRatio: 2.31, // urban income as a multiple of rural, down 0.03
};

// Per capita disposable income by income quintile in 2025, yuan per year.
// Households ranked by per capita income and split into five equal groups.
export const quintiles2025 = [
  { label: 'Low-income (bottom 20%)', value: 10150 },
  { label: 'Lower-middle-income', value: 22702 },
  { label: 'Middle-income', value: 35536 },
  { label: 'Upper-middle-income', value: 55586 },
  { label: 'High-income (top 20%)', value: 103778 },
];
