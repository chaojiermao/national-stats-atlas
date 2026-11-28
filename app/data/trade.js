// Trade, industry output, grain and energy, 2016-2025.
// Sources: General Administration of Customs of China (trade, released
// 14 January 2026) and National Bureau of Statistics of China, Statistical
// Communiqué on the 2025 National Economic and Social Development,
// 28 February 2026 (earlier years from the matching annual releases).

export const SOURCE_TRADE =
  'General Administration of Customs of China, 14 January 2026; National Bureau of Statistics of China, Statistical Communiqué on the 2025 National Economic and Social Development, 28 February 2026';

// Total value of goods trade, trillion yuan.
export const trade = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  total: [24.33, 27.79, 30.51, 31.54, 32.16, 39.1, 42.07, 41.76, 43.85, 45.47],
  exports: [13.84, 15.33, 16.42, 17.23, 17.93, 21.73, 23.97, 23.77, 25.45, 26.99],
  imports: [10.49, 12.46, 14.09, 14.31, 14.22, 17.37, 18.1, 17.99, 18.4, 18.48],
};

// Goods trade with major partners in 2025, billion yuan.
export const partners2025 = [
  { label: 'ASEAN', exports: 4759.6, exportGrowth: 14.0, imports: 2786.1, importGrowth: -1.0 },
  { label: 'European Union', exports: 4007.1, exportGrowth: 9.0, imports: 1918.2, importGrowth: 0.1 },
  { label: 'United States', exports: 3006.7, exportGrowth: -19.5, imports: 1000.0, importGrowth: -14.1 },
  { label: 'Hong Kong, China', exports: 2400.1, exportGrowth: 16.1, imports: 226.6, importGrowth: 73.4 },
  { label: 'Japan', exports: 1126.1, exportGrowth: 4.1, imports: 1179.2, importGrowth: 6.1 },
  { label: 'Republic of Korea', exports: 1031.9, exportGrowth: -0.6, imports: 1337.9, importGrowth: 3.6 },
];

// Main export commodities in 2025, value in billion yuan.
export const topExports2025 = [
  { label: 'Automatic data processing machines', value: 1453.0, growth: -0.8 },
  { label: 'Integrated circuits', value: 1444.2, growth: 27.4 },
  { label: 'Clothes and clothing accessories', value: 1082.2, growth: -4.4 },
  { label: 'Textile yarns and articles', value: 1020.5, growth: 1.0 },
  { label: 'Motor vehicles', value: 1018.3, growth: 22.0 },
  { label: 'Mobile phones', value: 869.6, growth: -9.0 },
];

// Main import commodities in 2025, value in billion yuan.
export const topImports2025 = [
  { label: 'Integrated circuits', value: 3035.5, growth: 10.7 },
  { label: 'Crude oil', value: 2121.7, growth: -8.3 },
  { label: 'Iron ore and concentrate', value: 880.4, growth: -6.6 },
  { label: 'Soybeans', value: 360.2, growth: -3.9 },
  { label: 'Unwrought copper and alloys', value: 386.9, growth: 0.7 },
  { label: 'Coal and lignite', value: 258.6, growth: -30.2 },
];

// Total grain output, million tonnes.
export const grain = {
  years: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  output: [660.43, 661.61, 657.89, 663.84, 669.49, 682.85, 686.53, 695.41, 706.5, 714.88],
};

// Grain output by crop in 2025, million tonnes.
export const grainCrops2025 = [
  { label: 'Corn', value: 301.24, growth: 2.1 },
  { label: 'Rice', value: 209.04, growth: 0.7 },
  { label: 'Wheat', value: 140.07, growth: 0.0 },
  { label: 'Soybeans', value: 20.91, growth: 1.3 },
];

// Shares of total energy consumption, %.
// Coal is the single largest source; clean energy covers natural gas,
// hydropower, nuclear, wind and solar power.
export const energyMix = {
  years: [2020, 2021, 2022, 2023, 2024, 2025],
  coalShare: [56.8, 56.0, 56.2, 55.3, 53.2, 51.4],
  cleanShare: [24.3, 25.5, 25.9, 26.4, 28.6, 30.4],
};

// Energy in 2025: total consumption 6.17 billion tonnes of standard coal
// equivalent, +3.5% on 2024; coal use +0.1%, crude oil +3.6%,
// natural gas +2.0%, electricity +5.0%.
export const energy2025 = {
  totalConsumption: 6.17, // billion tonnes of standard coal equivalent
  coalShare: 51.4, // -1.8 percentage points on 2024
  cleanShare: 30.4, // +1.8 percentage points on 2024
  primaryOutput: 5.13, // billion tonnes of standard coal equivalent, +3.6%
  rawCoalOutput: 4.85, // billion tonnes, +1.4%
  cleanElectricity: 4248.1, // billion kWh from hydro, nuclear, wind and solar, +14.4%
};
