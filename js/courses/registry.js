/* =========================================================
   قسم الأراضي والمياه — فهرس المواد ومحمل الملفات
   لإضافة مادة جديدة:
   1) أنشئ ملفها داخل js/courses/<id>.js واستدعِ SW.registerCourse(...)
   2) أضف بياناتها المختصرة هنا داخل SW.REGISTRY
   ========================================================= */
(() => {
  "use strict";

  const courses = Object.create(null);
  const inflight = Object.create(null);

  const DEPT = {
    name: "قسم الأراضي والمياه",
    shortName: "الأراضي والمياه",
    subtitle: "منصة مذاكرة تفاعلية لطلبة القسم — ملخصات منظمة، كروت حفظ بالصوت، اختبارات، ومختبر تفاعلي."
  };

  /**
   * فهرس مواد القسم
   * جاهز لإضافة أي عدد من المواد بدون تعديل كود المنصة.
   */
  const REGISTRY = [
    {
      id: "soil-taxonomy",
      title: "تقسيم الأراضي",
      en: "Soil Taxonomy",
      icon: "🪨",
      category: "أراضي",
      accent: "#b84a27",
      accentDark: "#e06d44",
      badge: "متاح الآن",
      description: "تطور علم تقسيم الأراضي، الآفاق التشخيصية السطحية وتحت السطحية، المظاهر التشخيصية، النطاقات الرطوبية والحرارية، ورتب الأراضي العالمية.",
      file: "js/courses/soil-taxonomy.js",
      stats: { lectures: 3, cards: 95, questions: 112, golden: 61 },
      tools: ["argillic", "thermal"],
      ready: true
    }
  ];

  function registerCourse(data) {
    if (!data || !data.id) return;
    courses[data.id] = data;
  }

  function getMeta(id) {
    return REGISTRY.find((c) => c.id === id) || null;
  }

  function loadCourse(id) {
    if (courses[id]) return Promise.resolve(courses[id]);
    const meta = getMeta(id);
    if (!meta || !meta.ready || !meta.file) {
      return Promise.reject(new Error("المادة غير متاحة حالياً: " + id));
    }
    if (inflight[id]) return inflight[id];

    inflight[id] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = meta.file;
      s.async = true;
      s.onload = () => {
        delete inflight[id];
        if (courses[id]) resolve(courses[id]);
        else reject(new Error("تعذر تسجيل بيانات المادة: " + id));
      };
      s.onerror = () => {
        delete inflight[id];
        reject(new Error("فشل تحميل ملف المادة: " + meta.file));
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
    courses,
    registerCourse,
    getMeta,
    loadCourse,
    loadAllReady
  };
})();
