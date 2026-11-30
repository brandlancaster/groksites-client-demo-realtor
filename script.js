(function () {
  document.documentElement.classList.add("js");

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    var close = function () {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    };
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        close();
        btn.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Listings filters (price, beds, type). Cards carry data-* attributes.
  var filterForm = document.getElementById("listing-filters");
  if (filterForm) {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".listing-wrap[data-price]"));
    var status = document.getElementById("filter-status");
    var empty = document.getElementById("empty-state");

    function apply() {
      var price = (filterForm.price && filterForm.price.value) || "any";
      var beds = parseInt((filterForm.beds && filterForm.beds.value) || "0", 10) || 0;
      var type = (filterForm.type && filterForm.type.value) || "any";
      var shown = 0;
      cards.forEach(function (card) {
        var p = parseInt(card.getAttribute("data-price"), 10) || 0;
        var b = parseInt(card.getAttribute("data-beds"), 10) || 0;
        var t = card.getAttribute("data-type") || "";
        var ok = true;
        if (price === "lt500" && p >= 500000) ok = false;
        if (price === "500-800" && (p < 500000 || p >= 800000)) ok = false;
        if (price === "800-1m" && (p < 800000 || p >= 1000000)) ok = false;
        if (price === "1m" && p < 1000000) ok = false;
        if (beds && b < beds) ok = false;
        if (type !== "any" && t !== type) ok = false;
        var q = ((filterForm.q && filterForm.q.value) || "").trim().toLowerCase();
        if (q) {
          var hay = (card.getAttribute("data-search") || card.textContent || "").toLowerCase();
          if (hay.indexOf(q) === -1) ok = false;
        }
        card.hidden = !ok;
        if (ok) shown += 1;
      });
      if (status) {
        status.textContent = shown === cards.length
          ? "Showing all " + shown + " sample listings."
          : "Showing " + shown + " of " + cards.length + " sample listings.";
      }
      if (empty) empty.classList.toggle("show", shown === 0);
    }

    var params = new URLSearchParams(window.location.search);
    ["price", "beds", "type", "q"].forEach(function (name) {
      if (!params.has(name) || !filterForm[name]) return;
      var val = params.get(name);
      if (name === "q" && val && filterForm.q) filterForm.q.value = val;
      else if (filterForm[name]) {
        var exists = Array.prototype.some.call(filterForm[name].options || [], function (o) {
          return o.value === val;
        });
        if (exists) filterForm[name].value = val;
      }
    });

    filterForm.addEventListener("change", apply);
    filterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      apply();
    });
    var reset = document.getElementById("filter-reset");
    if (reset) {
      reset.addEventListener("click", function () {
        filterForm.reset();
        apply();
        if (history.replaceState) {
          history.replaceState({}, "", window.location.pathname);
        }
      });
    }
    apply();
  }

  // Sample forms — show a confirmation, send nothing
  document.querySelectorAll("form.sample-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var msg = form.querySelector(".form-msg") || document.getElementById(form.getAttribute("data-msg"));
      var nameField = form.querySelector("[name='name']");
      var name = nameField && nameField.value ? nameField.value.replace(/[<>&"]/g, "") : "";
      if (msg) {
        msg.innerHTML = "<strong>Thanks" + (name ? ", " + name : "") +
          " — this is a sample confirmation.</strong> The form isn’t connected, so nothing was sent. On a live site, this request would go to the team at The Larkholt Group.";
        msg.classList.add("show");
        msg.setAttribute("role", "status");
        msg.setAttribute("tabindex", "-1");
        if (msg.focus) msg.focus();
      }
    });
  });
})();
