/* =========================================================
   قسم الأراضي والمياه — فهرس المقررات ومحمل الملفات
   لإضافة مقرر جديد:
   1) أنشئ ملفه داخل js/courses/<id>.js واستدعِ SW.registerCourse(...)
   2) أضف بياناته المختصرة هنا داخل SW.REGISTRY
   ========================================================= */
(() => {
  "use strict";

  const courses = Object.create(null);
  const inflight = Object.create(null);

  const DEPT = {
    name: "قسم الأراضي والمياه",
    shortName: "الأراضي والمياه",
    subtitle: "مرجع تفاعلي شامل لطلبة القسم — ملخصات، مقارنات، فلاش كارد، امتحانات سابقة، العملي، والشفوي."
  };

  // تحويل أي روابط قديمة للاسم الجديد للمقرر
  const ALIASES = {
    "soil-taxonomy": "soil-survey"
  };

  const REGISTRY = [
    {
      id: "soil-survey",
      title: "حصر وتصنيف وتقييم الأراضي",
      en: "Soil Survey, Classification & Land Evaluation",
      icon: "🗺️",
      category: "الأراضي والتصنيف",
      accent: "#059669",
      accentDark: "#10b981",
      status: "مكتمل ✅ • 10 محاضرات + 9 سكاشن + 6 امتحانات فاينال",
      description: "المنهج الكامل (417 / 318 أرض): 10 محاضرات (حصر الأراضي + التصنيف والتقييم والتدهور)، 9 سكاشن عملي بصور 15 جهازاً معملياً، شفوي المحاضرات والسكاشن، و107 أسئلة من 6 امتحانات فاينال سابقة (2021–2026) بتحليل التكرار الذكي.",
      file: "js/courses/soil-survey.js",
      stats: { lectures: 10, sections: 9, cards: 162, questions: 165, golden: 97, exams: 6 },
      tools: ["storie", "riquier", "argillic", "thermal"],
      ready: true
    }
  ];

  function resolveId(id) {
    return ALIASES[id] || id;
  }

  function registerCourse(data) {
    if (!data || !data.id) return;
    courses[data.id] = data;
  }

  function getMeta(rawId) {
    const id = resolveId(rawId);
    return REGISTRY.find((c) => c.id === id) || null;
  }

  function loadCourse(rawId) {
    const id = resolveId(rawId);
    if (courses[id]) return Promise.resolve(courses[id]);
    const meta = getMeta(id);
    if (!meta || !meta.ready || !meta.file) {
      return Promise.reject(new Error("المقرر غير متاح حالياً: " + id));
    }
    if (inflight[id]) return inflight[id];

    inflight[id] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = meta.file;
      s.async = true;
      s.onload = () => {
        delete inflight[id];
        if (courses[id]) resolve(courses[id]);
        else reject(new Error("تعذر تسجيل بيانات المقرر: " + id));
      };
      s.onerror = () => {
        delete inflight[id];
        reject(new Error("فشل تحميل ملف المقرر: " + meta.file));
      };
      document.head.appendChild(s);
    });
    return inflight[id];
  }

  function loadAllReady() {
    return Promise.all(
      REGISTRY.filter((c) => c.ready).map((c) => loadCourse(c.id).catch(() => null))
    ).then((list) => list.filter(Boolean));
  }

  window.SW = {
    DEPT,
    REGISTRY,
    ALIASES,
    courses,
    resolveId,
    registerCourse,
    getMeta,
    loadCourse,
    loadAllReady
  };
})();
