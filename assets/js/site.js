/* Rachit Ratnam Mudaliar: site behaviour. No libraries; the page works without it. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* Clickjacking guard: GitHub Pages can't send X-Frame-Options. */
  if (window.top !== window.self) {
    try { window.top.location.replace(window.self.location.href); }
    catch (e) { document.body.textContent = "This page can't be shown inside another site."; return; }
  }

  /* Theme: dark by default, switch to light */
  var themeBtn = document.getElementById("themeToggle");
  function isLight() { return root.getAttribute("data-theme") === "light"; }
  function paintToggle() {
    if (!themeBtn) return;
    themeBtn.querySelector(".tool__text").textContent = isLight() ? "Dark" : "Light";
    themeBtn.setAttribute("aria-label", isLight() ? "Switch to dark theme" : "Switch to light theme");
  }
  if (themeBtn) {
    paintToggle();
    themeBtn.addEventListener("click", function () {
      var next = isLight() ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked: still applies this visit */ }
      paintToggle();
    });
  }

  /* Copy email */
  var copyBtn = document.getElementById("copyEmail");
  var copyStatus = document.getElementById("copyStatus");
  var timer;
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText(copyBtn.getAttribute("data-email")).then(function () {
        copyStatus.textContent = "Copied";
        clearTimeout(timer);
        timer = setTimeout(function () { copyStatus.textContent = ""; }, 2500);
      }, function () { copyStatus.textContent = "Select the address"; });
    });
  } else if (copyBtn) {
    copyBtn.hidden = true;
  }

  /* Fade sections in as they scroll into view (skipped for reduced motion) */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce && items.length) {
    root.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
