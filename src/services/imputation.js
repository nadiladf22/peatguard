export const VARIABLES = [
  { key: 'temperature', label: 'Temperature', unit: '°C' },
  { key: 'waterTable', label: 'Water Table', unit: 'm' },
  { key: 'soilMoisture', label: 'Soil Moisture', unit: '%' },
  { key: 'rainfall', label: 'Rainfall', unit: 'mm' }
];
export function linearInterpolate(values) {
  const out = [...values];
  for (let i = 0; i < out.length; i++) {
    if (out[i] !== null && Number.isFinite(out[i])) continue;
    let left = i - 1, right = i + 1;
    while (left >= 0 && (out[left] === null || !Number.isFinite(out[left]))) left--;
    while (right < out.length && (out[right] === null || !Number.isFinite(out[right]))) right++;
    if (left >= 0 && right < out.length) {
      const ratio = (i - left) / (right - left);
      out[i] = out[left] + (out[right] - out[left]) * ratio;
    } else if (left >= 0) out[i] = out[left];
    else if (right < out.length) out[i] = out[right];
  }
  return out;
}
export function movingAverage(values, window = 5) {
  const out = [...values];
  for (let i = 0; i < out.length; i++) {
    if (out[i] !== null && Number.isFinite(out[i])) continue;
    const neighbors = [];
    for (let j = Math.max(0, i - window); j <= Math.min(values.length - 1, i + window); j++) {
      if (j !== i && values[j] !== null && Number.isFinite(values[j])) neighbors.push(values[j]);
    }
    out[i] = neighbors.length ? neighbors.reduce((a,b)=>a+b,0)/neighbors.length : null;
  }
  return out;
}
export function applyImputation(rows, method) {
  return rows.map(row => ({...row}));
}
