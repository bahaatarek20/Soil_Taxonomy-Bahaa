/* =========================================================
   قسم الأراضي والمياه — منطق المنصة الكاملة
   (المنهج + المقارنات • الكروت • الاختبارات والامتحانات السابقة • العملي • الشفوي)
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // الامتحان خلص؟ لو له ساعة محددة: بعد ساعتين من البداية. لو تاريخ بس (٠٠:٠٠): بعد expires
  const examOver = (e) => {
    const now = Date.now();
    const exp = e.expires ? new Date(e.expires).getTime() : 0;
    if (e.endsAt) return now > new Date(e.endsAt).getTime();
    const w = e.when ? new Date(e.when).getTime() : 0;
    if (w && !/T00:00:00/.test(e.when)) return now > w + 2 * 3600000;
    return exp ? now > exp : false;
  };
  const activeExam = (meta) => {
    const q = meta && meta.exams;
    if (!q || !q.length) return null;
    const now = Date.now();
    return q.find((e) => !examOver(e)) || null;
  };

  const escapeHTML = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const stripHTML = (html) => String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  /* نص فيه عربي وإنجليزي: كل مقطع لاتيني في <bdi dir="ltr"> عشان الأقواس ما تتقلبش ولا تتقسم غلط */
  const LATIN_RUN = /([A-Za-z][A-Za-z0-9 .,'’&()\/\-–—:]*[A-Za-z0-9)])/g;
  const bidiText = (raw) =>
    String(raw == null ? "" : raw)
      .split(LATIN_RUN)
      .map((part) => (/^[A-Za-z]/.test(part) ? `<bdi dir="ltr">${escapeHTML(part)}</bdi>` : escapeHTML(part)))
      .join("");

  // يزيل وسم «إجابة مقترحة — راجعها مع المحاضرات» من نص الإجابة بدون عرض أي ملحوظة (قرار بهاء: الإجابة تظهر مباشرة)
  const ansNoteSplit = (raw) => {
    if (raw == null) return { body: raw, note: "" };
    let t = String(raw);
    const hd = t.match(/<b>\s*✅\s*إجابة مقترحة\s*—\s*راجعها مع المحاضرات\s*[:：]/);
    if (hd) t = t.replace(hd[0], "<b>");
    const pre = t.match(/^\s*(?:(?:📝|✅)\s*)?إجابة مقترحة\s*—\s*راجعها مع المحاضرات\s*(?:\([^)]*\))?\s*[:：]\s*/);
    if (pre) t = t.slice(pre[0].length);
    t = t.replace(/(?:\s*[—–-]\s*|\s+)إجابة مقترحة(\s*بثقة أقل)?\s*،\s*راجعها مع المحاضرات\s*\.?/g, "");
    return { body: t.trim(), note: "" };
  };
  const ansBodyHtml = (s) =>
    /<\/?b>|<br\s*\/?>/.test(s)
      ? escapeHTML(s).replace(/&lt;(\/?)b&gt;/g, "<$1b>").replace(/&lt;br\s*\/?&gt;/g, "<br>")
      : escapeHTML(s);

  const ansWithNote = (raw) => {
    const { body, note } = ansNoteSplit(raw);
    return ansBodyHtml(body) + (note ? `<div class="ans-note">${escapeHTML(note)}</div>` : "");
  };

  const ansWithNoteRaw = (raw) => {
    const { body, note } = ansNoteSplit(raw);
    return body + (note ? `<div class="ans-note">${escapeHTML(note)}</div>` : "");
  };

  /* القوائم المنسدلة: فتح/غلق + غلق عند الاختيار (المفرد) أو الضغط خارجها */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".dd-btn");
    if (btn) {
      const panel = btn.parentElement.querySelector(".dd-panel");
      const willOpen = panel.hidden;
      $$(".dd-panel").forEach((p) => { p.hidden = true; });
      $$(".dd-btn").forEach((b) => b.setAttribute("aria-expanded", "false"));
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
      return;
    }
    const opt = e.target.closest(".dd-opt");
    if (opt && !opt.closest(".dd-multi")) {
      const p = opt.closest(".dd-panel"); if (p) p.hidden = true;
      return;
    }
    if (!e.target.closest(".dd")) {
      $$(".dd-panel").forEach((p) => { p.hidden = true; });
      $$(".dd-btn").forEach((b) => b.setAttribute("aria-expanded", "false"));
    }
  });

  const normAr = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /* ---------- التخزين (مع ترحيل تلقائي لبيانات النسخة القديمة + ذاكرة احتياطية) ---------- */
  const PREFIX = "sw:v2:";
  const memStore = Object.create(null);
  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(PREFIX + k);
        if (v !== null) return JSON.parse(v);
      } catch { /* fallback to memStore */ }
      return k in memStore ? memStore[k] : d;
    },
    set(k, v) {
      memStore[k] = v;
      try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch { /* ignore */ }
    }
  };

  (function migrateLegacy() {
    try {
      const oldKeys = ["plan", "known", "wrong", "best", "lecStats", "lecture"];
      for (const k of oldKeys) {
        const targetKey = PREFIX + "c:soil-survey:" + k;
        if (localStorage.getItem(targetKey) !== null) continue;
        const fromV2 = localStorage.getItem(PREFIX + "c:soil-taxonomy:" + k);
        const fromV1 = localStorage.getItem("tabaqat:" + k);
        if (fromV2 !== null) localStorage.setItem(targetKey, fromV2);
        else if (fromV1 !== null) localStorage.setItem(targetKey, fromV1);
      }
      const oldTheme = localStorage.getItem("tabaqat:theme");
      if (oldTheme !== null && localStorage.getItem(PREFIX + "theme") === null) {
        localStorage.setItem(PREFIX + "theme", oldTheme);
      }
    } catch { /* ignore */ }
  })();

  const progressCache = Object.create(null);
  function getProgress(cid, defaultLec = 1) {
    if (progressCache[cid]) return progressCache[cid];
    const p = {
      plan: new Set(store.get(`c:${cid}:plan`, [])),
      known: new Set(store.get(`c:${cid}:known`, [])),
      wrong: new Set(store.get(`c:${cid}:wrong`, [])),
      best: store.get(`c:${cid}:best`, {}),
      lecStats: store.get(`c:${cid}:lecStats`, {}),
      lecture: store.get(`c:${cid}:lecture`, defaultLec),
      sumGroup: store.get(`c:${cid}:sumGroup`, (window.SW && SW.courses && SW.courses[cid] && SW.courses[cid].sectionsOnly) ? "sec" : "lec")
    };
    p.save = {
      plan: () => store.set(`c:${cid}:plan`, [...p.plan]),
      known: () => store.set(`c:${cid}:known`, [...p.known]),
      wrong: () => store.set(`c:${cid}:wrong`, [...p.wrong]),
      best: () => store.set(`c:${cid}:best`, p.best),
      lecStats: () => store.set(`c:${cid}:lecStats`, p.lecStats),
      lecture: () => store.set(`c:${cid}:lecture`, p.lecture),
      sumGroup: () => store.set(`c:${cid}:sumGroup`, p.sumGroup)
    };
    progressCache[cid] = p;
    return p;
  }

  function dateKey(offsetDays = 0) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function todayStr() { return dateKey(0); }

  // عدد الأيام بين مفتاحين بصيغة YYYY-MM-DD (b - a)
  function dayDiff(a, b) {
    const pa = Date.parse(a + "T00:00:00"), pb = Date.parse(b + "T00:00:00");
    if (isNaN(pa) || isNaN(pb)) return Infinity;
    return Math.round((pb - pa) / 86400000);
  }

  // سماح السلسلة: لحد ٣ أيام غياب من غير ما تتصفّر
  const STREAK_GRACE_DAYS = 3;

  function fmtDays(n) {
    if (n === 1) return "يوم واحد";
    if (n === 2) return "يومان";
    if (n >= 3 && n <= 10) return `${n} أيام`;
    return `${n} يوم`;
  }

  function getStreakInfo() {
    const raw = store.get("streak", { count: 0, best: 0, last: "", todayCount: 0, days: [] });
    const today = todayStr();
    const gap = raw.last ? dayDiff(raw.last, today) : Infinity;
    const active = gap <= STREAK_GRACE_DAYS;
    const count = active ? Math.max(1, Number(raw.count) || 0) : 0;
    const best = Math.max(Number(raw.best) || 0, count);
    const openedToday = raw.last === today;
    const todayCount = openedToday ? Math.max(0, Number(raw.todayCount) || 0) : 0;
    const days = Array.isArray(raw.days) ? raw.days : (raw.last ? [raw.last] : []);
    return { count, best, last: raw.last || "", openedToday, studiedToday: todayCount > 0, todayCount, days };
  }

  function getStreak() {
    return getStreakInfo().count;
  }

  function updateSidebarStreak() {
    const info = getStreakInfo();
    const sideEl = $("#sideStreak");
    const sideVal = $("#sideStreakVal");
    const sideSub = $("#sideStreakSub");
    const topEl = $("#topStreak");
    const topVal = $("#topStreakVal");

    if (sideVal) sideVal.textContent = fmtDays(info.count);
    if (sideSub) {
      sideSub.textContent = info.openedToday
        ? (info.todayCount ? `✓ فتحت المنصة النهاردة • ${info.todayCount} نشاط مذاكرة` : "✓ فتحت المنصة النهاردة")
        : info.count > 0
          ? "السلسلة محفوظة — عندك سماح ٣ أيام"
          : "افتح المنصة عشان تسجّل يومك";
    }
    if (sideEl) sideEl.classList.toggle("is-active", info.openedToday);
    if (topVal) topVal.textContent = String(info.count);
    if (topEl) {
      topEl.classList.toggle("is-active", info.openedToday);
      topEl.title = `الحماسة: ${fmtDays(info.count)}${info.openedToday ? (info.todayCount ? ` (${info.todayCount} نشاط مذاكرة اليوم)` : " (فتحت المنصة النهاردة)") : ""}`;
    }
  }

  function touchStreak(opts = {}) {
    const today = todayStr();
    const raw = store.get("streak", { count: 0, best: 0, last: "", todayCount: 0, days: [] });
    const prevDays = Array.isArray(raw.days) ? raw.days : (raw.last ? [raw.last] : []);
    const isNewDay = raw.last !== today;
    // نشاط مذاكرة حقيقي (ملخص/كارت/اختبار...). فتح المنصة بيسجّل اليوم بس، من غير ما يزوّد عدّاد الأنشطة
    const asActivity = opts.activity !== false;

    let count;
    let todayCount;
    if (!isNewDay) {
      count = Math.max(1, Number(raw.count) || 1);
      todayCount = asActivity ? (Number(raw.todayCount) || 0) + 1 : (Number(raw.todayCount) || 0);
    } else {
      count = (raw.last && dayDiff(raw.last, today) <= STREAK_GRACE_DAYS) ? (Number(raw.count) || 0) + 1 : 1;
      todayCount = asActivity ? 1 : 0;
    }

    const best = Math.max(Number(raw.best) || 0, count);
    const days = [...new Set([...prevDays, today])].sort().slice(-14);
    store.set("streak", { count, best, last: today, todayCount, days });
    updateSidebarStreak();

    if (isNewDay && !opts.silent) {
      toast(`🔥 عاش! تم تسجيل يومك في الحماسة (${fmtDays(count)})`);
    }
    return count;
  }

  // فتح المنصة نفسه يتحسب يوم في «الحماسة» — مرة واحدة في اليوم
  // بيسجّل اليوم بس: عدّاد أنشطة المذاكرة ما بيتحركش، وإعادة الفتح في نفس اليوم ما بتعملش حاجة
  function registerAppOpen(opts = {}) {
    const raw = store.get("streak", { count: 0, best: 0, last: "", todayCount: 0, days: [] });
    if (raw.last === todayStr()) return false;
    touchStreak({ silent: !!opts.silent, activity: false });
    return true;
  }

  function wrapTables(root) {
    if (!root) return;
    root.querySelectorAll("table.tbl").forEach((tbl) => {
      if (tbl.parentElement && tbl.parentElement.classList.contains("tbl-scroll")) return;
      const wrap = document.createElement("div");
      wrap.className = "tbl-scroll";
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });
  }

  /* ---------- Toast + Confetti ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2300);
  }

  function confetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = ["🌱", "💧", "🍂", "🪨", "✨", "🌿"];
    const wrap = document.createElement("div");
    wrap.className = "confetti";
    for (let i = 0; i < 36; i++) {
      const s = document.createElement("span");
      s.textContent = items[i % items.length];
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDelay = Math.random() * 0.6 + "s";
      s.style.animationDuration = 1.8 + Math.random() * 1.4 + "s";
      s.style.fontSize = 16 + Math.random() * 18 + "px";
      wrap.appendChild(s);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 3600);
  }

  /* ---------- النطق الصوتي للمصطلحات الإنجليزي/اللاتيني ---------- */
  function extractEnglish(text) {
    const m = String(text || "").match(/[A-Za-z][A-Za-z0-9\s/-]{2,}/g);
    if (!m) return "";
    return m.map((x) => x.trim()).filter((x) => x.length >= 3).join(", ");
  }
  function speak(text) {
    const clean = extractEnglish(text) || String(text || "").trim();
    if (!clean) return;
    if (!("speechSynthesis" in window)) {
      toast("المتصفح مش بيدعم النطق الصوتي هنا");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-US";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch {
      toast("تعذر تشغيل الصوت");
    }
  }

  /* ---------- الثيم (نهاري / ليلي + لون المادة) ---------- */
  let activeCourse = null;
  let activeMeta = null;

  function applyAccent(meta) {
    const root = document.documentElement;
    const dark = root.dataset.theme === "dark";
    if (meta && meta.accent) {
      const col = dark ? (meta.accentDark || meta.accent) : meta.accent;
      root.style.setProperty("--clay", col);
      root.style.setProperty("--clay-hover", col);
      root.style.setProperty("--clay-soft", `color-mix(in srgb, ${col} ${dark ? "18%" : "13%"}, transparent)`);
    } else {
      root.style.removeProperty("--clay");
      root.style.removeProperty("--clay-hover");
      root.style.removeProperty("--clay-soft");
    }
  }

  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    $('meta[name="theme-color"]').setAttribute("content", t === "dark" ? "#090d16" : "#065f46");
    applyAccent(activeMeta);
  }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(store.get("theme", prefersDark ? "dark" : "light"));
  $("#themeBtn").addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(t);
    store.set("theme", t);
  });

  /* =========================================================
     الراوتر الرئيسي
     ========================================================= */
  const COURSE_VIEWS = ["plan", "summary", "comparisons", "numbers", "cards", "quiz", "exams", "practical", "oral", "bank"];
  const STUDY_SUBS = ["plan", "summary", "comparisons", "numbers"];
  const QUIZ_SUBS = ["quiz", "exams", "bank"];

  let labMounted = false;
  let activeCategory = "الكل";
  let pendingSectionOpen = null;

  function primaryTabFor(sub) {
    if (STUDY_SUBS.includes(sub)) return "study";
    if (QUIZ_SUBS.includes(sub)) return "quiz";
    return sub;
  }

  const SUB_TITLES = {
    home: "المقررات الدراسية",
    hub: "مقررات الفرقة الأولى والثانية",
    "exam-dates": "مواعيد الامتحانات",
    lab: "المعمل",
    progress: "مستواك ونقاط الضعف",
    search: "البحث الشامل",
    plan: "خطة المذاكرة",
    summary: "ملخص المحاضرات",
    comparisons: "المقارنات والربط",
    numbers: "كبسولة الأرقام",
    cards: "كروت الحفظ",
    quiz: "الاختبار التفاعلي",
    exams: "امتحانات السنين السابقة",
    practical: "المعمل العملي والأجهزة",
    oral: "الشفوي",
    bank: "بنك الأسئلة"
  };

  /* ---------- القائمة الجانبية المنزلقة للموبايل والتابلت (Drawer) ---------- */
  function setDrawer(open) {
    document.body.classList.toggle("drawer-open", open);
    const bd = $("#drawerBackdrop");
    const mb = $("#menuBtn");
    if (bd) bd.hidden = !open;
    if (mb) mb.setAttribute("aria-expanded", String(open));
  }
  if ($("#menuBtn")) $("#menuBtn").addEventListener("click", () => setDrawer(!document.body.classList.contains("drawer-open")));
  if ($("#closeDrawerBtn")) $("#closeDrawerBtn").addEventListener("click", () => setDrawer(false));
  if ($("#drawerBackdrop")) $("#drawerBackdrop").addEventListener("click", () => setDrawer(false));
  if ($("#sidebar")) {
    $("#sidebar").addEventListener("click", (e) => {
      if (e.target.closest("a")) setDrawer(false);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("drawer-open")) setDrawer(false);
  });

  function courseHas(C, sub) {
    if (!C) return true;
    switch (sub) {
      case "summary": return (C.lectures || []).length > 0;
      case "comparisons": return (C.comparisons || []).length > 0 || (C.compareGroups || []).length > 0;
      case "numbers": return (C.golden || []).length > 0;
      case "cards": return (C.cards || []).length > 0;
      case "quiz": return (C.questions || []).length > 0;
      case "exams": return (C.pastExams || []).length > 0;
      case "bank": return (C.bank || []).length > 0;
      case "practical": { const P = C.practical || {}; return (P.experiments || []).length > 0 || (P.equipment || []).length > 0; }
      case "oral": { const O = C.oral || {}; const L = O.lectures || {}; return (L.qa || []).length > 0 || (L.tf || []).length > 0 || (O.sections || []).length > 0; }
      default: return true;
    }
  }

  function setNavMode(inCourse, subName) {
    updateSidebarStreak();
    $("#deptTabs").hidden = inCourse;
    $("#courseTabs").hidden = !inCourse;
    $("#backHomeBtn").hidden = !inCourse;
    $("#sideCourseWrap").hidden = !inCourse;

    $$("#deptTabs a, #sideDeptNav a").forEach((a) =>
      a.classList.toggle("active", !inCourse && (a.dataset.dtab === subName || (subName === "hub" && a.dataset.dtab === "home")))
    );

    if (!inCourse) {
      $("#studySubbar").hidden = true;
      $("#quizSubbar").hidden = true;
      $("#topCrumb").innerHTML = `<a href="#home">${SW.DEPT.name}</a><span class="sep">/</span><b>${SUB_TITLES[subName] || ""}</b>`;
      return;
    }

    const cid = activeMeta ? activeMeta.id : "soil-survey";
    const ptab = primaryTabFor(subName);
    const tabHref = { study: "plan", cards: "cards", quiz: "quiz", practical: "practical", oral: "oral" };
    $$("#courseTabs a").forEach((a) => {
      const ct = a.dataset.ctab;
      a.href = `#c/${cid}/${tabHref[ct] || ct}`;
      a.classList.toggle("active", ct === ptab);
    });

    $("#sideCourseTitle").innerHTML = `<span>${activeMeta.icon || "📘"}</span><b>${escapeHTML(activeMeta.title)}</b>`;
    $$("#sideCourseNav a").forEach((a) => {
      a.href = `#c/${cid}/${a.dataset.sub}`;
      a.classList.toggle("active", a.dataset.sub === subName);
    });

    $("#topCrumb").innerHTML =
      `<a href="#home">${SW.DEPT.shortName}</a><span class="sep">/</span>` +
      `<a href="#c/${cid}/plan">${escapeHTML(activeMeta.title)}</a><span class="sep">/</span>` +
      `<b>${SUB_TITLES[subName] || ""}</b>`;

    const showStudy = STUDY_SUBS.includes(subName);
    const showQuiz = QUIZ_SUBS.includes(subName);
    $("#studySubbar").hidden = !showStudy;
    $("#quizSubbar").hidden = !showQuiz;
    if (showStudy) {
      $$("#studySubbar a").forEach((a) => {
        a.href = `#c/${cid}/${a.dataset.sub}`;
        a.classList.toggle("active", a.dataset.sub === subName);
      });
    }
    if (showQuiz) {
      $$("#quizSubbar a").forEach((a) => {
        a.href = `#c/${cid}/${a.dataset.sub}`;
        a.classList.toggle("active", a.dataset.sub === subName);
      });
    }

    $$("#sideCourseNav a[data-sub], #studySubbar a[data-sub], #quizSubbar a[data-sub]").forEach((a) => {
      a.style.display = courseHas(activeCourse, a.dataset.sub) ? "" : "none";
    });
    const ctabSub = { cards: "cards", quiz: "quiz", practical: "practical", oral: "oral" };
    $$("#courseTabs a[data-ctab]").forEach((a) => {
      const s = ctabSub[a.dataset.ctab];
      a.style.display = !s || courseHas(activeCourse, s) ? "" : "none";
    });
  }

  $("#cmdSearchBtn").addEventListener("click", () => { location.hash = "#search"; });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      location.hash = "#search";
    }
  });

  function showTopView(id) {
    $$(".view").forEach((el) => el.classList.toggle("active", el.id === "view-" + id));
    /* أول فيو اتعرض: نشيل هيكل التحميل ونظهر الفوتر */
    document.documentElement.classList.add("app-ready");
  }

  async function route() {
    setDrawer(false);
    stopQuizTimer();
    const raw = decodeURIComponent(location.hash.replace(/^#/, ""));
    const parts = raw ? raw.split("/") : ["home"];
    const head = parts[0] || "home";

    // توافق مع اللينكات القديمة (#plan, #summary/2, #cards, #quiz/2, #numbers)
    if (COURSE_VIEWS.includes(head)) {
      location.replace("#c/soil-survey/" + parts.join("/"));
      return;
    }

    if (head === "home") {
      activeCourse = null;
      activeMeta = null;
      applyAccent(null);
      document.title = `${SW.DEPT.name} | منصة المذاكرة التفاعلية`;
      setNavMode(false, "home");
      showTopView("home");
      renderHome();
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      return;
    }

    if (head === "hub") {
      const which = parts[1] === "year" ? "year" : "dept";
      const hubName = which === "year" ? "مقررات الفرقة الأولى والثانية" : "مقررات قسم أراضي";
      activeCourse = null;
      activeMeta = null;
      applyAccent(null);
      document.title = `${hubName} | ${SW.DEPT.name}`;
      setNavMode(false, "hub");
      $("#topCrumb").innerHTML = `<a href="#home">${SW.DEPT.name}</a><span class="sep">/</span><b>${hubName}</b>`;
      showTopView("hub");
      renderHub(which);
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      return;
    }

    if (head === "exam-dates") {
      activeCourse = null;
      activeMeta = null;
      applyAccent(null);
      document.title = `مواعيد الامتحانات | ${SW.DEPT.name}`;
      setNavMode(false, "exam-dates");
      showTopView("exam-dates");
      renderExamsPage();
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      return;
    }

    if (head === "lab") {
      activeCourse = null;
      activeMeta = null;
      applyAccent(null);
      document.title = `المعمل | ${SW.DEPT.name}`;
      setNavMode(false, "lab");
      showTopView("lab");
      if (!labMounted) {
        SWLab.mount($("#labTools"));
        labMounted = true;
      }
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      return;
    }

    if (head === "progress") {
      activeCourse = null;
      activeMeta = null;
      applyAccent(null);
      document.title = `متابعة مستواك | ${SW.DEPT.name}`;
      setNavMode(false, "progress");
      showTopView("progress");
      renderProgress();
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      return;
    }

    if (head === "search") {
      activeCourse = null;
      activeMeta = null;
      applyAccent(null);
      document.title = `بحث شامل | ${SW.DEPT.name}`;
      setNavMode(false, "search");
      showTopView("search");
      const q = parts.slice(1).join("/");
      if (q) $("#globalSearchInput").value = q;
      runGlobalSearch($("#globalSearchInput").value);
      setTimeout(() => $("#globalSearchInput").focus(), 60);
      return;
    }

    if (head === "c" && parts[1]) {
      const cid = SW.resolveId(parts[1]);
      const sub = COURSE_VIEWS.includes(parts[2]) ? parts[2] : "plan";
      const arg = parts[3] || "";
      const meta = SW.getMeta(cid);
      if (!meta || !meta.ready) {
        toast("المادة دي لسه مش متاحة — رجّعتك للرئيسية");
        location.hash = "#home";
        return;
      }
      try {
        const switched = !activeCourse || activeCourse.id !== cid;
        const course = await SW.loadCourse(cid);
        activeCourse = course;
        if (sub !== "plan" && !courseHas(course, sub)) { location.hash = "#c/" + cid + "/plan"; return; }
        activeMeta = meta;
        applyAccent(meta);
        document.title = `${meta.title} | ${SW.DEPT.name}`;
        setNavMode(true, sub);
        showTopView("course");
        renderCourseBar();
        const ow0 = course.oralWord || "الشفوي";
        const dl = $("#dockOralLbl"); if (dl) dl.textContent = ow0;
        const sl = $("#sideOralLbl"); if (sl) sl.textContent = course.oralWord ? `${ow0} (محاضرات وسكاشن)` : "الشفوي (محاضرات وسكاشن)";

        $$(".cview").forEach((el) => el.classList.toggle("active", el.id === "cv-" + sub));
        if (switched) {
          cards.cat = null; cards.item = null; cards.todo = false;
          examState.tier = "all";
          examState.year = "all";
          examState.showAll = false;
          examState.part = "all";
          examState.lec = "all";
          examState.qtype = "all";
          oralState.tab = "lectures";
          oralState.hideAnswers = false;
          bankState.scope = "lec"; bankState.unit = "all"; bankState.type = "all"; bankState.show = false;
          pracState.tab = "experiments";
          resetQuizSelection();
          showQuizPane("setup");
        }
        if (sub === "plan") renderPlan();
        if (sub === "summary") {
          const p = getProgress(course.id, course.defaultLecture || 1);
          summaryRouteArg = null;
          if (arg && course.lectures.some((l) => String(l.id) === String(arg))) {
            const n = +arg; p.lecture = isNaN(n) ? arg : n;
            p.sumGroup = isSecSummary(arg) ? "sec" : "lec";
            p.save.sumGroup();
            summaryRouteArg = arg;
          }
          renderSummary();
          touchStreak();
        }
        if (sub === "comparisons") { renderComparisons(); touchStreak(); }
        if (sub === "numbers") { renderCapsule(); touchStreak(); }
        if (sub === "cards") { renderCards(); touchStreak(); }
        if (sub === "quiz") {
          if (pendingPool) {
            const p = pendingPool, o = pendingOpts;
            pendingPool = null; pendingOpts = null;
            showQuizPane("setup");
            startQuiz(p, o);
          }
          else if (arg) presetQuiz(arg);
          else if (!$("#quizSetup").hidden) renderSetup();
        }
        if (sub === "exams") { renderExams(); touchStreak(); }
        if (sub === "bank") { if (["lec", "sec"].includes(arg)) { bankState.scope = arg; bankState.unit = "all"; } renderBank(); touchStreak(); }
        if (sub === "practical") {
          if (["experiments", "equipment", "calculators"].includes(arg)) pracState.tab = arg;
          renderPractical();
          touchStreak();
        }
        if (sub === "oral") {
          if (["lectures", "sections"].includes(arg)) oralState.tab = arg;
          renderOral();
          touchStreak();
        }
        window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      } catch (err) {
        console.error(err);
        toast("حصلت مشكلة في تحميل المادة");
        location.hash = "#home";
      }
      return;
    }

    location.hash = "#home";
  }

  window.addEventListener("hashchange", route);

  /* =========================================================
     1) الصفحة الرئيسية — مواد قسم الأراضي والمياه
     ========================================================= */

  const arDigits = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const courseCount = (n) =>
    n === 1 ? "مقرر واحد" : n === 2 ? "مقرران" : n <= 10 ? `${arDigits(n)} مقررات` : `${arDigits(n)} مقرراً`;

  const cardHTML = (c) => {
      const p = getProgress(c.id);
      const totalCardsC = c.stats?.cards || 0;
      const pctKnown = totalCardsC ? Math.round((p.known.size / totalCardsC) * 100) : 0;
      const bestVals = Object.values(p.best || {});
      const bestScore = bestVals.length ? Math.max(...bestVals) : null;
      return `
      <article class="course-card ${c.ready ? "" : "soon"}" style="--ca:${c.accent}">
        <div class="cc-banner">
          <div class="cc-icon">${c.icon || "📘"}</div>
          <div class="cc-meta">
            ${(() => { const ex = activeExam(c); return ex ? `<span class="cc-exam">${escapeHTML(ex.card || ex.title)}</span>` : ""; })()}
            ${c.status ? `<span class="cc-status">${escapeHTML(c.status)}</span>` : `<span class="tag">${escapeHTML(c.category || "مقرر")}</span>`}
            ${(c.statsRow && c.statsRow.length) ? `<div class="cc-stats">${c.statsRow.map((sr) => `<span class="cc-cell">${sr.i} ${escapeHTML(sr.t)}</span>`).join("")}</div>` : ""}
          </div>
        </div>
        <div class="cc-inner">
          <h3>${escapeHTML(c.title)} <small dir="ltr">${escapeHTML(c.en || "")}</small></h3>
          <p>${bidiText(c.description)}</p>
          <div class="cc-actions">
            <a class="btn primary" href="#c/${c.id}/plan">افتح المقرر ←</a>
            ${(c.group || c.bare) ? "" : `<a class="btn ghost sm" href="#c/${c.id}/exams">امتحانات سابقة</a>
            <a class="btn ghost sm" href="#c/${c.id}/practical">العملي</a>
            <a class="btn ghost sm" href="#c/${c.id}/oral">شفوي</a>`}
          </div>
        </div>
      </article>`;
  };

  function renderHub(which) {
    const isYear = which === "year";
    const list = SW.REGISTRY.filter((c) => (isYear ? !!c.group : !c.group));
    const name = isYear ? (list.length ? list[0].group : "مقررات الفرقة الأولى والثانية") : "مقررات قسم أراضي";
    $("#hubTitle").textContent = name;
    $("#hubCount").textContent = courseCount(list.length);
    const catEl = $("#catFilters");
    if (!isYear) {
      const cats = [...new Set(list.map((c) => c.category).filter(Boolean))];
      if (cats.length > 1) {
        catEl.hidden = false;
        catEl.innerHTML = ["الكل", ...cats]
          .map((c) => `<button class="fchip ${activeCategory === c ? "active" : ""}" data-cat="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
          .join("");
      } else {
        catEl.hidden = true;
        activeCategory = "الكل";
      }
      const visible = list.filter((c) => activeCategory === "الكل" || c.category === activeCategory);
      $("#hubGrid").innerHTML = visible.map(cardHTML).join("");
    } else {
      catEl.hidden = true;
      $("#hubGrid").innerHTML = list.length
        ? list.map(cardHTML).join("")
        : `<div class="hub-empty">🌱 لسه ما اتضافش حاجة هنا<small>أول ما مقررات الفرقة الأولى والتانية تتضاف هتلاقيها في المكان ده.</small></div>`;
    }
  }

  // سكشن «الامتحانات الجاية» في الهوم — من نفس قائمة exams في الفهرس
  const examWhen = (e) => {
    const w = e.when || e.expires;
    return w ? new Date(w).getTime() : 0;
  };
  const cairoYMD = (t) => {
    const s = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
    const [y, m, d] = s.split("-").map(Number);
    return { y, m, d };
  };
  // بداية الأسبوع (السبت) لتوقيت القاهرة
  const weekBucket = (t) => {
    const { y, m, d } = cairoYMD(t);
    const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=أحد .. 6=سبت
    const sinceSat = (dow + 1) % 7;
    return Date.UTC(y, m - 1, d) - sinceSat * 86400000;
  };
  function collectUpcoming() {
    const now = Date.now();
    const items = [];
    SW.REGISTRY.forEach((c) =>
      (c.exams || []).forEach((e) => {
        if (e.expires && now > new Date(e.expires).getTime() + 2 * 86400000) return; // بعد يومين من الانتهاء بيتشال
        items.push({ c, e });
      })
    );
    (SW.EXTRA_EXAMS || []).forEach((x) => {
      if (x.expires && now > new Date(x.expires).getTime() + 2 * 86400000) return;
      items.push({ c: { icon: x.icon || "📘", title: x.subject, accent: x.accent || "#64748b" }, e: x });
    });
    items.sort((a, b) => examWhen(a.e) - examWhen(b.e));
    return items;
  }
  function upcomingGroupsHTML(items, fullDate) {
    const wbNow = weekBucket(Date.now());
    const buckets = [[], [], []];
    items.forEach((it) => {
      const diff = Math.round((weekBucket(examWhen(it.e)) - wbNow) / (7 * 86400000));
      buckets[diff <= 0 ? 0 : diff === 1 ? 1 : 2].push(it);
    });
    const titles = ["هذا الأسبوع", "الأسبوع الجاي", "بعد كده"];
    return buckets.map((list, i) => {
      if (!list.length) return "";
      return (
        '<div class="ue-group"><h3>' + titles[i] + "</h3>" +
        list.map(({ c, e }) => {
          const dateTxt = fullDate ? (e.date || "") : (e.date || "").replace(" ٢٠٢٦", "");
          const done = examOver(e);
          const sub = [e.kind, dateTxt].filter(Boolean).join(" • ") || e.title;
          const inner =
            '<span class="ue-ic">' + (c.icon || "📘") + "</span>" +
            '<span class="ue-main"><b' + (done ? ' style="text-decoration:line-through;opacity:.6"' : "") + ">" + escapeHTML(c.title) + "</b><small>" + escapeHTML(sub) + "</small>" + (done ? '<span class="ue-done">الامتحان خلص ✓</span>' : "") + "</span>";
          return c.id
            ? '<a class="ue-row" style="--ca:' + c.accent + '" href="#c/' + c.id + '/plan">' + inner + '<span class="ue-go">←</span></a>'
            : '<div class="ue-row static" style="--ca:' + c.accent + '">' + inner + "</div>";
        }).join("") + "</div>"
      );
    }).join("");
  }
  function renderUpcoming() {
    const el = $("#upcomingExams");
    if (!el) return;
    const items = collectUpcoming();
    if (!items.length) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.innerHTML =
      '<div class="plan-head"><h2>📅 الامتحانات الجاية</h2><a class="ue-all" href="#exam-dates">كل المواعيد ←</a></div>' +
      upcomingGroupsHTML(items, false);
  }
  function renderExamsPage() {
    const el = $("#examsPage");
    if (!el) return;
    const items = collectUpcoming();
    el.innerHTML = items.length
      ? upcomingGroupsHTML(items, true)
      : '<div class="hub-empty">📅 مفيش امتحانات جاية مسجلة دلوقتي<small>أول ما معاد يتأكد هيظهر هنا وعلى الرئيسية.</small></div>';
  }
  function renderHome() {
    const deptCourses = SW.REGISTRY.filter((c) => !c.group);
    const yearCourses = SW.REGISTRY.filter((c) => c.group);
    const groupName = yearCourses.length ? yearCourses[0].group : "مقررات الفرقة الأولى والثانية";
    $("#coursesCount").textContent = "";
    const secCard = (icon, title, count, href, accent) => `
      <article class="course-card hub-card" style="--ca:${accent}">
        <div class="cc-banner">
          <div class="cc-icon">${icon}</div>
        </div>
        <div class="cc-inner">
          <h3>${escapeHTML(title)}</h3>
          <p>${courseCount(count)}</p>
          <div class="cc-actions">
            <a class="btn primary" href="${href}">افتح المقررات ←</a>
          </div>
        </div>
      </article>`;
    $("#homeSections").innerHTML =
      secCard("🌍", "مقررات قسم أراضي", deptCourses.length, "#hub/dept", "#059669") +
      secCard("🎓", groupName, yearCourses.length, "#hub/year", "#0f766e");
  }

  $("#catFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCategory = b.dataset.cat;
    renderHub("dept");
  });

  $("#homeSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#homeSearchInput").value.trim();
    location.hash = q ? "#search/" + encodeURIComponent(q) : "#search";
  });

  /* =========================================================
     1.5) لوحة متابعة مستوى الطالب ونقاط الضعف
     ========================================================= */
  async function renderProgress() {
    const loaded = await SW.loadAllReady();
    const sInfo = getStreakInfo();
    const streak = sInfo.count;
    updateSidebarStreak();
    let totalCards = 0, knownCards = 0, totalAns = 0, rightAns = 0, totalWrong = 0;
    const weaknesses = [];

    const dayNames = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
    const daySet = new Set(sInfo.days);
    const weekHtml = [-6, -5, -4, -3, -2, -1, 0].map((off) => {
      const k = dateKey(off);
      const d = new Date();
      d.setDate(d.getDate() + off);
      const hit = daySet.has(k);
      const isToday = off === 0;
      return `<div class="sd-day ${hit ? "hit" : ""} ${isToday ? "today" : ""}">
        <span class="sd-dot">${hit ? "✓" : ""}</span>
        <small>${dayNames[d.getDay()]}</small>
      </div>`;
    }).join("");

    const streakCardEl = $("#streakCard");
    if (streakCardEl) {
      streakCardEl.innerHTML = `
      <div class="streak-banner ${sInfo.openedToday ? "is-active" : ""}">
        <div class="sb-main">
          <span class="sb-fire">🔥</span>
          <div>
            <h3>الحماسة: <span>${fmtDays(sInfo.count)}</span></h3>
            <p class="muted">${sInfo.openedToday
              ? (sInfo.todayCount
                ? `سجّلت <b>${sInfo.todayCount}</b> نشاط مذاكرة اليوم • أيام فتح المنصة المتتالية: <b>${fmtDays(sInfo.count)}</b> • أطول سلسلة: <b>${fmtDays(sInfo.best)}</b>`
                : `فتحت المنصة النهاردة • لو عايز عدّاد النشاط يزيد افتح أي ملخص أو كارت أو اختبار • أطول سلسلة: <b>${fmtDays(sInfo.best)}</b>`)
              : `افتح المنصة كل يوم عشان الحماسة تكمل • لو فاتك يوم لتلاتة السلسلة بتكمل • أطول سلسلة: <b>${fmtDays(sInfo.best)}</b>`}</p>
          </div>
        </div>
        <div class="sd-week" aria-label="نشاط آخر 7 أيام">${weekHtml}</div>
      </div>`;
    }

    const cardsHtml = loaded.map((c) => {
      const meta = SW.getMeta(c.id);
      const st = getProgress(c.id, c.defaultLecture);
      totalCards += c.cards.length;
      knownCards += st.known.size;
      totalWrong += st.wrong.size;
      const planPct = c.plan.length ? Math.round((st.plan.size / c.plan.length) * 100) : 0;
      const cardPct = c.cards.length ? Math.round((st.known.size / c.cards.length) * 100) : 0;
      const bestVals = Object.values(st.best || {});
      const best = bestVals.length ? Math.max(...bestVals) + "%" : "—";

      const lecRows = (c.lectures || []).map((l) => {
        const ls = st.lecStats[l.id];
        if (!ls || !ls.total) {
          return `<div class="pl-row"><span>${escapeHTML(l.title)}</span><small class="muted">لم يُختبر بعد</small></div>`;
        }
        totalAns += ls.total;
        rightAns += ls.right;
        const acc = Math.round((ls.right / ls.total) * 100);
        if (ls.total >= 2 && acc < 80) {
          weaknesses.push({ cid: c.id, cname: meta.title, lid: l.id, ltitle: l.title, topic: l.topic, acc, total: ls.total });
        }
        const cls = acc >= 80 ? "good" : acc >= 60 ? "mid" : "bad";
        return `
        <div class="pl-row">
          <span>${escapeHTML(l.title)} <small class="muted">(${ls.right}/${ls.total})</small></span>
          <div class="pl-bar"><i class="${cls}" style="width:${acc}%"></i></div>
          <b class="acc-${cls}">${acc}%</b>
        </div>`;
      }).join("");

      return `
      <div class="prog-card" style="--ca:${meta.accent}">
        <div class="pc-head">
          <div><h3>${meta.icon || "📘"} ${escapeHTML(meta.title)}</h3><small class="muted">أعلى درجة: <b>${best}</b> • أخطاء للمراجعة: <b>${st.wrong.size}</b></small></div>
          <div class="pc-btns">
            ${st.wrong.size ? `<a class="btn sm again" href="#c/${c.id}/quiz/wrong">📌 راجع أخطائك (${st.wrong.size})</a>` : ""}
            <a class="btn sm primary" href="#c/${c.id}/plan">افتح المادة ←</a>
          </div>
        </div>
        <div class="pc-meters">
          <div><small>الخطة: ${planPct}%</small><div class="bar"><i style="width:${planPct}%"></i></div></div>
          <div><small>الكروت: ${st.known.size}/${c.cards.length} (${cardPct}%)</small><div class="bar"><i style="width:${cardPct}%"></i></div></div>
        </div>
        <div class="pl-list">${lecRows}</div>
      </div>`;
    }).join("");

    const avgAcc = totalAns ? Math.round((rightAns / totalAns) * 100) + "%" : "—";
    $("#progSummary").innerHTML = `
      <div class="stat"><span class="sv">🔥 ${streak}</span><span class="sl">أيام فتح متتالية</span></div>
      <div class="stat"><span class="sv">${knownCards}<small>/${totalCards}</small></span><span class="sl">كارت متقن</span></div>
      <div class="stat"><span class="sv">${avgAcc}</span><span class="sl">دقة إجاباتك</span></div>
      <div class="stat"><span class="sv">${totalWrong}</span><span class="sl">سؤال محتاج مراجعة</span></div>`;

    weaknesses.sort((a, b) => a.acc - b.acc);
    $("#weaknessBox").innerHTML = weaknesses.length
      ? `<div class="weak-box">
          <h3>🎯 نقاط الضعف اللي محتاجة تركيزك دلوقتي</h3>
          ${weaknesses.map((w) => `
            <div class="weak-row">
              <div><b>${escapeHTML(w.cname)} — ${escapeHTML(w.ltitle)}</b><small class="muted">دقتك: <b class="acc-bad">${w.acc}%</b> (${w.total} سؤال) • ${escapeHTML(w.topic)}</small></div>
              <div class="pc-btns">
                <a class="btn sm ghost" href="#c/${w.cid}/summary/${w.lid}">📖 الملخص</a>
                <a class="btn sm primary" href="#c/${w.cid}/quiz/${w.lid}">✍️ تدرّب تاني</a>
              </div>
            </div>`).join("")}
        </div>`
      : `<div class="def"><b>✨ تحليل نقاط الضعف:</b> ${totalAns ? "ممتاز! دقتك عالية في كل الأجزاء اللي اختبرت نفسك فيها حتى الآن 💪" : "ابدأ حل أول اختبار في أي مادة وهيظهر هنا تلقائياً تحليل دقتك ونقاط الضعف لكل محاضرة."}</div>`;

    $("#progCourses").innerHTML = cardsHtml;
  }

  $("#exportProgress").addEventListener("click", () => {
    const dump = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) dump[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `soil-water-progress-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast("💾 تم تحميل نسخة احتياطية من تقدمك");
  });

  $("#importProgress").addEventListener("click", () => $("#importProgressFile").click());
  $("#importProgressFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const dump = JSON.parse(r.result);
        let n = 0;
        Object.entries(dump).forEach(([k, v]) => {
          if (k.startsWith(PREFIX) && typeof v === "string") { localStorage.setItem(k, v); n++; }
        });
        Object.keys(progressCache).forEach((k) => delete progressCache[k]);
        toast(`📥 تم استعادة تقدمك بنجاح (${n} سجل)`);
        renderProgress();
      } catch {
        toast("الملف غير صالح — تأكد إنه ملف النسخة الاحتياطية");
      }
      e.target.value = "";
    };
    r.readAsText(file);
  });

  /* =========================================================
     2) البحث الشامل (في كل أقسام كل المواد)
     ========================================================= */
  let searchIndex = null;

  async function ensureSearchIndex() {
    if (searchIndex) return searchIndex;
    const loaded = await SW.loadAllReady();
    const items = [];
    for (const c of loaded) {
      const meta = SW.getMeta(c.id);
      const cname = meta ? meta.title : c.id;

      (c.lectures || []).forEach((l) => {
        (l.sections || []).forEach((sec, si) => {
          const text = stripHTML(sec.html);
          items.push({
            type: "ملخص", cid: c.id, cname, badge: `م${l.id}`,
            title: sec.title, body: text, norm: normAr(sec.title + " " + text),
            href: `#c/${c.id}/summary/${l.id}`, secIdx: si
          });
        });
      });

      (c.comparisons || []).forEach((cmp) => {
        const text = stripHTML(cmp.intro + " " + cmp.html);
        items.push({
          type: "مقارنة وربط", cid: c.id, cname, badge: cmp.badge || "مقارنة",
          title: cmp.title, body: text, norm: normAr(cmp.title + " " + text),
          href: `#c/${c.id}/comparisons`
        });
      });

      (c.cards || []).forEach((card) => {
        items.push({
          type: "كارت", cid: c.id, cname, badge: lecLabel(card.l),
          title: card.f, body: card.b, norm: normAr(card.f + " " + card.b),
          href: `#c/${c.id}/cards`
        });
      });

      (c.golden || []).forEach((g) => {
        (g.rows || []).forEach(([num, desc]) => {
          const cleanDesc = stripHTML(desc);
          items.push({
            type: "رقم ذهبي", cid: c.id, cname, badge: g.title,
            title: `${num} — ${cleanDesc}`, body: cleanDesc, norm: normAr(num + " " + cleanDesc),
            href: `#c/${c.id}/numbers`
          });
        });
      });

      (c.questions || []).forEach((q) => {
        const ans = q.o[q.a] || "";
        items.push({
          type: "سؤال", cid: c.id, cname, badge: lecLabel(q.l),
          title: q.q, body: `الإجابة: ${ans} — ${q.e}`, norm: normAr(q.q + " " + ans + " " + q.e),
          href: `#c/${c.id}/quiz/${q.l}`
        });
      });

      (c.pastExams || []).forEach((ex) => {
        const ans = ex.modelAnswer || (ex.o ? ex.o[ex.a] : "") || "";
        const yrs = (ex.years || []).join("، ");
        items.push({
          type: "امتحان سابق", cid: c.id, cname, badge: yrs || "فاينل",
          title: ex.q, body: stripHTML(ans), norm: normAr(ex.q + " " + ans + " " + yrs),
          href: `#c/${c.id}/exams`
        });
      });

      ((c.practical && c.practical.experiments) || []).forEach((exp) => {
        const text = stripHTML([exp.aim, exp.principle, exp.html, exp.calc, ...(exp.steps || [])].join(" "));
        items.push({
          type: "تجربة عملي", cid: c.id, cname, badge: "عملي",
          title: exp.title, body: text, norm: normAr(exp.title + " " + text),
          href: `#c/${c.id}/practical/experiments`
        });
      });

      ((c.practical && c.practical.equipment) || []).forEach((eq) => {
        const text = stripHTML([eq.en, eq.use, eq.howTo].join(" "));
        items.push({
          type: "جهاز معملي", cid: c.id, cname, badge: "الأجهزة",
          title: `${eq.name}${eq.en ? " (" + eq.en + ")" : ""}`, body: text, norm: normAr(eq.name + " " + text),
          href: `#c/${c.id}/practical/equipment`
        });
      });

      if (c.oral) {
        [["lectures", "شفوي محاضرات"], ["sections", "شفوي سكاشن"]].forEach(([k, lbl]) => {
          const part = c.oral[k];
          if (!part) return;
          (part.qa || []).forEach((qa) => {
            const text = stripHTML(qa.a);
            items.push({
              type: lbl, cid: c.id, cname, badge: qa.tag || lbl,
              title: qa.q, body: text, norm: normAr(qa.q + " " + text + " " + (qa.keywords || []).join(" ")),
              href: `#c/${c.id}/oral/${k}`
            });
          });
        });
      }
    }
    searchIndex = items;
    return items;
  }

  async function runGlobalSearch(rawQuery) {
    const q = String(rawQuery || "").trim();
    $("#clearSearch").hidden = !q;
    const metaEl = $("#searchMeta");
    const resEl = $("#searchResults");

    if (q.length < 2) {
      metaEl.textContent = "اكتب حرفين على الأقل أو اختار من المقترحات فوق 👆";
      resEl.innerHTML = "";
      return;
    }

    metaEl.textContent = "جاري البحث...";
    const index = await ensureSearchIndex();
    const terms = normAr(q).split(/\s+/).filter(Boolean);

    const hits = index
      .filter((item) => terms.every((t) => item.norm.includes(t)))
      .slice(0, 45);

    metaEl.textContent = hits.length
      ? `تم العثور على ${hits.length}${hits.length === 45 ? "+" : ""} نتيجة لـ «${q}»`
      : `مفيش نتائج لـ «${q}» — جرّب كلمة تانية أو بالإنجليزي.`;

    resEl.innerHTML = hits.map((h) => {
      const snip = h.body.length > 180 ? h.body.slice(0, 180) + "…" : h.body;
      const hasEn = Boolean(extractEnglish(h.title));
      return `
      <div class="sr-card">
        <div class="sr-top">
          <span class="tag">${escapeHTML(h.cname)}</span>
          <span class="tag">${escapeHTML(h.type)} • ${escapeHTML(h.badge)}</span>
          ${hasEn ? `<button type="button" class="speak-btn sm" data-speak="${escapeHTML(h.title)}">🔊</button>` : ""}
        </div>
        <a class="sr-link" href="${h.href}" ${h.secIdx != null ? `data-open-sec="${h.secIdx}"` : ""}>
          <h4>${escapeHTML(h.title)}</h4>
          <p>${escapeHTML(snip)}</p>
        </a>
      </div>`;
    }).join("");
  }

  let searchDebounce;
  $("#globalSearchInput").addEventListener("input", (e) => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => runGlobalSearch(e.target.value), 120);
  });
  $("#clearSearch").addEventListener("click", () => {
    $("#globalSearchInput").value = "";
    runGlobalSearch("");
    $("#globalSearchInput").focus();
  });
  $("#searchHints").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    $("#globalSearchInput").value = b.dataset.q;
    runGlobalSearch(b.dataset.q);
  });
  $("#searchResults").addEventListener("click", (e) => {
    const sp = e.target.closest("[data-speak]");
    if (sp) { e.preventDefault(); speak(sp.dataset.speak); return; }
    const link = e.target.closest("[data-open-sec]");
    if (link) pendingSectionOpen = +link.dataset.openSec;
  });

  /* =========================================================
     3) شريط المادة (Breadcrumb)
     ========================================================= */
  function renderCourseBar() {
    if (!activeMeta) return;
    const grp = activeMeta.group;
    const backHref = grp ? "#hub/year" : "#hub/dept";
    const backTxt = grp ? `→ ${grp}` : "→ مقررات قسم أراضي";
    const bh = $("#backHomeBtn");
    if (bh) {
      bh.setAttribute("href", backHref);
      bh.textContent = grp ? grp : "مقررات قسم أراضي";
    }
    $("#courseBar").innerHTML = `
      <a class="cb-back" href="${backHref}">${escapeHTML(backTxt)}</a>
      <div class="cb-title">
        <span class="cb-ic">${activeMeta.icon || "📘"}</span>
        <div><b>${escapeHTML(activeMeta.title)}</b><small dir="ltr">${escapeHTML(activeMeta.en || "")}</small></div>
      </div>`;
  }

  /* =========================================================
     4) الركن 1: المنهج (خطة • ملخص • مقارنات • كبسولة)
     ========================================================= */
  function lecLabel(id) { if (typeof id === "string" && /^p[1-9]$/.test(id)) return "س" + arD(id.slice(1)); if (id === "prac") return "🧪 عملي"; if (id === "app") return "🔧 الأجهزة"; if (typeof id === "string" && !/^\d+$/.test(id)) return id; return `م${id}`; }

  // سطر المصدر — كل سؤال/كارت متتبع لملف المادة اللي جاي منه
  function arD(n) { return String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]); }
  function srcLabel(C, q) {
    if (!C || !q) return "";
    if (C.id === "soil-survey") {
      if (q.s) return "من ملف السكشن " + arD(String(q.s).replace(/\D/g, ""));
      const l = q.l != null ? q.l : q.lecture;
      if (l === "prac") return "من ملف العملي والسكاشن";
      if (typeof l === "number") return "من ملف المحاضرة " + arD(l);
    } else if (C.id === "irrigation") {
      if (q.l === "app") return "من ملف الأجهزة والعدد";
      if (typeof q.m === "number") return q.l === "oral" ? "من ملف موديل الشفوي " + arD(q.m) : "من ملف موديل السكشن " + arD(q.m);
    } else if (C.id === "statistics") {
      if (q.l === "sheet") return "📝 شيت السكاشن";
    } else if (C.id === "fertility") {
      if (typeof q.l === "number") return q.l <= 6 ? "🧪 سكاشن التربة • س" + arD(q.l) : "🌱 سكاشن النبات • س" + arD(q.l);
    } else if (C.id === "pollution") {
      if (typeof q.l === "number") return "من ملف المحاضرة " + arD(q.l);
      if (typeof q.l === "string") {
        const lec = (C.lectures || []).find((x) => typeof x.title === "string" && x.title.includes(q.l));
        if (lec && typeof lec.id === "number") return "من ملف المحاضرة " + arD(lec.id);
      }
    }
    if (typeof q.l === "number") return "من ملف المحاضرة " + arD(q.l);
    return "";
  }
  function srcLine(C, q, withSubject) {
    const sl = srcLabel(C, q);
    if (!sl) return "";
    const subj = withSubject && activeMeta && activeMeta.id === C.id ? " • " + activeMeta.title : "";
    return "📄 المصدر: " + sl + subj;
  }

  function renderStats() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const pct = C.plan.length ? Math.round((st.plan.size / C.plan.length) * 100) : 0;
    const bestVals = Object.values(st.best || {});
    const best = bestVals.length ? Math.max(...bestVals) + "%" : "—";
    $("#stats").innerHTML = `
      <div class="stat main">
        <div class="donut" style="--p:${pct}"><span>${pct}%</span></div>
        <div><b>تقدمك في الخطة</b><small>${st.plan.size} من ${C.plan.length} خطوات</small></div>
      </div>
      <div class="stat"><span class="sv">${st.known.size}<small>/${C.cards.length}</small></span><span class="sl">كارت حافظه</span></div>
      <div class="stat"><span class="sv">${best}</span><span class="sl">أعلى نتيجة اختبار</span></div>
      <div class="stat"><span class="sv">${st.wrong.size}</span><span class="sl">سؤال محتاج مراجعة</span></div>`;
  }

  const fmtExamWhen = (w) => {
    if (!w) return "";
    const d = new Date(w + "T00:00:00");
    if (isNaN(d.getTime())) return String(w);
    try { return d.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return String(w); }
  };

  /* بلوك الفاينل في أول صفحة كل مقرر */
  function renderFinal(C) {
    const box = $("#finalBlock");
    if (!box) return;
    const F = C.final || {};            /* بيانات الفاينل بتتحط هنا لما تيجي كبيانات للتطبيق */
    const hasDate = !!(F.when || F.time);
    const papers = (C.pastExams || []).length;
    const when = hasDate
      ? [fmtExamWhen(F.when), F.time].filter(Boolean).join(" — ")
      : "معلّق — مستني جدول الفاينل من القسم";
    const covers = F.covers || "معلّق — هيتحدد من جدول الفاينل";
    const lecN = (C.lectures || []).length;
    const secN = (C.lectures || []).filter((l) => isSecSummary(l)).length;
    const pracN = ((C.practical && C.practical.experiments) || []).length;
    const inv = [
      lecN ? `${arDigits(lecN)} محاضرة` : "",
      secN ? `${arDigits(secN)} سكشن` : "",
      pracN ? `${arDigits(pracN)} تجربة عملي` : ""
    ].filter(Boolean).join(" • ");
    box.innerHTML = `
      <div class="fc-head">
        <h2>الفاينل</h2>
        <p class="muted">بيانات الامتحان النهائي للمقرر ده.</p>
      </div>
      <div class="fc-rows">
        <div class="fc-row"><span class="fc-k">الموعد</span><span class="fc-v ${hasDate ? "" : "is-pending"}">${when}</span></div>
        <div class="fc-row"><span class="fc-k">المادة المطلوبة</span><span class="fc-v is-pending">${escapeHTML(covers)}</span></div>
        <div class="fc-row"><span class="fc-k">امتحانات سابقة</span><span class="fc-v">${papers
          ? `<a href="#c/${C.id}/exams">${arDigits(papers)} امتحان — راجعهم</a>`
          : `<span class="is-pending">لسه مفيش امتحانات مرفوعة</span>`}</span></div>
      </div>
      ${inv ? `<p class="fc-note">المحتوى الموجود في المقرر دلوقتي: ${inv}.</p>` : ""}`;
    box.hidden = false;
  }

  function renderPlan() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    renderFinal(C);
    $("#courseHero").innerHTML = `
      <span class="eyebrow">${C.hero.eyebrow}</span>
      <h1>${C.hero.title}</h1>
      <p>${C.hero.desc}</p>
      <div class="scope">${(C.hero.chips || []).map((ch) => `<span class="chip ${ch.type}">${ch.text}</span>`).join("")}</div>`;

  /* كارت ملفات الأجزاء — كارت لوحده تحت كارت الامتحان */
  function renderParts(C) {
    const box = $("#courseParts");
    if (!box) return;
    const nowMs = Date.now();
    const vis = (C.parts || []).filter((pt) => !pt.unlock || nowMs >= new Date(pt.unlock).getTime());
    if (!vis.length) { box.hidden = true; box.innerHTML = ""; return; }
    let html = "", urls = [];
    vis.forEach((pt) => {
      if (pt.files && pt.files.length) {
        html += '<h3 class="pc-h">' + pt.title + (pt.note ? " — " + pt.note : "") + '</h3><div class="part-files">' +
          pt.files.map((f) => '<div class="pf-row"><div class="pf-t"><b>' + f.title + '</b>' + (f.meta ? '<i>' + f.meta + '</i>' : '') + '</div>' +
            '<div class="pf-a"><a class="btn sm primary" href="' + f.href + '" target="_blank" rel="noopener">فتح الـ PDF</a>' +
            '<a class="btn sm" href="' + f.href + '" download>تحميل</a></div></div>').join("") + '</div>';
        urls = urls.concat(pt.files.map((f) => f.href));
      } else {
        html += '<div class="part-pill ' + (pt.state || "") + '"><b>' + pt.title + '</b><span>' + (pt.note || "") + '</span></div>';
      }
    });
    if (urls.length) html += '<div class="pf-hint">الملفات بتتحمل تلقائياً أول ما تفتح صفحة المادة، فبتشتغل من غير نت بعد كده.</div>';
    box.innerHTML = html;
    box.hidden = false;
    if (urls.length) precacheFiles(urls);
  }

  /* تحميل ملفات المادة في كاش الأب شل أول ما الطالب يفتح صفحة المادة */
  let partsCachePromise = null;
  function precacheFiles(urls) {
    if (!("caches" in window) || navigator.onLine === false) return;
    if (partsCachePromise) return;
    const abs = urls.map((u) => new URL(u, location.href).href);
    const shell = new URL("index.html", location.href).href;
    partsCachePromise = (async () => {
      let done = 0;
      try {
        if ("serviceWorker" in navigator) { try { await navigator.serviceWorker.ready; } catch (e) { /* مش مدعوم */ } }
        const names = await caches.keys();
        let box = null;
        for (const n of names) {
          const c = await caches.open(n);
          if (await c.match(shell)) { box = c; break; }
        }
        if (!box) return 0;
        for (const u of abs) {
          try {
            if (await box.match(u)) { done++; continue; }
            const res = await fetch(u, { credentials: "same-origin" });
            if (res && res.status === 200) { await box.put(u, res.clone()); done++; }
          } catch (err) { /* ملف مش موجود أو النت قطع — بنكمل الباقي */ }
        }
      } catch (err) { /* الكاش مش متاح */ }
      return done;
    })();
    window.__partsCache = partsCachePromise;
  }

    const ea = activeExam(C) || activeExam(activeMeta), eaEl = $("#examAlert");
    if (eaEl) {
      if (ea && !(ea.expires && Date.now() > new Date(ea.expires).getTime())) {
        eaEl.hidden = false;
        const datePills = (ea.dates || (ea.date ? [ea.date] : [])).map((d) => '<span class="ea-date">' + d + '</span>').join("");
        eaEl.innerHTML = '<div class="ea-title"><span>' + ea.title + '</span>' + datePills + '</div>' + (ea.note ? '<p>' + ea.note + '</p>' : '') + (ea.shape ? '<div class="ea-shape"><b>الامتحان:</b> ' + ea.shape + '</div>' : '') + '<div class="ea-chips">' +
          (ea.links || []).map((l) => '<a class="fchip" href="#c/' + C.id + '/' + l.go + '">' + l.label + '</a>').join("") + '</div>';
      } else eaEl.hidden = true;
    }
    renderParts(C);
    renderStats();
    let steps = C.plan, rest = null, restLabel = "";
    if (ea && ea.plan && ea.plan.length) {
      const byId = {};
      C.plan.forEach((pl) => (byId[pl.id] = pl));
      steps = ea.plan.map((x) => (typeof x === "string" ? byId[x] : x)).filter(Boolean);
      const used = new Set(steps.map((pl) => pl.id));
      rest = C.plan.filter((pl) => !used.has(pl.id));
      restLabel = ea.planRest || "باقي خطة المادة";
    }
    const leftCount = steps.filter((p) => !st.plan.has(p.id)).length;
    $("#planTime").textContent = leftCount
      ? `📋 فاضلك ${arD(leftCount)} من ${arD(steps.length)} خطوات`
      : "🎉 خلصت الخطة دي كلها!";
    const firstTodo = steps.find((p) => !st.plan.has(p.id));

    const stepLi = (list) =>
      list.map((p) => {
        const i = C.plan.indexOf(p);
        const done = st.plan.has(p.id);
        const current = firstTodo && firstTodo.id === p.id;
        const target = `#c/${C.id}/${p.go.replace(/^#/, "")}`;
        return `
        <li class="layer hz-${p.hz} ${done ? "done" : ""} ${current ? "current" : ""}">
          <div class="hz-code">${arD(i + 1)}</div>
          <div class="layer-body">
            ${current ? '<div class="layer-top"><span class="now">انت هنا 👈</span></div>' : ""}
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <div class="layer-actions">
              <a class="btn sm primary" href="${target}">ابدأ ←</a>
              <button class="btn sm ${done ? "ok" : "ghost"}" data-done="${p.id}">${done ? "✓ خلصتها" : "علّم إنها خلصت"}</button>
            </div>
          </div>
        </li>`;
      }).join("");

    $("#plan").innerHTML =
      stepLi(steps) +
      (rest && rest.length
        ? `<li class="layer plan-rest"><details><summary><span class="pr-t">${restLabel}</span><span class="pr-n">${arD(rest.length)} خطوات</span></summary><ul class="plan-rest-list">${stepLi(rest)}</ul></details></li>`
        : `<li class="layer bedrock ${st.plan.size === C.plan.length ? "reached" : ""}">
        <div class="hz-code">🪨</div>
        <div class="layer-body"><h3>${st.plan.size === C.plan.length ? C.bedrock.done : C.bedrock.todo}</h3></div>
      </li>`);

    const refsEl = $("#courseRefs");
    const refs = C.references || [];
    if (refs.length) {
      refsEl.hidden = false;
      refsEl.innerHTML = `<h4>📚 المراجع ومصادر المادة</h4><ul>${refs.map((r) =>
        `<li><b>${escapeHTML(r.title)}</b>${r.note ? ` — <span class="muted">${escapeHTML(r.note)}</span>` : ""}</li>`).join("")}</ul>`;
    } else {
      refsEl.hidden = true;
    }
  }

  $("#plan").addEventListener("click", (e) => {
    const b = e.target.closest("[data-done]");
    if (!b || !activeCourse) return;
    const st = getProgress(activeCourse.id, activeCourse.defaultLecture);
    const id = b.dataset.done;
    if (st.plan.has(id)) st.plan.delete(id);
    else {
      st.plan.add(id);
      touchStreak();
      if (st.plan.size === activeCourse.plan.length) { confetti(); toast("🎉 خلصت خطة المادة كلها! بالتوفيق"); }
      else toast("👏 عاش! انزل للطبقة اللي بعدها");
    }
    st.save.plan();
    renderPlan();
  });

  $("#resetPlan").addEventListener("click", () => {
    if (!activeCourse || !confirm("متأكد إنك عايز تبدأ خطة المادة دي من الأول؟")) return;
    const st = getProgress(activeCourse.id, activeCourse.defaultLecture);
    st.plan.clear();
    st.save.plan();
    renderPlan();
  });

  function attachSummarySpeakers(root) {
    const nodes = root.querySelectorAll(".hz h4, .rg b, .th b, .feat-list b");
    nodes.forEach((el) => {
      const en = extractEnglish(el.textContent);
      if (!en) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-spk";
      btn.textContent = "🔊";
      btn.title = `نطق ${en}`;
      btn.setAttribute("aria-label", `نطق ${en}`);
      btn.addEventListener("click", (e) => { e.stopPropagation(); speak(en); });
      el.appendChild(btn);
    });
  }

  function printAllDetailsIn(selector) {
    const all = $$(selector + " details");
    const prev = all.map((d) => d.open);
    all.forEach((d) => (d.open = true));
    const restore = () => { all.forEach((d, i) => (d.open = prev[i])); window.removeEventListener("afterprint", restore); };
    window.addEventListener("afterprint", restore);
    window.print();
  }

  /* السكشن = اللي اسمه أو الـid بتاعه سكشن: s1.. أو p1.. أو c1.. أو عنوانه «س١ / سكشن ١» */
  function isSecSummary(x) {
    let l = x;
    if (typeof x === "string" || typeof x === "number") {
      l = (activeCourse && (activeCourse.lectures || []).find((it) => String(it.id) === String(x))) || { id: x };
    }
    if (!l) return false;
    if (l.sec === true) return true;
    if (l.sec === false) return false;
    const id = String(l.id == null ? "" : l.id);
    const t = String(l.title == null ? "" : l.title).replace(/<[^>]+>/g, " ").trim();
    return /^(s|p|c)\d+$/i.test(id) || /^س\s?[0-9٠-٩]/.test(t) || /^سكشن/.test(t);
  }

  let pendingLecScroll = false;
  let summaryRouteArg = null;

  /* فهرس المحاضرات/السكاشن: زرارين، وتحتهم قايمة — كل عنصر بيفتح لوحده */
  function renderSummaryIndex(C, st, list) {
    const isSec = st.sumGroup === "sec";
    const lcEl = $("#lecture"); if (lcEl) lcEl.dataset.course = C.id;
    $("#lecTabs").innerHTML = "";
    const head = `<div class="sum-head">
      <p>${isSec ? "كل سيكشن لوحده — اضغط على السيكشن يفتح في صفحته." : "كل محاضرة لوحدها — اضغط على المحاضرة تفتح في صفحتها."}</p></div>`;
    if (!list.length) {
      $("#lecture").innerHTML = head + `<div class="sum-empty">${isSec
        ? "المادة دي مفيهاش سكاشن لحد دلوقتي — كل محتواها محاضرات. أول ما السكاشن تنزل هتلاقيها هنا."
        : "المادة دي كلها سكاشن — مفيش فيها محاضرات منفصلة."}</div>`;
      return;
    }
    $("#lecture").innerHTML = head + `<div class="sum-grid">${list.map((l, i) => {
      const n = (l.sections || []).length;
      const ttl = String(l.title).replace(/^[\u0600-\u06FF]{1,3}\s?[0-9٠-٩]+\s*[:：]\s*/, "");
      return `<a class="sum-card" href="#c/${C.id}/summary/${l.id}">
        <span class="sum-n">${isSec ? "سيكشن" : "محاضرة"} ${arD(i + 1)}</span>
        <b class="sum-t">${ttl}</b>
        <small class="sum-m">${n ? arD(n) + (n === 1 ? " جزء" : " أجزاء") : "لسه فاضية"}</small>
      </a>`;
    }).join("")}</div>`;
  }

  function renderSummary() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const toggle = $("#sumToggle");
    if (toggle) {
      toggle.hidden = false;
      $$("#sumToggle button").forEach((b) => b.classList.toggle("active", b.dataset.sg === st.sumGroup));
    }
    const list = C.lectures.filter((l) => (st.sumGroup === "sec" ? isSecSummary(l.id) : !isSecSummary(l.id)));
    if (!summaryRouteArg) { renderSummaryIndex(C, st, list); return; }
    if (!list.length) list.push(...C.lectures);
    if (!list.some((l) => l.id === st.lecture)) st.lecture = list[0].id;
    st.save.lecture();

    const idx = list.findIndex((l) => l.id === st.lecture);
    const L = list[idx];
    $("#lecTabs").innerHTML = "";
    const openIdx = pendingSectionOpen != null ? pendingSectionOpen : 0;
    pendingSectionOpen = null;

    const quizBtn = (C.questions || []).length && !L.noQuiz ? `<a class="btn sm primary" href="#c/${C.id}/quiz/${L.quiz || L.id}">✍️ اختبر نفسك في ${L.quizLabel || lecLabel(L.id)}</a>` : "";
    const headHTML = L.pdfOnly
      ? (quizBtn ? `<div class="lec-actions pdf-quiz">${quizBtn}</div>` : "")
      : `<div class="lec-head ${L.badgeType}">
        <div><span class="chip ${L.badgeType}">${L.badge}</span>
        <h2>${L.topic}</h2>
        <p>${L.note}</p></div>
        <div class="lec-actions">
          <button class="btn sm ghost" id="printLec">🖨️ طباعة</button>
          ${quizBtn}
        </div>
      </div>`;
    const secsHTML = L.pdfOnly
      ? `<div class="pdf-cards">${L.sections.map((s) => `<div class="pdf-card"><h3>${s.title}</h3>${s.html}</div>`).join("")}</div>`
      : `<div class="sections">
        ${L.sections.map((s, i) => `
          <details class="sec" ${i === openIdx ? "open" : ""}>
            <summary><span class="sec-n">${i + 1}</span><span class="sec-t">${s.title}</span><span class="chev">⌄</span></summary>
            <div class="sec-body">${s.html}</div>
          </details>`).join("")}
      </div>`;

    $("#lecture").innerHTML = `
      <a class="sum-back" href="#c/${C.id}/summary">→ ${st.sumGroup === "sec" ? "كل السكاشن" : "كل المحاضرات"}</a>
      ${headHTML}
      ${secsHTML}
      <div class="lec-nav">
        ${idx > 0 ? `<a class="btn ghost" href="#c/${C.id}/summary/${list[idx - 1].id}">→ ${list[idx - 1].title}</a>` : "<span></span>"}
        ${idx + 1 < list.length ? `<a class="btn ghost" href="#c/${C.id}/summary/${list[idx + 1].id}">${list[idx + 1].title} ←</a>` : `${(C.comparisons || []).length ? `<a class="btn primary" href="#c/${C.id}/comparisons">🔗 المقارنات والربط ←</a>` : "<span></span>"}`}
      </div>`;

    attachSummarySpeakers($("#lecture"));
    wrapTables($("#lecture"));
    if (pendingLecScroll) {
      pendingLecScroll = false;
      const lecEl = $("#lecture");
      setTimeout(() => lecEl.scrollIntoView({ behavior: "auto", block: "start" }), 30);
    }

    if ($("#printLec")) $("#printLec").addEventListener("click", () => printAllDetailsIn("#lecture"));
  }

  $("#lecTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lec]");
    if (!b || !activeCourse) return;
    const target = `#c/${activeCourse.id}/summary/${b.dataset.lec}`;
    if (location.hash === target) { $("#lecture").scrollIntoView({ behavior: "auto", block: "start" }); return; }
    pendingLecScroll = true;
    location.hash = target;
  });
  $("#lecture").addEventListener("click", (e) => {
    const a = e.target.closest(".lec-nav a[href*='/summary/']");
    if (a) pendingLecScroll = true;
  });

  const sumToggleEl = $("#sumToggle");
  if (sumToggleEl) sumToggleEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sg]");
    if (!b || !activeCourse) return;
    const st = getProgress(activeCourse.id, activeCourse.defaultLecture);
    if (st.sumGroup === b.dataset.sg) return;
    st.sumGroup = b.dataset.sg;
    st.save.sumGroup();
    const target = `#c/${activeCourse.id}/summary`;
    summaryRouteArg = null;
    if (location.hash === target || location.hash === target + "/") { renderSummary(); return; }
    location.hash = target;
  });

  const cmpState = { groupId: null, a: 0, b: 1 };

  function renderLiveComparator() {
    const groups = (activeCourse && activeCourse.compareGroups) || [];
    const box = $("#liveComparator");
    if (!groups.length) { box.hidden = true; box.innerHTML = ""; return; }
    box.hidden = false;
    if (!groups.some((g) => g.id === cmpState.groupId)) {
      cmpState.groupId = groups[0].id;
      cmpState.a = 0;
      cmpState.b = Math.min(1, groups[0].items.length - 1);
    }
    const G = groups.find((g) => g.id === cmpState.groupId);
    const itemA = G.items[cmpState.a] || G.items[0];
    const itemB = G.items[cmpState.b] || G.items[1] || G.items[0];

    box.innerHTML = `
      <div class="lc-head">
        <h3>⚖️ قارن بين أي اتنين بنفسك</h3>
        <div class="filters lc-groups">${groups.map((g) =>
          `<button type="button" class="fchip ${g.id === G.id ? "active" : ""}" data-cg="${g.id}">${g.label}</button>`).join("")}</div>
      </div>
      ${(G.presets || []).length ? `<div class="presets lc-presets">${G.presets.map(([pa, pb]) =>
        `<button type="button" class="pchip" data-cp="${escapeHTML(pa)}|${escapeHTML(pb)}">${escapeHTML(pa)} ⚖️ ${escapeHTML(pb)}</button>`).join("")}</div>` : ""}
      <div class="lc-pickers">
        <label>العنصر الأول
          <select id="cmpSelA">${G.items.map((it, i) => `<option value="${i}" ${i === cmpState.a ? "selected" : ""}>${escapeHTML(it.name)}</option>`).join("")}</select>
        </label>
        <span class="lc-vs">VS</span>
        <label>العنصر الثاني
          <select id="cmpSelB">${G.items.map((it, i) => `<option value="${i}" ${i === cmpState.b ? "selected" : ""}>${escapeHTML(it.name)}</option>`).join("")}</select>
        </label>
      </div>
      <table class="tbl lc-table">
        <tr>
          <th>وجه المقارنة</th>
          <th>${escapeHTML(itemA.name)} ${extractEnglish(itemA.name) ? `<button type="button" class="mini-spk" data-speak="${escapeHTML(itemA.name)}">🔊</button>` : ""}</th>
          <th>${escapeHTML(itemB.name)} ${extractEnglish(itemB.name) ? `<button type="button" class="mini-spk" data-speak="${escapeHTML(itemB.name)}">🔊</button>` : ""}</th>
        </tr>
        ${G.fields.map((f, fi) => `
          <tr>
            <td><b>${escapeHTML(f)}</b></td>
            <td>${escapeHTML(itemA.vals[fi] || "—")}</td>
            <td>${escapeHTML(itemB.vals[fi] || "—")}</td>
          </tr>`).join("")}
      </table>`;
    wrapTables(box);
  }

  $("#liveComparator").addEventListener("click", (e) => {
    const sp = e.target.closest("[data-speak]");
    if (sp) { speak(sp.dataset.speak); return; }
    const gb = e.target.closest("[data-cg]");
    if (gb) { cmpState.groupId = gb.dataset.cg; cmpState.a = 0; cmpState.b = 1; renderLiveComparator(); touchStreak(); return; }
    const pb = e.target.closest("[data-cp]");
    if (pb && activeCourse) {
      const [na, nb] = pb.dataset.cp.split("|");
      const G = (activeCourse.compareGroups || []).find((g) => g.id === cmpState.groupId);
      if (G) {
        const ia = G.items.findIndex((x) => x.name === na);
        const ib = G.items.findIndex((x) => x.name === nb);
        if (ia >= 0) cmpState.a = ia;
        if (ib >= 0) cmpState.b = ib;
        renderLiveComparator();
        touchStreak();
      }
    }
  });
  $("#liveComparator").addEventListener("change", (e) => {
    if (e.target.id === "cmpSelA") { cmpState.a = +e.target.value; renderLiveComparator(); touchStreak(); }
    if (e.target.id === "cmpSelB") { cmpState.b = +e.target.value; renderLiveComparator(); touchStreak(); }
  });

  function renderComparisons() {
    renderLiveComparator();
    const C = activeCourse;
    const list = C.comparisons || [];
    const wrap = $("#comparisonsWrap");
    if (!list.length) {
      wrap.innerHTML = `<div class="empty"><div class="big">🔗</div><h3>المادة دي مفيهاش مقارنات</h3><p>ماتريال المادة دي مفيهوش جداول مقارنة — كل المحتوى المتاح موجود في باقي الأقسام.</p></div>`;
      return;
    }
    wrap.innerHTML = list.map((cmp, i) => `
      <details class="sec" open>
        <summary>
          <span class="sec-n">${i + 1}</span>
          <span class="sec-t">${cmp.title}</span>
          ${cmp.badge ? `<span class="tag">${escapeHTML(cmp.badge)}</span>` : ""}
          <span class="chev">⌄</span>
        </summary>
        <div class="sec-body">
          ${cmp.intro ? `<p class="muted">${cmp.intro}</p>` : ""}
          ${cmp.html}
        </div>
      </details>`).join("");
    wrapTables(wrap);
  }
  $("#printComparisons").addEventListener("click", () => printAllDetailsIn("#comparisonsWrap"));

  function renderCapsule() {
    const C = activeCourse;
    if (!C) return;
    $("#capsuleNote").innerHTML = C.capsuleNote || "أهم الأرقام والشروط والحدود في المادة.";
    $("#golden").innerHTML = (C.golden || []).map((g) => `
      <div class="gcard">
        <h3>${g.title}</h3>
        <div class="grows">
          ${g.rows.map(([n, t]) => `<div class="grow"><span class="gnum">${n}</span><span class="gtxt">${t}</span></div>`).join("")}
        </div>
      </div>`).join("");
  }
  $("#printCapsule").addEventListener("click", () => window.print());

  /* =========================================================
     5) الركن 2: الكروت (Flashcards + Audio + Swipe)
     ========================================================= */
  const cards = { cat: null, item: null, todo: false, deck: [], i: 0, flipped: false };

  // ---- منتقي الكروت: اختيارين كبار (نظري / عملي) وبعدين عناصره ----
  function cardCatsOf(C) {
    const cf = (id) => (C.cardFilters || []).find((f) => f.id === id);
    const lecItem = (id) => { const f = cf(id); return f ? { id, label: f.label, fn: f.filter } : null; };
    const num = (n) => (c) => String(c.l) === String(n);
    const cats = [];
    if (C.id === "soil-survey") {
      const items = ["part1", "part2"].map((id) => { const f = cf(id); return f ? { id, label: id === "part1" ? "الجزء ١ (م١–م٥)" : "الجزء ٢ (م٦–م١٠)", fn: f.filter } : null; }).filter(Boolean);
      for (let n = 1; n <= 10; n++) items.push({ id: String(n), label: "م" + arD(n), fn: num(n) });
      cats.push({ id: "theory", label: "📖 المحاضرات", word: "المحاضرة", items });
      const pitems = [];
      for (let n = 1; n <= 9; n++) pitems.push({ id: "s" + n, label: "س" + arD(n), fn: (c) => c.l === "prac" && c.s === n });
      cats.push({ id: "prac", label: "🧪 السكاشن / العملي", word: "السكشن", items: pitems.filter((it) => (C.cards || []).some((c) => it.fn(c))) });
    } else if (C.id === "statistics") {
      const items = [];
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 11].forEach((n) => items.push({ id: "l" + n, label: "م" + arD(n), fn: (c) => c.l === n }));
      cats.push({ id: "theory", label: "المحاضرات", word: "المحاضرة", items });
      const pitems = [];
      pitems.push({ id: "sheet", label: "📝 شيت السكاشن", fn: (c) => c.l === "sheet" });
      for (let n = 1; n <= 9; n++) pitems.push({ id: "s" + n, label: "س" + arD(n), fn: (c) => c.l === "prac" && c.s === n });
      cats.push({ id: "prac", label: "السكاشن / العملي", word: "السكشن", items: pitems.filter((it) => (C.cards || []).some((c) => it.fn(c))) });
    } else if (C.id === "irrigation") {
      cats.push({ id: "app", label: "🔧 الأجهزة بالصور", items: [], fn: (c) => c.l === "app" });
      const items = [];
      [[1, 5], [6, 10], [11, 15]].forEach(([a1, b1]) => items.push({ id: "r" + a1, label: `م${arD(a1)}–م${arD(b1)}`, fn: (c) => { const m = String(c.l).match(/^موديل (\S+) •/); if (!m) return false; const k = m[1].split("").reduce((t, ch) => t * 10 + "٠١٢٣٤٥٦٧٨٩".indexOf(ch), 0); return k >= a1 && k <= b1; } }));
      for (let n = 1; n <= 15; n++) items.push({ id: "m" + n, label: "م" + arD(n), fn: (c) => String(c.l).startsWith("موديل " + arD(n) + " •") });
      items.unshift({ id: "sum", label: "🧮 مسائل العملي (٣٠)", fn: (c) => /• مسألة /.test(String(c.l)) });
      cats.push({ id: "oralq", label: "🗣 أسئلة الشفوي", word: "الموديل", items });
    } else if (C.id === "maintenance") {
      const items = [{ id: "l1", label: "م١", fn: (c) => c.l === "l1" }];
      for (let n = 1; n <= 7; n++) items.push({ id: "s" + n, label: "س" + arD(n), fn: (c) => c.l === "s" + n });
      cats.push({ id: "lec", label: "📖 المحاضرات والسكاشن", word: "المحاضرة", flat: true, items: items.filter((it) => (C.cards || []).some((c) => it.fn(c))) });
    } else if (C.id === "chem-min") {
      const items = ["م١", "م٢", "م٣"].map((id) => ({ id, label: id, fn: (c) => String(c.l) === id || (c.l === "أسئلة نهاية الملفات" && String(c.f).indexOf("[" + id) === 0) }));
      items.push({ id: "eof", label: "أسئلة نهاية الملفات", fn: (c) => c.l === "أسئلة نهاية الملفات" });
      cats.push({ id: "lec", label: "📖 المحاضرات", word: "المحاضرة", flat: true, items });
    } else if (C.id === "albaan") {
      const items = [{ id: "n", label: "🧪 النماذج", fn: (c) => c.l === "عملي" }];
      for (let n = 1; n <= 10; n++) items.push({ id: "s" + n, label: "س" + arD(n), fn: (c) => c.l === "s" + n });
      items.push({ id: "x", label: "ملخص الأسئلة", fn: (c) => c.l === "x" });
      cats.push({ id: "lec", label: "📖 النماذج والسكاشن", word: "المحاضرة", flat: true, items: items.filter((it) => (C.cards || []).some((c) => it.fn(c))) });
    } else {
      const items = (C.cardFilters || []).map((f, i) => ({ id: f.id, label: f.label, fn: f.filter || ((c) => String(c.l) === f.id) }));
      cats.push({ id: "lec", label: "📖 المحاضرات", word: "المحاضرة", items, flat: true });
    }
    return cats;
  }

  function activeCardBase(c) {
    const t = cards.todo; cards.todo = false;
    const m = cardMatch(); cards.todo = t;
    return m ? m(c, -1) : false;
  }

  function cardMatch() {
    const C = activeCourse, st = getProgress(C.id, C.defaultLecture);
    const cats = cardCatsOf(C);
    const cat = cats.find((x) => x.id === cards.cat) || (cats.length === 1 && cats[0].flat ? cats[0] : null);
    if (!cat) return null;
    let fn = null;
    if (cat.fn) fn = cat.fn;
    else { const it = cat.items.find((x) => x.id === cards.item) || (cat.items.length === 1 ? cat.items[0] : null); if (it) fn = it.fn; }
    if (!fn) return null;
    if (cards.todo) return (c, i) => fn(c) && !st.known.has(i);
    return (c) => fn(c);
  }

  function buildDeck(doShuffle = false) {
    const C = activeCourse;
    const m = cardMatch();
    let d = m ? C.cards.map((c, idx) => ({ ...c, idx })).filter((c) => m(c, c.idx)) : [];
    cards.deck = doShuffle ? shuffle(d) : d;
    cards.i = 0;
  }

  function renderCardFilters() {
    const C = activeCourse;
    const cats = cardCatsOf(C);
    const flat = cats.length === 1 && cats[0].flat;
    const cat = flat ? cats[0] : cats.find((x) => x.id === cards.cat);
    const cnt = (fn) => C.cards.filter((c) => fn(c)).length;
    let html = "";
    if (!flat) {
      html += `<div class="card-cats">${cats.map((x) => {
        const n = x.fn ? cnt(x.fn) : x.items.reduce((t, it) => t + cnt(it.fn), 0) && C.cards.filter((c) => x.items.some((it) => it.fn(c))).length;
        return `<button class="cat-big ${cards.cat === x.id ? "active" : ""}" data-cat="${x.id}"><b>${x.label}</b><small>${arD(n)} كارت</small></button>`;
      }).join("")}</div>`;
    }
    if (cat && cat.items.length) {
      const curIt = cat.items.find((x) => x.id === cards.item) || (cat.items.length === 1 ? cat.items[0] : null);
      html += `<div class="card-items"><h4 class="label">اختار ${cat.word || "المحاضرة"}</h4><div class="dd">
        <button type="button" class="dd-btn" data-lbl="${cat.word === "السكشن" ? "اعرض السكاشن" : "اعرض المحاضرات"}" aria-expanded="false"><span class="dd-cur"><span class="dd-tt">${curIt ? curIt.label : "اختار…"}</span>${curIt ? `<small>${cnt(curIt.fn)}</small>` : ""}</span></button>
        <div class="dd-panel" hidden>${cat.items.map((it) =>
          `<button type="button" class="dd-opt ${cards.item === it.id ? "active" : ""}" data-item="${it.id}"><span class="dd-tt">${it.label}</span><small>${cnt(it.fn)}</small></button>`).join("")}</div>
      </div></div>`;
    }
    if (cat && (cat.fn || cards.item)) {
      html += `<div class="filters"><button class="fchip ${cards.todo ? "active" : ""}" data-todo="1">📌 اللي لسه مش حافظها</button></div>`;
    }
    $("#cardFilters").innerHTML = html;
  }

  function renderCards(rebuild = true) {
    renderCardFilters();
    if (rebuild) buildDeck();
    showCard();
  }

  function showCard() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const flash = $("#flash"), empty = $("#deckEmpty");
    const mm = cardMatch();
    const scope = mm ? C.cards.map((c, i) => (activeCardBase(c) ? i : -1)).filter((i) => i >= 0) : [];
    const knownInScope = scope.filter((i) => st.known.has(i)).length;
    $("#deckKnown").textContent = `✓ ${knownInScope} / ${scope.length} حافظهم`;
    $("#deckBar").style.width = (scope.length ? (knownInScope / scope.length) * 100 : 0) + "%";

    if (!cards.deck.length) {
      flash.hidden = true; empty.hidden = false;
      { const eh = empty.querySelector("h3"), ep = empty.querySelector("p"), eb = empty.querySelector(".big");
        if (!mm) { eb.textContent = "👆"; eh.textContent = "اختار اللي عايز تذاكره من فوق"; ep.textContent = "اختار القسم وبعدها العنصر وهتبدأ الكروت."; }
        else if (cards.todo) { eb.textContent = "🎉"; eh.textContent = "أتممت كل الكروت في القسم ده!"; ep.textContent = "اختار عنصر تاني أو شيل فلتر المحفوظ."; }
        else { eb.textContent = "🗂"; eh.textContent = "مفيش كروت هنا"; ep.textContent = "اختار عنصر تاني."; } }
      $("#deckCount").textContent = "0 / 0";
      $$(".card-actions .btn").forEach((b) => (b.disabled = true));
      return;
    }
    $$(".card-actions .btn").forEach((b) => (b.disabled = false));
    flash.hidden = false; empty.hidden = true;
    if (cards.i >= cards.deck.length) cards.i = 0;
    const c = cards.deck[cards.i];
    cards.flipped = false;
    flash.classList.remove("flipped");
    flash.classList.toggle("is-known", st.known.has(c.idx));
    const tag = `${srcLabel(C, c) || lecLabel(c.l)}${st.known.has(c.idx) ? " • ✓ حافظها" : ""}`;
    $("#cardTag").textContent = tag;
    $("#cardTag2").textContent = tag;
    $("#cardFront").textContent = c.f;
    $("#cardBack").innerHTML = ansWithNote(c.b);
    const fimg = $("#cardFrontImg"), bimg = $("#cardBackImg");
    if (fimg) { if (c.img) { fimg.src = c.img; fimg.hidden = false; } else { fimg.hidden = true; fimg.removeAttribute("src"); } }
    if (bimg) { if (c.img) { bimg.src = c.img; bimg.hidden = false; } else { bimg.hidden = true; bimg.removeAttribute("src"); } }
    $("#deckCount").textContent = `${cards.i + 1} / ${cards.deck.length}`;
    const enTerm = extractEnglish(c.f);
    $("#cardSpeak").hidden = !enTerm;
    $("#cardSpeak").dataset.term = enTerm;
  }

  function flip() { cards.flipped = !cards.flipped; $("#flash").classList.toggle("flipped", cards.flipped); touchStreak(); }
  function nextCard(step = 1) {
    if (!cards.deck.length) return;
    cards.i = (cards.i + step + cards.deck.length) % cards.deck.length;
    animateCard(step > 0 ? "out-next" : "out-prev");
  }
  function animateCard(cls) {
    const f = $("#flash");
    f.classList.add(cls);
    setTimeout(() => { f.classList.remove(cls); showCard(); }, 160);
  }
  function markCard(level) {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const c = cards.deck[cards.i];
    if (!c) return;
    const known = level === "know";
    touchStreak();
    if (known) st.known.add(c.idx); else st.known.delete(c.idx);
    st.save.known();
    if (cards.todo && known) {
      cards.deck.splice(cards.i, 1);
      if (cards.i >= cards.deck.length) cards.i = 0;
      renderCardFilters();
      animateCard("out-next");
      if (!cards.deck.length) { confetti(); toast("🎉 حفظت كل الكروت!"); }
      return;
    }
    if (known && st.known.size === C.cards.length) { confetti(); toast("🎉 حفظت كل الكروت!"); }
    else if (known) toast("🟢 متقنها! اتسجلت في المحفوظ");
    else if (level === "hard") toast("🔴 صعبة — هترجعلك بعد كارتين عشان تثبت");
    else toast("🟡 قربت — هترجعلك بعد 5 كروت");
    renderCardFilters();
    if (!known) {
      const gap = level === "hard" ? 2 : 5;
      const [card] = cards.deck.splice(cards.i, 1);
      cards.deck.splice(Math.min(cards.i + gap, cards.deck.length), 0, card);
      animateCard("out-next");
    } else nextCard(1);
  }

  $("#cardFilters").addEventListener("click", (e) => {
    const bc = e.target.closest("[data-cat]"), bi = e.target.closest("[data-item]"), bt = e.target.closest("[data-todo]");
    if (bc) { cards.cat = bc.dataset.cat; cards.item = null; cards.todo = false; }
    else if (bi) cards.item = bi.dataset.item;
    else if (bt) cards.todo = !cards.todo;
    else return;
    renderCards();
  });
  $("#cardSpeak").addEventListener("click", (e) => {
    e.stopPropagation();
    speak(e.currentTarget.dataset.term);
  });

  let touchX = null;
  $("#flash").addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  $("#flash").addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 55) { e.preventDefault(); nextCard(dx < 0 ? 1 : -1); }
  });
  $("#flash").addEventListener("click", flip);
  $("#nextCard").addEventListener("click", () => nextCard(1));
  $("#prevCard").addEventListener("click", () => nextCard(-1));
  $("#knowCard").addEventListener("click", () => markCard("know"));
  $("#againCard").addEventListener("click", () => markCard("medium"));
  $("#hardCard").addEventListener("click", () => markCard("hard"));
  $("#shuffleCards").addEventListener("click", () => { buildDeck(true); showCard(); toast("🔀 اتلخبطوا"); });
  $("#resetCards").addEventListener("click", () => {
    if (!activeCourse || !confirm("هتصفّر كل الكروت اللي علّمت إنك حافظها في المادة دي. متأكد؟")) return;
    const st = getProgress(activeCourse.id, activeCourse.defaultLecture);
    st.known.clear();
    st.save.known();
    renderCards();
  });

  document.addEventListener("keydown", (e) => {
    if (!$("#view-course").classList.contains("active") || !$("#cv-cards").classList.contains("active")) return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); flip(); }
    else if (e.key === "ArrowLeft") nextCard(1);
    else if (e.key === "ArrowRight") nextCard(-1);
  });

  /* =========================================================
     6) الركن 3: الاختبارات + النظام الذكي لامتحانات السنين السابقة
     ========================================================= */
  const quiz = { cat: null, group: "all", secs: new Set(), wrongOnly: false, scope: "all", count: 15, list: [], i: 0, score: 0, wrongNow: [], answered: false, timerId: null, secsLeft: 0 };
  const COUNTS = [10, 15, 25, 0];
  let pendingPool = null, pendingOpts = null;

  function quizCatsOf(C) {
    if (Array.isArray(C.quizCats) && C.quizCats.length) return C.quizCats;
    return [{ id: "all", label: "📚 كل الأسئلة", sub: "شامل", base: () => true }];
  }

  function resetQuizSelection() {
    quiz.cat = null; quiz.group = "all"; quiz.secs = new Set(); quiz.wrongOnly = false;
  }

  function activeCat(C) {
    const cats = quizCatsOf(C);
    let cat = cats.find((c) => c.id === quiz.cat && C.questions.some(c.base || (() => true)));
    if (!cat) { cat = cats.find((c) => C.questions.some(c.base || (() => true))) || cats[0]; quiz.cat = cat.id; }
    return cat;
  }

  function currentPool(C) {
    const cat = activeCat(C);
    let pool = C.questions.map((q, idx) => ({ ...q, idx })).filter(cat.base || (() => true));
    if (cat.groups && quiz.group !== "all") {
      const g = cat.groups.find((x) => x.id === quiz.group);
      if (g) pool = pool.filter(g.filter);
    }
    if (cat.sections && quiz.secs.size) {
      const fs = cat.sections.filter((s) => quiz.secs.has(s.id)).map((s) => s.filter);
      pool = pool.filter((q) => fs.some((f) => f(q)));
    }
    if (quiz.wrongOnly) {
      const st = getProgress(C.id, C.defaultLecture);
      pool = pool.filter((q) => st.wrong.has(q.idx));
    }
    return pool;
  }

  function scopeId() {
    if (quiz.wrongOnly) return "wrong";
    let id = quiz.cat || "all";
    if (quiz.group !== "all") id += "/" + quiz.group;
    if (quiz.secs.size) id += ":" + [...quiz.secs].sort().join(",");
    return id;
  }

  function renderSetup() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const cats = quizCatsOf(C);
    const needPick = cats.length > 1 && !quiz.cat && !quiz.wrongOnly;
    const cat = needPick ? { ...cats[0], groups: [], sections: [] } : activeCat(C);
    $("#quizRest").hidden = needPick;
    $("#pickHint").hidden = !needPick;

    // صف الأقسام — يظهر فقط لو فيه أكتر من قسم
    $("#catRow").hidden = cats.length < 2;
    $("#catChoice").innerHTML = cats.map((c) => {
      const basePool = C.questions.filter(c.base || (() => true));
      const secs0 = (c.sections || []).filter((x) => !x.group || !c.groups || !c.groups.length || c.groups.some((g) => g.id === x.group));
      const n = secs0.length ? basePool.filter((q) => secs0.some((s) => (s.filter || (() => true))(q))).length : basePool.length;
      const best = st.best[c.id] != null ? `<em>🏆 ${st.best[c.id]}%</em>` : "";
      return `<button class="opt-card ${quiz.cat === c.id ? "active" : ""}" data-cat="${c.id}" ${n ? "" : "disabled"}>
        <b>${c.label}</b><small>${c.sub} • ${n} سؤال</small>${best}</button>`;
    }).join("");

    // صف الأجزاء (لو القسم متقسم لجزأين)
    const groups = cat.groups || [];
    $("#groupRow").hidden = !groups.length;
    if (groups.length) {
      if (quiz.group !== "all" && !groups.some((g) => g.id === quiz.group)) quiz.group = "all";
      $("#groupChoice").innerHTML = [
        ...groups.map((g) => `<button class="fchip ${quiz.group === g.id ? "active" : ""}" data-group="${g.id}">${g.label}</button>`)].join("");
    }

    // صف المحاضرات / الموديلات — اختيار متعدد
    const secs = (cat.sections || []).filter((s) => !s.group || quiz.group === "all" || s.group === quiz.group);
    const basePool4Count = C.questions.filter(cat.base || (() => true));
    const secsShown = secs.filter((s) => !s.filter || basePool4Count.some(s.filter));
    $("#secRow").hidden = !secsShown.length;
    if (secsShown.length) {
      $("#secWord").textContent = cat.secWord || "المحاضرة";
      const gw = $("#grpWord"); if (gw) gw.textContent = cat.groupWord || "الجزء";
      quiz.secs.forEach((id) => { if (!secs.some((s) => s.id === id)) quiz.secs.delete(id); });
      const wasOpen = !!($("#sectionChoice .dd-panel") && !$("#sectionChoice .dd-panel").hidden);
      const selN = quiz.secs.size;
      const poolN = selN ? basePool4Count.filter((q) => secsShown.some((s) => quiz.secs.has(s.id) && (s.filter || (() => true))(q))).length : basePool4Count.length;
      $("#sectionChoice").innerHTML = `<div class="dd dd-multi">
        <button type="button" class="dd-btn" data-lbl="اختار المحاضرات" aria-expanded="${wasOpen}"><span class="dd-cur"><span class="dd-tt">${selN ? selN + " مختارة" : "الكل"}</span><small>${poolN} سؤال</small></span></button>
        <div class="dd-panel"${wasOpen ? "" : " hidden"}>
          <button type="button" class="dd-opt dd-all ${selN ? "" : "active"}" data-sec="all"><span class="tick">${selN ? "" : "✓"}</span><span class="dd-tt">تحديد الكل</span><small>${basePool4Count.length}</small></button>
          ${secsShown.map((s) => { const on = quiz.secs.has(s.id); const n = basePool4Count.filter(s.filter || (() => true)).length; return `<button type="button" class="dd-opt ${on ? "active" : ""}" data-sec="${s.id}"><span class="tick">${on ? "✓" : ""}</span><span class="dd-tt">${s.label}</span><small>${n}</small></button>`; }).join("")}
        </div></div>`;
    }

    // ملخص النطاق + زرار الأخطاء
    const pool = currentPool(C);
    const wrongN = C.questions.map((q, idx) => ({ ...q, idx })).filter(cat.base || (() => true)).filter((q) => st.wrong.has(q.idx)).length;
    const wc = $("#wrongChip");
    wc.hidden = wrongN === 0;
    wc.classList.toggle("active", quiz.wrongOnly);
    wc.textContent = `📌 أخطائي بس (${wrongN})`;
    $("#scopeSummary").innerHTML = `النطاق المختار: <b>${pool.length} سؤال</b>`;

    $("#countChoice").innerHTML = COUNTS.map((c) =>
      `<button class="fchip ${quiz.count === c ? "active" : ""}" data-count="${c}">${c || "الكل"}</button>`).join("");
    $("#startQuiz").disabled = pool.length === 0;
  }

  function presetQuiz(arg) {
    showQuizPane("setup");
    const C = activeCourse;
    resetQuizSelection();
    if (!C) { renderSetup(); return; }
    if (arg === "past") { location.hash = `#c/${C.id}/exams`; return; }
    if (arg === "wrong") { quiz.wrongOnly = true; renderSetup(); return; }
    if (arg !== "all") {
      const cats = quizCatsOf(C);
      const cat = cats.find((c) => c.id === arg);
      if (cat) quiz.cat = cat.id;
      else {
        for (const c of cats) {
          const s = (c.sections || []).find((x) => x.id === arg || x.id === "l" + arg);
          if (s) { quiz.cat = c.id; quiz.group = s.group || "all"; quiz.secs = new Set([s.id]); break; }
        }
      }
    }
    renderSetup();
  }

  function showQuizPane(p) {
    $("#quizSetup").hidden = p !== "setup";
    $("#quizRun").hidden = p !== "run";
    $("#quizResult").hidden = p !== "result";
  }

  function stopQuizTimer() {
    if (quiz.timerId) { clearInterval(quiz.timerId); quiz.timerId = null; }
  }

  function renderTimer() {
    const t = $("#qTimer");
    const m = String(Math.floor(quiz.secsLeft / 60)).padStart(2, "0");
    const s = String(quiz.secsLeft % 60).padStart(2, "0");
    t.textContent = `⏱ ${m}:${s}`;
    t.classList.toggle("low", quiz.secsLeft <= 60);
  }

  $("#catChoice").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    quiz.cat = b.dataset.cat; quiz.group = "all"; quiz.secs = new Set();
    renderSetup();
  });
  $("#groupChoice").addEventListener("click", (e) => {
    const b = e.target.closest("[data-group]"); if (!b) return;
    quiz.group = quiz.group === b.dataset.group ? "all" : b.dataset.group; quiz.secs = new Set();
    renderSetup();
  });
  $("#sectionChoice").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sec]"); if (!b) return;
    const id = b.dataset.sec;
    if (id === "all") quiz.secs.clear();
    else if (quiz.secs.has(id)) quiz.secs.delete(id);
    else quiz.secs.add(id);
    renderSetup();
  });
  $("#wrongChip").addEventListener("click", () => { quiz.wrongOnly = !quiz.wrongOnly; renderSetup(); });
  $("#countChoice").addEventListener("click", (e) => {
    const b = e.target.closest("[data-count]"); if (!b) return;
    quiz.count = +b.dataset.count;
    renderSetup();
  });

  function freqInfo(years) {
    const n = (years || []).length || 1;
    if (n >= 3) return { tier: "high", n, label: `🔥 مهم جداً • تكرر ${n} مرات` };
    if (n === 2) return { tier: "mid", n, label: "⭐ متكرر • مرتين" };
    return { tier: "once", n, label: "📄 ورد مرة" };
  }

  function startQuiz(customPool, opts) {
    const C = activeCourse;
    let pool = customPool || currentPool(C);
    pool = C.keepOrder ? pool.slice() : shuffle(pool);
    if (!pool.length) { toast("مفيش أسئلة في النطاق ده 👌"); return; }
    if (!customPool && quiz.count) pool = pool.slice(0, quiz.count);
    quiz.scope = customPool ? ((opts && opts.scopeId) || "past") : scopeId();
    quiz.list = pool.map((q) => {
      const isTF = q.o === C.tf || (q.o.length === 2 && q.o[0].includes("صح"));
      const order = isTF ? [0, 1] : shuffle(q.o.map((_, i) => i));
      return { ...q, isTF, order };
    });
    quiz.i = 0; quiz.score = 0; quiz.wrongNow = [];
    stopQuizTimer();
    const timed = opts && typeof opts.timed === "boolean" ? opts.timed : $("#timerToggle").checked;
    $("#qTimer").hidden = !timed;
    if (timed) {
      quiz.secsLeft = quiz.list.length * 45;
      renderTimer();
      quiz.timerId = setInterval(() => {
        quiz.secsLeft--;
        renderTimer();
        if (quiz.secsLeft <= 0) {
          stopQuizTimer();
          toast("⏱️ انتهى وقت اللجنة!");
          finishQuiz();
        }
      }, 1000);
    }
    showQuizPane("run");
    showQuestion();
  }

  function showQuestion() {
    const q = quiz.list[quiz.i];
    quiz.answered = false;
    $("#qCounter").textContent = `سؤال ${quiz.i + 1} من ${quiz.list.length}`;
    $("#qScore").textContent = `✓ ${quiz.score}`;
    $("#qBar").style.width = (quiz.i / quiz.list.length) * 100 + "%";
    const lbl = typeof q.l === "number" ? (activeCourse && activeCourse.id === "fertility" ? "س" + arD(q.l) : lecLabel(q.l)) : q.l === "prac" && q.m ? "🧪 عملي • موديل " + arD(q.m) : q.l === "oral" && q.m ? "🎙️ شفوي • موديل " + arD(q.m) : q.l === "sheet" ? "📝 شيت السكاشن" : q.l;
    $("#qTag").textContent = `${lbl}${q.isTF ? " • صح ولا غلط" : ""}`;

    const fq = $("#qFreq");
    if (q.years && q.years.length) {
      const info = freqInfo(q.years);
      fq.hidden = false;
      fq.className = "freq-badge " + info.tier;
      fq.textContent = info.label;
    } else {
      fq.hidden = true;
    }

    $("#qText").textContent = q.q;
    const letters = ["أ", "ب", "ج", "د"];
    $("#qOptions").className = "options" + (q.isTF ? " tf" : "");
    $("#qOptions").innerHTML = q.order.map((oi, k) =>
      `<button class="opt" data-oi="${oi}"><span class="ol">${q.isTF ? "" : letters[k]}</span><span>${escapeHTML(q.o[oi])}</span></button>`).join("");
    $("#qExplain").hidden = true;
    $("#nextQ").hidden = true;
  }

  function answer(oi) {
    if (quiz.answered) return;
    quiz.answered = true;
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const q = quiz.list[quiz.i];
    const ok = oi === q.a;
    $$("#qOptions .opt").forEach((b) => {
      const v = +b.dataset.oi;
      b.disabled = true;
      if (v === q.a) b.classList.add("correct");
      else if (v === oi) b.classList.add("wrong");
    });
    if (ok) {
      quiz.score++;
      if (!q.isPast && quiz.scope === "wrong") st.wrong.delete(q.idx);
    } else {
      quiz.wrongNow.push({ q, chosen: oi });
      if (!q.isPast) st.wrong.add(q.idx);
      $(".q-card").classList.add("shake");
      setTimeout(() => $(".q-card").classList.remove("shake"), 400);
    }
    if (!q.isPast && typeof q.l === "number") {
      const ls = st.lecStats[q.l] || { right: 0, total: 0 };
      ls.total++;
      if (ok) ls.right++;
      st.lecStats[q.l] = ls;
      st.save.lecStats();
    }
    touchStreak();
    st.save.wrong();
    $("#qScore").textContent = `✓ ${quiz.score}`;
    const ex = $("#qExplain");
    ex.hidden = false;
    ex.className = "explain " + (ok ? "good" : "bad");
    const qSrc = srcLine(C, q, true);
    ex.innerHTML = `<b>${ok ? "✓ إجابة صح! " : "✗ مش دي. "}</b>${ansWithNote(q.e)}${qSrc ? `<div class="src-line">${escapeHTML(qSrc)}</div>` : ""}`;
    const nb = $("#nextQ");
    nb.hidden = false;
    nb.textContent = quiz.i + 1 < quiz.list.length ? "السؤال اللي بعده ←" : "شوف النتيجة 🏁";
    nb.focus({ preventScroll: true });
  }

  $("#qOptions").addEventListener("click", (e) => {
    const b = e.target.closest(".opt"); if (!b) return;
    answer(+b.dataset.oi);
  });
  $("#nextQ").addEventListener("click", () => {
    if (quiz.i + 1 < quiz.list.length) { quiz.i++; showQuestion(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    else finishQuiz();
  });

  document.addEventListener("keydown", (e) => {
    if (!$("#view-course").classList.contains("active") || !$("#cv-quiz").classList.contains("active") || $("#quizRun").hidden) return;
    const n = parseInt(e.key, 10);
    if (!quiz.answered && n >= 1 && n <= 4) {
      const btn = $$("#qOptions .opt")[n - 1];
      if (btn) answer(+btn.dataset.oi);
    } else if (quiz.answered && e.key === "Enter" && document.activeElement !== $("#nextQ")) {
      $("#nextQ").click();
    }
  });

  function finishQuiz() {
    stopQuizTimer();
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const total = quiz.list.length;
    const pct = total ? Math.round((quiz.score / total) * 100) : 0;
    if (quiz.scope !== "wrong") {
      const prev = st.best[quiz.scope];
      if (prev == null || pct > prev) { st.best[quiz.scope] = pct; st.save.best(); }
    }
    showQuizPane("result");
    const ring = $("#ring");
    ring.style.setProperty("--p", 0);
    ring.className = "ring " + (pct >= 85 ? "great" : pct >= 60 ? "good" : "low");
    requestAnimationFrame(() => setTimeout(() => ring.style.setProperty("--p", pct), 50));
    $("#ringVal").textContent = `${quiz.score}/${total}`;
    let title, msg;
    if (pct === 100) { title = "🔥 العلامة الكاملة!"; msg = "إنت قفّلت المادة فعلاً. بالتوفيق في الامتحان!"; }
    else if (pct >= 85) { title = "🌟 ممتاز يا هندسة!"; msg = "مستواك عالي جداً، راجع الغلطات القليلة دي وخلاص."; }
    else if (pct >= 60) { title = "👍 كويس، بس لسه شوية"; msg = "راجع الأسئلة اللي غلطت فيها وارجع للملخص في الأجزاء دي."; }
    else { title = "💪 ولا يهمك، لسه فيه وقت"; msg = "ارجع للملخص وبعدين الكروت، وجرّب تاني. هتفرق جداً."; }
    $("#resultTitle").textContent = `${title} (${pct}%)`;
    $("#resultMsg").textContent = msg;
    if (pct >= 85) confetti();
    $("#reviewWrong").hidden = st.wrong.size === 0;
    $("#shareResult").dataset.share =
      `🌱 منصة ${SW.DEPT.name}\n📘 مادة: ${activeMeta.title}\n🏆 جبت ${quiz.score}/${total} (${pct}%) في الاختبار! 💪\nجرّب تختبر نفسك هنا:\n${location.origin}${location.pathname}#c/${C.id}/quiz`;

    $("#wrongList").innerHTML = quiz.wrongNow.length ? `
      <h3 class="wl-title">📌 الأسئلة اللي غلطت فيها (${quiz.wrongNow.length})</h3>
      ${quiz.wrongNow.map(({ q, chosen }) => `
        <div class="wl">
          <span class="tag">${typeof q.l === "number" ? (C.id === "fertility" ? "س" + arD(q.l) : lecLabel(q.l)) : q.l === "prac" && q.m ? "🧪 عملي • موديل " + arD(q.m) : q.l === "oral" && q.m ? "🎙️ شفوي • موديل " + arD(q.m) : q.l === "sheet" ? "📝 شيت السكاشن" : escapeHTML(q.l)}</span>
          <p class="wl-q">${escapeHTML(q.q)}</p>
          <p class="wl-a bad">✗ إجابتك: ${escapeHTML(q.o[chosen])}</p>
          <p class="wl-a good">✓ الصح: ${escapeHTML(q.o[q.a])}</p>
          <p class="wl-e">💡 ${ansWithNote(q.e)}</p>
        </div>`).join("")}` : "";
  }

  $("#startQuiz").addEventListener("click", () => startQuiz());
  $("#quitQuiz").addEventListener("click", () => {
    if (quiz.i > 0 && !confirm("هتخرج من الاختبار؟")) return;
    stopQuizTimer();
    showQuizPane("setup");
    renderSetup();
  });
  $("#retryQuiz").addEventListener("click", () => { showQuizPane("setup"); renderSetup(); });
  $("#reviewWrong").addEventListener("click", () => { quiz.wrongOnly = true; quiz.count = 0; if (!quiz.cat && activeCourse) activeCat(activeCourse); startQuiz(); });
  $("#shareResult").addEventListener("click", async (e) => {
    const text = e.currentTarget.dataset.share;
    if (!text) return;
    if (navigator.share) {
      try { await navigator.share({ title: SW.DEPT.name, text }); return; } catch { /* cancelled */ }
    }
    try {
      await navigator.clipboard.writeText(text);
      toast("📋 اتنسخت نتيجتك! ابعتها على جروب الدفعة");
    } catch {
      toast("انسخ اللينك من المتصفح وشاركه 👍");
    }
  });

  /* ---------- محرك امتحانات السنين السابقة + التكرار الذكي ---------- */
  const examState = { tier: "all", year: "all", showAll: false, part: "all", lec: "all", qtype: "all" };

  function exIsMcq(ex) { return Array.isArray(ex.o) && ex.o.length >= 2 && typeof ex.a === "number"; }
  function exType(C, ex) {
    if (!exIsMcq(ex) || ex.type === "essay") return "essay";
    if (ex.type === "tf" || (C.tf && ex.o === C.tf) || (ex.o.length === 2 && String(ex.o[0]).includes("صح"))) return "tf";
    return "mcq";
  }

  // بنك اختبار السنين السابقة — أسئلة اختيارية/صح-غلط فقط (المقالي للتصفح في الأرشيف)
  function examPool(C, ignoreFilters) {
    const cats = quizCatsOf(C);
    const cat = cats.find((c) => c.id === examState.part);
    return (C.pastExams || [])
      .filter(exIsMcq)
      .filter((ex) => {
        if (ignoreFilters) return true;
        if (examState.qtype !== "all" && exType(C, ex) !== examState.qtype) return false;
        if (cat && !(cat.base || (() => true))({ l: ex.lecture, m: ex.m, s: ex.s })) return false;
        if (cat && examState.lec !== "all") {
          const s = (cat.sections || []).find((x) => x.id === examState.lec);
          if (s && !s.filter({ l: ex.lecture, m: ex.m, s: ex.s })) return false;
        }
        return true;
      })
      .map((ex, idx) => ({
        l: ex.lecture != null ? ex.lecture : "سابق",
        q: ex.q,
        o: ex.o,
        a: ex.a,
        e: stripHTML(ex.modelAnswer) || ("سؤال ورد في: " + (ex.years || []).join("، ")),
        years: ex.years || [],
        s: ex.s,
        m: ex.m,
        isPast: true,
        idx: "past-" + idx
      }));
  }

  function renderExamEntry(C, raw) {
    const mcqTotal = raw.filter(exIsMcq).length;
    const essayCount = raw.length - mcqTotal;
    const cats = quizCatsOf(C);

    // منتقي القسم — يظهر فقط لو فيه أكتر من قسم عنده أسئلة سنين
    const catCounts = cats.map((c) => ({ c, n: raw.filter(exIsMcq).filter((ex) => (c.base || (() => true))({ l: ex.lecture, m: ex.m })).length }));
    $("#examPartRow").hidden = cats.length < 2;
    if (examState.part !== "all" && !cats.some((c) => c.id === examState.part)) examState.part = "all";
    $("#examPartFilters").innerHTML = [`<button class="fchip ${examState.part === "all" ? "active" : ""}" data-epart="all">كل الأقسام</button>`,
      ...catCounts.map(({ c, n }) => `<button class="fchip ${examState.part === c.id ? "active" : ""}" data-epart="${c.id}">${c.label} <small>${n}</small></button>`)].join("");

    // منتقي المحاضرة / السكشن / الموديل — بيتبع القسم المختار
    const cat = cats.find((c) => c.id === examState.part);
    const secs = cat ? (cat.sections || []) : [];
    $("#examLecRow").hidden = !secs.length;
    if (secs.length) {
      if (examState.lec !== "all" && !secs.some((s) => s.id === examState.lec)) examState.lec = "all";
      const sw = cat.secWord || "المحاضرة";
      const allWord = sw === "الموديل" ? "كل الموديلات" : sw === "السكشن" ? "كل السكاشن" : "كل المحاضرات";
      const h = $("#examLecRow h4"); if (h) h.textContent = sw;
      const curSL = examState.lec === "all" ? null : secs.find((s) => s.id === examState.lec);
      $("#examLecFilters").innerHTML = `<div class="dd">
        <button type="button" class="dd-btn" data-lbl="اختار المحاضرات" aria-expanded="false"><span class="dd-cur"><span class="dd-tt">${curSL ? curSL.label : allWord}</span></span></button>
        <div class="dd-panel" hidden>
          <button type="button" class="dd-opt ${examState.lec === "all" ? "active" : ""}" data-elec="all"><span class="dd-tt">${allWord}</span></button>
          ${secs.map((s) => `<button type="button" class="dd-opt ${examState.lec === s.id ? "active" : ""}" data-elec="${s.id}"><span class="dd-tt">${s.label}</span></button>`).join("")}
        </div></div>`;
    } else examState.lec = "all";

    // منتقي نوع الأسئلة — الأعداد بتتبع القسم/الجزء المختار
    const inScope = raw.filter(exIsMcq).filter((ex) => {
      const it = { l: ex.lecture, m: ex.m, s: ex.s };
      if (cat && !(cat.base || (() => true))(it)) return false;
      if (cat && examState.lec !== "all") { const sc = (cat.sections || []).find((x) => x.id === examState.lec); if (sc && !sc.filter(it)) return false; }
      return true;
    });
    const tfN = inScope.filter((ex) => exType(C, ex) === "tf").length;
    const mcqN = inScope.filter((ex) => exType(C, ex) === "mcq").length;
    $("#examTypeFilters").innerHTML = [
      { id: "all", label: `الكل <small>${inScope.length}</small>` },
      { id: "mcq", label: `اختيار من متعدد <small>${mcqN}</small>` },
      { id: "tf", label: `صح وغلط <small>${tfN}</small>` }
    ].map((t) => `<button class="fchip ${examState.qtype === t.id ? "active" : ""}" data-eqtype="${t.id}">${t.label}</button>`).join("");

    const n = examPool(C, false).length;
    $("#startExamQuiz").disabled = n === 0;
    $("#examEntryNote").innerHTML = `النطاق المختار: <b>${n} سؤال</b> جاهز للاختبار${essayCount ? ` • 📝 الأسئلة المقالية (${essayCount}) للمذاكرة من الأرشيف تحت` : ""}.`;
    const all = examPool(C, true).length;
    $("#startFinalSim").textContent = `🎯 محاكاة فاينل كامل (${all} سؤال • وضع اللجنة)`;
    $("#startFinalSim").disabled = all === 0;
  }

  function renderExams() {
    const C = activeCourse;
    const raw = (C.pastExams || []).map((ex) => ({ ...ex, info: freqInfo(ex.years) }));
    const statsEl = $("#examStats");
    const tierEl = $("#examTierFilters");
    const yearEl = $("#examYearFilters");
    const listEl = $("#examList");

    if (!raw.length) {
      $("#examEntry").hidden = true;
      $("#examArchive").hidden = true;
      statsEl.innerHTML = "";
      tierEl.innerHTML = "";
      yearEl.innerHTML = "";
      listEl.innerHTML = `
        <div class="empty">
          <div class="big">📂</div>
          <h3>مفيش امتحانات سابقة متاحة للمادة دي</h3>
          <p class="muted">المتاح لـ <b>${escapeHTML(activeMeta.title)}</b> حاليًا: بنك الأسئلة التفاعلي بإجابات فورية.</p>
          <div class="result-actions"><a class="btn primary sm" href="#c/${C.id}/quiz">✍️ جرّب بنك الأسئلة التفاعلي دلوقتي</a></div>
        </div>`;
      return;
    }
    $("#examEntry").hidden = false;
    $("#examArchive").hidden = false;
    renderExamEntry(C, raw);

    const highCount = raw.filter((x) => x.info.tier === "high").length;
    const midCount = raw.filter((x) => x.info.tier === "mid").length;
    const yearOrder = (s) => {
      const m = String(s).match(/20\d{2}/);
      const y = m ? parseInt(m[0], 10) * 100 : 0;
      const mo = s.includes("يونيو") ? 6 : s.includes("مايو") ? 5 : s.includes("يناير") ? 1 : 0;
      return y + mo;
    };
    const allYears = [...new Set(raw.flatMap((x) => x.years || []))].sort((a, b) => yearOrder(b) - yearOrder(a));

    $("#toggleExamAnswers").textContent = examState.showAll ? "🙈 إخفاء كل الإجابات" : "👁️ إظهار كل الإجابات";

    statsEl.innerHTML = `
      <div class="stat"><span class="sv">${raw.length}</span><span class="sl">إجمالي الأسئلة</span></div>
      <div class="stat"><span class="sv">${highCount}</span><span class="sl">🔥 متكرر 3+ مرات</span></div>
      <div class="stat"><span class="sv">${midCount}</span><span class="sl">⭐ متكرر مرتين</span></div>
      <div class="stat"><span class="sv">${allYears.length}</span><span class="sl">امتحان سابق</span></div>`;

    const tiers = [
      { id: "all", label: `الكل (${raw.length})` },
      { id: "high", label: `🔥 الأكثر تكراراً (${highCount})` },
      { id: "repeat", label: `⭐ متكرر 2+ (${highCount + midCount})` },
      { id: "essay", label: `📝 مقالي / علل (${raw.filter((x) => x.type === "essay").length})` }
    ];
    tierEl.innerHTML = tiers
      .map((t) => `<button class="fchip ${examState.tier === t.id ? "active" : ""}" data-etier="${t.id}">${t.label}</button>`)
      .join("");

    yearEl.innerHTML = allYears.length
      ? [`<button class="fchip ${examState.year === "all" ? "active" : ""}" data-eyear="all">📅 كل السنين</button>`,
         ...allYears.map((y) => `<button class="fchip ${examState.year === y ? "active" : ""}" data-eyear="${escapeHTML(y)}">${escapeHTML(y)}</button>`)].join("")
      : "";

    const filtered = raw
      .filter((x) => {
        if (examState.tier === "high" && x.info.tier !== "high") return false;
        if (examState.tier === "repeat" && x.info.n < 2) return false;
        if (examState.tier === "essay" && x.type !== "essay") return false;
        if (examState.year !== "all" && !(x.years || []).includes(examState.year)) return false;
        return true;
      })
      .sort((a, b) => b.info.n - a.info.n);

    listEl.innerHTML = filtered.length
      ? filtered.map((ex, idx) => {
          const ansText = ex.o && typeof ex.a === "number" ? `<b>الإجابة الصحيحة:</b> ${escapeHTML(ex.o[ex.a])}${ex.modelAnswer ? "<br>" + ex.modelAnswer : ""}` : (ex.modelAnswer || "");
          return `
          <details class="exam-card tier-${ex.info.tier}" ${examState.showAll ? "open" : ""}>
            <summary>
              <div class="ex-head">
                <span class="freq-badge ${ex.info.tier}">${ex.info.label}</span>
                <div class="ex-years">${(ex.years || []).map((y) => `<span class="tag">${escapeHTML(y)}</span>`).join("")}</div>
              </div>
              <div class="ex-q"><b>${idx + 1}.</b> ${escapeHTML(ex.q)}</div>
              <span class="ex-hint">اضغط لعرض الإجابة ⌄</span>
            </summary>
            <div class="ex-body">
              ${ex.o ? `<ul class="ex-opts">${ex.o.map((opt, oi) => `<li class="${oi === ex.a ? "right" : ""}">${oi === ex.a ? "✓ " : ""}${escapeHTML(opt)}</li>`).join("")}</ul>` : ""}
              ${ansText ? `<div class="ex-ans">${ansText}</div>` : ""}
              ${(ex.keywords || []).length ? `<div class="kw-row"><span>🔑 كلمات مفتاحية:</span>${ex.keywords.map((k) => `<span class="kw">${escapeHTML(k)}</span>`).join("")}</div>` : ""}
              ${srcLine(C, ex, true) ? `<div class="src-line">${escapeHTML(srcLine(C, ex, true))}</div>` : ""}
            </div>
          </details>`;
        }).join("")
      : `<div class="empty"><h3>مفيش أسئلة بالفلتر ده</h3><p class="muted">جرّب تختار «الكل».</p></div>`;
  }

  $("#examTierFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-etier]"); if (!b) return;
    examState.tier = b.dataset.etier; renderExams();
  });
  $("#examYearFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-eyear]"); if (!b) return;
    examState.year = b.dataset.eyear; renderExams();
  });
  $("#toggleExamAnswers").addEventListener("click", () => {
    examState.showAll = !examState.showAll;
    renderExams();
  });
  $("#examPartFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-epart]"); if (!b) return;
    examState.part = b.dataset.epart; examState.lec = "all"; renderExams();
  });
  $("#examLecFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-elec]"); if (!b) return;
    examState.lec = b.dataset.elec; renderExams();
  });
  $("#examTypeFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-eqtype]"); if (!b) return;
    examState.qtype = b.dataset.eqtype; renderExams();
  });
  $("#startExamQuiz").addEventListener("click", () => {
    if (!activeCourse) return;
    pendingPool = examPool(activeCourse, false);
    pendingOpts = { timed: $("#examTimerToggle").checked, scopeId: "past" };
    location.hash = `#c/${activeCourse.id}/quiz`;
  });
  $("#startFinalSim").addEventListener("click", () => {
    if (!activeCourse) return;
    pendingPool = examPool(activeCourse, true);
    pendingOpts = { timed: true, scopeId: "past-final" };
    location.hash = `#c/${activeCourse.id}/quiz`;
  });

  /* =========================================================
     7) الركن 4: العملي والسكاشن (التجارب + صور الأجهزة + الحاسبات)
     ========================================================= */
  const pracState = { tab: "experiments" };

  function renderPractical() {
    const C = activeCourse;
    const P = C.practical || { experiments: [], equipment: [] };
    if (P.intro) $("#practicalIntro").textContent = P.intro;

    $$("#practicalTabs button").forEach((b) => b.classList.toggle("active", b.dataset.ptab === pracState.tab));
    $("#prac-experiments").hidden = pracState.tab !== "experiments";
    $("#prac-equipment").hidden = pracState.tab !== "equipment";
    $("#prac-calculators").hidden = pracState.tab !== "calculators";

    // 1) التجارب بالخطوات
    const exps = P.experiments || [];
    $("#prac-experiments").innerHTML = exps.length
      ? `<div class="sections">${exps.map((exp, i) => `
          <details class="sec" ${i === 0 ? "open" : ""}>
            <summary><span class="sec-n">${i + 1}</span><span class="sec-t">🧪 ${escapeHTML(exp.title)}</span><span class="chev">⌄</span></summary>
            <div class="sec-body">
              ${exp.aim ? `<div class="def"><b>🎯 الهدف من التجربة:</b> ${exp.aim}</div>` : ""}
              ${exp.principle ? `<p><b>💡 الأساس العلمي:</b> ${exp.principle}</p>` : ""}
              ${(exp.tools || []).length ? `<h4 class="sub">🧰 الأدوات والمحاليل</h4><div class="kw-row">${exp.tools.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>` : ""}
              ${(exp.steps || []).length ? `<h4 class="sub">📋 خطوات التنفيذ بالترتيب</h4><ol class="lab-steps">${exp.steps.map((s) => `<li><label><input type="checkbox"><span>${s}</span></label></li>`).join("")}</ol>` : ""}
              ${exp.html ? exp.html : ""}
              ${exp.calc ? `<div class="def"><b>🧮 الحسابات والتطبيق:</b><br>${exp.calc}</div>` : ""}
              ${(exp.tips || []).length ? `<div class="tip"><b>⚠️ ملاحظات وأخطاء شائعة في المعمل:</b><ul>${exp.tips.map((t) => `<li>${t}</li>`).join("")}</ul></div>` : ""}
            </div>
          </details>`).join("")}</div>`
      : `<div class="empty">
          <div class="big">🧪</div>
          <h3>تجارب السكاشن قيد الإضافة</h3>
          <p class="muted">أول ما تترفع ملفات العملي لـ <b>${escapeHTML(activeMeta.title)}</b> هتلاقي هنا كل تجربة بالخطوات المرقّمة والحسابات وأهم الملاحظات العملية.</p>
          ${(activeMeta && activeMeta.tools && activeMeta.tools.length) ? `<div class="result-actions">
            <button type="button" class="btn primary sm" data-jump-prac="calculators">⚙️ جرّب حاسبات المادة دلوقتي</button>
          </div>` : ""}
        </div>`;

    // 2) دليل الأجهزة والأدوات المعملية بالصور
    const eqs = P.equipment || [];
    $("#prac-equipment").innerHTML = eqs.length
      ? `<div class="equip-grid">${eqs.map((eq) => `
          <article class="equip-card">
            <div class="equip-media">
              ${eq.img ? `<img src="${escapeHTML(eq.img)}" alt="${escapeHTML(eq.name)}" loading="lazy">` : `<div class="equip-ph">🔬</div>`}
            </div>
            <div class="equip-body">
              <div class="equip-head">
                <div>
                  <h3>${escapeHTML(eq.name)}</h3>
                  ${eq.en ? `<small dir="ltr">${escapeHTML(eq.en)}</small>` : ""}
                </div>
                ${eq.en ? `<button type="button" class="speak-btn sm" data-speak="${escapeHTML(eq.en)}">🔊</button>` : ""}
              </div>
              ${eq.use ? `<p><b>🎯 الاستخدام:</b> ${eq.use}</p>` : ""}
              ${eq.howTo ? `<p><b>🛠️ طريقة الاستخدام:</b> ${eq.howTo}</p>` : ""}
              ${eq.tip ? `<div class="tip">💡 ${eq.tip}</div>` : ""}
            </div>
          </article>`).join("")}</div>`
      : `<div class="empty">
          <div class="big">🧰</div>
          <h3>دليل الأجهزة والأدوات المعملية قيد التجهيز</h3>
          <p class="muted">هيتضاف هنا صور الأجهزة والأدوات المعملية بأسمائها بالعربي والإنجليزي (مع النطق الصوتي) وطريقة استخدامها خطوة بخطوة.</p>
        </div>`;

    // 3) حاسبات المادة
    wrapTables($("#prac-experiments"));
    if (pracState.tab === "calculators") {
      if (activeMeta && activeMeta.tools && activeMeta.tools.length) {
        SWLab.mount($("#pracTools"), activeMeta.tools);
      } else {
        $("#pracTools").innerHTML = `<div class="empty"><div class="big">🧪</div><h3>مفيش حاسبات خاصة بالمقرر ده لسه</h3></div>`;
      }
    }
  }

  $("#practicalTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ptab]"); if (!b) return;
    pracState.tab = b.dataset.ptab;
    renderPractical();
    touchStreak();
  });
  $("#prac-experiments").addEventListener("click", (e) => {
    const b = e.target.closest("[data-jump-prac]"); if (!b) return;
    pracState.tab = b.dataset.jumpPrac;
    renderPractical();
  });
  $("#prac-experiments").addEventListener("change", (e) => {
    if (e.target.matches('input[type="checkbox"]')) touchStreak();
  });
  $("#prac-equipment").addEventListener("click", (e) => {
    const sp = e.target.closest("[data-speak]");
    if (sp) speak(sp.dataset.speak);
  });


  /* =========================================================
     بنك الأسئلة: اختيار نطاق (محاضرات / سكاشن) ثم وحدة ونوع، مع إظهار وإخفاء الإجابات
     ========================================================= */
  const bankState = { scope: "lec", unit: "all", type: "all", show: false };
  const BANK_TYPES = { tf: "صح أو غلط", mc: "اختيار من متعدد", qa: "سؤال وجواب" };
  const BANK_LETTERS = ["أ", "ب", "ج", "د", "هـ"];

  const BANK_RUN = /[A-Za-z0-9Σ∫√−=+×÷<>≤≥(][A-Za-z0-9Σ∫√\u0370-\u03FF′ᵢⁿₙ₀-₉\u0300-\u036F²³⁴⁺¹()\[\]{}=+\-−×÷·\/<>≤≥≠|.,%★ ]*[A-Za-z0-9Σ∫√\u0370-\u03FF)²³⁴%★ᵢⁿₙ₀-₉\u0300-\u036F]|[A-Za-z0-9Σ∫√]/g;
  const bankFmt = (t) => escapeHTML(t).replace(BANK_RUN, (m) => (m.length > 1 && m.length <= 26 ? `<bdi dir="ltr" class="nw">${m}</bdi>` : `<bdi dir="ltr">${m}</bdi>`));

  function renderBank() {
    const C = activeCourse;
    const all = C.bank || [];
    const hasSec = all.some((x) => x.u.charAt(0) !== "م");
    if (!hasSec) bankState.scope = "lec";
    $("#bankScope").style.display = hasSec ? "" : "none";
    const isLec = bankState.scope === "lec";
    const scoped = all.filter((x) => (x.u.charAt(0) === "م") === isLec);
    const units = [];
    scoped.forEach((x) => { if (!units.includes(x.u)) units.push(x.u); });
    if (bankState.unit !== "all" && !units.includes(bankState.unit)) bankState.unit = "all";

    $$("#bankScope button").forEach((b) => b.classList.toggle("active", b.dataset.scope === bankState.scope));
    $("#bankUnit").innerHTML =
      `<option value="all">${isLec ? "كل المحاضرات" : "كل السكاشن"}</option>` +
      units.map((u) => `<option value="${escapeHTML(u)}"${u === bankState.unit ? " selected" : ""}>${escapeHTML(u)}</option>`).join("");
    $("#bankType").value = bankState.type;
    $("#bankShow").textContent = bankState.show ? "إخفاء الإجابات" : "إظهار الإجابات";

    const list = scoped.filter((x) => (bankState.unit === "all" || x.u === bankState.unit) && (bankState.type === "all" || x.t === bankState.type));
    $("#bankCount").textContent = `${arD(list.length)} سؤال`;
    const box = $("#bankList");
    if (!list.length) { box.innerHTML = `<div class="empty"><h3>لا توجد أسئلة بهذا الاختيار</h3></div>`; return; }

    let n = 0, last = null, html = "";
    list.forEach((x) => {
      if (x.u !== last) {
        last = x.u;
        const cnt = list.filter((y) => y.u === x.u).length;
        html += `<h3 class="bank-unit">${escapeHTML(x.u)} <small>${arD(cnt)} سؤال</small></h3>`;
      }
      n++;
      let ans = "";
      if (x.t === "tf") ans = `<b>${x.a ? "صح" : "غلط"}</b>${x.e ? `<div class="bank-exp">${ansWithNote(x.e)}</div>` : ""}`;
      else if (x.t === "mc") ans = `<b>${BANK_LETTERS[x.a]}) <bdi>${bankFmt(x.o[x.a])}</bdi></b>${x.e ? `<div class="bank-exp">${ansWithNote(x.e)}</div>` : ""}`;
      else ans = `<div class="bank-exp">${bankFmt(x.a)}</div>`;
      const opts = x.t === "mc" ? `<ol class="bank-opts">${x.o.map((o, i) => `<li><span>${BANK_LETTERS[i]}</span><bdi>${bankFmt(o)}</bdi></li>`).join("")}</ol>` : "";
      html += `
      <article class="bank-q">
        <div class="bank-head"><span class="bank-n">${arD(n)}</span><span class="bank-tag"><bdi>${escapeHTML(x.u)}</bdi><i></i><bdi>${BANK_TYPES[x.t]}</bdi></span></div>
        <div class="bank-text">${bankFmt(x.q)}</div>
        ${opts}
        <details class="bank-a"${bankState.show ? " open" : ""}><summary>الإجابة</summary><div class="bank-ans">${ans}</div></details>
        <div class="bank-src">المصدر: ${escapeHTML(x.src)}</div>
      </article>`;
    });
    box.innerHTML = html;
  }

  $("#bankScope").addEventListener("click", (e) => {
    const b = e.target.closest("[data-scope]"); if (!b) return;
    bankState.scope = b.dataset.scope; bankState.unit = "all";
    renderBank();
  });
  $("#bankUnit").addEventListener("change", (e) => { bankState.unit = e.target.value; renderBank(); });
  $("#bankType").addEventListener("change", (e) => { bankState.type = e.target.value; renderBank(); });
  $("#bankShow").addEventListener("click", () => { bankState.show = !bankState.show; renderBank(); });

  /* =========================================================
     8) الركن 5: الشفوي (محاضرات + سكاشن بملخص مستقل لكل جزء)
     ========================================================= */
  const oralState = { tab: "lectures", hideAnswers: false };

  function renderOral() {
    const C = activeCourse;
    const O = C.oral || {};
    const ow = C.oralWord || "الشفوي";
    $("#oralTitle").textContent = `${ow} (المحاضرات والسكاشن)`;
    $("#oralTabLec").textContent = C.oralWord ? "المحاضرات" : "شفوي المحاضرات";
    $("#oralTabSec").textContent = C.oralWord ? "السكاشن" : "شفوي السكاشن";
    $("#printOral").textContent = `🖨️ طباعة ${ow}`;
    const part = O[oralState.tab];

    $$("#oralTabs button").forEach((b) => b.classList.toggle("active", b.dataset.otab === oralState.tab));
    $("#toggleOralHide").textContent = oralState.hideAnswers
      ? "👁️ إظهار كل الإجابات"
      : "🙈 وضع التدريب (إخفاء الإجابات)";

    const sumEl = $("#oralSummary");
    const listEl = $("#oralList");

    if (!part || (!part.summary && !(part.qa || []).length)) {
      sumEl.hidden = true;
      listEl.innerHTML = `<div class="empty"><div class="big">🎙️</div><h3>مفيش محتوى متاح في الجزء ده</h3><p class="muted">المادة دي مفيهاش محتوى في القسم ده — المحتوى المتاح موجود في باقي الأقسام.</p></div>`;
      return;
    }

    sumEl.hidden = !part.summary;
    sumEl.innerHTML = part.summary || "";

    const qas = part.qa || [];
    listEl.innerHTML = qas.map((item, i) => {
      const en = extractEnglish(item.q);
      return `
      <details class="oral-card" ${oralState.hideAnswers ? "" : "open"}>
        <summary>
          <div class="oral-top">
            <span class="tag">${escapeHTML(item.tag || (oralState.tab === "lectures" ? "محاضرات" : "سكاشن"))}</span>
            ${en ? `<button type="button" class="speak-btn sm" data-speak="${escapeHTML(en)}">🔊</button>` : ""}
          </div>
          <div class="oral-q"><span>🗣️ ${i + 1}.</span> ${escapeHTML(item.q)}</div>
          <span class="ex-hint">اضغط لعرض / إخفاء الإجابة ⌄</span>
        </summary>
        <div class="oral-body">
          <div class="oral-ans">${ansWithNoteRaw(item.a)}</div>
          ${(item.keywords || []).length ? `<div class="kw-row"><span>🔑 كلمات الدكتور مستني يسمعها:</span>${item.keywords.map((k) => `<span class="kw">${escapeHTML(k)}</span>`).join("")}</div>` : ""}
        </div>
      </details>`;
    }).join("");
    wrapTables(sumEl);
  }

  $("#oralTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-otab]"); if (!b) return;
    oralState.tab = b.dataset.otab;
    renderOral();
    touchStreak();
  });
  $("#toggleOralHide").addEventListener("click", () => {
    oralState.hideAnswers = !oralState.hideAnswers;
    renderOral();
  });
  $("#oralList").addEventListener("click", (e) => {
    const sp = e.target.closest("[data-speak]");
    if (sp) { e.preventDefault(); e.stopPropagation(); speak(sp.dataset.speak); }
  });
  $("#printOral").addEventListener("click", () => printAllDetailsIn("#oralList"));

  /* ---------- تسجيل نشاط المذاكرة التلقائي عند التفاعل مع الملخصات والامتحانات والمعمل ---------- */
  ["#lecture", "#examList", "#oralList", "#comparisonsWrap"].forEach((sel) => {
    const el = $(sel);
    if (el) el.addEventListener("click", (e) => { if (e.target.closest("summary")) touchStreak(); });
  });
  const labEl = $("#labTools");
  if (labEl) labEl.addEventListener("click", (e) => { if (e.target.closest("button, svg")) touchStreak(); });

  /* ---------- تشغيل Service Worker للأوفلاين ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((r) => r.update()).catch(() => {});
    /* لو نسخة جديدة مسكت بعد ما الصفحة فتحت: ريفريش واحد هادي — من غير ما نقطع اللي بيكتبه */
    let swSwapped = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (swSwapped) return;
      swSwapped = true;
      try {
        const last = Number(sessionStorage.getItem("sw:reloadedAt") || 0);
        if (Date.now() - last < 10000) return;
        const el = document.activeElement;
        const typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
        const run = document.querySelector("#quizRun");
        const busy = document.body.classList.contains("ai-open") || (run && !run.hidden);
        if (typing || busy) return;
        sessionStorage.setItem("sw:reloadedAt", String(Date.now()));
      } catch (err) { /* sessionStorage مقفول: نكمل الريفرش */ }
      location.reload();
    });
  }

  /* ---------- تشغيل ---------- */
  registerAppOpen();
  updateSidebarStreak();
  route();

  /* المنصة ممكن تفضل مفتوحة (PWA) وتعدّي نص الليل: نسجّل اليوم الجديد أول ما ترجع ظاهرة */
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") registerAppOpen({ silent: true });
  });
})();


