(function () {
  try {
    function c(o, n) {
      try {
        if (localStorage.getItem(n) !== null) return;
        var v = localStorage.getItem(o);
        if (v !== null) localStorage.setItem(n, v);
      } catch (e) {}
    }
    c("visapilot-locale", "visastep-locale");
    c("visapilot-theme", "visastep-theme");
    c("visapilot-large-text", "visastep-large-text");
    var t = localStorage.getItem("visastep-theme");
    var dark = false;
    if (t === "dark") dark = true;
    else if (t === "light") dark = false;
    else dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (dark) document.documentElement.classList.add("dark");
    if (localStorage.getItem("visastep-large-text") === "1") {
      document.documentElement.classList.add("access-large-text");
    }
  } catch (e) {}
})();
