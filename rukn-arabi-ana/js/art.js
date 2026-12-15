// الرسوم: كلها متجهات تُولَّد هنا، وتُستعمل في الصفحة وفي إطار الصور معًا.

const C = { clay: '#a06337', clayD: '#7c4725', clayL: '#cf9a67', gyp: '#fff8ec', wood: '#4a2814', woodD: '#2a1610', red: '#a5172a', yellow: '#e2a52c', teal: '#16808a', ink: '#1d1210' };

const svg = (w, h, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${extra}>${body}</svg>`;
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const range = n => [...Array(n).keys()];

// نقشة السدو: عويرجان ومعيّنات وحبوب
const saduBody = `<path fill="${C.red}" d="M0 0h80v72H0z"/><path fill="${C.ink}" d="M0 0h80v9H0zM0 63h80v9H0z"/>
${range(8).map(i => `<path fill="${C.gyp}" d="M${i * 10} 9h5v5h-5zM${i * 10 + 5} 58h5v5h-5z"/>`).join('')}
<path fill="${C.ink}" d="M0 36 20 16 40 36 20 56zM40 36 60 16 80 36 60 56z"/>
<path fill="${C.gyp}" d="M9 36 20 25 31 36 20 47z"/><path fill="${C.red}" d="M14 36l6-6 6 6-6 6z"/>
<path fill="${C.yellow}" d="M49 36 60 25 71 36 60 47z"/><path fill="${C.ink}" d="M54 36l6-6 6 6-6 6z"/>
<path fill="${C.gyp}" d="M32 16h16l-8 8zM32 56h16l-8-8zM0 16h8l-8 8zM80 16h-8l8 8zM0 56h8l-8-8zM80 56h-8l8-8z"/>`;
const saduTile = svg(80, 72, saduBody, 'width="80" height="72"');

// نجمة ثمانية: الخاتم
const khatam = color => svg(120, 120, `<g fill="none" stroke="${color}" stroke-width="1.6"><path d="M34 34h52v52H34zM60 23.200 96.800 60 60 96.800 23.200 60z"/><path d="M60 23.200V0M60 96.800V120M23.200 60H0M96.800 60H120M34 34 0 0M86 34 120 0M34 86 0 120M86 86l34 34"/><circle cx="60" cy="60" r="13"/></g>`, 'width="120" height="120"');

// شرفات الجدار
const crenel = (wall, cap) => svg(56, 40, `<path fill="${wall}" d="M0 40v-6h8v-9h7v-9h7V8l6-8 6 8v8h7v9h7v9h8v6z"/><path fill="${cap}" d="m22 8 6-8 6 8v5H22z"/>`, 'width="56" height="40"');

const root = document.documentElement.style;
root.setProperty('--sadu', uri(saduTile));
root.setProperty('--khatam', uri(khatam('#2b7a83')));
root.setProperty('--crenel', uri(crenel(C.clay, C.gyp)));
root.setProperty('--crenelL', uri(crenel(C.clayL, C.gyp)));

// أشرطة نقش الباب
const bands = {
  tri: (y, a, b) => range(6).map(i => `<path fill="${i % 2 ? a : b}" d="M${14 + i * 15} ${y + 20}h15l-7.500-18z"/>`).join(''),
  rose: (y, a, b) => [29, 59, 89].map(x => `<circle cx="${x}" cy="${y + 11}" r="11" fill="${a}"/>${range(8).map(k => `<ellipse cx="${x}" cy="${y + 5.5}" rx="2.300" ry="5" fill="${b}" transform="rotate(${k * 45} ${x} ${y + 11})"/>`).join('')}`).join(''),
  dia: (y, a, b) => range(5).map(i => `<path fill="${i % 2 ? a : b}" d="m${23 + i * 18} ${y + 1} 9 10-9 10-9-10z"/><circle cx="${23 + i * 18}" cy="${y + 11}" r="2.500" fill="${C.woodD}"/>`).join(''),
};

// باب نجدي: مصراع واحد من ألواح الأثل
function doorLeaf(i) {
  const order = [['tri', 'rose', 'dia'], ['rose', 'dia', 'tri'], ['dia', 'tri', 'rose'], ['tri', 'dia', 'rose'], ['rose', 'tri', 'dia']][i];
  const paint = [[C.yellow, C.gyp], [C.teal, C.gyp], [C.red, C.yellow], [C.gyp, C.teal], [C.red, C.gyp]][i];
  return svg(118, 190, `<path fill="${C.wood}" d="M0 0h118v190H0z"/>
<path fill="#5d351c" d="M0 0h22v190H0zM47 0h24v190H47zM95 0h23v190H95z"/>
<path stroke="${C.woodD}" stroke-width="1.500" d="M22 0v190M47 0v190M71 0v190M95 0v190"/>
${order.map((k, n) => { const y = 16 + n * 62; return `<path fill="${C.woodD}" d="M4 ${y - 5}h110v32H4z"/><path fill="${paint[0]}" d="M4 ${y - 5}h110v2H4zM4 ${y + 25}h110v2H4z"/>${bands[k](y, ...paint)}`; }).join('')}
<g fill="${C.yellow}">${range(6).map(k => `<circle cx="${12 + k * 18.8}" cy="52" r="2"/><circle cx="${12 + k * 18.8}" cy="116" r="2"/>`).join('')}</g>
<path fill="#8a5a33" d="M6 122h26v9H6z"/><circle cx="19" cy="126" r="7" fill="none" stroke="#c9a15f" stroke-width="2.500"/>
<path fill="#000" opacity=".28" d="M0 0h118v5H0zM0 0h4v190H0z"/>`, 'aria-hidden="true"');
}

const frond = (x, y, dx, dy, c) => {
  const mx = x + dx * .55, my = y + dy - 34, ex = x + dx, ey = y + dy + 26;
  return `<path fill="${c}" d="M${x} ${y}Q${mx} ${my - 14} ${ex} ${ey}Q${mx} ${my + 16} ${x} ${y}z"/>`;
};
const palmTree = (x, y, h, s, trunk, leaf) => `<path fill="${trunk}" d="M${x - 7 * s} ${y}Q${x - 2 * s} ${y - h / 2} ${x - 4 * s} ${y - h}h${9 * s}Q${x + 5 * s} ${y - h / 2} ${x + 8 * s} ${y}z"/>${[[-72, 14], [72, 14], [-60, -22], [60, -22], [-30, -44], [30, -44], [-52, 42], [52, 42]].map(([a, b]) => frond(x, y - h, a * s, b * s, leaf)).join('')}`;

const skyline = () => svg(1600, 240, `<circle cx="1190" cy="120" r="46" fill="#fff3cf"/>
<path fill="#d9a77c" d="M0 240v-62h90v-22h120v30h160v-18h150v40h220v-30h170v18h190v-40h140v28h160v-14h200v70z"/>
${palmTree(120, 250, 130, .8, '#86633f', '#5f8a5d')}${palmTree(700, 250, 120, .75, '#86633f', '#5f8a5d')}
${palmTree(1020, 250, 170, 1, '#6d4a2b', '#2f6b48')}${palmTree(1110, 250, 128, .85, '#6d4a2b', '#3a7a52')}${palmTree(520, 250, 150, .95, '#6d4a2b', '#2f6b48')}
<path fill="${C.clay}" d="M250 240 268 62h134l18 178z"/><path fill="${C.clayD}" d="M372 62h30l18 178h-34z"/>
<path fill="${C.clay}" d="M262 62V48h12V36h12V24l8-12 8 12v12h10v12h14V36h10V24l8-12 8 12v12h10v12h14V36h8V24l8-12 8 12v24h10v14z"/>
<path fill="${C.gyp}" d="m286 24 8-12 8 12v6h-16zM336 24l8-12 8 12v6h-16zM384 24l8-12 8 12v6h-16zM266 78h138l1 7H265z"/>
<g fill="${C.woodD}"><path d="m312 130 12-20 12 20zM342 130l12-20 12 20zM327 158l12-20 12 20z"/></g>`, 'preserveAspectRatio="xMidYMax slice"');

// نخلة الجذور
const palmArt = () => svg(600, 540, `<ellipse cx="300" cy="508" rx="230" ry="20" fill="#e6cfac"/>
<path fill="#8a5a33" d="M268 508Q290 350 282 210h38Q318 350 338 508z"/><path fill="#6a4122" d="M306 210h14Q318 350 338 508h-24Q312 360 306 210z"/>
${range(9).map(i => `<path fill="none" stroke="#5a351a" stroke-width="4" d="M${277 - i * .6} ${236 + i * 28}q24 16 ${47 + i * 1.2} 0"/>`).join('')}
${[[-215, 120], [215, 120], [-245, 20], [245, 20], [-150, -85], [150, -85], [-40, -130], [60, -130], [-130, 190], [130, 190]].map(([a, b], i) => frond(300, 215, a, b, i % 2 ? '#1f6b49' : '#2c8259')).join('')}
<g fill="#c9701f">${[[-44, 26], [-34, 44], [-52, 46], [-40, 62], [44, 26], [34, 44], [52, 46], [40, 62]].map(([a, b]) => `<ellipse cx="${300 + a}" cy="${215 + b}" rx="8" ry="11"/>`).join('')}</g>`, 'aria-hidden="true"');

const dallah = (x, y, s, c = '#d9a441') => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="none" stroke="#9b6a1d" stroke-width="7" d="M13-62q34 2 20 44"/><path fill="${c}" d="M-26 0Q-36-30-16-48l4-18q0-12 12-14 12 2 12 14l4 18Q36-30 26 0zM-9-80 0-104 9-80zM-13-62q-26-10-40 4l8 6q12-8 28 4z"/><circle cy="-107" r="4" fill="${c}"/><path fill="#fff" opacity=".4" d="M-18-8q-8-22 4-36l5 2q-9 16-2 34z"/><path fill="#9b6a1d" d="M-15-50h30v4h-30zM-26-4h52v4h-52z"/></g>`;

const majlisArt = () => svg(1200, 620, `<defs><pattern id="sd" width="80" height="72" patternUnits="userSpaceOnUse">${saduBody}</pattern><linearGradient id="sun" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#fff0c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff0c4" stop-opacity="0"/></linearGradient></defs>
<path fill="#dcab76" d="M0 0h1200v620H0z"/><path fill="#7a4a27" d="M0 0h1200v44H0z"/>
${range(20).map(i => `<circle cx="${30 + i * 60}" cy="44" r="17" fill="#4a2814"/><circle cx="${30 + i * 60}" cy="44" r="9" fill="#8a5a33"/>`).join('')}
<path fill="${C.gyp}" d="M0 76h1200v42H0z"/>${range(30).map(i => `<path fill="#dcab76" d="m${i * 40 + 6} 112 14-28 14 28z"/>`).join('')}
<path fill="#b98350" d="M0 470h1200v150H0z"/><path fill="url(#sd)" d="M400 500h760l40 90H360z"/>
<path fill="${C.gyp}" d="M170 190h320v280H170z"/><path fill="#c48e5a" d="M190 212h132v84H190zM338 212h132v84H338z"/><path fill="#e8dcc6" d="M170 300h320v10H170z"/>
${dallah(225, 296, .66)}${dallah(285, 296, .56, '#c98f2e')}${dallah(378, 296, .66)}${dallah(438, 296, .56, '#c98f2e')}
<path fill="#5b3018" d="M240 470v-70q0-50 90-66 90 16 90 66v70z"/><path fill="#e2571e" d="M285 470q-18-40 22-74 0 22 16 30 4-36 26-52-4 36 22 54 14 18 2 42z"/><path fill="#ffc23d" d="M308 470q-8-24 16-42 2 16 14 20 10 10 2 22z"/><path fill="#3a1f10" d="M276 462h110v10H276z"/>
${dallah(392, 470, .62, '#b97b22')}
<path fill="#efe1c8" d="M150 470h360v22H150z"/>
<g><path fill="#7a4a27" d="M78 560h64l-12-44h-40z"/><path fill="${C.yellow}" d="M72 470h76l-18 46H90z"/><path fill="${C.red}" d="m84 478 10 22 10-22zM116 478l10 22 10-22z"/><path fill="none" stroke="#fff8ec" stroke-width="5" opacity=".7" stroke-linecap="round" d="M104 462q-22-24 2-48t-2-50M122 462q16-20 0-40t4-36"/></g>
<path stroke="#4a2814" stroke-width="4" d="M600 52v116"/><path fill="#c98f2e" d="M582 168h36l12 20h-60z"/><path fill="#ffe39a" d="M572 188h56l-6 66h-44z"/><path fill="#c98f2e" d="M574 254h52l8 12h-68zM597 188h6v66h-6z"/><circle cx="600" cy="224" r="90" fill="#ffe39a" opacity=".22"/>
${[[800, 226], [864, 226], [928, 226], [832, 170], [896, 170]].map(([x, y]) => `<path fill="${C.gyp}" d="m${x - 30} ${y + 8} 30-56 30 56z"/><path fill="#5fb3c6" d="m${x - 18} ${y} 18-36 18 36z"/>`).join('')}
<path fill="url(#sun)" d="M776 226h176L700 590H420z"/>
<path fill="#7d1020" d="M700 394h460v84H700z"/><path fill="url(#sd)" d="M700 360h140v72H700zM860 360h140v72H860zM1020 360h140v72h-140z"/><path fill="${C.red}" d="M690 432h480v42H690z"/><path fill="${C.ink}" d="M690 470h480v8H690z"/>
<ellipse cx="560" cy="546" rx="92" ry="22" fill="#c98f2e"/><ellipse cx="560" cy="541" rx="80" ry="16" fill="#e9c46f"/>${[[520, 540], [562, 548], [602, 538]].map(([x, y]) => `<path fill="#fff" d="M${x - 17} ${y - 26}h34q-2 24-11 28h-12q-9-4-11-28z"/><ellipse cx="${x}" cy="${y - 26}" rx="17" ry="5" fill="#8a5a1c"/><path fill="${C.red}" d="M${x - 15} ${y - 16}h30l-1 4h-28z"/>`).join('')}
<path stroke="#4a2814" stroke-width="11" stroke-linecap="round" d="m742 568 100-62M842 568l-100-62"/><path fill="#fffaf0" d="M792 516q-34-24-72-10l-4-36q42-12 76 10 34-22 76-10l-4 36q-38-14-72 10z"/><path stroke="#8a5a33" stroke-width="2.500" fill="none" d="M792 480v36M730 480q28-6 50 8M732 492q26-6 48 8M854 480q-28-6-50 8M852 492q-26-6-48 8"/>`, 'aria-hidden="true"');

/* إطارات الصور: خلفية متجهة، ومسار النافذة، ومنطقة النص */
const steps = 'M150 330V250h60v-50h60v-50h540v50h60v50h60v630H150z';
const FRAMES = [
  { name: 'باب نجدي', text: C.gyp, sub: '#f3c766', path: steps, edge: C.gyp, art: () => `<path fill="${C.wood}" d="M0 0h1080v1350H0z"/>${range(9).map(i => `<path fill="${i % 2 ? '#5d351c' : C.wood}" d="M${i * 120} 0h120v1350h-120z"/>`).join('')}<path fill="${C.woodD}" d="M0 0h1080v104H0zM0 1246h1080v104H0zM0 0h104v1350H0zM976 0h104v1350H976z"/>
${range(13).map(i => `<path fill="${i % 2 ? C.yellow : C.gyp}" d="M${i * 80 + 20} 88h60l-30-70zM${i * 80 + 20} 1262h60l-30 70z"/>`).join('')}${range(14).map(i => [52, 1028].map(x => `<circle cx="${x}" cy="${156 + i * 80}" r="32" fill="${i % 2 ? C.teal : C.red}"/>${range(8).map(k => `<ellipse cx="${x}" cy="${140 + i * 80}" rx="6" ry="14" fill="${C.gyp}" transform="rotate(${k * 45} ${x} ${156 + i * 80})"/>`).join('')}`).join('')).join('')}<path fill="${C.woodD}" d="M104 930h872v316H104z"/>` },
  { name: 'نسيج السدو', text: C.ink, sub: C.red, path: 'M170 890V480Q170 170 540 170T910 480V890z', edge: C.red, art: () => `<defs><pattern id="p" width="80" height="72" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">${saduBody}</pattern></defs><path fill="${C.gyp}" d="M0 0h1080v1350H0z"/><path fill="url(#p)" d="M0 0h1080v108H0z"/><path transform="translate(0 1242)" fill="url(#p)" d="M0 0h1080v108H0z"/><g transform="rotate(90)"><path fill="url(#p)" d="M0 0h1350v-108H0zM0-972h1350v-108H0z"/></g>` },
  { name: 'مخطوط مذهّب', text: '#12304a', sub: '#8a5a12', path: 'M180 880V440Q180 330 290 300 470 250 540 140 610 250 790 300 900 330 900 440V880z', edge: '#b98a2c', art: () => `<defs><pattern id="k" width="120" height="120" patternUnits="userSpaceOnUse"><g fill="none" stroke="#d8ae52" stroke-width="3"><path d="M34 34h52v52H34zM60 23 97 60 60 97 23 60zM60 23V0M60 97v23M23 60H0M97 60h23M34 34 0 0M86 34l34-34M34 86 0 120M86 86l34 34"/></g></pattern></defs><path fill="#12304a" d="M0 0h1080v1350H0z"/><path fill="url(#k)" d="M0 0h1080v1350H0z"/><path fill="#f5e6c5" stroke="#d8ae52" stroke-width="10" d="M84 84h912v1182H84z"/><path fill="#12304a" d="M120 120h840v790H120z"/><path fill="url(#k)" d="M120 120h840v790H120z"/><path fill="none" stroke="#b98a2c" stroke-width="4" d="M120 940h840v290H120z"/>` },
];
