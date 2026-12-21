'use strict';
const q=(s,el=document)=>el.querySelector(s), main=q('main'),pop=q('#panel'),key='closer.vn.v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let memoryOnly=false;
function read(){try{return JSON.parse(localStorage.getItem(key))||fresh()}catch{memoryOnly=true;return fresh()}}
const pages=['home','role','desk','deck','journal'],pageOf=h=>pages.includes(h.slice(1))?h.slice(1):'home';
let db=read(),today=day(),page=pageOf(location.hash),filter=-1,query='',detail,previousFocus;
const current=()=>db.dates[today]??=blank();
function toast(s){
 let t=pop.open?q('#panelToast'):q('#toast');
 if(!t){t=document.createElement('div');t.id='panelToast';t.setAttribute('role','status');pop.append(t)}
 clearTimeout(t.timer);t.textContent=s;t.hidden=false;t.timer=setTimeout(()=>t.hidden=true,3200)
}
function persist(){try{localStorage.setItem(key,JSON.stringify(db))}catch{memoryOnly=true;toast('Trình duyệt đang chặn lưu. Dữ liệu chỉ giữ trong phiên này.')}}
const btn=(a,label,cls='plain',attr='')=>`<button type="button" class="${cls}" data-act="${a}" ${attr}>${label}</button>`;
const shortDate=k=>dateOf(k).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});
const fullDate=k=>['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][dateOf(k).getDay()]+', '+dateOf(k).getDate()+' tháng '+(dateOf(k).getMonth()+1);
const tag=c=>`<span class="tag theme${c.group}">${themes[c.group]}</span>`;
function badgeList(){
 const total=collected(db).size,best=longestRun(db);
 return [[face(1),'Khởi đầu',weeksOf(db).length,1,'tuần'],[calendar,'Giữ nhịp',best,3,'tuần liên tiếp'],[sticker,'Chuỗi '+GOAL_WEEKS+' tuần',best,GOAL_WEEKS,'tuần liên tiếp'],[face(2),'Khám phá',total,10,'thẻ'],[face(0),'Trọn bộ',total,cards.length,'thẻ']]
}
const streakText=s=>s<GOAL_WEEKS?s+'/'+GOAL_WEEKS+' tuần':s+' tuần';
const earned=()=>badgeList().filter(([,,val,goal])=>val>=goal).map(b=>b[1]);
function render(){
 q('#top').innerHTML=navArcade();
 main.innerHTML=(memoryOnly?'<p class="muted center">Dữ liệu chỉ được giữ trong phiên này.</p>':'')+({home,role:lobby,desk:deskPage,deck:library,journal:journey})[page]();
 if(page==='deck')grid();setupArc();setupLobby();setupDesk();
}
function home(){return stageHome()}
function weekView(){
 const days=historyOf(db),done=new Set(weeksOf(db)),now=weekKey(today),n=streak(db,today),here=done.has(now),full=n>=GOAL_WEEKS;
 const status=full?`<strong>Trọn ${n} tuần liên tiếp!</strong>`:`Liên tiếp <strong>${n}/${GOAL_WEEKS} tuần</strong>${n&&!here?`<span class="due">Còn ${daysLeft(today)} ngày giữ chuỗi</span>`:''}`;
 const cell=(w,i)=>{const on=done.has(w),k=days.find(d=>weekKey(d)===w),mood=k?db.dates[k].mood:null;
  return `<div class="day ${w===now?'now':''} ${on?'done':''}" title="Tuần ${i+1}: ${shortDate(w)} đến ${shortDate(plus(w,6))}"><span>${i+1}</span><div>${on?(mood!=null?face(mood):ic('check')):w===now?ic('star',22):''}</div></div>`};
 return `<section class="wrap weekly"><div class="wtitle">${calendar}<div><h2>Chuỗi ${GOAL_WEEKS} tuần</h2><span>${status}</span></div></div>
 <div class="week" role="img" aria-label="Chuỗi ${streakText(n)}">${streakWeeks(db,today).map(cell).join('')}</div>
 <div class="wprize"><span>${full?'Trọn '+GOAL_WEEKS+' tuần!':here?'Tuần này xong!':n?'Giữ chuỗi nhé!':'Bắt đầu nào!'}</span>${sticker}</div></section>`
}
function library(){
 return `<section class="wrap inner"><div class="row"><h1>Bộ thẻ</h1>${btn('random',ic('shuffle')+'Mở thẻ ngẫu nhiên','primary')}</div>
 <div class="search">${ic('search')}<input type="search" id="find" placeholder="Tìm theo tên thẻ hoặc chủ đề" aria-label="Tìm thẻ" value="${esc(query)}"></div>
 <div class="filters">${['Tất cả',...themes,'Đã lưu','Đã thực hành'].map((n,i)=>btn('filter:'+(i-1),(i===5?ic('save',17):'')+n,'chip','aria-pressed="'+(filter===i-1)+'"')).join('')}</div><div id="grid"></div></section>`
}
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d');
function grid(){
 const got=collected(db);
 let list=cards.filter(c=>(filter===-1||filter===c.group||filter===4&&db.saved.includes(c.id)||filter===5&&got.has(c.id))&&normalize([c.title,c.topic,themes[c.group],c.message].join(' ')).includes(normalize(query.trim())));
 q('#grid').innerHTML=list.length?list.map(c=>`<article class="mini theme${c.group}"><button class="miniOpen" data-act="card:${c.id}">${tag(c)}<h2>${c.title}</h2><p>${c.message}</p><span class="meta">${ic('clock',16)} ${c.time} phút${c.topic===themes[c.group]?'':' · '+c.topic}${got.has(c.id)?ic('check',19):''}</span></button>${saveButton(c.id)}</article>`).join(''):`<div class="empty"><h2>${filter===4&&!query?'Bạn chưa lưu thẻ nào.':filter===5&&!query?'Bạn chưa thực hành thẻ nào.':'Chưa tìm thấy thẻ phù hợp.'}</h2>${btn('clear','Xem tất cả thẻ','secondary')}</div>`
}
function saveButton(id){return btn('save:'+id,ic('save',21),'iconbtn bookmark','aria-label="Lưu thẻ" title="Lưu thẻ" aria-pressed="'+db.saved.includes(id)+'"')}
function journey(){
 const days=historyOf(db);
 return `<section class="wrap inner"><div class="row"><h1>Hành trình</h1>${btn('privacy',ic('lock',19)+'Dữ liệu của bạn','textbtn')}</div>
 ${hub()}${weekView()}<h2 class="sectiontitle">Huy hiệu của bạn</h2><div class="badges">${badgeList().map(([art,n,val,goal,u])=>`<div class="badge ${val<goal?'locked':''}">${art}<div><b>${n}</b><span>${val>=goal?'Đã nhận':Math.min(goal,val)+'/'+goal+' '+u}</span></div></div>`).join('')}</div>
 <h2 class="sectiontitle">Nhật ký thực hành</h2>
 ${days.length?days.map(k=>`<div class="entry"><h3>${shortDate(k)}</h3><div>${Object.entries(db.dates[k].logs).reverse().sort((a,b)=>(b[1].at||0)-(a[1].at||0)).map(([id,l])=>`<article class="log"><div class="row"><div>${tag(cardById(id))}<h3>${cardById(id).title}</h3></div>${btn('log:'+k+':'+id,'Xem lại','secondary')}</div><span class="muted">${l.mood!=null?moods[l.mood]+' · ':''}${l.mode?'Cùng đồng nghiệp':'Cho mình'}</span>${l.note?'<p>'+esc(l.note)+'</p>':''}</article>`).join('')}</div></div>`).join(''):`<div class="empty"><p>Thực hành một thẻ để nhận dấu đầu tiên của tuần.</p>${btn('catch',ic('game')+'Gắp thẻ','primary')}</div>`}</section>`
}
let leaving=false,backing=false,drafts={};
const sceneOpen=()=>document.querySelector('dialog.sg-game[open]');
const layerOpen=()=>pop.open||!!sceneOpen()||!!document.querySelector('dialog.intro[open]');
function pushLayer(){if(!history.state?.layer)history.pushState({layer:1},'',location.href)}
function dropLayer(){if(!leaving)setTimeout(()=>{if(!backing&&!layerOpen()&&history.state?.layer){backing=true;history.back()}})}
if(history.state?.layer)history.replaceState(null,'',location.href);
function show(s,cls=''){
 pop.className=cls;pop.innerHTML=btn('close',ic('close'),'iconbtn x','aria-label="Đóng"')+s;
 if(!pop.open){previousFocus=document.activeElement?.dataset?.act;pop.showModal();document.body.classList.add('modal');pushLayer()}
 pop.scrollTop=0;q('.x',pop).focus({preventScroll:true});
}
function close(){
 const note=q('#note',pop);
 if(detail&&!detail.locked){if(note)detail.note=note.value;const key=detail.k+':'+detail.id,saved=db.dates[detail.k]?.logs[detail.id]?.note??'';if(detail.note.trim()&&detail.note.trim()!==saved)drafts[key]={note:detail.note,mode:detail.mode};else delete drafts[key]}
 pop.close();document.body.classList.remove('modal');detail=null;
 const prev=previousFocus;
 setTimeout(()=>{if(layerOpen())return;const a=document.activeElement;if(a&&a!==document.body&&a.isConnected)return;((prev&&q('[data-act="'+prev+'"]'))||q('main .playBtn')||q('main button'))?.focus({preventScroll:true})});
 dropLayer()
}
function draw(again=false){
 let t=current();
 if(again||t.pick===null){t.pick=choose(db,today);t.seen.push(t.pick);persist();render()}
 openCard(t.pick,today,true)
 pop.classList.add('flip');
}
function openCard(id,k=today,daily=false){
 const old=db.dates[k]?.logs[id],kept=drafts[k+':'+(+id)];
 detail={id:+id,k,daily,mode:kept?.mode??old?.mode??0,note:kept?.note??old?.note??'',locked:!!old&&!kept};practice()
}
function practice(){
 const {id,k,daily,mode,note,locked}=detail,c=cardById(id),l=db.dates[k]?.logs[id],mood=l?l.mood:current().mood;
 show(`<div class="topline">${mascot(mood??[0,3,2,1][c.group],'picked')}${tag(c)} ${saveButton(id)}</div>
 <div class="meta">${locked?'Đã thực hành · '+shortDate(k):(c.topic===themes[c.group]?'':c.topic+' · ')+c.time+' phút'}${mood!==null?' · '+moods[mood]:''}</div>
 <h2 id="ptitle">${c.title}</h2><p class="message">${c.message}</p>
 ${locked?'<h3>'+(mode?'Cùng đồng nghiệp':'Cho mình')+'</h3>':`<div class="switch">${['Cho mình','Cùng đồng nghiệp'].map((s,i)=>btn('mode:'+i,s,'','aria-pressed="'+(mode===i)+'"')).join('')}</div>`}
 <p class="task">${mode?c.together:c.solo}</p>
 <label for="note">${c.reflect}</label>
 ${locked?`<p class="note">${esc(note)||'Không có ghi chú.'}</p>`:`<textarea id="note" rows="2" maxlength="1200" placeholder="Ghi chú riêng, có thể bỏ qua…">${esc(note)}</textarea>`}
 <div class="muted tiny">${ic('lock',15)} Chỉ lưu trên trình duyệt này.</div>
 <div class="card-tools">${btn('photo',ic('pic',17)+'Ảnh thẻ gốc','textbtn source')}${btn('breathe',ic('heart',17)+'Nghỉ 30 giây','textbtn source')}</div>
 <div class="actions dock">${locked?btn('edit','Sửa ghi chú','primary')+btn('delete',ic('trash',18)+'Xóa','textbtn'):btn('finish',ic('check')+(l?'Lưu thay đổi':'Đã thực hành'),'primary')+(daily?btn('again',ic('shuffle',18)+'Đổi thẻ','textbtn'):'')}</div>`,'practice theme'+c.group)
}
function complete(){
 today=day();
 let {k,id,mode}=detail;
 if(today!==k&&!db.dates[k]?.logs[id]){close();render();toast('Đã sang ngày mới. Mời bạn gắp thẻ hôm nay.');return}
 const giftsBefore=gifts(),badgesBefore=earned(),old=db.dates[k].logs[id],firstOfWeek=!weeksOf(db).includes(weekKey(k));
 db.dates[k].logs[id]={note:q('#note').value.trim(),mode,mood:old?old.mood:current().mood,at:old?.at??Date.now()};delete drafts[k+':'+id];detail.locked=true;
 if(!old&&current().pick===null){current().pick=id;current().seen.push(id)}
 persist();render();
 if(old){close();toast('Đã lưu thay đổi.');return}
 const n=collected(db).size,s=streak(db,today),giftsNew=gifts().filter(g=>!giftsBefore.includes(g)),badgesNew=earned().filter(b=>!badgesBefore.includes(b));
 const note=badgesNew.length?'Bạn đã nhận huy hiệu '+badgesNew.join(', ')+'!':firstOfWeek?'Tuần này đã có dấu. Tuần sau quay lại để giữ chuỗi nhé!':'Thẻ này đã vào Nhật ký thực hành.';
 show(`<div class="winart">${sticker}</div><h2 id="ptitle">${firstOfWeek?'Một dấu cho tuần này!':'Thêm một lần thực hành!'}</h2><p>Chuỗi <b>${streakText(s)}</b><br>Đã thực hành <b>${n}/${cards.length} thẻ</b></p><p class="message">${note}</p><div class="actions">${giftsNew.length?btn('gift:'+giftsNew[0],ic('desk',21)+'Gặp '+giftsNew.join(', '),'primary')+btn('journal','Xem hành trình','textbtn'):btn('journal',ic('journal',21)+'Xem hành trình','primary')+btn('desk','Góc bàn','textbtn')}</div>`,'center win');confetti(pop,.5,.27,42)
}


