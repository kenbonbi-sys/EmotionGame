Object.assign(icons,{
 game:'<path d="M8 5q4 2 8 0c4-1 6 3 6.8 12 0 4-3 4-5 2l-3-3H9l-3 3q-5 4-5-2C2 9 4 4 8 5Z"/><path d="M6 11h4m-2-2v4m8-1h.1m2.5-2.5h.1"/>',
 desk:'<path d="M2 14h20M4 14v7m16-7v7M7 14v-4H3l-1-6q7-2 9 4L8 10m6 4-1-6h8l-1 6m-3-7V3m0 3 3-3"/>',
 cab:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M4 15h16M12 2v5L9 10l1 2m2-5 3 3-1 2m-4 6h4"/>'
});
function cloud(n,x,y,w,v=1){
 return `<svg style="--x:${x}%;--y:${y}%;--w:${w}%;--delay:-${n*2.6}s" class="fluff fl${n}" viewBox="0 0 300 118" aria-hidden="true"><g fill="#fffce8" stroke="#fdf8ee" stroke-width="5" stroke-linejoin="round"><path d="M12 103Q5 84 37 84 31 42 85 52 102-7 161 7 209 16 208 57 254 39 263 84 295 81 293 103Z"/></g><path fill="#f9dfda" opacity=".56" d="M14 100Q22 87 62 92 66 78 105 78 129 41 163 77 195 71 198 91 222 81 244 95L284 100Z"/></svg>`
}
function skyline(){
 const bld=(x,y,w,i)=>{
 let n=Math.floor(w/17),tone=['#b8c4fa','#a6dfec','#ffd5ce','#b5e7df','#cec6ff'][i%5];
 return `<g transform="translate(${x} ${y})" stroke="#726fac" stroke-width="2.25" stroke-linejoin="round" fill="${tone}">
 ${i%3===1?'<path d="M18 0v-18h21V0m-10-18v-22" />':i%3===2?'<path d="M16 0v-8h32v8" />':''}
 <rect width="${w}" height="260" rx="4"/><path d="M${w-16} 0v244h16V0Z" fill="#796ccb" opacity=".22"/>
 <g fill="#7871bc" stroke="none" opacity=".46">${Array.from({length:5},(_,r)=>Array.from({length:n-1},(_,c)=>`<rect x="${8+c*16}" y="${14+r*24}" width="8" height="13" rx="1.5" fill="${(i+c+r)%5===0?'#fffff9':'#7974c0'}"/>`).join('')).join('')}</g></g>`
 };
 return `<svg class="city" aria-hidden="true" viewBox="0 0 1600 270" preserveAspectRatio="none">
 <g opacity=".45" fill="#b7c5ef"><path d="M0 270V34h87v126h40v-36h63v45h96v-20h124v41h50v-25h130v41h62v-52h70v-39h93v35h48V85h57v62h68v120h288V136h72v-30h72V90h47V6h136v261Z"/></g>
 <g opacity=".66">${[[ -42,46,111],[65,88,73],[131,161,90],[212,189,78],[268,212,68],[320,232,105],[505,237,69],[592,205,112],[698,166,62],[757,134,85],[825,170,122],[1272,149,94],[1357,78,86],[1431,130,105],[1520,26,100]].map((v,i)=>bld(...v,i)).join('')}</g>
 <g fill="#c8beec" stroke="#9085cc" stroke-width="3"><path d="M0 249q13-58 68-37 23-27 50 0 31-17 60 25 68-7 84 38H0ZM1600 204q-21-48-56-24-65-48-96 25-39-12-49 24-50-23-66 46h267Z"/></g>
 <path d="M0 265H1600" stroke="#a393c9" stroke-width="8"/></svg>`
}
function environment(){
 return `<div class="arc-world" aria-hidden="true"><div class="arc-sky"></div><div class="arc-grain"></div>${cloud(1,-7,4,21)}${cloud(2,40,28,15)}${cloud(3,87,9,22)}${cloud(4,82,47,23)}${cloud(5,-9,51,17)}${cloud(6,38,64,20)}
 <div class="weather"></div>${skyline()}
 <div class="ground"><div></div></div>
 <svg class="paper-plane" viewBox="0 0 220 128" fill="none" stroke="${INK}" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round"><path d="M1 116q80 16 82-38c2-38-56 0-9 11q37 9 62-29" stroke-dasharray="5 10" stroke-width="3" opacity=".77"/><g class="plane"><path fill="#fff9e6" d="m108 46 98-37-36 77-22-20-12 13-1-26Z"/><path d="m137 78 1-25 68-44-58 57Z" fill="#ff94bb"/><path d="m147 65-5-4 64-52" fill="#efdaf4"/></g></svg>
 </div>`
}
function navArcade(){
 const newGift=gifts().length>(db.deskSeen??1);
 return `<div class="wrap head">
 ${btn('home','<img alt="" width="50" height="48" src="assets/logo.svg">Getting Closer','brand')}<div class="hud">${streakPill()}</div>
 <nav aria-label="Điều hướng">${[['home','<span>Claw<i> Machine</i></span>','cab'],['role','Roleplay','game'],['desk','Góc bàn','desk'],['deck','Bộ thẻ','deck'],['journal','Hành trình','journal']].map(([a,n,i])=>btn(a,ic(i,20)+n+(a==='desk'&&newGift?'<em class="navdot"></em>':''),page===a?'active':'',(page===a?'aria-current="page" ':'')+(a==='desk'&&newGift?'aria-label="Góc bàn, có người bạn mới"':''))).join('')}</nav>${btn('help',ic('help',22),'iconbtn helpTop','aria-label="Cách chơi" title="Cách chơi"')}</div>`
}
function stageHome(){
 const t=current(),done=t.pick!==null&&t.logs[t.pick],c=cardById(t.pick);
 return `<section class="arc-home">${environment()}<div class="arc-flex">
 <div class="left-game">
 <div class="stamp">${sunshine}${fullDate(today)}</div>
 <h1 class="arc-title" aria-label="Emotion Claw Machine"><span data-copy="Emotion">Emotion</span><span data-copy="Claw Machine">Claw Machine</span>
 <svg class="popLines" viewBox="0 0 85 89" stroke="${INK}" stroke-linecap="round" stroke-width="9" fill="none"><path d="M8 44 20 9M32 56 67 25M44 79 77 74"/></svg>
 <svg class="flare" aria-hidden="true" viewBox="0 0 72 92" stroke="${INK}">${sparkShape(41,31,1.26,'#ffec74')}${sparkShape(17,68,.64)}</svg>
 </h1>
 <div class="ask">${done?'Tuần này đã có dấu!':'Hôm nay bạn thấy thế nào?'}</div>
 <div class="pickers" role="group" aria-label="Chọn cảm xúc">${moods.map((m,i)=>btn('mood:'+i,mascot(i,'main'+i)+'<span>'+m+'</span>','mood choose'+i,'aria-pressed="'+(i===t.mood)+'"')).join('')}</div>
 <div class="arc-actions">${btn('catch',ic('game',29)+'<span>'+playLabel()+'</span>','playBtn')}${done?btn('draw',ic('check',18)+'Xem lại thẻ','textbtn helpBtn'):btn('help',ic('help',21)+'Cách chơi','textbtn helpBtn')}</div>
 </div>
 <div class="machine">${cabinet()}<div id="say" role="status" aria-live="polite"></div></div></div>
 <div class="arc-bottom">${streakPill()}${btn('deck',ic('deck',20)+'<span><b>'+collected(db).size+'</b>/'+cards.length+' thẻ</span>','arc-pill')}</div>
 </section>`
}
function streakPill(){
 const s=streak(db,today),cold=!weeksOf(db).includes(weekKey(today)),due=cold?'Tuần này chưa có dấu'+(s?', còn '+daysLeft(today)+' ngày':''):'Tuần này đã có dấu';
 return btn('journal',ic('fire',21)+'<span><b>'+s+'</b>'+streakText(s).slice(String(s).length)+'</span>','arc-pill'+(cold?' cold':''),'aria-label="Chuỗi '+streakText(s)+', '+due.toLowerCase()+'" title="'+due+'"')
}
function playLabel(){const t=current();return t.pick===null?'Gắp thẻ ngay':t.logs[t.pick]?'Gắp thêm thẻ':'Mở thẻ đã gắp'}
function stats(){return {cards:collected(db).size,weeks:weeksOf(db).length,stories:(db.stories||[]).length}}
function gifts(){return window.GiftDesk?.unlocked(stats())||[]}
function hub(){
 let x=stats();
 return `<div class="sidequests">${btn('role',ic('game',30)+'<span><b>Roleplay</b>'+x.stories+'/'+SceneGame.list.length+' tình huống</span>','questBtn')}${btn('desk',ic('desk',30)+'<span><b>Góc bàn</b>'+gifts().length+'/'+GiftDesk.size+' người bạn</span>','questBtn')}</div>`
}
const less=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let speechTimeout;
function speech(txt,delay=2300){
 const box=q('#say');if(!box)return;
 clearTimeout(speechTimeout);box.textContent=txt;box.classList.add('speaking');
 speechTimeout=setTimeout(()=>box.classList.remove('speaking'),delay)
}
function setupArc(){
 document.body.classList.toggle('arcade',page==='home');
 if(page!=='home')return;
 setWeather(current().mood);
 const t=current();
 resetPose(t.mood);
 const lever=q('.sLever');let start=null;
 lever.onpointerdown=e=>{start=e.clientX;lever.setPointerCapture(e.pointerId)};
 lever.onpointerup=e=>{if(start===null)return;const dx=e.clientX-start;start=null;if(Math.abs(dx)>6){lever.dataset.drag=Date.now();if(!running)shiftMood(dx<0?-1:1)}};
 lever.onpointercancel=()=>start=null;
 q('.grabGlass').onpointermove=e=>{
 if(!less()&&!running&&e.pointerType==='mouse'){
 const r=e.target.getBoundingClientRect();q('#rig').style.setProperty('--look',((e.clientX-r.left)/r.width-.5)*5+'px');
 }};
 q('.grabGlass').onpointerleave=()=>q('#rig')?.style.setProperty('--look','0px');
}
function setWeather(i){
 const world=q('.arc-world');if(!world)return;
 world.dataset.feel=i??'sky';
 const seeds=['✧','❀','✦','●','ϟ'];
 q('.weather').innerHTML=i==null?'':Array.from({length:17},(_,j)=>`<i style="--x:${(j*17+8)%100}%;--s:${(j%5)+5}s;--d:-${j*1.71}s;--sz:${[18,22,17,30][j%4]}px">${seeds[i]}</i>`).join('');
}
function selectMood(i){
 if(running)return;
 const t=current();
 if(t.pick!==null&&t.mood!==i&&!t.logs[t.pick])t.pick=null;
 t.mood=i;persist();setWeather(i);
 document.querySelectorAll('.mood').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 q('.playBtn span').textContent=playLabel();
 const x=i==null?318:targetX[i];
 let before=+q('#clawRack').dataset.x||318;
 q('.rig').classList.toggle('aiming',i!==null);
 q('#lever').setAttribute('transform','rotate('+((i??1)-2)*12+' 192 523)');
 document.querySelectorAll('.liveToy').forEach((o,j)=>o.classList.toggle('lit',j===i));
 travelAim(before,x);
 if(i!==null){
  speech(['Vui lây rồi nè!','Thở ra thật chậm…','Tạm ổn cũng ổn mà!','Mình ngồi đây với bạn.','Mình nghỉ một nhịp nhé.'][i]);
  if(!less())q('#toy'+i).animate([{translate:'0 0'},{translate:'0 -18px',offset:.47},{translate:'0 0'}],{duration:500,easing:'ease-out'});
 }else speech('Để mình chọn ngẫu nhiên nhé!');
}
function shiftMood(delta){selectMood(((current().mood??(delta>0?-1:0))+delta+5)%5)}
function cranePose(x,y=226,angle=7){
 let r=q('#clawRack');if(!r)return;
 r.setAttribute('transform','translate('+x+' 0)');r.dataset.x=x;
 q('#clawArm').setAttribute('transform','translate(0 '+y+')');
 q('#fingerL').setAttribute('transform','rotate('+angle+' -12 5)');
 q('#fingerR').setAttribute('transform','rotate('+-angle+' 12 5)');
 q('#tether').setAttribute('d','M0 190V'+y);q('#wire').setAttribute('d','M-2 190V'+y)
}
let aimFrame,running=null;
function resetPose(i){
 cancelAnimationFrame(aimFrame);
 cranePose(targetX[i??2]);
 if(i!=null){q('.rig').classList.add('aiming');q('#toy'+i).classList.add('lit')}
}
const lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t),portion=(t,a,b)=>smooth(Math.max(0,Math.min((t-a)/(b-a),1)));
function travelAim(from,to){
 cancelAnimationFrame(aimFrame);const st=performance.now();
 function step(now){let t=less()?1:Math.min(1,(now-st)/360);cranePose(lerp(from,to,smooth(t)),224+Math.sin(t*Math.PI)*6,8+Math.sin(t*Math.PI)*6);if(t<1)aimFrame=requestAnimationFrame(step)}
 aimFrame=requestAnimationFrame(step)
}
function confetti(host,x=.5,y=.5,count=38){
 if(less())return;
 const b=host.getBoundingClientRect();
 const layer=document.createElement('div');layer.className='fettiLayer';host.append(layer);
 for(let i=0;i<count;i++){
  let e=document.createElement('i'),angle=Math.PI*2*i/count,range=(.33+Math.random()*.56)*Math.min(370,b.width);
  e.style.cssText='background:'+plushColors[i%5]+';left:'+x*100+'%;top:'+y*100+'%;border-radius:'+(i%2?'50%':'3px');layer.append(e);
  const dx=Math.sin(angle)*range,dy=Math.cos(angle)*range-58;
  e.animate([{transform:'scale(.25)'},{transform:'translate('+dx+'px,'+dy+'px) rotate(280deg)',offset:.63,opacity:1},{transform:'translate('+dx*1.2+'px,'+(dy+95)+'px) rotate(510deg)',opacity:0}],{duration:650+Math.random()*500,easing:'ease-out',fill:'forwards'})
 }
 setTimeout(()=>layer.remove(),1220)
}
function cancelCatch(){
 cancelAnimationFrame(aimFrame);
 if(!running)return;
 const {frame,rig}=running;cancelAnimationFrame(frame);running=null;
 if(rig?.isConnected){rig.replaceWith(document.createRange().createContextualFragment(cabinet()));setupArc();q('.playBtn span').textContent=playLabel()}
}
function catchIt(again=false){
 if(running){running.finish();return}
 let t=current();
 if(!again&&t.pick!==null&&!t.logs[t.pick]){draw();return}
 if(pop.open)close();
 if(page!=='home')go('home');
 cancelAnimationFrame(aimFrame);
 const i=t.mood??Math.floor(Math.random()*5);
 const x=targetX[i],y=targetY[i],rig=q('#rig'),toy=q('#toy'+i),arm=q('#clawRack'),start=+arm.dataset.x+(parseFloat(getComputedStyle(arm).translate)||0);
 const task=running={rig,finish};let landed=false;
 function finish(){
  if(running!==task)return;
  cancelAnimationFrame(task.frame);running=null;
  draw(true);
  if(!less()){confetti(pop,.5,.27,30);pop.classList.add('prize-open')}
 }
 if(less()){finish();return}
 const box=rig.getBoundingClientRect();if(box.top<0||box.bottom>innerHeight)rig.scrollIntoView({block:'center',behavior:'smooth'});
 rig.classList.add('playing-now');q('#say').classList.remove('speaking');q('.playBtn span').textContent='Mở thẻ luôn';
 q('#pals').append(toy);q('#frontToys').after(toy);
 const begin=performance.now();
 function frame(now){
  if(!rig.isConnected||page!=='home'){running=null;return}
  let t=now-begin;
  let cx=lerp(start,x,portion(t,0,310)),cy=lerp(222,y-48,portion(t,290,725));
  let a=lerp(13,-13,portion(t,702,940));
  if(t>935){cy=lerp(y-48,209,portion(t,935,1345));cx=lerp(x,312,portion(t,1280,1640));a=lerp(-13,14,portion(t,1640,1810))}
  cranePose(cx,cy,a);
  if(t>704){
    const fall=Math.max(0,(t-1735)/390),ty=cy+48+fall*fall*301;
    const squash=portion(t,710,900)-portion(t,940,1120);
    toy.setAttribute('transform','translate('+cx+' '+ty+') rotate('+(6*Math.sin(t/120)+fall*60)+') scale('+(1-.1*squash)+' '+(1+.07*squash)+')')
  }
  if(t>2070&&!landed){landed=true;rig.classList.add('hit');confetti(rig,.48,.84,39)}
  if(t>2410){finish();return}
  task.frame=requestAnimationFrame(frame)
 }
 task.frame=requestAnimationFrame(frame)
}
let resting=null;
function rest(){
 const mood=current().mood??1;
 show(`<h2 id="ptitle">Nghỉ 30 giây</h2><p>Thả lỏng vai. Hít vào 4 giây, thở ra 6 giây.</p>
 <div class="quiet-orbit">${mascot(mood,'rest')}</div><h3 id="cue" aria-live="polite">Hít vào nhẹ nhàng</h3>
 <div class="restMeter"><i></i></div><span id="seconds">30 giây</span>
 <div class="actions">${btn('resumeRest','Tạm dừng','secondary')}${btn('back','Về thẻ','primary')}</div>`,'center quiet');
 let token=resting={start:performance.now(),paused:0,spent:0,finished:false};
 const cue=q('#cue'),dot=q('.quiet-orbit'),remain=q('#seconds'),meter=q('.restMeter i');
 function update(t){
  if(resting!==token||!pop.open||!cue.isConnected)return;
  if(!token.paused){
   const seconds=Math.max(0,(t-token.start-token.spent)/1000),phase=seconds%10;
   const s=phase<4?portion(phase,0,4):1-portion(phase,4,10);
   const line=seconds>=30?'Mình quay lại nhé?':phase<4?'Hít vào nhẹ nhàng':'Từ từ thở ra';
   if(cue.textContent!==line)cue.textContent=line;
   if(!less())dot.style.transform='scale('+(.75+s*.41)+')';
   remain.textContent=Math.max(0,30-Math.floor(seconds))+' giây';
   meter.style.width=Math.min(seconds/30*100,100)+'%';
   if(seconds>=30){token.finished=true;q('[data-act=resumeRest]').textContent='Thử lại';return}
  }
  requestAnimationFrame(update)
 }
 requestAnimationFrame(update)
}
function pauseRest(){
 if(!resting)return;
 if(resting.finished){rest();return}
 let t=performance.now();if(resting.paused){resting.spent+=t-resting.paused;resting.paused=0}else resting.paused=t;
 q('[data-act=resumeRest]').textContent=resting.paused?'Tiếp tục':'Tạm dừng';q('.quiet').classList.toggle('holding',!!resting.paused)
}
