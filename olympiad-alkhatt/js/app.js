const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const styleOf = id => STYLES.find(s => s.id === id);

/* ---------- القاعات ---------- */
const figure = a => `<figure>
  <div class="frame"><button class="zoom" data-src="${a.src}" aria-label="تكبير الصورة"><img src="${a.src}" width="${a.w}" height="${a.h}" alt="${esc(a.alt)}"></button></div>
  <figcaption><span class="tag" data-k="a"></span> ${a.cap}${a.read ? ` <q>${a.read}</q>` : ""}${a.note ? ` ${a.note}` : ""}</figcaption></figure>`;
const panel = h => `<div role="tabpanel">${h}</div>`;

$("#key").insertAdjacentHTML("afterend", STYLES.map(s => `<section class="room hall" id="${s.id}" data-nav="${s.name}" aria-labelledby="${s.id}T">
  <div class="text" data-tabs>
    <header><h2 id="${s.id}T" tabindex="-1" style="font-family:'${s.font}',Amiri,serif">${s.name}</h2><p>${s.intro}</p></header>
    <div class="tabs" role="tablist" aria-label="معلومات القاعة">${["النشأة والتاريخ", "السمات البصرية", "كيف نقرأ الأثر؟", "في الحاسوب"].map(t => `<button type="button" role="tab">${t}</button>`).join("")}</div>
    <div class="panels">
      ${panel(s.history.map(p => `<p>${p}</p>`).join(""))}
      ${panel(`<ul>${s.looks.map(l => `<li>${l}</li>`).join("")}</ul>`)}
      ${panel(`<p>${s.learn}</p>`)}
      ${panel(`<p class="sample" style="font-family:'${s.font}',Amiri,serif;line-height:${s.lh}">${s.sample}</p><p><span class="tag" data-k="${s.kind}"></span> ${s.fontNote}</p><a class="btn line" href="#studio" data-try="${s.id}">تجربة هذا الخط في المرسم</a>`)}
    </div>
  </div>
  <div class="art">${s.art.map(figure).join("")}</div>
</section>`).join(""));

/* ---------- التبويبات ---------- */
for (const [n, box] of [...document.querySelectorAll("[data-tabs]")].entries()) {
  const t = [...box.querySelectorAll("[role=tab]")], p = [...box.querySelectorAll("[role=tabpanel]")];
  t.forEach((b, i) => { b.id = `tab-${n}-${i}`; p[i].id = `panel-${n}-${i}`; b.setAttribute("aria-controls", p[i].id); p[i].setAttribute("aria-labelledby", b.id); b.onclick = () => box.show(i); });
  box.show = i => { box.at = i; t.forEach((b, k) => b.setAttribute("aria-selected", k === i)); p.forEach((x, k) => x.classList.toggle("on", k === i)); };
  box.last = t.length - 1; box.show(0);
}

