/* הצפנה ופענוח של העץ: AES-256-GCM, עם מפתח שנגזר מהסיסמה ב-PBKDF2-SHA256.
   הכול רץ בדפדפן, ושום דבר לא נשלח. */
window.TreeCrypt = (function () {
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
  // קובץ מוצפן מתיקיית media: 12 בתים של IV ואחריהם התמונה
  async function photo(name, mediaKey) {
    const r = await fetch("media/" + name); if (!r.ok) throw new Error(r.status);
    const b = new Uint8Array(await r.arrayBuffer()), k = await crypto.subtle.importKey("raw", un64(mediaKey), "AES-GCM", false, ["decrypt"]);
    const p = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, k, b.slice(12));
    return URL.createObjectURL(new Blob([new Uint8Array(p, 4, new DataView(p).getUint32(0))], { type: "image/jpeg" }));
  }

  return { encrypt, decrypt, photo };
})();
