(function(){
  try {
    function c(o,n){try{if(localStorage.getItem(n)!==null)return;var v=localStorage.getItem(o);if(v!==null)localStorage.setItem(n,v)}catch(e){}}
    c("visapilot-locale","${LOCALE_STORAGE_KEY}");
    c("visapilot-theme","${THEME_STORAGE_KEY}");
    c("visapilot-large-text","${LARGE_TEXT_STORAGE_KEY}");
    var t = localStorage.getItem("${THEME_STORAGE_KEY}");
    var dark = false;
    if (t === "dark") dark = true;
    else if (t === "light") dark = false;
    else dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (dark) document.documentElement.classList.add("dark");
    if (localStorage.getItem("${LARGE_TEXT_STORAGE_KEY}") === "1") {
      document.documentElement.classList.add("access-large-text");
    }
    var loc = localStorage.getItem("${LOCALE_STORAGE_KEY}");
    if (loc === "en" || loc === "ru" || loc === "tr") document.documentElement.lang = loc;
    if (!localStorage.getItem("visastep-cookie-consent")) {
      document.documentElement.classList.add("vs-cookie-pending");
    }
  } catch (e) {}
})();
