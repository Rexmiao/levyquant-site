// Language (English default, Chinese on request) and theme (dark default) switches.
(function () {
  var root = document.documentElement;

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    var b = document.getElementById("theme-toggle");
    if (b) {
      var zh = root.getAttribute("data-lang") === "zh";
      b.textContent = theme === "dark" ? "☀" : "☾";
      b.setAttribute(
        "aria-label",
        theme === "dark"
          ? zh
            ? "切换到浅色主题"
            : "Switch to light theme"
          : zh
            ? "切换到深色主题"
            : "Switch to dark theme"
      );
    }
  }

  function setLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    var b = document.getElementById("lang-toggle");
    if (b) {
      // Slider: EN on the left (off), 中 on the right (on).
      b.setAttribute("aria-checked", lang === "zh" ? "true" : "false");
    }
    document.title =
      lang === "zh" ? "Lévy Quant · 开放的量化研究平台" : "Lévy Quant · Open quantitative research";
    setTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  }

  // Every new visit opens in English, whatever the browser language. A switch to
  // Chinese lasts only for this tab's visit (sessionStorage), so closing the tab
  // and coming back shows English again. ?lang=zh opens Chinese for this visit
  // only. The old permanent localStorage key is cleared.
  try {
    localStorage.removeItem("lq-lang");
  } catch (e) {
    /* nothing to clear */
  }
  var query = new URLSearchParams(location.search).get("lang");
  var lang = query === "zh" || query === "en" ? query : readSession("lq-lang") === "zh" ? "zh" : "en";
  if (query === "zh" || query === "en") writeSession("lq-lang", query);
  // Every new visit opens in dark. A theme switch lasts only for this tab's
  // visit (sessionStorage); the old permanent "quant-theme" key is cleared.
  function readSession(key) {
    try {
      return sessionStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function writeSession(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch (e) {
      /* storage unavailable: the choice lasts for this page view only */
    }
  }
  try {
    localStorage.removeItem("quant-theme");
  } catch (e) {
    /* nothing to clear */
  }
  var theme = readSession("lq-theme") === "light" ? "light" : "dark";
  root.setAttribute("data-theme", theme);
  setLang(lang);

  document.addEventListener("DOMContentLoaded", function () {
    setLang(lang);
    var langSwitch = document.getElementById("lang-toggle");
    function chooseLang(next) {
      if (next === lang) return;
      lang = next;
      writeSession("lq-lang", lang);
      // Drop a ?lang= from the address so a reload keeps the visitor's choice.
      if (new URLSearchParams(location.search).has("lang") && history.replaceState) {
        var u = new URL(location.href);
        u.searchParams.delete("lang");
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      }
      setLang(lang);
    }
    langSwitch.addEventListener("click", function () {
      chooseLang(lang === "zh" ? "en" : "zh");
    });
    langSwitch.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        chooseLang("zh");
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        chooseLang("en");
      }
    });
    document.getElementById("theme-toggle").addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      writeSession("lq-theme", theme);
      setTheme(theme);
    });
  });
})();