/* أي مربع لوحده في آخر صف يتمدد على عرض الصف كله */
(() => {
  const SEL = "#lecTabs, .course-grid, .choice, .hz-grid, .feat-list, .regimes, .golden, .pillars-strip, .equip-grid, .two-col, .pdf-cards, .tools, .stats, .exam-stats, .dept-stats, .pc-meters, .letters, .endings";
  let raf = 0;
  function fix() {
    raf = 0;
    document.querySelectorAll("#sectionChoice, .card-items .filters").forEach((g) => {
      const kids = [...g.children].filter((k) => k.offsetParent !== null);
      kids.forEach((k) => { if (k.dataset.loneFlex) { k.style.flex = ""; delete k.dataset.loneFlex; } });
      if (kids.length < 2) return;
      const last = kids[kids.length - 1];
      if (kids.filter((k) => k.offsetTop === last.offsetTop).length === 1) {
        last.style.flex = "1 1 100%";
        last.dataset.loneFlex = "1";
      }
    });
    document.querySelectorAll(SEL).forEach((g) => {
      const kids = [...g.children].filter((k) => k.offsetParent !== null || getComputedStyle(k).display !== "none");
      kids.forEach((k) => { if (k.dataset.loneFill) { k.style.gridColumn = ""; delete k.dataset.loneFill; } });
      if (getComputedStyle(g).display !== "grid") return;
      const cols = getComputedStyle(g).gridTemplateColumns.split(" ").filter(Boolean).length;
      if (cols < 2 || kids.length < 1) return;
      if (kids.length % cols === 1) {
        const last = kids[kids.length - 1];
        last.style.gridColumn = "1 / -1";
        last.dataset.loneFill = "1";
      }
    });
  }
  const sched = () => { if (!raf) raf = requestAnimationFrame(fix); };
  window.addEventListener("resize", sched);
  window.addEventListener("hashchange", () => setTimeout(sched, 60));
  new MutationObserver(sched).observe(document.body, { childList: true, subtree: true });
  sched();
})();


