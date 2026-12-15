(() => {
"use strict";
const $ = id => document.getElementById(id);
const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const POINTS = [10, 6, 3, 1];            // نقاط الإجابة بحسب عدد المحاولات
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("harf-" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("harf-" + k, JSON.stringify(v)); } catch {} }
};

/* ---------- وصل الحروف ---------- */
const ZWJ = "‍";
const joins = c => !!c && !"اأإآدذرزوؤةىء".includes(c);   // هل يتصل الحرف بما بعده؟
const withLetter = (q, l) => q.word.slice(0, q.gap) + l + q.word.slice(q.gap + 1);
function parts(q, l) {
  const pre = q.word.slice(0, q.gap), post = q.word.slice(q.gap + 1);
  const a = joins(pre.at(-1)) ? ZWJ : "", b = post && joins(l) ? ZWJ : "";
  return [pre + a, a + l + b, b + post];
}

/* ---------- الزخرفة ---------- */
let artId = 0;
function shamsa(n, hollow) {
  const id = "g" + artId++;
  const petal = (w, a, b) => { const m = a + (b - a) * .5; return `M0 ${-a}C${-w * .6} ${-a} ${-w} ${-a - (m - a) * .5} ${-w} ${-m}S${-w * .2} ${-b + (b - m) * .4} 0 ${-b}C${w * .2} ${-b + (b - m) * .4} ${w} ${-m - (m - a) * .5} ${w} ${-m}S${w * .6} ${-a} 0 ${-a}Z`; };
  const ring = (k, off, d, at) => Array.from({ length: k }, (_, i) => `<path d="${d}" transform="rotate(${(i + off) * 360 / k})" ${at}/>`).join("");
  const g = `url(#${id})`, w = 640 / n;
  return `<svg viewBox="-200 -200 400 400"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="-160" y1="-180" x2="160" y2="180"><stop stop-color="#fff0b0"/><stop offset=".45" stop-color="#e5b03c"/><stop offset="1" stop-color="#a8690f"/></linearGradient></defs>
  <g class="turn" stroke-linejoin="round">
  ${ring(n * 2, .5, "M0 -168V-196M0 -198m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", `stroke="${g}" stroke-width="1.6" fill="${g}"`)}
  ${ring(n, .5, petal(w * .62, 112, 178), `fill="var(--deep)" stroke="${g}" stroke-width="2"`)}
  ${ring(n, 0, petal(w * .72, 104, 182), `fill="var(--hide)" stroke="${g}" stroke-width="3"`)}
  ${ring(n, 0, petal(w * .3, 126, 164), `fill="${g}"`)}
  <circle r="124" fill="var(--deep)" stroke="${g}" stroke-width="4"/><circle r="116" fill="none" stroke="${g}" stroke-width="1.2"/>
  ${ring(n * 4, 0, "M0 -120m-1.7 0a1.7 1.7 0 1 0 3.4 0a1.7 1.700 0 1 0 -3.4 0", `fill="${g}"`)}
  ${hollow ? "" : ring(n, 0, petal(w * .55, 34, 108), `fill="var(--hide)" stroke="${g}" stroke-width="2.5"`) + ring(n, .5, petal(w * .22, 48, 92), `fill="${g}"`) + `<circle r="26" fill="${g}"/><circle r="15" fill="var(--deep)"/>`}
  </g></svg>`;
}

/* ---------- الصوت ---------- */
let audio, soundOn = store.get("sound", true);
function tone(list, type = "sine", vol = .14) {
  if (!soundOn) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    list.forEach(([f, t, d]) => {
      const o = audio.createOscillator(), g = audio.createGain(), s = audio.currentTime + t;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(vol, s + .015); g.gain.exponentialRampToValueAtTime(.0005, s + d);
      o.connect(g).connect(audio.destination); o.start(s); o.stop(s + d);
    });
  } catch {}
}
const chime = () => tone([[659, 0, .6], [880, .09, .7], [1319, .18, 1.1]]);
const thud = () => tone([[196, 0, .22], [165, .1, .28]], "triangle", .16);

