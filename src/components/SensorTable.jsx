import {fmt} from '../utils/formatters';
export default function SensorTable({data}) {
 return <div className="table-scroll"><table><thead><tr><th>Hari</th><th>Suhu (°C)</th><th>Muka air (m)</th><th>Kelembapan (%)</th><th>Hujan (mm)</th><th>Risiko</th></tr></thead><tbody>{data.map(r=><tr key={r.day}><td>{r.day}</td>{['temperature','waterTable','soilMoisture','rainfall'].map(k=><td key={k} className={r[k]===null?'missing':''}>{r[k]===null?<span>Hilang · {fmt(r[k+'_imputed'])}</span>:fmt(r[k])}</td>)}<td><span className="risk-pill" style={{'--risk':r.risk.color}}>{r.risk.label}</span></td></tr>)}</tbody></table></div>;
}
