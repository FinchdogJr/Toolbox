"use strict";
const $ = (id) => document.getElementById(id),
  canvas = $("art"),
  ctx = canvas.getContext("2d");
const paths = {
  focus: "M3 5v14M21 5v14M9 3h6v18H9z",
  left: "M19 12H5m7-7-7 7 7 7",
  right: "M5 12h14m-7-7 7 7-7 7",
  check: "M4 12l5 5L20 6",
  volume: "M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12",
  mute: "M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6",
  moon: "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  folder: "M3 19V5h7l2 3h9v11zM3 11h18",
  save: "M4 3h13l4 4v14H4zM8 3v7h8V3M8 21v-7h9v7",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  redo: "M15 5l6 5-6 5M21 10H9a6 6 0 0 0-6 6v2",
  undo: "M9 5l-6 5 6 5M3 10h12a6 6 0 0 1 6 6v2",
  resize: "M4 4h16v16H4zM4 10h16M10 4v16",
  flip: "M12 3v18M8 6v12H2zM16 6v12h6z",
  photo: "M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M15 9h1",
  fit: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  more: "M5 12h.5M12 12h.5M19 12h.5",
  settings:
    "M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4h4v4H8zM14 10h4v4h-4zM6 16h4v4H6z",
  list: "M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11",
  Pencil: "M3 21l1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20zM14 6l4 4",
  Eraser: "M8 20l-6-6L13 3l8 8-9 9H8m-2-10 8 8m-3 2h10",
  Fill: "M3 13l10-10 7 7-10 10zM7 3l6 6M5 11h14M20 15q-4 6 0 6t0-6",
  Eyedropper: "M3 21l1-5 10-10 4 4L8 20zM12 4l8 8M15 6l3-3q3-2 3 2l-4 4",
  Line: "M4 20L20 4M3 19h2v2H3zM19 3h2v2h-2z",
  Rectangle: "M3 5h18v14H3z",
  Select: "M3 8V3h5m3 0h2m3 0h5v5m0 3v2m0 3v5h-5m-3 0h-2m-3 0H3v-5m0-3v-2",
  Pan: "M7 13V6q2-4 3 0v5-7q2-4 3 0v7-6q2-3 3 1v6-4q3-3 3 1v7q0 6-7 6-4 0-9-10 0-3 4 1z",
};
function icon(key, n = 18) {
  return (
    '<svg width="' +
    n +
    '" height="' +
    n +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[key] +
    '"/></svg>'
  );
}
document
  .querySelectorAll("[data-i]")
  .forEach((b) => (b.innerHTML = icon(b.dataset.i) + b.innerHTML));
for (let j = 0; j < 9; j++)
  $("logo").innerHTML +=
    '<circle cx="' +
    (6 + (j % 3) * 10) +
    '" cy="' +
    (6 + Math.floor(j / 3) * 10) +
    '" r="4.4" fill="' +
    ["#13695b", "#3e9e86", "#ee8858"][Math.abs((j % 3) - Math.floor(j / 3))] +
    '"/>';
let timer;
function notice(t) {
  $("message").textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => ($("message").textContent = ""), 2600);
}
const palette =
  "#203535 #ffffff #fff2d7 #845036 #df5044 #f48746 #f6c550 #889851 #337c67 #2e9695 #9cd7cc #35658a #82bce1 #8764aa #ed8093 #9ca7a6 #bbbf78 #ffc48e".split(
    " ",
  );
const names =
  "Charcoal White Cream Chestnut Red Tangerine Honey Olive Pine Teal Seafoam Denim Sky Violet Rose Gray Sage Apricot".split(
    " ",
  );
const label = (c) => names[palette.indexOf(c)] || c;
function blank(w, h, name = "Untitled") {
  return {
    w,
    h,
    name,
    cells: Array(w * h).fill(null),
    palette: [...palette],
    color: palette[5],
    mode: 1,
    lines: false,
    vertical: true,
    limit: 0,
    spacing: 4,
    extra: 10,
    waste: 5,
  };
}
// Editable starter pattern. The silhouette, fins and markings use whole beads.
function trout() {
  const p = blank(56, 32, "Rainbow trout");
  const dot = (x, y, k) => (p.cells[y * p.w + x] = palette[k]);
  p.cells.fill(palette[2]);
  for (const [x, y, n] of [
    [5, 8, 7],
    [8, 6, 8],
    [19, 5, 4],
    [40, 6, 8],
    [45, 8, 6],
    [3, 22, 6],
    [7, 24, 10],
    [12, 26, 4],
    [32, 26, 9],
    [42, 24, 10],
    [47, 22, 3],
    [25, 28, 4],
  ])
    for (let i = 0; i < n; i++) dot(x + i, y, i % 5 === 0 ? 9 : 10);
  const fin = (x, y, rows) =>
    rows.forEach((r, j) =>
      [...r].forEach((a, i) => {
        if (a !== ".") dot(x + i, y + j, { x: 0, o: 5, h: 6, b: 3 }[a]);
      }),
    );
  fin(24, 5, ["....xxxx", "..xxoobx", ".xohobx", "xohobobx", "xxxxxxxxx"]);
  fin(17, 20, ["xxxxxxx", ".xboohx", "..xbox", "...xx"]);
  fin(30, 20, ["xxxxxxxx", ".xohobx", "..xobx", "...xx"]);
  fin(4, 10, [
    "xx",
    "xoxx",
    ".xobxx",
    ".xohobxx",
    "..xohobxx",
    "..xboooox",
    "..xohobxx",
    ".xohobxx",
    ".xobxx",
    "xoxx",
    "xx",
  ]);
  const heights = [
    2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6,
    6, 6, 6, 6, 5, 5, 5, 5, 4, 4, 4, 3, 3, 2, 2, 1,
  ];
  heights.forEach((h, i) => {
    const x = 11 + i;
    for (let d = -h; d <= h; d++) {
      let k =
        Math.abs(d) === h || i === 40
          ? 0
          : d === 1 || d === 0
            ? 5
            : d === 2
              ? 17
              : d > 2
                ? 1
                : d === -1
                  ? 16
                  : d <= -h + 2
                    ? 8
                    : 7;
      if (i < 31 && d < 0 && d > -h && (x * 7 + d * 13 + x * x) % 17 < 4) k = 0;
      if (i > 30 && d < 2 && d > -h) k = d < 0 ? 7 : 17;
      dot(x, 15 + d, k);
    }
  });
  fin(38, 11, [".x", "..x", "...x", "...x", "..xo", "..xo", ".xo", "x"]);
  fin(43, 12, [".xxx.", "xhhhx", "xhxxh", "xhhhx", ".xxx."]);
  fin(30, 16, ["....xxxx", "..xxoobx", "xxohobx", "xooobx", "xxxxx"]);
  for (let x = 47; x <= 51; x++) dot(x, 16, 0);
  return p;
}
let p = trout(),
  tool = "Pencil",
  sel = null,
  drag = null,
  scale = 16,
  ox = 0,
  oy = 0,
  counts = {},
  used = [],
  historyBack = [],
  ahead = [];
const idx = (x, y) => y * p.w + x,
  inside = (x, y) => x >= 0 && y >= 0 && x < p.w && y < p.h;
