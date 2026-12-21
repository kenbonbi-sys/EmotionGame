const pad=n=>String(n).padStart(2,'0');
function day(d=new Date()){return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
function dateOf(k){return new Date(k+'T12:00:00')}
function plus(k,n){let d=dateOf(k);d.setDate(d.getDate()+n);return day(d)}
const GOAL_WEEKS=8;
function weekKey(k){return plus(k,-((dateOf(k).getDay()+6)%7))}
const daysLeft=k=>7-(dateOf(k).getDay()+6)%7;
function fresh(){return {dates:{},saved:[]}}
function blank(){return {mood:null,pick:null,logs:{},seen:[]}}
function historyOf(s){return Object.keys(s.dates).filter(k=>Object.keys(s.dates[k].logs).length).sort().reverse()}
function weeksOf(s){return [...new Set(historyOf(s).map(weekKey))]}
function streak(s,today){
 const weeks=new Set(weeksOf(s));let w=weekKey(today),n=0;
 if(!weeks.has(w))w=plus(w,-7);
 while(weeks.has(w)){n++;w=plus(w,-7)}return n
}
function streakWeeks(s,today){
 const now=weekKey(today),n=streak(s,today),end=new Set(weeksOf(s)).has(now)?now:plus(now,-7);
 const first=plus(end,-7*(Math.min(n,GOAL_WEEKS)-1));
 return Array.from({length:GOAL_WEEKS},(_,i)=>plus(first,7*i))
}
function collected(s){return new Set(historyOf(s).flatMap(k=>Object.keys(s.dates[k].logs).map(Number)))}
function choose(s,today,random=Math.random){
 const t=s.dates[today]||blank(),seen=new Set(t.seen),done=collected(s),last=cardById(t.pick??s.dates[plus(today,-1)]?.pick);
 let pool=cards.filter(c=>!seen.has(c.id)&&!t.logs[c.id]);
 if(!pool.length){t.seen=[t.pick];pool=cards.filter(c=>c.id!==t.pick&&!t.logs[c.id]);}
 if(!pool.length)pool=cards.filter(c=>c.id!==t.pick);
 const score=c=>(!done.has(c.id)?8:0)+(t.mood!==null&&c.fit.includes(String(t.mood))?4:0)+(last?.group!==c.group?2:0)+(last?.id!==c.id?1:0)+random();
 return pool.map(c=>[c.id,score(c)]).sort((a,b)=>b[1]-a[1])[0][0]
}
function longestRun(s){
 let best=0,len=0,prev=null;
 for(const w of weeksOf(s).sort()){
  len=prev&&plus(prev,7)===w?len+1:1;
  best=Math.max(len,best);prev=w;
 }
 return best;
}
