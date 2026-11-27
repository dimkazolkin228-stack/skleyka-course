/* СКЛЕЙКА — общие скрипты: экран загрузки, мобильное меню, появление блоков, слайдер отзывов */
(function () {
  "use strict";

  // Экран загрузки: обратный отсчёт «3-2-1» как на ракорде плёнки. Показывается один раз за сеанс.
  var loader = document.querySelector(".loader");
  if (loader) {
    var num = loader.querySelector(".loader__num");
    var seen = false;
    try { seen = sessionStorage.getItem("skleyka-loader") === "1"; } catch (e) { seen = false; }
    if (seen) {
      loader.classList.add("is-hidden");
    } else {
      var n = 3;
      var timer = setInterval(function () {
        n -= 1;
        if (n > 0) { num.textContent = String(n); return; }
        clearInterval(timer);
        loader.classList.add("is-hidden");
        try { sessionStorage.setItem("skleyka-loader", "1"); } catch (e) { /* приватный режим */ }
      }, 450);
    }
  }

  // Мобильное меню
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Плавное появление блоков при прокрутке
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Слайдер отзывов (главная страница)
  var slider = document.querySelector(".slider");
  if (slider) {
    var track = slider.querySelector(".slider__track");
    var slides = slider.querySelectorAll(".slide");
    var dots = slider.querySelector(".slider__dots");
    var index = 0;
    var go = function (i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-100 * index) + "%)";
      dots.querySelectorAll("button").forEach(function (d, k) { d.setAttribute("aria-current", k === index ? "true" : "false"); });
    };
    slides.forEach(function (_, k) {
      var d = document.createElement("button");
      d.type = "button";
      d.setAttribute("aria-label", "Отзыв " + (k + 1));
      d.addEventListener("click", function () { go(k); restart(); });
      dots.appendChild(d);
    });
    slider.querySelector(".slider__prev").addEventListener("click", function () { go(index - 1); restart(); });
    slider.querySelector(".slider__next").addEventListener("click", function () { go(index + 1); restart(); });
    var auto = setInterval(function () { go(index + 1); }, 5000);
    var restart = function () { clearInterval(auto); auto = setInterval(function () { go(index + 1); }, 5000); };
    go(0);
  }
})();
