{
const $ = id => document.getElementById(id);
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const press = (box, i) => [...box.querySelectorAll('button')].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
// مجموعة أزرار يُختار منها واحد
const picker = (box, names, pick) => {
  box.innerHTML = names.map(n => `<button type="button">${n}</button>`).join('');
  [...box.children].forEach((b, i) => b.onclick = () => { press(box, i); pick(i); });
  box.children[0].click();
};

/* البهو */
$('skyline').innerHTML = skyline();
$('furjat').innerHTML = svg(900, 30, range(30).map(i => `<path fill="${C.woodD}" d="m${i * 30 + 4} 30 11-26 11 26z"/>`).join(''), 'width="100%" height="30" preserveAspectRatio="xMidYMid slice"');
$('doors').innerHTML = HALLS.map((h, i) => `<a class="door" href="#${h.id}"><b>${h.name}</b><span class="jamb"><i aria-hidden="true">${h.no}</i><span class="leaf">${doorLeaf(i)}</span></span></a>`).join('');
document.querySelectorAll('.door').forEach(d => d.onclick = e => {
  if (calm || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  d.classList.add('open');
  setTimeout(() => { location.hash = d.hash; setTimeout(() => d.classList.remove('open'), 900); }, 520);
});
const links = [...document.querySelectorAll('nav a')];
const places = links.map(a => document.querySelector(a.hash));
let here = -1;
const track = () => {
  const now = places.findLastIndex(p => p.getBoundingClientRect().top < innerHeight * .4);
  if (now === here || now < 0) return;
  here = now;
  links.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const nav = links[0].parentNode, r = links[now].getBoundingClientRect();
  nav.scrollLeft += r.left + r.width / 2 - innerWidth / 2;
};
addEventListener('scroll', track, { passive: true });
track();

/* الجذور */
const spots = [[17, 49], [20, 25], [40, 7], [64, 7], [82, 25], [84, 49]];
picker($('roots'), ROOTS.map(r => r.root), i => {
  const r = ROOTS[i];
  $('palm').innerHTML = palmArt() + r.words.map(([w], n) => `<button type="button" style="left:${spots[5 - n][0]}%;top:${spots[5 - n][1]}%">${w}</button>`).join('') + `<strong>${r.root}</strong>`;
  const show = n => {
    press($('palm'), n);
    $('rootNote').innerHTML = `<b>${r.words[n][0]}</b>${r.words[n][1]}<br>الجذر «${r.root}» ${r.sense}.`;
  };
  $('palm').querySelectorAll('button').forEach((b, n) => b.onclick = () => show(n));
  show(0);
});

let verse = 0;
const showVerse = () => { const [a, b, by] = VERSES[verse]; $('verse').innerHTML = `<span>${a}</span><span>${b}</span><cite>${by}</cite>`; };
$('nextVerse').onclick = () => { verse = (verse + 1) % VERSES.length; showVerse(); };
showVerse();
$('figures').innerHTML = FIGURES.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('');

/* الحروف */
picker($('alphabet'), LETTERS.map(l => l[0]), i => {
  const [c, name, word, text] = LETTERS[i], alone = 'ادذرزو'.includes(c), shown = c === 'ه' ? 'هـ' : c;
  $('glyph').textContent = shown;
  const forms = [['منفردًا', c], ['أول الكلمة', alone ? c : c + 'ـ'], ['وسطها', alone ? 'ـ' + c : 'ـ' + c + 'ـ'], ['آخرها', 'ـ' + c]];
  $('letterInfo').innerHTML = `<h3>${name}</h3><div class="forms">${forms.map(([l, f]) => `<div><b>${f}</b><span>${l}</span></div>`).join('')}</div>
${alone ? '<p>حرفٌ لا يتّصل بما بعده.</p>' : ''}<p class="w">${word}</p><p>${text}</p>`;
});
$('alphabet').children[14].click();
picker($('fonts'), FONTS.map(f => f.name), i => {
  $('glyph').style.fontFamily = `"${FONTS[i].family}",Amiri,serif`;
  $('fontNote').textContent = FONTS[i].note + ' والمعروض هنا خطٌّ رقميٌّ يحاكيه.';
});

/* التاريخ */
const leaves = $('leaves');
leaves.innerHTML = LEAVES.map(l => `<article class="leafp"><div class="art" aria-hidden="true">${l.art}</div><time>${l.date}</time><h3>${l.title}</h3><p>${l.text}</p><details><summary>في الحاشية</summary><p>${l.more}</p></details></article>`).join('');
const offset = n => leaves.children[0].getBoundingClientRect().right - leaves.children[n].getBoundingClientRect().right;
const atEnd = () => Math.abs(leaves.scrollLeft) >= leaves.scrollWidth - leaves.clientWidth - 4;
const current = () => { const x = Math.abs(leaves.scrollLeft); return range(LEAVES.length).reduce((a, b) => Math.abs(offset(b) - x) < Math.abs(offset(a) - x) ? b : a); };
const mark = () => {
  const n = current(), end = atEnd();
  $('leafNo').textContent = end ? `حتى الورقة ${ar(LEAVES.length)}` : `الورقة ${ar(n + 1)} من ${ar(LEAVES.length)}`;
  $('prevLeaf').disabled = n === 0;
  $('nextLeaf').disabled = end;
};
const turn = d => leaves.scrollTo({ left: -offset(Math.max(0, Math.min(LEAVES.length - 1, current() + d))), behavior: calm ? 'auto' : 'smooth' });
$('prevLeaf').onclick = () => turn(-1);
$('nextLeaf').onclick = () => turn(1);
leaves.onkeydown = e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); turn(d); } };
leaves.onscroll = mark;
addEventListener('resize', mark);
mark();
picker($('steps'), STEPS.map(s => s[0]), i => { $('sample').textContent = STEPS[i][1]; $('stepNote').textContent = STEPS[i][2]; });

