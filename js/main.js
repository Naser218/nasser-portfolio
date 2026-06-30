/* =========================================================
   Site behavior: language switching, nav, reveal animations
   ========================================================= */
(function () {
  "use strict";

  var LANG_KEY = "site-lang";

  function getLang() {
    return localStorage.getItem(LANG_KEY) || "en";
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
  }

  function t(dict, key) {
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function applyTranslations(lang) {
    var dict = window.I18N[lang] || window.I18N.en;
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(dict, key);
      if (val !== null) { el.textContent = val; }
    });

    var titleEl = document.querySelector("[data-i18n-title]");
    if (titleEl) {
      var titleKey = titleEl.getAttribute("data-i18n-title");
      var titleVal = t(dict, titleKey);
      if (titleVal !== null) { document.title = titleVal; }
    }

    document.querySelectorAll("[data-i18n-href]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-href");
      var val = t(dict, key);
      if (val !== null) { el.setAttribute("href", val); }
    });

    var year = new Date().getFullYear();
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.textContent.indexOf("{year}") !== -1) {
        el.textContent = el.textContent.replace("{year}", year);
      }
    });

    var toggleBtn = document.querySelector(".lang-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = t(dict, "nav.langToggle") || (lang === "ar" ? "English" : "العربية");
    }
  }

  function initLangToggle() {
    var btn = document.querySelector(".lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var current = getLang();
      var next = current === "ar" ? "en" : "ar";
      setLang(next);
      applyTranslations(next);
    });
  }

  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var navbar = document.querySelector(".navbar");
    if (!toggle || !navbar) return;
    toggle.addEventListener("click", function () {
      navbar.classList.toggle("is-open");
    });
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        navbar.classList.remove("is-open");
      });
    });
  }

  function setActiveNavLink() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTranslations(getLang());
    initLangToggle();
    initMobileNav();
    setActiveNavLink();
    initReveal();
  });
})();