/* ---------- التنقل بين الشاشات ---------- */
const rooms = [...document.querySelectorAll(".room")];
let at = -1;
$("#rooms").innerHTML = rooms.map(x => `<a href="#${x.id}">${x.dataset.nav}</a>`).join("");
function show(i) {
  if (i === at) return;
  const old = rooms[at]; at = i;
  rooms.forEach((x, k) => { x.classList.remove("was"); x.classList.toggle("on", k === i); x.classList.toggle("past", k < i); x.inert = k !== i; });
  if (old) { old.classList.add("was"); setTimeout(() => old !== rooms[at] && old.classList.remove("was"), 700); rooms[i].querySelector("[tabindex='-1']").focus({ preventScroll: true }); }
  [...$("#rooms").children].forEach((a, k) => k === i ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const a = $("#rooms").children[i]; a.scrollIntoView({ block: "nearest", inline: "center" });
  $("#bar").dataset.room = rooms[i].id; ends();
}
const hall = i => rooms[i]?.classList.contains("hall") ? rooms[i].querySelector("[data-tabs]") : null;
const ends = () => { $("#prev").disabled = at === 0; $("#next").disabled = at === rooms.length - 1; };
const route = () => show(Math.max(0, rooms.findIndex(x => `#${x.id}` === location.hash)));
// داخل القاعة يمرّ «التالي» على المعلومات واحدةً واحدة، ثم ينتقل إلى ما بعدها
function step(d) {
  const h = hall(at);
  if (h && h.at + d >= 0 && h.at + d <= h.last) return h.show(h.at + d);
  const i = at + d; if (!rooms[i]) return;
  hall(i)?.show(d > 0 ? 0 : hall(i).last);
  location.hash = rooms[i].id;
}
addEventListener("hashchange", route);
$("#rooms").onclick = e => { const i = [...$("#rooms").children].indexOf(e.target); if (i >= 0) hall(i)?.show(0); };
$("#next").onclick = () => step(1); $("#prev").onclick = () => step(-1);
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]") || e.target.closest("input,textarea,select")) return;
  const d = { ArrowLeft: 1, PageDown: 1, ArrowRight: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); step(d); }
});
let touch = null; // السحب بالإصبع على الشاشات اللمسية
$("#stage").addEventListener("pointerdown", e => touch = e.pointerType === "touch" && !e.target.closest("input,textarea") ? [e.clientX, e.clientY] : null);
addEventListener("pointerup", e => { if (!touch) return; const [x, y] = [e.clientX - touch[0], e.clientY - touch[1]]; touch = null; if (Math.abs(x) > 70 && Math.abs(x) > Math.abs(y) * 2) step(x > 0 ? 1 : -1); });
if (!document.fullscreenEnabled) $("#full").hidden = true;
$("#full").onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { });
addEventListener("fullscreenchange", () => { const f = !!document.fullscreenElement; $("#full").setAttribute("aria-pressed", f); $("#full").textContent = f ? "إنهاء ملء الشاشة" : "ملء الشاشة"; });

/* ---------- المقارنة ---------- */
$("#cmpWords").innerHTML = COMPARE.map((w, i) => `<button type="button" aria-pressed="${!i}">${w}</button>`).join("");
const compare = w => $("#cmpRow").innerHTML = STYLES.map(s => `<div data-hall="${s.id}"><b style="font-family:'${s.font}',Amiri,serif">${w}</b><span>${s.name}</span><span class="tag" data-k="${s.kind}"></span></div>`).join("");
compare(COMPARE[0]);
$("#cmpWords").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  for (const x of $("#cmpWords").children) x.setAttribute("aria-pressed", x === b);
  compare(b.textContent); tags();
};

/* ---------- المرسم ---------- */
const START = { text: PHRASES[0], style: "ruqah", ink: "#f4c84f", bg: "#1b2f8f", deco: "#f4c84f", border: "stars", orn: "shamsa", shape: "wide", size: 90 };
const INKS = [["أسود", "#1a1512"], ["أبيض", "#ffffff"], ["ذهبي", "#f4c84f"], ["لازوردي", "#1b2f8f"], ["زمرّدي", "#0c5a41"], ["قرمزي", "#a3202c"]];
const BGS = [["لازوردي", "#1b2f8f"], ["زمرّدي", "#0c5a41"], ["قرمزي", "#7c1a3c"], ["رَقّ", "#f3ead2"], ["أبيض", "#ffffff"], ["ليلي", "#141522"]];
const DECOS = [["ذهبي", "#f4c84f"], ["نحاسي", "#b5652b"], ["فيروزي", "#2fa39a"], ["قرمزي", "#a3202c"], ["لازوردي", "#1b2f8f"], ["أبيض", "#ffffff"]];
const okHex = v => /^#[0-9a-f]{6}$/i.test(v);

