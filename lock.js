/* מסך הסיסמה: מפענח את tree.js ורק אז מצייר את העץ. */
(function () {
  "use strict";
  const $ = id => document.getElementById(id), err = $("err"), go = $("go");
  $("lock").onclick = () => location.reload();
  $("unlock").onsubmit = async e => {
    e.preventDefault(); go.disabled = true; err.textContent = "";
    try { window.TREE = await window.TreeCrypt.decrypt(window.BOX, $("pw").value); }
    catch (_) { err.textContent = "הסיסמה לא נכונה. בדקו אותה ונסו שוב."; go.disabled = false; $("pw").select(); return; }
    $("title").textContent = document.title = window.TREE.title; $("subtitle").textContent = window.TREE.subtitle;
    $("gate").remove(); document.body.classList.remove("locked");
    window.startTree();
  };
})();
