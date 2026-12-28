window.startTree = function () { // נקרא מ-lock.js אחרי הפענוח
  "use strict";
  const P = window.TREE.people, ROOT = window.TREE.roots;
  const W = 204, H = 98, GAP = 14, COUPLE = 32, ROW_GAP = 78, LINE = 32;
  const $ = id => document.getElementById(id);
  const stage = $("stage"), world = $("world"), svg = $("branches"), cards = $("cards"), panel = $("panel");
  const NS = "http://www.w3.org/2000/svg";
  let selected = null, size = { w: 0, h: 0 }, view = { x: 0, y: 0, k: 1 }, pos = {}, chain = {};

  // --- קשרים ---
  const ids = Object.keys(P);
  const childrenOf = id => ids.filter(c => P[c].father === id || P[c].mother === id);
  const siblingsOf = id => ids.filter(s => s !== id &&
    ((P[id].father && P[s].father === P[id].father) || (P[id].mother && P[s].mother === P[id].mother)));
  const years = p => {
    if (p.born && p.died) return p.born + "–" + p.died;
    if (p.born) return ({ f: "נולדה ", m: "נולד " }[p.sex] || "") + p.born;
    if (p.died) return (p.sex === "f" ? "נפטרה " : "נפטר ") + p.died;
    return "";
  };
  const full = p => (p.name + " " + p.surname).trim();

  // --- פריסה: כל זוג יושב מעל הילד שלו, האחים בעמודה לצד הצאצא הישיר ---
  const byAge = (a, b) => (parseInt(P[a].born) || 9999) - (parseInt(P[b].born) || 9999);
  function walk(id, lvl, rel, out) { // אדם, בן או בת הזוג, ואחריהם כל הצאצאים
    const s = P[id].spouse;
    out.push({ id, lvl, rel });
    if (s) out.push({ id: s, lvl: lvl + 1, rel: { f: "אשתו ", m: "בעלה " }[P[s].sex] || "עם " });
    childrenOf(id).sort(byAge).forEach(c => walk(c, lvl + 1, { f: "בתם ", m: "בנם " }[P[c].sex] || "", out));
    return out;
  }
  const rowsOf = id => siblingsOf(id).sort(byAge).reduce((out, s) => walk(s, 0, "", out), []);
  function block(id, gen, showSibs) {
    const p = P[id], rows = showSibs ? rowsOf(id) : [];
    const group = W + (rows.length ? GAP + W : 0);
    const up = p.father || p.mother ? couple(p.father, p.mother, gen + 1, showSibs) : null;
    return { id, gen, rows, up, group, width: Math.max(group, up ? up.width : 0) };
  }
  function couple(f, m, gen, showSibs) {
    const F = f && block(f, gen, showSibs), M = m && block(m, gen, showSibs);
    return { F, M, gen, width: (F ? F.width : 0) + (M ? M.width : 0) + (F && M ? COUPLE : 0) };
  }

  function layout() {
    const showSibs = $("sibs").checked;
    const tree = couple(ROOT.father, ROOT.mother, 0, showSibs);
    const rowH = [];
    (function measure(c) {
      [c.F, c.M].forEach(b => {
        if (!b) return;
        rowH[b.gen] = Math.max(rowH[b.gen] || H, b.rows.length ? b.rows.length * LINE + 12 : H);
        if (b.up) measure(b.up);
      });
    })(tree);
    const top = []; let y = 0;
    for (let g = rowH.length - 1; g >= 0; g--) { top[g] = y; y += rowH[g] + ROW_GAP; }
    const kids = childrenOf(ROOT.father).sort(byAge).map(k => ({ id: k, rows: walk(k, 0, "", []) }));
    const kidsW = kids.length * (W + GAP) - GAP, axis = (tree.M ? tree.M.width : 0) + COUPLE / 2;
    const x0 = kids.length ? Math.max(0, kidsW / 2 - axis) : 0;
    size = { w: Math.max(x0 + tree.width, kids.length ? x0 + axis + kidsW / 2 : 0),
             h: kids.length ? y + Math.max(...kids.map(k => k.rows.length)) * LINE + 12 : y - ROW_GAP };

    cards.textContent = ""; svg.textContent = ""; pos = {}; chain = {};
    svg.setAttribute("width", size.w); svg.setAttribute("height", size.h);

    const thick = g => [15, 11, 8, 5, 4][g] || 3;
    function branch(d, cls, width, dashed, owners) {
      const e = document.createElementNS(NS, "path");
      e.setAttribute("d", d); e.setAttribute("stroke", "var(--" + cls + ")"); e.setAttribute("stroke-width", width);
      if (dashed) { e.setAttribute("stroke-dasharray", width * 1.1 + " " + width * 2.2); }
      e.dataset.owners = owners.join(" "); svg.appendChild(e);
    }
    function placeBlock(b, x0, isFather, below) {
      const p = P[b.id], yy = top[b.gen];
      const px = isFather ? x0 : x0 + b.width - W;
      const sx = isFather ? px + W + GAP : px - GAP - W;
      chain[b.id] = below ? [b.id].concat(chain[below]) : [b.id];
      if (b.up) {
        const c = placeCouple(b.up, x0 + (b.width - b.up.width) / 2, b.id);
        const start = `M${c.x} ${c.y}L${c.x} ${c.bottom}`, mid = (c.bottom + yy) / 2;
        const curve = tx => `${start}C${c.x} ${mid + 14} ${tx} ${mid - 14} ${tx} ${yy + 4}`;
        const sibs = b.rows.filter(r => (p.father && P[r.id].father === p.father) || (p.mother && P[r.id].mother === p.mother));
        if (b.rows.length) branch(curve(sx + W / 2), p.line, thick(b.gen + 1), sibs.every(r => P[r.id].linkStatus === "likely"), ["sib:" + b.id]);
        branch(curve(px + W / 2), p.line, thick(b.gen), p.linkStatus === "likely", [b.id]);
      }
      card(b.id, px, yy);
      if (b.rows.length) stack(b.rows, "sib:" + b.id, chain[b.id].slice(1), p.line, sx, yy);
      return { cx: px + W / 2, left: px, right: px + W };
    }
    function placeCouple(c, x0, below) {
      const yy = top[c.gen], y = yy + H / 2, bottom = yy + rowH[c.gen] + 2;
      const m = c.M && placeBlock(c.M, x0, false, below);
      const f = c.F && placeBlock(c.F, x0 + (c.M ? c.M.width + COUPLE : 0), true, below);
      if (m && f) {
        branch(`M${m.right} ${y}L${f.left} ${y}`, P[c.F.id].line, 4, false, [c.F.id, c.M.id]);
        return { x: (m.right + f.left) / 2, y, bottom };
      }
      return { x: (m || f).cx, y: yy + H, bottom };
    }
    const base = placeCouple(tree, x0, null);
    kids.forEach((k, i) => { // הראשון מימין, לפי סדר הקריאה
      const x = x0 + axis + kidsW / 2 - W - i * (W + GAP), tx = x + W / 2, m = (base.bottom + y) / 2;
      branch(`M${base.x} ${base.y}L${base.x} ${base.bottom}C${base.x} ${m + 14} ${tx} ${m - 14} ${tx} ${y + 4}`, "blue", 8, false, ["kid:" + k.id]);
      stack(k.rows, "kid:" + k.id, [ROOT.father, ROOT.mother], "blue", x, y);
    });
    paint();
  }

  function card(id, x, y) {
    const p = P[id], b = document.createElement("button");
    b.className = "card " + p.line + (p.status === "likely" ? " likely" : "") + (p.hidden ? " hiddenp" : "");
    b.style.left = x + "px"; b.style.top = y + "px"; b.dataset.id = id;
    const n = document.createElement("b"); n.textContent = p.name; b.appendChild(n);
    const s = document.createElement("span"); s.textContent = p.surname + (p.maiden ? ", לבית " + p.maiden : ""); b.appendChild(s);
    const t = years(p) || (p.perished ? (p.sex === "f" ? "נספתה בשואה" : "נספה בשואה") : "");
    if (t) { const l = document.createElement("span"); l.textContent = t; b.appendChild(l); }
    cards.appendChild(b); pos[id] = { x: x + W / 2, y: y + H / 2 };
  }
  function stack(rows, owner, tail, line, x, y) {
    const d = document.createElement("div");
    d.className = "stack " + line; d.style.left = x + "px"; d.style.top = y + "px"; d.dataset.of = owner;
    rows.forEach((r, i) => {
      const p = P[r.id], e = document.createElement("button");
      e.dataset.id = r.id; if (r.lvl) { e.className = "sub"; e.style.paddingInlineStart = 8 + Math.min(r.lvl, 5) * 12 + "px"; }
      e.textContent = r.rel + p.name + " "; e.title = full(p);
      const s = document.createElement("small"), t = p.born && p.died ? years(p) : p.born || (p.perished ? (p.sex === "f" ? "נספתה" : "נספה") : "");
      s.textContent = t; e.appendChild(s); d.appendChild(e);
      pos[r.id] = { x: x + W / 2, y: y + 6 + i * LINE + LINE / 2 };
      chain[r.id] = [owner].concat(tail);
    });
    cards.appendChild(d);
  }

  // --- הדגשת הדרך מהאדם שנבחר עד לתחתית העץ ---
  function paint() {
    const on = selected && pos[selected] ? new Set(chain[selected]) : null;
    world.classList.toggle("focus", !!on);
    cards.querySelectorAll("[data-id]").forEach(e => {
      const me = e.dataset.id === selected;
      e.classList.toggle("on", me);
      if (me) e.setAttribute("aria-current", "true"); else e.removeAttribute("aria-current");
    });
    if (!on) return;
    cards.querySelectorAll(".card").forEach(e => e.classList.toggle("dim", !on.has(e.dataset.id) && P[e.dataset.id].spouse !== selected));
    cards.querySelectorAll(".stack").forEach(e => e.classList.toggle("dim", !on.has(e.dataset.of)));
    svg.querySelectorAll("path").forEach(e => e.classList.toggle("dim", !e.dataset.owners.split(" ").some(o => on.has(o))));
  }

  // --- כרטיס פרטים ---
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  // תמונות: עותק מוצפן שנשמר ב-repo, ונפתח רק כשמציגים את הכרטיס
  const shots = {};
  function photos(p) {
    const box = el("div", "photos");
    p.photos.forEach(([file, text, url]) => {
      const f = el("figure"), b = el("button"), img = el("img"), cap = el("figcaption", "", text + " "), a = el("a", "", "למקור");
      img.alt = text; b.setAttribute("aria-label", "הגדלה: " + text); b.disabled = true; b.appendChild(img);
      a.href = url; a.target = "_blank"; a.rel = "noopener"; cap.appendChild(a); f.append(b, cap); box.appendChild(f);
      (shots[file] = shots[file] || window.TreeCrypt.photo(file, window.TREE.mediaKey)).then(src => {
        img.src = src; b.disabled = false;
        b.onclick = () => { const d = el("dialog", "photo"), big = el("img"), x = el("button", "", "סגירה");
          big.src = src; big.alt = text; x.onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove();
          d.append(big, el("p", "", text), x); document.body.appendChild(d); d.showModal(); };
      }, () => { delete shots[file]; b.replaceWith(el("p", "note", "התמונה לא נטענה. רעננו את הדף ונסו שוב.")); });
    });
    return box;
  }
  function show(id, focusPanel) {
    const p = P[id]; panel.textContent = ""; panel.className = p.line;
    const x = el("button", "close", "×"); x.setAttribute("aria-label", "סגירה"); x.onclick = close; panel.appendChild(x);
    panel.appendChild(el("h2", "", full(p) + (p.maiden ? ", לבית " + p.maiden : "")));
    if (p.latin) panel.appendChild(el("p", "latin", p.latin));
    panel.appendChild(el("p", "state", {
      documented: "מופיע" + (p.sex === "f" ? "ה" : "") + " במסמכים",
      family: "לפי עדות המשפחה",
      likely: "סביר, עוד לא אומת במסמך מקורי"
    }[p.status]));
    if (p.photos) panel.appendChild(photos(p));
    if (p.note) panel.appendChild(el("p", "note", p.note));
    if (p.place) panel.appendChild(el("p", "note", p.place));
    if (p.facts.length) {
      const dl = el("dl");
      p.facts.forEach(([d, t]) => { if (d) { dl.appendChild(el("dt", "", d)); dl.appendChild(el("dd", "", t)); } else dl.appendChild(el("dd", "wide", t)); });
      panel.appendChild(dl);
    }
    const rel = el("div", "rel");
    [["הורים", [p.father, p.mother].filter(Boolean)], [{ f: "בעל", m: "אישה" }[p.sex] || "זוגיות", p.spouse ? [p.spouse] : []],
     ["אחים", siblingsOf(id)], ["ילדים", childrenOf(id)]].forEach(([label, list]) => {
      if (!list.length) return;
      rel.appendChild(el("span", "", label));
      const d = el("div"); list.forEach(r => { const b = el("button", "", P[r].name); b.onclick = () => select(r, true); d.appendChild(b); });
      rel.appendChild(d);
    });
    if (rel.childElementCount) { panel.appendChild(el("h3", "", "משפחה")); panel.appendChild(rel); }
    if (p.sources.length) {
      panel.appendChild(el("h3", "", "מקורות"));
      const ul = el("ul");
      p.sources.forEach(([t, u]) => { const li = el("li"), a = el("a", "", t); a.href = u; a.target = "_blank"; a.rel = "noopener"; li.appendChild(a); ul.appendChild(li); });
      panel.appendChild(ul);
      if (p.sources.some(([, u]) => u.includes("jri-poland.org"))) { const c = el("p", "note", "Certain genealogical information set forth herein is based upon research performed on the website of Jewish Records Indexing-Poland, Inc. (www.jri-poland.org)."); c.dir = "ltr"; panel.appendChild(c); }
    }
    panel.hidden = false; panel.scrollTop = 0;
    if (focusPanel) x.focus({ preventScroll: true });
  }
  function select(id, move) {
    selected = id;
    if (!pos[id]) { $("sibs").checked = true; layout(); }
    if (!pos[id]) return;
    show(id, false); paint();
    history.replaceState(null, "", "#" + id);
    if (move) center(id); else reveal(id);
  }
  function close() {
    const old = selected; selected = null; panel.hidden = true; paint();
    cards.querySelectorAll(".dim").forEach(e => e.classList.remove("dim"));
    svg.querySelectorAll(".dim").forEach(e => e.classList.remove("dim"));
    history.replaceState(null, "", location.pathname + location.search);
    const c = old && cards.querySelector('[data-id="' + old + '"]'); if (c) c.focus({ preventScroll: true });
  }

  // --- תצוגה: הזזה וזום ---
  const small = () => innerWidth <= 720;
  function area() { // השטח הפנוי מהפאנל
    const r = stage.getBoundingClientRect(); let x = 0, w = r.width, h = r.height;
    if (!panel.hidden) { if (small()) h -= panel.offsetHeight; else { x = panel.offsetWidth; w -= x; } }
    return { x, w, h };
  }
  function apply(glide) {
    world.classList.toggle("glide", !!glide);
    world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.k})`;
  }
  function fit(glide) {
    const a = area(), pad = small() ? 14 : 36;
    view.k = Math.min((a.w - pad * 2) / size.w, (a.h - pad * 2) / size.h, 1.1);
    view.x = a.x + (a.w - size.w * view.k) / 2; view.y = (a.h - size.h * view.k) / 2;
    apply(glide);
  }
  function center(id) {
    const a = area(), p = pos[id]; view.k = Math.max(view.k, small() ? .75 : .85);
    view.x = a.x + a.w / 2 - p.x * view.k; view.y = a.h / 2 - p.y * view.k; apply(true);
  }
  function reveal(id) {
    const a = area(), p = pos[id], m = 100, x = p.x * view.k + view.x, y = p.y * view.k + view.y;
    const nx = Math.min(Math.max(x, a.x + m), a.x + a.w - m), ny = Math.min(Math.max(y, 60), a.h - 60);
    if (nx !== x || ny !== y) { view.x += nx - x; view.y += ny - y; apply(true); }
  }
  function zoom(f, cx, cy, glide) {
    const k = Math.min(2.2, Math.max(.15, view.k * f)); f = k / view.k;
    view.x = cx - (cx - view.x) * f; view.y = cy - (cy - view.y) * f; view.k = k; apply(glide);
  }
  const mid = () => { const a = area(); return [a.x + a.w / 2, a.h / 2]; };
  $("in").onclick = () => zoom(1.3, ...mid(), true);
  $("out").onclick = () => zoom(1 / 1.3, ...mid(), true);
  $("fit").onclick = () => fit(true);
  stage.addEventListener("wheel", e => {
    e.preventDefault(); const r = stage.getBoundingClientRect();
    zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * .004), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });

  const pts = new Map(); let moved = 0;
  stage.addEventListener("pointerdown", e => {
    if (e.button) return; if (!pts.size) moved = 0;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
  });
  addEventListener("pointermove", e => {
    const o = pts.get(e.pointerId); if (!o) return;
    const n = [e.clientX, e.clientY], r = stage.getBoundingClientRect();
    if (pts.size === 1) {
      moved += Math.abs(n[0] - o[0]) + Math.abs(n[1] - o[1]);
      if (moved > 6) { stage.classList.add("drag"); view.x += n[0] - o[0]; view.y += n[1] - o[1]; apply(); }
    } else {
      const other = [...pts].find(q => q[0] !== e.pointerId)[1], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
      moved = 99; view.x += (n[0] - o[0]) / 2; view.y += (n[1] - o[1]) / 2;
      zoom(dist(n, other) / dist(o, other), (n[0] + other[0]) / 2 - r.left, (n[1] + other[1]) / 2 - r.top);
    }
    pts.set(e.pointerId, n);
  });
  ["pointerup", "pointercancel"].forEach(t => addEventListener(t, e => { pts.delete(e.pointerId); if (!pts.size) stage.classList.remove("drag"); }));
  stage.addEventListener("click", e => {
    if (moved > 6 && e.detail) return;
    const b = e.target.closest("[data-id]");
    if (b) select(b.dataset.id, false); else if (selected) close();
  });
  cards.addEventListener("focusin", e => { if (e.target.matches(":focus-visible") && e.target.dataset.id) { stage.scrollTo(0, 0); reveal(e.target.dataset.id); } });
  stage.addEventListener("scroll", () => stage.scrollTo(0, 0));

  // --- חיפוש ---
  const q = $("q"), hits = $("hits"); let cur = 0, found = [];
  function search() {
    const t = q.value.trim().toLowerCase(); cur = 0; hits.textContent = "";
    found = t ? ids.filter(i => !P[i].hidden && t.split(/\s+/).every(w => [full(P[i]), P[i].maiden, P[i].latin].join(" ").toLowerCase().includes(w))) : [];
    found.forEach((i, n) => { const li = el("li", "", full(P[i]) + (years(P[i]) ? ", " + years(P[i]) : "")); li.id = "hit" + n; li.setAttribute("role", "option"); li.setAttribute("aria-selected", n === 0); li.onpointerdown = e => { e.preventDefault(); go(n); }; hits.appendChild(li); });
    if (t && !found.length) hits.appendChild(el("li", "none", "אין אדם כזה בעץ"));
    hits.hidden = !t; q.setAttribute("aria-expanded", !!t); mark();
  }
  function mark() { [...hits.children].forEach((l, n) => l.setAttribute("aria-selected", n === cur)); if (found.length) q.setAttribute("aria-activedescendant", "hit" + cur); else q.removeAttribute("aria-activedescendant"); }
  function go(n) { const i = found[n]; if (!i) return; q.value = ""; search(); q.blur(); select(i, true); }
  q.addEventListener("input", search);
  q.addEventListener("blur", () => { hits.hidden = true; });
  q.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (found.length) { cur = (cur + (e.key === "ArrowDown" ? 1 : -1) + found.length) % found.length; mark(); } }
    else if (e.key === "Enter") go(cur);
    else if (e.key === "Escape") { e.stopPropagation(); q.value = ""; search(); }
  });

  addEventListener("keydown", e => { if (e.key === "Escape" && selected) close(); });
  $("sibs").addEventListener("change", () => { layout(); if (selected && !pos[selected]) close(); fit(true); });
  let timer; addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(() => selected && pos[selected] ? reveal(selected) : start(), 150); });

  function start() { // בטלפון מתחילים מזוג השורש, כדי שהטקסט יהיה קריא
    fit();
    if (small() && view.k < .5) { const a = area(), f = pos[ROOT.father], m = pos[ROOT.mother] || f; view.k = .72; view.x = a.x + a.w / 2 - (f.x + m.x) / 2 * view.k; view.y = Math.max(a.h * .3 - f.y * view.k, a.h - size.h * view.k - 74); apply(); }
  }
  layout(); start();
  const h = decodeURIComponent(location.hash.slice(1)); if (P[h]) select(h, true);
};
