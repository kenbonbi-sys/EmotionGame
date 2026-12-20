'use strict';
function reminders(){
 const d=remDraft,canNotify='Notification' in window&&window.isSecureContext;
 show(`<h2 id="ptitle">Nhắc nhở</h2><p>Chọn vài lúc rảnh để dừng một nhịp. Giờ nhắc theo thiết bị của bạn.</p>
 <label class="toggle"><input type="checkbox" id="enable" ${d.enabled?'checked':''}>Nhắc khi trang đang mở</label>
 <h3>Ngày trong tuần</h3><div class="daysel">${weeknames.map((s,i)=>btn('day:'+((i+1)%7),s,'chip','aria-pressed="'+d.days.includes((i+1)%7)+'"')).join('')}</div>
 <h3>Giờ nhắc</h3><div class="times">${d.times.map((t,i)=>`<div><input type="time" aria-label="Giờ nhắc ${i+1}" data-time="${i}" value="${esc(t)}">${d.times.length>1?btn('remove:'+i,ic('close',19),'iconbtn','aria-label="Bỏ giờ nhắc '+(i+1)+'"'):''}</div>`).join('')}${d.times.length<8?btn('add',ic('plus',18)+'Thêm giờ','textbtn'):''}</div>
 ${canNotify?'<label class="toggle"><input type="checkbox" id="desktop" '+(d.desktop&&Notification.permission==='granted'?'checked':'')+'>Hiện cả thông báo hệ thống</label>':''}
 <p class="muted">${canNotify&&Notification.permission==='denied'?'Trình duyệt đang chặn thông báo hệ thống. ':''}Khi đóng trang hoặc trình duyệt tạm ngưng thẻ, hãy dùng lịch trên thiết bị. Tải tệp .ics rồi nhập vào ứng dụng lịch. Chỉnh sửa tại đây không cập nhật bản đã nhập.</p>
 <div class="actions">${btn('setrem','Lưu nhắc nhở','primary')}${btn('ics','Tải lịch .ics','secondary')}</div>`,'remform')
}
function downloadCalendar(){
 const file=makeCalendar(remDraft,new Date(),location.protocol==='https:'?location.origin+location.pathname:'');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'text/calendar;charset=utf-8'}));a.download='Getting-Closer.ics';pop.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function reminderTick(){
 let now=new Date();
 if(day(now)!==today&&!pop.open){today=day(now);render()}
 const due=whenDue(db,now);
 if(!due)return;
 if(due.startsWith('s'))db.snooze=0;
 db.sent=db.sent.slice(-20).concat(due);persist();
 const box=q('#reminder');
 box.innerHTML='<strong>Một phút cho mình nhé?</strong>'+btn('now','Mở thẻ','secondary')+btn('later','Sau 10 phút','textbtn')+btn('dismiss',ic('close'),'iconbtn','aria-label="Đóng lời nhắc"');box.hidden=false;
 if(db.rem.desktop&&'Notification' in window&&Notification.permission==='granted'){
 try{let n=new Notification('Getting Closer',{body:'Một phút cho mình nhé?',icon:'assets/logo.svg',tag:'closer'});n.onclick=()=>{window.focus();n.close()}}catch{}
 }
}
function go(dest){
 cancelCatch();
 if(pop.open)close();q('#toast').hidden=true;page=dest;filter=-1;query='';render();window.scrollTo(0,0)
}
function snapshot(){if(detail&&q('#note'))detail.note=q('#note').value}
function handleClick(e){
 const el=e.target.closest('button[data-act]');if(!el)return;
 const [a,x,y]=el.dataset.act.split(':'),i=Number(x);
 if(day()!==today&&!pop.open){today=day();render()}
 snapshot();
 if(running){if(['slot','catch','grabGlass'].includes(a)){running.finish();return}if(['lever','mood'].includes(a))return;cancelCatch()}
 switch(a){
 case 'home':case 'deck':case 'journal': go(a);break;
 case 'close':close();break;

 case 'mood':selectMood(current().mood===i?null:i);break;
 case 'catch':catchIt();break;
 case 'scene':storyGame();break;
 case 'desk':deskGame();break;
 case 'motion':db.still=!db.still;persist();document.body.classList.toggle('still',db.still);
 el.innerHTML=ic(db.still?'motion':'pause',17);el.setAttribute('aria-pressed',db.still);el.title=db.still?'Bật chuyển động':'Tạm dừng chuyển động';toast(db.still?'Đã tạm dừng chuyển động.':less()?'Thiết bị đang bật giảm chuyển động.':'Chuyển động đã bật.');break;
 case 'sound':db.sound=!db.sound;persist();el.setAttribute('aria-pressed',db.sound);el.innerHTML=ic(db.sound?'sound':'muted',21);chime([523,659,784]);toast(db.sound?'Đã bật âm thanh.':'Đã tắt âm thanh.');break;
 case 'lever':if(Date.now()-Number(el.dataset.drag||0)>400)shiftMood(1);break;
 case 'slot':if(current().pick!=null)draw();else catchIt();break;
 case 'grabGlass':{
 const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width;
 if(e.detail===0){shiftMood(1);break}
 const pick=Math.min(4,Math.max(0,Math.floor(x*5)));if(current().mood===pick)catchIt();else selectMood(pick);break}
 case 'draw':draw();break;
 case 'again':if(detail.note.trim())show('<h2 id="ptitle">Đổi thẻ?</h2><p>Ghi chú chưa lưu của thẻ này sẽ bị bỏ.</p><div class="actions">'+btn('replace','Đổi thẻ','primary')+btn('back','Giữ thẻ','textbtn')+'</div>');else catchIt(true);break;
 case 'replace':catchIt(true);break;
 case 'breathe':rest();break;
 case 'resumeRest':pauseRest();break;
 case 'random':openCard(choose(db,today));break;
 case 'log':openCard(+y,x);break;
 case 'card':openCard(i);break;
 case 'back':practice();break;
 case 'photo':show(`<h2 id="ptitle">${cardById(detail.id).topic}</h2><img class="orig" src="assets/cards/${detail.id}.webp" alt="Thẻ gốc tiếng Anh về ${cardById(detail.id).topic}">${btn('back','Về bài tập','secondary')}`,'center photo');break;
 case 'mode':detail.mode=i;practice();q('[data-act="mode:'+i+'"]',pop).focus({preventScroll:true});break;
 case 'save':{
 const had=db.saved.includes(i);db.saved=had?db.saved.filter(n=>n!==i):db.saved.concat(i);persist();el.setAttribute('aria-pressed',!had);if(page==='deck')grid();toast(had?'Đã bỏ lưu.':'Đã lưu vào Bộ thẻ.');break}
 case 'finish':complete();break;
 case 'edit':detail.locked=false;practice();q('#note').focus();break;
 case 'delete':show('<h2 id="ptitle">Xóa lần thực hành?</h2><p>Ghi chú của lần này cũng sẽ mất.</p><div class="actions">'+btn('erase','Xóa lần này','primary')+btn('back','Giữ lại','textbtn')+'</div>');break;
 case 'erase':delete db.dates[detail.k].logs[detail.id];close();persist();render();break;
 case 'filter':filter=i;document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===el));grid();break;
 case 'clear':query='';filter=-1;render();break;
 case 'privacy':show('<h2 id="ptitle">Dữ liệu của bạn</h2><p>Cảm xúc, thẻ, ghi chú và giờ nhắc nằm trong bộ nhớ trình duyệt này. Người cùng dùng hồ sơ trình duyệt có thể xem chúng. Dữ liệu không đồng bộ giữa thiết bị.</p><p>Nếu xóa dữ liệu web hoặc đóng cửa sổ riêng tư, bạn có thể mất nhật ký.</p>'+btn('reset','Xóa toàn bộ dữ liệu','secondary'));break;
 case 'reset':show('<h2 id="ptitle">Xóa toàn bộ?</h2><p>Bạn sẽ mất tất cả ghi chú, tiến độ, thẻ đã lưu và thiết lập nhắc nhở trong trình duyệt này. Không thể hoàn tác.</p><div class="actions">'+btn('wipe','Xóa vĩnh viễn','primary')+btn('close','Hủy','textbtn')+'</div>');break;
 case 'wipe':db=fresh();persist();q('#reminder').hidden=true;go('home');toast('Đã xóa dữ liệu.');break;
 case 'help':show(`<h2 id="ptitle">Cách chơi</h2><ol><li><b>Chọn một bạn nhỏ.</b> Chạm một gương mặt, gạt cần đỏ hoặc dùng phím trái và phải. Bỏ qua nếu bạn muốn gắp ngẫu nhiên.</li><li><b>Gắp thẻ.</b> Bấm nút vàng trên máy hoặc “Gắp thẻ ngay”. Chạm lần nữa để mở thẻ luôn. Bạn có thể đổi thẻ bất cứ lúc nào trước khi hoàn thành.</li><li><b>Thử làm trong 1–3 phút.</b> Chọn “Cho mình” hoặc “Cùng đồng nghiệp”, rồi bấm “Đã thực hành” để nhận dấu.</li></ol><p>Thử <b>Đổi vai</b> để nghe một câu chuyện từ hai phía. Mỗi bài tập hoặc câu chuyện có thể đánh thức một món đồ trong <b>Góc bàn</b>.</p><div class="actions">${btn('catch',ic('game')+'Gắp thẻ','primary')}${btn('coverphoto','Xem bìa gốc','textbtn')}</div>`);break;
 case 'coverphoto':show('<h2 id="ptitle">Bìa minh họa</h2><img class="orig" src="assets/cards/5.webp" alt="Bìa Emotional Intelligence">'+btn('help','Cách chơi','secondary'),'center photo');break;
 case 'rem':remDraft=JSON.parse(JSON.stringify(db.rem));reminders();break;
 case 'day':remDraft.days=remDraft.days.includes(i)?remDraft.days.filter(v=>v!==i):remDraft.days.concat(i);reminders();break;
 case 'remove':remDraft.times.splice(i,1);reminders();break;
 case 'add':remDraft.times.push(['16:30','11:30','08:30','13:30','10:30','15:30','12:30','17:30'].find(t=>!remDraft.times.includes(t)));reminders();break;
 case 'setrem':case 'ics':{
 const d=remDraft;
 if((d.enabled||a==='ics')&&(!d.days.length||d.times.some(t=>!/^\d\d:\d\d$/.test(t))))return toast('Chọn ít nhất một ngày và điền đủ giờ.');
 d.times=[...new Set(d.times.filter(Boolean))].sort();if(!d.times.length)d.times=['09:00'];
 if(a==='ics'){downloadCalendar();return}
 db.rem=d;db.snooze=0;persist();close();render();q('#reminder').hidden=true;toast(d.enabled?'Đã bật nhắc khi mở trang.':'Đã tắt nhắc trên trang.');break}
 case 'now':q('#reminder').hidden=true;go('home');draw();break;
 case 'later':db.snooze=Date.now()+600000;persist();q('#reminder').hidden=true;toast('Sẽ nhắc lại sau 10 phút khi trang đang mở.');break;
 case 'dismiss':q('#reminder').hidden=true;break;
 }
}
document.addEventListener('click',handleClick);
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='find'){query=el.value;grid()}
 if(el.dataset.time!=null)remDraft.times[+el.dataset.time]=el.value;
 if(el.id==='enable')remDraft.enabled=el.checked;
});
document.addEventListener('change',async e=>{
 if(e.target.id!=='desktop')return;
 const d=remDraft;d.desktop=false;
 if(e.target.checked){
  try{d.desktop=await Notification.requestPermission()==='granted'}catch{}
  if(d!==remDraft)return;
  if(!d.desktop)toast('Chưa có quyền thông báo. Vẫn có thể nhắc trong trang.');
  d.enabled=true;q("#enable").checked=true;e.target.checked=d.desktop
 }
});
pop.addEventListener('cancel',e=>{e.preventDefault();close()});
pop.addEventListener('click',e=>{if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
window.addEventListener('storage',e=>{if(e.key===key){db=read();if(!pop.open)render()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)reminderTick()});

document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||page!=='home'||e.altKey||e.ctrlKey||e.metaKey)return;
 if(running){if(e.key==='Escape'){e.preventDefault();cancelCatch()}return}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();shiftMood(e.key==='ArrowLeft'?-1:1)}
 if(e.key===' '&&document.activeElement===document.body){e.preventDefault();catchIt()}
});
render();reminderTick();setInterval(reminderTick,12000);



