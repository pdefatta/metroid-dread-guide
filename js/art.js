// Drawings. All original: simple symbols, no game art.
const svg=(p,s=24,v='0 0 24 24')=>`<svg viewBox="${v}" width="${s}" height="${s}" aria-hidden="true">${p}</svg>`;
const line='fill="none" stroke="currentColor" stroke-width="3"';
const TAB={
Next:'<path d="M3 5L11 12 3 19M12 5L20 12 12 19" '+line+'/>',
Map:'<path d="M3 4H11V11H21V20H9V14H3z" fill="none" stroke="currentColor" stroke-width="2.5"/>',
Suit:'<path d="M5 4H19L21 12 12 21 3 12z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M7 11H17" stroke="currentColor" stroke-width="3"/>',
Items:'<path d="M12 2L22 12 12 22 2 12z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 8L16 12 12 16 8 12z" fill="currentColor"/>',
Fights:'<path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 8V16M8 12H16" stroke="currentColor" stroke-width="2.5"/>'};
const NEXT=svg('<path d="M8 4L16 12 8 20" '+line+'/>',20),PREV=svg('<path d="M16 4L8 12 16 20" '+line+'/>',20);
const PLUS=svg('<path d="M12 4V20M4 12H20" '+line+'/>',20),MINUS=svg('<path d="M4 12H20" '+line+'/>',20);
const WHOLE=svg('<path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15" '+line+'/>',20),SHRINK=svg('<path d="M9 3V9H3M21 9H15V3M15 21V15H21M3 15H9V21" '+line+'/>',20);
const BOX=on=>svg(`<path d="M2 2H26V20L20 26H2z" fill="${on?'#d5eaea':'none'}" stroke="#b9d3d7" stroke-width="2"/>${on?'<path d="M7 14L12 19 21 8" fill="none" stroke="#04121a" stroke-width="3.5"/>':''}`,28,'0 0 28 28');
const DOT=on=>svg(`<path d="M9 1L17 9 9 17 1 9z" fill="${on?'#c9211e':'none'}" stroke="${on?'#c9211e':'#7fa5ae'}" stroke-width="2"/>`,18,'0 0 18 18');

// One symbol for each kind of lock. The room maps and "What's in my way?" share them.
const GLYPH={
charge:['#ff9d3c','<circle cx="12" cy="12" r="4.500" fill="currentColor"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
sensor:['#ff6a55','<path d="M2 12Q12 2 22 12 12 22 2 12z" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="currentColor"/>'],
wide:['#ffb84a','<circle cx="12" cy="5" r="2.800" fill="currentColor"/><circle cx="12" cy="12" r="2.800" fill="currentColor"/><circle cx="12" cy="19" r="2.800" fill="currentColor"/>'],
shutter:['#ffd95e','<path d="M3 5L10 12 3 19M21 5L14 12 21 19" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
tri:['#62bdff','<path d="M3 5H21L12 20z" fill="currentColor"/>'],
mesh:['#6edb58','<path d="M4 4H20V20H4zM12 4V20M4 12H20" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
five:['#6edb58','<circle cx="5" cy="5" r="2.700" fill="currentColor"/><circle cx="19" cy="5" r="2.700" fill="currentColor"/><circle cx="12" cy="12" r="2.700" fill="currentColor"/><circle cx="5" cy="19" r="2.700" fill="currentColor"/><circle cx="19" cy="19" r="2.700" fill="currentColor"/>'],
dome:['#6edb58','<path d="M3 19Q3 5 12 5T21 19z" fill="currentColor"/>'],
wave:['#c591f7','<path d="M2 14Q7 2 12 12T22 10" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
growth:['#f57fce','<circle cx="8" cy="8" r="5" fill="currentColor"/><circle cx="16" cy="13" r="5.500" fill="currentColor"/><circle cx="8" cy="18" r="3.500" fill="currentColor"/>'],
bomb:['#ff9ad2','<circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7V17" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
speed:['#ff9d3c','<path d="M4 4L11 12 4 20M13 4L20 12 13 20" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
bolt:['#62bdff','<path d="M14 1L4 14H11L9 23 20 9H13z" fill="currentColor"/>'],
power:['#ffb84a','<path d="M12 1L15 9 23 12 15 15 12 23 9 15 1 12 9 9z" fill="currentColor"/>'],
fall:['#c9d6da','<path d="M3 5H21M12 9V20M7 15L12 20 17 15" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
gap:['#e2f1f2','<path d="M2 5H22" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="16" r="5" fill="currentColor"/>'],
fire:['#ff6a55','<path d="M12 2Q20 10 18 16 16 22 12 22T6 16Q5 12 9 8 10 11 12 11 13 7 12 2z" fill="currentColor"/>'],
scan:['#79cfb9','<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M5 5Q1 12 5 19M19 5Q23 12 19 19" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'],
};
const door=(c,x)=>`<path d="M12 4H44V52H12z" fill="#17384a" stroke="#6d97a2" stroke-width="2"/><path d="M17 9H39V47H17z" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="2"/><g transform="translate(18.4 18.4) scale(.8)" color="${c}">${x}</g>`;
const block=(c,x)=>`<path d="M7 7H49V49H7z" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="2.5"/><g transform="translate(14.8 14.8) scale(1.1)" color="${c}">${x}</g>`;
const DOORS=['charge','sensor','wide','shutter','mesh','dome','wave'];
const SCENE={
magnet:'<path d="M6 6H50V18H6zM6 18H18V50H6z" fill="#2b4a5c"/><path d="M6 20H50M20 20V50" stroke="#53b8ff" stroke-width="5"/>',
gap:'<path d="M4 6H52V34H4zM4 48H52V52H4z" fill="#3c5a6c"/><circle cx="28" cy="41" r="6" fill="#f08a2c"/>',
hot:'<path d="M4 4H52V52H4z" fill="#8c2117"/><path d="M4 36C12 28 18 44 28 36S44 28 52 36V52H4z" fill="#ff7a2e"/>',
ledge:'<path d="M4 46H52V52H4zM34 14H52V22H34z" fill="#3c5a6c"/><path d="M12 42Q16 22 24 28T32 10M26 12L32 9 34 15" fill="none" stroke="#d5eaea" stroke-width="3"/>',
tall:'<path d="M4 4H12V52H4zM44 4H52V52H44z" fill="#3c5a6c"/><path d="M28 48V12M20 20L28 11 36 20" fill="none" stroke="#d5eaea" stroke-width="3.5"/>',
cold:'<path d="M4 4H52V52H4z" fill="#1f2f8c"/><path d="M4 34Q12 28 20 34T36 34 52 34V52H4z" fill="#2a9aa0"/><path d="M28 8V26M20 12L36 22M36 12L20 22" stroke="#d5eaea" stroke-width="3"/>'};
const look=k=>svg(SCENE[k]||(DOORS.includes(k)?door:block)(...GLYPH[k]),52,'0 0 56 56');
