// رسم الأطر والزخارف الهندسية على اللوحة
const TAU = Math.PI * 2;

// مضلّع نجمي: n رأسًا، R نصف القطر الخارجي، q نسبة الداخلي
function starPath(g, x, y, R, n, q, rot = 0) {
  g.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? R * q : R, a = rot + i * Math.PI / n;
    g[i ? "lineTo" : "moveTo"](x + r * Math.cos(a), y + r * Math.sin(a));
  }
  g.closePath();
}
const KHATAM = Math.cos(TAU / 8) / Math.cos(TAU / 16); // نجمة المربّعين المتراكبين

// خاتم ثماني مصمت في قلبه زهرة مفرّغة
function khatam(g, x, y, R, ink, ground) {
  g.fillStyle = ink; starPath(g, x, y, R, 8, KHATAM); g.fill();
  g.strokeStyle = ground; g.lineWidth = R * .07; starPath(g, x, y, R * .72, 8, KHATAM); g.stroke();
  g.fillStyle = ground; starPath(g, x, y, R * .42, 8, .5, TAU / 16); g.fill();
}

// شمسة: مضلّعات نجمية متشابكة تُبنى بوصل رؤوس الدائرة
function shamsa(g, x, y, R, n, lw) {
  g.lineWidth = lw; g.lineJoin = "round";
  for (const [k, r] of [[Math.floor(n / 2) - 1, 1], [Math.floor(n / 3), .84]]) {
    for (let i = 0; i < n; i++) {
      const a = i * TAU / n, b = (i + k) * TAU / n;
      g.beginPath(); g.moveTo(x + R * r * Math.cos(a), y + R * r * Math.sin(a)); g.lineTo(x + R * r * Math.cos(b), y + R * r * Math.sin(b)); g.stroke();
    }
  }
  for (let i = 0; i < n; i++) {
    const a = (i + .5) * TAU / n, c = R * 1.02, d = R * 1.16, w = Math.PI / n * .8;
    g.beginPath(); g.moveTo(x + c * Math.cos(a - w), y + c * Math.sin(a - w));
    g.quadraticCurveTo(x + d * Math.cos(a - w * .7), y + d * Math.sin(a - w * .7), x + d * 1.03 * Math.cos(a), y + d * 1.03 * Math.sin(a));
    g.quadraticCurveTo(x + d * Math.cos(a + w * .7), y + d * Math.sin(a + w * .7), x + c * Math.cos(a + w), y + c * Math.sin(a + w)); g.stroke();
  }
  g.beginPath(); g.arc(x, y, R, 0, TAU); g.stroke();
}

// يوزّع وحدات متساوية على الأضلاع الأربعة، ويترك الأركان مربّعة
function sides(g, W, H, m, b, unit, draw) {
  for (const [x, y, rot, len] of [[m, m, 0, W - 2 * m], [W - m, m, TAU / 4, H - 2 * m], [W - m, H - m, TAU / 2, W - 2 * m], [m, H - m, -TAU / 4, H - 2 * m]]) {
    const run = len - 2 * b, n = Math.max(2, Math.round(run / unit));
    g.save(); g.translate(x, y); g.rotate(rot); g.translate(b, b / 2); draw(n, run / n, run); g.restore();
  }
}
const corners = (W, H, d) => [[d, d], [W - d, d], [W - d, H - d], [d, H - d]];
function rule(g, W, H, d, lw) { g.lineWidth = lw; g.strokeRect(d, d, W - 2 * d, H - 2 * d); }

