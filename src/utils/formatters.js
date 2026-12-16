export const fmt = (value, digits=2) => value===null || value===undefined || !Number.isFinite(value) ? '—' : Number(value).toFixed(digits);
export const fmtMetric = (value) => value===null ? '—' : Number(value).toFixed(3);
