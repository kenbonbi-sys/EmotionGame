'use strict';
function rollDay(){if(day()!==today&&!pop.open&&!running){today=day();if(page==='home'||page==='journal')render()}}
function closeLayers(){leaving=true;sceneOpen()?.close();if(pop.open)close();q('dialog.intro .introSkip')?.click();leaving=false}
function go(dest,push=true){
 cancelCatch();closeLayers();
 q('#toast').hidden=true;page=dest;filter=-1;query='';render();window.scrollTo(0,0);
 const hash=dest==='home'?'':'#'+dest,url=hash||location.pathname+location.search;
 if(history.state?.layer)history.replaceState(null,'',url);
 else if(push&&location.hash!==hash)history.pushState(null,'',url)
}
window.addEventListener('popstate',()=>{
 if(backing){backing=false;if(layerOpen())pushLayer();return}
 if(layerOpen()){closeLayers();return}
 if(history.state?.layer)history.replaceState(null,'',location.href);
 const p=pageOf(location.hash);if(p!==page)go(p,false)
});
const cardImage=(id,alt)=>btn('zoom',`<img src="assets/cards/${id}.webp" width="1080" height="1846" alt="${alt}">`,'orig','aria-label="'+alt+'. Chạm để phóng to"');
function snapshot(){if(detail&&q('#note'))detail.note=q('#note').value}
function handleClick(e){
 const el=e.target.closest('button[data-act]');if(!el)return;
 const [a,x,y]=el.dataset.act.split(':'),i=Number(x);
 if(day()!==today&&!pop.open){today=day();render()}
 snapshot();
 if(running){if(['slot','catch','grabGlass'].includes(a)){running.finish();return}if(['lever','mood'].includes(a))return;cancelCatch()}
 switch(a){
 case 'home':case 'role':case 'desk':case 'deck':case 'journal':go(a);break;
 case 'gift':openGift(x);break;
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
 case 'replace':detail.note='';catchIt(true);break;
 case 'breathe':rest();break;
 case 'resumeRest':pauseRest();break;
 case 'random':openCard(choose(db,today));break;
 case 'log':openCard(+y,x);break;
 case 'card':openCard(i);break;
 case 'back':practice();break;
 case 'photo':show(`<h2 id="ptitle">${cardById(detail.id).topic}</h2>${cardImage(detail.id,'Thẻ gốc tiếng Anh về '+cardById(detail.id).topic)}${btn('back','Về thẻ','secondary')}`,'center photo');break;
 case 'mode':detail.mode=i;practice();q('[data-act="mode:'+i+'"]',pop).focus({preventScroll:true});break;
 case 'save':{
 const had=db.saved.includes(i);db.saved=had?db.saved.filter(n=>n!==i):db.saved.concat(i);persist();el.setAttribute('aria-pressed',!had);if(page==='deck')grid();toast(had?'Đã bỏ lưu.':'Đã lưu vào Bộ thẻ.');break}
 case 'finish':complete();break;
 case 'edit':detail.locked=false;practice();q('#note').focus();break;
 case 'delete':show('<h2 id="ptitle">Xóa lần thực hành?</h2><p>Ghi chú của lần này cũng sẽ mất.</p><div class="actions">'+btn('back','Giữ lại','primary')+btn('erase','Xóa lần này','secondary danger')+'</div>');break;
 case 'erase':delete db.dates[detail.k].logs[detail.id];delete drafts[detail.k+':'+detail.id];persist();render();close();toast('Đã xóa lần thực hành.');break;
 case 'filter':filter=i;document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===el));grid();break;
 case 'clear':query='';filter=-1;render();break;
 case 'privacy':show('<h2 id="ptitle">Dữ liệu của bạn</h2><p>Cảm xúc, thẻ và ghi chú nằm trong bộ nhớ trình duyệt này. Ai dùng chung hồ sơ trình duyệt này cũng xem được. Dữ liệu không đồng bộ giữa các thiết bị.</p><p>Nếu xóa dữ liệu web hoặc đóng cửa sổ riêng tư, bạn có thể mất nhật ký.</p>'+btn('reset','Xóa toàn bộ dữ liệu','secondary'));break;
 case 'reset':show('<h2 id="ptitle">Xóa toàn bộ?</h2><p>Bạn sẽ mất tất cả ghi chú, tiến độ và thẻ đã lưu trong trình duyệt này. Không thể hoàn tác.</p><div class="actions">'+btn('close','Hủy','primary')+btn('wipe','Xóa vĩnh viễn','secondary danger')+'</div>');break;
 case 'wipe':db=fresh();drafts={};persist();go('home');toast('Đã xóa dữ liệu.');break;
 case 'help':show(`<h2 id="ptitle">Cách chơi</h2><ol><li><b>Chọn cảm xúc.</b> Chạm một gương mặt, gạt cần đỏ hoặc dùng phím trái và phải. Bỏ qua nếu bạn muốn gắp ngẫu nhiên.</li><li><b>Gắp thẻ.</b> Bấm nút vàng trên máy hoặc “Gắp thẻ ngay”. Chạm lần nữa để mở thẻ luôn. Bạn có thể đổi thẻ bất cứ lúc nào trước khi bấm “Đã thực hành”.</li><li><b>Thử làm trong 1 đến 3 phút.</b> Chọn “Cho mình” hoặc “Cùng đồng nghiệp”, rồi bấm “Đã thực hành” để nhận dấu.</li><li><b>Giữ chuỗi ${GOAL_WEEKS} tuần.</b> Mỗi tuần thực hành ít nhất một thẻ là chuỗi được nối thêm một tuần. Bỏ trống một tuần thì chuỗi bắt đầu lại. Tuần tính từ thứ hai đến chủ nhật.</li></ol><p>Vào <b>Roleplay</b> để xem một tình huống từ hai phía. Càng thực hành nhiều thẻ, chơi nhiều tình huống và quay lại nhiều tuần, càng nhiều người bạn trong <b>Góc bàn</b> thức dậy.</p><div class="actions">${btn('catch',ic('game')+'Gắp thẻ','primary')}${btn('intro',ic('play',18)+'Xem lại video','textbtn')}${btn('coverphoto','Xem bìa gốc','textbtn')}</div>`);break;
 case 'coverphoto':show('<h2 id="ptitle">Bìa gốc</h2>'+cardImage(5,'Bìa bộ thẻ Emotional Intelligence')+btn('help','Cách chơi','secondary'),'center photo');break;
 case 'zoom':{const big=el.classList.toggle('big');el.setAttribute('aria-label',el.getAttribute('aria-label').replace(big?'phóng to':'thu nhỏ',big?'thu nhỏ':'phóng to'));break}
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
const prefetch=()=>(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>GiftDesk.warm().catch(()=>{}));
const intro=q('dialog.intro[open]');
if(intro)intro.addEventListener('close',prefetch,{once:true});else prefetch();



