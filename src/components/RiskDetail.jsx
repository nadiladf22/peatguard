import {fmt} from '../utils/formatters';
export default function RiskDetail({row}) {
 if(!row) return <div className="empty">Pilih salah satu kotak hari pada kalender untuk melihat detail.</div>;
 return <div className="detail-card"><div className="detail-head"><div><small>HARI PENGAMATAN</small><h3>Hari {row.day} {row.forecast?'· Proyeksi':''}</h3></div><span className="risk-pill large" style={{'--risk':row.risk.color}}>{row.risk.label}</span></div><div className="detail-metrics">{[['Suhu',row.temperature_imputed,'°C'],['Muka air',row.waterTable_imputed,'m'],['Kelembapan',row.soilMoisture_imputed,'%'],['Curah hujan',row.rainfall_imputed,'mm']].map(([l,v,u])=><div key={l}><small>{l}</small><b>{fmt(v)} {u}</b></div>)}</div><p><b>Rekomendasi:</b> {row.risk.action}</p></div>;
}
