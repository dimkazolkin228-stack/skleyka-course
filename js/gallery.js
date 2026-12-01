/* Портфолио: фильтр работ и всплывающее окно (pop-up) с видео */
(function () {
  "use strict";
  var works = Array.prototype.slice.call(document.querySelectorAll(".work"));
  var filters = document.querySelectorAll(".filter");
  var box = document.querySelector(".lightbox");
  var video = box.querySelector("video");
  var title = box.querySelector("#lb-title");
  var text = box.querySelector(".lightbox__text");
  var current = 0;
  var lastFocus = null;

  // Фильтр по категориям
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      var cat = f.getAttribute("data-filter");
      filters.forEach(function (x) { x.setAttribute("aria-pressed", x === f ? "true" : "false"); });
      works.forEach(function (w) { w.classList.toggle("is-hidden", cat !== "all" && w.getAttribute("data-cat") !== cat); });
    });
  });

  var visible = function () { return works.filter(function (w) { return !w.classList.contains("is-hidden"); }); };

  function show(work) {
    var list = visible();
    current = list.indexOf(work);
    video.src = work.getAttribute("data-video");
    video.poster = work.querySelector("img").getAttribute("src");
    title.textContent = work.getAttribute("data-title");
    text.textContent = work.getAttribute("data-text");
    video.play().catch(function () { /* автозапуск может быть запрещён браузером */ });
  }
  function open(work) {
    lastFocus = work;
    show(work);
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
    box.querySelector(".lightbox__close").focus();
  }
  function close() {
    box.classList.remove("is-open");
    video.pause();
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    var list = visible();
    show(list[(current + d + list.length) % list.length]);
  }

  works.forEach(function (w) { w.addEventListener("click", function () { open(w); }); });
  box.querySelector(".lightbox__close").addEventListener("click", close);
  box.querySelector(".lightbox__prev").addEventListener("click", function () { step(-1); });
  box.querySelector(".lightbox__next").addEventListener("click", function () { step(1); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
})();
