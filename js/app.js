/* =========================================================
   قسم الأراضي والمياه — منطق المنصة المتعددة المواد
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const escapeHTML = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const stripHTML = (html) => String(html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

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

  /* ---------- التخزين (مع ترحيل تلقائي لبيانات النسخة القديمة) ---------- */
  const PREFIX = "sw:v2:";
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem(PREFIX + k); return v === null ? d : JSON.parse(v); }
      catch { return d; }
    },
    set(k, v) {
      try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch { /* ignore */ }
    }
  };

  // ترحيل مرة واحدة من tabaqat:* إلى soil-taxonomy عشان الطلبة متفقدش تقدمها
  (function migrateLegacy() {
    if (store.get("_migrated_v1", false)) return;
    try {
      const oldKeys = ["plan", "known", "wrong", "best", "lecture"];
      let moved = false;
      for (const k of oldKeys) {
        const raw = localStorage.getItem("tabaqat:" + k);
        if (raw !== null && localStorage.getItem(PREFIX + "c:soil-taxonomy:" + k) === null) {
          localStorage.setItem(PREFIX + "c:soil-taxonomy:" + k, raw);
          moved = true;
        }
      }
      const oldTheme = localStorage.getItem("tabaqat:theme");
      if (oldTheme !== null && localStorage.getItem(PREFIX + "theme") === null) {
        localStorage.setItem(PREFIX + "theme", oldTheme);
      }
      if (moved) store.set("_migrated_v1", true);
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
      lecture: store.get(`c:${cid}:lecture`, defaultLec)
    };
    p.save = {
      plan: () => store.set(`c:${cid}:plan`, [...p.plan]),
      known: () => store.set(`c:${cid}:known`, [...p.known]),
      wrong: () => store.set(`c:${cid}:wrong`, [...p.wrong]),
      best: () => store.set(`c:${cid}:best`, p.best),
      lecture: () => store.set(`c:${cid}:lecture`, p.lecture)
    };
    progressCache[cid] = p;
    return p;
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
    $("#themeBtn").textContent = t === "dark" ? "☀️" : "🌙";
    $('meta[name="theme-color"]').setAttribute("content", t === "dark" ? "#15100c" : "#241811");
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
  const COURSE_VIEWS = ["plan", "summary", "cards", "quiz", "numbers"];
  let labMounted = false;
  let activeCategory = "الكل";
  let pendingSectionOpen = null;

  function setNavMode(inCourse, tabName) {
    $("#deptTabs").hidden = inCourse;
    $("#courseTabs").hidden = !inCourse;
    $("#backHomeBtn").hidden = !inCourse;
    if (!inCourse) {
      $$("#deptTabs a").forEach((a) => a.classList.toggle("active", a.dataset.dtab === tabName));
    } else {
      const cid = activeMeta ? activeMeta.id : "soil-taxonomy";
      $$("#courseTabs a").forEach((a) => {
        const ct = a.dataset.ctab;
        a.href = `#c/${cid}/${ct}`;
        a.classList.toggle("active", ct === tabName);
      });
    }
  }

  function showTopView(id) {
    $$(".view").forEach((el) => el.classList.toggle("active", el.id === "view-" + id));
  }

  async function route() {
    stopQuizTimer();
    const raw = decodeURIComponent(location.hash.replace(/^#/, ""));
    const parts = raw ? raw.split("/") : ["home"];
    const head = parts[0] || "home";

    // توافق مع اللينكات القديمة (#plan, #summary/2, #cards, #quiz/2, #numbers)
    if (COURSE_VIEWS.includes(head)) {
      const rest = parts.join("/");
      location.replace("#c/soil-taxonomy/" + rest);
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

    if (head === "lab") {
      activeCourse = null;
      activeMeta = null;
      applyAccent(null);
      document.title = `المختبر التفاعلي | ${SW.DEPT.name}`;
      setNavMode(false, "lab");
      showTopView("lab");
      if (!labMounted) {
        SWLab.mount($("#labTools"));
        labMounted = true;
      }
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
      const cid = parts[1];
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
        activeMeta = meta;
        applyAccent(meta);
        document.title = `${meta.title} | ${SW.DEPT.name}`;
        setNavMode(true, sub);
        showTopView("course");
        renderCourseBar();

        $$(".cview").forEach((el) => el.classList.toggle("active", el.id === "cv-" + sub));
        if (switched) {
          cards.filter = "all";
          quiz.scope = course.quizScopes[0] ? course.quizScopes[0].id : "all";
          showQuizPane("setup");
          renderCapsule();
        }
        if (sub === "plan") renderPlan();
        if (sub === "summary") {
          const p = getProgress(course.id, course.defaultLecture || 1);
          if (arg && course.lectures.some((l) => String(l.id) === String(arg))) p.lecture = +arg;
          renderSummary();
        }
        if (sub === "cards") renderCards();
        if (sub === "quiz") {
          if (arg) presetQuiz(arg);
          else if (!$("#quizSetup").hidden) renderSetup();
        }
        if (sub === "numbers") renderCapsule();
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
  function renderHome() {
    const ready = SW.REGISTRY.filter((c) => c.ready);
    const totalCards = ready.reduce((s, c) => s + (c.stats?.cards || 0), 0);
    const totalQuestions = ready.reduce((s, c) => s + (c.stats?.questions || 0), 0);
    const knownAll = ready.reduce((s, c) => s + getProgress(c.id).known.size, 0);
    const wrongAll = ready.reduce((s, c) => s + getProgress(c.id).wrong.size, 0);

    $("#deptStats").innerHTML = `
      <div class="stat"><span class="sv">${ready.length}</span><span class="sl">مادة متاحة الآن</span></div>
      <div class="stat"><span class="sv">${knownAll}<small>/${totalCards}</small></span><span class="sl">كارت حافظه</span></div>
      <div class="stat"><span class="sv">${totalQuestions}</span><span class="sl">سؤال اختبار</span></div>
      <div class="stat"><span class="sv">${wrongAll}</span><span class="sl">سؤال للمراجعة</span></div>`;

    const cats = [...new Set(SW.REGISTRY.map((c) => c.category).filter(Boolean))];
    const catEl = $("#catFilters");
    if (cats.length > 1) {
      catEl.hidden = false;
      const allCats = ["الكل", ...cats];
      catEl.innerHTML = allCats
        .map((c) => `<button class="fchip ${activeCategory === c ? "active" : ""}" data-cat="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
        .join("");
    } else {
      catEl.hidden = true;
      activeCategory = "الكل";
    }

    const visible = SW.REGISTRY.filter((c) => activeCategory === "الكل" || c.category === activeCategory);
    $("#coursesCount").textContent = `${ready.length} مادة جاهزة للمذاكرة • والمزيد يُضاف تباعاً`;

    $("#courseGrid").innerHTML =
      visible.map((c) => {
        const p = getProgress(c.id);
        const totalCardsC = c.stats?.cards || 0;
        const pctKnown = totalCardsC ? Math.round((p.known.size / totalCardsC) * 100) : 0;
        const bestVals = Object.values(p.best || {});
        const bestScore = bestVals.length ? Math.max(...bestVals) : null;
        return `
        <article class="course-card ${c.ready ? "" : "soon"}" style="--ca:${c.accent}">
          <div class="cc-top">
            <div class="cc-icon">${c.icon || "📘"}</div>
            <div class="cc-meta">
              <span class="tag">${escapeHTML(c.category || "مادة")}</span>
              ${bestScore != null ? `<span class="cc-best">🏆 ${bestScore}%</span>` : ""}
            </div>
          </div>
          <h3>${escapeHTML(c.title)} <small dir="ltr">${escapeHTML(c.en || "")}</small></h3>
          <p>${escapeHTML(c.description || "")}</p>
          <div class="cc-counts">
            <span>📖 ${c.stats?.lectures || 0} محاضرات</span>
            <span>🃏 ${c.stats?.cards || 0} كارت</span>
            <span>✍️ ${c.stats?.questions || 0} سؤال</span>
          </div>
          <div class="cc-prog">
            <div class="bar"><i style="width:${pctKnown}%"></i></div>
            <small>حفظت ${p.known.size} من ${totalCardsC} كارت (${pctKnown}%)</small>
          </div>
          <div class="cc-actions">
            <a class="btn primary" href="#c/${c.id}/plan">ادخل المادة ←</a>
            <a class="btn ghost sm" href="#c/${c.id}/summary">📖 الملخص</a>
            <a class="btn ghost sm" href="#c/${c.id}/quiz">✍️ اختبار</a>
          </div>
        </article>`;
      }).join("") +
      `<article class="course-card add-more">
        <div class="cc-icon">➕</div>
        <h3>مواد القسم الأخرى قادمة قريباً</h3>
        <p>المنصة مصممة بنظام ملفات مستقل لكل مادة — أول ما نضيف تلخيصات كيمياء الأراضي، فيزياء الأراضي، الخصوبة، الري والصرف... هتظهر هنا فوراً.</p>
        <div class="cc-counts">
          <span>⚡ سريع وخفيف</span>
          <span>📱 يشتغل بدون نت</span>
        </div>
      </article>`;
  }

  $("#catFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCategory = b.dataset.cat;
    renderHome();
  });

  $("#homeSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#homeSearchInput").value.trim();
    location.hash = q ? "#search/" + encodeURIComponent(q) : "#search";
  });

  /* =========================================================
     2) البحث الشامل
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
            type: "ملخص",
            cid: c.id,
            cname,
            badge: `م${l.id}`,
            title: sec.title,
            body: text,
            norm: normAr(sec.title + " " + text),
            href: `#c/${c.id}/summary/${l.id}`,
            secIdx: si
          });
        });
      });

      (c.cards || []).forEach((card) => {
        items.push({
          type: "كارت",
          cid: c.id,
          cname,
          badge: `م${card.l}`,
          title: card.f,
          body: card.b,
          norm: normAr(card.f + " " + card.b),
          href: `#c/${c.id}/cards`
        });
      });

      (c.golden || []).forEach((g) => {
        (g.rows || []).forEach(([num, desc]) => {
          const cleanDesc = stripHTML(desc);
          items.push({
            type: "رقم ذهبي",
            cid: c.id,
            cname,
            badge: g.title,
            title: `${num} — ${cleanDesc}`,
            body: cleanDesc,
            norm: normAr(num + " " + cleanDesc),
            href: `#c/${c.id}/numbers`
          });
        });
      });

      (c.questions || []).forEach((q) => {
        const ans = q.o[q.a] || "";
        items.push({
          type: "سؤال",
          cid: c.id,
          cname,
          badge: `م${q.l}`,
          title: q.q,
          body: `الإجابة: ${ans} — ${q.e}`,
          norm: normAr(q.q + " " + ans + " " + q.e),
          href: `#c/${c.id}/quiz/${q.l}`
        });
      });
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
    $("#courseBar").innerHTML = `
      <a class="cb-back" href="#home">→ كل مواد القسم</a>
      <div class="cb-title">
        <span class="cb-ic">${activeMeta.icon || "📘"}</span>
        <div><b>${escapeHTML(activeMeta.title)}</b><small dir="ltr">${escapeHTML(activeMeta.en || "")}</small></div>
      </div>`;
  }

  /* =========================================================
     4) خطة المذاكرة داخل المادة
     ========================================================= */
  function lecLabel(id) { return `م${id}`; }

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

  function renderPlan() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    $("#courseHero").innerHTML = `
      <span class="eyebrow">${C.hero.eyebrow}</span>
      <h1>${C.hero.title}</h1>
      <p>${C.hero.desc}</p>
      <div class="scope">${(C.hero.chips || []).map((ch) => `<span class="chip ${ch.type}">${ch.text}</span>`).join("")}</div>`;

    renderStats();
    const total = C.plan.reduce((s, p) => s + p.time, 0);
    const left = C.plan.filter((p) => !st.plan.has(p.id)).reduce((s, p) => s + p.time, 0);
    $("#planTime").textContent = left
      ? `⏱ فاضلك حوالي ${fmtTime(left)} من ${fmtTime(total)}`
      : "🎉 خلصت خطة المادة كلها!";
    const firstTodo = C.plan.find((p) => !st.plan.has(p.id));

    $("#plan").innerHTML =
      C.plan.map((p, i) => {
        const done = st.plan.has(p.id);
        const current = firstTodo && firstTodo.id === p.id;
        const target = `#c/${C.id}/${p.go.replace(/^#/, "")}`;
        return `
        <li class="layer hz-${p.hz} ${done ? "done" : ""} ${current ? "current" : ""}">
          <div class="hz-code">${p.hz}</div>
          <div class="layer-body">
            <div class="layer-top"><span class="step">الخطوة ${i + 1}</span><span class="time">⏱ ${p.time} د</span>${current ? '<span class="now">انت هنا 👈</span>' : ""}</div>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <div class="layer-actions">
              <a class="btn sm primary" href="${target}">ابدأ ←</a>
              <button class="btn sm ${done ? "ok" : "ghost"}" data-done="${p.id}">${done ? "✓ خلصتها" : "علّم إنها خلصت"}</button>
            </div>
          </div>
        </li>`;
      }).join("") +
      `<li class="layer bedrock ${st.plan.size === C.plan.length ? "reached" : ""}">
        <div class="hz-code">🪨</div>
        <div class="layer-body"><h3>${st.plan.size === C.plan.length ? C.bedrock.done : C.bedrock.todo}</h3></div>
      </li>`;
  }

  function fmtTime(m) {
    const h = Math.floor(m / 60), r = m % 60;
    if (!h) return `${r} دقيقة`;
    return `${h} س${r ? " و " + r + " د" : ""}`;
  }

  $("#plan").addEventListener("click", (e) => {
    const b = e.target.closest("[data-done]");
    if (!b || !activeCourse) return;
    const st = getProgress(activeCourse.id, activeCourse.defaultLecture);
    const id = b.dataset.done;
    if (st.plan.has(id)) st.plan.delete(id);
    else {
      st.plan.add(id);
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

  /* =========================================================
     5) الملخصات + نطق المصطلحات + الطباعة
     ========================================================= */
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

  function renderSummary() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    if (!C.lectures.some((l) => l.id === st.lecture)) st.lecture = C.lectures[0].id;
    st.save.lecture();

    $("#lecTabs").innerHTML = C.lectures.map((l) => `
      <button role="tab" class="${l.id === st.lecture ? "active" : ""}" data-lec="${l.id}" aria-selected="${l.id === st.lecture}">
        <b>${l.title}</b><small class="${l.badgeType}">${l.badge}</small>
      </button>`).join("");

    const idx = C.lectures.findIndex((l) => l.id === st.lecture);
    const L = C.lectures[idx];
    const openIdx = pendingSectionOpen != null ? pendingSectionOpen : 0;
    pendingSectionOpen = null;

    $("#lecture").innerHTML = `
      <div class="lec-head ${L.badgeType}">
        <div><span class="chip ${L.badgeType}">${L.badgeType === "read" ? "📗" : "🎯"} ${L.badge}</span>
        <h2>${L.topic}</h2>
        <p>${L.note}</p></div>
        <div class="lec-actions">
          <button class="btn sm ghost" id="expandAll">⇕ افتح الكل</button>
          <button class="btn sm ghost" id="printLec">🖨️ طباعة</button>
          <a class="btn sm primary" href="#c/${C.id}/quiz/${L.id}">✍️ اختبر نفسك في ${lecLabel(L.id)}</a>
        </div>
      </div>
      <div class="sections">
        ${L.sections.map((s, i) => `
          <details class="sec" ${i === openIdx ? "open" : ""}>
            <summary><span class="sec-n">${i + 1}</span><span class="sec-t">${s.title}</span><span class="chev">⌄</span></summary>
            <div class="sec-body">${s.html}</div>
          </details>`).join("")}
      </div>
      <div class="lec-nav">
        ${idx > 0 ? `<a class="btn ghost" href="#c/${C.id}/summary/${C.lectures[idx - 1].id}">→ ${C.lectures[idx - 1].title}</a>` : "<span></span>"}
        ${idx + 1 < C.lectures.length ? `<a class="btn ghost" href="#c/${C.id}/summary/${C.lectures[idx + 1].id}">${C.lectures[idx + 1].title} ←</a>` : `<a class="btn primary" href="#c/${C.id}/cards">🃏 روح للكروت ←</a>`}
      </div>`;

    attachSummarySpeakers($("#lecture"));

    $("#expandAll").addEventListener("click", (e) => {
      const all = $$("#lecture details");
      const open = all.some((d) => !d.open);
      all.forEach((d) => (d.open = open));
      e.target.textContent = open ? "⇕ اقفل الكل" : "⇕ افتح الكل";
    });

    $("#printLec").addEventListener("click", () => {
      const all = $$("#lecture details");
      const prev = all.map((d) => d.open);
      all.forEach((d) => (d.open = true));
      const restore = () => { all.forEach((d, i) => (d.open = prev[i])); window.removeEventListener("afterprint", restore); };
      window.addEventListener("afterprint", restore);
      window.print();
    });
  }

  $("#lecTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lec]");
    if (!b || !activeCourse) return;
    location.hash = `#c/${activeCourse.id}/summary/${b.dataset.lec}`;
  });

  /* =========================================================
     6) الكروت (Flashcards + Audio + Swipe)
     ========================================================= */
  const cards = { filter: "all", deck: [], i: 0, flipped: false };

  function cardFilterList(C) {
    return [
      { id: "all", label: "الكل" },
      ...C.lectures.map((l) => ({ id: String(l.id), label: l.badgeType === "read" ? `م${l.id} (قراءة)` : `م${l.id}` })),
      { id: "todo", label: "📌 اللي لسه مش حافظها" }
    ];
  }

  function buildDeck(doShuffle = false) {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    let d = C.cards.map((c, idx) => ({ ...c, idx }));
    if (cards.filter === "todo") d = d.filter((c) => !st.known.has(c.idx));
    else if (cards.filter !== "all") d = d.filter((c) => String(c.l) === cards.filter);
    cards.deck = doShuffle ? shuffle(d) : d;
    cards.i = 0;
  }

  function renderCardFilters() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    $("#cardFilters").innerHTML = cardFilterList(C).map((f) => {
      let n;
      if (f.id === "all") n = C.cards.length;
      else if (f.id === "todo") n = C.cards.length - st.known.size;
      else n = C.cards.filter((c) => String(c.l) === f.id).length;
      return `<button class="fchip ${cards.filter === f.id ? "active" : ""}" data-f="${f.id}">${f.label} <small>${n}</small></button>`;
    }).join("");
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
    const scope = cards.filter === "all" || cards.filter === "todo"
      ? C.cards.map((_, i) => i)
      : C.cards.map((c, i) => (String(c.l) === cards.filter ? i : -1)).filter((i) => i >= 0);
    const knownInScope = scope.filter((i) => st.known.has(i)).length;
    $("#deckKnown").textContent = `✓ ${knownInScope} / ${scope.length} حافظهم`;
    $("#deckBar").style.width = (scope.length ? (knownInScope / scope.length) * 100 : 0) + "%";

    if (!cards.deck.length) {
      flash.hidden = true; empty.hidden = false;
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
    const tag = `${lecLabel(c.l)}${st.known.has(c.idx) ? " • ✓ حافظها" : ""}`;
    $("#cardTag").textContent = tag;
    $("#cardTag2").textContent = tag;
    $("#cardFront").textContent = c.f;
    $("#cardBack").textContent = c.b;
    $("#deckCount").textContent = `${cards.i + 1} / ${cards.deck.length}`;
    const enTerm = extractEnglish(c.f);
    $("#cardSpeak").hidden = !enTerm;
    $("#cardSpeak").dataset.term = enTerm;
  }

  function flip() { cards.flipped = !cards.flipped; $("#flash").classList.toggle("flipped", cards.flipped); }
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
  function markCard(known) {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const c = cards.deck[cards.i];
    if (!c) return;
    if (known) st.known.add(c.idx); else st.known.delete(c.idx);
    st.save.known();
    if (cards.filter === "todo" && known) {
      cards.deck.splice(cards.i, 1);
      if (cards.i >= cards.deck.length) cards.i = 0;
      renderCardFilters();
      animateCard("out-next");
      if (!cards.deck.length) { confetti(); toast("🎉 حفظت كل الكروت!"); }
      return;
    }
    if (known && st.known.size === C.cards.length) { confetti(); toast("🎉 حفظت كل الكروت!"); }
    else toast(known ? "✓ تمام، اتسجلت إنك حافظها" : "↻ ماشي، هترجعلك تاني");
    renderCardFilters();
    if (!known) {
      const [card] = cards.deck.splice(cards.i, 1);
      cards.deck.splice(Math.min(cards.i + 3, cards.deck.length), 0, card);
      animateCard("out-next");
    } else nextCard(1);
  }

  $("#cardFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    cards.filter = b.dataset.f;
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
  $("#knowCard").addEventListener("click", () => markCard(true));
  $("#againCard").addEventListener("click", () => markCard(false));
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
     7) الاختبار + وضع اللجنة (Timer) + مشاركة النتيجة
     ========================================================= */
  const quiz = { scope: "exam", count: 15, list: [], i: 0, score: 0, wrongNow: [], answered: false, timerId: null, secsLeft: 0 };
  const COUNTS = [10, 15, 25, 0];

  function allScopes(C) {
    return [
      ...(C.quizScopes || [{ id: "all", label: "📚 كل الأسئلة", sub: "شامل", filter: () => true }]),
      { id: "wrong", label: "📌 أخطائي", sub: "الأسئلة اللي غلطت فيها" }
    ];
  }

  function scopePool(C, scopeId) {
    const st = getProgress(C.id, C.defaultLecture);
    const all = C.questions.map((q, idx) => ({ ...q, idx }));
    if (scopeId === "wrong") return all.filter((q) => st.wrong.has(q.idx));
    const found = (C.quizScopes || []).find((s) => s.id === scopeId);
    if (found && found.filter) return all.filter(found.filter);
    return all;
  }

  function renderSetup() {
    const C = activeCourse;
    const st = getProgress(C.id, C.defaultLecture);
    const scopes = allScopes(C);
    if (!scopes.some((s) => s.id === quiz.scope)) quiz.scope = scopes[0].id;
    $("#scopeChoice").innerHTML = scopes.map((s) => {
      const n = scopePool(C, s.id).length;
      const best = st.best[s.id] != null && s.id !== "wrong" ? `<em>🏆 ${st.best[s.id]}%</em>` : "";
      return `<button class="opt-card ${quiz.scope === s.id ? "active" : ""}" data-scope="${s.id}" ${n ? "" : "disabled"}>
        <b>${s.label}</b><small>${s.sub} • ${n} سؤال</small>${best}</button>`;
    }).join("");
    $("#countChoice").innerHTML = COUNTS.map((c) =>
      `<button class="fchip ${quiz.count === c ? "active" : ""}" data-count="${c}">${c || "الكل"}</button>`).join("");
  }

  function presetQuiz(arg) {
    showQuizPane("setup");
    if (activeCourse && allScopes(activeCourse).some((s) => s.id === arg)) quiz.scope = arg;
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

  $("#scopeChoice").addEventListener("click", (e) => {
    const b = e.target.closest("[data-scope]"); if (!b) return;
    quiz.scope = b.dataset.scope;
    renderSetup();
  });
  $("#countChoice").addEventListener("click", (e) => {
    const b = e.target.closest("[data-count]"); if (!b) return;
    quiz.count = +b.dataset.count;
    renderSetup();
  });

  function startQuiz() {
    const C = activeCourse;
    let pool = shuffle(scopePool(C, quiz.scope));
    if (!pool.length) { toast("مفيش أسئلة هنا 👌"); return; }
    if (quiz.count) pool = pool.slice(0, quiz.count);
    quiz.list = pool.map((q) => {
      const isTF = q.o === C.tf;
      const order = isTF ? [0, 1] : shuffle(q.o.map((_, i) => i));
      return { ...q, isTF, order };
    });
    quiz.i = 0; quiz.score = 0; quiz.wrongNow = [];
    stopQuizTimer();
    const timed = $("#timerToggle").checked;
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
    $("#qTag").textContent = `${lecLabel(q.l)}${q.isTF ? " • صح ولا غلط" : ""}`;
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
      if (quiz.scope === "wrong") st.wrong.delete(q.idx);
    } else {
      quiz.wrongNow.push({ q, chosen: oi });
      st.wrong.add(q.idx);
      $(".q-card").classList.add("shake");
      setTimeout(() => $(".q-card").classList.remove("shake"), 400);
    }
    st.save.wrong();
    $("#qScore").textContent = `✓ ${quiz.score}`;
    const ex = $("#qExplain");
    ex.hidden = false;
    ex.className = "explain " + (ok ? "good" : "bad");
    ex.innerHTML = `<b>${ok ? "✓ إجابة صح! " : "✗ مش دي. "}</b>${escapeHTML(q.e)}`;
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
          <span class="tag">${lecLabel(q.l)}</span>
          <p class="wl-q">${escapeHTML(q.q)}</p>
          <p class="wl-a bad">✗ إجابتك: ${escapeHTML(q.o[chosen])}</p>
          <p class="wl-a good">✓ الصح: ${escapeHTML(q.o[q.a])}</p>
          <p class="wl-e">💡 ${escapeHTML(q.e)}</p>
        </div>`).join("")}` : "";
  }

  $("#startQuiz").addEventListener("click", startQuiz);
  $("#quitQuiz").addEventListener("click", () => {
    if (quiz.i > 0 && !confirm("هتخرج من الاختبار؟")) return;
    stopQuizTimer();
    showQuizPane("setup");
    renderSetup();
  });
  $("#retryQuiz").addEventListener("click", () => { showQuizPane("setup"); renderSetup(); });
  $("#reviewWrong").addEventListener("click", () => { quiz.scope = "wrong"; quiz.count = 0; startQuiz(); });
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

  /* =========================================================
     8) الكبسولة (الأرقام الذهبية + أدوات المادة + طباعة PDF)
     ========================================================= */
  function renderCapsule() {
    const C = activeCourse;
    if (!C) return;
    $("#capsuleNote").innerHTML = C.capsuleNote || "أهم الأرقام والشروط والحدود في المادة.";
    const toolsWrap = $("#courseTools");
    if (activeMeta && activeMeta.tools && activeMeta.tools.length) {
      toolsWrap.hidden = false;
      SWLab.mount(toolsWrap, activeMeta.tools);
    } else {
      toolsWrap.hidden = true;
      toolsWrap.innerHTML = "";
    }
    $("#golden").innerHTML = (C.golden || []).map((g) => `
      <div class="gcard">
        <h3>${g.title}</h3>
        <div class="grows">
          ${g.rows.map(([n, t]) => `<div class="grow"><span class="gnum">${n}</span><span class="gtxt">${t}</span></div>`).join("")}
        </div>
      </div>`).join("");
  }

  $("#printCapsule").addEventListener("click", () => window.print());

  /* ---------- تشغيل Service Worker للأوفلاين ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  /* ---------- تشغيل ---------- */
  route();
})();
