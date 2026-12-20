'use strict';
// Keeps the date right for people who leave the page open overnight.
function rollDay(){if(day()!==today&&!pop.open&&!running){today=day();if(page==='home'||page==='journal')render()}}
function go(dest){
 cancelCatch();
 if(pop.open)close();q('#toast').hidden=true;page=dest;filter=-1;query='';render();window.scrollTo(0,0)
}
const cardImage=(id,alt)=>btn('zoom',`<img src="assets/cards/${id}.webp" width="1080" height="1846" alt="${alt}">`,'orig','aria-label="'+alt+'. Chạm để phóng to" aria-pressed="false"');
function snapshot(){if(detail&&q('#note'))detail.note=q('#note').value}
function handleClick(e){
 const el=e.target.closest('button[data-act]');if(!el)return;
 const [a,x,y]=el.dataset.act.split(':'),i=Number(x);
 if(day()!==today&&!pop.open){today=day();render()}
 snapshot();
 if(running){if(['slot','catch','grabGlass'].includes(a)){running.finish();return}if(['lever','mood'].includes(a))return;cancelCatch()}
 switch(a){
 case 'home':case 'role':case 'desk':case 'deck':case 'journal':go(a);break;
 case 'close':close();break;

 case 'mood':selectMood(current().mood===i?null:i);break;
 case 'catch':catchIt();break;
 case 'cast':pickRole(i);break;
 case 'play':storyGame(i);break;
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
 case 'photo':show(`<h2 id="ptitle">${cardById(detail.id).topic}</h2>${cardImage(detail.id,'Thẻ gốc tiếng Anh về '+cardById(detail.id).topic)}${btn('back','Về bài tập','secondary')}`,'center photo');break;
 case 'mode':detail.mode=i;practice();q('[data-act="mode:'+i+'"]',pop).focus({preventScroll:true});break;
 case 'save':{
 const had=db.saved.includes(i);db.saved=had?db.saved.filter(n=>n!==i):db.saved.concat(i);persist();el.setAttribute('aria-pressed',!had);if(page==='deck')grid();toast(had?'Đã bỏ lưu.':'Đã lưu vào Bộ thẻ.');break}
 case 'finish':complete();break;
 case 'edit':detail.locked=false;practice();q('#note').focus();break;
 case 'delete':show('<h2 id="ptitle">Xóa lần thực hành?</h2><p>Ghi chú của lần này cũng sẽ mất.</p><div class="actions">'+btn('erase','Xóa lần này','primary')+btn('back','Giữ lại','textbtn')+'</div>');break;
 case 'erase':delete db.dates[detail.k].logs[detail.id];close();persist();render();break;
 case 'filter':filter=i;document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===el));grid();break;
 case 'clear':query='';filter=-1;render();break;
 case 'privacy':show('<h2 id="ptitle">Dữ liệu của bạn</h2><p>Cảm xúc, thẻ và ghi chú nằm trong bộ nhớ trình duyệt này. Người cùng dùng hồ sơ trình duyệt có thể xem chúng. Dữ liệu không đồng bộ giữa thiết bị.</p><p>Nếu xóa dữ liệu web hoặc đóng cửa sổ riêng tư, bạn có thể mất nhật ký.</p>'+btn('reset','Xóa toàn bộ dữ liệu','secondary'));break;
 case 'reset':show('<h2 id="ptitle">Xóa toàn bộ?</h2><p>Bạn sẽ mất tất cả ghi chú, tiến độ và thẻ đã lưu trong trình duyệt này. Không thể hoàn tác.</p><div class="actions">'+btn('wipe','Xóa vĩnh viễn','primary')+btn('close','Hủy','textbtn')+'</div>');break;
 case 'wipe':db=fresh();persist();go('home');toast('Đã xóa dữ liệu.');break;
 case 'help':show(`<h2 id="ptitle">Cách chơi</h2><ol><li><b>Chọn một bạn nhỏ.</b> Chạm một gương mặt, gạt cần đỏ hoặc dùng phím trái và phải. Bỏ qua nếu bạn muốn gắp ngẫu nhiên.</li><li><b>Gắp thẻ.</b> Bấm nút vàng trên máy hoặc “Gắp thẻ ngay”. Chạm lần nữa để mở thẻ luôn. Bạn có thể đổi thẻ bất cứ lúc nào trước khi hoàn thành.</li><li><b>Thử làm trong 1–3 phút.</b> Chọn “Cho mình” hoặc “Cùng đồng nghiệp”, rồi bấm “Đã thực hành” để nhận dấu.</li></ol><p>Vào <b>Roleplay</b> để nghe một câu chuyện từ hai phía. Mỗi bài tập hoặc câu chuyện có thể đánh thức một món đồ trong <b>Góc bàn</b>.</p><div class="actions">${btn('catch',ic('game')+'Gắp thẻ','primary')}${btn('intro',ic('play',18)+'Xem lại video','textbtn')}${btn('coverphoto','Xem bìa gốc','textbtn')}</div>`);break;
 case 'coverphoto':show('<h2 id="ptitle">Bìa gốc</h2>'+cardImage(5,'Bìa bộ thẻ Emotional Intelligence')+btn('help','Cách chơi','secondary'),'center photo');break;
 case 'zoom':{const big=el.classList.toggle('big');el.setAttribute('aria-pressed',big);break}
 case 'intro':close();playIntro();break;
 }
}
document.addEventListener('click',handleClick);
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='find'){query=el.value;grid()}
});
pop.addEventListener('cancel',e=>{e.preventDefault();close()});
pop.addEventListener('click',e=>{if(e.target===pop){const r=pop.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
window.addEventListener('storage',e=>{if(e.key===key){db=read();if(!pop.open)render()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollDay()});

document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||page!=='home'||e.altKey||e.ctrlKey||e.metaKey)return;
 if(running){if(e.key==='Escape'){e.preventDefault();cancelCatch()}return}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();shiftMood(e.key==='ArrowLeft'?-1:1)}
 if(e.key===' '&&document.activeElement===document.body){e.preventDefault();catchIt()}
});
render();setInterval(rollDay,60000);



