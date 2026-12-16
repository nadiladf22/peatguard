import { useEffect, useMemo, useState } from 'react';
import { loadDataset } from '../services/csvParser';
import { linearInterpolate, movingAverage, VARIABLES } from '../services/imputation';
import { evaluateMethods } from '../services/evaluation';
import { forecastWaterTable } from '../services/forecasting';
import { classifyRisk } from '../services/riskClassification';
export function usePeatData(method) {
  const [raw,setRaw]=useState([]), [error,setError]=useState(''), [loading,setLoading]=useState(true);
  useEffect(()=>{loadDataset().then(setRaw).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[]);
  const data=useMemo(()=>{
    if(!raw.length) return [];
    const output=raw.map(r=>({...r}));
    VARIABLES.forEach(({key})=>{
      const vals=raw.map(r=>r[key]);
      const filled=method==='linear'?linearInterpolate(vals):movingAverage(vals);
      output.forEach((r,i)=>{r[key+'_imputed']=raw[i][key]===null?filled[i]:raw[i][key];});
    });
    return output.map(r=>({...r,risk:classifyRisk({temperature:r.temperature_imputed,waterTable:r.waterTable_imputed,soilMoisture:r.soilMoisture_imputed,rainfall:r.rainfall_imputed})}));
  },[raw,method]);
  const evaluation=useMemo(()=>raw.length?evaluateMethods(raw):{},[raw]);
  const forecast=useMemo(()=>data.length?forecastWaterTable(data.map(r=>r.waterTable_imputed)):[],[data]);
  return {raw,data,evaluation,forecast,loading,error};
}
