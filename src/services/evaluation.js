
import {
  linearInterpolate,
  movingAverage,
  VARIABLES
} from './imputation.js';

function rmse(actual, predicted) {
  if (!actual.length) return null;

  return Math.sqrt(
    actual.reduce(
      (sum, value, i) => sum + (value - predicted[i]) ** 2,
      0
    ) / actual.length
  );
}

function mae(actual, predicted) {
  if (!actual.length) return null;

  return actual.reduce(
    (sum, value, i) => sum + Math.abs(value - predicted[i]),
    0
  ) / actual.length;
}

function mape(actual, predicted) {
  const valid = actual
    .map((value, i) => ({ value, predicted: predicted[i] }))
    .filter(item => Math.abs(item.value) > 1e-9);

  if (!valid.length) return null;

  return valid.reduce(
    (sum, item) =>
      sum + Math.abs(
        (item.value - item.predicted) / item.value
      ),
    0
  ) / valid.length * 100;
}

export function evaluateMethods(rows) {
  const results = {};

  VARIABLES.forEach(({ key, label }) => {
    const known = rows
      .map((row, i) => ({ i, value: row[key] }))
      .filter(item => item.value !== null);

    const hidden = new Set();

    let seed = 20261216;

    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const shuffled = [...known];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    shuffled
      .slice(0, Math.max(1, Math.round(known.length * 0.1)))
      .forEach(item => hidden.add(item.i));

    const masked = rows.map((row, i) =>
      hidden.has(i) ? null : row[key]
    );

    const indices = [...hidden].sort((a, b) => a - b);
    const actual = indices.map(i => rows[i][key]);

    const linear = linearInterpolate(masked);
    const moving = movingAverage(masked);

    const predictedLinear = indices.map(i => linear[i]);
    const predictedMoving = indices.map(i => moving[i]);

    const isRainfall =
      key.toLowerCase().includes('rain') ||
      label.toLowerCase().includes('rain') ||
      label.toLowerCase().includes('hujan');

    const calculateMetrics = predicted => ({
      rmse: rmse(actual, predicted),
      metricLabel: isRainfall ? 'MAE (mm)' : 'MAPE (%)',
      metricValue: isRainfall
        ? mae(actual, predicted)
        : mape(actual, predicted)
    });

    results[key] = {
      label,
      count: hidden.size,
      linear: calculateMetrics(predictedLinear),
      moving: calculateMetrics(predictedMoving)
    };
  });

  return results;
}