// كلّ إطار يعيد المسافة التي يشغلها من حافّة اللوحة. u وحدة القياس
const BORDERS = {
  none: { name: "بلا إطار", draw: (g, W, H, u) => 5 * u },
  jadwal: {
    name: "جدول المخطوطات", draw(g, W, H, u, c) {
      g.strokeStyle = c; rule(g, W, H, 4 * u, .25 * u); rule(g, W, H, 5.1 * u, 1 * u); rule(g, W, H, 6.2 * u, .25 * u); rule(g, W, H, 7.4 * u, .25 * u);
      return 8 * u;
    }
  },
  braid: {
    name: "ضفيرة", draw(g, W, H, u, c, bg) {
      const m = 3.2 * u, b = 5 * u; g.strokeStyle = c; rule(g, W, H, m, .35 * u); rule(g, W, H, m + b, .35 * u);
      sides(g, W, H, m, b, 5.2 * u, (n, s) => {
        const A = b * .29, seg = (i, f) => { // نصف موجة من كلّ جديلة
          const x = i * s / 2; g.beginPath(); g.moveTo(x, f * A); g.bezierCurveTo(x + s * .19, f * A, x + s * .31, -f * A, x + s / 2, -f * A);
        };
        for (let i = 0; i < n * 2; i++) for (const f of [1, -1]) {
          seg(i, f); g.lineCap = "butt"; g.strokeStyle = bg; g.lineWidth = 1.75 * u; g.stroke();
          seg(i, f); g.lineCap = "round"; g.strokeStyle = c; g.lineWidth = .95 * u; g.stroke();
        }
      });
      for (const [x, y] of corners(W, H, m + b / 2)) { g.fillStyle = bg; g.fillRect(x - b / 2, y - b / 2, b, b); khatam(g, x, y, b * .46, c, bg); }
      return m + b + u;
    }
  },
  stars: {
    name: "نجوم ثمانية", draw(g, W, H, u, c, bg) {
      const m = 3 * u, b = 6 * u; g.fillStyle = c;
      g.beginPath(); g.rect(m, m, W - 2 * m, H - 2 * m); g.rect(m + b, m + b, W - 2 * (m + b), H - 2 * (m + b)); g.fill("evenodd");
      sides(g, W, H, m, b, b, (n, s) => { for (let i = 0; i < n; i++) khatam(g, (i + .5) * s, 0, b * .41, bg, c); for (let i = 0; i <= n; i++) for (const y of [-b * .36, b * .36]) { g.fillStyle = bg; starPath(g, i * s, y, b * .09, 4, .5); g.fill(); } });
      for (const [x, y] of corners(W, H, m + b / 2)) khatam(g, x, y, b * .46, bg, c);
      g.strokeStyle = c; rule(g, W, H, m + b + 1.1 * u, .25 * u);
      return m + b + 1.6 * u;
    }
  },
  merlons: {
    name: "شرفات", draw(g, W, H, u, c) {
      const m = 3 * u, b = 5 * u; g.strokeStyle = g.fillStyle = c; rule(g, W, H, m, .6 * u); rule(g, W, H, m + b + .8 * u, .25 * u);
      sides(g, W, H, m, b, 5 * u, (n, s) => {
        for (let i = 0; i < n; i++) { // شرفة مدرّجة كشرفات المساجد
          const x = i * s, t = s / 6, h = b * .25; g.beginPath(); g.moveTo(x, -b / 2);
          for (const [a, d] of [[0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [4, 3], [4, 2], [5, 2], [5, 1], [6, 1]]) g.lineTo(x + a * t, -b / 2 + d * h);
          g.lineTo(x + s, -b / 2); g.fill();
        }
      });
      for (const [x, y] of corners(W, H, m + b / 2)) khatam(g, x, y, b * .42, c, "#0000");
      return m + b + 1.6 * u;
    }
  }
};

// تُرسم الزخرفة خلف الكتابة داخل المستطيل الباقي بعد الإطار، وتعيد ما تحجزه من أعلاه وأسفله
const ORNAMENTS = {
  none: { name: "بلا زخرفة", draw: () => 0 },
  shamsa: {
    name: "شمسة", draw(g, W, H, d, u, c, bg, strong) {
      g.strokeStyle = c; g.globalAlpha = strong ? .95 : .34; shamsa(g, W / 2, H / 2, (Math.min(W, H) / 2 - d) * .82, 16, .3 * u); return 0;
    }
  },
  girih: {
    name: "نسيج نجمي", draw(g, W, H, d, u, c, bg, strong) {
      const nx = Math.max(3, Math.round((W - 2 * d) / (9 * u))), s = (W - 2 * d) / nx, ny = Math.ceil((H - 2 * d) / s / 2) + 1;
      g.strokeStyle = c; g.globalAlpha = strong ? .95 : .28; g.lineWidth = .28 * u; g.lineJoin = "round";
      for (let i = 0; i < nx; i++) for (let j = -ny; j <= ny; j++) {
        const x = d + (i + .5) * s, y = H / 2 + j * s;
        starPath(g, x, y, s / 2, 8, KHATAM); g.stroke(); starPath(g, x, y, s * .2, 8, KHATAM, TAU / 16); g.stroke();
      }
      return 0;
    }
  },
  corners: {
    name: "أركان", draw(g, W, H, d, u, c) {
      g.strokeStyle = c; const R = Math.min(W, H) * .17; g.globalAlpha = .8;
      for (const [x, y] of corners(W, H, d)) shamsa(g, x, y, R, 16, .3 * u);
      return R * .4;
    }
  },
  seals: {
    name: "خواتم", draw(g, W, H, d, u, c, bg) {
      const R = 3.6 * u;
      for (const y of [d + R * 1.5, H - d - R * 1.5]) {
        khatam(g, W / 2, y, R, c, bg); khatam(g, W / 2 - R * 2.1, y, R * .55, c, bg); khatam(g, W / 2 + R * 2.1, y, R * .55, c, bg);
        g.strokeStyle = c; g.lineWidth = .3 * u;
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(W / 2 + s * R * 3.1, y); g.lineTo(W / 2 + s * Math.min(R * 8, W / 2 - d - 2 * u), y); g.stroke(); }
      }
      return R * 2.8;
    }
  }
};