/* ---------- التنقّل ---------- */
function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.hidden = s.id !== id);
  if (id === "home" || id === "levels") delete document.body.dataset.book;
  scrollTo(0, 0);
}
function showLevels() {
  $("books").innerHTML = LEVELS.map((l, i) => {
    const best = store.get("best-" + l.id, 0);
    return `<button class="book" data-book="${i}" data-level="${i}">${shamsa([8, 10, 12][i])}<b>${l.name}</b><span class="t">المستوى ${["الأوّل", "الثاني", "الثالث"][i]}: ${l.title}</span><span class="d">${l.how}</span><span class="m">${l.choices} للاختيار${best ? ` · أفضل نتيجة ${ar(best)}` : ""}</span></button>`;
  }).join("");
  show("levels");
  $("levels").querySelector("h2").focus();
}

/* ---------- اللعب ---------- */
let G, locked = true;
function startLevel(i) {
  G = { level: i, list: shuffle(LEVELS[i].items), at: 0, score: 0, tries: 0, first: 0, log: [] };
  document.body.dataset.book = i;
  $("stageArt").innerHTML = shamsa([8, 10, 12][i], true);
  $("how").textContent = LEVELS[i].how;
  $("points").textContent = ar(0);
  show("play");
  ask();
}
const current = () => G.list[G.at];

function drawWord(q, letter, state) {
  const [a, l, b] = parts(q, letter || q.word[q.gap]);
  const slot = state === "empty" ? `<span class="glyph">&nbsp;</span>` : `<span class="glyph ${state === "full" ? "gold in" : ""}">${l}</span>`;
  $("word").innerHTML = `<span class="bit">${a}</span><span id="slot" class="${state}">${slot}</span><span class="bit">${b}</span>`;
}
function drawClue(q, word, cls) {
  $("clue").innerHTML = q.clue.replace("{}", `<span class="${cls}">${word || "&nbsp;"}</span>`);
}
function ask() {
  const q = current();
  G.tries = 0;
  $("play").classList.remove("won");
  $("lesson").hidden = true; $("tiles").hidden = $("note").hidden = false;
  drawProgress();
  drawWord(q, q.wrong, q.wrong ? "fake" : "empty");
  $("word").setAttribute("role", "img");
  $("word").setAttribute("aria-label", q.wrong ? `الكلمة المكتوبة خطأً: ${withLetter(q, q.wrong)}` : `كلمة ناقصة: ${[...withLetter(q, "؟")].map(c => c === "؟" ? "فراغ" : c).join("، ")}`);
  q.wrong ? drawClue(q, withLetter(q, q.wrong), "bad") : drawClue(q, "", "blank");
  $("tiles").innerHTML = shuffle(q.options).map(o => `<button class="tile" data-l="${o}" aria-label="حرف ${o}">${o}</button>`).join("");
  $("note").textContent = "اسحب الحرف إلى مكانه، أو اضغط عليه.";
  locked = false;
  scrollTo(0, 0);
  $("clue").focus({ preventScroll: true });
}
function drawProgress() {
  $("progress").innerHTML = G.list.map((q, i) => `<li class="${i < G.log.length ? "done" : i === G.at ? "now" : ""}">${i < G.log.length ? q.word[q.gap] : ""}</li>`).join("");
  $("progress").setAttribute("aria-label", `الكلمة ${ar(G.at + 1)} من ${ar(G.list.length)}`);
}