const clamp = (a, b, c) => Math.min(c, Math.max(a, b));
function snapshot() {
  return {
    ...p,
    cells: p.cells.slice(),
    palette: p.palette.slice(),
    progress: p.progress ? structuredClone(p.progress) : undefined,
  };
}
function record(state) {
  historyBack.push(state);
  ahead = [];
  while (
    historyBack.length > 60 ||
    (historyBack.length > 1 &&
      historyBack.reduce((s, v) => s + v.cells.length, 0) > 4000000)
  )
    historyBack.shift();
}
function change(fn, fitView = false) {
  const before = snapshot(),
    original = p;
  record(before);
  fn();
  if (p === original) invalidateProgress(before);
  refresh(fitView);
}
function undoing(from, to) {
  if (!from.length || drag || building) return;
  const q = from.pop();
  to.push(snapshot());
  sel = null;
  let resize = p.w !== q.w || p.h !== q.h;
  const old = p;
  p = q;
  if (!resize && old.name === q.name) {
    p.progress = old.progress;
    invalidateProgress(old);
  }
  refresh(resize);
}
$("undo").onclick = () => undoing(historyBack, ahead);
$("redo").onclick = () => undoing(ahead, historyBack);
// Canvas coordinates are in CSS pixels, with a device-resolution backing store.
function fit() {
  scale = Math.min(
    48,
    (canvas.clientWidth - 72) / p.w,
    (canvas.clientHeight - 108) / p.h,
  );
  scale = Math.max(0.1, scale);
  ox = (canvas.clientWidth - scale * p.w) / 2;
  oy = (canvas.clientHeight - 48 - scale * p.h) / 2;
  draw();
}
new ResizeObserver(() => {
  const d = devicePixelRatio;
  canvas.width = canvas.clientWidth * d;
  canvas.height = canvas.clientHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  fit();
}).observe(canvas);
function zoomTo(
  s,
  x = canvas.clientWidth / 2,
  y = canvas.clientHeight / 2 - 24,
) {
  s = clamp(s, 0.1, 96);
  ox = x - ((x - ox) * s) / scale;
  oy = y - ((y - oy) * s) / scale;
  scale = s;
  draw();
}
$("fit").onclick = fit;
$("plus").onclick = () => zoomTo(scale * 1.25);
$("minus").onclick = () => zoomTo(scale / 1.25);
$("zoom").onclick = () => zoomTo(16);
canvas.onwheel = (e) => {
  e.preventDefault();
  zoomTo(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.offsetX, e.offsetY);
};
function ink(c) {
  return parseInt(c.slice(1, 3), 16) * 0.3 +
    parseInt(c.slice(3, 5), 16) * 0.59 +
    parseInt(c.slice(5), 16) * 0.11 >
    144
    ? "#152422"
    : "white";
}
let dark = false;
function setTheme(on) {
  dark = on;
  document.documentElement.classList.toggle("dark", on);
  $("theme").setAttribute("aria-pressed", on);
  $("theme").title = on ? "Light mode" : "Dark mode";
  $("theme").innerHTML = on ? icon("sun") : icon("moon");
  try {
    localStorage.setItem("studio-theme", on ? "dark" : "light");
  } catch {}
  draw();
}
$("theme").onclick = () => setTheme(!dark);
let pointer = null;
function aim() {
  const el = $("aim");
  const x = pointer ? Math.floor((pointer.x - ox) / scale) : -1,
    y = pointer ? Math.floor((pointer.y - oy) / scale) : -1;
  const visible =
    !building && inside(x, y) && tool !== "Pan" && drag?.k !== "Pan" && !space;
  el.hidden = !visible;
  $("coords").textContent = visible ? "X " + (x + 1) + "   Y " + (y + 1) : "";
  if (visible)
    Object.assign(el.style, {
      left: ox + x * scale + "px",
      top: oy + y * scale + "px",
      width: scale + "px",
      height: scale + "px",
    });
}
function render(g, s, l, t, w, h, mode, grid, screen = false) {
  g.save();
  g.translate(l, t);
  if (screen) {
    g.shadowColor = "#20352d26";
    g.shadowBlur = 16;
    g.shadowOffsetY = 4;
    g.fillStyle = dark ? "#283634" : "white";
    g.fillRect(0, 0, s * p.w, s * p.h);
    g.shadowColor = "transparent";
  }
  g.font = "bold " + s * 0.48 + "px Arial";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const ids = new Map(used.map((c, i) => [c, i + 1]));
  for (
    let y = Math.max(0, Math.floor(-t / s));
    y < Math.min(p.h, (h - t) / s);
    y++
  ) {
    for (
      let x = Math.max(0, Math.floor(-l / s));
      x < Math.min(p.w, (w - l) / s);
      x++
    ) {
      let c = p.cells[idx(x, y)],
        a = x * s,
        b = y * s;
      if (c) {
        g.fillStyle = c;
        if (mode === 1 && s >= 4) {
          g.beginPath();
          g.roundRect(a + s * 0.05, b + s * 0.055, s * 0.9, s * 0.89, s * 0.31);
          g.fill();
          g.strokeStyle = "#17291924";
          g.lineWidth = Math.min(1, s * 0.055);
          g.stroke();
          g.fillStyle = "#ffffff52";
          g.beginPath();
          g.ellipse(
            a + s * 0.35,
            b + s * 0.24,
            s * 0.17,
            s * 0.068,
            -0.22,
            0,
            Math.PI * 2,
          );
          g.fill();
        } else {
          g.fillRect(a, b, s + 0.45, s + 0.45);
        }
        if (mode === 2 && s >= 8 && ids.has(c)) {
          g.fillStyle = ink(c);
          g.fillText(ids.get(c), a + s / 2, b + s * 0.53, s * 0.93);
        }
      } else if (screen && mode === 1 && s >= 4) {
        g.fillStyle = dark ? "#394b48" : "#f0f3f2";
        g.beginPath();
        g.arc(a + s / 2, b + s / 2, s * 0.38, 0, 7);
        g.fill();
      }
      if (screen && mode === 0 && s >= 5) {
        g.strokeStyle = (c ? ink(c) === "white" : dark)
          ? grid
            ? "#ffffff4d"
            : "#ffffff21"
          : grid
            ? "#142b2840"
            : "#142b281a";
        g.lineWidth = 0.8;
        g.strokeRect(a + 0.4, b + 0.4, s - 0.8, s - 0.8);
      } else if ((grid || mode === 2) && s >= 4) {
        g.strokeStyle = "#23332f33";
        g.lineWidth = 0.7;
        g.strokeRect(a, b, s, s);
      }
    }
  }
  if (screen && building) renderFocus(g, s);
  if (screen && sel && !building) {
    g.strokeStyle = "#005cfa";
    g.lineWidth = 2;
    g.setLineDash([6, 3]);
    g.strokeRect(sel.x * s, sel.y * s, sel.w * s, sel.h * s);
  }
  g.restore();
}
function draw() {
  aim();
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);
  render(ctx, scale, ox, oy, w, h, p.mode, p.lines, true);
  $("zoom").textContent = Math.round((scale / 16) * 100) + "%";
}
const shortcuts = {
  Pencil: "P",
  Eraser: "E",
  Fill: "F",
  Eyedropper: "I",
  Line: "L",
  Rectangle: "R",
  Select: "S",
  Pan: "H",
};
function choose(k) {
  if (building) {
    if (k === "Pan") {
      buildPan = !buildPan;
      syncBuildToolbar();
    }
    return;
  }
  tool = k;
  $("tool").textContent = k;
  canvas.style.cursor = k === "Pan" ? "grab" : "crosshair";
  for (let key in shortcuts) $(key).classList.toggle("active", key === k);
  if (k !== "Select") sel = null;
  draw();
}
for (let k in shortcuts) {
  if (["Line", "Pan"].includes(k))
    $("tools").append(document.createElement("hr"));
  let b = document.createElement("button");
  b.title = k + " (" + shortcuts[k] + ")";
  b.id = k;
  b.innerHTML = icon(k, 21);
  b.onclick = () => choose(k);
  $("tools").append(b);
}
// Interpolate between sampled pointer positions.
function line(a, b, c) {
  let n = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) || 1;
  for (let i = 0; i <= n; i++)
    p.cells[
      idx(
        Math.round(a.x + ((b.x - a.x) * i) / n),
        Math.round(a.y + ((b.y - a.y) * i) / n),
      )
    ] = c;
}
function flood(i) {
  let old = p.cells[i];
  if (old === p.color) return;
  const queue = [i];
  p.cells[i] = p.color;
  function visit(j) {
    if (p.cells[j] === old) {
      p.cells[j] = p.color;
      queue.push(j);
    }
  }
  while (queue.length) {
    let j = queue.pop();
    if (j % p.w) visit(j - 1);
    if (j % p.w < p.w - 1) visit(j + 1);
    visit(j - p.w);
    visit(j + p.w);
  }
}
function each(r, fn) {
  for (let y = 0; y < r.h; y++)
    for (let x = 0; x < r.w; x++) fn(x, y, idx(r.x + x, r.y + y));
}
function point(e) {
  return {
    x: Math.floor((e.offsetX - ox) / scale),
    y: Math.floor((e.offsetY - oy) / scale),
  };
}
let space = false;
canvas.onpointerdown = (e) => {
  if (drag) return;
  if (building) {
    if (space || buildPan || e.button === 1) {
      canvas.setPointerCapture(e.pointerId);
      drag = { k: "Pan", x: e.clientX - ox, y: e.clientY - oy };
    } else if (e.button === 0) {
      const a = point(e);
      if (inside(a.x, a.y)) goBuild(isColumn() ? a.x : a.y);
    }
    return;
  }
  canvas.setPointerCapture(e.pointerId);
  let a = point(e),
    k = space || e.button === 1 ? "Pan" : e.button === 2 ? "Eraser" : tool;
  if (k === "Pan") {
    drag = { k, x: e.clientX - ox, y: e.clientY - oy };
    return;
  }
  if (!inside(a.x, a.y)) {
    sel = null;
    draw();
    return;
  }
  let i = idx(a.x, a.y);
  if (k === "Eyedropper") {
    if (p.cells[i]) {
      setColor(p.cells[i]);
      choose("Pencil");
    }
    return;
  }
  if (k === "Fill") {
    change(() => flood(i));
    return;
  }
  if (
    k === "Select" &&
    sel &&
    a.x >= sel.x &&
    a.x < sel.x + sel.w &&
    a.y >= sel.y &&
    a.y < sel.y + sel.h
  )
    k = "Move";
  drag = { k, a, last: a, source: sel, copy: e.altKey, before: snapshot() };
  stroke(a);
};
function stroke(b) {
  let { a, k, last, source, copy, before } = drag;
  b.x = clamp(b.x, 0, p.w - 1);
  b.y = clamp(b.y, 0, p.h - 1);
  let r = {
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    w: 1 + Math.abs(a.x - b.x),
    h: 1 + Math.abs(a.y - b.y),
  };
  if (k === "Select") sel = r;
  else if (k === "Pencil" || k === "Eraser")
    line(last, b, k === "Pencil" ? p.color : null);
  else {
    p.cells = before.cells.slice();
    if (k === "Line") line(a, b, p.color);
    if (k === "Rectangle") each(r, (x, y, i) => (p.cells[i] = p.color));
    if (k === "Move") {
      sel = {
        ...source,
        x: clamp(source.x + b.x - a.x, 0, p.w - source.w),
        y: clamp(source.y + b.y - a.y, 0, p.h - source.h),
      };
      if (!copy) each(source, (x, y, i) => (p.cells[i] = null));
      each(
        sel,
        (x, y, i) =>
          (p.cells[i] = before.cells[idx(source.x + x, source.y + y)]),
      );
    }
  }
  drag.last = b;
  draw();
}
canvas.onpointermove = (e) => {
  const a = point(e);
  pointer = { x: e.offsetX, y: e.offsetY };
  aim();
  if (!drag) return;
  if (drag.k === "Pan") {
    ox = e.clientX - drag.x;
    oy = e.clientY - drag.y;
    draw();
  } else stroke(a);
};
canvas.onlostpointercapture = () => {
  if (!drag) return;
  if (!["Pan", "Select"].includes(drag.k)) {
    invalidateProgress(drag.before);
    record(drag.before);
    refresh();
  }
  drag = null;
};
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerleave = () => {
  pointer = null;
  aim();
};
// Palette and dialogs
const dialog = document.querySelector("dialog"),
  body = $("body");