/* في حياتنا */
$('majlis').innerHTML = majlisArt() + THINGS.map(t => `<button type="button" style="left:${t.x}%;top:${t.y}%">${t.word}</button>`).join('');
const showThing = i => { press($('majlis'), i); $('thing').innerHTML = `<b>${THINGS[i].word}</b><p>${THINGS[i].text}</p>`; };
$('majlis').querySelectorAll('button').forEach((b, i) => b.onclick = () => showThing(i));
showThing(5);
$('swaps').innerHTML = SWAPS.map(s => `<button type="button" aria-pressed="false">${s[0]}</button>`).join('');
const flip = (b, i) => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = SWAPS[i][+on]; };
[...$('swaps').children].forEach((b, i) => b.onclick = () => flip(b, i));
flip($('swaps').children[0], 0);
$('travel').innerHTML = TRAVEL.map(([w, a, b]) => `<li><b>${w}</b><span>${a}</span><span>${b}</span></li>`).join('');

/* الرسائل */
const KEY = 'rukn-arabi-messages';
let mine = [];
try { mine = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(mine)); return true; } catch { return false; } };
const note = (m, own) => {
  const el = document.createElement('article'), p = document.createElement('p'), who = document.createElement('span');
  const c = THREADS[m.color] ? m.color : 0;
  el.className = 'note';
  el.style.setProperty('--c', THREADS[c][1]);
  el.style.setProperty('--t', c === 1 || c === 2 ? C.ink : '#fff');
  p.textContent = m.text;
  who.textContent = m.who || 'زائر الركن';
  el.append(p, who);
  if (own) {
    const b = document.createElement('button');
    b.textContent = 'إزالة';
    b.setAttribute('aria-label', 'إزالة الرسالة: ' + m.text);
    b.onclick = () => { mine = mine.filter(x => x !== m); store(); $('wallNote').textContent = 'أُزيلت الرسالة.'; wall(); };
    el.append(b);
  }
  return el;
};
const wall = () => $('wall').replaceChildren(...mine.map(m => note(m, true)), ...WALL.map(m => note(m)));
$('threads').insertAdjacentHTML('beforeend', THREADS.map(([n, c], i) => `<label><input type="radio" name="thread" value="${i}" style="--c:${c}" ${i ? '' : 'checked'}>${n}</label>`).join(''));
$('write').onsubmit = e => {
  e.preventDefault();
  const text = $('msg').value.trim();
  if (!text) { $('wallNote').textContent = 'الرسالة فارغة، وكلمةٌ واحدةٌ تكفي.'; $('msg').focus(); return; }
  mine.unshift({ text, who: $('who').value.trim(), color: +document.querySelector('[name=thread]:checked').value });
  $('wallNote').textContent = store() ? 'عُلّقت الرسالة على الجدار، وحُفظت في هذا الجهاز.' : 'عُلّقت الرسالة، لكنها ستزول بإغلاق الصفحة لأن المتصفّح يمنع الحفظ.';
  $('msg').value = $('who').value = '';
  $('wall').scrollTop = 0;
  wall();
};
wall();