async function choose(tile) {
  if (locked || tile.disabled) return;
  locked = true;
  const q = current(), l = tile.dataset.l;
  await fly(tile);
  if (l === q.word[q.gap]) win(q, tile); else miss(q, tile, l);
}
async function fly(tile) {
  const a = tile.getBoundingClientRect(), s = $("slot").getBoundingClientRect();
  const c = tile.cloneNode(true);
  c.removeAttribute("id"); c.classList.remove("drag"); c.classList.add("fly");
  Object.assign(c.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px", transform: "none", transition: "none" });
  document.body.append(c);
  tile.style.transform = ""; tile.classList.remove("drag"); tile.classList.add("gone");
  const x = s.left + s.width / 2 - a.left - a.width / 2, y = s.top + s.height * .52 - a.top - a.height / 2;
  if (!calm) await c.animate([{ transform: "none" }, { transform: `translate(${x * .55}px,${y * .7 - 40}px) rotate(-8deg) scale(1.1)`, offset: .55 }, { transform: `translate(${x}px,${y}px)` }], { duration: Math.hypot(x, y) < 70 ? 160 : 430, easing: "cubic-bezier(.4,0,.3,1)", fill: "forwards" }).finished.catch(() => {});
  c.remove();
}
function miss(q, tile, l) {
  G.tries++;
  thud();
  tile.classList.remove("gone"); tile.disabled = true;
  const w = $("word"); w.classList.remove("no"); void w.offsetWidth; w.classList.add("no");
  const t = q.twins.find(t => t[0] === l);
  $("note").textContent = t ? `«${t[1]}» كلمةٌ أخرى، معناها: ${t[2]} جرّب حرفًا غيره.` : `حرف «${l}» لا يعطي المعنى المطلوب. جرّب حرفًا غيره.`;
  locked = false;
  $("tiles").querySelector(".tile:not(:disabled)")?.focus({ preventScroll: true });
}
function win(q, tile) {
  const got = POINTS[Math.min(G.tries, POINTS.length - 1)];
  G.score += got; if (!G.tries) G.first++;
  G.log.push({ q, tries: G.tries });
  chime();
  $("points").textContent = ar(G.score);
  $("play").classList.add("won");
  drawWord(q, q.word[q.gap], "full");
  $("word").setAttribute("aria-label", q.full);
  if (q.clue.includes("{}")) drawClue(q, q.word, "ok");
  drawProgress();
  burst($("slot").getBoundingClientRect(), 34);
  $("tiles").hidden = $("note").hidden = true;
  const praise = G.tries === 0 ? "أحسنت! من أوّل محاولة" : G.tries === 1 ? "أحسنت! عاد الحرف إلى مكانه" : "وصلتَ إلى الحرف الصحيح";
  const last = G.at === G.list.length - 1;
  const card = (l, full, about, on) => `<button data-swap="${l}" aria-pressed="${on}"><b>${full}</b><span>${about}</span></button>`;
  const box = $("lesson");
  box.innerHTML = `<h3 role="status">${praise} (+${ar(got)})</h3><p>اضغط على كلمةٍ لترى كيف يغيّر الحرف المعنى:</p>
    <div class="swap">${card(q.word[q.gap], q.full, q.about, true)}${q.twins.map(t => card(t[0], t[1], t[2], false)).join("")}</div>
    <div class="foot"><p>الكلمة ${ar(G.at + 1)} من ${ar(G.list.length)}</p><button id="next" class="primary">${last ? "اعرض النتيجة" : "الكلمة التالية"}</button></div>`;
  box.hidden = false;
  $("next").focus({ preventScroll: true });
  box.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
}
function burst(r, n) {
  if (calm) return;
  const x = r.left + r.width / 2, y = r.top + r.height * .55;
  for (let i = 0; i < n; i++) {
    const f = document.createElement("i"), s = 5 + Math.random() * 10, a = Math.random() * 6.283, d = 70 + Math.random() * 190;
    f.className = "fleck";
    Object.assign(f.style, { left: x + "px", top: y + "px", width: s + "px", height: s + "px", background: ["#fff0b0", "#f0c24b", "#d1962a"][i % 3] });
    document.body.append(f);
    const dx = Math.cos(a) * d, dy = Math.sin(a) * d * .8;
    f.animate([{ transform: "scale(.2)", opacity: 1 }, { transform: `translate(${dx}px,${dy}px) rotate(200deg)`, opacity: 1, offset: .5 }, { transform: `translate(${dx * 1.15}px,${dy + 110}px) rotate(520deg) scale(.3)`, opacity: 0 }], { duration: 1000 + Math.random() * 700, easing: "cubic-bezier(.15,.7,.4,1)" }).onfinish = () => f.remove();
  }
}

/* ---------- السحب والإفلات ---------- */
let drag = null, dragged = false;
const overSlot = t => {
  const s = $("slot").getBoundingClientRect(), r = t.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  return x > s.left - 45 && x < s.right + 45 && y > s.top && y < s.bottom;
};
$("tiles").addEventListener("pointerdown", e => {
  const t = e.target.closest(".tile");
  dragged = false;
  if (!t || t.disabled || locked || e.button || drag) return;
  drag = { t, id: e.pointerId, x: e.clientX, y: e.clientY, on: false };
  t.setPointerCapture(e.pointerId);
});
$("tiles").addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.on && Math.hypot(dx, dy) < 7) return;
  drag.on = true;
  drag.t.classList.add("drag");
  drag.t.style.transform = `translate(${dx}px,${dy}px) scale(1.080) rotate(-3deg)`;
  $("slot").classList.toggle("near", overSlot(drag.t));
});
function drop(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const { t, on } = drag, hit = on && e.type === "pointerup" && overSlot(t);
  drag = null; dragged = on;
  $("slot").classList.remove("near");
  if (hit) choose(t); else { t.classList.remove("drag"); t.style.transform = ""; }
}
$("tiles").addEventListener("pointerup", drop);
$("tiles").addEventListener("pointercancel", drop);
$("tiles").addEventListener("click", e => {
  const t = e.target.closest(".tile");
  if (dragged) { dragged = false; return; }
  if (t) choose(t);
});

