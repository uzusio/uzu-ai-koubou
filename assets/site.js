(function () {
  // 紹介動画：動きを減らす設定の人には自動で流さない（押すと開く大きく見る窓から流せる）
  var promo = document.querySelector("video.promo");
  if (promo && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    promo.removeAttribute("autoplay");
    promo.pause();
  }

  // 紹介動画を大きく見る窓：小さい方を押すと開いて頭から音つきで流す。×・Esc・窓の外を押すと閉じて止める
  var openBtn = document.querySelector(".promo-open");
  var dialog = document.querySelector("dialog.promo-dialog");
  if (openBtn && dialog && typeof dialog.showModal === "function") {
    var big = dialog.querySelector("video.promo-big");
    var closeBtn = dialog.querySelector(".promo-close");
    openBtn.addEventListener("click", function () {
      dialog.showModal();
      if (big) {
        big.muted = false;
        big.currentTime = 0;
        var p = big.play();
        if (p && typeof p.catch === "function") { p.catch(function () {}); }  // 再生を止められても、controls から流せる
      }
    });
    if (closeBtn) { closeBtn.addEventListener("click", function () { dialog.close(); }); }
    // 中身は動画で埋まっているので、dialog 自身に届く押下は窓の外（::backdrop）の所
    dialog.addEventListener("click", function (e) { if (e.target === dialog) { dialog.close(); } });
    // Esc でも × でも外でも、閉じたら止める
    dialog.addEventListener("close", function () { if (big) { big.pause(); } });
  }

  // 言語の切り替え（上の帯の <details class="lang">）：開いているときに外を押す・Esc を押すと閉じる。開け閉めそのものは <details> が持つ
  var langs = document.querySelectorAll("details.lang");
  if (langs.length) {
    document.addEventListener("click", function (e) {
      for (var i = 0; i < langs.length; i++) {
        if (langs[i].open && !langs[i].contains(e.target)) { langs[i].open = false; }
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") { return; }
      for (var i = 0; i < langs.length; i++) {
        if (langs[i].open) {
          langs[i].open = false;
          var s = langs[i].querySelector("summary");
          if (s) { s.focus(); }
        }
      }
    });
  }

  // 画面の切り抜きが見えたら浮き上がらせる（見えない間も表示はしてある）
  var rises = document.querySelectorAll(".rise");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.2 });
    rises.forEach(function (el) { io.observe(el); });
  } else {
    rises.forEach(function (el) { el.classList.add("in"); });
  }
})();