/* =========================================================
   خلفية hex حسب الثيم + الماجيك إنديكيتور على أيقونات الموقع
   ========================================================= */
(function () {
  var vid = document.getElementById("bgv");
  var mq = window.matchMedia("(max-width: 980px)");
  function srcFor() {
    var dark = document.documentElement.dataset.theme !== "light";
    var base = dark ? "assets/bg-hex" : "assets/bg-hex-light";
    return base + (mq.matches ? "-m" : "") + ".mp4";
  }
  function sync() {
    if (!vid) return;
    var s = srcFor();
    if (vid.getAttribute("data-src") === s) return;
    vid.setAttribute("data-src", s);
    vid.setAttribute("poster", s.replace(".mp4", ".jpg"));
    vid.src = s;
    var pr = vid.play();
    if (pr && pr.catch) pr.catch(function () {});
  }
  sync();
  if (mq.addEventListener) mq.addEventListener("change", sync);
  var tb = document.getElementById("themeBtn");
  if (tb) tb.addEventListener("click", function () { setTimeout(sync, 0); });

  function popInit(barId, railId) {
    var bar = document.getElementById(barId), rail = document.getElementById(railId);
    if (bar && !bar.querySelector(".dock-bg")) {
      var bg = document.createElement("div");
      bg.className = "dock-bg";
      bar.insertBefore(bg, bar.firstChild);
    }
    function mark() {
      if (bar) {
        var a = bar.querySelector("a.active");
        if (a && a.getClientRects().length) {
          var br = bar.getBoundingClientRect();
          bar.style.setProperty("--px", (a.getBoundingClientRect().left - br.left + a.offsetWidth / 2) + "px");
        }
      }
      if (rail) {
        var b = rail.querySelector("a.active");
        if (b && b.getClientRects().length) {
          var rr = rail.getBoundingClientRect();
          rail.parentNode.style.setProperty("--py", (b.getBoundingClientRect().top - rr.top + b.offsetHeight / 2) + "px");
        }
      }
    }
    [bar, rail].forEach(function (n) {
      if (!n) return;
      n.addEventListener("click", function () { setTimeout(mark, 0); });
    });
    window.addEventListener("hashchange", function () { setTimeout(mark, 50); });
    window.addEventListener("resize", mark);
    setTimeout(mark, 0); setTimeout(mark, 350);
  }
  popInit("deptTabs", "sideDeptNav");
})();