const SHAPES = { wide: ["عرضية", 2000, 1414], square: ["مربّعة", 1700, 1700], tall: ["طولية", 1414, 2000] };

// توزيع الكلمات على الأسطر بحيث تبلغ الكتابة أكبر حجم ممكن
function layoutText(g, text, font, boxW, boxH) {
  const P = 200; g.font = `${P}px "${font}", "Amiri", serif`; g.direction = "rtl"; g.textAlign = "center";
  const box = t => { const m = g.measureText(t); return { t, l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent }; };
  const splits = (w, n) => n === 1 ? [[w.join(" ")]] : w.slice(0, w.length - n + 1).flatMap((_, i) => splits(w.slice(i + 1), n - 1).map(r => [w.slice(0, i + 1).join(" "), ...r]));
  const manual = text.split("\n").map(s => s.trim().replace(/\s+/g, " ")).filter(Boolean);
  let options = [manual];
  if (manual.length === 1) { const w = manual[0].split(" "); for (let n = 2; n <= Math.min(w.length, w.length > 10 ? 3 : 4); n++) options.push(...splits(w, n)); }
  let best = null;
  for (const lines of options) {
    const b = lines.map(box), gap = P * .16, w = Math.max(...b.map(x => x.l + x.r)), h = b.reduce((s, x) => s + x.a + x.d, gap * (b.length - 1));
    const k = Math.min(boxW / w, boxH / h); if (!best || k > best.k * 1.04) best = { k, b, h, gap, P };
  }
  return best;
}

// مصغّرات الاختيار: ركن مكبّر للإطار، واللوحة كاملة بخطوط أوضح للزخرفة
function thumb(canvas, o, key) {
  const big = document.createElement("canvas"), W = key === "border" ? 1100 : 560, H = W * .7;
  paint(big, { ...o, text: "", strong: true }, W, H);
  canvas.width = 300; canvas.height = 210;
  const g = canvas.getContext("2d"), k = key === "border" ? .42 : 1;
  g.drawImage(big, W * (1 - k), 0, W * k, H * k, 0, 0, 300, 210);
}

function paint(canvas, o, W, H) {
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext("2d"), u = Math.min(W, H) / 100;
  g.fillStyle = o.bg; g.fillRect(0, 0, W, H);
  g.save(); const d = BORDERS[o.border].draw(g, W, H, u, o.deco, o.bg); g.restore();
  g.save(); g.beginPath(); g.rect(d, d, W - 2 * d, H - 2 * d); g.clip();
  const pad = ORNAMENTS[o.orn].draw(g, W, H, d, u, o.deco, o.bg, o.strong); g.restore();
  if (!o.text || !o.text.trim()) return;
  const bw = W - 2 * d - 12 * u, bh = H - 2 * d - 12 * u - 2 * pad;
  const f = layoutText(g, o.text, STYLES.find(s => s.id === o.style).font, bw, bh), k = f.k * o.size / 100;
  g.save(); g.translate(W / 2, H / 2 - f.h * k / 2); g.scale(k, k); g.fillStyle = o.ink;
  let y = 0; for (const b of f.b) { y += b.a; g.fillText(b.t, (b.l - b.r) / 2, y); y += b.d + f.gap; }
  g.restore();
}