let o = { ...START };
try { // آخر لوحة عُمل عليها، بعد التحقق من كلّ قيمة
  const v = JSON.parse(localStorage.getItem("khatt-studio") || "{}");
  if (typeof v.text === "string") o.text = v.text.slice(0, 90);
  if (styleOf(v.style)) o.style = v.style;
  for (const k of ["ink", "bg", "deco"]) if (okHex(v[k])) o[k] = v[k];
  if (Object.hasOwn(BORDERS, v.border)) o.border = v.border;
  if (Object.hasOwn(ORNAMENTS, v.orn)) o.orn = v.orn;
  if (Object.hasOwn(SHAPES, v.shape)) o.shape = v.shape;
  if (v.size >= 50 && v.size <= 100) o.size = +v.size;
} catch { }

const radio = (name, val, inner, cls = "") => `<label class="${cls}"><input type="radio" name="${name}" value="${val}">${inner}</label>`;
const swatches = (box, key, list) => $(box).insertAdjacentHTML("beforeend", `<div class="sw">${list.map(([n, c]) => radio(key, c, `<i style="background:${c}"></i><span class="vh">${n}</span>`)).join("")}
  <label class="own"><input type="color" id="${key}Own" aria-label="لون آخر"><span>لون آخر</span></label></div>`);
$("#fStyle").insertAdjacentHTML("beforeend", `<div class="fonts">${STYLES.map(s => radio("style", s.id, `<span><b style="font-family:'${s.font}',Amiri,serif">${s.name}</b><small>${s.kind === "s" ? "محاكاة تقريبية" : "خط طباعي"}</small></span>`)).join("")}</div>`);
swatches("#fInk", "ink", INKS); swatches("#fBg", "bg", BGS); swatches("#fDeco", "deco", DECOS);
for (const [box, key, set] of [["#fBorder", "border", BORDERS], ["#fOrn", "orn", ORNAMENTS]])
  $(box).insertAdjacentHTML("beforeend", `<div class="pics">${Object.entries(set).map(([k, v]) => radio(key, k, `<span><canvas data-${key}="${k}"></canvas>${v.name}</span>`)).join("")}</div>`);
$("#fShape").insertAdjacentHTML("beforeend", `<div class="shapes">${Object.entries(SHAPES).map(([k, v]) => radio("shape", k, `<span>${v[0]}</span>`)).join("")}</div>`);
$("#phrases").innerHTML = PHRASES.map(p => `<button type="button">${p}</button>`).join("");

const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

function fill() { // من الحالة إلى عناصر التحكم
  $("#text").value = o.text; $("#size").value = o.size;
  for (const k of ["style", "border", "orn", "shape", "ink", "bg", "deco"]) for (const r of document.getElementsByName(k)) r.checked = r.value === o[k];
  for (const k of ["ink", "bg", "deco"]) { $(`#${k}Own`).value = o[k]; $(`#${k}Own`).parentElement.classList.toggle("on", ![...document.getElementsByName(k)].some(r => r.checked)); }
}
let frame = 0;
const draw = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(drawNow); };
function drawNow() {
  const [label, W, H] = SHAPES[o.shape], s = styleOf(o.style);
  paint($("#art"), o, W, H);
  $("#art").setAttribute("aria-label", `معاينة لوحة ${label} بخط ${s.name}: ${o.text.trim() || "بلا كتابة"}`);
  $("#kind").innerHTML = `<span class="tag" data-k="${s.kind}"></span> ${s.kind === "s" ? `هذه اللوحة تقارب هيئة خط ${s.name} ولا تطبّق موازينه.` : `مكتوبة بحروفٍ طباعية مبنيّة على قواعد ${s.name}، لا بيد خطّاط.`}`;
  tags();
  for (const c of document.querySelectorAll("#tools canvas")) {
    const { border, orn } = c.dataset;
    thumb(c, { ...o, border: border || "none", orn: orn || "none" }, border ? "border" : "orn");
  }
  const weak = o.text.trim() && ratio(o.ink, o.bg) < 3;
  $("#contrast").textContent = weak ? "لون الكتابة قريب من لون الخلفية، وقد لا تُقرأ العبارة." : "";
  const empty = !o.text.trim(); for (const b of ["#save", "#print", "#hang"]) $(b).disabled = empty;
  try { localStorage.setItem("khatt-studio", JSON.stringify(o)); } catch { }
}
function tags() { for (const t of document.querySelectorAll(".tag:empty")) t.textContent = KINDS[t.dataset.k]; }

