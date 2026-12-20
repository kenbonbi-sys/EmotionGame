const icons={
home:'<path d="M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2z"/>',
deck:'<rect x="8.5" y="4" width="12" height="16" rx="2.4" transform="rotate(10 14 12)"/><path d="m5 6-2 .5a2 2 0 0 0-1 2l2.5 12q.4 1.5 2.5 1l3-.7"/>',
path:'<path d="M6 6h10a4 4 0 1 1 0 8H8a3.5 3.5 0 1 0 0 7h8"/><circle cx="5" cy="6" r="2.6" fill="var(--paper)"/><path d="M17 22v-6l5 2-5 2"/>',
journal:'<path d="M12 6Q7 3 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5q-5-2-10 1v14M6 9l2 .4M16 9.4l2-.4"/>',
bell:'<path d="M4 17c-2 0 1.8-2.8 1.8-8.1a6.2 6.2 0 0 1 12.4 0c0 5.3 3.8 8.1 1.8 8.1zM9.5 20.2q2.5 2.5 5 0M12 1v1.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
heart:'<path d="M12 21 4 13C-3 5 7 0 12 7c5-7 15-2 8 6z"/>',
spark:'<path d="M10 4Q11.5 12 18 13 11 14.5 10 22 8.5 14.5 2 13 9 11 10 4Z"/><path d="M19 1v6m-3-3h6M4 3v3M2.5 4.5h3"/>',
help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9a2.85 2.85 0 1 1 4.4 2.25Q12 12 12 14m0 3h.01"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',
check:'<path d="m4 12 5 5L20 6"/>',
shuffle:'<path d="M3 5c9 0 9 14 18 14M3 19q4 0 7-4m4-6q3-4 7-4m-3-3 3 3-3 3m0 8 3 3-3 3"/>',
save:'<path d="M6 3h12q1 0 1 2v16l-7-4-7 4V5q0-2 1-2z"/>',
pic:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 19 5-5 3 3 4-5 5 5"/>',
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
plus:'<path d="M12 4v16M4 12h16"/>',
trash:'<path d="M3 6h18M10 3h4M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
fire:'<path fill="#ff8a50" d="M9 2C15 4 16 8 16 10q2-1 2-3c6 7 2 15-6 15C3 22 1 13 6 9c-.3 1 .4 2 1 2Q11 7 9 2Z"/><path fill="#ffdb58" stroke-width="1.3" d="M12 12c1 3 4 3 3.5 6a3.55 3.55 0 1 1-7 0c0-2.3 2.7-3.2 3.5-6Z"/>',
star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>'
};
const ic=(name,size=22)=>`<svg class="icon ${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const svg=(content,box='0 0 100 100',cls='')=>`<svg aria-hidden="true" class="${cls}" viewBox="${box}" fill="none" stroke="#25221e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
const shape=[
'M49 10C69 7 91 23 91 47S76 89 52 91Q9 92 9 52C7 27 25 11 49 10Z',
'M34 20C35 1 62 1 66 20 82 9 99 30 86 44 105 53 92 79 76 74 81 94 54 102 47 84 38 101 13 90 20 72 0 73-2 47 16 43 3 27 19 9 34 20Z',
'M10 53Q10 15 41 14L60 13Q90 13 91 44L92 61C93 84 75 87 56 87L36 87Q6 86 10 53Z',
'M45 12Q51 5 56 12C67 32 90 40 88 61 86 79 71 91 51 91 27 91 12 78 13 58 14 40 36 24 45 12Z',
'M48 5Q52 3 54 9L63 22 79 14Q84 12 82 19L79 35 94 38Q99 40 94 45L84 56 95 68Q98 72 91 73L74 74 73 90Q72 95 66 91L52 82 40 94Q35 98 33 92L29 78 12 81Q6 81 9 74L16 60 4 52Q0 49 6 45L19 38 14 22Q12 17 19 18L35 23Z'];
const color=['#ffd44e','#a5d89a','#c5afe8','#93c5ee','#ff8c78'];
function face(i){
 const eye='<g fill="#23201f" stroke="none"><ellipse cx="36" cy="44" rx="3.5" ry="6"/><ellipse cx="64" cy="44" rx="3.5" ry="6"/></g>';
 const faces=[
 eye+'<path d="M32 58Q49 81 68 56" stroke-width="4"/><path stroke="#f58c53" stroke-width="6" d="M23 55l4-2m45 0 4 1"/>',
 '<path stroke-width="3.7" d="M27 43q6 9 14 0m17 0q7 8 14-1M41 58q8 9 18 0"/><path stroke="#f29e86" stroke-width="6" d="M25 54h4m41 0h4"/>',
 eye+'<path d="M42 60q7 2 16 0" stroke-width="3.7"/>',
 '<path d="M27 48q6 0 10-5m25 1q4 5 10 5M40 71q8-10 20-1"/><g fill="#242121"><ellipse cx="36" cy="54" rx="2" ry="3"/><ellipse cx="63" cy="54" rx="2" ry="3"/></g><path d="M70 60q-8 12 0 12 7-1 0-12Z" stroke="white" fill="white" stroke-width="1"/>',
 '<path stroke-width="4" d="m29 40 12 8-12 5m42-13-12 8 12 5M36 67l7-6 7 5 7-6 6 5"/>'];
 return svg(`<path fill="${color[i]}" stroke-width="2.8" d="${shape[i]}"/>${faces[i]}`,'0 0 100 100','face f'+i);
}
const sunshine=svg('<path stroke-width="5" d="M49 4v9M17 16l8 9M5 50l11-2m1 36 9-9m25 21V85m32-3-9-9m21-24-9 1M73 24l8-10"/><path fill="#ffcf43" d="M50 21Q77 20 78 49C80 87 22 89 21 52Q20 23 50 21Z"/><path stroke-width="4" d="M39 42v4m20-5v4M38 55q11 14 23-1"/>');
const glint=(fill)=>svg(`<path stroke-width="4.6" fill="${fill}" d="M53 6C56 35 60 41 92 48Q56 54 51 94C44 62 39 58 9 53Q46 45 53 6Z"/>`);
const rays=svg('<path d="m10 69 19-53M41 78q10-15 39-37M54 94l34-6" stroke-width="9"/>');
const swash=svg('<path d="M3 23Q99 1 295 9L282 14 307 17Q157 13 13 32L21 26Z" fill="#ffda53" stroke="none"/><path d="M21 30Q116 10 302 19" stroke="#f9c937" stroke-width="2"/>','0 0 310 36');
const arrow=svg('<path d="M141 8C122 80 39 79 60 43 78 16 118 84 7 81M19 67 5 81l17 10" stroke-width="3.6"/>','0 0 150 96');
const calendar=svg('<rect x="13" y="18" width="74" height="70" rx="10" fill="#26221d"/><rect x="10" y="14" width="74" height="70" rx="10" fill="#fffefa"/><path d="M10 38V24q0-10 10-10h54q10 0 10 10v14Z" fill="#ff9f92"/><path stroke-width="5" d="M28 7v16M49 7v16M69 7v16"/><path fill="#ff8d91" d="M47 73Q18 52 35 48q8-2 12 5 10-12 17-3 6 9-17 23Z" stroke-width="2.6"/>');
const sticker=svg('<path d="M52 8Q55 4 58 11L69 33 92 38Q100 40 94 46L74 63 76 88Q76 95 69 91L48 78 25 89Q18 92 20 84L25 61 8 42Q2 35 11 35L36 32Z" fill="#ffcf45"/><path d="M41 44v6m17-5v6M39 57q10 14 21 1"/>');
function stack(){
 return `<button class="stack" data-act="draw" aria-label="Rút thẻ cảm xúc" type="button">
 <span class="playing pink"><b>MINDFULNESS</b><svg viewBox="0 0 190 260" class="backArt"><path fill="#d34b6e" opacity=".7" d="M61 0H81L85 47 72 51Z"/><path fill="#ee668d" d="M16 42Q88 35 169 43L155 240Q92 248 30 241Z"/><path stroke="#d54e72" stroke-width="5" fill="none" opacity=".46" d="M31 61q14 154 15 109T72 60L80 220M120 100 137 46 121 203"/></svg><small>self-awareness</small></span>
 <span class="playing green"><b>SOCIAL<br>SKILLS</b><svg viewBox="0 0 190 260" class="backArt"><g fill="#69a968"><path d="M99 224Q135-3 81 4T99 224"/><path d="M92 204C10 200-10 43 24 58S91 177 92 204M96 221Q130 3 167 31T96 221"/><path d="M64 260Q83 117 156 61M84 259 37 94" stroke="#478255" fill="none" stroke-width="3"/></g></svg><small>social skills</small></span>
 <span class="playing cover"><b>EMOTIONAL<br>INTELLIGENCE</b><img draggable="false" alt="" src="assets/cover.webp"><small>motivation</small></span>
 <span class="gleam g1">${glint('#ffd348')}</span><span class="gleam g2">${glint('#fff7e1')}</span><span class="gleam g3">${glint('#ff9d9b')}</span><span class="rays">${rays}</span><span class="scribble">${arrow}Lật mình nhé!</span></button>`
}

