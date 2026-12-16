export const RISK_LEVELS = [
  {key:'low',label:'Rendah',color:'#27966f',action:'Pertahankan pembasahan lahan dan lanjutkan pemantauan rutin.'},
  {key:'medium',label:'Sedang',color:'#e5b93d',action:'Tingkatkan frekuensi pemantauan muka air dan periksa sekat kanal.'},
  {key:'high',label:'Tinggi',color:'#ed873b',action:'Lakukan patroli lebih sering, periksa titik kering, dan siapkan peralatan pemadaman.'},
  {key:'extreme',label:'Ekstrem',color:'#d94b4b',action:'Aktifkan prosedur kesiapsiagaan, prioritaskan patroli, dan koordinasikan respons lapangan.'}
];
export function classifyRisk(row) {
  if ([row.waterTable,row.soilMoisture,row.rainfall,row.temperature].some(v=>v===null || !Number.isFinite(v))) return RISK_LEVELS[0];
  let score=0;
  // Aturan operasional prototipe; ambang -0,4 m menjadi pemicu utama.
  if (row.waterTable <= -0.4) score += 2;
  if (row.waterTable <= -0.6) score += 1;
  if (row.soilMoisture < 40) score += 1;
  if (row.soilMoisture < 30) score += 1;
  if (row.rainfall < 1) score += 1;
  if (row.temperature >= 32) score += 1;
  if (score >= 5) return RISK_LEVELS[3];
  if (score >= 4) return RISK_LEVELS[2];
  if (score >= 2) return RISK_LEVELS[1];
  return RISK_LEVELS[0];
}