function modal(title, content, action, fn) {
  document.querySelector("h2 span").textContent = title;
  body.innerHTML = content;
  $("apply").hidden = !action;
  $("apply").textContent = action || "";
  dialog.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (fn && fn() !== false) dialog.close();
  };
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
$("close").onclick = () => dialog.close();
function menu(title, actions) {
  modal(title, "");
  for (let [name, fn] of Object.entries(actions)) {
    let b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.onclick = () => {
      dialog.close();
      fn();
    };
    body.append(b);
  }
}
function field(id, name, v, min = 1, max = 512, step = 1) {
  return (
    '<label class="row">' +
    name +
    '<input required type="number" id="' +
    id +
    '" min="' +
    min +
    '" max="' +
    max +
    '" step="' +
    step +
    '" value="' +
    v +
    '"></label>'
  );
}
const val = (id) => Number($(id).value);
const dims = () =>
  field("width", "Width (columns)", p.w) +
  field("height", "Height (rows)", p.h);
const valid = (c) => typeof c === "string" && /^#[a-f0-9]{6}$/i.test(c);
function setColor(c) {
  p.color = c;
  $("picker").value = c;
  $("hex").value = c.toUpperCase();
  $("hex").title =
    "RGB " +
    c
      .slice(1)
      .match(/../g)
      .map((x) => parseInt(x, 16))
      .join(", ");
  for (let b of $("colors").children)
    b.classList.toggle("chosen", b.dataset.c === c);
}
function swatches() {
  $("colors").replaceChildren();
  for (let c of p.palette) {
    const b = document.createElement("button");
    b.className = "swatch";
    b.style.background = c;
    b.title = label(c) + " · " + (counts[c] || 0) + " beads";
    b.dataset.c = c;
    b.onclick = () => {
      setColor(c);
      if (["Eyedropper", "Eraser"].includes(tool)) choose("Pencil");
    };
    $("colors").append(b);
  }
  setColor(p.color);
}
$("picker").oninput = (e) => setColor(e.target.value);
$("hex").onchange = (e) => {
  let c = "#" + e.target.value.trim().replace(/^#/, "").toLowerCase();
  if (!valid(c)) notice("Enter six hex digits");
  setColor(valid(c) ? c : p.color);
};
$("add").onclick = () => {
  if (!p.palette.includes(p.color)) change(() => p.palette.push(p.color));
  else notice("Already in palette");
};
$("manage").onclick = () =>
  menu("Palette", {
    "Remove selected swatch": () =>
      change(() => (p.palette = p.palette.filter((c) => c !== p.color))),
    "Use colors in artwork": () => change(() => (p.palette = used.slice())),
    "Restore default palette": () =>
      change(() => (p.palette = palette.slice())),
  });
// A thread bridges empty positions within its span. Split only at the bead limit.
function materials() {
  counts = {};
  for (let c of p.cells) if (c) counts[c] = (counts[c] || 0) + 1;
  used = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  let strands = [],
    mm = 0,
    n = 0,
    required = 0;
  for (let c of used) {
    n += counts[c];
    required += Math.ceil((counts[c] * (100 + p.waste)) / 100);
  }
  for (let i = 0; i < (p.vertical ? p.w : p.h); i++) {
    let positions = [];
    function finish() {
      if (!positions.length) return;
      let start = positions[0],
        end = positions.at(-1),
        length = (end - start + 1) * p.spacing + 10 * p.extra;
      mm += length;
      strands.push({
        axis: i + 1,
        start: start + 1,
        end: end + 1,
        count: positions.length,
        length,
      });
      positions = [];
    }
    for (let j = 0; j < (p.vertical ? p.h : p.w); j++) {
      if (p.cells[p.vertical ? idx(i, j) : idx(j, i)]) positions.push(j);
      if (p.limit && positions.length === p.limit) finish();
    }
    finish();
  }
  return {
    strands,
    n,
    required,
    meters: ((mm * (100 + p.waste)) / 100000).toFixed(3),
  };
}
function inventory(n, numbered = p.mode === 2) {
  return (
    "<table><tr><th>Color</th><th>Beads</th><th>Share</th><th>Buy</th></tr>" +
    used
      .map(
        (c, i) =>
          '<tr><td><i style="background:' +
          c +
          '"></i>' +
          (numbered ? i + 1 + " · " : "") +
          label(c) +
          "</td><td>" +
          counts[c] +
          "</td><td>" +
          ((100 * counts[c]) / n).toFixed(1) +
          "%</td><td>" +
          Math.ceil((counts[c] * (100 + p.waste)) / 100) +
          "</td></tr>",
      )
      .join("") +
    "</table>"
  );
}
// Build mode tracks progress independently for rows and columns. The progress
// field is optional in older projects, and travels with saves / JSON exports.
let building = false,
  buildPan = false;
let buildSound = true,
  audioContext,
  lastTick = -Infinity;
try {
  buildSound = localStorage.getItem("studio-build-sound") !== "off";
} catch {}

function emptyProgress(q) {
  const entry = () => ({ position: 0, done: [], reverse: false });
  return {
    axis: q.vertical ? "columns" : "rows",
    columns: entry(),
    rows: entry(),
  };
}
function normalizeProgress(q) {
  const old = q.progress;
  const next = emptyProgress(q);
  if (old && ["columns", "rows"].includes(old.axis)) next.axis = old.axis;
  for (const axis of ["columns", "rows"]) {
    const length = axis === "columns" ? q.w : q.h;
    const previous = old?.[axis];
    if (!previous) continue;
    next[axis] = {
      position: clamp(
        Number.isInteger(previous.position) ? previous.position : 0,
        0,
        length - 1,
      ),
      reverse: previous.reverse === true,
      done: Array.isArray(previous.done)
        ? [
            ...new Set(
              previous.done.filter(
                (i) => Number.isInteger(i) && i >= 0 && i < length,
              ),
            ),
          ]
        : [],
    };
  }
  q.progress = next;
}
function buildState() {
  if (!p.progress) normalizeProgress(p);
  return p.progress[p.progress.axis];
}
const isColumn = () => p.progress.axis === "columns";
const axisLength = () => (isColumn() ? p.w : p.h);
const axisName = () => (isColumn() ? "Column" : "Row");
function strandCells(position, column = isColumn()) {
  return Array.from(
    { length: column ? p.h : p.w },
    (_, i) => p.cells[column ? idx(position, i) : idx(i, position)],
  );
}
function invalidateProgress(before) {
  if (p.w !== before.w || p.h !== before.h) {
    p.progress = emptyProgress(p);
    return;
  }
  if (!p.progress) return;
  if (
    p.vertical !== before.vertical &&
    !p.progress.columns.done.length &&
    !p.progress.rows.done.length
  )
    p.progress.axis = p.vertical ? "columns" : "rows";
  if (!p.progress.rows.done.length && !p.progress.columns.done.length) return;
  // Mark changed rows and columns unfinished so edited bead runs cannot
  // accidentally remain checked off.
  const rows = new Set(),
    columns = new Set();
  for (let i = 0; i < p.cells.length; i++)
    if (p.cells[i] !== before.cells[i]) {
      rows.add(Math.floor(i / p.w));
      columns.add(i % p.w);
    }
  p.progress.rows.done = p.progress.rows.done.filter((i) => !rows.has(i));
  p.progress.columns.done = p.progress.columns.done.filter(
    (i) => !columns.has(i),
  );
}
let occupied = [];
function refreshOccupied() {
  occupied = Array.from({ length: axisLength() }, (_, i) => i).filter((i) =>
    strandCells(i).some(Boolean),
  );
  const state = buildState();
  state.done = state.done.filter((i) => occupied.includes(i));
}

// Soft plucked notes, generated locally with Web Audio. No media files or
// network calls. Slider sounds are rate limited.
function playBuildSound(done = false) {
  if (!buildSound || performance.now() - lastTick < (done ? 25 : 85)) return;
  lastTick = performance.now();
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audioContext ||= new Audio();
    if (audioContext.state === "suspended")
      audioContext.resume().catch(() => {});
    const t = audioContext.currentTime;
    const notes = done ? [440, 554.37, 659.25] : [440, 660];
    notes.forEach((frequency, i) => {
      const start = t + i * (done ? 0.048 : 0.007);
      const oscillator = audioContext.createOscillator(),
        gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(
        done ? 0.036 : i ? 0.014 : 0.045,
        start + 0.012,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        start + (done ? 0.32 : 0.18),
      );
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + (done ? 0.34 : 0.2));
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
    });
  } catch {} // Unsupported audio never prevents pattern navigation.
}
function updateSoundButton() {
  $("build-sound").innerHTML = icon(buildSound ? "volume" : "mute");
  $("build-sound").setAttribute("aria-pressed", String(buildSound));
  $("build-sound").title = buildSound
    ? "Mute build sounds"
    : "Enable build sounds";
  $("build-sound").setAttribute("aria-label", $("build-sound").title);
}
$("build-sound").onclick = () => {
  buildSound = !buildSound;
  try {
    localStorage.setItem("studio-build-sound", buildSound ? "on" : "off");
  } catch {}
  updateSoundButton();
  if (buildSound) playBuildSound();
};

