/* הצפנה ופענוח של הדורות החיים, והפיכת רשימה כתובה לאנשים בעץ.
   AES-256-GCM, עם מפתח שנגזר מהסיסמה ב-PBKDF2-SHA256. הכול רץ בדפדפן, ושום דבר לא נשלח. */
window.FamilyPrivate = (function () {
  "use strict";
  const ITER = 600000, MAX_ITER = 5000000;
  const b64 = u => { let s = ""; u.forEach(c => s += String.fromCharCode(c)); return btoa(s); };
  const un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function key(password, salt, iter) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function encrypt(data, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const plain = new TextEncoder().encode(JSON.stringify(data));
    // ריפוד לגודל קבוע, כדי שגודל הקובץ לא יגלה כמה אנשים יש בו
    const size = Math.max(4096, Math.ceil((plain.length + 4) / 4096) * 4096), padded = new Uint8Array(size);
    new DataView(padded.buffer).setUint32(0, plain.length); padded.set(plain, 4);
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(password, salt, ITER), padded);
    return { v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(ct)) };
  }
  async function decrypt(box, password) { // נכשל אם הסיסמה שגויה
    const k = await key(password, un64(box.salt), Math.min(box.iter, MAX_ITER));
    const p = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: un64(box.iv) }, k, un64(box.data)));
    const n = new DataView(p.buffer).getUint32(0);
    return JSON.parse(new TextDecoder().decode(p.slice(4, 4 + n)));
  }

  // שורה = אדם, "+" = בן או בת זוג, הזחה או מקפים = דור נוסף, "*" = ההורים שבתחתית העץ הציבורי
  function person(text) {
    const m = text.match(/^(.*?)\s*\(([^)]*)\)\s*$/), out = { name: (m ? m[1] : text).trim(), surname: "" };
    if (m) { const y = m[2].split(/\s*[-–]\s*/); if (y[0]) out.born = y[0].trim(); if (y[1]) out.died = y[1].trim(); }
    return out;
  }
  function parse(text) {
    const root = [], stack = [{ depth: -1, kids: root }];
    text.split(/\r?\n/).forEach(line => {
      if (!line.trim()) return;
      const lead = line.match(/^[\s\-–•\u200e\u200f]*/)[0], depth = [...lead].reduce((n, c) => n + (c === "\t" || c === "-" || c === "–" ? 2 : c === " " ? 1 : 0), 0);
      let rest = line.slice(lead.length).trim(); const star = rest[0] === "*"; if (star) rest = rest.slice(1).trim();
      if (!rest) return;
      const [a, ...b] = rest.split("+"), node = { who: person(a), star, kids: [] };
      if (b.length && b.join("+").trim()) node.mate = person(b.join("+"));
      if (!node.who.name) return;
      while (stack[stack.length - 1].depth >= depth) stack.pop();
      stack[stack.length - 1].kids.push(node); stack.push({ depth, kids: node.kids });
    });
    return root;
  }
  function merge(tree, data) {
    const P = tree.people, F = tree.roots.father, M = tree.roots.mother; let n = 0;
    const base = line => ({ line, status: "family", linkStatus: "family", facts: [], sources: [] });
    function add(node, father, mother, line) {
      let id, mate = null;
      if (node.star && father === P[F].father) {
        id = F; mate = M;
        Object.assign(P[F], { name: node.who.name, hidden: false, note: "", spouse: M });
        Object.assign(P[M], { hidden: false, note: "", spouse: F }); if (node.mate) P[M].name = node.mate.name;
      } else {
        id = "x" + (++n); P[id] = Object.assign(base(line), node.who); if (father) P[id].father = father; if (mother) P[id].mother = mother;
        if (node.mate) { mate = "x" + (++n); P[mate] = Object.assign(base(line), node.mate, { spouse: id }); P[id].spouse = mate; }
      }
      node.kids.forEach(k => add(k, id, mate, line));
    }
    data.sections.forEach(s => {
      const p = P[s.parent]; if (!p) return;
      const f = p.sex === "f" ? p.spouse : s.parent, m = p.sex === "f" ? s.parent : p.spouse;
      parse(s.text).forEach(k => add(k, f, m, p.line));
    });
    return tree;
  }
  return { encrypt, decrypt, parse, merge };
})();