$("#text").oninput = e => {
  const t = e.target, clean = t.value.replace(/[^؀-ۿ\s.،؛؟!:«»()\-]/g, "");
  $("#textNote").textContent = clean === t.value ? "" : "تُكتب العبارة بالحروف العربية وحدها.";
  if (clean !== t.value && !e.isComposing) { const p = t.selectionStart - (t.value.length - clean.length); t.value = clean; t.setSelectionRange(p, p); }
  o.text = clean; draw();
};
$("#phrases").onclick = e => { const b = e.target.closest("button"); if (b) { o.text = b.textContent; $("#textNote").textContent = ""; fill(); draw(); } };
$("#tools").addEventListener("input", e => {
  const t = e.target;
  if (t.type === "radio") o[t.name] = t.value;
  else if (t.type === "color") o[t.id.slice(0, -3)] = t.value;
  else if (t.id === "size") o.size = +t.value;
  else return;
  fill(); draw();
});
$("#tools").onsubmit = e => e.preventDefault();
$("#reset").onclick = () => { o = { ...START }; $("#textNote").textContent = ""; fill(); draw(); };
document.addEventListener("click", e => { const a = e.target.closest("[data-try]"); if (a) { o.style = a.dataset.try; fill(); draw(); } });

const snapshot = () => new Promise((ok, no) => { drawNow(); $("#art").toBlob(b => b ? ok(b) : no(new Error("toBlob")), "image/png"); });
const fileName = s => s.replace(/[\\/:*?"<>|\n]+/g, " ").trim().slice(0, 60) || "لوحة";
function download(blob, name) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}

/* ---------- الطباعة ---------- */
// works: [{url, name, title, style}]، لوحة واحدة تملأ الصفحة أو معرض كامل
async function printSheet(works, landscape) {
  const many = works.length > 1;
  $("#sheet").innerHTML = `<style>@page{size:A4 ${landscape ? "landscape" : "portrait"};margin:12mm}</style>` + (many ? "<h1>أولمبياد الخط العربي والزخرفة: أعمال الطلاب</h1>" : "") +
    `<div class="${many ? "many" : "one"}">${works.map(w => `<figure><img src="${w.url}" alt="">${w.name ? `<figcaption><b>${esc(w.name)}</b>${esc([w.title, w.style].filter(Boolean).join("، "))}</figcaption>` : ""}</figure>`).join("")}</div>`;
  await Promise.all([...$("#sheet").querySelectorAll("img")].map(i => i.decode().catch(() => { })));
  document.body.classList.add("printing"); window.print();
}
addEventListener("afterprint", () => { document.body.classList.remove("printing"); $("#sheet").innerHTML = ""; });

$("#save").onclick = async () => download(await snapshot(), `${fileName(o.text)}.png`);
$("#print").onclick = async () => { const url = URL.createObjectURL(await snapshot()); await printSheet([{ url }], o.shape === "wide"); setTimeout(() => URL.revokeObjectURL(url), 60000); };

/* ---------- معرض الطلاب ---------- */
const store = new Promise(ok => {
  try {
    const r = indexedDB.open("khatt-olympiad", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("works", { keyPath: "id" });
    r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null);
  } catch { ok(null); }
});
async function db(mode, fn) { // يعيد undefined إن تعذّر الحفظ، ويبقى العمل في الصفحة
  const d = await store; if (!d) return;
  return new Promise((ok, no) => { const t = d.transaction("works", mode), r = fn(t.objectStore("works")); t.oncomplete = () => ok(r.result ?? true); t.onerror = t.onabort = () => no(t.error); });
}
let works = [], pending = null;
const urls = new Map();
const urlOf = w => urls.get(w.id) || (urls.set(w.id, URL.createObjectURL(w.blob)), urls.get(w.id));
const styleName = id => styleOf(id)?.name || "خط آخر";

$("#which").innerHTML = STYLES.map(s => `<option value="${s.id}">${s.name}</option>`).join("") + `<option value="other">خط آخر أو زخرفة</option>`;

const PER = 4; let page = 0;
function hangAll() {
  const pages = Math.max(1, Math.ceil(works.length / PER)), ar = n => n.toLocaleString("ar-EG");
  page = Math.min(Math.max(page, 0), pages - 1);
  $("#printAll").hidden = works.length < 2; $("#pager").hidden = pages < 2;
  $("#pager span").textContent = `${ar(page + 1)} من ${ar(pages)}`;
  $("#pager [data-p='-1']").disabled = !page; $("#pager [data-p='1']").disabled = page === pages - 1;
  $("#wall").innerHTML = works.length ? works.slice(page * PER, page * PER + PER).map(w => `<figure data-id="${esc(w.id)}">
    <div class="frame"><button class="zoom" data-src="${urlOf(w)}" aria-label="تكبير عمل ${esc(w.name)}"><img src="${urlOf(w)}" alt="عمل ${esc(w.name)}"></button></div>
    <figcaption><b>${esc(w.name)}</b><span>${esc(w.title ? `${w.title}، ` : "")}${styleName(w.style)}</span>
    <span class="do"><button data-do="save">تنزيل</button><button data-do="print">طباعة</button><button data-do="del">حذف</button></span></figcaption></figure>`).join("")
    : `<div class="bare"><i></i><i></i><i></i><p>الجدار في انتظار أوّل عمل. تُرفع صورته من زرّ «إضافة عمل»، أو تُعلَّق لوحةٌ من المرسم.</p></div>`;
}
$("#pager").onclick = e => { const b = e.target.closest("[data-p]"); if (b) { page += +b.dataset.p; hangAll(); } };
async function putWork(w) {
  if (!works.includes(w)) works.unshift(w);
  works.sort((a, b) => b.at - a.at); hangAll();
  let saved; try { saved = await db("readwrite", s => s.put(w)); } catch { }
  return !!saved;
}
// يقلّص الصورة حتى لا تمتلئ مساحة المتصفح
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image(); im.src = url; await im.decode();
    const k = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.max(1, im.naturalWidth * k); c.height = Math.max(1, im.naturalHeight * k);
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
    return await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("toBlob")), "image/jpeg", .9));
  } finally { URL.revokeObjectURL(url); }
}
const note = t => $("#addNote").textContent = t;
function setPending(blob) {
  if ($("#peek").src) URL.revokeObjectURL($("#peek").src);
  pending = blob; $("#peek").hidden = !blob; $("#dropText").hidden = !!blob;
  if (blob) $("#peek").src = URL.createObjectURL(blob); else $("#peek").removeAttribute("src");
}
async function take(file) {
  if (!file) return;
  note("");
  try { setPending(await shrink(file)); } catch { note("تعذّر فتح هذا الملف. الصيغ المناسبة: JPG وPNG وWebP."); }
}
$("#file").onchange = e => { take(e.target.files[0]); e.target.value = ""; };
for (const t of ["dragover", "dragleave", "drop"]) $("#drop").addEventListener(t, e => {
  e.preventDefault(); $("#drop").classList.toggle("over", t === "dragover"); if (t === "drop") take(e.dataTransfer.files[0]);
});
$("#add").onsubmit = async e => {
  e.preventDefault(); const name = $("#who").value.trim();
  if (!pending) return note("تنقص صورة العمل."), $("#file").focus();
  if (!name) return note("ينقص اسم الطالب أو الطالبة."), $("#who").focus();
  const w = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, at: Date.now(), name, title: $("#what").value.trim(), style: $("#which").value, blob: pending };
  closeAdd(); page = 0; if (at !== rooms.indexOf($("#gallery"))) location.hash = "gallery";
  toast(await putWork(w) ? `عُلّق عمل ${name} في المعرض.` : `عُلّق عمل ${name}، ولم يتمكّن المتصفح من حفظه، فسيزول بإغلاق الصفحة.`);
};
$("#hang").onclick = async () => {
  setPending(await shrink(await snapshot())); $("#what").value = o.text.trim().replace(/\s+/g, " "); $("#which").value = o.style;
  note("اللوحة جاهزة، وينقصها اسم صاحبها."); $("#addBox").showModal(); $("#who").focus();
};
function closeAdd() { $("#addBox").close(); }
$("#addBox").addEventListener("close", () => { setPending(null); $("#add").reset(); note(""); });
$("#open").onclick = () => $("#addBox").showModal(); $("#addClose").onclick = closeAdd;
let undo = null, timer = 0;
function toast(t, back = null) {
  undo = back; $("#toast span").textContent = t; $("#toast button").hidden = !back; $("#toast").hidden = false;
  clearTimeout(timer); timer = setTimeout(() => $("#toast").hidden = true, 7000);
}
$("#wall").onclick = async e => {
  const b = e.target.closest("[data-do]"); if (!b) return;
  const w = works.find(x => x.id === b.closest("figure").dataset.id), what = b.dataset.do; if (!w) return;
  if (what === "save") return download(w.blob, `${fileName([w.name, w.title].filter(Boolean).join(" - "))}.jpg`);
  if (what === "print") { const i = b.closest("figure").querySelector("img"); return printSheet([{ url: urlOf(w), name: w.name, title: w.title, style: styleName(w.style) }], i.naturalWidth > i.naturalHeight); }
  works = works.filter(x => x !== w); hangAll(); toast(`حُذف عمل ${w.name}.`, w);
  try { await db("readwrite", s => s.delete(w.id)); } catch { }
};
$("#toast button").onclick = () => { $("#toast").hidden = true; if (undo) putWork(undo); undo = null; };
$("#printAll").onclick = () => printSheet(works.map(w => ({ url: urlOf(w), name: w.name, title: w.title, style: styleName(w.style) })), false);

