// Population of China, 2016-2025.
// Source: National Bureau of Statistics of China, Statistical Communique on
// the 2025 National Economic and Social Development, 28 February 2026
// (year-end population, births, deaths, rates and composition; earlier years
// from the matching annual communiques). Mainland China only.

export const SOURCE_POPULATION =
  'National Bureau of Statistics of China, Statistical Communiqué on the 2025 National Economic and Social Development, 28 February 2026';

export const population = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  // Year-end total population, millions.
  total: [1382.71, 1390.08, 1395.38, 1400.05, 1411.78, 1412.6, 1411.75, 1409.67, 1408.28, 1404.89],
  // Births and deaths during the year, millions.
  births: [17.86, 17.23, 15.23, 14.65, 12.0, 10.62, 9.56, 9.02, 9.54, 7.92],
  deaths: [9.77, 9.86, 9.93, 9.98, 9.98, 10.14, 10.41, 11.1, 10.93, 11.31],
  // Permanent residents in urban areas, percent of total population.
  urbanisation: [57.35, 58.52, 59.58, 60.6, 63.89, 64.72, 65.22, 66.16, 67.0, 67.89],
};

// Age structure at the end of 2025, millions and percent of total.
export const ageStructure2025 = [
  { label: 'Aged 0–15', value: 230.15, share: 16.4 },
  { label: 'Aged 16–59', value: 851.36, share: 60.6 },
  { label: 'Aged 60 and over', value: 323.38, share: 23.0 },
];

export const age65Plus2025 = { value: 223.65, share: 15.9 };

// Composition at the end of 2025, millions.
export const composition2025 = {
  urban: 953.8,
  rural: 451.09,
  male: 716.85,
  female: 688.04,
};

// Employment and unemployment in 2025.
export const employment2025 = {
  employed: 725.04, // million people, year end
  urbanEmployed: 475.35, // million people
  newUrbanJobs: 12.67, // million people
  unemploymentAvg: 5.2, // surveyed urban unemployment rate, annual average, %
  unemploymentYearEnd: 5.1, // surveyed urban unemployment rate, December, %
  migrantWorkers: 301.15, // million people, +0.5% on 2024
};

// Average surveyed urban unemployment rate, % (series starts 2018).
export const unemployment = {
  years: [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [4.9, 5.2, 5.6, 5.1, 5.6, 5.2, 5.1, 5.2],
};
