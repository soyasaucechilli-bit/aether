import { useMemo } from "react";
import { ArrowDownRight, ArrowUpRight, ExternalLink, Sparkles, TrendingUp } from "lucide-react";

type TrackedHabit = { id:string; name:string; logs?:string[] };
const isoDay=(date:Date)=>date.toISOString().slice(0,10);
const shift=(day:string,amount:number)=>{const date=new Date(`${day}T12:00:00Z`);date.setUTCDate(date.getUTCDate()+amount);return isoDay(date)};

export function WeeklyAnalytics({habits,timezone}:{habits:TrackedHabit[];timezone:string}) {
 const data=useMemo(()=>{
  const today=new Intl.DateTimeFormat("en-CA",{timeZone:timezone,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  const current=Array.from({length:7},(_,index)=>shift(today,index-6));
  const previous=current.map(day=>shift(day,-7));
  const daily=(days:string[])=>days.map(day=>{const count=habits.filter(h=>h.logs?.includes(day)).length;return {day,count,rate:habits.length?Math.round(count/habits.length*100):0}});
  const currentWeek=daily(current), previousWeek=daily(previous);
  const completion=habits.length?Math.round(currentWeek.reduce((sum,item)=>sum+item.count,0)/(habits.length*7)*100):0;
  const prior=habits.length?Math.round(previousWeek.reduce((sum,item)=>sum+item.count,0)/(habits.length*7)*100):0;
  const trend=completion-prior;
  const consistent=habits.map(h=>({name:h.name,count:currentWeek.filter(d=>h.logs?.includes(d.day)).length})).sort((a,b)=>b.count-a.count)[0];
  return {currentWeek,previousWeek,completion,prior,trend,consistent};
 },[habits,timezone]);
 const dateLabel=(day:string)=>new Intl.DateTimeFormat("en-IN",{weekday:"short",timeZone:"UTC"}).format(new Date(`${day}T12:00:00Z`));
 return <section className="panel weekly-panel"><div className="weekly-heading"><div><div className="eyebrow">YOUR LAST SEVEN DAYS</div><h3>Progress, with perspective</h3><p>Based on your actual ritual check-ins</p></div><a className="analytics-period" href="https://canva.link/qxikd9nzjvb83jq" target="_blank" rel="noreferrer">Open Canva report <ExternalLink size={13}/></a></div><div className="analytics-kpis"><article className="analytics-kpi"><span>RITUAL COMPLETION</span><strong>{data.completion}<small>%</small></strong><div className={`analytics-trend ${data.trend>=0?"up":"down"}`}>{data.trend>=0?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>} {Math.abs(data.trend)} pts vs prior week</div></article><article className="analytics-kpi"><span>PREVIOUS 7 DAYS</span><strong>{data.prior}<small>%</small></strong><div className="analytics-kpi-note">Same check-in measure</div></article><article className="analytics-kpi insight-kpi"><span><Sparkles size={12}/> YOUR CONSISTENCY CUE</span><strong>{data.consistent?.count?data.consistent.name:"Start with one check-in"}</strong><div className="analytics-kpi-note">{data.consistent?.count?`${data.consistent.count} of 7 days · keep it kind and doable`:"Your week will start taking shape here."}</div></article></div><div className="weekly-content analytics-chart-content"><div className="week-chart"><div className="chart-label"><span>Daily ritual completion</span><span className="chart-legend"><i/> This week <i className="legend-muted"/> Last week</span></div><div className="analytics-bars">{data.currentWeek.map((item,index)=><div className="analytics-day" key={item.day}><div className="analytics-bar-pair" title={`${dateLabel(item.day)}: ${item.count} of ${habits.length} rituals`}><span className="analytics-bar-last" style={{height:`${data.previousWeek[index].rate}%`}}/><span className="analytics-bar-this" style={{height:`${item.rate}%`}}/></div><small>{dateLabel(item.day)}</small></div>)}</div></div><div className="habit-consistency"><div className="chart-label"><span>Consistency by ritual</span><span className="consistency-subtitle">days checked</span></div>{habits.length?habits.slice(0,5).map(h=>{const count=data.currentWeek.filter(d=>h.logs?.includes(d.day)).length;return <div className="consistency-row" key={h.id}><span title={h.name}>{h.name}</span><div className="consistency-track"><i style={{width:`${count/7*100}%`}}/></div><b>{count}/7</b></div>}):<p className="consistency-empty">Add a ritual to start tracking.</p>}</div></div><div className="analytics-footnote"><span className="footer-dot"/>Trends compare the last 7 days with the 7 days before them. Small samples are a starting point, not a verdict.</div></section>;
}
