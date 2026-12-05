/* Форма заказа: подстановка из калькулятора/тарифа, проверка полей, переход к подтверждению */
(function () {
  "use strict";
  var form = document.getElementById("order-form");
  var params = new URLSearchParams(location.search);
  var $ = function (id) { return document.getElementById(id); };

  // Подставляем выбор со страниц «Услуги» и «Тарифы»
  var planService = { start: "reels", brand: "promo", pro: "promo" };
  if (params.get("service")) $("f-service").value = params.get("service");
  if (params.get("plan")) { $("f-plan").value = params.get("plan"); if (!params.get("service")) $("f-service").value = planService[params.get("plan")] || ""; }
  if (params.get("count")) $("f-count").value = params.get("count");
  var total = Number(params.get("total")) || 0;
  if (total) $("f-total-note").textContent = "Расчёт из калькулятора: " + total.toLocaleString("ru-RU") + " ₽";

  // Минимальная дата — через 2 дня
  var min = new Date(Date.now() + 2 * 86400000);
  var iso = min.toISOString().slice(0, 10);
  $("f-deadline").min = iso;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var deadline = $("f-deadline");
    deadline.setCustomValidity(deadline.value && deadline.value < iso ? "Слишком ранняя дата" : "");
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      var bad = form.querySelector(":invalid");
      if (bad) bad.focus();
      return;
    }
    var order = {
      number: "СК-" + String(Date.now()).slice(-6),
      name: $("f-name").value.trim(),
      contact: $("f-contact").value.trim(),
      email: $("f-email").value.trim(),
      service: $("f-service").selectedOptions[0].textContent,
      plan: $("f-plan").selectedOptions[0].textContent,
      count: $("f-count").value,
      deadline: deadline.value,
      total: total
    };
    try { localStorage.setItem("skleyka-order", JSON.stringify(order)); } catch (err) { /* хранилище недоступно */ }
    location.href = "success.html";
  });
})();
