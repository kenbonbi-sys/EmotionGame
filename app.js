'use strict';
const q=(s,el=document)=>el.querySelector(s), main=q('main'),pop=q('#panel'),key='closer.vn.v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let memoryOnly=false;
function read(){try{return JSON.parse(localStorage.getItem(key))||fresh()}catch{memoryOnly=true;return fresh()}}
let db=read(),today=day(),page='home',filter=-1,query='',timer,detail,remDraft,previousFocus;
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
const weeknames=['T2','T3','T4','T5','T6','T7','CN'];
function render(){
 q('#top').innerHTML=navArcade();
 main.innerHTML=(memoryOnly?'<p class="muted center">Dữ liệu chỉ được giữ trong phiên này.</p>':'')+(page==='home'?home():page==='deck'?library():journey());
 if(page==='deck')grid();setupArc();
}
function home(){return stageHome()}
function weekView(){
 const keys=week(today),days=historyOf(db),n=keys.filter(k=>days.includes(k)).length;
 return `<section class="wrap weekly"><div class="wtitle">${calendar}<div><h2>Tuần của bạn</h2><span>Đã thực hành <strong>${n}/7 ngày</strong></span></div></div>
 <div class="week">${keys.map((k,i)=>`<div class="day ${k===today?'now':''} ${days.includes(k)?'done':''}" title="${shortDate(k)}"><span>${weeknames[i]}</span><div>${days.includes(k)?(db.dates[k].mood!=null?face(db.dates[k].mood):ic('check')):k===today?ic('star',22):''}</div></div>`).join('')}</div>
 <div class="wprize"><span>${n===7?'Trọn một tuần!':n?'Cứ thế nhé!':'Từng chút một!'}</span>${sticker}</div></section>`
}
function library(){
 return `<section class="wrap inner"><div class="row"><h1>Bộ thẻ</h1>${btn('random',ic('shuffle')+'Rút ngẫu nhiên','primary')}</div><p class="lead">29 bài tập ngắn cho một ngày làm việc. Chọn thẻ bạn muốn thử.</p>
 <div class="search">${ic('search')}<input type="search" id="find" placeholder="Tìm theo tên thẻ hoặc chủ đề" aria-label="Tìm thẻ" value="${esc(query)}"></div>
 <div class="filters">${['Tất cả',...themes,'Đã lưu','Đã thực hành'].map((n,i)=>btn('filter:'+(i-1),(i===5?ic('save',17):'')+n,'chip','aria-pressed="'+(filter===i-1)+'"')).join('')}</div><div id="grid"></div></section>`
}
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d');
function grid(){
 const got=collected(db);
 let list=cards.filter(c=>(filter===-1||filter===c.group||filter===4&&db.saved.includes(c.id)||filter===5&&got.has(c.id))&&normalize([c.title,c.topic,themes[c.group],c.message].join(' ')).includes(normalize(query.trim())));
 q('#grid').innerHTML=list.length?list.map(c=>`<article class="mini theme${c.group}"><button class="miniOpen" data-act="card:${c.id}">${tag(c)}<h2>${c.title}</h2><p>${c.message}</p><span class="meta">${ic('clock',16)} ${c.time} phút · ${c.topic}${got.has(c.id)?ic('check',19):''}</span></button>${saveButton(c.id)}</article>`).join(''):`<div class="empty"><h2>${filter===4&&!query?'Bạn chưa lưu thẻ nào.':filter===5&&!query?'Bạn chưa hoàn thành bài nào.':'Chưa tìm thấy thẻ phù hợp.'}</h2>${btn('clear','Xem tất cả thẻ','secondary')}</div>`
}
function saveButton(id){return btn('save:'+id,ic('save',21),'iconbtn bookmark','aria-label="Lưu thẻ" title="Lưu thẻ" aria-pressed="'+db.saved.includes(id)+'"')}
function journey(){
 const days=historyOf(db),total=collected(db).size;
 return `<section class="wrap inner"><div class="row"><h1>Hành trình</h1>${btn('privacy',ic('lock',19)+'Dữ liệu của bạn','textbtn')}</div>
 <p class="lead">${days.length} ngày thực hành · ${total}/29 thẻ đã thử · Chuỗi hiện tại ${streak(db,today)} ngày</p>
 ${hub()}${weekView()}<h2 class="sectiontitle">Huy hiệu của bạn</h2><div class="badges">${[[1,'Khởi đầu',days.length,1,'ngày'],[0,'Giữ nhịp',longestRun(db),3,'ngày liên tiếp'],[2,'Khám phá',total,10,'thẻ'],[0,'Trọn bộ',total,29,'thẻ']].map(([i,n,val,goal,u])=>`<div class="badge ${val<goal?'locked':''}">${face(i)}<div><b>${n}</b><span>${val>=goal?'Đã nhận':Math.min(goal,val)+'/'+goal+' '+u}</span></div></div>`).join('')}</div>
 <h2 class="sectiontitle">Nhật ký thực hành</h2>
 ${days.length?days.map(k=>`<div class="entry"><h3>${shortDate(k)}</h3><div>${Object.entries(db.dates[k].logs).reverse().map(([id,l])=>`<article class="log"><div class="row"><div>${tag(cardById(id))}<h3>${cardById(id).title}</h3></div>${btn('log:'+k+':'+id,'Xem lại','secondary')}</div><span class="muted">${l.mood!=null?moods[l.mood]+' · ':''}${l.mode?'Cùng đồng nghiệp':'Cho mình'}</span>${l.note?'<p>'+esc(l.note)+'</p>':''}</article>`).join('')}</div></div>`).join(''):`<div class="empty"><p>Hoàn thành một bài để nhận dấu đầu tiên trong tuần.</p>${btn('home','Về hôm nay','primary')}</div>`}</section>`
}
function show(s,cls=''){
 pop.className=cls;pop.innerHTML=btn('close',ic('close'),'iconbtn x','aria-label="Đóng"')+s;
 if(!pop.open){previousFocus=document.activeElement?.dataset?.act;pop.showModal();document.body.classList.add('modal')}
 pop.scrollTop=0;q('.x',pop).focus({preventScroll:true});
}
function close(){
 pop.close();document.body.classList.remove('modal');detail=null;remDraft=null;
 if(previousFocus)q('[data-act="'+previousFocus+'"]')?.focus({preventScroll:true})
}
function draw(again=false){
 let t=current();
 if(again||t.pick===null){t.pick=choose(db,today);t.seen.push(t.pick);persist();render()}
 openCard(t.pick,today,true)
 pop.classList.add('flip');
}
function openCard(id,k=today,daily=false){
 const old=db.dates[k]?.logs[id];
 detail={id:+id,k,daily,mode:old?.mode||0,note:old?.note||'',locked:!!old};practice()
}
function practice(){
 const {id,k,daily,mode,note,locked}=detail,c=cardById(id),l=db.dates[k]?.logs[id],mood=locked?l.mood:current().mood;
 show(`<div class="topline">${mascot(mood??[0,3,2,1][c.group],'picked')}${tag(c)} ${saveButton(id)}</div>
 <div class="meta">${locked?'Đã thực hành · '+shortDate(k):c.topic+' · '+c.time+' phút'}${mood!==null?' · '+moods[mood]:''}</div>
 <h2 id="ptitle">${c.title}</h2><p class="message">${c.message}</p>
 ${locked?'<h3>'+(mode?'Cùng đồng nghiệp':'Cho mình')+'</h3>':`<div class="switch">${['Cho mình','Cùng đồng nghiệp'].map((s,i)=>btn('mode:'+i,s,'','aria-pressed="'+(mode===i)+'"')).join('')}</div>`}
 <p class="task">${mode?c.together:c.solo}</p>
 <label for="note">${c.reflect}</label>
 ${locked?`<p class="note">${esc(note)||'Không có ghi chú.'}</p>`:`<textarea id="note" rows="2" maxlength="1200" placeholder="Ghi chú riêng, có thể bỏ qua…">${esc(note)}</textarea>`}
 <div class="muted tiny">${ic('lock',15)} Chỉ lưu trên trình duyệt này.</div>
 <div class="actions">${locked?btn('edit','Sửa ghi chú','primary')+btn('delete',ic('trash',18)+'Xóa','textbtn'):btn('finish',ic('check')+(l?'Lưu thay đổi':'Đã thực hành'),'primary')+(daily?btn('again',ic('shuffle',18)+'Đổi thẻ','textbtn'):'')}</div>
 <div class="card-tools">${btn('photo',ic('pic',17)+'Ảnh thẻ gốc','textbtn source')}${btn('breathe',ic('heart',17)+'Nghỉ 30 giây','textbtn source')}</div>`,'practice theme'+c.group)
}
function complete(){
 today=day();
 let {k,id,mode}=detail;
 if(today!==k&&!db.dates[k]?.logs[id]){close();render();toast('Đã sang ngày mới. Mời bạn rút thẻ hôm nay.');return}
 const giftsBefore=gifts(),old=db.dates[k].logs[id],first=!Object.keys(db.dates[k].logs).length;
 db.dates[k].logs[id]={note:q('#note').value.trim(),mode,mood:old?old.mood:current().mood};
 if(!old&&current().pick===null){current().pick=id;current().seen.push(id)}
 persist();render();
 if(old){close();toast('Đã lưu thay đổi.');return}
 let n=collected(db).size;const giftsNew=gifts().filter(n=>!giftsBefore.includes(n));chime([523,659,784,1046,1318],.105);
 show(`<div class="winart">${sticker}</div><h2 id="ptitle">${first?'Một dấu cho hôm nay!':'Thêm một lần thực hành!'}</h2><p>Bạn đã thử ${n}/29 thẻ và thực hành ${historyOf(db).length} ngày.</p><p class="message">${n===29?'Bạn đã mở khóa huy hiệu Trọn bộ!':n===1?'Bạn đã nhận huy hiệu Khởi đầu!':n===10?'Bạn đã nhận huy hiệu Khám phá!':streak(db,today)===3&&first&&longestRun(db)===3?'Bạn đã nhận huy hiệu Giữ nhịp!':'Hẹn gặp bạn ở lá thẻ tiếp theo.'}</p><div class="actions">${btn('desk',ic('desk',21)+(giftsNew.length?'Mở quà · '+giftsNew[0]:'Góc bàn'),'primary')}${btn('journal','Xem hành trình','textbtn')}</div>`,'center win');confetti(pop,.5,.27,42)
}


