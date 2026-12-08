(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-lang]");
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var footerNav = document.querySelector("[data-footer-nav]");
  var langSwitch = document.querySelector("[data-lang-switch]");

  function apply(lang) {
    if (lang !== "en" && lang !== "zh") lang = "en";
    root.setAttribute("data-lang", lang);
    root.lang = lang === "zh" ? "zh-CN" : "en";
    if (nav) nav.setAttribute("aria-label", lang === "zh" ? "主导航" : "Primary");
    if (footerNav) footerNav.setAttribute("aria-label", lang === "zh" ? "页脚导航" : "Footer");
    if (langSwitch) langSwitch.setAttribute("aria-label", lang === "zh" ? "语言" : "Language");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    try {
      localStorage.setItem("juge-lang", lang);
    } catch (err) {
      /* Storage can be blocked; the in-memory choice still applies. */
    }
  }

  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-set-lang"));
    });
  });

  apply(root.getAttribute("data-lang") || "en");

  try {
    var url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  } catch (err) {
    /* Leave the query in place if history is unavailable. */
  }

  if (!toggle || !nav) return;

  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeNav();
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!nav.classList.contains("is-open")) return;
    if (nav.contains(event.target) || toggle.contains(event.target)) return;
    closeNav();
  });
})();