/* ---------- تكبير الصور ---------- */
document.addEventListener("click", e => {
  const z = e.target.closest(".zoom"); if (!z) return;
  $("#vImg").src = z.dataset.src; $("#vImg").alt = z.querySelector("img").alt; big(false); $("#view").showModal();
});
function big(on) { $("#view").classList.toggle("big", on); $("#vZoom").textContent = on ? "ملاءمة الشاشة" : "الحجم الكامل"; }
$("#vZoom").onclick = $("#vImg").onclick = () => big(!$("#view").classList.contains("big"));
$("#vClose").onclick = () => $("#view").close();

/* ---------- المصادر والبدء ---------- */
$("#credits").innerHTML = CREDITS.map(([t, d, l]) => `<div><h3>${t}</h3><p>${d}</p><ul>${l.map(([n, u]) => `<li><a href="${esc(u)}">${n}</a></li>`).join("")}</ul></div>`).join("");
route(); tags(); fill(); hangAll(); drawNow();
// الرسم على اللوحة لا ينتظر الخطوط من نفسه، فتُحمَّل أوّلًا ثم يُعاد الرسم
Promise.allSettled(STYLES.map(s => document.fonts.load(`40px "${s.font}"`, "الخط"))).then(draw);
db("readonly", s => s.getAll()).then(r => { if (Array.isArray(r)) { works = [...works, ...r.filter(x => !works.some(w => w.id === x.id))].sort((a, b) => b.at - a.at); hangAll(); } }).catch(() => { });
