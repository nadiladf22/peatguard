import {ResponsiveContainer,LineChart,Line,CartesianGrid,XAxis,YAxis,Tooltip,Legend} from 'recharts';
export default function SensorChart({data,variable,label,color='#27966f'}) {
 const chart=data.map(r=>({day:r.day,original:r[variable],imputed:r[variable+'_imputed']}));
 return <div className="chart-wrap"><ResponsiveContainer width="100%" height={280}><LineChart data={chart}><CartesianGrid strokeDasharray="3 3" stroke="#e8eeeb"/><XAxis dataKey="day" tick={{fontSize:11}}/><YAxis tick={{fontSize:11}}/><Tooltip/><Legend/><Line connectNulls type="monotone" dataKey="original" name="Data asli" stroke="#9aa9a2" dot={false} strokeWidth={1.5}/><Line connectNulls type="monotone" dataKey="imputed" name="Hasil imputasi" stroke={color} dot={false} strokeWidth={2.5}/></LineChart></ResponsiveContainer></div>;
}
