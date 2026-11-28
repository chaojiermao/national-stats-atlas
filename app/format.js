// Number formatting for the site: one place for every figure's shape,
// so a value reads the same on the overview, in a chart and in a table.

// 1,404.89 -> "1,404.89"; 14019 -> "14,019".
export function fmtNum(value, decimals = 0) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// A percent change with its sign: +5.0%, -3.9%, 0.0%.
export function fmtChange(value, decimals = 1) {
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${Math.abs(value).toFixed(decimals)}%`;
}

// A plain percent: 5.2%.
export function fmtPct(value, decimals = 1) {
  return `${value.toFixed(decimals)}%`;
}

// A yuan amount: ¥140.19trn, ¥99,665, ¥43,377.
export function fmtYuan(value, unit = '') {
  return `¥${fmtNum(value, unit === '' ? 0 : 2)}${unit}`;
}

// Format an axis tick: shorten thousands (140,000 -> 140k).
export function fmtTick(value) {
  const abs = Math.abs(value);
  if (abs >= 100000) return `${fmtNum(value / 1000, 0)}k`;
  if (abs >= 1000) return fmtNum(value, 0);
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1);
}
