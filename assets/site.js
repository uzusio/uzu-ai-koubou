(function () {
  // 紹介動画：動きを減らす設定の人には自動で流さない（再生の操作から流せる）
  var promo = document.querySelector("video.promo");
  if (promo && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    promo.removeAttribute("autoplay");
    promo.pause();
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
