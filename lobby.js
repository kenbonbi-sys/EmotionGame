/* Roleplay lobby: pick a colleague on stage, then step into the scene. */
let role=null;
const playedRoles=()=>new Set(db.stories||[]);
const nextRole=()=>Math.max(0,SceneGame.list.findIndex(s=>!playedRoles().has(s.id)));
function lobby(){
 role??=nextRole();
 const done=playedRoles();
 return `<section class="rp" aria-labelledby="rpTitle">
 <div class="rp-stage">
  <div class="rp-wall" aria-hidden="true"></div><div class="rp-beam" aria-hidden="true"></div>
  <div class="rp-floor" aria-hidden="true"></div>
  <i class="rp-drape" aria-hidden="true"></i><i class="rp-drape rp-drapeR" aria-hidden="true"></i>
  <div class="rp-valance" aria-hidden="true"></div>
  <h1 id="rpTitle" class="rp-sign"><span>Roleplay</span></h1>
  <div class="rp-cast" role="group" aria-label="Chọn người bạn muốn trò chuyện">${SceneGame.list.map((s,i)=>
   btn('cast:'+i,SceneGame.portrait(i,done.has(s.id)?'end':'start')+`<span class="rp-name">${s.name}${done.has(s.id)?ic('check',16):''}</span>`,'rp-actor',`style="--c:${s.color}" aria-label="${s.name}, ${s.title}${done.has(s.id)?', đã chơi':''}" aria-pressed="${i===role}"`)).join('')}
   <p class="rp-line" aria-hidden="true"></p></div>
 </div>
 <div class="rp-desk wrap">
  <div class="rp-brief" aria-live="polite"></div>
  <ol class="rp-how" aria-label="Cách chơi">
   <li><b>Đọc tin nhắn</b>Một câu ngắn từ đồng nghiệp, kèm bối cảnh.</li>
   <li><b>Chọn câu đáp</b>Hai lượt, mỗi lượt hai lựa chọn.</li>
   <li><b>Đổi vai</b>Nghe xem người kia thật ra đang nghĩ gì.</li>
  </ol>
 </div></section>`
}
function setupLobby(){if(page==='role')pickRole(role)}
function pickRole(i){
 const before=role,cast=document.querySelectorAll('.rp-actor');role=i;
 const s=SceneGame.list[i],n=playedRoles().size,again=playedRoles().has(s.id);
 cast.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 const stage=q('.rp-stage'),line=q('.rp-line');
 stage.style.setProperty('--wall',s.wall);stage.style.setProperty('--at',(i+.5)/cast.length*100+'%');stage.dataset.at=i;
 line.textContent=s.line;line.classList.remove('pop');void line.offsetWidth;line.classList.add('pop');
 q('.rp-brief').innerHTML=`<div class="rp-meta"><span style="background:${s.color}">${s.name} · ${s.time}</span>Đã chơi ${n}/${SceneGame.list.length}</div>
  <h2>${s.title}</h2><p>${s.context}</p>
  ${btn('play:'+i,ic('play',22)+(again?'Chơi lại':'Bắt đầu'),'playBtn')}`;
 if(before!==i&&!less())cast[i].querySelector('svg').animate([{transform:'none'},{transform:'translateY(-9%) scale(.97,1.04)',offset:.45},{transform:'none'}],{duration:420,easing:'ease-out'});
}
function storyGame(i){
 if(pop.open)close();
 SceneGame.open({start:i,completed:[...(db.stories||[])],
  onExit:()=>{if(page!=='role')return;role=nextRole();render();q('.rp .playBtn')?.focus({preventScroll:true})},
  onComplete:({id})=>{
   const old=gifts();
   db.stories=[...new Set([...(db.stories||[]),id])];persist();
   const prize=gifts().filter(n=>!old.includes(n));
   if(!prize.length)return;
   const reward=document.createElement('button');
   reward.className='giftJump';reward.textContent='Nhận quà · '+prize.join(', ');
   reward.onclick=()=>{q('.sg-game [data-sg=close]').click();go('desk')};
   q('.sg-reflection')?.prepend(reward)
  }})
}
