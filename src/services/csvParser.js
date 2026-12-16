import Papa from 'papaparse';
export async function loadDataset() {
  const response = await fetch('/data/sabangau_sample.csv');
  if (!response.ok) throw new Error('Dataset CSV tidak dapat dimuat.');
  const csv = await response.text();
  const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });
  if (parsed.errors.length) console.warn('Peringatan parser CSV:', parsed.errors);
  const numeric = (value) => {
    if (value === undefined || value === null || String(value).trim() === '') return null;
    const n = Number(String(value).trim().replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  };
  return parsed.data.map((row, index) => ({
    day: numeric(row['day-']) ?? index + 1,
    temperature: numeric(row.Temperature),
    waterTable: numeric(row['Water Table']),
    soilMoisture: numeric(row['Soil Moisture']),
    rainfall: numeric(row.Rainfall)
  }));
}
