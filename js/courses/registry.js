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
      id: "fertility",
      title: "خصوبة",
      en: "Soil Fertility & Plant Nutrition (ASS 418)",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 21v-7'/><path d='M12 14c0-4 3-7 7-7 0 4-3 7-7 7z'/><path d='M12 14c0-4-3-7-7-7 0 4 3 7 7 7z'/><path d='M6 21h12'/></svg>",
      category: "خصوبة",
      accent: "#7c3aed",
      accentDark: "#a78bfa",
      status: "سكاشن التربة (س١–س٦) نازلة ✅ — سكاشن النبات بعدها",
      statsRow: [
        { i: "🧪", t: "١٢ سكشن: تربة + نبات" },
        { i: "🇬🇧", t: "إنجليزي وعربي جنب بعض" },
        { i: "📝", t: "امتحان الأربع ١٦ ديسمبر" }
      ],
      exams: [
        {
          title: "🎯 امتحان خصوبة: نظري + عملي",
          kind: "نظري + عملي",
          date: "الأربع ١٦ ديسمبر ٢٠٢٦ • ١:٤٥ ظهراً",
          when: "2026-12-16T13:45:00+02:00",
          note: "امتحان نظري وعملي. راجع سكاشن التربة الستة (أخذ العينات، الاستخلاص و pH و EC، الفسفور، البوتاسيوم، الكالسيوم والماغنسيوم، الكلوريد) وبعدها سكاشن النبات. كل سكشن وراه كويز عليه.",
          links: [
            { label: "س١", go: "summary/f1" }
          ],
          card: "🎯 خصوبة: الأربع ١٦ ديسمبر • ١:٤٥ ظهراً • نظري + عملي",
          plan: ["f1"],
          planRest: "📚 باقي السكاشن بتنزل ورا بعضها بنفس الشكل.",
          expires: "2026-12-16T23:59:00+02:00"
        }
      ],
      description: "خصوبة (ASS 418 — Soil Fertility & Plant Nutrition): ١٢ سكشن عملي، ستة في تحليل التربة من ملفات د. هند أحمد سيد وستة في تحليل النبات من ملفات د. داليا علي. كل جملة إنجليزي وتحتها العربي، وكل مسألة محلولة في الاختبار التفاعلي.",
      hasLab: false,
      file: "js/courses/fertility.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "soil-survey",
      title: "حصر وتصنيف وتقييم الأراضي",
      en: "Soil Survey, Classification & Land Evaluation",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 3 3 5.5v15L9 18l6 3 6-2.5v-15L15 6z'/><path d='M9 3v15M15 6v15'/></svg>",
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
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2.7c0 0 6 6.4 6 10.4a6 6 0 0 1-12 0c0-4 6-10.4 6-10.4z'/><path d='M9.6 13.4a2.5 2.5 0 0 0 2.4 2.6'/></svg>",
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
      description: "د/ علي النجار: بنك أسئلة العملي (١٥ موديلاً: اختيار من متعدد + مسائل + أسماء النماذج) وبنك الشفوي لمحاضرات ١–٥ (١٥ موديلاً: مصطلحات + صح/خطأ)، بنفس ترتيب الموديلات. وكروت حفظ: الأجهزة الـ ٣٥ بالصور + أسئلة الشفوي الـ ١٥٠.",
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
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 20h18'/><path d='M5 20V10.5l4 2.3v-2.3l4 2.3V8h4v12'/><path d='M17 4.5h.01M20 2.8h.01'/></svg>",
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
      description: "شرح وملخصات المحاضرات الست + ٦ جداول مقارنة + بنك الشفوي (57 سؤال شفوي بإجاباتها موسومة بمصدرها) + 48 سؤال صح/خطأ بسكوب لكل محاضرة. الجزء العملي يُضاف لاحقاً.",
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
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9.5 3h5'/><path d='M10.5 3v13.4a2.5 2.5 0 0 0 5 0V3'/><path d='M10.5 11.5h5'/></svg>",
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
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 3v18h18'/><path d='M7.5 16.5v-4M12 16.5v-8M16.5 16.5v-5.5'/></svg>",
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
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M14.6 6.4a4.2 4.2 0 0 1-5.5 5.5L4.4 16.6a2 2 0 0 0 2.8 2.8l4.7-4.7a4.2 4.2 0 0 0 5.5-5.5l-2.5 2.5-2.6-.5-.5-2.6z'/></svg>",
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
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 3h6l1.5 3.4V20a1 1 0 0 1-1 1H8.5a1 1 0 0 1-1-1V6.4z'/><path d='M7.5 9.5h9'/></svg>",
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
    },
    {
      id: "islah",
      title: "إصلاح",
      en: "Land Reclamation",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 21v-6.6'/><path d='M12 14.4C12 10.9 9.5 8.4 6 8.4c0 3.5 2.5 6 6 6z'/><path d='M12 14.4c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6z'/></svg>",
      category: "إصلاح",
      accent: "#0f766e",
      accentDark: "#2dd4bf",
      status: "ملخصات + أسئلة + اختبارات",
      statsRow: [
        { i: "", t: "ملفات د. نهى م1 وم2 وم3" },
        { i: "", t: "الاثنين ١٤ ديسمبر ٨:٣٠" }
      ],
      exams: [
        {
          title: "امتحان إصلاح: عملي + شفوي",
          kind: "عملي + شفوي",
          date: "الاثنين ١٤ ديسمبر ٢٠٢٦ • ٨:٣٠ صباحاً",
          when: "2026-12-14T08:30:00+02:00",
          note: "راجع الملخصات وبنك الأسئلة والاختبارات.",
          links: [{ go: "summary", label: "الملخصات" }, { go: "oral", label: "بنك الأسئلة" }],
          card: "إصلاح • الاثنين ١٤ ديسمبر • ٨:٣٠ صباحاً",
          plan: ["i1", "i2", "i3"],
          planRest: "مراجعة إضافية: كروت الأسئلة",
          expires: "2026-12-14T23:59:00+02:00"
        }
      ],
      description: "إصلاح: ملخصات ملفات د. نهى (الأراضي الزراعية والمشروعات القومية، الصحراء والأراضي الرملية، الأراضي الجيرية) وبنك أسئلة وكروت واختبارات، كلها من ملفاتك وعليها اسم الملف والصفحة.",
      hasLab: false,
      file: "js/courses/islah.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "ecology",
      title: "أسس علم البيئة",
      en: "Principles of Ecology (307 ABT)",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 20c0-9 6.5-15 16-16 1 9.5-5 16-14 16z'/><path d='M4 20c2.6-4.1 6.2-7.6 10.6-10.2'/></svg>",
      category: "أسس علم البيئة",
      accent: "#15803d",
      accentDark: "#4ade80",
      status: "ملخصات + أسئلة + اختبارات",
      statsRow: [
        { i: "📖", t: "٣ ملفات" },
        { i: "🗣", t: "29 سؤال" },
        { i: "✅", t: "102 سؤال اختبار" }
      ],
      exams: [
        {
          title: "امتحان عملي أسس علم البيئة",
          kind: "عملي",
          date: "الخميس ١٠ ديسمبر ٢٠٢٦ • ١١:٠٠ صباحاً",
          when: "2026-12-10T11:00:00+02:00",
          note: "العملي بكرة الخميس ١٠ ديسمبر الساعة ١١:٠٠ صباحاً.",
          links: [{ go: "summary", label: "الملخصات" }, { go: "quiz", label: "الاختبار التفاعلي" }],
          card: "امتحان عملي أسس علم البيئة • الخميس ١٠ ديسمبر • ١١:٠٠ ص",
          plan: ["r1", "r3"],
          planRest: "باقي الخطة: بنك الأسئلة وكروت الأسئلة",
          expires: "2026-12-10T23:59:00+02:00"
        },
        {
          title: "امتحان ورقي أسس علم البيئة (د. شوقي)",
          kind: "ورقي",
          date: "الخميس ١٧ ديسمبر ٢٠٢٦",
          when: "2026-12-17T00:00:00+02:00",
          note: "راجع الملخصات وبنك الأسئلة والاختبارات.",
          links: [{ go: "summary", label: "الملخصات" }, { go: "oral", label: "بنك الأسئلة" }],
          card: "امتحان ورقي أسس علم البيئة • الخميس ١٧ ديسمبر",
          plan: ["r1", "r2", "r3"],
          planRest: "مراجعة إضافية: كروت الأسئلة",
          expires: "2026-12-17T23:59:00+02:00"
        }
      ],
      description: "أسس علم البيئة: ملخصات الإجهاد والجفاف والغدق والملوحة وفسيولوجيا التلوث، بنك أسئلة واختبارات، كلها من ملفات المحاضرات ومسمى بمصدرها. السكاشن تضاف لاحقاً.",
      hasLab: false,
      file: "js/courses/ecology.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "recycling",
      title: "تدوير",
      en: "Agricultural Waste Recycling (415)",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4.6 12a7.4 7.4 0 0 1 12.5-5.4L20 9.2'/><path d='M20 4.6v4.6h-4.6'/><path d='M19.4 12a7.4 7.4 0 0 1-12.5 5.4L4 14.8'/><path d='M4 19.4v-4.6h4.6'/></svg>",
      category: "تدوير",
      accent: "#0f766e",
      accentDark: "#2dd4bf",
      status: "ملخصات + أسئلة + اختبارات",
      statsRow: [
        { i: "📖", t: "٥ ملفات" },
        { i: "🗣", t: "41 سؤال" },
        { i: "✅", t: "144 سؤال اختبار" }
      ],
      exams: [
        {
          title: "امتحان عملي وشفوي تدوير",
          kind: "عملي + شفوي",
          date: "الخميس ١٧ ديسمبر ٢٠٢٦ • المعاد لسه ما اتحددش",
          when: "2026-12-17T00:00:00+02:00",
          note: "على السكاشن وملفات العملي. راجع الملخصات وبنك الأسئلة والاختبارات.",
          links: [{ go: "summary", label: "الملخصات" }, { go: "oral", label: "بنك الأسئلة" }],
          card: "امتحان تدوير • الخميس ١٧ ديسمبر • المعاد لسه ما اتحددش",
          plan: ["r1", "r2", "r3"],
          planRest: "مراجعة إضافية: كروت الأسئلة",
          expires: "2026-12-17T23:59:00+02:00"
        }
      ],
      description: "تدوير المخلفات الزراعية: ملخصات سكشن ١ و٢ و٣ والجلسات العملية والتمارين، بنك أسئلة واختبارات، كلها من ملفات المقرر ومسمى بمصدرها.",
      hasLab: false,
      file: "js/courses/recycling.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "remote",
      title: "الاستشعار عن بعد",
      en: "Remote Sensing in Agriculture (209 Soil)",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 10a7.3 7.3 0 0 0 10 10z'/><path d='M9 15l3-3'/><path d='M17 13a6 6 0 0 0-6-6'/><path d='M21 13A10 10 0 0 0 11 3'/></svg>",
      category: "الاستشعار عن بعد",
      accent: "#0369a1",
      accentDark: "#38bdf8",
      status: "ملخصات + أسئلة + اختبارات",
      statsRow: [
        { i: "", t: "13 محاضرة" },
        { i: "", t: "امتحان ورقي" }
      ],
      exams: [
        {
          title: "🛰 امتحان الاستشعار عن بعد (ورقي)",
          kind: "ورقي",
          date: "الثلاثاء ٨ ديسمبر ٢٠٢٦ • ٩:٠٠ صباحاً",
          when: "2026-12-08T09:00:00+02:00",
          note: "الامتحان خلص يوم الثلاثاء ٨ ديسمبر ٩ صباحاً — راجع الملخصات لو محتاج تراجع تاني.",
          links: [{ go: "summary", label: "الملخصات" }],
          card: "🛰 امتحان الاستشعار عن بعد • الثلاثاء ٨ ديسمبر ٩:٠٠ صباحاً (خلص)",
          expires: "2026-12-08T11:00:00+02:00"
        }
      ],
      description: "الاستشعار عن بعد: ملخصات محاضرات أ.د. إبراهيم يوسف من ملف المحاضرات، وبنك أسئلة وكروت واختبارات، وعلى كل سؤال رقم الصفحة. ملف السكاشن يضاف في جزء مستقل.",
      hasLab: false,
      file: "js/courses/remote.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "economics",
      title: "أساسيات اقتصاد",
      en: "Principles of Economics",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M22 7l-8.5 8.5-5-5L2 17'/><path d='M16 7h6v6'/></svg>",
      category: "أساسيات اقتصاد",
      accent: "#b45309",
      accentDark: "#fbbf24",
      status: "ملخصات + أسئلة + اختبارات",
      statsRow: [
        { i: "📖", t: "١٠ ملفات" },
        { i: "🗣", t: "36 سؤال" },
        { i: "✅", t: "200 سؤال اختبار" }
      ],
      exams: [
        {
          title: "امتحان عملي وشفوي أساسيات اقتصاد",
          kind: "عملي + شفوي",
          date: "الأحد ١٣ ديسمبر ١٢:٠٠ والثلاثاء ١٥ ديسمبر ٣:٠٠ عصرا",
          when: "2026-12-13T12:00:00+02:00",
          note: "راجع الملخصات وبنك الأسئلة والاختبارات.",
          links: [{ go: "summary", label: "الملخصات" }, { go: "oral", label: "بنك الأسئلة" }],
          card: "امتحان أساسيات اقتصاد • الأحد ١٣ والثلاثاء ١٥ ديسمبر",
          plan: ["r1", "r2", "r3"],
          planRest: "مراجعة إضافية: كروت الأسئلة",
          expires: "2026-12-15T23:59:00+02:00"
        }
      ],
      description: "أساسيات اقتصاد: ملخصات الاقتصاد الكلي والجزئي، بنك أسئلة واختبارات، كلها من ملفات المحاضرات ومسمى بمصدرها.",
      hasLab: false,
      group: "مقررات الفرقة الأولى والثانية",
      bare: true,
      file: "js/courses/economics.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "climate",
      title: "تغيرات",
      en: "Climate Change",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M3 12h18'/><path d='M12 3c2.5 2.6 3.8 5.8 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.8-3.8-9S9.5 5.6 12 3z'/></svg>",
      category: "تغيرات",
      bare: true,
      accent: "#0369a1",
      accentDark: "#38bdf8",
      status: "الملخص + المسائل ✅",
      statsRow: [
        { i: "🧮", t: "مسائل من الملف" },
        { i: "📅", t: "الأربعاء ٩ ديسمبر ٩:٠٠" }
      ],
      exams: [
        {
          title: "🎯 امتحان تغيرات: شفوي + عملي",
          kind: "شفوي + عملي",
          date: "الأربعاء ٩ ديسمبر ٢٠٢٦ • ٩:٠٠ صباحاً",
          when: "2026-12-09T09:00:00+02:00",
          note: "ذاكر الملخص بالنقاط وحل قسم المسائل.",
          links: [{ label: "المسائل", go: "summary/l4" }],
          card: "🎯 تغيرات • الأربعاء ٩ ديسمبر ٩:٠٠ • شفوي + عملي",
          expires: "2026-12-09T23:59:00+02:00"
        }
      ],
      description: "تغيرات (مقررات القسم): شرح بالنقاط من ملف تغيرات المناخ ومسائل من الملف. الامتحان الأربعاء ٩ ديسمبر ٩:٠٠.",
      hasLab: false,
      file: "js/courses/climate.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "hort",
      title: "محاصيل بستانية",
      en: "Horticultural Crops",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 7.6c-1.3-1.7-3.4-2.2-5.1-1-2.2 1.6-1.5 5.7.4 8.4 1.2 1.7 2.6 3 3.9 3 .6 0 .9-.3 1.8-.3s1.2.3 1.8.3c1.3 0 2.7-1.3 3.9-3 1.9-2.7 2.6-6.8.4-8.4-1.7-1.2-3.8-.7-5.1 1z'/><path d='M12 7.6V6a2.6 2.6 0 0 1 2.6-2.6'/></svg>",
      category: "محاصيل بستانية",
      group: "مقررات الفرقة الأولى والثانية",
      bare: true,
      accent: "#be123c",
      accentDark: "#fb7185",
      status: "المانجو + العنب ✅",
      statsRow: [
        { i: "🍎", t: "جزء الفاكهة" },
        { i: "📅", t: "الاثنين ٧ ديسمبر ٨:٣٠" }
      ],
      exams: [
        {
          title: "🎯 امتحان محاصيل بستانية: فاكهة",
          kind: "عملي + شفوي",
          date: "الاثنين ٧ ديسمبر ٢٠٢٦ • ٨:٣٠ صباحاً",
          when: "2026-12-07T08:30:00+02:00",
          note: "جزء الفاكهة: العملي على جزء العملي، والشفوي على العملي والمحاضرات.",
          links: [],
          card: "🎯 محاصيل بستانية • الاثنين ٧ ديسمبر • عملي + شفوي (فاكهة)",
          expires: "2026-12-07T23:59:00+02:00"
        }
      ],
      description: "محاصيل بستانية (جزء الفاكهة): العملي على جزء العملي، والشفوي على العملي والمحاضرات. المحتوى بيتضاف من ملفات الدكتور.",
      hasLab: false,
      file: "js/courses/hort.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "organic",
      title: "أساسيات الزراعة العضوية",
      en: "Fundamentals of Organic Agriculture",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 21v-7'/><path d='M12 14C12 10.7 9.3 8 6 8c0 3.3 2.7 6 6 6z'/><path d='M12 14c0-3.9 3.1-7 7-7 0 3.9-3.1 7-7 7z'/></svg>",
      category: "أساسيات الزراعة العضوية",
      group: "مقررات الفرقة الأولى والثانية",
      bare: true,
      accent: "#4d7c0f",
      accentDark: "#a3e635",
      status: "العملي نازل ✅ • المحاضرات والشفوي لسه",
      statsRow: [
        { i: "🧪", t: "٧ سكاشن" },
        { i: "📄", t: "٤ ملفات" },
        { i: "🗣", t: "الشفوي لسه" }
      ],
      exams: [
        {
          title: "🎯 امتحان أساسيات الزراعة العضوية: عملي",
          kind: "عملي",
          date: "الخميس ١٠ ديسمبر ٢٠٢٦ • ١٠:٠٠ صباحاً",
          when: "2026-12-10T10:00:00+02:00",
          note: "المقرر ده لطلبة معينين لوحدهم، وميعاد امتحانه منفصل عن باقي مواعيد الامتحانات. العملي على ملفات الدكتور الأربعة.",
          links: [],
          card: "🎯 أساسيات الزراعة العضوية • الخميس ١٠ ديسمبر • ١٠:٠٠ صباحاً (عملي)",
          expires: "2026-12-10T23:59:00+02:00"
        }
      ],
      description: "أساسيات الزراعة العضوية (٣١٦ أرض): الجزء العملي كامل من ملفات الدكتور — المادة العضوية والدبال، تقدير المادة العضوية وكربونات الكالسيوم، تنفس التربة، الزراعة البيوديناميكية، نسبة الكربون للنيتروجين، النيتروجين الكلي بطريقة كلداهل، والفسفور الميسر بطريقة أولسن. المحاضرات النظرية والشفوي لسه مجابوش.",
      hasLab: false,
      file: "js/courses/organic.js",
      stats: {},
      tools: [],
      ready: true
    },
    {
      id: "waqaya",
      title: "وقاية نبات",
      en: "Plant Protection",
      icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z'/><path d='M9.4 12.4l1.9 1.9 3.5-3.7'/></svg>",
      category: "وقاية نبات",
      group: "مقررات الفرقة الأولى والثانية",
      bare: true,
      accent: "#7c3aed",
      accentDark: "#c4b5fd",
      status: "جزء أمراض نازل ✅ • باقي الأجزاء لسه",
      statsRow: [
        { i: "🦠", t: "٣ سكاشن" },
        { i: "📄", t: "٥ ملفات" },
        { i: "🗣", t: "الشفوي من المحاضرات" }
      ],
      exams: [
        {
          title: "🎯 امتحان وقاية نبات: جزء أمراض",
          kind: "امتحان المقرر",
          date: "الخميس ١٠ ديسمبر ٢٠٢٦ • ٨:٤٥ صباحاً",
          when: "2026-12-10T08:45:00+02:00",
          note: "حوالي ٣ أسئلة أكمل (بأكثر من فراغ)، وتعريفات، وجدول مرضين: مرض فطري بصورته (الاسم والمسبب والأعراض والرسم)، ومرض من آخر سكشن بصورته (الاسم والمسبب والأعراض بدون رسم).",
          links: [],
          card: "🎯 وقاية نبات • الخميس ١٠ ديسمبر • ٨:٤٥ صباحاً",
          expires: "2026-12-10T23:59:00+02:00"
        }
      ],
      description: "وقاية نبات — الجزء الأول (أمراض النبات): المرض النباتي وفروض كوخ والتعقيم، الفطريات وطوائفها الخمس، أمراض الطوائف البيضية والزيجية والأسكية والبازيدية والناقصة، والبكتيريا والفيروسات والفيرويد وشبيهات البكتيريا والنباتات المتطفلة. من ملخص السكاشن الثلاثة وبنك الأسئلة وملخص الشفوي، والملفات الخمسة نفسها جوه المقرر PDF. باقي أجزاء المقرر تتنزل لوحدها أول ما تبعتها.",
      hasLab: false,
      file: "js/courses/waqaya.js",
      stats: {},
      tools: [],
      ready: true
    }
  ];

  // امتحانات مواد مش على الموقع (أو أجزاء لسه مش مضافة) — صفوف نصية بس في «الامتحانات الجاية»
  const EXTRA_EXAMS = [
    { subject: "تلوث البيئة", icon: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 20h18'/><path d='M5 20V10.5l4 2.3v-2.3l4 2.3V8h4v12'/><path d='M17 4.5h.01M20 2.8h.01'/></svg>", kind: "عملي", date: "الثلاثاء ١٥ ديسمبر ٢٠٢٦", when: "2026-12-15T00:00:00+02:00", expires: "2026-12-15T23:59:00+02:00", accent: "#d97706" }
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
