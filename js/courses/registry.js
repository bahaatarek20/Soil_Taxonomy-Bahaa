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
      category: "حصر وتصنيف وتقييم الأراضي",
      accent: "#059669",
      accentDark: "#10b981",
      status: "مكتمل ✅",
      statsRow: [
        { i: "📖", t: "١٠ محاضرات" },
        { i: "🧪", t: "٩ سكاشن" },
        { i: "📝", t: "٦ فاينالات" }
      ],
      exams: [
        {
          title: "🎯 امتحان بكرة: عملي + شفوي",
          kind: "عملي + شفوي",
          date: "الأحد ٦ ديسمبر ٢٠٢٦ • ٨:٣٠ صباحاً",
          when: "2026-12-06T08:30:00+02:00",
          note: "المطلوب السكاشن بس (٩ سكاشن). ذاكرهم بالترتيب من س١ لس٩: اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه. المحاضرات النظرية موجودة تحت عادي لو حبيت تراجع، بس مش مطلوبة في امتحان بكرة.",
          links: [
            { label: "س١", go: "summary/s1" }, { label: "س٢", go: "summary/s2" }, { label: "س٣", go: "summary/s3" },
            { label: "س٤", go: "summary/s4" }, { label: "س٥", go: "summary/s5" }, { label: "س٦", go: "summary/s6" },
            { label: "س٧", go: "summary/s7" }, { label: "س٨", go: "summary/s8" }, { label: "س٩", go: "summary/s9" }
          ],
          card: "🎯 امتحان بكرة عملي وشفوي • الأحد ٦ ديسمبر • ٨:٣٠ ص",
          plan: [
            { id: "es1", hz: "س١", title: "س١: الخرائط وخطوط الكنتور ومساقط الخرائط", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s1" },
            { id: "es2", hz: "س٢", title: "س٢: الصور الجوية وطرق تفسيرها الأربع", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s2" },
            { id: "es3", hz: "س٣", title: "س٣: الاستشعار عن بعد والأقمار الصناعية ونماذج الارتفاعات (DEM)", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s3" },
            { id: "es4", hz: "س٤", title: "س٤: الدراسات الحقلية والمعملية", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s4" },
            { id: "es5", hz: "س٥", title: "س٥: نظم توصيف التربة والوحدات الخريطية والأطوار (Soil Systematics)", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s5" },
            { id: "es6", hz: "س٦", title: "س٦: تقييم الأراضي طبقاً لدليل ستوري (Storie Index)", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s6" },
            { id: "es7", hz: "س٧", title: "س٧: القدرة الإنتاجية (USDA)، صلاحية الأراضي (FAO)، ونظام ريكييه (Riquier)", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s7" },
            { id: "es8", hz: "س٨", title: "س٨: الآفاق التشخيصية السطحية وتحت السطحية ورتب الأراضي", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s8" },
            { id: "es9", hz: "س٩", title: "س٩: النطاقات الحرارية والرطوبية ومفاتيح التقسيم (Keys to Soil Taxonomy)", desc: "اقرأ ملخص السكشن، وبعده جرّب كويز العملي عليه.", go: "summary/s9" }
          ],
          planRest: "📚 خطة الفاينال (المحاضرات وباقي الخطوات) — بترجع هي الأساسية بعد امتحان بكرة",
          expires: "2026-12-06T14:00:00+02:00"
        }
      ],
      description: "المنهج الكامل (417 / 318 أرض): 10 محاضرات (حصر الأراضي + التصنيف والتقييم والتدهور)، 9 سكاشن عملية بتطبيقاتها المحلولة، شفوي المحاضرات والسكاشن، و115 سؤال من 9 امتحانات فاينال سابقة (2021–2026) بتحليل التكرار الذكي.",
      hasLab: false,
      file: "js/courses/soil-survey.js",
      stats: { lectures: 10, sections: 9, cards: 162, questions: 165, golden: 97, exams: 6 },
      tools: ["storie", "riquier", "argillic", "thermal"],
      ready: true
    },
    {
      id: "irrigation",
      title: "إدارة الري والصرف",
      en: "Irrigation & Drainage Management",
      icon: "💧",
      category: "إدارة الري والصرف",
      accent: "#0284c7",
      accentDark: "#38bdf8",
      status: "مكتمل ✅",
      statsRow: [
        { i: "✍️", t: "عملي: ١٥ موديل" },
        { i: "🗣", t: "شفوي: ١٥ موديل" }
      ],
      exams: [
        {
          title: "🎯 علينا امتحان عملي",
          kind: "عملي",
          date: "الاثنين ٧ ديسمبر ٢٠٢٦ • ٨:٣٠ صباحاً",
          when: "2026-12-07T08:30:00+02:00",
          note: "على موديلات السكاشن الـ ١٥. جرّب كويز العملي وشوف مستواك.",
          links: [{ go: "quiz", label: "كويز العملي" }],
          card: "🎯 امتحان عملي يوم الاثنين ٧ ديسمبر • على السكاشن الـ ١٥ موديل",
          plan: ["r1", "r2", "r3"],
          planRest: "🎙️ خطوات الشفوي والكروت — بترجع أساسية بعد العملي",
          expires: "2026-12-07T14:00:00+02:00"
        },
        {
          title: "🎯 علينا امتحان شفوي",
          kind: "شفوي",
          date: "الاثنين ١٤ ديسمبر ٢٠٢٦",
          when: "2026-12-14T00:00:00+02:00",
          note: "على موديلات الشفوي الـ ١٥ (محاضرات ١–٥).",
          links: [{ go: "oral", label: "بنك الشفوي" }],
          card: "🎯 امتحان شفوي يوم الاثنين ١٤ ديسمبر • على محاضرات ١–٥",
          plan: ["r4", "r6"],
          planRest: "🧪 خطوات العملي وكروت الأجهزة",
          expires: "2026-12-14T14:00:00+02:00"
        }
      ],
      description: "د/ علي النجار: بنك أسئلة العملي (١٥ موديلاً: اختيار من متعدد + مسائل + أسماء النماذج) وبنك الشفوي لمحاضرات ١–٥ (١٥ موديلاً: مصطلحات + صح/خطأ)، منقولة حرفياً وبنفس ترتيب الموديلات. وكروت حفظ: الأجهزة الـ ٣٥ بالصور + أسئلة الشفوي الـ ١٥٠.",
      hasLab: false,
      file: "js/courses/irrigation.js",
      stats: { practicalModels: 15, mcq: 60, masail: 30, oralModels: 15, oralItems: 150, apparatus: 35 },
      tools: [],
      ready: true
    },
    {
      id: "pollution",
      title: "تلوث البيئة",
      en: "Environmental Pollution",
      icon: "☣️",
      category: "تلوث البيئة",
      accent: "#d97706",
      accentDark: "#f59e0b",
      status: "شرح + بنك الشفوي ✅",
      statsRow: [
        { i: "📖", t: "٦ محاضرات" },
        { i: "🗣", t: "٥٧ سؤال شفوي" },
        { i: "✅", t: "٤٨ صح وخطأ" }
      ],
      exams: [
        {
          title: "🎯 علينا امتحان شفوي على المحاضرات كلها",
          kind: "شفوي",
          date: "الثلاثاء ٨ ديسمبر ٢٠٢٦",
          when: "2026-12-08T00:00:00+02:00",
          note: "راجع الملخصات وجداول المقارنة وبنك الشفوي.",
          links: [{ go: "summary", label: "الملخصات" }, { go: "oral", label: "بنك الشفوي" }],
          card: "🎯 امتحان شفوي يوم الثلاثاء ٨ ديسمبر • على المحاضرات كلها",
          plan: ["r1", "r3", "r5"],
          planRest: "➕ مراجعة إضافية: المقارنات واختبارات صح/خطأ",
          expires: "2026-12-08T14:00:00+02:00"
        }
      ],
      description: "شرح وملخصات المحاضرات الست + ٦ جداول مقارنة + بنك الشفوي (57 سؤال شفوي بإجابات نموذجية موسومة بمصدرها) + 48 سؤال صح/خطأ بسكوب لكل محاضرة. الجزء العملي يُضاف لاحقاً.",
      hasLab: false,
      file: "js/courses/pollution.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "chem-min",
      title: "كيمياء ومعادن",
      en: "Soil Chemistry & Minerals",
      icon: "🧪",
      category: "كيمياء ومعادن",
      bare: true,
      accent: "#7c3aed",
      accentDark: "#a78bfa",
      status: "جزء كيميا • ميدتيرم",
      statsRow: [
        { i: "📖", t: "٣ محاضرات" },
        { i: "🃏", t: "٦٥ كارت" },
        { i: "✅", t: "٥٨ سؤال" }
      ],
      exams: [
        {
          title: "🎯 علينا امتحان ميدتيرم كيمياء ومعادن بكرة",
          kind: "ميدتيرم",
          date: "الأحد ٦ ديسمبر ٢٠٢٦ • ١٢:٠٠ ظهراً",
          when: "2026-12-06T12:00:00+02:00",
          endsAt: "2026-12-06T12:50:00+02:00",
          note: "على المحاضرات الثلاث م١ م٢ م٣. اقرأ الملخصات، وبعدها الكروت والاختبار.",
          links: [{ go: "summary", label: "الملخصات" }, { go: "cards", label: "الكروت" }, { go: "quiz", label: "الاختبار" }],
          card: "🎯 ميدتيرم بكرة الأحد ٦ ديسمبر • ١٢:٠٠ ظهراً • م١ م٢ م٣",
          plan: ["r1", "r3", "r4"],
          planRest: "📊 مراجعة إضافية: المقارنات",
          expires: "2026-12-06T23:59:00+02:00"
        }
      ],
      description: "جزء كيميا من المقرر: ملخصات م١ م٢ م٣ وجداول مقارنة وكروت وأسئلة.",
      hasLab: false,
      file: "js/courses/chem-min.js",
      stats: { cards: 65, questions: 58 },
      tools: [],
      ready: true
    },
    {
      id: "statistics",
      title: "إحصاء",
      en: "Statistics",
      icon: "📊",
      category: "إحصاء",
      group: "مقررات الفرقة الأولى والثانية",
      bare: true,
      accent: "#0d9488",
      accentDark: "#2dd4bf",
      status: "مكتمل ✅",
      statsRow: [
        { i: "🗣", t: "شفوي: السبت ١٢ ديسمبر" },
        { i: "✍️", t: "عملي: ١٣ أو ١٤ ديسمبر" }
      ],
      exams: [
        {
          title: "🎯 امتحان شفوي إحصاء يوم السبت ١٢ ديسمبر",
          kind: "شفوي",
          dates: [
            "السبت ١٢ ديسمبر ٢٠٢٦",
            "سريال ١–٢٥٠: ٩:٣٠–١١",
            "٢٥١–٥٠٠: ١١–١٢:٣٠",
            "٥٠١–٧٧٠: ١–٣"
          ],
          date: "السبت ١٢ ديسمبر ٢٠٢٦ • ١–٢٥٠ من ٩:٣٠ لـ ١١ • ٢٥١–٥٠٠ من ١١ لـ ١٢:٣٠ • ٥٠١–٧٧٠ من ١ لـ ٣",
          when: "2026-12-12T09:30:00+02:00",
          note: "الشفوي على كل فصول المنهج، وتسليم الشيت يوم الشفوي. العملي زي ما اتعلن: الأحد ١٣ ديسمبر في مدرج حفناوي، والاتنين ١٤ ديسمبر في مدرج ٥، وبيغطي: المتغيرات العشوائية، حدود الثقة، اختبارات الفروض، تحليل التباين، الارتباط والانحدار.",
          links: [],
          card: "🎯 شفوي السبت ١٢ ديسمبر • ٣ مجموعات حسب السريال • عملي ١٣ أو ١٤ ديسمبر",
          expires: "2026-12-12T23:59:00+02:00"
        },
        {
          title: "🎯 امتحان عملي إحصاء",
          kind: "عملي",
          date: "الأحد ١٣ ديسمبر ٢٠٢٦ • مدرج حفناوي",
          when: "2026-12-13T09:00:00+02:00",
          note: "زي ما اتعلن: نفس ميعاد ومكان المحاضرات. العملي على: المتغيرات العشوائية، حدود الثقة، اختبارات الفروض، تحليل التباين، الارتباط والانحدار.",
          links: [],
          card: "🎯 عملي الأحد ١٣ ديسمبر • مدرج حفناوي",
          expires: "2026-12-13T23:59:00+02:00"
        },
        {
          title: "🎯 امتحان عملي إحصاء",
          kind: "عملي",
          date: "الاتنين ١٤ ديسمبر ٢٠٢٦ • مدرج ٥",
          when: "2026-12-14T09:00:00+02:00",
          note: "زي ما اتعلن: نفس ميعاد ومكان المحاضرات. العملي على: المتغيرات العشوائية، حدود الثقة، اختبارات الفروض، تحليل التباين، الارتباط والانحدار.",
          links: [],
          card: "🎯 عملي الاتنين ١٤ ديسمبر • مدرج ٥",
          expires: "2026-12-14T23:59:00+02:00"
        }
      ],
      description: "إحصاء (الفرقة الأولى والثانية): المواعيد معلنة — الشفوي السبت ١٢ ديسمبر على ٣ مجموعات حسب السريال، والعملي الأحد ١٣ في مدرج حفناوي أو الاتنين ١٤ في مدرج ٥. النظري والعملي نزلوا كاملين: ملخصات م١–م١١، قوانين السكاشن س١–س٩، شفوي وأسئلة.",
      hasLab: false,
      file: "js/courses/statistics.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "maintenance",
      title: "صيانة",
      en: "Soil Conservation",
      icon: "📘",
      category: "صيانة",
      bare: true,
      accent: "#b45309",
      accentDark: "#f59e0b",
      status: "المحاضرة الأخيرة + السكاشن ✅",
      statsRow: [
        { i: "🗣", t: "شفوي: المحاضرة الأخيرة" },
        { i: "📅", t: "الخميس ١٠ ديسمبر" }
      ],
      exams: [
        {
          title: "🎯 امتحان صيانة: شفوي + عملي",
          kind: "شفوي + عملي",
          date: "الخميس ١٠ ديسمبر ٢٠٢٦ • ٩:٣٠ صباحاً",
          when: "2026-12-10T09:30:00+02:00",
          note: "الشفوي على المحاضرة الأخيرة بس (تصحر التربة وطرق التحكم في انجراف التربة)، والعملي على كل السكاشن (٧ سكاشن نازلة).",
          links: [{ label: "المحاضرة الأخيرة", go: "summary/l1" }],
          card: "🎯 صيانة • الخميس ١٠ ديسمبر • ٩:٣٠ ص • شفوي على المحاضرة الأخيرة",
          expires: "2026-12-10T23:59:00+02:00"
        }
      ],
      description: "صيانة: ملخص المحاضرة الأخيرة (تصحر التربة وطرق التحكم في انجراف التربة) زي الملف بالظبط. الشفوي على المحاضرة دي والعملي على كل السكاشن، وكلها نازلة (٧ سكاشن). الامتحان الخميس ١٠ ديسمبر ٩:٣٠ ص.",
      hasLab: false,
      file: "js/courses/maintenance.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "albaan",
      title: "ألبان",
      en: "Dairy",
      icon: "🥛",
      category: "ألبان",
      bare: true,
      accent: "#2563eb",
      accentDark: "#60a5fa",
      status: "السكاشن + النماذج ✅",
      statsRow: [
        { i: "🖼", t: "٥ نماذج: اسم + استخدام" },
        { i: "📅", t: "الثلاثاء ١٥ ديسمبر" }
      ],
      exams: [
        {
          title: "🎯 امتحان ألبان: شفوي + عملي",
          kind: "شفوي + عملي",
          date: "الثلاثاء ١٥ ديسمبر ٢٠٢٦ • شفوي ١١:٠٠–١:٠٠ + عملي ٢:٠٠ ظهراً",
          when: "2026-12-15T11:00:00+02:00",
          note: "العملي: أكمل، صح وغلط، اختيار من متعدد، وصورة تكتب اسمها واستخدامها (التركيز على ٥ أدوات وطرق).",
          links: [{ label: "النماذج الخمسة", go: "summary/n" }],
          card: "🎯 ألبان • الثلاثاء ١٥ ديسمبر • شفوي ١١–١ وعملي ٢ ظهراً",
          expires: "2026-12-15T23:59:00+02:00"
        }
      ],
      description: "ألبان (مقررات القسم): سكاشن ١–١٠ زي الملف، والنماذج الخمسة (لاكتوميتر، أنبوبة جربر، أسيدوميتر، العد بالأطباق، العد بالميكروسكوب) بالصور، وأسئلة العملي. الامتحان الثلاثاء ١٥ ديسمبر.",
      hasLab: false,
      file: "js/courses/albaan.js",
      stats: {},
      tools: [],
      ready: true
    }
  ];

  // امتحانات مواد مش على الموقع (أو أجزاء لسه مش مضافة) — صفوف نصية بس في «الامتحانات الجاية»
  const EXTRA_EXAMS = [
    { subject: "إصلاح", icon: "🌱", kind: "عملي + شفوي", date: "الاثنين ١٤ ديسمبر ٢٠٢٦ • ٨:٣٠ صباحاً", when: "2026-12-14T08:30:00+02:00", expires: "2026-12-14T23:59:00+02:00", accent: "#0f766e" },
    { subject: "تلوث البيئة", icon: "☣️", kind: "عملي", date: "الثلاثاء ١٥ ديسمبر ٢٠٢٦", when: "2026-12-15T00:00:00+02:00", expires: "2026-12-15T23:59:00+02:00", accent: "#d97706" }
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
    EXTRA_EXAMS,
    ALIASES,
    courses,
    resolveId,
    registerCourse,
    getMeta,
    loadCourse,
    loadAllReady
  };
})();