$("lesson").addEventListener("click", e => {
  const b = e.target.closest("[data-swap]");
  if (b) {
    $("lesson").querySelectorAll("[data-swap]").forEach(x => x.setAttribute("aria-pressed", x === b));
    drawWord(current(), b.dataset.swap, "full");
    $("word").setAttribute("aria-label", b.querySelector("b").textContent);
    burst($("slot").getBoundingClientRect(), 12);
    tone([[784, 0, .4]], "sine", .08);
  } else if (e.target.closest("#next")) {
    if (++G.at < G.list.length) ask(); else finish();
  }
});

/* ---------- النتائج ---------- */
function finish() {
  const n = G.list.length, max = n * POINTS[0], L = LEVELS[G.level], r = G.score / max;
  const old = store.get("best-" + L.id, 0);
  if (G.score > old) store.set("best-" + L.id, G.score);
  $("endArt").innerHTML = shamsa([8, 10, 12][G.level], true);
  $("endScore").innerHTML = `${ar(G.score)}<small>من ${ar(max)} نقطة</small>`;
  $("endTitle").textContent = r === 1 ? "لم يضع منك حرف!" : r >= .75 ? "عادت الحروف إلى كتابها" : r >= .5 ? "أحسنت، اكتمل الكتاب" : "اكتمل الكتاب، فأعد قراءته";
  $("endText").textContent = `أصبت من أوّل محاولة في ${ar(G.first)} من ${ar(n)}${G.score > old && old ? "، وهذه أفضل نتيجةٍ لك في هذا المستوى" : ""}.`;
  const next = G.level + 1 < LEVELS.length;
  $("endButtons").innerHTML = (next ? `<button class="primary" data-go="${G.level + 1}">المستوى التالي</button>` : "") + `<button class="${next ? "ghost" : "primary"}" data-go="${G.level}">أعد المستوى</button><button class="ghost" data-go="levels">كلّ الكتب</button>`;
  $("review").innerHTML = `<h3>كلماتٌ غيّرها حرف</h3>` + G.log.map(({ q }) => `<div class="review"><p><b>${q.full}</b><span>${q.about}</span></p><p><b>${q.twins[0][1]}</b><span>${q.twins[0][2]}</span></p></div>`).join("");
  show("results");
  $("endTitle").focus({ preventScroll: true });
  tone([[523, 0, .7], [659, .12, .7], [784, .24, .8], [1047, .36, 1.400]]);
  burst($("endScore").getBoundingClientRect(), 60);
}

/* ---------- الأزرار ---------- */
$("start").onclick = showLevels;
$("toHome").onclick = () => show("home");
$("books").onclick = e => { const b = e.target.closest("[data-level]"); if (b) startLevel(+b.dataset.level); };
$("endButtons").onclick = e => { const g = e.target.dataset.go; if (g) g === "levels" ? showLevels() : startLevel(+g); };
$("quit").onclick = () => G.log.length ? $("ask").showModal() : showLevels();
$("stay").onclick = () => $("ask").close();
$("leave").onclick = () => { $("ask").close(); showLevels(); };
const paintSound = () => $("sound").setAttribute("aria-pressed", soundOn);
$("sound").onclick = () => { soundOn = !soundOn; store.set("sound", soundOn); paintSound(); tone([[880, 0, .3]]); };
paintSound();

$("homeArt").innerHTML = shamsa(12, true);
document.querySelectorAll(".corners").forEach(c => c.innerHTML = Array(4).fill(0).map(() => shamsa(10)).join(""));
$("drift").innerHTML = [["ض", 8, 34, 84], ["ق", 84, 30, 92], ["ع", 5, 62, 64], ["ج", 88, 60, 72], ["ش", 19, 14, 56], ["ن", 74, 10, 60], ["ه", 17, 76, 70], ["ك", 77, 78, 66], ["ط", 24, 46, 46], ["م", 71, 46, 48]]
  .map(([l, x, y, s], i) => `<span style="left:${x}%;top:${y}%;--s:clamp(30px,${s / 13}vw,${s}px);--t:${5 + i % 4}s">${l}</span>`).join("");
})();
