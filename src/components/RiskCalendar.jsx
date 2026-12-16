import { RISK_LEVELS } from '../services/riskClassification';
export default function RiskCalendar({data,selectedDay,onSelect,forecast=[]}) {
  const all=[...data,...forecast.map(f=>({...f,risk:{label:'Proyeksi',key:'forecast',color:'#718096'},forecast:true}))];
  return <div className="calendar-grid">{all.map((d,i)=><button key={d.day} title={`Hari ${d.day}: ${d.risk.label}`} onClick={()=>onSelect(d.day)} className={`day-cell ${selectedDay===d.day?'selected':''} ${d.forecast?'forecast':''}`} style={{'--risk':d.risk.color}}><span>{d.day}</span></button>)}</div>;
}