function chip(c) {
  return (
    '<span class="build-chip" style="' +
    (c ? "background:" + c : "") +
    '"></span>'
  );
}
function renderBuild() {
  if (!building) return;
  const state = buildState(),
    column = isColumn(),
    type = axisName();
  const position = state.position;
  const cells = strandCells(position);
  const present = cells.filter(Boolean);
  const stock = new Map();
  for (const c of present) stock.set(c, (stock.get(c) || 0) + 1);
  const total = occupied.length;
  const done = state.done.length;
  const checked = state.done.includes(position);
  const complete = total > 0 && done === total;
  $("build-location").textContent =
    type + " " + (position + 1) + " / " + axisLength();
  $("build-completion").textContent =
    done + " of " + total + " occupied " + p.progress.axis + " done";
  $("build-meter").firstElementChild.style.width =
    (total ? (100 * done) / total : 0) + "%";
  $("build-meter").setAttribute(
    "aria-valuenow",
    String(total ? Math.round((100 * done) / total) : 0),
  );
  $("build-meter").setAttribute(
    "aria-valuetext",
    $("build-completion").textContent,
  );
  $("build-slider").max = axisLength();
  $("build-slider").value = position + 1;
  $("build-slider").setAttribute("aria-label", "Current " + type.toLowerCase());
  $("build-slider").setAttribute(
    "aria-valuetext",
    type + " " + (position + 1) + " of " + axisLength(),
  );
  $("build-back").disabled = position === 0;
  $("build-next").disabled = position === axisLength() - 1;
  $("build-done").disabled = !present.length;
  $("build-done").innerHTML =
    icon(checked ? "undo" : "check") +
    (checked ? "Mark unfinished" : "Done & next");
  $("build-state").innerHTML = complete
    ? icon("check") + "All occupied " + p.progress.axis + " completed!"
    : checked
      ? icon("check") + type + " completed"
      : present.length
        ? "Ready to thread"
        : "Empty " + type.toLowerCase() + " · skip this position";
  for (const button of $("build-axis").children) {
    const active = button.dataset.axis === p.progress.axis;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  const order = $("build-order");
  order.options[0].text = column ? "Top to bottom" : "Left to right";
  order.options[1].text = column ? "Bottom to top" : "Right to left";
  order.value = state.reverse ? "reverse" : "forward";
  // Count only the current row/column, with no waste allowance.
  const strandCount =
    p.limit && p.vertical === column ? Math.ceil(present.length / p.limit) : 0;
  $("build-stats").innerHTML =
    "<div><b>" +
    present.length +
    "</b>Beads</div><div><b>" +
    stock.size +
    "</b>Colors</div>" +
    (strandCount > 1 ? "<div><b>" + strandCount + "</b>Strands</div>" : "");
  $("build-inventory").innerHTML = stock.size
    ? [...stock]
        .sort((a, b) => b[1] - a[1])
        .map(
          ([c, n]) =>
            '<div class="build-color"><span class="build-color-name">' +
            chip(c) +
            '<span class="build-name" title="' +
            label(c) +
            " · " +
            c +
            '">' +
            label(c) +
            "</span></span><b>×" +
            n +
            "</b></div>",
        )
        .join("")
    : "<small>No beads needed.</small>";

  // Trim empty ends, retain interior gaps, and group adjacent equal colors.
  // When strand settings split a column, the run at that boundary is split too.
  const first = cells.findIndex(Boolean),
    last = cells.findLastIndex(Boolean);
  const entries = [];
  if (first >= 0) {
    let placed = 0,
      part = 0;
    for (let i = first; i <= last; i++) {
      const boundary =
        p.limit && p.vertical === column && placed && placed % p.limit === 0;
      if (cells[i] && boundary) part++;
      entries.push({ c: cells[i], i, part: !cells[i] && boundary ? -1 : part });
      if (cells[i]) placed++;
    }
  }
  if (state.reverse) entries.reverse();
  const runs = [];
  for (const { c, i, part } of entries) {
    const previous = runs.at(-1);
    if (previous && previous.c === c && previous.part === part) {
      previous.count++;
      previous.end = i;
    } else runs.push({ c, start: i, end: i, count: 1, part });
  }
  $("build-order-note").textContent =
    (column ? "Row" : "Column") +
    " positions · " +
    order.options[order.selectedIndex].text.toLowerCase() +
    (strandCount > 1 ? " · " + strandCount + " planned strands" : "");
  $("build-sequence").innerHTML = runs.length
    ? runs
        .map((r, i) => {
          const separator =
            strandCount > 1 && (i === 0 || r.part !== runs[i - 1].part)
              ? '<small class="strand-separator">' +
                (r.part < 0 ? "Between strands" : "Strand " + (r.part + 1)) +
                "</small>"
              : "";
          return (
            separator +
            '<div class="build-run' +
            (r.c ? "" : " build-gap") +
            '"><span class="run-position">' +
            (r.start + 1) +
            (r.start === r.end ? "" : "–" + (r.end + 1)) +
            '</span><span class="run-color">' +
            chip(r.c) +
            (r.c ? label(r.c) : "Gap") +
            '</span><span class="run-count">×' +
            r.count +
            "</span></div>"
          );
        })
        .join("")
    : "<small>No threading needed.</small>";
}
function syncBuildToolbar() {
  document.documentElement.classList.toggle("building", building);
  $("build").classList.toggle("active", building);
  $("build").setAttribute("aria-pressed", String(building));
  $("build").innerHTML =
    icon("focus") + (building ? "Edit mode" : "Build mode");
  $("build").title = building
    ? "Return to editing"
    : "Follow your physical pattern";
  $("build-controls").hidden = !building;
  $("build-panel").hidden = !building;
  $("build-view-wrap").hidden = !building;
  $("build-view").value = p.mode;
  [...$("modes").children].forEach((b, i) =>
    b.classList.toggle("active", i === p.mode),
  );
  document
    .querySelectorAll(".design-panel")
    .forEach((el) => (el.hidden = building));
  for (const id of ["size", "edit", "import"]) $(id).disabled = building;
  $("undo").disabled = building || !historyBack.length;
  $("redo").disabled = building || !ahead.length;
  for (const key in shortcuts) {
    $(key).disabled = building && key !== "Pan";
    $(key).classList.toggle(
      "active",
      building ? key === "Pan" && buildPan : key === tool,
    );
  }
  $("tool").textContent = building ? "Build mode" : tool;
  canvas.style.cursor = building
    ? buildPan
      ? "grab"
      : "pointer"
    : tool === "Pan"
      ? "grab"
      : "crosshair";
}
function setBuilding(on) {
  if (drag) return;
  building = on;
  buildPan = false;
  sel = null;
  syncBuildToolbar();
  if (building) {
    refreshOccupied();
    renderBuild();
    updateSoundButton();
  }
  fit();
}
$("build").onclick = () => setBuilding(!building);
$("build-view").onchange = (e) => {
  p.mode = Number(e.target.value);
  draw();
};
function focusInView() {
  const middle = (buildState().position + 0.5) * scale;
  if (isColumn()) {
    const screen = ox + middle;
    if (
      screen < Math.min(scale / 2, canvas.clientWidth / 2) ||
      screen > canvas.clientWidth - Math.min(scale / 2, canvas.clientWidth / 2)
    )
      ox = canvas.clientWidth / 2 - middle;
  } else {
    const available = Math.max(1, canvas.clientHeight - 55);
    const screen = oy + middle;
    if (
      screen < Math.min(scale / 2, available / 2) ||
      screen > available - Math.min(scale / 2, available / 2)
    )
      oy = available / 2 - middle;
  }
}
function goBuild(position, sound = true) {
  const state = buildState();
  position = clamp(position, 0, axisLength() - 1);
  if (state.position === position) return;
  state.position = position;
  focusInView();
  renderBuild();
  draw();
  if (sound) playBuildSound();
}
$("build-slider").oninput = (e) => goBuild(Number(e.target.value) - 1);
$("build-back").onclick = () => goBuild(buildState().position - 1);
$("build-next").onclick = () => goBuild(buildState().position + 1);
$("build-done").onclick = () => {
  const state = buildState(),
    pos = state.position;
  if (!occupied.includes(pos)) return;
  if (state.done.includes(pos)) {
    state.done = state.done.filter((i) => i !== pos);
    renderBuild();
    draw();
    playBuildSound();
    return;
  }
  state.done.push(pos);
  const pending = occupied.filter((i) => !state.done.includes(i));
  const next = pending.find((i) => i > pos) ?? pending[0];
  if (next !== undefined) goBuild(next, false);
  else {
    renderBuild();
    draw();
  }
  playBuildSound(true);
};
for (const b of $("build-axis").children)
  b.onclick = () => {
    if (p.progress.axis === b.dataset.axis) return;
    p.progress.axis = b.dataset.axis;
    refreshOccupied();
    focusInView();
    renderBuild();
    draw();
    playBuildSound();
  };
$("build-order").onchange = (e) => {
  buildState().reverse = e.target.value === "reverse";
  renderBuild();
  playBuildSound();
};
$("build-reset").onclick = () => {
  if (!confirm("Reset completed " + p.progress.axis + " for this project?"))
    return;
  buildState().done = [];
  buildState().position = occupied[0] ?? 0;
  focusInView();
  renderBuild();
  draw();
};

// Draw the dimmed regions only on the on-screen canvas, so PNG and printed
// patterns stay untouched. The active line retains its original bead colors.
function renderFocus(g, s) {
  const column = isColumn(),
    max = (column ? p.w : p.h) * s;
  const start = buildState().position * s,
    end = start + s;
  const cross = (column ? p.h : p.w) * s;
  g.save();
  g.beginPath();
  g.rect(0, 0, p.w * s, p.h * s);
  g.clip();
  const shade = (from, to, left) => {
    if (to <= from) return;
    g.fillStyle = "rgba(12, 20, 25, .64)";
    if (column) g.fillRect(from, 0, to - from, cross);
    else g.fillRect(0, from, cross, to - from);
    const band = Math.min(s * 2.5, to - from);
    const a = left ? to - band : from,
      b = left ? to : from + band;
    const gradient = column
      ? g.createLinearGradient(a, 0, b, 0)
      : g.createLinearGradient(0, a, 0, b);
    gradient.addColorStop(left ? 0 : 1, "rgba(7, 14, 20, 0)");
    gradient.addColorStop(left ? 1 : 0, "rgba(7, 14, 20, .55)");
    g.fillStyle = gradient;
    if (column) g.fillRect(a, 0, b - a, cross);
    else g.fillRect(0, a, cross, b - a);
  };
  shade(0, start, true);
  shade(end, max, false);
  const width = Math.min(1.7, s * 0.18);
  g.strokeStyle = "#a9f6dd";
  g.lineWidth = width;
  if (column)
    g.strokeRect(start + width / 2, width / 2, s - width, cross - width);
  else g.strokeRect(width / 2, start + width / 2, cross - width, s - width);
  g.restore();
}

function refresh(reset = false) {
  normalizeProgress(p);
  const { n, strands, meters, required } = materials();
  $("stats").innerHTML = [
    [n, "Beads"],
    [used.length, "Colors"],
    [strands.length, "Strands"],
  ]
    .map(([v, k]) => "<div><b>" + v.toLocaleString() + "</b>" + k + "</div>")
    .join("");
  $("inventory").innerHTML =
    (n ? inventory(n) : "<p>Paint a bead to start your inventory.</p>") +
    "<p>Buy " +
    required +
    " beads · " +
    meters +
    " m string<br><small>Includes " +
    p.waste +
    "% extra · " +
    (p.vertical ? "Vertical" : "Horizontal") +
    "</small></p>";
  $("total").textContent = n.toLocaleString() + " beads";
  $("size").innerHTML = icon("resize") + p.w + " × " + p.h;
  $("name").value = p.name;
  $("lines").checked = p.lines;
  [...$("modes").children].forEach((b, i) =>
    b.classList.toggle("active", i === p.mode),
  );
  syncBuildToolbar();
  if (building) {
    refreshOccupied();
    renderBuild();
  }
  swatches();
  reset ? fit() : draw();
}
const assumptions =
  "<p>Each occupied column or row starts a strand. Empty ends are trimmed. Interior gaps use string but no beads. Each strand spans one spacing per position plus the total allowance for both ends. Extra stock is rounded up per color.</p>";
$("settings").onclick = () => {
  modal(
    "Strand settings",
    '<label class="row">Direction<select id="direction"><option>Vertical</option><option>Horizontal</option></select></label>' +
      field("limit", "Max beads per strand", p.limit, 0) +
      "<small>0 keeps each row or column together.</small>" +
      field("spacing", "Bead spacing (mm)", p.spacing, 0.01, 1000, 0.01) +
      field("extra", "Allowance per strand (cm)", p.extra, 0, 10000, 0.01) +
      field("waste", "Extra stock (%)", p.waste, 0, 1000) +
      assumptions,
    "Apply settings",
    () =>
      change(() => {
        p.vertical = !$("direction").selectedIndex;
        for (let k of ["limit", "spacing", "extra", "waste"]) p[k] = val(k);
      }),
  );
  $("direction").selectedIndex = +!p.vertical;
};
function plan() {
  let { strands, n, meters, required } = materials();
  return (
    "<b>" +
    n +
    " beads · " +
    strands.length +
    " strands</b>Buy " +
    required +
    " beads and " +
    meters +
    " m of string with " +
    p.waste +
    "% extra." +
    assumptions +
    "<table><tr><th>" +
    (p.vertical ? "Column" : "Row") +
    "</th><th>Positions</th><th>Beads</th><th>Cut (cm)</th></tr>" +
    strands
      .map(
        (s) =>
          "<tr><td>" +
          s.axis +
          "</td><td>" +
          s.start +
          "–" +
          s.end +
          "</td><td>" +
          s.count +
          "</td><td>" +
          (s.length / 10).toFixed(3) +
          "</td></tr>",
      )
      .join("") +
    "</table>"
  );
}
$("plan").onclick = () =>
  modal("Strand plan", plan(), "Edit settings", () => {
    $("settings").click();
    return false;
  });
[...$("modes").children].forEach(
  (b, i) =>
    (b.onclick = () => {
      p.mode = i;
      refresh();
      if (i === 2 && scale < 8) notice("Zoom in to see color numbers");
    }),
);
$("lines").onchange = (e) => {
  p.lines = e.target.checked;
  draw();
};
$("name").onchange = (e) =>
  (e.target.value = p.name = e.target.value.trim() || "Untitled");
// Conversion samples RGBA at output resolution, then splits weighted color boxes.
function reduce(samples, max) {
  const freq = new Map();
  for (let c of samples)
    if (c) {
      let key = c.join();
      if (freq.has(key)) freq.get(key).n++;
      else freq.set(key, { c, n: 1 });
    }
  let boxes = freq.size ? [Array.from(freq.values())] : [];
  while (boxes.length < max) {
    let score = 0,
      index = -1,
      axis;
    boxes.forEach((box, i) => {
      if (box.length < 2) return;
      for (let k = 0; k < 3; k++) {
        let lo = 255,
          hi = 0,
          n = 0;
        for (let a of box) {
          lo = Math.min(lo, a.c[k]);
          hi = Math.max(hi, a.c[k]);
          n += a.n;
        }
        let v = (hi - lo) * Math.sqrt(n);
        if (v > score) {
          score = v;
          axis = k;
          index = i;
        }
      }
    });
    if (index < 0) break;
    let box = boxes.splice(index, 1)[0].sort((a, b) => a.c[axis] - b.c[axis]);
    let mid = box.reduce((s, a) => s + a.n, 0) / 2,
      j = 0;
    while (j < box.length - 1 && mid > 0) mid -= box[j++].n;
    boxes.push(box.slice(0, j), box.slice(j));
  }
  return boxes.map((box) =>
    [0, 1, 2].map((k) =>
      Math.round(
        box.reduce((s, a) => s + a.c[k] * a.n, 0) /
          box.reduce((s, a) => s + a.n, 0),
      ),
    ),
  );
}
// Measure transitions in both directions. Enlarged sprites have many strong
// edges at a common interval, even after mild compression or resizing.
function estimateGrid(edgesX, edgesY, w, h) {
  function evidence(edges) {
    const total = edges.reduce((a, b) => a + b, 0);
    return (step) => {
      if (!total) return 0;
      let re = 0,
        im = 0;
      for (let i = 0; i < edges.length; i++)
        if (edges[i]) {
          const angle = (i * 2 * Math.PI) / step;
          re += edges[i] * Math.cos(angle);
          im += edges[i] * Math.sin(angle);
        }
      return Math.hypot(re, im) / total;
    };
  }
  const scoreX = evidence(edgesX),
    scoreY = evidence(edgesY);
  const longest = Math.max(w, h);
  let best = 0,
    step = 1;
  for (let n = 4; n <= Math.min(512, Math.floor(longest / 2)); n++) {
    const pitch = longest / n,
      x = scoreX(pitch),
      y = scoreY(pitch);
    const aligned =
      Math.abs(w / pitch - Math.round(w / pitch)) +
      Math.abs(h / pitch - Math.round(h / pitch));
    const score = (x + y) / 2 - 0.2 * aligned;
    if (Math.min(x, y) > 0.27 && score > best + 0.015) {
      best = score;
      step = pitch;
    }
  }
  return best > 0.46 ? step : 1;
}
function inspectImage(img) {
  const source = document.createElement("canvas");
  const factor = Math.min(
    1,
    2400 / Math.max(img.naturalWidth, img.naturalHeight),
  );
  const W = (source.width = Math.max(1, Math.round(img.naturalWidth * factor))),
    H = (source.height = Math.max(1, Math.round(img.naturalHeight * factor)));
  const g = source.getContext("2d");
  g.drawImage(img, 0, 0, W, H);
  const pixels = g.getImageData(0, 0, W, H),
    d = pixels.data;
  // Remove only pale pixels connected to the outer border. Enclosed
  // highlights and internal white details are preserved.
  const seen = new Uint8Array(W * H),
    queue = new Int32Array(W * H);
  let end = 0,
    white = 0;
  function visit(i) {
    if (seen[i]) return;
    const j = i * 4;
    if (d[j + 3] < 32 || Math.min(d[j], d[j + 1], d[j + 2]) >= 234) {
      if (d[j + 3] >= 32) white++;
      seen[i] = 1;
      queue[end++] = i;
      d[j + 3] = 0;
    }
  }
  for (let x = 0; x < W; x++) {
    visit(x);
    visit((H - 1) * W + x);
  }
  for (let y = 0; y < H; y++) {
    visit(y * W);
    visit(y * W + W - 1);
  }
  for (let k = 0; k < end; k++) {
    const i = queue[k];
    if (i % W) visit(i - 1);
    if (i % W < W - 1) visit(i + 1);
    if (i >= W) visit(i - W);
    if (i < W * (H - 1)) visit(i + W);
  }
  let left = W,
    right = -1,
    top = H,
    bottom = -1;
  const ex = new Float64Array(W),
    ey = new Float64Array(H),
    colors = new Set();
  function diff(a, b) {
    const v = Math.max(
      Math.abs(d[a + 3] - d[b + 3]),
      Math.abs(d[a] - d[b]),
      Math.abs(d[a + 1] - d[b + 1]),
      Math.abs(d[a + 2] - d[b + 2]),
    );
    return v > 26 ? v : 0;
  }
  for (let i = 0; i < W * H; i++) {
    const j = i * 4;
    if (d[j + 3] < 128) continue;
    const x = i % W,
      y = Math.floor(i / W);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
    if (colors.size <= 64)
      colors.add((d[j] << 16) + (d[j + 1] << 8) + d[j + 2]);
    if (x) ex[x] += d[j - 1] >= 128 ? diff(j, j - 4) : 100;
    if (x < W - 1 && d[j + 7] < 128) ex[x + 1] += 100;
    if (y) ey[y] += d[j - W * 4 + 3] >= 128 ? diff(j, j - W * 4) : 100;
    if (y < H - 1 && d[j + W * 4 + 3] < 128) ey[y + 1] += 100;
  }
  if (right < 0) {
    left = top = 0;
    right = W - 1;
    bottom = H - 1;
    white = 0;
  } else g.putImageData(pixels, 0, 0);
  const w = right - left + 1,
    h = bottom - top + 1;
  const step = estimateGrid(ex, ey, w, h);
  const pixel =
    step > 1 ||
    (Math.max(w, h) <= 512 && (colors.size <= 64 || Math.max(w, h) <= 96));
  return {
    source,
    W,
    H,
    left,
    top,
    w,
    h,
    step,
    pixel,
    white,
    colors: colors.size,
  };
}
function convert(img, info) {
  const w = val("width"),
    h = val("height"),
    out = $("preview");
  out.width = w;
  out.height = h;
  const g = out.getContext("2d"),
    mode = $("crop").selectedIndex;
  const trim = $("trim").checked,
    remove = $("background").checked;
  const sw = trim ? info.w : info.W,
    sh = trim ? info.h : info.H;
  const f = (mode === 1 ? Math.max : Math.min)(w / sw, h / sh);
  // Snap near-matching sprite ratios to the grid to avoid a single
  // empty column from antialiased margins or rounded source bounds.
  const snap =
    mode === 2 ||
    ($("sharp").checked &&
      Math.abs(w - sw * f) < 1 &&
      Math.abs(h - sh * f) < 1);
  const a = snap ? w : Math.round(sw * f) || 1,
    b = snap ? h : Math.round(sh * f) || 1;
  if (!$("alpha").checked) {
    g.fillStyle = "white";
    g.fillRect(0, 0, w, h);
  }
  g.imageSmoothingEnabled = !$("sharp").checked;
  g.imageSmoothingQuality = "high";
  const rx = remove ? 1 : img.naturalWidth / info.W,
    ry = remove ? 1 : img.naturalHeight / info.H;
  g.drawImage(
    remove ? info.source : img,
    trim ? info.left * rx : 0,
    trim ? info.top * ry : 0,
    sw * rx,
    sh * ry,
    Math.floor((w - a) / 2),
    Math.floor((h - b) / 2),
    a,
    b,
  );
  const data = g.getImageData(0, 0, w, h).data,
    samples = [],
    light = val("light"),
    sat = val("sat") / 100,
    contrast = val("contrast") / 100;
  for (let i = 0; i < data.length; i += 4) {
    let gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    samples.push(
      data[i + 3] < 128
        ? null
        : [0, 1, 2].map((k) =>
            clamp(
              Math.round(
                (gray + (data[i + k] - gray) * sat - 128) * contrast +
                  128 +
                  light,
              ),
              0,
              255,
            ),
          ),
    );
  }
  const colors = reduce(samples, val("amount")),
    hexes = colors.map(
      (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""),
    );
  const dither = $("dither").checked;
  g.clearRect(0, 0, w, h);
  const cells = samples.map((c, i) => {
    if (!c) return null;
    let best = Infinity,
      id = 0,
      x = i % w,
      y = Math.floor(i / w);
    colors.forEach((v, j) => {
      let d = (c[0] - v[0]) ** 2 + (c[1] - v[1]) ** 2 + (c[2] - v[2]) ** 2;
      if (d < best) {
        best = d;
        id = j;
      }
    });
    if (dither)
      for (let [dx, dy, m] of [
        [1, 0, 7],
        [-1, 1, 3],
        [0, 1, 5],
        [1, 1, 1],
      ]) {
        let next = samples[i + dx + dy * w];
        if (x + dx >= 0 && x + dx < w && next)
          for (let k = 0; k < 3; k++)
            next[k] += ((c[k] - colors[id][k]) * m) / 16;
      }
    g.fillStyle = hexes[id];
    g.fillRect(x, y, 1, 1);
    return hexes[id];
  });
  return { w, h, cells, palette: [...new Set(hexes)] };
}
$("import").onclick = () => $("image").click();
$("image").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const img = new Image();
  img.src = URL.createObjectURL(file);
  try {
    await img.decode();
  } catch {
    notice("Cannot decode this image");
    return;
  } finally {
    URL.revokeObjectURL(img.src);
  }
  const info = inspectImage(img);
  let result, delay;
  const check = (id, text, on) =>
    '<label class="row">' +
    text +
    '<input id="' +
    id +
    '" type="checkbox" ' +
    (on ? "checked" : "") +
    "></label>";
  function preview() {
    if (!dialog.querySelector("form").checkValidity()) return;
    result = convert(img, info);
    $("summary").textContent =
      "Preview · " +
      result.w +
      " × " +
      result.h +
      " · " +
      result.palette.length +
      " colors";
  }
  modal(
    "Convert image",
    `
 <div class="compare"><div>Original<img id="original" alt="Original"></div><div><span id="summary">Preview</span><canvas id="preview"></canvas></div></div>
 <div id="suggestion"></div>
 <div id="presets"><button type="button" id="suggest">Suggested grid</button><button type="button" id="current">Current grid</button><button type="button" id="half">½ size</button><button type="button" id="double">2× size</button></div>
 <div class="pair">${field("width", "Width", p.w)}${field("height", "Height", p.h)}
 ${check("lock", "Lock proportions", true)}${check("sharp", "Pixel art · sharp edges", info.pixel)}
 ${check("trim", "Trim outer margins", true)}${check("background", "Clear outer white", info.white > 0 && info.pixel)}
 <label class="row">Placement<select id="crop"><option>Fit inside</option><option>Crop to fill</option><option>Stretch</option></select></label>
 ${field("amount", "Max colors", info.pixel ? (info.colors <= 64 ? Math.max(12, info.colors) : 16) : 12, 1, 64)}</div>
 <details><summary>Color and transparency</summary>
 ${field("light", "Brightness", 0, -255, 255)}${field("contrast", "Contrast (%)", 100, 0, 300)}${field("sat", "Saturation (%)", 100, 0, 300)}
 ${check("alpha", "Keep transparency", true)}${check("dither", "Dither", false)}</details>`,
    "Replace design",
    () => {
      clearTimeout(delay);
      preview();
      change(() => {
        Object.assign(p, result);
        p.color = p.palette[0] || palette[0];
        sel = null;
      }, true);
    },
  );
  $("original").replaceWith(img);
  $("background").disabled = !info.white;
  const bounds = () =>
    $("trim").checked ? [info.w, info.h] : [info.W, info.H];
  function size(w, h) {
    $("width").value = clamp(Math.round(w), 1, 512);
    $("height").value = clamp(Math.round(h), 1, 512);
    clearTimeout(delay);
    preview();
  }
  function suggest() {
    const [w, h] = bounds();
    const f = info.pixel ? 1 / info.step : Math.max(p.w, p.h) / Math.max(w, h);
    const ratio = Math.min(f, 512 / Math.max(w, h));
    $("lock").checked = true;
    size(w * ratio, h * ratio);
    $("suggestion").textContent =
      (info.step > 1
        ? "Estimated pixel grid"
        : info.pixel
          ? "Source pixels"
          : "Proportional fit") +
      " · " +
      val("width") +
      " × " +
      val("height");
  }
  $("suggest").onclick = suggest;
  $("current").onclick = () => {
    $("lock").checked = false;
    size(p.w, p.h);
  };
  for (const [id, f] of [
    ["half", 0.5],
    ["double", 2],
  ])
    $(id).onclick = () => {
      const factor = Math.min(
        f,
        512 / Math.max(1, val("width"), val("height")),
      );
      size(val("width") * factor, val("height") * factor);
    };
  body.oninput = (e) => {
    const id = e.target.id;
    if (id === "trim") return suggest();
    if ($("lock").checked && ["width", "height", "lock"].includes(id)) {
      const [w, h] = bounds();
      const vertical = id === "height",
        from = vertical ? "height" : "width",
        to = vertical ? "width" : "height";
      if (val(from) > 0)
        $(to).value = clamp(
          Math.round(val(from) * (vertical ? w / h : h / w)),
          1,
          512,
        );
    }
    clearTimeout(delay);
    delay = setTimeout(preview, 90);
  };
  dialog.addEventListener(
    "close",
    () => {
      clearTimeout(delay);
      body.oninput = null;
    },
    { once: true },
  );
  suggest();
};
// Project files and local storage
function loadProject(q) {
  let number = (v, min, max, integer = false) =>
    Number.isFinite(v) &&
    v >= min &&
    v <= max &&
    (!integer || Number.isInteger(v));
  if (
    !q ||
    !number(q.w, 1, 512, true) ||
    !number(q.h, 1, 512, true) ||
    !Array.isArray(q.cells) ||
    q.cells.length !== q.w * q.h ||
    !q.cells.every((c) => c === null || valid(c)) ||
    !Array.isArray(q.palette) ||
    !q.palette.every(valid) ||
    !valid(q.color) ||
    typeof q.name !== "string" ||
    !q.name.trim() ||
    q.name.length > 90 ||
    !number(q.mode, 0, 2, true) ||
    typeof q.lines !== "boolean" ||
    typeof q.vertical !== "boolean" ||
    !number(q.limit, 0, 512, true) ||
    !number(q.spacing, 0.01, 1000) ||
    !number(q.extra, 0, 10000) ||
    !number(q.waste, 0, 1000)
  )
    throw Error("Invalid project");
  change(() => {
    p = q;
    normalizeProgress(p);
    sel = null;
    if (!building) choose("Pencil");
  }, true);
}
const prefix = "bead-studio:";
$("save").onclick = () => {
  try {
    let key = prefix + p.name;
    if (
      localStorage.getItem(key) &&
      !confirm("Replace the saved copy of " + p.name + "?")
    )
      return;
    localStorage.setItem(key, JSON.stringify(p));
    notice("Saved on this browser");
  } catch {
    notice("Local storage unavailable or full. Export JSON instead.");
  }
};
$("open").onclick = () => {
  let actions = new Map([
    ["Import JSON…", () => $("json").click()],
    ["Example · Rainbow trout", () => loadProject(trout())],
  ]);
  try {
    for (let key of Object.keys(localStorage).sort())
      if (key.startsWith(prefix))
        actions.set("Saved · " + key.slice(prefix.length), () => {
          try {
            loadProject(JSON.parse(localStorage.getItem(key)));
          } catch {
            notice("Cannot open saved project");
          }
        });
  } catch {
    notice("Browser storage unavailable");
  }
  menu("Open project", Object.fromEntries(actions));
};
$("json").onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    loadProject(JSON.parse(await f.text()));
  } catch {
    notice("Invalid Bead Studio project");
  }
};
function download(blob, ext) {
  if (!blob) return notice("Export failed");
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = p.name + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function raster(mode) {
  const out = document.createElement("canvas"),
    s = Math.min(32, Math.floor(4096 / Math.max(p.w, p.h)));
  out.width = p.w * s;
  out.height = p.h * s;
  render(
    out.getContext("2d"),
    s,
    0,
    0,
    out.width,
    out.height,
    mode,
    mode === 2,
  );
  return out;
}
// Tile large patterns so the printed numbers stay legible on letter or A4.
async function printPattern() {
  const article = document.querySelector("article"),
    n = materials().n;
  article.replaceChildren();
  const images = [];
  for (let y = 0; y < p.h; y += 60)
    for (let x = 0; x < p.w; x += 48) {
      const w = Math.min(48, p.w - x),
        h = Math.min(60, p.h - y),
        s = 24;
      const sheet = document.createElement("div"),
        heading = document.createElement("h3");
      heading.textContent =
        p.name +
        " · Columns " +
        (x + 1) +
        "–" +
        (x + w) +
        " · Rows " +
        (y + 1) +
        "–" +
        (y + h);
      sheet.style.breakAfter = "page";
      const page = document.createElement("canvas");
      page.width = w * s;
      page.height = h * s;
      render(
        page.getContext("2d"),
        s,
        -x * s,
        -y * s,
        page.width,
        page.height,
        2,
        true,
      );
      const img = new Image();
      img.style.width = (w / 48) * 100 + "%";
      img.src = page.toDataURL();
      images.push(img.decode());
      sheet.append(heading, img);
      article.append(sheet);
    }
  article.insertAdjacentHTML("beforeend", inventory(n, true) + plan());
  await Promise.all(images);
  window.print();
}
window.onafterprint = () => document.querySelector("article").replaceChildren();
$("export").onclick = () =>
  menu("Export", {
    "Project · JSON": () =>
      download(
        new Blob([JSON.stringify(p)], { type: "application/json" }),
        ".json",
      ),
    "Artwork · PNG": () => raster(p.mode).toBlob((b) => download(b, ".png")),
    "Inventory · CSV": () =>
      download(
        new Blob(
          [
            "ID,Hex,Beads,Buy\n" +
              used
                .map((c, i) =>
                  [
                    i + 1,
                    c,
                    counts[c],
                    Math.ceil((counts[c] * (100 + p.waste)) / 100),
                  ].join(","),
                )
                .join("\n"),
          ],
          { type: "text/csv" },
        ),
        ".csv",
      ),
    "Print pattern and strand plan": printPattern,
  });
$("fresh").onclick = () =>
  modal(
    "New project",
    '<label class="row">Project name<input id="title" maxlength="90" value="Untitled" required></label>' +
      dims(),
    "Create project",
    () =>
      loadProject(
        blank(
          val("width"),
          val("height"),
          $("title").value.trim() || "Untitled",
        ),
      ),
  );
$("size").onclick = () =>
  modal(
    "Resize grid",
    dims() +
      "<p>Artwork stays anchored at the top left. Shrinking crops the right or bottom edge.</p>",
    "Resize",
    () =>
      change(() => {
        const w = val("width"),
          h = val("height");
        p.cells = Array.from({ length: w * h }, (_, i) => {
          let x = i % w,
            y = Math.floor(i / w);
          return inside(x, y) ? p.cells[idx(x, y)] : null;
        });
        p.w = w;
        p.h = h;
        sel = null;
      }, true),
  );
function transform(kind) {
  change(() => {
    const r = sel || { x: 0, y: 0, w: p.w, h: p.h },
      old = p.cells.slice();
    each(
      r,
      (x, y, i) =>
        (p.cells[i] =
          kind === "clear"
            ? null
            : old[
                idx(
                  r.x + (kind === "x" ? r.w - 1 - x : x),
                  r.y + (kind === "y" ? r.h - 1 - y : y),
                )
              ]),
    );
  });
}
$("edit").onclick = () =>
  menu(sel ? "Edit selection" : "Edit design", {
    "Flip horizontally": () => transform("x"),
    "Flip vertically": () => transform("y"),
    "Rotate whole design clockwise": () =>
      change(() => {
        let next = [];
        for (let x = 0; x < p.w; x++)
          for (let y = p.h - 1; y >= 0; y--) next.push(p.cells[idx(x, y)]);
        [p.w, p.h] = [p.h, p.w];
        p.cells = next;
        sel = null;
      }, true),
    [sel ? "Clear selection" : "Clear canvas"]: () => transform("clear"),
    "Duplicate project": () =>
      change(() => (p.name = p.name.slice(0, 83) + " copy")),
    "Keyboard shortcuts": () =>
      modal(
        "Shortcuts",
        Object.entries(shortcuts)
          .map(([t, k]) => '<div class="row">' + t + "<b>" + k + "</b></div>")
          .join("") +
          "<p>Drag inside a selection to move it. Hold Alt to copy. Delete clears the selection. Escape deselects.</p><p>Hold Space to pan. Scroll to zoom. Right-drag to erase. Ctrl Z / Y undo and redo. Ctrl S saves.</p>",
      ),
  });
window.onkeydown = (e) => {
  if (dialog.open || drag) return;
  if (building) {
    const tag = e.target.tagName;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      $("save").click();
      return;
    }
    if (e.key === "Escape") {
      setBuilding(false);
      return;
    }
    if (["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      goBuild(
        buildState().position +
          (["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 1),
      );
      return;
    }
    if (e.key === " " && tag !== "BUTTON") {
      space = true;
      e.preventDefault();
    }
    if (e.key.toLowerCase() === "h") choose("Pan");
    return;
  }
  if (e.target.tagName === "INPUT") return;
  const k = e.key.toUpperCase();
  if (e.ctrlKey || e.metaKey) {
    if (["Z", "Y", "S"].includes(k)) {
      e.preventDefault();
      $(k === "S" ? "save" : k === "Y" || e.shiftKey ? "redo" : "undo").click();
    }
    return;
  }
  if (k === " ") {
    space = true;
    e.preventDefault();
  }
  if (k === "ESCAPE") {
    sel = null;
    draw();
  }
  if (k === "DELETE" && sel) transform("clear");
  for (let t in shortcuts) if (k === shortcuts[t]) choose(t);
};
window.onkeyup = (e) => {
  if (e.key === " ") space = false;
};
window.onblur = () => (space = false);
normalizeProgress(p);
choose("Pencil");
refresh(true);
$("build-next").innerHTML = "Next" + icon("right");
updateSoundButton();

try {
  setTheme(localStorage.getItem("studio-theme") === "dark");
} catch {
  setTheme(false);
}
