/* Калькулятор стоимости на странице «Тарифы» */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var service = $("c-service"), count = $("c-count"), length = $("c-length");
  var opts = document.querySelectorAll("[data-add]"), express = $("o-express");
  var sum = $("c-sum"), desc = $("c-desc"), link = $("c-order");
  var fmt = function (n) { return n.toLocaleString("ru-RU") + " ₽"; };

  function calc() {
    var base = Number(service.selectedOptions[0].getAttribute("data-price"));
    var n = Number(count.value), sec = Number(length.value);
    var extraSteps = Math.max(0, (sec - 30) / 15);
    var perVideo = base * (1 + 0.2 * extraSteps);
    var picked = [];
    opts.forEach(function (o) { if (o.checked) { perVideo += Number(o.getAttribute("data-add")); picked.push(o.nextElementSibling.textContent.split(" (")[0]); } });
    var total = perVideo * n * (express.checked ? 1.5 : 1);
    total = Math.round(total / 100) * 100;

    $("c-count-out").textContent = n;
    $("c-length-out").textContent = sec;
    sum.textContent = fmt(total);
    sum.classList.add("bump");
    setTimeout(function () { sum.classList.remove("bump"); }, 180);
    desc.textContent = n + " × " + sec + " с" + (picked.length ? " · " + picked.join(", ") : "") + (express.checked ? " · срочно" : "");
    link.href = "order.html?service=" + service.value + "&count=" + n + "&total=" + total;
  }
  [service, count, length, express].forEach(function (el) { el.addEventListener("input", calc); });
  opts.forEach(function (o) { o.addEventListener("change", calc); });
  calc();
})();
