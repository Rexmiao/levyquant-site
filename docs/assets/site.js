// Language (English default, Chinese on request) and theme (dark default) switches.
(function () {
  var root = document.documentElement;

  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* storage unavailable: the choice lasts for this page view only */
    }
  }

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
      // The button names the other language, so it is tagged with that language.
      b.textContent = lang === "zh" ? "EN" : "中文";
      b.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换到中文");
      b.setAttribute("lang", lang === "zh" ? "en" : "zh-CN");
    }
    document.title =
      lang === "zh" ? "Lévy Quant · 开放的量化研究平台" : "Lévy Quant · Open quantitative research";
    setTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  }

  var query = new URLSearchParams(location.search).get("lang");
  var stored = read("lq-lang");
  var lang = query === "zh" || query === "en" ? query : stored === "zh" ? "zh" : "en";
  if (query === "zh" || query === "en") write("lq-lang", query);
  var theme = read("quant-theme") === "light" ? "light" : "dark";
  root.setAttribute("data-theme", theme);
  setLang(lang);

  document.addEventListener("DOMContentLoaded", function () {
    setLang(lang);
    document.getElementById("lang-toggle").addEventListener("click", function () {
      lang = lang === "zh" ? "en" : "zh";
      write("lq-lang", lang);
      setLang(lang);
    });
    document.getElementById("theme-toggle").addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      write("quant-theme", theme);
      setTheme(theme);
    });
  });
})();
