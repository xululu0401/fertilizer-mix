const EPS=1e-9;
function calculate({waterL,rateMlPerL,pouredMl,pots}){
  const v=Number(waterL), r=Number(rateMlPerL), p=Number(pouredMl), n=Number(pots);
  if(!Number.isFinite(v)||!Number.isFinite(r)||!Number.isFinite(p)||!Number.isFinite(n)||v<=0||r<=0||p<0||n<1||!Number.isInteger(n)) throw new Error('请输入有效的正数；分壶数必须是正整数');
  const target=v*r, actualRate=p/v, delta=p-target;
  const action=delta>EPS?'加水稀释':delta<-EPS?'补原液':'刚好';
  const correction=delta>EPS?p/r-v:delta<-EPS?target-p:0;
  const finalWater=delta>EPS?p/r:v;
  const perWater=finalWater/n, perConcentrate=p/n;
  return {waterL:v,rateMlPerL:r,pouredMl:p,pots:n,targetMl:target,actualRateMlPerL:actualRate,deltaMl:delta,action,correction,finalWaterL:finalWater,perWaterL:perWater,perConcentrateMl:perConcentrate,concentrationPct:actualRate/r*100};
}
function fmt(x,d=1){return Number(x).toFixed(d).replace(/\.0+$/,'').replace(/(\.\d*?)0+$/,'$1')}
if(typeof module!=='undefined') module.exports={calculate,fmt};
