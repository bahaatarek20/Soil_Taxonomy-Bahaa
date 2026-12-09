(function () {
  var p = new URLSearchParams(location.search);
  var n = p.get("pal");
  if (!n || ["1","2","3","4","5"].indexOf(n) < 0) {
    try { n = localStorage.getItem("sw:v2:pal") || "5"; } catch (e) { n = "5"; }
  }
  if (["1","2","3","4","5"].indexOf(n) < 0) n = "5";
  try { localStorage.setItem("sw:v2:pal", n); } catch (e) {}
  document.documentElement.classList.add("pal-" + n);
  var t = p.get("theme");
  try {
    if (t === "light" || t === "dark") localStorage.setItem("sw:v2:theme", JSON.stringify(t));
    if (p.get("nobar") === "1") localStorage.setItem("sw_install_dismiss_count", "2");
  } catch (e) {}
  document.documentElement.classList.add("pal-" + n);
  var ICONS = ["<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2.7c0 0 6 6.4 6 10.4a6 6 0 0 1-12 0c0-4 6-10.4 6-10.4z'/></svg>", "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M2.5 11.5c2.4 0 2.4-2.6 4.8-2.6s2.4 2.6 4.8 2.6 2.4-2.6 4.8-2.6 2.4 2.6 4.6 2.6'/><path d='M2.5 17c2.4 0 2.4-2.6 4.8-2.6s2.4 2.6 4.8 2.6 2.4-2.6 4.8-2.6 2.4 2.6 4.6 2.6'/></svg>", "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 20c0-9 6.5-15 16-16 1 9.5-5 16-14 16z'/><path d='M4 20c2.6-4.1 6.2-7.6 10.6-10.2'/></svg>", "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 3h6'/><path d='M10 3v6.6L4.8 19a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.6V3'/></svg>", "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='4'/><path d='M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7'/></svg>", "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20'/><path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'/></svg>"];
  var NUMS  = ["\u0661","\u0662","\u0663","\u0664","\u0665","\u0666"];
  function badge(c, h) {
    var bd = document.createElement("span");
    bd.className = "p5-bd"; bd.textContent = NUMS[h];
    c.appendChild(bd);
  }
  function anatomy(c, h) {
    var ic = document.createElement("span"); ic.className = "p5-ic"; ic.innerHTML = ICONS[h];
    var ch = document.createElement("span"); ch.className = "p5-ch"; ch.textContent = "\u2039";
    c.appendChild(ic); c.appendChild(ch);
    badge(c, h);
  }
  function decorate() {
    // v73: موضع نوتش الشريط السفلي يتبع التاب النشط بعد كل رسم
    Array.prototype.forEach.call(document.querySelectorAll(".mob-dock"), function (bar) {
      var a = bar.querySelector("a.active");
      if (!a || !a.getClientRects().length) return;
      if (!bar.getBoundingClientRect().width) return;
      // v79: من الـrects مش offsetLeft — فتحة النوتش على مركز التاب بالظبط
      var dr = bar.getBoundingClientRect(), ar = a.getBoundingClientRect();
      bar.style.setProperty("--px", Math.round(ar.left + ar.width / 2 - dr.left - bar.clientLeft) + "px");
    });
    var rows = document.querySelectorAll(".ue-row");
    Array.prototype.forEach.call(rows, function (c, i) {
      if (c.getAttribute("data-p5")) return;
      c.setAttribute("data-p5", "1");
      var h = i % 6;
      c.classList.add("p5r", "p5-h" + h);
      badge(c, h);
    });
    var cards = document.querySelectorAll(".p-card, details.sec");
    Array.prototype.forEach.call(cards, function (c, i) {
      if (c.getAttribute("data-p5")) return;
      c.setAttribute("data-p5", "1");
      var h = i % 6;
      c.classList.add("p5", "p5-h" + h);
      anatomy(c, h);
    });
    var layers = document.querySelectorAll("li.layer");
    Array.prototype.forEach.call(layers, function (c, i) {
      if (c.getAttribute("data-p5c")) return;
      c.setAttribute("data-p5c", "1");
      c.classList.add("p5c", "p5-h" + (i % 6));
    });
    var navs = document.querySelectorAll(".side-nav a");
    Array.prototype.forEach.call(navs, function (c, i) {
      if (c.getAttribute("data-p5n")) return;
      c.setAttribute("data-p5n", "1");
      c.classList.add("p5n", "p5-h" + (i % 6));
    });
    var skins = document.querySelectorAll(".course-card, .exam-card, .oral-card, .prog-card, .parts-card, .cc-banner");
    Array.prototype.forEach.call(skins, function (c, i) {
      if (c.getAttribute("data-p5k")) return;
      c.setAttribute("data-p5k", "1");
      c.classList.add("p5k", "p5-h" + (i % 6));
    });
    var tiles = document.querySelectorAll(".stat");
    Array.prototype.forEach.call(tiles, function (c, i) {
      if (c.getAttribute("data-p5t")) return;
      c.setAttribute("data-p5t", "1");
      c.classList.add("p5t", "p5-h" + (i % 6));
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("pal-demo", "pal-" + n);
    var done = false;
    var close = function () {
      if (done) return;
      var open = document.querySelectorAll(".sections details.sec[open]");
      if (!open.length) return;
      done = true;
      open.forEach(function (d) { d.removeAttribute("open"); });
    };
    new MutationObserver(close).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open"] });
    document.addEventListener("click", function (e) {
      var sm = e.target.closest && e.target.closest("details.sec > summary");
      if (sm) { done = false; setTimeout(close, 0); }
    }, true);
    function wells() {
      Array.prototype.forEach.call(document.querySelectorAll(".mob-dock"), function (bar) {
        if (bar.querySelector(".dock-well-clip")) return;
        var clip = document.createElement("div"); clip.className = "dock-well-clip";
        var well = document.createElement("div"); well.className = "dock-well";
        clip.appendChild(well); bar.appendChild(clip);
      });
    }
    if (n === "5") {
      setTimeout(decorate, 150); setTimeout(decorate, 700); setTimeout(decorate, 1500);
      // كل صفحة/تاب جديد بيتعمل له render من غير reload — نعيد التزيين بعد كل رسم
      var pending = false;
      var kick = function () {
        if (pending) return;
        pending = true;
        requestAnimationFrame(function () { pending = false; decorate(); });
      };
      var app = document.getElementById("app");
      if (app && window.MutationObserver) new MutationObserver(kick).observe(app, { childList: true, subtree: true });
    }
    setTimeout(wells, 120); setTimeout(wells, 800); setTimeout(wells, 1600);
    var sc = parseInt(p.get("scroll") || "0", 10);
    if (sc) setTimeout(function () { window.scrollTo(0, sc); }, 1400);
  });
})();
