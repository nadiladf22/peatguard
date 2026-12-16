export function forecastWaterTable(values, horizon=4, window=30) {
  const valid = values.map((v,i)=>({x:i+1,y:v})).filter(p=>p.y!==null && Number.isFinite(p.y)).slice(-window);
  if (valid.length < 2) return [];
  const n=valid.length, meanX=valid.reduce((s,p)=>s+p.x,0)/n, meanY=valid.reduce((s,p)=>s+p.y,0)/n;
  const numerator=valid.reduce((s,p)=>s+(p.x-meanX)*(p.y-meanY),0);
  const denominator=valid.reduce((s,p)=>s+(p.x-meanX)**2,0);
  const slope=denominator ? numerator/denominator : 0, intercept=meanY-slope*meanX;
  const lastX=Math.max(...valid.map(p=>p.x));
  return Array.from({length:horizon},(_,i)=>({day:lastX+i+1,waterTable:intercept+slope*(lastX+i+1),forecast:true}));
}
