(() => {
  'use strict';
  const friends = [
    ['Mầm Mơ','cards',0,'#bde899',[
      'Mình vừa mọc thêm một chiếc lá! Bạn thử vươn vai cùng mình nhé.',
      'Lá bên trái hay lá bên phải xinh hơn? À, mình thích cả hai. Hôm nay bạn có thể thấy hai điều cùng lúc.',
      'Bạn có ghé qua là mình vui rồi. Mình cứ lớn theo nhịp riêng thôi.']],
    ['Cốc Bông','cards',1,'#ffa5aa',[
      'Mình giữ ấm chỗ này cho bạn rồi. Uống một ngụm nước, rồi hẵng trả lời tin nhắn nhé.',
      'Bạn có thể rót đầy mình, còn bạn thì sao? Có điều gì bạn cần lúc này?']],
    ['Đài Tí Tách','stories',1,'#f4b6db',[
      'A lô, bắt được sóng rồi! Thử nghe hết câu chuyện của một người trước khi nghĩ xem mình sẽ nói gì.',
      'Có những lúc mình thích cả khoảng lặng giữa hai bài hát. Bạn muốn im lặng bên ai một lát?']],
    ['Mèo Mướp','days',2,'#ffce78',[
      'Meo! Bạn đã quay lại. Nếu thấy mỏi mắt, thử nhìn ra xa một chút với mình nhé.',
      'Lúc mình cuộn tròn, có khi mình chỉ muốn yên tĩnh. Cảm ơn bạn đã hỏi trước khi ôm.']],
    ['Kim Tí Hon','cards',3,'#a5dffd',[
      'Tích tắc! Bạn có thể xin thêm một phút để nghĩ. Mình canh giờ cho bạn bằng cả hai tay.',
      'Đôi khi câu trả lời hay nhất của mình là “Mình sẽ trả lời bạn sau giờ trưa nhé”.']],
    ['Đèn Đốm','stories',2,'#ffe591',[
      'Tách! Thử soi một góc khác của câu chuyện. Còn điều gì bạn muốn hỏi người ấy?',
      'Mình chỉ chiếu sáng được một góc bàn thôi. Hôm nay bạn muốn tập trung vào điều gì?']],
    ['Sổ Líu Lo','days',5,'#d6c4ff',[
      'Năm ngày ghé chơi, mình đã có một chương nhỏ. Bạn muốn đặt tên cho chương này là gì?',
      'Chừa một dòng trống cho mai nhé. Bạn có thể viết tiếp câu chuyện của mình bất cứ lúc nào.']],
    ['Máy Mây','cards',8,'#99e6d4',[
      'Ting! Tám thẻ đã nằm gọn trong bộ nhớ. Bạn muốn mang bài nào vào cuộc họp kế tiếp?',
      'Mình vừa tắt bớt vài cửa sổ. Bạn muốn gác việc gì lại để có thêm một chút khoảng trống?']]
  ];
  const units = {cards:'thẻ',stories:'tình huống',days:'ngày'};
  const counts = (v={}) => Object.fromEntries(Object.keys(units).map(k => [k,Math.max(0,Math.trunc(Number(v[k]))||0)]));
  function unlocked(input){
    const n=counts(input);
    return friends.filter(([,k,goal])=>n[k]>=goal).map(f=>f[0]);
  }
  const svg=(s,box='0 0 200 190')=>`<svg aria-hidden="true" viewBox="${box}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
  const face=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
    <g class="gd-blink" stroke="none" fill="currentColor"><ellipse cx="-22" rx="4.2" ry="7"/><ellipse cx="22" rx="4.2" ry="7"/></g>
    <path d="M-8 6q8 11 16 0" stroke-width="3.5"/>
    <g fill="#ff837b" stroke="none"><ellipse cx="-33" cy="9" rx="7" ry="4"/><ellipse cx="33" cy="9" rx="7" ry="4"/></g></g>`;
  const heart='<path d="M0 12Q-22 -3 -11 -10Q-4 -14 0 -6Q6 -15 12 -9Q21 -2 0 12Z" fill="#ff6474" stroke-width="3"/>';
  const star='<path d="M0 -15Q2 -2 12 0Q1 3 0 15Q-2 2 -12 0Q-2 -3 0 -15Z" fill="#fff498" stroke-width="2.5"/>';
  const mark=svg('<rect x="6" y="11" width="12" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke-width="2.3"/><path d="M12 15v2" stroke="#fffbee" stroke-width="2.5"/>','0 0 24 24').replace('height="10"','height="10" stroke-width="1.2"');
  const sun=svg('<circle cx="20" cy="20" r="10" fill="#ffd44b"/><path d="M20 2v3m0 30v3M2 20h3m30 0h3M7 7l2.5 2.5m21 21L33 33M7 33l2.5-2.5m21-21L33 7" stroke-width="2.8"/>','0 0 40 40');
  const moon=svg('<path fill="#ffdc62" stroke-width="3" d="M28 5A15 15 0 1 0 35 28Q14 30 28 5Z"/><path stroke="#ffd343" d="M10 5v6m-3-3h6" transform="translate(24)" stroke-width="2.5"/>','0 0 40 40');
  const art=[
    `<g class="gd-leaves">
      <path d="M99 109Q98 78 124 30M103 108Q86 74 59 58M106 114Q121 77 151 77" stroke-width="6"/>
      <path d="M94 77C85 34 41 36 27 44 38 82 66 88 94 77Z" fill="#90d869"/><path d="M53 55Q79 63 92 76" stroke-width="3"/>
      <path d="M108 62Q91 19 146 7Q153 46 108 62Z" fill="#56be87"/><path d="M108 60l22-33" stroke-width="3"/>
      <path d="M115 92Q126 49 175 65Q161 103 115 92Z" fill="#aadc57"/><path d="M116 91q10-9 37-18" stroke-width="3"/>
    </g>
    <path fill="#fb8867" d="M44 107 56 165Q59 176 73 176H127Q142 176 144 165L156 107Z"/>
    <path d="M116 173Q135 163 137 114H154L142 165Q140 173 129 173Z" stroke="none" fill="#e65f57"/>
    <rect x="36" y="93" width="128" height="22" fill="#ffb07c" rx="7"/><path d="M46 101h31" stroke="#ffe7bc" stroke-width="5"/>
    ${face(100,141,.95)}`,
    `<path d="M143 91Q195 75 185 113Q182 140 139 139" fill="none" stroke-width="23"/><path d="M143 91Q195 75 185 113Q182 140 139 139" stroke="#fa8b97" stroke-width="15"/>
    <g class="gd-steam" stroke-width="4"><path d="M57 50q8-10 0-17t2-15M92 42q9-8 1-18t2-16M127 48q8-9 1-15t1-12"/></g>
    <g transform="translate(97 46)"><g class="gd-puff">${heart}</g></g>
    <ellipse cx="99" cy="166" rx="88" ry="15" fill="#f7b9cf"/>
    <path d="M31 73V122Q31 168 82 168H111Q153 168 153 123V73Z" fill="#ff9eaa"/>
    <path d="M135 80V111Q135 154 105 166H114Q151 164 151 119V77Z" fill="#f97a8f" stroke="none"/>
    <ellipse cx="92" cy="72" rx="61" ry="15" fill="#fff5d8"/><ellipse cx="92" cy="75" rx="48" ry="9" fill="#a36343" stroke-width="2.5"/>
    <path d="M57 76q12-6 26-5" stroke="#fff8b7" stroke-width="3"/><path d="M42 96v18" stroke="#ffe0d6" stroke-width="6"/>${face(92,121,1.1)}`,
    `<path d="M45 79 117 14" stroke-width="6"/><circle cx="117" cy="14" r="5" fill="#fecd48"/>
    <path d="M65 65V52Q65 44 72 44H137Q145 44 145 52V65" stroke-width="8"/>
    <rect x="26" y="60" width="163" height="111" rx="19" fill="#de7faa"/><rect x="12" y="60" width="163" height="111" rx="19" fill="#ffa7ce"/>
    <path d="M34 171v6h18v-6m79 0v6h18v-6" fill="#61405d"/>
    <g class="gd-bass"><circle cx="65" cy="116" r="39" fill="#ffdf8d"/><circle cx="65" cy="116" r="30" fill="#665397"/><circle cx="65" cy="116" r="17" fill="#ced0ff"/>${face(65,114,.35)}</g>
    <rect x="116" y="82" width="45" height="23" rx="5" fill="#fdf7dc"/><path d="M125 89v5m9-5v5m16-5v5" stroke-width="2.5"/><path d="M141 86v13" stroke="#ff6146"/>
    <circle cx="138" cy="134" r="19" fill="#ffe3af"/><path d="m138 134 7-8"/>
    <g class="gd-tune" fill="currentColor" stroke-width="3"><path d="M156 31V12L174 9V28M156 18l18-3"/><ellipse cx="152" cy="32" rx="5" ry="4"/><ellipse cx="170" cy="28" rx="5" ry="4"/></g>`,
    `<g class="gd-tail"><path d="M158 132C197 106 155 87 178 57" stroke-width="28"/><path d="M158 132C197 106 155 87 178 57" stroke-width="20" stroke="#ffaf54"/><path d="M168 83 183 81M170 100 184 98"/></g>
    <ellipse cx="99" cy="155" rx="89" ry="26" fill="#bca8ff"/><ellipse cx="108" cy="122" rx="68" ry="39" fill="#ffb058"/><path d="m125 85-6 15m25-8-5 13" stroke-width="7" stroke="#ba5c2e"/>
    <g class="gd-cat"><path d="M22 101 24 53Q25 44 33 49L57 70Q70 66 83 70L106 52Q114 47 115 57L117 98Q138 153 73 153Q2 153 22 101Z" fill="#ffbc5d"/>
    <path d="M33 81V63L46 75M93 76l13-12v16" fill="#ff8295" stroke-width="2.5"/>
    <path d="M62 73 63 81M77 73 76 81" stroke="#bd602d" stroke-width="6"/>
    <path d="M39 107q7 9 16 0m26 0q7 9 16 0M63 120q6 7 10 0 5 7 11 0M69 115h7l-3 4Z" stroke-width="3.5"/>
    <path d="m32 119-20-2m21 9-20 5m92-12 20-3m-20 10 18 5" stroke-width="3"/>
    </g><ellipse cx="48" cy="151" rx="18" ry="10" fill="#fff3d1"/><ellipse class="gd-paw" cx="95" cy="151" rx="18" ry="10" fill="#fff3d1"/>
    <path class="gd-snore" d="M122 62h12l-12 13h12m5-41h18l-18 19h18" stroke-width="4"/>`,
    `<path d="m62 154-13 21h13l13-16m63-5 13 21h-13l-13-16" fill="#9280ce"/>
    <g class="gd-ringer"><path d="M68 56 51 35m81 21 17-21M100 44V24M90 23h20" stroke-width="6"/><path d="M27 61Q12 28 60 15Q77 12 73 30Z" fill="#f58a67"/><path d="M173 61Q188 28 140 15Q123 12 127 30Z" fill="#f58a67"/></g>
    <circle cx="100" cy="101" r="66" fill="#95c8fa"/><circle cx="100" cy="101" r="54" fill="#fff6d7"/>
    <path d="M100 55v6m0 80v6m-46-46h6m80 0h6"/>
    <g class="gd-hand"><path d="M100 100V68m0 32 19-9" stroke-width="5"/></g><circle cx="100" cy="100" r="5" fill="#ff8561" stroke-width="2.5"/>
    ${face(100,124,.65)}`,
    `<path class="gd-beam" stroke="none" fill="#fff791" d="M40 76L5 166Q53 178 116 161L99 65Z"/>
    <path d="m136 159 26-73-55-54" stroke-width="18"/><path d="m136 159 26-73-55-54" stroke-width="10" stroke="#e78d59"/>
    <circle cx="162" cy="86" r="12" fill="#fff0a0"/>
    <path d="M98 163q18-30 61-16 18 5 18 16v10H98Z" fill="#ffc44f"/><path d="M115 146v-6h12v4" fill="#f5796c"/>
    <g class="gd-shade"><path d="m95 25 7-14q2-4 8-2l12 7q5 3 2 8l-8 14" fill="#dc8b48"/>
    <circle class="gd-bulb" cx="62" cy="81" r="21" fill="#fffad2"/>
    <path d="M19 60Q72-11 115 34Q136 54 116 107Z" fill="#ffda5b"/>
    <path d="M16 56 122 103Q123 117 111 114L17 71Q10 66 16 56Z" fill="#ffb247"/>
    <g transform="rotate(23 78 53)">${face(78,53,.82)}</g></g>`,
    `<path d="M16 151Q11 164 23 174H171Q188 162 175 143H21Z" fill="#f48676"/><path d="M35 145H167V165H35Z" fill="#fff5d6"/>
    <path d="M26 111Q11 124 26 145H179V111Z" fill="#7cceab"/><path d="M43 119H179V136H43Z" fill="#fff5d6"/>
    <g class="gd-book"><path d="M49 109V35Q95 8 149 35V109Z" fill="#fff3cd"/><rect x="42" y="33" width="111" height="92" rx="9" fill="#aa97ed"/>
    <g stroke-width="5"><path d="M61 23v20M80 23v20M99 23v20M118 23v20M137 23v20"/></g>
    <path d="M113 125v28l9-8 8 8v-28" fill="#ffcf59"/>${face(96,79,1.1)}
    <path d="M54 106h30" stroke-width="5" stroke="#e5d4ff"/></g>
    <g class="gd-pencil"><path d="m138 118 31-91 15 5-32 91-13 15Z" fill="#ffde6f"/><path d="m169 27 3-9q2-5 9-2l3 1q5 2 3 7l-3 8" fill="#ff8795"/><path d="m138 118 14 5-13 15Z" fill="#ffe0c7"/></g>`,
    `<path d="M87 131V149H138V131" fill="#447e78"/>
    <rect x="37" y="14" width="150" height="123" rx="19" fill="#59b5a0"/>
    <rect x="17" y="14" width="151" height="123" rx="19" fill="#a5e6c8"/>
    <rect x="32" y="29" width="120" height="82" rx="14" fill="#32424e"/>
    <g class="gd-screen" stroke="#aeffdc" stroke-width="7"><path d="M65 58v13m54-13v13M81 83q11 12 22 0"/><path d="m44 48 6-6m-6 18 17-18" stroke-width="3" stroke="#627387"/></g>
    <g transform="translate(92 70) scale(1.9)"><g class="gd-screenheart">${heart}</g></g>
    <path d="M42 123h23" stroke-width="5"/><circle cx="142" cy="123" r="5" fill="#ff945b" stroke-width="2.5"/>
    <path d="M24 149H151L165 171Q166 178 159 178H15Q8 178 10 171Z" fill="#d1ffdb"/>
    <path class="gd-keys" d="M30 157h119m-125 10h126" stroke-width="5" stroke-dasharray="5 10"/>`
  ];
  const pos=[[14,0],[12,1],[38,0],[62,0],[85,0],[61,1],[85,1],[36,1]];
  function room(){
    return `<svg viewBox="0 0 920 465" preserveAspectRatio="none" aria-hidden="true" class="gd-room" stroke="currentColor" stroke-width="3" stroke-linejoin="round">
      <defs>
        <pattern id="gd-paper" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M15 11h8m-4-4v8" fill="none" stroke="var(--gd-pattern)" stroke-width="2"/></pattern>
        <clipPath id="gd-window"><rect x="28" y="-7" width="438" height="339"/></clipPath>
        <pattern id="gd-windows" width="18" height="23" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="7" height="11" rx="2" stroke="none" fill="var(--gd-windowlight)"/></pattern>
      </defs>
      <rect x="0" y="0" width="920" height="465" fill="var(--gd-wall)" stroke="none"/>
      <rect x="0" y="0" width="920" height="465" fill="url(#gd-paper)" stroke="none"/>
      <g clip-path="url(#gd-window)">
        <rect x="28" y="-10" width="438" height="342" fill="var(--gd-sky)"/>
        <circle cx="202" cy="63" r="32" fill="#ffdc59" stroke="none"/>
        <circle cx="216" cy="52" r="29" fill="var(--gd-sky)" stroke="none" class="gd-stars"/>
        <g class="gd-stars" stroke="none" fill="#fff5b8">${[78,135,261,310,352,425].map((x,i)=>`<circle r="3.5" cx="${x}" cy="${[38,13,73,25,50,99][i]}"/>`).join('')}</g>
        <g class="gd-cloud" fill="var(--gd-cloud)" stroke="none"><path d="M-24 99Q-11 72 28 76C25 24 111 23 101 70Q130 56 140 95Z"/><path d="M251 98Q251 71 289 78C296 35 355 48 357 80Q382 76 384 98Z"/></g>
        <path id="gd-city" d="M0 336V154H75V203H128V130H181V266H220V169H281V238H316V152H363V108H437V161H485V336Z" fill="var(--gd-city)" stroke="none"/>
        <path d="M0 336V154H75V203H128V130H181V266H220V169H281V238H316V152H363V108H437V161H485V336Z" fill="url(#gd-windows)" stroke="none"/>
        <rect x="226" y="-12" width="18" height="366" fill="#ffedcf"/>
      </g>
      <path d="M13-5H29V330H13ZM466-5H483V330H466Z" fill="#ffedcf"/>
      <path fill="#ffc17b" d="M-3 204H923V227H-3Z"/>
      <path fill="#e58c55" d="M-5 219H929V227H-5Z" stroke="none"/>
      <g fill="#ffefc5" stroke-width="3"><path d="M61 227H115L61 273Z"/><path d="M859 227H805L859 273Z"/></g>
      <path d="M-4 332H924V449H-4Z" fill="var(--gd-top)"/>
      <path d="M-4 448H924V467H-4Z" fill="#d97f5a"/>
      <path d="M20 359H150M526 346H691M37 435H253M748 433H835M714 412H782M274 346H475" stroke="#a46d4e" opacity=".46" stroke-linecap="round"/>
      <path d="M177 432 211 368H613L695 432Z" fill="var(--gd-pad)" opacity=".85"/>
      <g transform="translate(693 245) rotate(9)"><rect width="65" height="63" fill="#fff5a5"/><path d="M19-6H45V8H19Z" stroke="none" fill="#ff876f"/><g transform="translate(32 33)">${heart}</g></g>
      <g transform="translate(487 262) rotate(-12)"><rect width="67" height="56" fill="#fca3cb"/><circle cx="33" cy="3" r="5" fill="#fff2bc"/><g transform="translate(33 28)">${star}</g></g>
    </svg>`;
  }
  function toy(i,available){
    const [x,y]=pos[i], name=friends[i][0];
    return `<button type="button" class="gd-toy gd-i${i} ${available?'gd-awake':'gd-sleep'}" style="--x:${x}%;--y:${y?'92%':'44.1%'};--wait:-${i*.61}s" data-gd="${i}" aria-label="${name}${available?'':', xem cách mở khóa'}" aria-pressed="false">
      <span class="gd-shadow"></span>
      <span class="gd-drawing">${svg(art[i])}</span>
      ${available?'<span class="gd-pop">'+svg(star,'-16 -16 32 32')+'</span>':'<span class="gd-lock">'+mark+'</span>'}
    </button>`;
  }
  let active=null;
  function open(input={}){
    if(active)return;
    const n=counts(input), names=unlocked(n), put=document.createElement('dialog');
    const triggers={back:input.onExit,practice:input.onPractice,story:input.onStory};
    const by=s=>put.querySelector(s), oldStyle=document.body.style.overflow;
    let playing,clicks=friends.map(()=>0),last=-1;
    active=put;
    put.className='gd-desk';
    put.setAttribute('aria-labelledby','gd-title');
    put.innerHTML=`<div class="gd-head">
      <h2 id="gd-title">Góc bàn tí hon</h2>
      <span class="gd-total" aria-label="Đã mở ${names.length} trong 8 người bạn">${svg(star,'-16 -16 32 32')}${names.length}/8</span>
      <button type="button" class="gd-toggle" aria-label="Bật cảnh đêm" aria-pressed="false">${moon}</button>
      <button type="button" class="gd-close" aria-label="Đóng góc bàn" autofocus>${svg('<path d="m6 6 12 12M18 6 6 18" stroke-width="2.3"/>','0 0 24 24')}</button>
    </div>
    <div class="gd-world">${room()}${[0,2,3,4,1,7,5,6].map(i=>toy(i,names.includes(friends[i][0]))).join('')}</div>
    <div class="gd-foot">
      <div class="gd-face"></div>
      <div class="gd-message" role="status" aria-live="polite"></div>
      <button type="button" class="gd-action"></button>
    </div>`;
    function say(i,initial=false){
      const [name,k,goal,color,messages]=friends[i],ok=n[k]>=goal;
      const pick=by('[data-gd="'+i+'"]');
      if(!initial){
        if(last!==-1){
          const prev=by('[data-gd="'+last+'"]');
          prev.classList.remove('gd-tap');prev.setAttribute('aria-pressed','false');
        }
        last=i;pick.setAttribute('aria-pressed','true');
        void pick.offsetWidth;
        pick.classList.add('gd-tap');
        clearTimeout(playing);playing=setTimeout(()=>pick.classList.remove('gd-tap'),1400);
      }
      let title=name,line,action,label;
      if(initial){
        title=names.length===8?'Đông đủ cả rồi!':'Chào bạn, mình là Mầm Mơ!';
        line=names.length===8?'Chạm vào từng người bạn để nghe hôm nay cả bàn muốn kể gì nhé.':'Chạm vào mình để trò chuyện. Chạm vào ổ khóa để biết cách đón thêm bạn mới.';
      }else if(ok){
        line=messages[clicks[i]++%messages.length];
      }else{
        title=name+' · '+n[k]+'/'+goal+' '+units[k];
        const left=goal-n[k];
        line=k==='days'?'Thực hành thêm '+left+' ngày bất kỳ để gặp mình. Mỗi ngày được tính một lần.':k==='cards'?'Thử thêm '+left+' thẻ khác nhau để đưa mình về bàn nhé.':'Chơi xong thêm '+left+' tình huống mới để mình về chung bàn với bạn.';
        action=k==='stories'?'story':'practice';
        label=k==='stories'?'Chơi tình huống':'Mở bộ thẻ';
      }
      const badge=by('.gd-face'),msg=by('.gd-message'),btn=by('.gd-action');
      badge.style.backgroundColor=color;badge.innerHTML=svg(art[i]);
      msg.innerHTML=`<h3>${title}</h3><p>${line}</p>`;
      btn.hidden=!action;btn.textContent=label||'';btn.dataset.dest=action||'';
      by('.gd-foot').classList.toggle('gd-guide',!!action);
    }
    function leave(which='back'){
      if(!active)return;
      clearTimeout(playing);active=null;
      document.body.style.overflow=oldStyle;
      put.close();put.remove();
      const next=triggers[which]||triggers.back;
      if(typeof next==='function')next();
    }
    put.addEventListener('cancel',e=>{e.preventDefault();leave()});
    put.addEventListener('click',e=>{
      const item=e.target.closest('[data-gd]');
      if(item)return say(Number(item.dataset.gd));
      if(e.target.closest('.gd-toggle')){
        const dark=put.classList.toggle('gd-night');
        const toggle=by('.gd-toggle');toggle.setAttribute('aria-pressed',dark);
        toggle.innerHTML=dark?sun:moon;
      }else if(e.target.closest('.gd-close'))leave();
      else if(e.target.closest('.gd-action'))leave(by('.gd-action').dataset.dest);
      else if(e.target===put){
        const r=put.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)leave();
      }
    });
    say(0,true);
    document.body.append(put);document.body.style.overflow='hidden';put.showModal();
  }
  window.GiftDesk=Object.freeze({open,unlocked});
})();