/* إطار الصور */
const card = $('card'), g = card.getContext('2d');
const back = FRAMES.map(f => { const im = new Image(); im.onload = () => draw(); im.src = 'data:image/svg+xml,' + encodeURIComponent(svg(1080, 1350, f.art(), 'width="1080" height="1350"')); return im; });
const box = { x: 150, y: 140, w: 780, h: 750 };
let frame = 0, photo = null, zoom = 1, px = 0, py = 0;
const fit = (text, size, maxW, maxLines) => {
  for (; ; size -= 4) {
    g.font = `700 ${size}px Amiri, serif`;
    const lines = [''];
    for (const w of text.split(/\s+/).filter(Boolean)) {
      const t = (lines.at(-1) + ' ' + w).trim();
      if (!lines.at(-1) || g.measureText(t).width <= maxW) lines[lines.length - 1] = t; else lines.push(w);
    }
    if (size <= 28 || (lines.length <= maxLines && lines.every(l => g.measureText(l).width <= maxW))) return { lines, size };
  }
};
function draw() {
  const f = FRAMES[frame], win = new Path2D(f.path);
  g.clearRect(0, 0, 1080, 1350);
  if (back[frame].complete) g.drawImage(back[frame], 0, 0, 1080, 1350);
  g.save();
  g.clip(win);
  g.fillStyle = '#e9d3ac';
  g.fillRect(box.x, 0, box.w, 1000);
  g.direction = 'rtl';
  g.textAlign = 'center';
  if (photo) {
    const s = Math.max(box.w / photo.width, box.h / photo.height) * zoom, w = photo.width * s, h = photo.height * s;
    const mx = (w - box.w) / 2, my = (h - box.h) / 2;
    px = Math.max(-mx, Math.min(mx, px));
    py = Math.max(-my, Math.min(my, py));
    g.drawImage(photo, 540 - w / 2 + px, box.y + box.h / 2 - h / 2 + py, w, h);
  } else {
    g.fillStyle = '#a06337';
    g.font = '700 380px Amiri, serif';
    g.fillText('ض', 540, 620);
    g.font = '700 38px Almarai, sans-serif';
    g.fillText('هنا مكان الصورة', 540, 830);
  }
  g.restore();
  g.lineWidth = 12;
  g.strokeStyle = f.edge;
  g.stroke(win);
  g.direction = 'rtl';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const name = $('name').value.trim(), { lines, size } = fit($('text').value, 82, 780, 2);
  const mid = name ? 1045 : 1080, lh = size * 1.45;
  g.fillStyle = f.text;
  lines.forEach((l, i) => g.fillText(l, 540, mid + (i - (lines.length - 1) / 2) * lh));
  g.fillStyle = f.sub;
  if (name) { g.font = '700 38px Almarai, sans-serif'; g.fillText(name, 540, 1168, 780); }
  g.font = '700 30px "El Messiri", sans-serif';
  g.fillText('ركن عربي أنا', 540, 1214);
  g.textBaseline = 'alphabetic';
}
const say = t => $('photoNote').textContent = t;
const setPhoto = im => { photo = im; zoom = 1; px = py = 0; $('zoom').value = 1; $('zoomRow').hidden = false; card.classList.add('move'); say(''); draw(); };
const load = file => {
  if (!file) return;
  const im = new Image(), url = URL.createObjectURL(file);
  im.onload = () => { setPhoto(im); URL.revokeObjectURL(url); };
  im.onerror = () => { URL.revokeObjectURL(url); say('تعذّر فتح هذا الملف. تصلح الصور بصيغتي بي إن جي وجي بي جي.'); };
  im.src = url;
};
$('studio').onsubmit = e => e.preventDefault();
$('file').onchange = e => { load(e.target.files[0]); e.target.value = ''; };
card.ondragover = e => { e.preventDefault(); card.classList.add('drop'); };
card.ondragleave = () => card.classList.remove('drop');
card.ondrop = e => { e.preventDefault(); card.classList.remove('drop'); load(e.dataTransfer.files[0]); };
$('zoom').oninput = e => { zoom = +e.target.value; draw(); };
let from = null;
card.onpointerdown = e => { if (!photo) return; card.setPointerCapture(e.pointerId); from = [e.clientX, e.clientY, px, py]; };
card.onpointermove = e => { if (!from) return; const k = 1080 / card.clientWidth; px = from[2] + (e.clientX - from[0]) * k; py = from[3] + (e.clientY - from[1]) * k; draw(); };
card.onpointerup = card.onpointercancel = () => from = null;
$('text').value = IDEAS[0];
$('text').oninput = $('name').oninput = draw;
$('ideas').innerHTML = IDEAS.map(t => `<button type="button">${t}</button>`).join('');
[...$('ideas').children].forEach((b, i) => b.onclick = () => { $('text').value = IDEAS[i]; draw(); });
picker($('frames'), FRAMES.map(f => f.name), i => { frame = i; draw(); });
// الخطوط لا تُرسم على اللوحة إلا بعد تحميلها
const ready = Promise.allSettled(['700 40px Amiri', '700 40px Almarai', '700 40px "El Messiri"'].map(f => document.fonts.load(f, 'ضاد عربي'))).then(draw);

$('save').onclick = async () => {
  await ready;
  card.toBlob(b => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'ركن-عربي-أنا.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }, 'image/png');
};
$('print').onclick = async () => { await ready; $('paper').src = card.toDataURL('image/png'); await $('paper').decode(); print(); };

let stream = null;
const stop = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
$('camera').onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 } } });
    $('video').srcObject = stream;
    $('shot').showModal();
  } catch { say('تعذّر فتح الكاميرا. يلزم السماح بها في المتصفّح، أو اختيار صورةٍ من الجهاز.'); }
};
$('snap').onclick = () => {
  const v = $('video');
  if (!v.videoWidth) return;
  const c = document.createElement('canvas');
  c.width = v.videoWidth; c.height = v.videoHeight;
  const x = c.getContext('2d');
  x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(v, 0, 0);
  setPhoto(c);
  $('shot').close();
};
$('closeShot').onclick = () => $('shot').close();
$('shot').onclose = stop;
}
