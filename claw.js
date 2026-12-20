/* Getting Closer • original vector arcade */
const INK='#2c1c46',cream='#fffbea',plushColors=['#ffdc54','#92efad','#cbb0ff','#72cdff','#ff8882'],shade=['#f0a82d','#49c889','#a884ee','#4497ed','#f75b64'];
const bodies=[
 'M50 6C82 4 96 29 94 54Q91 95 49 94Q6 93 6 51Q7 9 50 6Z',
 'M34 19C38-4 65-2 67 19 89 7 100 31 85 45 108 56 94 82 75 74 79 95 55 103 48 85 37 103 12 92 20 72 1 74-3 48 16 43 1 25 19 8 34 19Z',
 'M6 47Q5 11 43 11L58 11Q94 11 94 46L94 61C94 87 80 90 53 90L35 90Q6 90 6 61Z',
 'M42 11Q50 2 58 11C66 23 89 34 91 55Q94 94 50 94 7 95 9 55C10 36 31 25 42 11Z',
 'M44 8Q50 0 56 9L64 20 78 14Q87 12 85 23L82 34 94 39Q101 42 94 49L85 57 93 68Q98 75 89 75L75 76 73 89Q70 97 62 91L51 83 39 94Q32 100 29 90L26 78 12 79Q3 79 9 69L15 58 5 51Q-1 45 8 40L19 36 15 22Q13 14 22 16L35 21Z'
];
const cheeks='<g fill="#ff7994" stroke="none"><ellipse cx="23" cy="56" rx="8" ry="4.5"/><ellipse cx="77" cy="56" rx="8" ry="4.5"/></g>';
function plush(i,key){
 const iris='<g fill="'+INK+'" stroke="none"><ellipse cx="35" cy="44" rx="4.8" ry="7.4"/><ellipse cx="65" cy="44" rx="4.8" ry="7.4"/><g fill="white"><circle cx="33.8" cy="41.3" r="1.5"/><circle cx="63.8" cy="41.3" r="1.5"/></g></g>';
 const ex=[
  '<g class="eyes">'+iris+'</g><path d="M35 56Q47 59 65 56C64 77 37 78 35 56Z" fill="'+INK+'"/><path fill="#ff808e" stroke="none" d="M41 66Q50 60 59 66Q51 74 41 66Z"/>',
  '<path stroke-width="4" d="M27 45q7 9 15 0m16 0q7 9 15 0M42 58q8 10 16 0"/>',
  '<g class="eyes">'+iris+'</g><path stroke-width="4" d="M43 61q7 1 15-1"/>',
  '<path d="M25 43q6 1 12-5m25 0q5 6 12 5M42 70q8-10 17-1"/><g class="eyes" fill="'+INK+'"><ellipse cx="34" cy="53" rx="2.3" ry="3.4"/><ellipse cx="66" cy="53" rx="2.3" ry="3.4"/></g><path d="M71 60q-11 15 0 15 10-1 0-15Z" fill="#dffbff" stroke-width="2.3"/>',
  '<path stroke-width="4.5" d="m28 39 12 9-11 5m43-14-12 9 12 5M36 67l7-6 7 5 7-6 6 5"/><path stroke-width="2.8" d="m64 25 3 3 3-3m-7 10 3-3 4 4"/>'
 ][i];
 return `<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
 <defs><clipPath id="p-${key}"><path d="${bodies[i]}"/></clipPath></defs>
 <path fill="${shade[i]}" d="${bodies[i]}"/>
 <g clip-path="url(#p-${key})"><path transform="translate(-2 -7)" d="${bodies[i]}" fill="${plushColors[i]}" stroke="none"/>
 <path stroke="white" stroke-width="5.5" opacity=".63" d="${['M20 32Q25 22 36 19','M46 13Q52 8 57 14M22 26l4-1','M18 32Q22 20 36 21','M33 32l12-10','M26 28l6 1'][i]}"/>
 <circle cx="18" cy="40" r="2.5" stroke="none" fill="#fff" opacity=".5"/></g>
 <path d="${bodies[i]}" fill="none"/>
 <g class="express">${i!==4?cheeks:''}${ex}</g></g>`
}
function mascot(i,id){return `<svg class="buddy" aria-hidden="true" viewBox="-3 -3 106 106">${plush(i,id)}</svg>`}
const mkStar=(x,y,s,angle=0,fill='#ffdd58')=>`<g transform="translate(${x},${y}) rotate(${angle}) scale(${s})"><path d="M0-27Q4-27 11-10L29-6Q32-4 28 0L16 12 17 29Q17 33 12 30L-1 21 -17 29Q-22 31-20 26L-17 10 -29-4Q-32-9-25-9L-10-11Q-3-27 0-27Z" fill="${fill}" stroke-width="3.5"/></g>`;
const sparkShape=(x,y,s,f='#fff9e7')=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0-24Q3-4 20 0Q3 4 0 24Q-3 4-20 0Q-3-4 0-24Z" fill="${f}" stroke-width="3.6"/></g>`;
const targetX=[158,237,318,399,478],targetY=[377,350,378,346,372];
function cabinet(){
 const toy=(x,y,w,i,deg,k,live=false)=>`<g transform="translate(${x} ${y})" ${live?'id="toy'+i+'" class="liveToy" data-toy="'+i+'"':''}><g transform="rotate(${deg}) scale(${w/100})"><g class="jig" style="--n:${-.75*k}s"><g transform="translate(-50 -50)">${plush(i,'toy'+k)}</g></g></g></g>`;
 const littleLamps=(x,y,n,gap,vert=false)=>Array.from({length:n},(_,i)=>`<circle class="bulb" style="animation-delay:${-i*.18}s" fill="#fff6b0" cx="${x+(vert?0:i*gap)}" cy="${y+(vert?i*gap:0)}" r="5.6" stroke-width="2.3"/>`).join('');
 return `<div class="rig" id="rig">
 <svg viewBox="0 0 650 758" class="crane" xmlns="http://www.w3.org/2000/svg" aria-label="Máy gắp cảm xúc" stroke="${INK}" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
 <defs>
 <linearGradient id="space" x1=".5" x2=".5" y2="1"><stop stop-color="#8478e1"/><stop stop-color="#c1a7ff" offset=".54"/><stop stop-color="#f5cefa" offset="1"/></linearGradient>
 <linearGradient id="pinkbody" x1="0" x2="0" y2="1"><stop stop-color="#ffa3c2"/><stop stop-color="#ff80a1" offset="1"/></linearGradient>
 <linearGradient id="glass" x1="0" y1="0" x2=".9" y2=".5"><stop stop-color="white" stop-opacity=".38"/><stop offset=".65" stop-color="white" stop-opacity=".06"/></linearGradient>
 <clipPath id="screen"><rect x="111" y="166" rx="19" width="416" height="318"/></clipPath>
 <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.9" fill="#533688" stroke="none" opacity=".28"/></pattern>
 <g id="screw"><circle r="6.8" fill="#ffdae3" stroke-width="3.4"/><path d="m-2 2 4-4" stroke-width="2.2"/></g>
 <g id="sidewing"><path fill="#fffbed" d="M311 49Q256 59 227 17 214 18 221 38L231 53Q220 58 238 73L246 77Q236 88 261 95L303 96Z"/><path d="M232 54q15 11 32 12m-17 12 19 3" stroke-width="3.6"/></g>
 </defs>
 <ellipse cx="327" cy="709" rx="285" ry="29" fill="#48378b" opacity=".22" stroke="none"/>
 <g id="cab">
 <g fill="#69538e"><rect x="107" y="657" width="75" height="57" rx="15"/><rect x="453" y="657" width="78" height="57" rx="15"/><path d="M512 710h28q20 0 21-15v-39h-51Z"/></g>
 <path fill="#d65a92" d="m479 83 70 3q35 3 41 39l8 506q0 44-67 59l-62-4Z"/>
 <path fill="url(#dots)" stroke="none" d="m553 222 36-66 7 474-36 35Z"/>
 <path fill="#ff88ac" d="M76 119Q76 82 113 82H519Q560 83 560 128V659Q560 693 527 693H110Q76 693 76 659Z"/>
 <path d="M80 633v21q0 34 35 34h409q32 0 32-32v-16q-4 29-36 29H112q-28 0-32-36Z" fill="#e55e90" stroke="none"/>
 <rect x="86" y="109" width="464" height="396" rx="29" fill="#f7739f" stroke-width="3"/>
 <rect x="99" y="153" width="441" height="342" rx="23" fill="#684475" stroke-width="4"/>
 <g clip-path="url(#screen)">
 <rect x="107" y="152" width="430" height="340" fill="url(#space)"/>
 <path fill="url(#dots)" stroke="none" d="M110 170h420v185H110Z" opacity=".5"/>
 <g stroke="none" opacity=".26" fill="#fff"><path d="M89 337q17-30 45-22c5-43 54-40 61-5q24-6 39 27Z"/><path d="M398 324q20-29 39-20c-4-38 46-50 58-8q28-12 58 28Z"/></g>
 <path fill="#5d4b8c" d="M109 164h420v25H109Z"/><path stroke="#fff4d7" stroke-width="4" d="M113 177h416"/>
 <g fill="#ffe27b" stroke-width="0">
 <path d="M161 211q2 16 14 17-12 3-14 19-3-15-14-19 12-2 14-17M483 235q1 12 12 14-10 2-12 15-2-12-13-15 11-1 13-14"/>
 <path fill="white" d="M189 264q1 10 9 11-8 1-9 12-1-10-9-12 8-1 9-11M434 206q1 11 10 13-9 1-10 13-2-12-11-13 10-2 11-13"/>
 ${[[200,221],[133,295],[386,229],[466,291],[302,303],[416,265],[152,256],[481,213],[216,287]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join('')}</g>
 <g id="pals">
 ${[[123,426,96,2,-13],[193,422,115,3,-23],[296,424,116,4,4],[383,414,102,1,17],[463,426,119,0,-10],[532,415,99,2,-30]].map((v,i)=>toy(...v,i)).join('')}
 ${[0,1,2,3,4].map(i=>toy(targetX[i],targetY[i],108,i,[-15,-11,7,12,14][i],6+i,true)).join('')}
 </g>
 <g id="frontToys">${[[112,480,96,1,4],[168,467,112,4,-10],[258,466,121,0,-9],[352,474,112,3,-11],[423,460,102,2,13],[504,467,112,1,24]].map((v,i)=>toy(...v,11+i)).join('')}</g>
 <g id="clawRack" transform="translate(318 0)">
 <path d="M-25 165h50v17q0 10-10 10h-30q-10 0-10-10Z" fill="#ffcc58"/>
 <path id="tether" d="M0 190V227" stroke-width="13"/><path id="wire" d="M-2 190V227" stroke="#eaefff" stroke-width="4"/>
 <g id="clawArm" transform="translate(0 222)">
 <path d="M-17 3v-13q0-8 7-8h20q7 0 7 8V3Z" fill="#8677bf"/>
 <g id="fingerL"><path fill="#e4efff" d="M-11-3-50 24Q-61 31-57 47L-45 70Q-38 80-36 70L-41 45Q-43 38-38 35L-6 15Z"/>
 <path stroke="#aa9fc9" stroke-width="4" d="M-46 56l-4-14q-2-7 6-12l29-19"/></g>
 <g id="fingerR"><g transform="scale(-1 1)"><path fill="#e4efff" d="M-11-3-50 24Q-61 31-57 47L-45 70Q-38 80-36 70L-41 45Q-43 38-38 35L-6 15Z"/>
 <path stroke="#aa9fc9" stroke-width="4" d="M-46 56l-4-14q-2-7 6-12l29-19"/></g></g>
 <rect x="-27" y="-8" width="54" height="31" rx="11" fill="#ff9eb9"/>
 <circle cy="7" r="9" fill="#ffdb54" stroke-width="3.8"/><circle cx="-2" cy="4" r="3" fill="#fff" stroke="none"/>
 </g></g>
 <path d="M138 142h45L98 358v-113Zm67 0h15L104 451v-40Zm284-8h20L385 486h-27Zm31 0h10L429 486h-17Z" fill="url(#glass)" stroke="none" pointer-events="none"/>
 </g>
 <rect x="110" y="166" width="417" height="318" rx="18" stroke-width="5" pointer-events="none"/>
 <path d="M574 205v249l15-12V202Z" fill="#8562aa" stroke-width="4"/><path d="M580 225v182" stroke="#c7b6ff" stroke-width="4"/>
 <path d="M584 572v77" stroke-width="4" stroke="#ff97bb"/>
 <g class="sign">
 <path d="M78 147 60 116V98Q61 71 85 66Q299 18 525 63q46 10 61 39l7 19q6 40-41 46Z" fill="#d96998"/>
 <path d="M58 108Q55 70 92 63Q301 23 529 62Q569 67 571 106V130Q570 163 536 165H89Q51 163 55 126Z" fill="#ffa6c3"/>
 <path d="M68 102q2-23 28-28 115-22 213-20" stroke="#ffdae0" stroke-width="8"/>
 <path d="M81 117Q80 89 108 85 311 53 520 85q25 4 25 28v8q-1 21-22 21H101Q80 141 81 117Z" fill="#694590" stroke-width="4.8"/>
 <path d="M90 111Q92 91 111 89 307 57 516 89q18 3 22 15-71-22-209-21Q157 83 90 111Z" fill="#43295a" stroke="none"/>
 <g class="led">${littleLamps(96,151,15,31)}${littleLamps(71,99,3,18,true)}${littleLamps(556,99,3,18,true)}</g>
 ${mkStar(120,114,.65,-12)}${mkStar(505,114,.65,13)}
 <text x="312" y="126" text-anchor="middle" fill="#ffd242" style="font:400 44px Cover,sans-serif;letter-spacing:.4px" stroke-width="7" paint-order="stroke">MOOD MACHINE</text>
 <text x="312" y="122" text-anchor="middle" fill="#fff7dd" style="font:400 44px Cover,sans-serif;letter-spacing:.4px" stroke="none">MOOD MACHINE</text>
 </g>
 <g class="crown" transform="translate(0 -11) scale(1 .93)"><use href="#sidewing"/><use href="#sidewing" transform="translate(624 0) scale(-1 1)"/>
 ${mkStar(312,56,1.46,-2)}
 <path d="M299 50v6m25-6v6M304 66q8 9 16 0" stroke-width="4.7"/>
 <path d="M289 62h5m35 0h5" stroke-width="6" stroke="#ff897f"/></g>
 <g id="panelBase">
 <path d="M65 569V540L82 504H558l23 25v28Q579 573 557 584H87Q66 583 65 569Z" fill="#db548d"/>
 <path d="M53 547Q53 536 60 528l19-29h477l17 30q5 7 5 17v14q0 15-15 15H70q-17 0-17-17Z" fill="#f890b7"/>
 <path d="M53 547q0-10 8-20l18-28h477l18 31q9 17-10 17H66Z" fill="#ffccce"/>
 <path d="M70 556h475" stroke="#ffd5d6" stroke-width="5"/>
 <path d="M87 504h454" stroke="#fff2d3" stroke-width="4"/>
 <ellipse cx="192" cy="527" rx="50" ry="12" fill="#5f426f"/>
 <ellipse cx="192" cy="521" rx="34" ry="10" fill="#a4abd9" stroke-width="4"/>
 <g id="lever" transform="rotate(-15 192 523)"><rect x="182" y="461" width="20" height="62" rx="5" fill="#a5b5d8"/><path d="M189 486v29" stroke="#fff" stroke-width="4"/>
 <circle cx="192" cy="454" r="31" fill="#fb4066"/><path d="M168 452a25 25 0 0 1 48-6q-14 24-46 12Z" stroke="none" fill="#ff7084"/><path d="M176 446q3-7 13-9" stroke="#ffefde" stroke-width="7"/></g>
 <g id="push"><ellipse cx="427" cy="525" rx="60" ry="14" fill="#643555"/>
 <g id="keycap"><path d="M376 505q0-12 51-12t51 12v15q0 14-51 14t-51-14Z" fill="#ffa73f"/><ellipse cx="427" cy="505" rx="51" ry="13" fill="#ffe264" stroke-width="4"/><path d="M397 504q9-5 39-5" stroke="#fffee6" stroke-width="5"/></g></g>
 <g fill="#fce3d3" stroke-width="3">${[0,1,2].map(i=>`<circle cx="${285+i*22}" cy="523" r="6" fill="${['#ff7e92','#ffdf4e','#6ee7cb'][i]}"/>`).join('')}</g></g>
 <rect x="183" y="594" width="255" height="76" rx="20" fill="#eb6186" stroke-width="4"/>
 <rect x="194" y="604" width="233" height="54" rx="14" fill="#53385f" stroke-width="4"/>
 <path d="M200 619q1-11 14-11h192q14 0 16 11Z" fill="#341f4d" stroke="none"/>
 <g id="prize" transform="translate(0 0)"><rect x="219" y="618" width="183" height="36" rx="8" fill="#fff6d9" stroke-width="4"/>
 <path stroke="#ff81a7" d="M233 631h38m-38 9h50m61-9h42m-48 9h48" stroke-width="3.2"/>
 <path d="M310 648q-25-16-10-21 6-1 10 6 7-13 15-2 5 6-15 17" fill="#ff6f8c" stroke-width="3"/></g>
 <g stroke-width="5"><path d="M103 625h47m-47 12h47m-47 12h47"/><path d="M480 625h47m-47 12h47m-47 12h47"/></g>
 <use href="#screw" x="100" y="596"/><use href="#screw" x="534" y="596"/><use href="#screw" x="91" y="190"/><use href="#screw" x="550" y="190"/>
 <path d="M87 213v105m0 13v24" stroke="#ffcad6" stroke-width="6"/>
 </g>
 <g class="glints">${sparkShape(39,243,1.26,'#ffdf62')}${sparkShape(30,284,.54)}${sparkShape(619,365,1,'#ffdb54')}${sparkShape(616,322,.63)}${sparkShape(86,560,.9)}${sparkShape(521,91,.57)}</g></svg>
 <button type="button" class="grabGlass" data-act="grabGlass" aria-label="Chọn nhân vật trong máy gắp"></button>
 <button type="button" data-act="lever" class="sLever" aria-label="Gạt cần chọn cảm xúc tiếp theo" title="Gạt cần đổi cảm xúc"></button>
 <button type="button" data-act="catch" class="sPush" aria-label="Bấm nút vàng gắp thẻ" title="Gắp thẻ"></button>
 <button type="button" data-act="slot" class="sSlot" aria-label="Nhận thẻ từ máy"></button>
 </div>`
}
