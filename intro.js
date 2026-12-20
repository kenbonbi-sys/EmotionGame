/* Opening video: plays once on the first visit, and again from Cách chơi. Rebuild it with video/build.py. */
function playIntro(first=false){
 const shape=innerWidth/innerHeight<.95?'tall':'wide',box=document.createElement('dialog');
 box.className='intro';box.setAttribute('aria-label','Video mở đầu');
 box.innerHTML=`<video playsinline preload="auto" poster="assets/intro-${shape}.webp" src="assets/intro-${shape}.mp4" aria-label="An chỉ nhắn một chữ Ừ. Trong đầu bạn nổi bão. Bạn gắp một cảm xúc ra xem, đọc thẻ rồi hỏi lại An. Hóa ra An đang đứng trên xe buýt."></video>
 <button type="button" class="introPlay" hidden>${ic('play',44)}<span>Xem video</span></button>
 <div class="introBar"><i></i></div>
 <button type="button" class="introSound"></button><button type="button" class="introSkip" autofocus>Bỏ qua</button>`;
 const video=q('video',box),play=q('.introPlay',box),sound=q('.introSound',box);
 // Browsers only allow a video to start by itself when it is silent.
 video.muted=first;
 const label=()=>sound.textContent=video.muted?'Bật tiếng':'Tắt tiếng';
 const start=()=>video.play().then(()=>play.hidden=true).catch(()=>play.hidden=false);
 let closing=false;
 const leave=()=>{
  if(closing)return;closing=true;
  if(!db.intro){db.intro=true;persist()}
  video.pause();box.classList.add('out');
  setTimeout(()=>{box.close();box.remove();document.body.classList.remove('modal')},less()?0:320)
 };
 label();
 sound.onclick=()=>{video.muted=!video.muted;label()};
 play.onclick=()=>{video.muted=false;label();start()};
 q('.introSkip',box).onclick=leave;
 video.onended=leave;video.onerror=leave;
 video.ontimeupdate=()=>q('.introBar i',box).style.scale=(video.currentTime/(video.duration||20))+' 1';
 box.addEventListener('cancel',e=>{e.preventDefault();leave()});
 document.body.append(box);document.body.classList.add('modal');box.showModal();
 if(first&&less())play.hidden=false;else start();
}
if(!db.intro)playIntro(true);
