/* =========================================================
   مقرر خصوبة — Soil Fertility & Plant Nutrition (ASS 418)
   سكاشن التربة (Practical 1–6) من ملفات د. هند أحمد سيد،
   وسكاشن النبات (Practical Plant Nutrition) من ملفات د. داليا علي.
   كل جملة إنجليزي وتحتها العربي، وكل سؤال بمصدره وصفحته.
   ========================================================= */
(() => {
  "use strict";
  const COURSE = {
 "id": "fertility",
 "sectionsOnly": true,
 "defaultLecture": "s1",
 "hero": {
  "eyebrow": "قسم الأراضي والمياه • خصوبة",
  "title": "خصوبة<br><span>ASS 418 — Soil Fertility &amp; Plant Nutrition</span>",
  "desc": "مقرر خصوبة (ASS 418) بالكامل عملي: ١٢ سكشن — ستة في تحليل التربة (أخذ العينات، الاستخلاص و pH و EC، الفسفور، البوتاسيوم، الكالسيوم والماغنسيوم، الكلوريد) من ملفات د. هند أحمد سيد، وستة في تحليل النبات (تحليل النبات، تحضير العينة، الحرق الجاف، الهضم الرطب، التحليل المعملي، تفسير النتائج) من ملفات د. داليا علي. الشرح إنجليزي وعربي جنب بعض — كل جملة وكل مصطلح — وكل مسألة محلولة بقت سؤال اختيار من متعدد في الاختبار التفاعلي.",
  "chips": [
   {
    "type": "exam",
    "text": "امتحان خصوبة: الأربع ١٦ ديسمبر ١:٤٥ ظهراً (نظري + عملي)"
   },
   {
    "type": "read",
    "text": "١٢ سكشن • تربة + نبات"
   },
   {
    "type": "read",
    "text": "إنجليزي وعربي جنب بعض"
   },
   {
    "type": "read",
    "text": "ملفات المحاضِرات الأصلية جوه المقرر"
   }
  ]
 },
 "parts": [
  {
   "id": "soil",
   "title": "سكاشن التربة — Soil analysis",
   "note": "س١–س٦ • Practical 1–6 • د. هند أحمد سيد",
   "state": "ready",
   "files": [
    {
     "title": "Practical 1 — Soil Sampling",
     "meta": "١٧ صفحة",
     "href": "files/fertility/soil-p1.pdf"
    },
    {
     "title": "Practical 2 — Soil Extractions & pH, EC",
     "meta": "١٥ صفحة",
     "href": "files/fertility/soil-p2.pdf"
    },
    {
     "title": "Practical 3 — Available Phosphorus",
     "meta": "١٦ صفحة",
     "href": "files/fertility/soil-p3.pdf"
    },
    {
     "title": "Practical 4 — Potassium",
     "meta": "١٦ صفحة",
     "href": "files/fertility/soil-p4.pdf"
    },
    {
     "title": "Practical 5 — Calcium & Magnesium",
     "meta": "١٥ صفحة",
     "href": "files/fertility/soil-p5.pdf"
    },
    {
     "title": "Practical 6 — Chloride",
     "meta": "١٠ صفحات",
     "href": "files/fertility/soil-p6.pdf"
    }
   ]
  },
  {
   "id": "plant",
   "title": "سكاشن النبات — Plant analysis",
   "note": "س٧–س١٢ • Practical Plant Nutrition • د. داليا علي",
   "state": "ready",
   "files": [
    {
     "title": "Plant 1 — Plant Analysis",
     "meta": "١٠ سلايدات",
     "href": "files/fertility/plant-s1.pptx"
    },
    {
     "title": "Plant 2 — Sample Preparation",
     "meta": "٨ سلايدات",
     "href": "files/fertility/plant-s2.pptx"
    },
    {
     "title": "Plant 3 — Dry Ashing",
     "meta": "٧ سلايدات",
     "href": "files/fertility/plant-s3.pptx"
    },
    {
     "title": "Plant 4 — Wet Ashing",
     "meta": "٦ سلايدات",
     "href": "files/fertility/plant-s4.pptx"
    },
    {
     "title": "Plant 5 — Laboratory Analysis & Critical Values",
     "meta": "٦ سلايدات",
     "href": "files/fertility/plant-s5.pptx"
    },
    {
     "title": "Plant 6 — Interpretation of Results",
     "meta": "٥ سلايدات",
     "href": "files/fertility/plant-s6.pptx"
    }
   ]
  }
 ],
 "bedrock": {
  "todo": "المقرر كامل: ١٢ سكشن. ابدأ بس١ وبعدها س٢، وامشي بالترتيب.",
  "done": "قفّلت سكاشن التربة الستة ✅"
 },
 "capsuleNote": "خصوبة ASS 418: امتحان الأربع ١٦ ديسمبر ١:٤٥ ظهراً (نظري + عملي). س١ وس٢ نازلين، والباقي بينزل ورا بعضه.",
 "cardFilters": [
  {
   "id": "1",
   "label": "🧪 س١: أخذ عينات التربة"
  },
  {
   "id": "2",
   "label": "⚗️ س٢: استخلاص التربة و pH و EC"
  },
  {
   "id": "3",
   "label": "🧫 س٣: الفسفور المتاح"
  },
  {
   "id": "4",
   "label": "🌾 س٤: البوتاسيوم"
  },
  {
   "id": "5",
   "label": "💧 س٥: الكالسيوم والماغنسيوم"
  },
  {
   "id": "6",
   "label": "🧂 س٦: الكلوريد"
  },
  {
   "id": "7",
   "label": "🌿 س٧: تحليل النبات"
  },
  {
   "id": "8",
   "label": "💧 س٨: تحضير العينة"
  },
  {
   "id": "9",
   "label": "🔥 س٩: الحرق الجاف"
  },
  {
   "id": "10",
   "label": "⚗️ س١٠: الهضم الرطب"
  },
  {
   "id": "11",
   "label": "🔬 س١١: التحليل المعملي"
  },
  {
   "id": "12",
   "label": "📊 س١٢: تفسير النتائج"
  }
 ],
 "quizCats": [
  {
   "id": "soil",
   "label": "🧪 أسئلة سكاشن التربة",
   "sub": "اختيار من متعدد من سكاشن التربة — إنجليزي وعربي",
   "secWord": "السكشن",
   "base": () => true,
   "sections": [
    {
     "id": "s1",
     "label": "س١",
     "filter": (q) => q.l === 1
    },
    {
     "id": "s2",
     "label": "س٢",
     "filter": (q) => q.l === 2
    },
    {
     "id": "s3",
     "label": "س٣",
     "filter": (q) => q.l === 3
    },
    {
     "id": "s4",
     "label": "س٤",
     "filter": (q) => q.l === 4
    },
    {
     "id": "s5",
     "label": "س٥",
     "filter": (q) => q.l === 5
    },
    {
     "id": "s6",
     "label": "س٦",
     "filter": (q) => q.l === 6
    },
    {
     "id": "s7",
     "label": "س٧",
     "filter": (q) => q.l === 7
    },
    {
     "id": "s8",
     "label": "س٨",
     "filter": (q) => q.l === 8
    },
    {
     "id": "s9",
     "label": "س٩",
     "filter": (q) => q.l === 9
    },
    {
     "id": "s10",
     "label": "س١٠",
     "filter": (q) => q.l === 10
    },
    {
     "id": "s11",
     "label": "س١١",
     "filter": (q) => q.l === 11
    },
    {
     "id": "s12",
     "label": "س١٢",
     "filter": (q) => q.l === 12
    }
   ]
  }
 ],
 "plan": [
  {
   "id": "s1",
   "hz": "س١",
   "title": "أخذ عينات التربة",
   "desc": "أهداف أخذ العينة، الخمس خطوات، الطرق الثلاث، أنواع العينات، الأدوات، والتعامل مع العينة في المعمل.",
   "go": "summary/s1"
  },
  {
   "id": "s2",
   "hz": "س٢",
   "title": "استخلاص التربة و pH و EC",
   "desc": "جاهزية العناصر، العجينة المشبعة، نسب الاستخلاص وخطوات ١:٢.٥، pH التربة، والملوحة والتوصيل الكهربي.",
   "go": "summary/s2"
  },
  {
   "id": "s3",
   "hz": "س٣",
   "title": "الفسفور المتاح",
   "desc": "الهدف من الاختبار، أولسن وبراي وباقي الطرق، المحاليل، خطوات العمل، والمحاليل القياسية ومنحنى المعايرة.",
   "go": "summary/s3"
  },
  {
   "id": "s4",
   "hz": "س٤",
   "title": "البوتاسيوم",
   "desc": "عوامل إتاحة البوتاسيوم، صوره في التربة ونسب إتاحتها، طريقة خلات الأمونيوم ١ عياري، والمحاليل القياسية.",
   "go": "summary/s4"
  },
  {
   "id": "s5",
   "hz": "س٥",
   "title": "الكالسيوم والماغنسيوم",
   "desc": "مبدأ الإيديتا، الفرق بين pH ١٢ و pH ١٠، المحاليل والأدلة، وخطوات المعايرة والحساب.",
   "go": "summary/s5"
  },
  {
   "id": "s6",
   "hz": "س٦",
   "title": "الكلوريد",
   "desc": "الكلوريد في مستخلص التشبع، معايرة نترات الفضة، البلانك، ومعايرة المحلول والحساب.",
   "go": "summary/s6"
  },
  {
   "id": "s7",
   "hz": "س٧",
   "title": "تحليل النبات وأخذ العينات",
   "desc": "أهداف تحليل النبات وخطواته وشروط أخذ العينة والنباتات اللي تتجنبها.",
   "go": "summary/s7"
  },
  {
   "id": "s8",
   "hz": "س٨",
   "title": "تحضير العينة والتجفيف",
   "desc": "الغسل، صور الماء، طرق التجفيف، حسابات الرطوبة، والطحن.",
   "go": "summary/s8"
  },
  {
   "id": "s9",
   "hz": "س٩",
   "title": "الحرق الجاف",
   "desc": "المبدأ والبواتق، المزايا والعيوب، وخطوات العمل.",
   "go": "summary/s9"
  },
  {
   "id": "s10",
   "hz": "س١٠",
   "title": "الهضم الرطب",
   "desc": "خلطات الأحماض، العيوب والاحتياطات، والمقارنة مع الحرق الجاف.",
   "go": "summary/s10"
  },
  {
   "id": "s11",
   "hz": "س١١",
   "title": "التحليل المعملي والقيم الحرجة",
   "desc": "طرق التحليل لكل عنصر، القيم الحرجة، وأعراض النقص.",
   "go": "summary/s11"
  },
  {
   "id": "s12",
   "hz": "س١٢",
   "title": "تفسير النتائج",
   "desc": "منحنى النمو، الجوع الخفي، التركيز الحرج، ومستويات التركيز.",
   "go": "summary/s12"
  }
 ],
 "lectures": [
  {
   "id": "s1",
   "title": "س١: أخذ عينات التربة",
   "topic": "أخذ عينات التربة",
   "badge": "Practical 1",
   "badgeType": "read",
   "quizLabel": "س١",
   "note": "أهداف أخذ العينة، الخمس خطوات، الطرق الثلاث، أنواع العينات والأدوات، والتعامل مع العينة في المعمل.",
   "sections": [
    {
     "title": "🎯 ليه بناخد عينة تربة؟",
     "html": "<p class=\"sec-en\">Why take a soil sample?</p><div class=\"def\"><div class=\"bi-en\">Collecting soil samples is important when you want to specifically identify the characteristics of your soil.</div><div class=\"bi-ar\">أخذ عينة التربة مهم لما تكون عايز تحدد خصائص أرضك بالتحديد.</div></div><div class=\"def\"><div class=\"bi-en\">Soil sampling improves nutrient use efficiency and protects the environment.</div><div class=\"bi-ar\">أخذ العينة بيحسّن كفاءة استخدام العناصر الغذائية وبيحمي البيئة.</div></div><div class=\"def\"><div class=\"bi-en\">An accurate evaluation will result in more efficient fertilizer use, which can:</div><div class=\"bi-ar\">التقييم الدقيق بيوصل لاستخدام أكفأ للأسمدة، وده بيؤدي إلى:</div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Increase yields.</div><div class=\"bi-ar\"><b>١)</b> زيادة المحصول.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Reduce costs.</div><div class=\"bi-ar\"><b>٢)</b> تقليل التكاليف.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Potentially reduce environmental pollution.</div><div class=\"bi-ar\"><b>٣)</b> تقليل تلوث البيئة بشكل محتمل.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 1</bdi> — ص ٢ و٣.</p>"
    },
    {
     "title": "🔄 دورة أخذ العينة وخطواتها",
     "html": "<p class=\"sec-en\">The sampling cycle and its steps</p><div class=\"def\"><div class=\"bi-en\">Soil sampling is a cycle of four linked parts: collection, preparation, methods and tools.</div><div class=\"bi-ar\">أخذ عينة التربة دورة من أربع أجزاء مترابطة: الجمع (Collection)، والتحضير (Preparation)، والطرق (Methods)، والأدوات (Tools).</div></div><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Step / الخطوة</th><th>What it means / معناها</th></tr></thead><tbody><tr><td>1. Area<br>المساحة</td><td><div class=\"bi-en\">The area the sample will represent.</div><div class=\"bi-ar\">المساحة اللي العينة هتمثّلها.</div></td></tr><tr><td>2. Timing<br>التوقيت</td><td><div class=\"bi-en\">Leave at least 3 months between the last application of fertilizer and taking a sample.</div><div class=\"bi-ar\">سيب ٣ شهور على الأقل بين آخر إضافة سماد وأخذ العينة.</div></td></tr><tr><td>3. Equipment<br>الأدوات</td><td><div class=\"bi-en\">Use the right equipment to collect and record the samples.</div><div class=\"bi-ar\">استخدم الأدوات الصح لجمع العينات وتسجيلها.</div></td></tr><tr><td>4. Pattern<br>النمط</td><td><div class=\"bi-en\">The pattern of sampling points across the field.</div><div class=\"bi-ar\">نمط توزيع نقاط أخذ العينة في الحقل.</div></td></tr><tr><td>5. Depth<br>العمق</td><td><div class=\"bi-en\">The depth from which the sample is taken.</div><div class=\"bi-ar\">العمق اللي بتاخد منه العينة.</div></td></tr></tbody></table></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 1</bdi> — ص ٤ و٦.</p>"
    },
    {
     "title": "📐 طرق أخذ العينات",
     "html": "<p class=\"sec-en\">Methods of soil sampling</p><div class=\"def\"><div class=\"bi-en\">There are three common sampling methods: systematic, random and zigzag.</div><div class=\"bi-ar\">في ثلاث طرق شائعة لأخذ العينات: المنتظمة (Systematic)، والعشوائية (Random)، والمتعرجة (Zigzag).</div></div><div class=\"def\"><div class=\"bi-en\"><b>Systematic method:</b> the samples are taken on a regular grid, so every cell of the field gets one point at equal spacing.</div><div class=\"bi-ar\"><b>الطريقة المنتظمة:</b> بتقسم الحقل شبكة منتظمة، وكل خلية بتاخد نقطة واحدة على مسافات متساوية (زي ما في رسمة المحاضرة).</div></div><div class=\"def\"><div class=\"bi-en\"><b>Random method:</b> the points are scattered without a fixed pattern. This method is considered the ideal method of field sampling.</div><div class=\"bi-ar\"><b>الطريقة العشوائية:</b> النقاط بتتوزع من غير نمط ثابت، والطريقة دي بتُعتبر الطريقة المثلى لأخذ العينات من الحقل.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Zigzag method:</b> the sampler walks the field in a zigzag line and takes the points along it.</div><div class=\"bi-ar\"><b>الطريقة المتعرجة:</b> بتلف الحقل في خط متعرج (زيج زاج) وبتاخد النقاط على طول الخط.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 1</bdi> — ص ٧–١٠.</p>"
    },
    {
     "title": "🧪 أنواع العينات وأدواتها",
     "html": "<p class=\"sec-en\">Sample types and sampling tools</p><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Type / النوع</th><th>Meaning / المعنى</th></tr></thead><tbody><tr><td>Single sample<br>عينة مفردة</td><td><div class=\"bi-en\">A sample taken from one point.</div><div class=\"bi-ar\">عينة بتتاخد من نقطة واحدة.</div></td></tr><tr><td>Composite sample<br>عينة مركّبة</td><td><div class=\"bi-en\">Several single samples from the same area mixed together to represent it.</div><div class=\"bi-ar\">عدة عينات مفردة من نفس المساحة بتتخلط مع بعض عشان تمثّل المساحة كلها.</div></td></tr></tbody></table></div><div class=\"def\"><div class=\"bi-en\">The soil profile is divided into horizons A, B and C, and the depth of sampling follows the horizon you are studying.</div><div class=\"bi-ar\">قطاع التربة بيتقسم لآفاق A و B و C، وعمق أخذ العينة بيتبع الأفق اللي بتدرسه.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Sampling tools:</b> soil probe, auger, and spade (a soil slice 1/2 inch thick).</div><div class=\"bi-ar\"><b>أدوات أخذ العينة:</b> سوندا التربة (Soil probe)، والمثقاب (Auger)، والجاروف (Spade) اللي بياخد شريحة تربة سمكها نصف بوصة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Soil samples for micronutrient analysis</b> should be taken using a stainless steel auger, or at least a non-galvanized auger, because the galvanized coating is zinc oxide.</div><div class=\"bi-ar\"><b>عينات التربة لتحليل العناصر الصغرى</b> لازم تتاخد بمثقاب من الصلب الذي لا يصدأ (Stainless steel)، أو على الأقل مثقاب غير مجلفن، لأن الطبقة المجلفنة عبارة عن أكسيد الزنك وده بيلوّث العينة بالزنك.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 1</bdi> — ص ١١–١٣.</p>"
    },
    {
     "title": "🔬 التعامل مع العينة في المعمل",
     "html": "<p class=\"sec-en\">Handling soil samples in the laboratory</p><div class=\"def\"><div class=\"bi-en\">As soon as the samples are received at the soil preparation facility, they should be checked against the accompanying information list: sample number, depth and date of sampling, written on the bag from outside and on a sample card placed inside the bag.</div><div class=\"bi-ar\">أول ما العينات توصل لوحدة تحضير التربة، بتتراجع مع قائمة المعلومات المرافقة: رقم العينة والعمق وتاريخ أخذ العينة، ومكتوبين على الكيس من بره وعلى كارت عينة جوه الكيس.</div></div><div class=\"def\"><div class=\"bi-en\">Information about the samples should be entered in a register, and each sample is given a laboratory number.</div><div class=\"bi-ar\">معلومات العينات بتتسجل في سجل، وكل عينة بتاخد رقم معملي.</div></div><div class=\"def\"><div class=\"bi-en\">The fresh soil sample should be analyzed directly after sampling to determine nitrate, nitrite and ammonium.</div><div class=\"bi-ar\">العينة الطازجة لازم تتحلل على طول بعد أخذها عشان يتحدد النترات (Nitrate) والنيتريت (Nitrite) والأمونيوم (Ammonium).</div></div><div class=\"def\"><div class=\"bi-en\">These samples should not be dried, and the results are expressed on an oven-dry basis by separately estimating the moisture content of the samples.</div><div class=\"bi-ar\">العينات دي ما تتجففش، والنتايج بتتُعبّر على أساس الوزن الجاف بالفرن (Oven-dry basis) عن طريق تقدير نسبة الرطوبة في العينة كل واحدة لوحدها.</div></div><div class=\"def\"><div class=\"bi-en\">If short-term storage is unavoidable, it must be done in a fridge at a temperature close to 0 °C, but not below zero.</div><div class=\"bi-ar\">لو التخزين لفترة قصيرة مفيش منه بد، يبقى في ثلاجة على حرارة قريبة من صفر مئوية، بس مش تحت الصفر.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 1</bdi> — ص ١٤ و١٥.</p>"
    }
   ]
  },
  {
   "id": "s2",
   "title": "س٢: استخلاص التربة و pH و EC",
   "topic": "استخلاص التربة و pH و EC",
   "badge": "Practical 2",
   "badgeType": "read",
   "quizLabel": "س٢",
   "note": "جاهزية العناصر، العجينة المشبعة، نسب التربة للمحلول وخطوات ١:٢.٥، pH التربة، والملوحة والتوصيل الكهربي.",
   "sections": [
    {
     "title": "💧 مفهوم جاهزية العناصر",
     "html": "<p class=\"sec-en\">The concept of nutrient availability</p><div class=\"def\"><div class=\"bi-en\">In agriculture it is important to measure the nutrients that are readily available to plants, rather than the total nutrient content in the soil.</div><div class=\"bi-ar\">في الزراعة المهم نقيس العناصر المتاحة للنبات فعلاً، مش المحتوى الكلي للعناصر في التربة.</div></div><div class=\"def\"><div class=\"bi-en\">Extraction methods have been developed based on extensive research to estimate the available portion of nutrients.</div><div class=\"bi-ar\">طرق الاستخلاص اتطوّرت بعد أبحاث كتير عشان تقدّر الجزء المتاح من العناصر.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 2</bdi> — ص ٣.</p>"
    },
    {
     "title": "🧪 مستخلص العجينة المشبعة",
     "html": "<p class=\"sec-en\">Saturated paste extract</p><div class=\"def\"><div class=\"bi-en\">Saturated paste extract is the standard method for determining the amount of salt in soil.</div><div class=\"bi-ar\">مستخلص العجينة المشبعة هو الطريقة القياسية لتقدير كمية الأملاح في التربة.</div></div><div class=\"def\"><div class=\"bi-en\">The saturated paste is a particular mixture of soil and water, and when preparing a saturated paste an aqueous extract is obtained.</div><div class=\"bi-ar\">العجينة المشبعة خليط معيّن من التربة والماء، ولما بتحضّرها بتحصل على مستخلص مائي.</div></div><div class=\"def\"><div class=\"bi-en\">This extract is used in a series of chemical analyses, for example EC, and it can also give the soluble cations and anions.</div><div class=\"bi-ar\">المستخلص ده بيتستخدم في سلسلة تحليلات كيميائية، زي التوصيل الكهربي (EC)، وبيطلع منه كمان الكاتيونات والأنيونات الذائبة.</div></div><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Ions in the saturation extract / الأيونات في مستخلص التشبع</th><th>List / القائمة</th></tr></thead><tbody><tr><td>Cations<br>الكاتيونات</td><td>Ca, Mg, K, Na<br>كالسيوم، ماغنسيوم، بوتاسيوم، صوديوم</td></tr><tr><td>Anions<br>الأنيونات</td><td>SO₄, CO₃, HCO₃, Cl<br>كبريتات، كربونات، بيكربونات، كلوريد</td></tr></tbody></table></div><div class=\"def\"><div class=\"bi-en\">Boron (B) in saturation extracts is often measured where its toxicity is suspected.</div><div class=\"bi-ar\">البورون (B) في مستخلص التشبع بيتقاس غالباً لما يكون فيه شك في سُمّيته.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 2</bdi> — ص ٤ و٥.</p>"
    },
    {
     "title": "⚗️ الاستخلاص بنسب التربة للمحلول",
     "html": "<p class=\"sec-en\">Soil extractions and the soil : solution ratio</p><div class=\"def\"><div class=\"bi-en\">Because of the hardness of extracting the solution from the soil paste, soil extractions are used to extract the available nutrients from the soil into solution.</div><div class=\"bi-ar\">بسبب صعوبة استخلاص المحلول من عجينة التربة، بنستخدم الاستخلاص المائي عشان نطلع العناصر المتاحة من التربة للمحلول.</div></div><div class=\"def\"><div class=\"bi-en\">The soil solution is the ratio between a known weight of soil and a known amount of solution.</div><div class=\"bi-ar\">محلول التربة هو النسبة بين وزن معلوم من التربة وكمية معلومة من المحلول.</div></div><div class=\"def\"><div class=\"bi-en\">This ratio depends on the determination procedure: <b>1:1, 1:2.5, 1:5, 1:10</b> (soil : solution).</div><div class=\"bi-ar\">النسبة دي بتختلف حسب طريقة التقدير: <b>١:١، ١:٢.٥، ١:٥، ١:١٠</b> (تربة : محلول).</div></div><div class=\"def\"><div class=\"bi-en\">The soil extraction method is rapid and easy compared with the soil saturated paste.</div><div class=\"bi-ar\">طريقة الاستخلاص سريعة وسهلة مقارنة بعجينة التربة المشبعة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Procedure of soil extraction (1:2.5):</b></div><div class=\"bi-ar\"><b>خطوات الاستخلاص (١:٢.٥):</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Weigh 20 g soil.</div><div class=\"bi-ar\"><b>١)</b> زِن ٢٠ جرام تربة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Put it in the shaking bottle.</div><div class=\"bi-ar\"><b>٢)</b> حطها في زجاجة الرج.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Add 50 ml of distilled water.</div><div class=\"bi-ar\"><b>٣)</b> أضف ٥٠ مل ماء مقطر.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Shake for 15 min.</div><div class=\"bi-ar\"><b>٤)</b> رجّ لمدة ١٥ دقيقة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>5.</b> Filtration.</div><div class=\"bi-ar\"><b>٥)</b> ترشيح.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 2</bdi> — ص ٦–٨.</p>"
    },
    {
     "title": "🧫 حموضة التربة pH",
     "html": "<p class=\"sec-en\">Soil pH</p><div class=\"def\"><div class=\"bi-en\">Soil pH is a soil indicator, and is defined as the negative log of the hydrogen ion activity: pH = - log H⁺.</div><div class=\"bi-ar\">pH التربة مؤشر للتربة، وبيُعرّف بأنه اللوغاريتم السالب لنشاط أيون الهيدروجين: pH = - log H⁺.</div></div><div class=\"def\"><div class=\"bi-en\">Since pH is logarithmic, the H-ion concentration in solution increases ten times when its pH is lowered by one unit.</div><div class=\"bi-ar\">بما إن pH لوغاريتمي، فتركيز أيون الهيدروجين في المحلول بيزيد عشر مرات لما الـ pH يقل بمقدار وحدة واحدة.</div></div><div class=\"def\"><div class=\"bi-en\">Soil pH influences the availability of soil nutrients.</div><div class=\"bi-ar\">pH التربة بيأثر على جاهزية العناصر الغذائية في التربة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Reagents used for pH measurement:</b></div><div class=\"bi-ar\"><b>المحاليل المستخدمة في قياس pH:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> De-ionized water.</div><div class=\"bi-ar\"><b>١)</b> ماء منزوع الأيونات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> pH 7.0 buffer solution.</div><div class=\"bi-ar\"><b>٢)</b> محلول منظم pH ٧.٠.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> pH 4.0 buffer solution.</div><div class=\"bi-ar\"><b>٣)</b> محلول منظم pH ٤.٠.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> pH 10.0 buffer solution.</div><div class=\"bi-ar\"><b>٤)</b> محلول منظم pH ١٠.٠.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 2</bdi> — ص ٩–١١.</p>"
    },
    {
     "title": "⚡ الملوحة والتوصيل الكهربي EC",
     "html": "<p class=\"sec-en\">Soil salinity and electrical conductivity</p><div class=\"def\"><div class=\"bi-en\">Salinity is an important laboratory measurement since it reflects the extent to which the soil is suitable for growing crops.</div><div class=\"bi-ar\">الملوحة قياس معملي مهم لأنها بتوضح مدى صلاحية التربة لزراعة المحاصيل.</div></div><div class=\"def\"><div class=\"bi-en\">Salinity affects plants at all stages of development, and the sensitivity of some crops varies from one growth stage to another.</div><div class=\"bi-ar\">الملوحة بتأثر على النبات في كل مراحل نموه، وحساسية بعض المحاصيل بتختلف من مرحلة نمو للتانية.</div></div><div class=\"def\"><div class=\"bi-en\">Soil salinity refers to the concentration of soluble inorganic salts in the soil.</div><div class=\"bi-ar\">ملوحة التربة هي تركيز الأملاح غير العضوية الذائبة في التربة.</div></div><div class=\"def\"><div class=\"bi-en\">Soil salinity is normally measured by extracting the soil sample with water (1:1 or 1:5 soil : water ratio, w/v) or in a saturated paste extract.</div><div class=\"bi-ar\">الملوحة عادةً بتتقاس باستخلاص العينة بالماء (نسبة ١:١ أو ١:٥ تربة : ماء بالوزن/الحجم) أو في مستخلص العجينة المشبعة.</div></div><div class=\"def\"><div class=\"bi-en\">Soil : solution ratios of 1:1 or wider are more convenient where the quantity of soil is limited. Such extracts are rapid, and salinity is measured by electrical conductivity (EC) using a conductivity bridge.</div><div class=\"bi-ar\">نسب ١:١ أو أوسع بتكون أنسب لما كمية التربة محدودة. الاستخلاصات دي سريعة، والملوحة بتتقاس بالتوصيل الكهربي (EC) بجهاز قنطرة التوصيلية.</div></div><div class=\"def\"><div class=\"bi-en\"><b>On the basis of a saturation extract:</b></div><div class=\"bi-ar\"><b>على أساس مستخلص التشبع:</b></div></div><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>EC (dS/m)</th><th>Effect on crops / التأثير على المحاصيل</th></tr></thead><tbody><tr><td>0 – 2</td><td><div class=\"bi-en\">Safe for all crops.</div><div class=\"bi-ar\">آمنة لكل المحاصيل.</div></td></tr><tr><td>2 – 4</td><td><div class=\"bi-en\">Yields of very sensitive crops are affected.</div><div class=\"bi-ar\">محصول المحاصيل شديدة الحساسية بيتأثر.</div></td></tr><tr><td>4 – 8</td><td><div class=\"bi-en\">Many crops are affected.</div><div class=\"bi-ar\">محاصيل كتير بتتأثر.</div></td></tr><tr><td>&gt; 8</td><td><div class=\"bi-en\">Only tolerant crops grow reasonably well.</div><div class=\"bi-ar\">المحاصيل المتحملة بس هي اللي بتنمو بشكل معقول.</div></td></tr></tbody></table></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 2</bdi> — ص ١٢–١٤.</p>"
    }
   ]
  },
  {
   "id": "s3",
   "title": "س٣: الفسفور المتاح",
   "topic": "الفسفور المتاح",
   "badge": "Practical 3",
   "badgeType": "read",
   "quizLabel": "س٣",
   "note": "الهدف من اختبار الفسفور، الطرق وأولسن وبراي، المحاليل، خطوات العمل الكاملة، والمحاليل القياسية والأجهزة.",
   "sections": [
    {
     "title": "🎯 الهدف من اختبار الفسفور",
     "html": "<p class=\"sec-en\">The aim of the phosphorus test</p><div class=\"def\"><div class=\"bi-en\">Soil phosphorus (P) testing is the process of determining the P requirements for optimum plant growth.</div><div class=\"bi-ar\">اختبار الفسفور في التربة هو عملية تحديد احتياجات الفسفور اللازمة لنمو النبات الأمثل.</div></div><div class=\"def\"><div class=\"bi-en\">It estimates how much P needs to be applied to the soil (as fertilizer or manure) to meet the plant growth requirement and ensure profitability.</div><div class=\"bi-ar\">بيقدّر كمية الفسفور اللي لازم تتضاف للتربة (سماد معدني أو عضوي) عشان تغطي احتياج النبات وتضمن الربحية.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 3</bdi> — ص ٣.</p>"
    },
    {
     "title": "🧪 طرق اختبار الفسفور في التربة",
     "html": "<p class=\"sec-en\">Methods of soil phosphorus test</p><div class=\"def\"><div class=\"bi-en\">There are several methods to test soil phosphorus levels.</div><div class=\"bi-ar\">في كذا طريقة لاختبار مستوى الفسفور في التربة.</div></div><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Method / الطريقة</th><th>Where it is used / بتستخدم فين</th></tr></thead><tbody><tr><td>Olsen — sodium bicarbonate<br>أولسن — بيكربونات الصوديوم</td><td><div class=\"bi-en\">The best test where soil pH is 7.4 or greater.</div><div class=\"bi-ar\">أفضل اختبار لما pH التربة ٧.٤ أو أعلى.</div></td></tr><tr><td>Bray-P1<br>براي-١</td><td><div class=\"bi-en\">Works well for most soils that are slightly alkaline to highly acidic (pH 7.4 or less).</div><div class=\"bi-ar\">مناسب لمعظم الأراضي من القلوية الخفيفة للحامضية الشديدة (pH ٧.٤ أو أقل).</div></td></tr><tr><td>Bray-2, Ammonium bicarbonate, Mehlich-2, Mehlich-3</td><td><div class=\"bi-en\">Other methods listed for testing soil phosphorus.</div><div class=\"bi-ar\">طرق تانية مذكورة لاختبار الفسفور في التربة.</div></td></tr></tbody></table></div><div class=\"def\"><div class=\"bi-en\">Olsen introduced a 0.5 M sodium bicarbonate (NaHCO₃) solution at pH 8.5 to extract P from calcareous, alkaline and neutral soils.</div><div class=\"bi-ar\">أولسن قدّم محلول بيكربونات صوديوم (NaHCO₃) بتركيز ٠.٥ مولاري و pH ٨.٥ لاستخلاص الفسفور من الأراضي الجيرية والقلوية والمتعادلة.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 3</bdi> — ص ٤ و٥.</p>"
    },
    {
     "title": "⚗️ المحاليل المستخدمة",
     "html": "<p class=\"sec-en\">Reagents</p><div class=\"def\"><div class=\"bi-en\"><b>A. Sodium hydroxide (NaOH), 5 N:</b> dissolve 200 g NaOH in DI water, transfer to a 1-L flask, let it cool and bring to volume.</div><div class=\"bi-ar\"><b>أ. هيدروكسيد الصوديوم ٥ عياري:</b> ذوّب ٢٠٠ جم NaOH في ماء منزوع الأيونات، انقل المحلول لدورق ١ لتر، سيبه يبرد وكمّل الحجم.</div></div><div class=\"def\"><div class=\"bi-en\"><b>B. Sodium bicarbonate (NaHCO₃), 0.5 M:</b> dissolve 42 g NaHCO₃ in about 900 mL DI water, adjust to pH 8.5 with 5 N NaOH, and bring to 1-L volume. Keep the bottle closed; do not store over one month in a glass container, or use a polyethylene container for periods more than one month.</div><div class=\"bi-ar\"><b>ب. بيكربونات الصوديوم ٠.٥ مولاري:</b> ذوّب ٤٢ جم NaHCO₃ في حوالي ٩٠٠ مل ماء منزوع الأيونات، اضبط الـ pH على ٨.٥ بـ NaOH ٥ عياري، وكمّل لـ١ لتر. سيب الزجاجة مقفولة، وما تخزّنهاش أكتر من شهر في وعاء زجاجي، ولو المدة أطول استخدم وعاء بولي إيثيلين.</div></div><div class=\"def\"><div class=\"bi-en\"><b>C. Sulfuric acid (H₂SO₄), 5 N:</b> dilute 140 mL concentrated H₂SO₄ (in a fume hood) with DI water, mix well, let it cool and bring to 1-L volume.</div><div class=\"bi-ar\"><b>ج. حمض الكبريتيك ٥ عياري:</b> خفّف ١٤٠ مل حمض كبريتيك مركّز (تحت الشفاطة) بماء منزوع الأيونات، اخلط كويس، سيبه يبرد وكمّل لـ١ لتر.</div></div><div class=\"def\"><div class=\"bi-en\"><b>D. Ammonium molybdate solution:</b> dissolve 12 g ammonium heptamolybdate (NH₄)₆Mo₇O₂₄·4H₂O in 250 mL DI water.</div><div class=\"bi-ar\"><b>د. محلول موليبدات الأمونيوم:</b> ذوّب ١٢ جم هبتاموليبدات أمونيوم في ٢٥٠ مل ماء منزوع الأيونات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>E. SnCl₂·2H₂O:</b> dissolve 0.625 g stannous chloride in 5 mL hot concentrated HCl and make up to 100 mL once cool; store at 4 °C.</div><div class=\"bi-ar\"><b>هـ. كلوريد القصديروز:</b> ذوّب ٠.٦٢٥ جم في ٥ مل حمض هيدروكلوريك مركّز ساخن وكمّل لـ١٠٠ مل بعد ما يبرد، ويتخزن على ٤ °م.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 3</bdi> — ص ٦ و٧.</p>"
    },
    {
     "title": "📋 خطوات العمل",
     "html": "<p class=\"sec-en\">Procedure</p><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Weigh 5 g soil sample in a shaking bottle.</div><div class=\"bi-ar\"><b>١)</b> زِن ٥ جم تربة في زجاجة الرج.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Add 100 ml of the NaHCO₃ extracting solution.</div><div class=\"bi-ar\"><b>٢)</b> أضف ١٠٠ مل محلول الاستخلاص NaHCO₃.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Shake on a mechanical shaker for 30 minutes.</div><div class=\"bi-ar\"><b>٣)</b> رج على هزاز ميكانيكي لمدة ٣٠ دقيقة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Filter the suspension through Whatman filter paper into a clean, dry Erlenmeyer flask.</div><div class=\"bi-ar\"><b>٤)</b> رشّح المعلّق بورق ترشيح واتمان في دورق إرلنماير نضيف وجاف.</div></div><div class=\"def\"><div class=\"bi-en\"><b>5.</b> Pipette 10 mL clear filtrate into a 50-mL flask, and acidify to pH 5 by adding 1 ml of 5 N H₂SO₄.</div><div class=\"bi-ar\"><b>٥)</b> اسحب ١٠ مل من الراشح الصافي في دورق ٥٠ مل، وخلّيه حامضي لـ pH ٥ بإضافة ١ مل حمض كبريتيك ٥ عياري.</div></div><div class=\"def\"><div class=\"bi-en\"><b>6.</b> Add 5 ml of the ammonium molybdate.</div><div class=\"bi-ar\"><b>٦)</b> أضف ٥ مل موليبدات الأمونيوم.</div></div><div class=\"def\"><div class=\"bi-en\"><b>7.</b> Make the volume to 45 ml with distilled water.</div><div class=\"bi-ar\"><b>٧)</b> كمّل الحجم لـ٤٥ مل بماء مقطر.</div></div><div class=\"def\"><div class=\"bi-en\"><b>8.</b> Add 2 ml stannous chloride, bring the volume to 50 ml, mix well and let stand for 10 minutes.</div><div class=\"bi-ar\"><b>٨)</b> أضف ٢ مل كلوريد القصديروز، كمّل لـ٥٠ مل، اخلط كويس وسيبه ١٠ دقايق.</div></div><div class=\"def\"><div class=\"bi-en\"><b>9.</b> Read the absorbance of blank, standards and samples after 10 minutes on the spectrophotometer at 660-nm wavelength.</div><div class=\"bi-ar\"><b>٩)</b> اقرأ الامتصاصية للبلانك والمحاليل القياسية والعينات بعد ١٠ دقايق على السبكتروفوتوميتر على طول موجي ٦٦٠ نانومتر.</div></div><div class=\"def\"><div class=\"bi-en\"><b>10.</b> Prepare a calibration curve for the standards, plotting absorbance against the respective P concentrations.</div><div class=\"bi-ar\"><b>١٠)</b> ارسم منحنى معايرة للمحاليل القياسية، الامتصاصية مقابل تركيز الفسفور.</div></div><div class=\"def\"><div class=\"bi-en\"><b>11.</b> Read the P concentration in the unknown samples from the calibration curve.</div><div class=\"bi-ar\"><b>١١)</b> اقرأ تركيز الفسفور في العينات المجهولة من منحنى المعايرة.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 3</bdi> — ص ٨–١٠.</p>"
    },
    {
     "title": "📏 المحاليل القياسية والأجهزة",
     "html": "<p class=\"sec-en\">Standard solutions and apparatus</p><div class=\"def\"><div class=\"bi-en\">Dry about 2.5 g potassium dihydrogen phosphate (KH₂PO₄) in an oven at 105 °C for 1 hour, cool in a desiccator and store in a tightly stoppered bottle.</div><div class=\"bi-ar\">جفّف حوالي ٢.٥ جم فوسفات بوتاسيوم أحادي الهيدروجين (KH₂PO₄) في فرن على ١٠٥ °م لمدة ساعة، برّده في مجفف واحفظه في زجاجة مقفولة بإحكام.</div></div><div class=\"def\"><div class=\"bi-en\">Dissolve 2.197 g dried KH₂PO₄ in DI water and bring to 1-L volume; this is the stock solution and contains 500 ppm P.</div><div class=\"bi-ar\">ذوّب ٢.١٩٧ جم من KH₂PO₄ المجفف في ماء منزوع الأيونات وكمّل لـ١ لتر؛ ده المحلول الأصلي ويحتوي ٥٠٠ جزء في المليون فسفور.</div></div><div class=\"def\"><div class=\"bi-en\">Dilute 50 mL of the stock solution to 250-mL volume with DI water; this diluted stock contains 100 ppm P.</div><div class=\"bi-ar\">خفّف ٥٠ مل من المحلول الأصلي لـ٢٥٠ مل بماء منزوع الأيونات؛ المحلول المخفف ده يحتوي ١٠٠ جزء في المليون فسفور.</div></div><div class=\"def\"><div class=\"bi-en\">Dilute 5, 10, 15, 20 and 25 mL of the diluted stock to 500-mL numbered flasks and bring to volume; these contain 1, 2, 3, 4 and 5 ppm P respectively.</div><div class=\"bi-ar\">خفّف ٥ و١٠ و١٥ و٢٠ و٢٥ مل من المحلول المخفف في دوارق ٥٠٠ مل مرقّمة وكمّل الحجم؛ فبتدّي ١ و٢ و٣ و٤ و٥ جزء في المليون فسفور على الترتيب.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Apparatus:</b> mechanical shaker and spectrophotometer. The sample is placed in a cuvette inside the instrument, light passes through the cell at the selected wavelength (660 nm), and the absorbance is read.</div><div class=\"bi-ar\"><b>الأجهزة:</b> هزاز ميكانيكي وسبكتروفوتوميتر. العينة بتتحط في كيوفيت جوه الجهاز، والضوء بيعدي خلال الخلية على الطول الموجي المختار (٦٦٠ نانومتر)، وبتتقرأ الامتصاصية.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 3</bdi> — ص ١١–١٣.</p>"
    }
   ]
  },
  {
   "id": "s4",
   "title": "س٤: البوتاسيوم",
   "topic": "البوتاسيوم",
   "badge": "Practical 4",
   "badgeType": "read",
   "quizLabel": "س٤",
   "note": "عوامل إتاحة البوتاسيوم، صوره في التربة ونسب إتاحتها، طريقة خلات الأمونيوم، والأجهزة والمحاليل القياسية.",
   "sections": [
    {
     "title": "🧪 مقدمة وعوامل إتاحة البوتاسيوم",
     "html": "<p class=\"sec-en\">Introduction and factors affecting K availability</p><div class=\"def\"><div class=\"bi-en\">Potassium (K⁺) is the third most likely element, after nitrogen and phosphorus, to limit plant productivity.</div><div class=\"bi-ar\">البوتاسيوم (K⁺) هو العنصر الثالث بعد النيتروجين والفسفور في احتمال تحديد إنتاجية النبات.</div></div><div class=\"def\"><div class=\"bi-en\">It is present in the soil solution as a positively charged cation (K⁺), and therefore it is commonly applied as fertilizer.</div><div class=\"bi-ar\">موجود في محلول التربة ككاتيون موجب الشحنة (K⁺)، وعشان كده بيتضاف كسماد بشكل شائع.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Factors affecting K availability:</b></div><div class=\"bi-ar\"><b>العوامل اللي بتأثر على إتاحة البوتاسيوم:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1. Types of soil colloids:</b> the ability of various colloids to fix K varies (2:1 colloids).</div><div class=\"bi-ar\"><b>١) أنواع غرويات التربة:</b> قدرة الغرويات المختلفة على تثبيت البوتاسيوم بتختلف (غرويات ٢:١).</div></div><div class=\"def\"><div class=\"bi-en\"><b>2. Wetting and drying of soils:</b> this physically affects the structure of the colloids.</div><div class=\"bi-ar\"><b>٢) ترطيب التربة وتجفيفها:</b> بيأثر فيزيائياً على تركيب الغرويات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3. Soil acidity (pH):</b> high pH increases the fixation of K because of less H⁺ and Al³⁺ at the exchange sites.</div><div class=\"bi-ar\"><b>٣) حموضة التربة (pH):</b> الـ pH العالي بيزيد تثبيت البوتاسيوم لقلة H⁺ و Al³⁺ على مواقع التبادل.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 4</bdi> — ص ٣ و٤.</p>"
    },
    {
     "title": "🧱 صور البوتاسيوم في التربة وإتاحتها",
     "html": "<p class=\"sec-en\">Forms of potassium in soil and their availability</p><div class=\"def\"><div class=\"bi-en\">The diagram of K forms in soil runs from water soluble K and exchangeable K, through non-exchangeable K and mineral K, down to the soil potassium reserves (K supply).</div><div class=\"bi-ar\">رسمة صور البوتاسيوم في التربة بتمشي من البوتاسيوم الذائب في الماء والمتبادل، مروراً بالبوتاسيوم غير المتبادل والبوتاسيوم المعدني، وصولاً لاحتياطي البوتاسيوم في التربة (مخزون K).</div></div><div class=\"def\"><div class=\"bi-en\">The diagram also shows the K cycle: crop residue K, leaf litter fall K, root recycling K to soil, and mining of sub-soil K.</div><div class=\"bi-ar\">الرسمة كمان بتوضح دورة البوتاسيوم: بوتاسيوم بقايا المحصول، وبوتاسيوم أوراق متساقطة، وإعادة تدوير البوتاسيوم للتربة عن طريق الجذور، واستخراج البوتاسيوم من تحت التربة.</div></div><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Form in soil / الصورة في التربة</th><th>Availability / الإتاحة</th></tr></thead><tbody><tr><td>K in primary mineral structure<br>بوتاسيوم داخل تركيب المعادن الأولية</td><td><div class=\"bi-en\">Unavailable — 90–98% of all soil K.</div><div class=\"bi-ar\">غير متاح — ٩٠–٩٨٪ من بوتاسيوم التربة.</div></td></tr><tr><td>K in non-exchangeable positions of secondary minerals<br>بوتاسيوم في مواقع غير متبادلة بالمعادن الثانوية</td><td><div class=\"bi-en\">Slowly available: fixed K is not easily exchangeable and is in equilibrium with the more available forms.</div><div class=\"bi-ar\">متاح ببطء: البوتاسيوم المثبّت مش سهل التبادل وهو في اتزان مع الصور الأكثر إتاحة.</div></td></tr><tr><td>K in exchangeable form on soil colloid surfaces<br>بوتاسيوم متبادل على أسطح غرويات التربة</td><td><div class=\"bi-en\">Readily available — 1–2% of all soil K, and about 90% of the readily available K.</div><div class=\"bi-ar\">متاح بسهولة — ١–٢٪ من بوتاسيوم التربة، وحوالي ٩٠٪ من البوتاسيوم المتاح بسهولة.</div></td></tr><tr><td>K ions soluble in water<br>أيونات بوتاسيوم ذائبة في الماء</td><td><div class=\"bi-en\">Readily available, but subject to leaching and in equilibrium with the exchangeable form.</div><div class=\"bi-ar\">متاح بسهولة، لكنه معرّض للغسيل وهو في اتزان مع الصورة المتبادلة.</div></td></tr></tbody></table></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 4</bdi> — ص ٥ و٦.</p>"
    },
    {
     "title": "⚗️ طريقة التقدير والمحاليل والأجهزة",
     "html": "<p class=\"sec-en\">Method of determination, reagents and tools</p><div class=\"def\"><div class=\"bi-en\">The neutral 1 N ammonium acetate (NH₄OAc) method, which extracts both the soluble and the exchangeable K, is the most common soil test method used to develop K fertilizer recommendations.</div><div class=\"bi-ar\">طريقة خلات الأمونيوم المتعادلة ١ عياري (NH₄OAc)، اللي بتستخلص البوتاسيوم الذائب والمتبادل مع بعض، هي أكثر طريقة اختبار تربة شائعة تُستخدم لوضع توصيات التسميد البوتاسي.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Reagents:</b> ammonium acetate (NH₄OAc) solution (1 N, pH = 7) and potassium chloride (KCl).</div><div class=\"bi-ar\"><b>المحاليل:</b> محلول خلات الأمونيوم (١ عياري، pH = ٧) وكلوريد البوتاسيوم (KCl).</div></div><div class=\"def\"><div class=\"bi-en\"><b>Tools:</b> measuring flasks, shaking bottles, filter paper, and a flame photometer.</div><div class=\"bi-ar\"><b>الأدوات:</b> دوراق مدرجة، وزجاجات رج، وورق ترشيح، وجهاز الفوتومتر اللهبي (Flame photometer).</div></div><div class=\"def\"><div class=\"bi-en\">The flame photometer works on the principle that the element in the flame emits light, and the reading is related to its concentration in the extract.</div><div class=\"bi-ar\">الفوتومتر اللهبي شغله قائم على إن العنصر في اللهب بيصدر ضوء، والقراءة بتتناسب مع تركيزه في المستخلص.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 4</bdi> — ص ٧–١٠.</p>"
    },
    {
     "title": "📋 خطوات العمل والمحاليل القياسية",
     "html": "<p class=\"sec-en\">Procedure and standard solutions</p><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Weigh accurately 20 g of soil and transfer into a shaking bottle.</div><div class=\"bi-ar\"><b>١)</b> زِن بدقة ٢٠ جم تربة وانقلها لزجاجة الرج.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Add 100 ml of 1 N ammonium acetate solution to the bottle and shake for 15 minutes.</div><div class=\"bi-ar\"><b>٢)</b> أضف ١٠٠ مل محلول خلات أمونيوم ١ عياري ورج لمدة ١٥ دقيقة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Prepare a series of K standard solutions from the stock solution of 0.005 N KCl already prepared.</div><div class=\"bi-ar\"><b>٣)</b> حضّر سلسلة محاليل بوتاسيوم قياسية من المحلول الأصلي ٠.٠٠٥ عياري KCl المجهّز.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Determine the K concentration in the extract by flame photometer.</div><div class=\"bi-ar\"><b>٤)</b> حدّد تركيز البوتاسيوم في المستخلص بالفوتومتر اللهبي.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Stock solution — KCl 0.005 N:</b> dissolve 0.3728 g of dried KCl in one litre of the extracting solution (ammonium acetate).</div><div class=\"bi-ar\"><b>المحلول الأصلي — KCl ٠.٠٠٥ عياري:</b> ذوّب ٠.٣٧٢٨ جم من KCl المجفف في لتر من محلول الاستخلاص (خلات الأمونيوم).</div></div><div class=\"def\"><div class=\"bi-en\">The standard solutions are then read and a calibration curve is drawn, plotting the instrument reading against the K concentration in ppm, and the concentration of the sample is read from that curve.</div><div class=\"bi-ar\">بعدها المحاليل القياسية بتتقرأ ويتعمل منحنى معايرة، قراءة الجهاز مقابل تركيز البوتاسيوم بالجزء في المليون، وتركيز العينة بيتقرأ من المنحنى ده.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 4</bdi> — ص ١١–١٥.</p>"
    }
   ]
  },
  {
   "id": "s5",
   "title": "س٥: الكالسيوم والماغنسيوم",
   "topic": "الكالسيوم والماغنسيوم",
   "badge": "Practical 5",
   "badgeType": "read",
   "quizLabel": "س٥",
   "note": "مبدأ الإيديتا، pH ١٢ للكالسيوم و pH ١٠ للاتنين مع بعض، المحاليل والأدلة، وخطوات المعايرة والحساب.",
   "sections": [
    {
     "title": "🎯 المبدأ: الإيديتا وتقدير الكالسيوم والماغنسيوم",
     "html": "<p class=\"sec-en\">Principle of the EDTA determination</p><div class=\"def\"><div class=\"bi-en\">EDTA-disodium salt solution is used to chelate Ca and Mg.</div><div class=\"bi-ar\">محلول ملح ثنائي الصوديوم للإيديتا (EDTA) بيُستخدم لعمل مخلب (Chelate) للكالسيوم والماغنسيوم.</div></div><div class=\"def\"><div class=\"bi-en\">Calcium is separately estimated by the versenate method using ammonium purpurate (Murexide) indicator.</div><div class=\"bi-ar\">الكالسيوم بيتقدّر لوحده بطريقة الفرسينات باستخدام دليل أمونيوم بيربيورات (موريكسيد).</div></div><div class=\"def\"><div class=\"bi-en\">Thus Mg can be obtained by deduction of Ca from the Ca + Mg content.</div><div class=\"bi-ar\">وبكده الماغنسيوم بيتحسب بالفرق: نطرح الكالسيوم من محتوى الكالسيوم + الماغنسيوم.</div></div><div class=\"def\"><div class=\"bi-en\">Both cations can also be estimated by atomic absorption spectrophotometer.</div><div class=\"bi-ar\">الاتنين كمان ممكن يتقدّروا بجهاز الامتصاص الذري (Atomic absorption spectrophotometer).</div></div><div class=\"def\"><div class=\"bi-en\">Calcium is determined at pH 12, where magnesium is quantitatively precipitated as the hydroxide and will not react with EDTA.</div><div class=\"bi-ar\">الكالسيوم بيتقدّر على pH ١٢، وعندها الماغنسيوم بيترسّب كمياً كهيدروكسيد ومابيتفاعلش مع الإيديتا.</div></div><div class=\"def\"><div class=\"bi-en\">Calcium and magnesium are determined together at pH 10, where both Ca and Mg are titrated, so the end point volume along with the EDTA concentration gives the sum of the number of moles of calcium and magnesium.</div><div class=\"bi-ar\">الكالسيوم والماغنسيوم بيتقدّروا مع بعض على pH ١٠، وعندها الاتنين بيتعايروا، فحجم نقطة النهاية مع تركيز الإيديتا بيدّي مجموع مولات الكالسيوم والماغنسيوم.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 5</bdi> — ص ٣–٥.</p>"
    },
    {
     "title": "⚗️ المحاليل والأدلة",
     "html": "<p class=\"sec-en\">Reagents and indicators</p><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Reagent / المحلول</th><th>Role / الدور</th></tr></thead><tbody><tr><td>A. Buffer solution (NH₄Cl–NH₄OH)<br>محلول منظم</td><td><div class=\"bi-en\">Keeps the titration at the alkaline pH needed for Ca + Mg.</div><div class=\"bi-ar\">بيحافظ على الـ pH القلوي اللازم لمعايرة الكالسيوم والماغنسيوم مع بعض.</div></td></tr><tr><td>B. Eriochrome black indicator<br>دليل إيريوكروم أسود</td><td><div class=\"bi-en\">Indicator for the Ca + Mg titration.</div><div class=\"bi-ar\">الدليل المستخدم في معايرة الكالسيوم والماغنسيوم مع بعض.</div></td></tr><tr><td>C. EDTA, 0.01 N<br>إيديتا ٠.٠١ عياري</td><td><div class=\"bi-en\">The titrant that chelates Ca and Mg.</div><div class=\"bi-ar\">محلول المعايرة اللي بيعمل مخلب للكالسيوم والماغنسيوم.</div></td></tr><tr><td>D. NaOH, 2 N<br>هيدروكسيد صوديوم ٢ عياري</td><td><div class=\"bi-en\">Raises the pH to 12 so Mg precipitates and only Ca is titrated.</div><div class=\"bi-ar\">بيرفع الـ pH لـ١٢ عشان الماغنسيوم يترسّب والكالسيوم بس هو اللي بيتعاير.</div></td></tr><tr><td>E. Ammonium purpurate (Murexide)<br>أمونيوم بيربيورات (موريكسيد)</td><td><div class=\"bi-en\">Indicator for the calcium titration.</div><div class=\"bi-ar\">الدليل المستخدم في معايرة الكالسيوم.</div></td></tr><tr><td>F. Standard stock calcium chloride, 0.01 N<br>كلوريد كالسيوم قياسي ٠.٠١ عياري</td><td><div class=\"bi-en\">Standard solution used with the titration.</div><div class=\"bi-ar\">المحلول القياسي المستخدم مع المعايرة.</div></td></tr></tbody></table></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 5</bdi> — ص ٦.</p>"
    },
    {
     "title": "📋 خطوات العمل: الكالسيوم لوحده",
     "html": "<p class=\"sec-en\">Procedure A — calcium</p><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Pipette a suitable aliquot of soil solution (10 ml) into a 250-ml Erlenmeyer flask.</div><div class=\"bi-ar\"><b>١)</b> اسحب حجم مناسب من محلول التربة (١٠ مل) في دورق إرلنماير ٢٥٠ مل.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Add 2–3 ml of 2 N NaOH solution, and about 50 mg ammonium purpurate indicator (Murexide).</div><div class=\"bi-ar\"><b>٢)</b> أضف ٢–٣ مل هيدروكسيد صوديوم ٢ عياري، وحوالي ٥٠ مجم دليل أمونيوم بيربيورات (موريكسيد).</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Titrate with 0.01 N EDTA. The colour changes from red to lavender or purple.</div><div class=\"bi-ar\"><b>٣)</b> عاير بـ٠.٠١ عياري إيديتا. اللون بيتغير من أحمر إلى بنفسجي فاتح أو بنفسجي.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 5</bdi> — ص ٧.</p>"
    },
    {
     "title": "📋 خطوات العمل: الكالسيوم والماغنسيوم مع بعض",
     "html": "<p class=\"sec-en\">Procedure B — Ca + Mg</p><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Pipette a suitable aliquot of soil solution (10 ml) into a 250-ml Erlenmeyer flask.</div><div class=\"bi-ar\"><b>١)</b> اسحب حجم مناسب من محلول التربة (١٠ مل) في دورق إرلنماير ٢٥٠ مل.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Add 3–5 ml buffer solution.</div><div class=\"bi-ar\"><b>٢)</b> أضف ٣–٥ مل محلول منظم.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Add a few drops of eriochrome black indicator.</div><div class=\"bi-ar\"><b>٣)</b> أضف كام نقطة من دليل إيريوكروم أسود.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Titrate with 0.01 N EDTA until the colour changes from purple to blue.</div><div class=\"bi-ar\"><b>٤)</b> عاير بـ٠.٠١ عياري إيديتا لحد ما اللون يتغير من بنفسجي إلى أزرق.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Calculation:</b> Ca (meq/L) = (V₁ × N × 1000) ÷ V, where V₁ is the volume of EDTA titrated for the sample (ml), N is the normality of the EDTA solution, and V is the volume of soil solution used (ml).</div><div class=\"bi-ar\"><b>الحساب:</b> الكالسيوم (مللي مكافئ/لتر) = (V₁ × العيارية × ١٠٠٠) ÷ V، حيث V₁ حجم الإيديتا المستهلك في المعايرة (مل)، والعيارية هي عيارية محلول الإيديتا، وV حجم محلول التربة المستخدم (مل).</div></div><div class=\"def\"><div class=\"bi-en\">Magnesium is then obtained by subtracting the calcium result from the Ca + Mg result.</div><div class=\"bi-ar\">وبعدها الماغنسيوم بيتحسب بطرح نتيجة الكالسيوم من نتيجة الكالسيوم + الماغنسيوم.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 5</bdi> — ص ٨ و٩.</p>"
    }
   ]
  },
  {
   "id": "s6",
   "title": "س٦: الكلوريد",
   "topic": "الكلوريد",
   "badge": "Practical 6",
   "badgeType": "read",
   "quizLabel": "س٦",
   "note": "الكلوريد في مستخلص التشبع، معايرة نترات الفضة وكرومات البوتاسيوم، البلانك، ومعايرة المحلول والحساب.",
   "sections": [
    {
     "title": "🎯 المبدأ والاستخلاص",
     "html": "<p class=\"sec-en\">Principle and extraction</p><div class=\"def\"><div class=\"bi-en\">Soluble chloride (Cl) is obtained in the saturation extract, and its concentration in the extract is determined by silver nitrate titration.</div><div class=\"bi-ar\">الكلوريد الذائب (Cl) بيتحصل عليه في مستخلص التشبع، وتركيزه في المستخلص بيتحدد بمعايرة نترات الفضة.</div></div><div class=\"def\"><div class=\"bi-en\">This method quantifies the concentration of Cl (meq/L) in the saturation paste extract.</div><div class=\"bi-ar\">الطريقة دي بتقدّر تركيز الكلوريد (مللي مكافئ/لتر) في مستخلص العجينة المشبعة.</div></div><div class=\"def\"><div class=\"bi-en\">Chloride may also be determined using an anion selective electrode (potentiometric).</div><div class=\"bi-ar\">الكلوريد ممكن كمان يتحدد باستخدام قطب انتقائي للأنيونات (طريقة جهدية).</div></div><div class=\"def\"><div class=\"bi-en\">Soluble Cl is obtained in a water extract from a saturated paste, as for the pH and EC determinations.</div><div class=\"bi-ar\">الكلوريد الذائب بيتحصل عليه في مستخلص مائي من العجينة المشبعة، زي ما بنعمل في قياس pH و EC.</div></div><div class=\"def\"><div class=\"bi-en\">The suspension is filtered using Whatman No.1 filter paper to exclude any soil particles.</div><div class=\"bi-ar\">المعلّق بيترشّح بورق ترشيح واتمان رقم ١ عشان نستبعد أي حبيبات تربة.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 6</bdi> — ص ٣–٦.</p>"
    },
    {
     "title": "⚗️ المحاليل",
     "html": "<p class=\"sec-en\">Reagents</p><div class=\"def\"><div class=\"bi-en\"><b>A. Potassium chromate (K₂CrO₄), 5% in water:</b> dissolve 5 g K₂CrO₄ in 50 mL DI water; add dropwise 1 N silver nitrate (AgNO₃) until a slight permanent red precipitate is formed; filter and bring to 100-mL volume with DI water.</div><div class=\"bi-ar\"><b>أ. كرومات البوتاسيوم ٥٪ في الماء:</b> ذوّب ٥ جم K₂CrO₄ في ٥٠ مل ماء منزوع الأيونات، أضف نقطة بنقطة نترات فضة ١ عياري لحد ما يتكوّن راسب أحمر خفيف ثابت، رشّح وكمّل الحجم لـ١٠٠ مل بماء منزوع الأيونات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>B. Silver nitrate (AgNO₃), 0.01 N:</b> dry 3–4 g AgNO₃ in an oven at 105 °C for 2 hours, cool in a desiccator and store in a tightly stoppered bottle; dissolve 1.696 g of the dried AgNO₃ in DI water and bring to 1-L volume.</div><div class=\"bi-ar\"><b>ب. نترات الفضة ٠.٠١ عياري:</b> جفّف ٣–٤ جم AgNO₃ في فرن على ١٠٥ °م لمدة ساعتين، برّدها في مجفف واحفظها في زجاجة مقفولة بإحكام؛ ذوّب ١.٦٩٦ جم من AgNO₃ المجفف في ماء منزوع الأيونات وكمّل لـ١ لتر.</div></div><div class=\"def\"><div class=\"bi-en\"><b>C. Sodium chloride (NaCl), 0.01 N:</b> dry 2–3 g NaCl in an oven at 110 °C for 3 hours, cool in a desiccator and store in a tightly stoppered bottle; dissolve 0.585 g of the dried NaCl in DI water and bring to 1-L volume.</div><div class=\"bi-ar\"><b>ج. كلوريد الصوديوم ٠.٠١ عياري:</b> جفّف ٢–٣ جم NaCl في فرن على ١١٠ °م لمدة ٣ ساعات، برّدها في مجفف واحفظها في زجاجة مقفولة؛ ذوّب ٠.٥٨٥ جم من NaCl المجفف في ماء منزوع الأيونات وكمّل لـ١ لتر.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 6</bdi> — ص ٤ و٥.</p>"
    },
    {
     "title": "📋 القياس والمعايرة والحساب",
     "html": "<p class=\"sec-en\">Measurement, standardization and calculation</p><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Pipette 5–10 mL of the soil saturation extract into a wide-mouth Erlenmeyer flask (150 mL).</div><div class=\"bi-ar\"><b>١)</b> اسحب ٥–١٠ مل من مستخلص تشبع التربة في دورق إرلنماير واسع الفوهة (١٥٠ مل).</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Add 4 drops of 5% K₂CrO₄ solution.</div><div class=\"bi-ar\"><b>٢)</b> أضف ٤ نقط من محلول كرومات البوتاسيوم ٥٪.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Titrate against 0.01 N AgNO₃ until a permanent reddish-brown colour appears.</div><div class=\"bi-ar\"><b>٣)</b> عاير بـ٠.٠١ عياري نترات فضة لحد ما يظهر لون بني محمر ثابت.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Always run two blanks containing all reagents but no soil, and treat them in exactly the same way as the samples.</div><div class=\"bi-ar\"><b>٤)</b> شغّل دايماً بلانكين فيه كل المحاليل من غير تربة، وعاملهم بنفس طريقة العينات بالظبط.</div></div><div class=\"def\"><div class=\"bi-en\"><b>5.</b> Subtract the blank titration reading from the readings for all samples.</div><div class=\"bi-ar\"><b>٥)</b> اطرح قراءة معايرة البلانك من قراءات كل العينات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>6.</b> To standardize the AgNO₃: pipette 10 mL of 0.01 N NaCl, add 4 drops of 5% K₂CrO₄, titrate against 0.01 N AgNO₃ to the permanent reddish-brown colour, take the reading and calculate the AgNO₃ normality.</div><div class=\"bi-ar\"><b>٦)</b> لمعايرة تركيز نترات الفضة: اسحب ١٠ مل من NaCl ٠.٠١ عياري، أضف ٤ نقط كرومات ٥٪، عاير بـ AgNO₃ ٠.٠١ عياري لحد اللون البني المحمر الثابت، وخد القراءة واحسب عيارية نترات الفضة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Calculation:</b> Cl (meq/L) = ((V − B) × N × 1000) ÷ V₁, where V is the volume of 0.01 N AgNO₃ titrated for the sample (mL), B is the blank titration volume (mL), V₁ is the volume of extract used for titration (mL), and N is the normality of the AgNO₃ solution.</div><div class=\"bi-ar\"><b>الحساب:</b> الكلوريد (مللي مكافئ/لتر) = ((V − B) × العيارية × ١٠٠٠) ÷ V₁، حيث V حجم نترات الفضة ٠.٠١ عياري المستهلك للعينة (مل)، وB حجم معايرة البلانك (مل)، وV₁ حجم المستخلص المستخدم في المعايرة (مل)، والعيارية هي عيارية محلول نترات الفضة.</div></div><p class=\"src-line\">المصدر: <bdi dir=\"ltr\">ASS 418 — Practical 6</bdi> — ص ٧–١٠.</p>"
    }
   ]
  },
  {
   "id": "s7",
   "title": "س٧: تحليل النبات وأخذ العينات",
   "topic": "تحليل النبات",
   "badge": "Plant 1",
   "badgeType": "read",
   "quizLabel": "س٧",
   "note": "يعني إيه تحليل نبات، أهدافه، خطواته، شروط أخذ العينة، النباتات اللي تتجنبها، وعدم تجانس العناصر.",
   "sections": [
    {
     "title": "🌿 يعني إيه تحليل نبات؟",
     "html": "<p class=\"sec-en\">What is plant analysis?</p><div class=\"def\"><div class=\"bi-en\">Plant analysis, sometimes referred to as leaf analysis, is a technique that determines the elemental content of a particular plant part.</div><div class=\"bi-ar\">تحليل النبات، وأحياناً بيتسمى تحليل الأوراق، هو طريقة لتحديد المحتوى العنصري لجزء معيّن من النبات.</div></div><div class=\"def\"><div class=\"bi-en\">Normally, plant analysis refers to a laboratory analysis of collected plant tissue.</div><div class=\"bi-ar\">وعادةً تحليل النبات معناه تحليل معملي لأنسجة نباتية تم جمعها.</div></div><div class=\"def\"><div class=\"bi-en\">Plant analysis, as a diagnostic technique, has a considerable history of application.</div><div class=\"bi-ar\">تحليل النبات كطريقة تشخيص له تاريخ طويل في التطبيق.</div></div><div class=\"def\"><div class=\"bi-en\">More recently, plant analysis results are being used to determine the combined soil and crop nutrient element status, from which a prescribed lime and fertilizer recommendation can be made.</div><div class=\"bi-ar\">وحالياً نتايج تحليل النبات بتُستخدم لتحديد الحالة الغذائية المشتركة للتربة والمحصول، ومنها تتحدد توصية الجير والسماد المطلوبة.</div></div><div class=\"def\"><div class=\"bi-en\">Using a sequence of plant analyses to track or log changes in nutrient element status during the growing season, growers can determine when supplemental fertilizer treatments are needed.</div><div class=\"bi-ar\">باستخدام سلسلة تحليلات نبات لمتابعة وتسجيل تغيّر الحالة الغذائية خلال موسم النمو، المزارع يقدر يحدد إمتى محتاج جرعات سماد إضافية.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "🎯 أهداف تحليل النبات",
     "html": "<p class=\"sec-en\">Objectives of plant analysis</p><div class=\"def\"><div class=\"bi-en\">A number of objectives in utilizing plant analysis results have been proposed, most frequently:</div><div class=\"bi-ar\">في كذا هدف لاستخدام نتايج تحليل النبات، وأكثرها شيوعاً:</div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Verification of deficiency symptoms.</div><div class=\"bi-ar\"><b>١)</b> التأكد من أعراض النقص.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Evaluation of the nutritional status of the soil/crop environment.</div><div class=\"bi-ar\"><b>٢)</b> تقييم الحالة الغذائية لبيئة التربة والمحصول.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Determination of nutrient element needs for the sampled and/or future crop.</div><div class=\"bi-ar\"><b>٣)</b> تحديد احتياج العناصر للمحصول اللي اتاخدت منه العينة و/أو المحصول الجاي.</div></div><div class=\"def\"><div class=\"bi-en\">A plant analysis is carried out as a series of steps: sampling, sample preparation, laboratory analysis, and interpretation.</div><div class=\"bi-ar\">تحليل النبات بيتنفذ كسلسلة خطوات: أخذ العينة، وتحضير العينة، والتحليل المعملي، وتفسير النتائج.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "🧺 أخذ عينة النبات: الشروط والمكوّنات",
     "html": "<p class=\"sec-en\">Sampling techniques and components</p><div class=\"def\"><div class=\"bi-en\">Since plant species, age, plant part and time sampled are variables that affect the interpretation of a plant analysis result, careful sampling is important.</div><div class=\"bi-ar\">بما إن نوع النبات وعمره والجزء المأخوذ ووقت الأخذ كلها متغيرات بتأثر على تفسير نتيجة التحليل، فأخذ العينة بعناية مهم جداً.</div></div><div class=\"def\"><div class=\"bi-en\">In addition, most of the essential elements are not equally distributed in the plant or within its parts.</div><div class=\"bi-ar\">وكمان معظم العناصر الأساسية مش موزعة بالتساوي في النبات ولا جوه الجزء الواحد.</div></div><div class=\"def\"><div class=\"bi-en\"><b>The important components for proper plant tissue collection:</b></div><div class=\"bi-ar\"><b>المكوّنات المهمة لجمع عينة نسيج نباتي سليمة:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Definite plant part taken at a specific location on the plant.</div><div class=\"bi-ar\"><b>١)</b> جزء نباتي محدد بيتاخد من مكان محدد على النبات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Stage of plant growth or specific time of sampling.</div><div class=\"bi-ar\"><b>٢)</b> مرحلة نمو النبات أو وقت محدد لأخذ العينة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Number of parts taken per plant.</div><div class=\"bi-ar\"><b>٣)</b> عدد الأجزاء المأخوذة من كل نبات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Number of plants selected for sampling.</div><div class=\"bi-ar\"><b>٤)</b> عدد النباتات اللي بتتاخد منها العينة.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "🚫 نباتات لازم نتجنبها",
     "html": "<p class=\"sec-en\">Plants to be avoided</p><div class=\"def\"><div class=\"bi-en\">Plants to be avoided are ones that:</div><div class=\"bi-ar\">النباتات اللي لازم نتجنبها هي اللي:</div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Have been under long climatic or nutritional stress.</div><div class=\"bi-ar\"><b>١)</b> كانت تحت إجهاد مناخي أو غذائي لفترة طويلة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Have been damaged mechanically or by insects.</div><div class=\"bi-ar\"><b>٢)</b> اتضررت ميكانيكياً أو بالحشرات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Are infested with disease.</div><div class=\"bi-ar\"><b>٣)</b> مصابة بمرض.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Are covered with dust or soil, or foliar-applied spray materials, unless these extraneous substances can be removed effectively.</div><div class=\"bi-ar\"><b>٤)</b> مغطاة بتراب أو طين أو مواد رش ورقية، إلا لو المواد الغريبة دي اتشالت بكفاءة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>5.</b> Are border row plants or shaded leaves within the plant canopy.</div><div class=\"bi-ar\"><b>٥)</b> نباتات الصفوف الحدودية أو الأوراق المظللة داخل ظلة النبات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>6.</b> Contain dead plant tissue.</div><div class=\"bi-ar\"><b>٦)</b> فيها أنسجة نباتية ميتة.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "⚖️ عدم تجانس العناصر داخل النبات",
     "html": "<p class=\"sec-en\">Lack of homogeneity</p><div class=\"def\"><div class=\"bi-en\">How a plant tissue sample is selected is important because the distribution of the essential elements within the plant, and even within any part of the plant, is not homogeneous due to a number of factors.</div><div class=\"bi-ar\">طريقة اختيار عينة النسيج النباتي مهمة لأن توزيع العناصر الأساسية في النبات، وحتى جوه الجزء الواحد، مش متجانس لعدة أسباب.</div></div><div class=\"def\"><div class=\"bi-en\">For example, as plant tissues mature, there are changes due to the movement of mobile elements from the older tissue to newly developing tissues.</div><div class=\"bi-ar\">مثلاً، مع نضج أنسجة النبات بيحصل تغيّر بسبب انتقال العناصر المتحركة من الأنسجة القديمة للأنسجة الجديدة النامية.</div></div><div class=\"def\"><div class=\"bi-en\">There is also an accumulation of non-mobile elements.</div><div class=\"bi-ar\">وكمان فيه تراكم للعناصر غير المتحركة.</div></div><div class=\"def\"><div class=\"bi-en\">And a reduction in dry matter content.</div><div class=\"bi-ar\">وانخفاض في محتوى المادة الجافة.</div></div><div class=\"def\"><div class=\"bi-en\">Sampling must be random and fully representative of the quantity of the material to be analyzed, and the balanced part of the sample required for analysis must represent all the existing properties in the sample.</div><div class=\"bi-ar\">أخذ العينة لازم يكون عشوائي وممثّل تمثيل كامل لكمية المادة اللي هتتحلل، والجزء المتوازن من العينة المطلوب للتحليل لازم يمثّل كل الخصائص الموجودة في العينة.</div></div><div class=\"def\"><div class=\"bi-en\">Where the sample is taken for analysis may vary depending on the type, stage of maturity, age, soil type and agricultural operations.</div><div class=\"bi-ar\">مكان أخذ العينة للتحليل ممكن يختلف حسب النوع ومرحلة النضج والعمر ونوع التربة والعمليات الزراعية.</div></div><p class=\"src-line\">المصدر: .</p>"
    }
   ]
  },
  {
   "id": "s8",
   "title": "س٨: تحضير العينة والتجفيف",
   "topic": "تحضير العينة",
   "badge": "Plant 2",
   "badgeType": "read",
   "quizLabel": "س٨",
   "note": "الغسل وإزالة التلوث، صور الماء الثلاث، طرق التجفيف ومدته، وحسابات الرطوبة الأولية والثانوية، والطحن.",
   "sections": [
    {
     "title": "📦 تحضير العينة قبل ما تروح المعمل",
     "html": "<p class=\"sec-en\">Preparing the sample before it reaches the laboratory</p><div class=\"def\"><div class=\"bi-en\">Fresh plant tissue should not be placed in plastic bags unless the temperature is kept below 40 °F (5 °C).</div><div class=\"bi-ar\">النسيج النباتي الطازج ما يتحطش في أكياس بلاستيك إلا لو الحرارة أقل من ٤٠ فهرنهايت (٥ °م).</div></div><div class=\"def\"><div class=\"bi-en\">Air drying the tissue prior to shipment to the plant analysis laboratory will minimize the loss in dry weight.</div><div class=\"bi-ar\">تجفيف النسيج في الهواء قبل شحنه لمعمل تحليل النبات بيقلل فقد الوزن الجاف لأقل حد.</div></div><div class=\"def\"><div class=\"bi-en\">If at all possible, plant tissue should be delivered to the laboratory within 24 hours of collection.</div><div class=\"bi-ar\">ولو ممكن، النسيج النباتي لازم يوصل المعمل في خلال ٢٤ ساعة من جمعه.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "🚿 الغسل وإزالة التلوث",
     "html": "<p class=\"sec-en\">Decontamination procedure</p><div class=\"def\"><div class=\"bi-en\">The most effective decontamination procedure is to wash quickly (20 to 30 seconds) fresh, rubbing the tissue surface gently with the fingers.</div><div class=\"bi-ar\">أكفأ طريقة لإزالة التلوث هي الغسل السريع (٢٠–٣٠ ثانية) للنسيج الطازج مع دعك سطح النسيج برفق بالأصابع.</div></div><div class=\"def\"><div class=\"bi-en\">The detergent solution is then quickly washed from the tissue surface with flowing pure water.</div><div class=\"bi-ar\">بعدها محلول المنظف بيتغسل بسرعة من سطح النسيج بماء نقي جاري.</div></div><div class=\"def\"><div class=\"bi-en\">It should be remembered that elemental concentration is based on the dry weight of tissue; therefore, any condition that affects the dry weight of collected plant tissue will affect its elemental composition.</div><div class=\"bi-ar\">لازم نفتكر إن التركيز العنصري بيتحسب على الوزن الجاف للنسيج، فأي ظرف بيأثر على الوزن الجاف للنسيج المجمّع هيأثر على تركيبه العنصري.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "💧 صور الماء في النبات وطرق التجفيف",
     "html": "<p class=\"sec-en\">Forms of water in the plant and drying methods</p><div class=\"def\"><div class=\"bi-en\">There is water in the plant in three different forms:</div><div class=\"bi-ar\">الماء في النبات موجود في ثلاث صور مختلفة:</div></div><div class=\"def\"><div class=\"bi-en\"><b>1. Free water:</b> it represents the majority of the water found in the tissues and is easy to remove.</div><div class=\"bi-ar\"><b>١) الماء الحر:</b> بيمثّل معظم الماء الموجود في الأنسجة وسهل الإزالة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2. Hygroscopic water:</b> water associated with absorption on the cell wall components; it is difficult to remove and needs a temperature higher than 101–103 °C.</div><div class=\"bi-ar\"><b>٢) الماء الاسترطابي:</b> ماء مرتبط بالامتزاز على مكونات الجدار الخلوي، وصعب إزالته ويحتاج حرارة أعلى من ١٠١–١٠٣ °م.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3. Chemically bound water:</b> water chemically linked with carbohydrates and protein; it cannot be removed without breaking the bonds, and needs heating to about 105–120 °C.</div><div class=\"bi-ar\"><b>٣) الماء المرتبط كيميائياً:</b> ماء مرتبط كيميائياً بالكربوهيدرات والبروتين، وما ينفعش يتشال من غير كسر الروابط، ويحتاج تسخين لحوالي ١٠٥–١٢٠ °م.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Separating moisture using temperature:</b></div><div class=\"bi-ar\"><b>فصل الرطوبة باستخدام الحرارة:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Electric oven under normal atmospheric pressure (100–105 °C).</div><div class=\"bi-ar\"><b>١)</b> فرن كهربائي تحت الضغط الجوي العادي (١٠٠–١٠٥ °م).</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Electric oven under normal atmospheric pressure with a fan.</div><div class=\"bi-ar\"><b>٢)</b> فرن كهربائي تحت الضغط الجوي العادي مع مروحة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Oven under vacuum (70 °C and 50 cm mercury).</div><div class=\"bi-ar\"><b>٣)</b> فرن تحت تفريغ (٧٠ °م و٥٠ سم زئبق).</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "⏱️ مدة التجفيف",
     "html": "<p class=\"sec-en\">Period of drying</p><div class=\"def\"><div class=\"bi-en\">The period of drying depends on many factors:</div><div class=\"bi-ar\">مدة التجفيف بتعتمد على عوامل كتير:</div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> The degree of temperature of drying.</div><div class=\"bi-ar\"><b>١)</b> درجة حرارة التجفيف.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> The type of sample.</div><div class=\"bi-ar\"><b>٢)</b> نوع العينة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> The degree of moisture.</div><div class=\"bi-ar\"><b>٣)</b> درجة الرطوبة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> The type of humidity.</div><div class=\"bi-ar\"><b>٤)</b> نوع الرطوبة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>5.</b> Method of distribution in the sample.</div><div class=\"bi-ar\"><b>٥)</b> طريقة التوزيع في العينة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>6.</b> The size of the sample molecules.</div><div class=\"bi-ar\"><b>٦)</b> حجم جزيئات العينة.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "🧮 الرطوبة الأولية والثانوية والحسابات",
     "html": "<p class=\"sec-en\">Primary and secondary moisture and the calculations</p><div class=\"def\"><div class=\"bi-en\">The primary moisture is obtained by drying at 70–80 °C under normal atmospheric pressure, which is the elimination of free water: 50–90% in green parts and 7–15% in seeds and hard parts.</div><div class=\"bi-ar\">الرطوبة الأولية بتتحصل عليها بالتجفيف على ٧٠–٨٠ °م تحت الضغط الجوي العادي، وهي إزالة الماء الحر: ٥٠–٩٠٪ في الأجزاء الخضراء و٧–١٥٪ في البذور والأجزاء الصلبة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Primary moisture % = ((fresh weight − dry weight at 70 °C) × 100) ÷ fresh weight</b></div><div class=\"bi-ar\"><b>الرطوبة الأولية ٪ = ((الوزن الطازج − الوزن الجاف على ٧٠ °م) × ١٠٠) ÷ الوزن الطازج</b></div></div><div class=\"def\"><div class=\"bi-en\">The secondary moisture is obtained by drying at 105 °C under normal atmospheric pressure, and represents 2–5%.</div><div class=\"bi-ar\">الرطوبة الثانوية بتتحصل عليها بالتجفيف على ١٠٥ °م تحت الضغط الجوي العادي، وبتمثّل ٢–٥٪.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Secondary moisture % = ((dry weight at 70 °C − dry weight at 105 °C) × 100) ÷ fresh weight</b></div><div class=\"bi-ar\"><b>الرطوبة الثانوية ٪ = ((الوزن الجاف على ٧٠ °م − الوزن الجاف على ١٠٥ °م) × ١٠٠) ÷ الوزن الطازج</b></div></div><div class=\"def\"><div class=\"bi-en\">Total moisture = primary moisture + secondary moisture.</div><div class=\"bi-ar\">الرطوبة الكلية = الرطوبة الأولية + الرطوبة الثانوية.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Total moisture % = ((fresh weight − dry weight at 105 °C) × 100) ÷ fresh weight</b></div><div class=\"bi-ar\"><b>الرطوبة الكلية ٪ = ((الوزن الطازج − الوزن الجاف على ١٠٥ °م) × ١٠٠) ÷ الوزن الطازج</b></div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "⚙️ الطحن وتجهيز العينة للتحليل",
     "html": "<p class=\"sec-en\">Milling and preparing the sample for analysis</p><div class=\"def\"><div class=\"bi-en\">If the milling device is made of steel, Fe will be added to the sample; and if the particle size reduction device has brass fittings, copper (Cu) and zinc (Zn) will be added to the sample.</div><div class=\"bi-ar\">لو جهاز الطحن من الصلب، بيتضاف حديد (Fe) للعينة؛ ولو جهاز تصغير الحبيبات فيه وصلات نحاس أصفر، بيتضاف نحاس (Cu) وزنك (Zn) للعينة.</div></div><div class=\"def\"><div class=\"bi-en\">Oven drying at 70 °C and sample size reduction (milling) prepares the sample for laboratory analysis.</div><div class=\"bi-ar\">التجفيف في الفرن على ٧٠ °م وتصغير حجم العينة (الطحن) بيجهّز العينة للتحليل المعملي.</div></div><div class=\"def\"><div class=\"bi-en\">Then the organic matter in the tissue must be destroyed by either wet acid oxidation or high temperature dry ashing, in order to bring the elements into a suitable form for analysis.</div><div class=\"bi-ar\">بعدها المادة العضوية في النسيج لازم تتكسّر إما بالأكسدة الحمضية الرطبة أو بالحرق الجاف على حرارة عالية، عشان العناصر تتحول لصورة مناسبة للتحليل.</div></div><p class=\"src-line\">المصدر: .</p>"
    }
   ]
  },
  {
   "id": "s9",
   "title": "س٩: الحرق الجاف",
   "topic": "الحرق الجاف",
   "badge": "Plant 3",
   "badgeType": "read",
   "quizLabel": "س٩",
   "note": "مبدأ الحرق الجاف والبواتق، مزاياه وعيوبه، وخطوات العمل من الوزن للترشيح.",
   "sections": [
    {
     "title": "🔥 مبدأ الحرق الجاف",
     "html": "<p class=\"sec-en\">Principle of dry ashing</p><div class=\"def\"><div class=\"bi-en\">Dry ashing procedures use a high temperature muffle furnace capable of maintaining temperatures between 500 and 600 °C.</div><div class=\"bi-ar\">الحرق الجاف بيستخدم فرن حرق (Muffle furnace) على حرارة عالية يقدر يحافظ على ٥٠٠–٦٠٠ °م.</div></div><div class=\"def\"><div class=\"bi-en\">Water and other volatile materials are vaporized, and organic substances are burned in the presence of the oxygen in air to CO₂, H₂O and N₂.</div><div class=\"bi-ar\">الماء والمواد المتطايرة بتتبخر، والمواد العضوية بتحترق في وجود أكسجين الهواء لـ CO₂ و H₂O و N₂.</div></div><div class=\"def\"><div class=\"bi-en\">Most minerals are converted to oxides, sulfates, phosphates, chlorides or silicates.</div><div class=\"bi-ar\">معظم المعادن بتتحول لأكاسيد أو كبريتات أو فوسفات أو كلوريدات أو سيليكات.</div></div><div class=\"def\"><div class=\"bi-en\">The sample is weighed before and after ashing to determine the concentration of ash present, and the ash content can be expressed on a dry basis.</div><div class=\"bi-ar\">العينة بتتوزن قبل الحرق وبعده لتحديد تركيز الرماد الناتج، ومحتوى الرماد ممكن يتعبّر على أساس جاف.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "🥣 البواتق وأنواعها",
     "html": "<p class=\"sec-en\">Crucibles and their types</p><div class=\"def\"><div class=\"bi-en\">There are a number of different types of crucible available for ashing samples, including quartz, Pyrex, porcelain, steel and platinum.</div><div class=\"bi-ar\">في أنواع كتير من البواتق المستخدمة في حرق العينات: كوارتز، وبايركس، وبورسلين، وصلب، وبلاتين.</div></div><div class=\"def\"><div class=\"bi-en\">Selection of an appropriate crucible depends on the sample being analyzed and the furnace temperature used.</div><div class=\"bi-ar\">اختيار البوتقة المناسبة بيعتمد على العينة اللي بتتحلل وحرارة الفرن المستخدمة.</div></div><div class=\"def\"><div class=\"bi-en\">The most widely used crucibles are made from porcelain.</div><div class=\"bi-ar\">أكثر البواتق استخداماً هي المصنوعة من البورسلين.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Advantages of porcelain crucibles:</b> relatively inexpensive, can be used up to high temperatures (&lt; 1200 °C), easy to clean, and resistant to acids.</div><div class=\"bi-ar\"><b>مزايا بواتق البورسلين:</b> سعرها معقول، وتتحمل حرارات عالية (أقل من ١٢٠٠ °م)، وسهلة التنظيف، ومقاومة للأحماض.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Disadvantages of porcelain crucibles:</b> corroded by alkaline samples, and prone to cracking if they experience rapid temperature changes.</div><div class=\"bi-ar\"><b>عيوب بواتق البورسلين:</b> بتتآكل بالعينات القلوية، ومعرّضة للتشقق لو حصل تغيّر سريع في الحرارة.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "⚖️ مزايا وعيوب الحرق الجاف",
     "html": "<p class=\"sec-en\">Advantages and disadvantages of dry ashing</p><div class=\"def\"><div class=\"bi-en\"><b>Advantages:</b></div><div class=\"bi-ar\"><b>المزايا:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Safe.</div><div class=\"bi-ar\"><b>١)</b> آمن.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Many samples can be analyzed simultaneously and it is not labour intensive.</div><div class=\"bi-ar\"><b>٢)</b> ممكن تتحلل عينات كتير في نفس الوقت، ومش محتاج مجهود بشري كبير.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> The ash can be analyzed for specific mineral content.</div><div class=\"bi-ar\"><b>٣)</b> الرماد ممكن يتحلل لتحديد محتوى معدني معيّن.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Disadvantages:</b></div><div class=\"bi-ar\"><b>العيوب:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Long time required (12–24 hours).</div><div class=\"bi-ar\"><b>١)</b> وقت طويل (١٢–٢٤ ساعة).</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Muffle furnaces are quite costly to run due to electrical costs.</div><div class=\"bi-ar\"><b>٢)</b> تشغيل فرن الحرق مكلف بسبب الكهرباء.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Loss of volatile minerals at high temperatures, e.g. Cu, Fe, Pb, Hg, Ni and Zn.</div><div class=\"bi-ar\"><b>٣)</b> فقد المعادن المتطايرة على الحرارة العالية، زي النحاس والحديد والرصاص والزئبق والنيكل والزنك.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "📋 خطوات العمل",
     "html": "<p class=\"sec-en\">Procedure</p><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Weigh 1 g of dry, ground plant material in a porcelain crucible.</div><div class=\"bi-ar\"><b>١)</b> زِن ١ جم من نبات جاف ومطحون في بوتقة بورسلين.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Ignite in a muffle furnace by slowly raising the temperature to 550 °C.</div><div class=\"bi-ar\"><b>٢)</b> احرق في فرن الحرق برفع الحرارة بالتدريج لحد ٥٥٠ °م.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Continue ashing for 6 hours after attaining 550 °C.</div><div class=\"bi-ar\"><b>٣)</b> كمّل الحرق ٦ ساعات بعد الوصول لـ٥٥٠ °م.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Wet the ash with five drops of DI water, then add 10 mL of 0.36 N sulfuric acid solution into the porcelain crucible.</div><div class=\"bi-ar\"><b>٤)</b> بلّل الرماد بخمس نقط ماء منزوع الأيونات، وبعدها أضف ١٠ مل محلول حمض كبريتيك ٠.٣٦ عياري في بوتقة البورسلين.</div></div><div class=\"def\"><div class=\"bi-en\"><b>5.</b> Filter through Whatman No.1 filter paper into a 50-mL volumetric flask and bring to volume.</div><div class=\"bi-ar\"><b>٥)</b> رشّح بورق واتمان رقم ١ في دورق حجمي ٥٠ مل وكمّل الحجم.</div></div><div class=\"def\"><div class=\"bi-en\"><b>6.</b> The filtrate is ready for determination.</div><div class=\"bi-ar\"><b>٦)</b> الراشح جاهز للتقدير.</div></div><p class=\"src-line\">المصدر: .</p>"
    }
   ]
  },
  {
   "id": "s10",
   "title": "س١٠: الهضم الرطب",
   "topic": "الهضم الرطب",
   "badge": "Plant 4",
   "badgeType": "read",
   "quizLabel": "س١٠",
   "note": "خلطات الأحماض، عيوب الهضم الرطب والاحتياطات، والمقارنة مع الحرق الجاف، وطريقة كبريتيك + بيركلوريك.",
   "sections": [
    {
     "title": "🧪 مبدأ الهضم الرطب",
     "html": "<p class=\"sec-en\">Principle of wet ashing (wet digestion)</p><div class=\"def\"><div class=\"bi-en\">The purpose of wet ashing is to oxidize the organic material using strong oxidizing acids at a temperature lower than that used in dry ashing.</div><div class=\"bi-ar\">الغرض من الهضم الرطب هو أكسدة المادة العضوية باستخدام أحماض مؤكسدة قوية على حرارة أقل من اللي بتُستخدم في الحرق الجاف.</div></div><div class=\"def\"><div class=\"bi-en\">The method of wet ashing is used in many different ways, with different acid mixtures:</div><div class=\"bi-ar\">طريقة الهضم الرطب بتُستخدم بصور مختلفة، بخلطات أحماض مختلفة:</div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> H₂SO₄ + HNO₃</div><div class=\"bi-ar\"><b>١)</b> حمض كبريتيك + حمض نيتريك</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> H₂SO₄ + HNO₃ + HClO₄</div><div class=\"bi-ar\"><b>٢)</b> كبريتيك + نيتريك + بيركلوريك</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> H₂SO₄ + HNO₃ + H₂O₂</div><div class=\"bi-ar\"><b>٣)</b> كبريتيك + نيتريك + ماء أكسجين</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> H₂SO₄ + H₂O₂</div><div class=\"bi-ar\"><b>٤)</b> كبريتيك + ماء أكسجين</div></div><div class=\"def\"><div class=\"bi-en\"><b>5.</b> H₂SO₄ + HClO₄</div><div class=\"bi-ar\"><b>٥)</b> كبريتيك + بيركلوريك</div></div><div class=\"def\"><div class=\"bi-en\"><b>6.</b> HClO₄ + H₂O₂</div><div class=\"bi-ar\"><b>٦)</b> بيركلوريك + ماء أكسجين</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "⚠️ العيوب والاحتياطات",
     "html": "<p class=\"sec-en\">Disadvantages and precautions</p><div class=\"def\"><div class=\"bi-en\"><b>Disadvantages:</b></div><div class=\"bi-ar\"><b>العيوب:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Adsorption of some elements on the glass pots.</div><div class=\"bi-ar\"><b>١)</b> امتزاز بعض العناصر على أواني الزجاج.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Adsorption of some elements on the surface of silica in the sample.</div><div class=\"bi-ar\"><b>٢)</b> امتزاز بعض العناصر على سطح السيليكا في العينة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> The presence of nitric acid (HNO₃) is not suitable for the determination of nitrogen.</div><div class=\"bi-ar\"><b>٣)</b> وجود حمض النيتريك مش مناسب لتقدير النيتروجين.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Points to follow when using H₂SO₄ + HClO₄ acids:</b></div><div class=\"bi-ar\"><b>نقاط لازم تتبعها عند استخدام كبريتيك + بيركلوريك:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> HClO₄ acid boils at 203 °C.</div><div class=\"bi-ar\"><b>١)</b> حمض البيركلوريك بيغلي على ٢٠٣ °م.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> H₂SO₄ acid boils at 338 °C.</div><div class=\"bi-ar\"><b>٢)</b> حمض الكبريتيك بيغلي على ٣٣٨ °م.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Take into account wearing glasses or a mask to prevent fumes from the digestion.</div><div class=\"bi-ar\"><b>٣)</b> لازم لبس نظارة أو ماسك لمنع أبخرة الهضم.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4.</b> Use fan ventilation to expel the gases, and let it run for half an hour after digestion.</div><div class=\"bi-ar\"><b>٤)</b> استخدام شفاط/مروحة لطرد الغازات، وتشغيلها لنصف ساعة بعد الهضم.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "⚖️ المقارنة بين الهضم الرطب والحرق الجاف",
     "html": "<p class=\"sec-en\">Comparison of wet digestion and dry ashing</p><div class=\"def\"><div class=\"bi-en\">The wet digestion methods were generally faster than the dry ashing methods, but required the use of large amounts of reagents.</div><div class=\"bi-ar\">طرق الهضم الرطب عموماً أسرع من الحرق الجاف، لكنها بتحتاج كميات كبيرة من المحاليل.</div></div><div class=\"def\"><div class=\"bi-en\">There is a loss of components with the volatility of the boiling acid mixture in the wet digestion methods.</div><div class=\"bi-ar\">بيحصل فقد لمكونات متطايرة مع غليان خليط الأحماض في طرق الهضم الرطب.</div></div><div class=\"def\"><div class=\"bi-en\">The temperature used in dry ashing is higher than the temperature used in wet ashing.</div><div class=\"bi-ar\">الحرارة المستخدمة في الحرق الجاف أعلى من الحرارة المستخدمة في الهضم الرطب.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "📋 طريقة كبريتيك + بيركلوريك",
     "html": "<p class=\"sec-en\">The H₂SO₄ + HClO₄ method</p><div class=\"def\"><div class=\"bi-en\">Take the weight of a plant sample, which varies depending on the element and on the digestion flask.</div><div class=\"bi-ar\"><b>١)</b> خد وزن عينة النبات، وهو بيختلف حسب العنصر وحسب دورق الهضم.</div></div><div class=\"def\"><div class=\"bi-en\">Add the quantity of sulfuric acid, which varies according to the weight of the sample, and keep it throughout the night.</div><div class=\"bi-ar\"><b>٢)</b> أضف كمية حمض الكبريتيك، وهي بتختلف حسب وزن العينة، وسيبها طول الليل.</div></div><div class=\"def\"><div class=\"bi-en\">Heat on a hot plate until the colour turns brown.</div><div class=\"bi-ar\"><b>٣)</b> سخّن على سخّان (Hot plate) لحد ما اللون يبقى بني.</div></div><div class=\"def\"><div class=\"bi-en\">Leave the flask to cool.</div><div class=\"bi-ar\"><b>٤)</b> سيب الدورق يبرد.</div></div><div class=\"def\"><div class=\"bi-en\">Add 5 mL of the mixture of (H₂SO₄ + HClO₄) in a 1:1 ratio.</div><div class=\"bi-ar\"><b>٥)</b> أضف ٥ مل من خليط (كبريتيك + بيركلوريك) بنسبة ١:١.</div></div><div class=\"def\"><div class=\"bi-en\">Heating converts the colour to red, then orange, then yellow, and then white crystals.</div><div class=\"bi-ar\"><b>٦)</b> التسخين بيحوّل اللون لأحمر، ثم برتقالي، ثم أصفر، وبعدها بلورات بيضاء.</div></div><div class=\"def\"><div class=\"bi-en\">Leave the flask to cool.</div><div class=\"bi-ar\"><b>٧)</b> سيب الدورق يبرد.</div></div><p class=\"src-line\">المصدر: .</p>"
    }
   ]
  },
  {
   "id": "s11",
   "title": "س١١: التحليل المعملي والقيم الحرجة",
   "topic": "التحليل المعملي والقيم الحرجة",
   "badge": "Plant 5",
   "badgeType": "read",
   "quizLabel": "س١١",
   "note": "طرق التحليل لكل عنصر، القيم الحرجة والنطاق الحرج، والأعراض التشخيصية للنقص.",
   "sections": [
    {
     "title": "🔬 طرق التحليل المعملي",
     "html": "<p class=\"sec-en\">Laboratory analysis procedures</p><div class=\"def\"><div class=\"bi-en\">Procedures in common use in plant analysis laboratories include:</div><div class=\"bi-ar\">الإجراءات الشائعة في معامل تحليل النبات بتشمل:</div></div><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Method / الطريقة</th><th>Element / العنصر</th></tr></thead><tbody><tr><td>Kjeldahl<br>كجدال</td><td><div class=\"bi-en\">Nitrogen (N).</div><div class=\"bi-ar\">النيتروجين.</div></td></tr><tr><td>Colorimetry<br>القياس اللوني</td><td><div class=\"bi-en\">Boron (B), phosphorus (P) and molybdenum (Mo).</div><div class=\"bi-ar\">البورون والفسفور والموليبدينوم.</div></td></tr><tr><td>Flame emission spectrophotometry<br>الانبعاث اللهبي الطيفي</td><td><div class=\"bi-en\">Potassium (K) and sodium (Na).</div><div class=\"bi-ar\">البوتاسيوم والصوديوم.</div></td></tr><tr><td>Flame atomic absorption spectrometry<br>الامتصاص الذري اللهبي</td><td><div class=\"bi-en\">Calcium (Ca), copper (Cu), iron (Fe), magnesium (Mg), manganese (Mn) and zinc (Zn).</div><div class=\"bi-ar\">الكالسيوم والنحاس والحديد والماغنسيوم والمنجنيز والزنك.</div></td></tr></tbody></table></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "📏 القيم الحرجة والنطاق الحرج",
     "html": "<p class=\"sec-en\">Critical values and the critical nutrient range</p><div class=\"def\"><div class=\"bi-en\">A critical value is the concentration below which deficiency occurs.</div><div class=\"bi-ar\">القيمة الحرجة هي التركيز اللي تحتيه بيحصل النقص.</div></div><div class=\"def\"><div class=\"bi-en\">This single value is difficult to use when a plant analysis result is considerably above or below the critical value.</div><div class=\"bi-ar\">القيمة الواحدة دي صعب تُستخدم لما نتيجة التحليل تكون أعلى أو أقل من القيمة الحرجة بكتير.</div></div><div class=\"def\"><div class=\"bi-en\">Some authorities have suggested that the twin transition zone be used to designate the range in elemental concentration that exists between deficiency and sufficiency.</div><div class=\"bi-ar\">بعض المراجع اقترحت استخدام المنطقة الانتقالية المزدوجة لتحديد مدى التركيز العنصري بين النقص والكفاية.</div></div><div class=\"def\"><div class=\"bi-en\">Others have termed this range in concentration the critical nutrient range.</div><div class=\"bi-ar\">وآخرون سمّوا مدى التركيز ده النطاق الغذائي الحرج.</div></div><div class=\"def\"><div class=\"bi-en\">This concentration range lies within the transition zone, a range in concentration in which a 0 to 10% reduction in yield occurs, with the 10% reduction in yield point specified as the critical value of the element.</div><div class=\"bi-ar\">مدى التركيز ده بيقع جوه المنطقة الانتقالية، وهي مدى تركيز بيحصل فيه نقص في المحصول من ٠ لـ١٠٪، ونقطة نقص المحصول ١٠٪ هي اللي بتتحدد كقيمة حرجة للعنصر.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "👁️ الأعراض التشخيصية للنقص",
     "html": "<p class=\"sec-en\">Diagnostic plant symptoms of nutrient insufficiency</p><div class=\"def\"><div class=\"bi-en\">When a nutrient element insufficiency (deficiency and/or toxicity) occurs, visual symptoms may or may not appear, although normal plant development will be slowed.</div><div class=\"bi-ar\">لما يحصل نقص في عنصر غذائي (نقص و/أو سُمّية)، الأعراض المرئية ممكن تظهر أو ما تظهرش، لكن النمو الطبيعي للنبات بيبطأ في كل الأحوال.</div></div><div class=\"def\"><div class=\"bi-en\">When visual symptoms do occur, such symptoms can frequently be used to identify the source of the insufficiency.</div><div class=\"bi-ar\">ولما الأعراض المرئية تظهر، فغالباً بتستخدم لتحديد مصدر النقص.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Visual symptoms of deficiency may take various forms:</b></div><div class=\"bi-ar\"><b>أعراض النقص المرئية ممكن تاخد صور مختلفة:</b></div></div><div class=\"def\"><div class=\"bi-en\"><b>1. Chlorosis:</b> of leaves, either interveinal or of the whole leaf itself, with symptoms on the younger and/or older leaves, or both. Chlorosis is due to the loss or lack of chlorophyll production.</div><div class=\"bi-ar\"><b>١) الاصفرار (Chlorosis):</b> في الأوراق، إما بين العروق أو الورقة كلها، والأعراض على الأوراق الصغيرة و/أو الكبيرة أو الاتنين. الاصفرار سببه فقد أو نقص إنتاج الكلوروفيل.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2. Necrosis:</b> death of a portion of a leaf (margins or interveinal areas) or the whole leaf, usually occurring on the older leaves.</div><div class=\"bi-ar\"><b>٢) الموت الموضعي (Necrosis):</b> موت جزء من الورقة (الحواف أو المناطق بين العروق) أو الورقة كلها، وبيحصل عادةً في الأوراق القديمة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3. Rosetting:</b> of leaves, slow or stunted growth of terminals, the lack of terminal growth, or death of the terminal portions of the plant.</div><div class=\"bi-ar\"><b>٣) التورد (Rosetting):</b> في الأوراق، مع نمو بطيء أو متقزم للقمم، أو غياب النمو القمي، أو موت الأجزاء القمية من النبات.</div></div><div class=\"def\"><div class=\"bi-en\"><b>4. Reddish purpling:</b> of leaves, frequently more intense on the underside of older leaves due to the accumulation of anthocyanin.</div><div class=\"bi-ar\"><b>٤) التلون الأرجواني المحمر:</b> في الأوراق، وغالباً بيكون أشد على السطح السفلي للأوراق القديمة بسبب تراكم الأنثوسيانين.</div></div><p class=\"src-line\">المصدر: .</p>"
    }
   ]
  },
  {
   "id": "s12",
   "title": "س١٢: تفسير النتائج",
   "topic": "تفسير النتائج",
   "badge": "Plant 6",
   "badgeType": "read",
   "quizLabel": "س١٢",
   "note": "العلاقة بين تركيز العنصر والنمو، الجوع الخفي، التركيز الحرج، ومستويات التركيز الخمسة.",
   "sections": [
    {
     "title": "📈 العلاقة بين تركيز العنصر والنمو",
     "html": "<p class=\"sec-en\">The relationship between nutrient concentration and plant growth</p><div class=\"def\"><div class=\"bi-en\">If the level of nutrient element concentration within the plant is very low, the growth is weak and the plant shows symptoms of a lack of that nutrient element.</div><div class=\"bi-ar\">لو تركيز العنصر في النبات منخفض جداً، النمو بيكون ضعيف والنبات بيظهر عليه أعراض نقص العنصر.</div></div><div class=\"def\"><div class=\"bi-en\">With increasing concentration of the element, the growth is gradually increasing, and that stage is called hidden hunger, where the symptoms do not appear on the plant but the nutrient element is not sufficient to give maximum yield.</div><div class=\"bi-ar\">مع زيادة تركيز العنصر، النمو بيزيد بالتدريج، والمرحلة دي بتتسمى الجوع الخفي، وفيها الأعراض ما بتظهرش على النبات لكن العنصر مش كفاية لتحقيق أعلى محصول.</div></div><div class=\"def\"><div class=\"bi-en\">The increase in plant growth continues with increased concentration of the element until it comes to the critical concentration, a limit at which, if the concentration increases, plant growth does not increase and remains constant.</div><div class=\"bi-ar\">زيادة النمو بتكمل مع زيادة تركيز العنصر لحد ما نوصل للتركيز الحرج، وهو حد لو زاد التركيز بعده ما بيزيدش النمو ويفضل ثابت.</div></div><div class=\"def\"><div class=\"bi-en\">If the concentration of the element is very large, it leads to toxicity of the plant and thus to decreased yield.</div><div class=\"bi-ar\">ولو تركيز العنصر كبير جداً، بيوصل لسمية النبات وبالتالي نقص المحصول.</div></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "📊 مستويات تركيز العناصر",
     "html": "<p class=\"sec-en\">The levels of element concentration</p><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Level / المستوى</th><th>Meaning / المعنى</th></tr></thead><tbody><tr><td>Deficiency<br>نقص</td><td><div class=\"bi-en\">Clear symptoms of the shortage appear on the plants.</div><div class=\"bi-ar\">أعراض النقص بتظهر بوضوح على النبات.</div></td></tr><tr><td>Low<br>منخفض</td><td><div class=\"bi-en\">The plant appearance is normal, but it will respond to this element by fertilization.</div><div class=\"bi-ar\">شكل النبات طبيعي، لكنه بيستجيب للعنصر بالتسميد.</div></td></tr><tr><td>Sufficiency<br>كفاية</td><td><div class=\"bi-en\">The plant appearance is normal and the concentration is sufficient to give the maximum yield.</div><div class=\"bi-ar\">شكل النبات طبيعي والتركيز كافي لتحقيق أعلى محصول.</div></td></tr><tr><td>High<br>مرتفع</td><td><div class=\"bi-en\">Normal appearance with the expectation of maximum yield, but the concentration inside the plant is higher than normal.</div><div class=\"bi-ar\">شكل طبيعي مع توقع أعلى محصول، لكن التركيز داخل النبات أعلى من الطبيعي.</div></td></tr><tr><td>Excessive<br>زائد</td><td><div class=\"bi-en\">Plant growth is not normal, with disturbances in nutrition and reduced yield.</div><div class=\"bi-ar\">نمو النبات غير طبيعي، مع اضطرابات في التغذية ونقص المحصول.</div></td></tr></tbody></table></div><p class=\"src-line\">المصدر: .</p>"
    },
    {
     "title": "🧭 إزاي تقرا نتيجة التحليل",
     "html": "<p class=\"sec-en\">How to read an analysis result</p><div class=\"def\"><div class=\"bi-en\">Start from the concentration: below the deficiency level the plant shows clear symptoms.</div><div class=\"bi-ar\">ابدأ من التركيز: تحت مستوى النقص النبات بيظهر أعراض واضحة.</div></div><div class=\"def\"><div class=\"bi-en\">In the low level the plant looks normal but still responds to fertilization with that element.</div><div class=\"bi-ar\">في المستوى المنخفض النبات شكله طبيعي لكنه لسه بيستجيب للتسميد بالعنصر.</div></div><div class=\"def\"><div class=\"bi-en\">At sufficiency the concentration is enough for the maximum yield, and at high it is above normal with the expectation of maximum yield.</div><div class=\"bi-ar\">عند الكفاية التركيز كافي لأعلى محصول، وعند المرتفع بيكون أعلى من الطبيعي مع توقع أعلى محصول.</div></div><div class=\"def\"><div class=\"bi-en\">Above that, excessive concentration gives abnormal growth, disturbed nutrition and a lower yield.</div><div class=\"bi-ar\">وفوق كده، التركيز الزائد بيدّي نمو غير طبيعي واضطراب تغذية ومحصول أقل.</div></div><div class=\"def\"><div class=\"bi-en\">The critical concentration is the limit where increasing the concentration no longer increases growth.</div><div class=\"bi-ar\">التركيز الحرج هو الحد اللي بعديه زيادة التركيز ما بتزيدش النمو.</div></div><p class=\"src-line\">المصدر: .</p>"
    }
   ]
  }
 ],
 "comparisons": [],
 "compareGroups": [],
 "references": [],
 "cards": [
  {
   "l": 1,
   "f": "Soil sampling\nأخذ عينات التربة",
   "b": "<b>Taking a representative sample of soil to identify its characteristics.</b><br>أخذ عينة ممثلة للتربة عشان نحدد خصائصها."
  },
  {
   "l": 1,
   "f": "Objectives of soil sampling\nأهداف أخذ العينة",
   "b": "<b>Identify the characteristics of the soil, improve nutrient use efficiency, and protect the environment.</b><br>تحديد خصائص التربة، وتحسين كفاءة استخدام العناصر الغذائية، وحماية البيئة."
  },
  {
   "l": 1,
   "f": "Result of an accurate evaluation\nنتيجة التقييم الدقيق",
   "b": "<b>More efficient fertilizer use: higher yields, lower costs, and less environmental pollution.</b><br>استخدام أكفأ للأسمدة: محصول أعلى، تكاليف أقل، وتلوث بيئي أقل."
  },
  {
   "l": 1,
   "f": "Steps of collecting a sample\nخطوات جمع العينة",
   "b": "<b>Area, timing, equipment, pattern, and depth.</b><br>المساحة، والتوقيت، والأدوات، والنمط، والعمق."
  },
  {
   "l": 1,
   "f": "Timing rule\nقاعدة التوقيت",
   "b": "<b>Leave at least 3 months between the last fertilizer application and sampling.</b><br>سيب ٣ شهور على الأقل بين آخر إضافة سماد وأخذ العينة."
  },
  {
   "l": 1,
   "f": "Systematic method\nالطريقة المنتظمة",
   "b": "<b>Samples are taken on a regular grid at equal spacing across the field.</b><br>العينات بتتاخد على شبكة منتظمة بمسافات متساوية في الحقل."
  },
  {
   "l": 1,
   "f": "Random method\nالطريقة العشوائية",
   "b": "<b>Points are scattered without a fixed pattern; considered the ideal method of field sampling.</b><br>النقاط بتتوزع من غير نمط ثابت، وبتُعتبر الطريقة المثلى لأخذ العينات من الحقل."
  },
  {
   "l": 1,
   "f": "Zigzag method\nالطريقة المتعرجة",
   "b": "<b>The sampler walks the field in a zigzag line and takes the points along it.</b><br>المُعاين بيلف الحقل في خط متعرج وبياخد النقاط على طول الخط."
  },
  {
   "l": 1,
   "f": "Single sample\nعينة مفردة",
   "b": "<b>A sample taken from one point.</b><br>عينة بتتاخد من نقطة واحدة."
  },
  {
   "l": 1,
   "f": "Composite sample\nعينة مركّبة",
   "b": "<b>Several single samples from the same area mixed together to represent it.</b><br>عدة عينات مفردة من نفس المساحة بتتخلط مع بعض عشان تمثّل المساحة."
  },
  {
   "l": 1,
   "f": "Soil probe\nسوندا التربة",
   "b": "<b>A tube pushed into the soil to pull out a column of soil.</b><br>أنبوبة بتتدفع في التربة عشان تسحب عمود من التراب."
  },
  {
   "l": 1,
   "f": "Auger\nالمثقاب",
   "b": "<b>A tool that bores into the soil and brings up a sample.</b><br>أداة بتحفر في التربة وبتطلع عينة."
  },
  {
   "l": 1,
   "f": "Spade\nالجاروف",
   "b": "<b>Used to take a soil slice 1/2 inch thick.</b><br>بيتستخدم في أخذ شريحة تربة سمكها نصف بوصة."
  },
  {
   "l": 1,
   "f": "Sampling for micronutrients\nأخذ عينة العناصر الصغرى",
   "b": "<b>Use a stainless steel auger, or at least a non-galvanized one, because the galvanized coating is zinc oxide.</b><br>استخدم مثقاب صلب لا يصدأ، أو على الأقل غير مجلفن، لأن الطبقة المجلفنة أكسيد زنك."
  },
  {
   "l": 1,
   "f": "Sample information on arrival\nبيانات العينة عند الوصول",
   "b": "<b>Sample number, depth and date of sampling are written on the outside of the bag and on a card inside it, then entered in a register with a laboratory number.</b><br>رقم العينة والعمق وتاريخ الأخذ بيتكتبوا على الكيس من بره وعلى كارت جواه، وبعدها بتتسجل في سجل برقم معملي."
  },
  {
   "l": 1,
   "f": "Fresh sample analysis\nتحليل العينة الطازجة",
   "b": "<b>Analyzed directly after sampling for nitrate, nitrite and ammonium, without drying.</b><br>بتتحلل على طول بعد الأخذ للنترات والنيتريت والأمونيوم، من غير تجفيف."
  },
  {
   "l": 1,
   "f": "Oven-dry basis\nالأساس الوزن الجاف بالفرن",
   "b": "<b>Results are expressed on an oven-dry basis by estimating the moisture content of each sample separately.</b><br>النتايج بتتُعبّر على الوزن الجاف بالفرن مع تقدير نسبة الرطوبة لكل عينة لوحدها."
  },
  {
   "l": 1,
   "f": "Short-term storage\nالتخزين قصير المدى",
   "b": "<b>In a fridge close to 0 °C, but never below zero.</b><br>في ثلاجة على حرارة قريبة من صفر مئوية، ومش تحت الصفر أبداً."
  },
  {
   "l": 2,
   "f": "Nutrient availability\nجاهزية العناصر",
   "b": "<b>In agriculture we measure the nutrients readily available to plants, not the total nutrient content of the soil.</b><br>في الزراعة بنقيس العناصر المتاحة للنبات فعلاً، مش المحتوى الكلي للعناصر في التربة."
  },
  {
   "l": 2,
   "f": "Extraction methods\nطرق الاستخلاص",
   "b": "<b>Developed through extensive research to estimate the available portion of nutrients.</b><br>اتطوّرت بعد أبحاث كتير عشان تقدّر الجزء المتاح من العناصر."
  },
  {
   "l": 2,
   "f": "Saturated paste extract\nمستخلص العجينة المشبعة",
   "b": "<b>The standard method for determining the amount of salt in soil.</b><br>الطريقة القياسية لتقدير كمية الأملاح في التربة."
  },
  {
   "l": 2,
   "f": "Cations in the saturation extract\nالكاتيونات في مستخلص التشبع",
   "b": "<b>Ca, Mg, K and Na.</b><br>الكالسيوم والماغنسيوم والبوتاسيوم والصوديوم."
  },
  {
   "l": 2,
   "f": "Anions in the saturation extract\nالأنيونات في مستخلص التشبع",
   "b": "<b>SO₄, CO₃, HCO₃ and Cl.</b><br>الكبريتات والكربونات والبيكربونات والكلوريد."
  },
  {
   "l": 2,
   "f": "Boron in the saturation extract\nالبورون في مستخلص التشبع",
   "b": "<b>Measured where boron toxicity is suspected.</b><br>بيتقاس لما يكون فيه شك في سُمّية البورون."
  },
  {
   "l": 2,
   "f": "Soil solution ratio\nنسبة محلول التربة",
   "b": "<b>The ratio between a known weight of soil and a known amount of solution.</b><br>النسبة بين وزن معلوم من التربة وكمية معلومة من المحلول."
  },
  {
   "l": 2,
   "f": "Soil : solution ratios\nنسب التربة للمحلول",
   "b": "<b>1:1, 1:2.5, 1:5 and 1:10, depending on the determination procedure.</b><br>١:١ و ١:٢.٥ و ١:٥ و ١:١٠، حسب طريقة التقدير."
  },
  {
   "l": 2,
   "f": "Why use soil extraction?\nليه بنستخدم الاستخلاص",
   "b": "<b>Because extracting the solution from the soil paste is hard, and extraction is rapid and easy compared with the saturated paste.</b><br>لأن استخلاص المحلول من عجينة التربة صعب، والاستخلاص سريع وسهل مقارنة بالعجينة المشبعة."
  },
  {
   "l": 2,
   "f": "Procedure of soil extraction (1:2.5)\nخطوات الاستخلاص ١:٢.٥",
   "b": "<b>20 g soil + 50 ml distilled water, shake 15 min, then filter.</b><br>٢٠ جم تربة + ٥٠ مل ماء مقطر، رج ١٥ دقيقة، وبعدها ترشيح."
  },
  {
   "l": 2,
   "f": "Soil pH\npH التربة",
   "b": "<b>A soil indicator defined as the negative log of the hydrogen ion activity: pH = - log H⁺.</b><br>مؤشر للتربة بيُعرّف باللوغاريتم السالب لنشاط أيون الهيدروجين: pH = - log H⁺."
  },
  {
   "l": 2,
   "f": "Effect of one pH unit\nتأثير وحدة pH واحدة",
   "b": "<b>Because pH is logarithmic, the H-ion concentration increases ten times when pH is lowered by one unit.</b><br>بما إن pH لوغاريتمي، تركيز أيون الهيدروجين بيزيد عشر مرات لما الـ pH يقل وحدة واحدة."
  },
  {
   "l": 2,
   "f": "pH buffer solutions\nالمحاليل المنظمة للـ pH",
   "b": "<b>pH 7.0, pH 4.0 and pH 10.0 buffers, with de-ionized water.</b><br>محاليل منظمة pH ٧.٠ و٤.٠ و١٠.٠، مع ماء منزوع الأيونات."
  },
  {
   "l": 2,
   "f": "Soil salinity\nملوحة التربة",
   "b": "<b>The concentration of soluble inorganic salts in the soil; it reflects how far the soil is suitable for growing crops.</b><br>تركيز الأملاح غير العضوية الذائبة في التربة، وبتوضح مدى صلاحية التربة للزراعة."
  },
  {
   "l": 2,
   "f": "Measuring salinity\nقياس الملوحة",
   "b": "<b>By extracting the soil with water (1:1 or 1:5) or in a saturated paste extract, then reading electrical conductivity (EC) with a conductivity bridge.</b><br>باستخلاص التربة بالماء (١:١ أو ١:٥) أو في مستخلص العجينة المشبعة، وبعدها قراءة التوصيل الكهربي (EC) بجهاز قنطرة التوصيلية."
  },
  {
   "l": 2,
   "f": "EC classes\nفئات الـ EC",
   "b": "<b>0–2 dS/m safe for all crops; 2–4 very sensitive crops affected; 4–8 many crops affected; above 8 only tolerant crops grow reasonably.</b><br>٠–٢ آمنة لكل المحاصيل، ٢–٤ بتأثر على المحاصيل شديدة الحساسية، ٤–٨ بتأثر على محاصيل كتير، وفوق ٨ المحاصيل المتحملة بس بتنمو معقول."
  },
  {
   "l": 3,
   "f": "Aim of the phosphorus test\nالهدف من اختبار الفسفور",
   "b": "<b>Determining the P requirements for optimum plant growth, and estimating how much P must be applied to meet that requirement.</b><br>تحديد احتياجات الفسفور لنمو النبات الأمثل، وتقدير كمية الفسفور اللي لازم تتضاف لتغطية الاحتياج."
  },
  {
   "l": 3,
   "f": "Olsen method — when?\nطريقة أولسن — إمتى؟",
   "b": "<b>The best test where soil pH is 7.4 or greater.</b><br>أفضل اختبار لما pH التربة ٧.٤ أو أعلى."
  },
  {
   "l": 3,
   "f": "Bray-P1 — when?\nبراي-١ — إمتى؟",
   "b": "<b>Works well for most soils from slightly alkaline to highly acidic (pH 7.4 or less).</b><br>مناسب لمعظم الأراضي من القلوية الخفيفة للحامضية الشديدة (pH ٧.٤ أو أقل)."
  },
  {
   "l": 3,
   "f": "Other P test methods\nطرق تانية لاختبار الفسفور",
   "b": "<b>Bray-2, ammonium bicarbonate, Mehlich-2 and Mehlich-3.</b><br>براي-٢، وبيكربونات الأمونيوم، وميليك-٢، وميليك-٣."
  },
  {
   "l": 3,
   "f": "Olsen extracting solution\nمحلول الاستخلاص أولسن",
   "b": "<b>0.5 M sodium bicarbonate (NaHCO₃) at pH 8.5, used for calcareous, alkaline and neutral soils.</b><br>بيكربونات صوديوم ٠.٥ مولاري على pH ٨.٥، بتستخدم للأراضي الجيرية والقلوية والمتعادلة."
  },
  {
   "l": 3,
   "f": "NaHCO₃ reagent preparation\nتحضير محلول البيكربونات",
   "b": "<b>Dissolve 42 g NaHCO₃ in about 900 mL DI water, adjust to pH 8.5 with 5 N NaOH and bring to 1 L.</b><br>ذوّب ٤٢ جم NaHCO₃ في حوالي ٩٠٠ مل ماء منزوع الأيونات، اضبط pH ٨.٥ بـ NaOH ٥ عياري وكمّل لـ١ لتر."
  },
  {
   "l": 3,
   "f": "Storing the NaHCO₃ solution\nتخزين محلول البيكربونات",
   "b": "<b>Keep the bottle closed; no more than one month in glass, or use a polyethylene container for longer periods.</b><br>الزجاجة تفضل مقفولة، ومش أكتر من شهر في الزجاج، ولو المدة أطول استخدم وعاء بولي إيثيلين."
  },
  {
   "l": 3,
   "f": "Soil : solution in the Olsen procedure\nنسبة التربة للمحلول في أولسن",
   "b": "<b>5 g soil with 100 mL of NaHCO₃ extracting solution, shaken 30 minutes.</b><br>٥ جم تربة مع ١٠٠ مل محلول بيكربونات، ورج لمدة ٣٠ دقيقة."
  },
  {
   "l": 3,
   "f": "Acidification before colour development\nالتحميض قبل ظهور اللون",
   "b": "<b>10 mL of clear filtrate is acidified to pH 5 with 1 mL of 5 N H₂SO₄.</b><br>١٠ مل من الراشح الصافي بتتحمّض لـ pH ٥ بإضافة ١ مل حمض كبريتيك ٥ عياري."
  },
  {
   "l": 3,
   "f": "Colour reagents\nمحاليل اللون",
   "b": "<b>5 mL ammonium molybdate, then 2 mL stannous chloride, and the volume is completed to 50 mL.</b><br>٥ مل موليبدات أمونيوم، وبعدها ٢ مل كلوريد القصديروز، وكمّل الحجم لـ٥٠ مل."
  },
  {
   "l": 3,
   "f": "Reading the sample\nقراءة العينة",
   "b": "<b>Absorbance is read after 10 minutes on the spectrophotometer at 660 nm.</b><br>الامتصاصية بتتقرأ بعد ١٠ دقايق على السبكتروفوتوميتر على ٦٦٠ نانومتر."
  },
  {
   "l": 3,
   "f": "Calibration curve\nمنحنى المعايرة",
   "b": "<b>Absorbance of standards is plotted against P concentration, and the unknown concentration is read from the curve.</b><br>امتصاصية المحاليل القياسية بترسم مقابل تركيز الفسفور، وتركيز العينة المجهولة بيتقرأ من المنحنى."
  },
  {
   "l": 3,
   "f": "Stock P solution\nالمحلول الأصلي للفسفور",
   "b": "<b>2.197 g dried KH₂PO₄ brought to 1 L gives 500 ppm P.</b><br>٢.١٩٧ جم من KH₂PO₄ المجفف مكمّلة لـ١ لتر بتدّي ٥٠٠ جزء في المليون فسفور."
  },
  {
   "l": 3,
   "f": "Diluted stock solution\nالمحلول المخفف",
   "b": "<b>50 mL of the stock brought to 250 mL gives 100 ppm P.</b><br>٥٠ مل من المحلول الأصلي مكمّلة لـ٢٥٠ مل بتدّي ١٠٠ جزء في المليون فسفور."
  },
  {
   "l": 3,
   "f": "Standard series\nسلسلة المحاليل القياسية",
   "b": "<b>5, 10, 15, 20 and 25 mL of the diluted stock brought to 500 mL give 1, 2, 3, 4 and 5 ppm P.</b><br>٥ و١٠ و١٥ و٢٠ و٢٥ مل من المحلول المخفف مكمّلة لـ٥٠٠ مل بتدّي ١ و٢ و٣ و٤ و٥ جزء في المليون فسفور."
  },
  {
   "l": 3,
   "f": "Apparatus for the P test\nأجهزة اختبار الفسفور",
   "b": "<b>A mechanical shaker and a spectrophotometer, reading at 660 nm in a cuvette.</b><br>هزاز ميكانيكي وسبكتروفوتوميتر، والقراءة على ٦٦٠ نانومتر في كيوفيت."
  },
  {
   "l": 4,
   "f": "Potassium in plant nutrition\nالبوتاسيوم في تغذية النبات",
   "b": "<b>The third most likely element, after nitrogen and phosphorus, to limit plant productivity.</b><br>العنصر الثالث بعد النيتروجين والفسفور في احتمال تحديد إنتاجية النبات."
  },
  {
   "l": 4,
   "f": "K form in the soil solution\nصورة البوتاسيوم في محلول التربة",
   "b": "<b>A positively charged cation (K⁺), which is why it is commonly applied as fertilizer.</b><br>كاتيون موجب الشحنة (K⁺)، وعشان كده بيتضاف كسماد بشكل شائع."
  },
  {
   "l": 4,
   "f": "Soil colloids and K fixation\nغرويات التربة وتثبيت البوتاسيوم",
   "b": "<b>The ability of different colloids to fix K varies, and 2:1 colloids are the ones named.</b><br>قدرة الغرويات المختلفة على تثبيت البوتاسيوم بتختلف، والغرويات ٢:١ هي المذكورة."
  },
  {
   "l": 4,
   "f": "Wetting and drying\nالترطيب والتجفيف",
   "b": "<b>It physically affects the structure of the soil colloids.</b><br>بيأثر فيزيائياً على تركيب غرويات التربة."
  },
  {
   "l": 4,
   "f": "pH and K fixation\nالـ pH وتثبيت البوتاسيوم",
   "b": "<b>High pH increases the fixation of K because of less H⁺ and Al³⁺ at the exchange sites.</b><br>الـ pH العالي بيزيد تثبيت البوتاسيوم لقلة H⁺ و Al³⁺ على مواقع التبادل."
  },
  {
   "l": 4,
   "f": "Unavailable K\nالبوتاسيوم غير المتاح",
   "b": "<b>K in the primary mineral structure, which is 90–98% of all soil K.</b><br>البوتاسيوم داخل تركيب المعادن الأولية، وده ٩٠–٩٨٪ من بوتاسيوم التربة."
  },
  {
   "l": 4,
   "f": "Slowly available K\nالبوتاسيوم المتاح ببطء",
   "b": "<b>K in non-exchangeable positions of secondary minerals: fixed K is not easily exchangeable and is in equilibrium with the more available forms.</b><br>بوتاسيوم في مواقع غير متبادلة بالمعادن الثانوية: المثبّت مش سهل التبادل وهو في اتزان مع الصور الأكثر إتاحة."
  },
  {
   "l": 4,
   "f": "Readily available K (exchangeable)\nالبوتاسيوم المتاح بسهولة (المتبادل)",
   "b": "<b>K on soil colloid surfaces: 1–2% of all soil K, and about 90% of the readily available K.</b><br>بوتاسيوم على أسطح غرويات التربة: ١–٢٪ من بوتاسيوم التربة، وحوالي ٩٠٪ من المتاح بسهولة."
  },
  {
   "l": 4,
   "f": "Water soluble K\nالبوتاسيوم الذائب في الماء",
   "b": "<b>Readily available, but subject to leaching and in equilibrium with the exchangeable form.</b><br>متاح بسهولة، لكنه معرّض للغسيل وهو في اتزان مع الصورة المتبادلة."
  },
  {
   "l": 4,
   "f": "The standard K method\nطريقة تقدير البوتاسيوم القياسية",
   "b": "<b>The neutral 1 N ammonium acetate (NH₄OAc) method, which extracts soluble and exchangeable K, the most common soil test for K fertilizer recommendations.</b><br>طريقة خلات الأمونيوم المتعادلة ١ عياري، اللي بتستخلص الذائب والمتبادل، وهي الأكثر شيوعاً لتوصيات التسميد البوتاسي."
  },
  {
   "l": 4,
   "f": "K reagents\nمحاليل البوتاسيوم",
   "b": "<b>Ammonium acetate solution (1 N, pH 7) and potassium chloride (KCl).</b><br>محلول خلات الأمونيوم (١ عياري، pH ٧) وكلوريد البوتاسيوم."
  },
  {
   "l": 4,
   "f": "K tools\nأدوات تقدير البوتاسيوم",
   "b": "<b>Measuring flasks, shaking bottles, filter paper and a flame photometer.</b><br>دوراق مدرجة وزجاجات رج وورق ترشيح وفوتومتر لهبي."
  },
  {
   "l": 4,
   "f": "K extraction procedure\nخطوات استخلاص البوتاسيوم",
   "b": "<b>20 g soil + 100 mL of 1 N ammonium acetate, shaken 15 minutes.</b><br>٢٠ جم تربة + ١٠٠ مل خلات أمونيوم ١ عياري، ورج ١٥ دقيقة."
  },
  {
   "l": 4,
   "f": "K stock solution\nالمحلول الأصلي للبوتاسيوم",
   "b": "<b>0.3728 g of dried KCl dissolved in one litre of the ammonium acetate extracting solution gives 0.005 N KCl.</b><br>٠.٣٧٢٨ جم KCl مجفف في لتر من محلول خلات الأمونيوم بيدّي KCl ٠.٠٠٥ عياري."
  },
  {
   "l": 5,
   "f": "EDTA and Ca/Mg\nالإيديتا والكالسيوم والماغنسيوم",
   "b": "<b>EDTA-disodium salt solution is used to chelate Ca and Mg.</b><br>محلول ملح ثنائي الصوديوم للإيديتا بيُستخدم لعمل مخلب للكالسيوم والماغنسيوم."
  },
  {
   "l": 5,
   "f": "Calcium alone — method\nالكالسيوم لوحده — الطريقة",
   "b": "<b>The versenate method with ammonium purpurate (Murexide) indicator.</b><br>طريقة الفرسينات باستخدام دليل أمونيوم بيربيورات (موريكسيد)."
  },
  {
   "l": 5,
   "f": "How Mg is obtained\nإزاي بنحصل على الماغنسيوم",
   "b": "<b>By deduction: Mg = (Ca + Mg) − Ca.</b><br>بالفرق: الماغنسيوم = (كالسيوم + ماغنسيوم) − كالسيوم."
  },
  {
   "l": 5,
   "f": "Alternative instrument\nجهاز بديل",
   "b": "<b>Both cations can also be estimated by atomic absorption spectrophotometer.</b><br>الاتنين كمان ممكن يتقدّروا بجهاز الامتصاص الذري."
  },
  {
   "l": 5,
   "f": "Why pH 12 for calcium?\nليه pH ١٢ للكالسيوم؟",
   "b": "<b>At pH 12 magnesium is quantitatively precipitated as the hydroxide and does not react with EDTA, so only Ca is titrated.</b><br>على pH ١٢ الماغنسيوم بيترسّب كمياً كهيدروكسيد ومابيتفاعلش مع الإيديتا، فالكالسيوم بس هو اللي بيتعاير."
  },
  {
   "l": 5,
   "f": "Why pH 10 for Ca + Mg?\nليه pH ١٠ للكالسيوم والماغنسيوم؟",
   "b": "<b>At pH 10 both Ca and Mg are titrated, so the end point volume with the EDTA concentration gives the sum of moles of Ca and Mg.</b><br>على pH ١٠ الاتنين بيتعايروا، فحجم نقطة النهاية مع تركيز الإيديتا بيدّي مجموع مولات الكالسيوم والماغنسيوم."
  },
  {
   "l": 5,
   "f": "Buffer solution\nالمحلول المنظم",
   "b": "<b>NH₄Cl–NH₄OH buffer, used in the Ca + Mg titration.</b><br>محلول منظم NH₄Cl–NH₄OH، بيُستخدم في معايرة الكالسيوم والماغنسيوم."
  },
  {
   "l": 5,
   "f": "Eriochrome black\nإيريوكروم أسود",
   "b": "<b>The indicator used for the Ca + Mg titration, purple to blue end point.</b><br>الدليل المستخدم في معايرة الكالسيوم والماغنسيوم، ونهاية المعايرة من بنفسجي لأزرق."
  },
  {
   "l": 5,
   "f": "Murexide indicator\nدليل الموريكسيد",
   "b": "<b>Ammonium purpurate, the indicator used for calcium alone; the colour changes from red to lavender or purple.</b><br>أمونيوم بيربيورات، الدليل المستخدم للكالسيوم لوحده، واللون بيتغير من أحمر لبنفسجي فاتح أو بنفسجي."
  },
  {
   "l": 5,
   "f": "NaOH in the Ca titration\nهيدروكسيد الصوديوم في معايرة الكالسيوم",
   "b": "<b>2–3 ml of 2 N NaOH with about 50 mg Murexide, then titration with 0.01 N EDTA.</b><br>٢–٣ مل هيدروكسيد صوديوم ٢ عياري مع حوالي ٥٠ مجم موريكسيد، وبعدها معايرة بـ٠.٠١ عياري إيديتا."
  },
  {
   "l": 5,
   "f": "Ca + Mg titration steps\nخطوات معايرة الكالسيوم والماغنسيوم",
   "b": "<b>10 ml soil solution + 3–5 ml buffer + a few drops eriochrome black, titrated with 0.01 N EDTA to a blue end point.</b><br>١٠ مل محلول تربة + ٣–٥ مل منظم + كام نقطة إيريوكروم أسود، ومعايرة بـ٠.٠١ عياري إيديتا لحد نهاية زرقاء."
  },
  {
   "l": 5,
   "f": "Ca calculation\nحساب الكالسيوم",
   "b": "<b>Ca (meq/L) = (V₁ × N × 1000) ÷ V, with V₁ the EDTA volume, N its normality and V the soil solution volume.</b><br>الكالسيوم (مللي مكافئ/لتر) = (V₁ × العيارية × ١٠٠٠) ÷ V، وV₁ حجم الإيديتا والعيارية عياريتها وV حجم محلول التربة."
  },
  {
   "l": 6,
   "f": "Soluble chloride — where?\nالكلوريد الذائب — فين؟",
   "b": "<b>Obtained in the saturation extract, as for pH and EC.</b><br>بيتحصل عليه في مستخلص التشبع، زي ما بنعمل في pH و EC."
  },
  {
   "l": 6,
   "f": "Chloride determination method\nطريقة تقدير الكلوريد",
   "b": "<b>Silver nitrate titration, which quantifies Cl in meq/L in the saturation paste extract.</b><br>معايرة نترات الفضة، وبتقدّر الكلوريد بالمللي مكافئ/لتر في مستخلص العجينة المشبعة."
  },
  {
   "l": 6,
   "f": "Alternative to titration\nبديل المعايرة",
   "b": "<b>An anion selective electrode (potentiometric method).</b><br>قطب انتقائي للأنيونات (طريقة جهدية)."
  },
  {
   "l": 6,
   "f": "Filtering the extract\nترشيح المستخلص",
   "b": "<b>Through Whatman No.1 filter paper to exclude any soil particles.</b><br>بورق ترشيح واتمان رقم ١ عشان نستبعد حبيبات التربة."
  },
  {
   "l": 6,
   "f": "Potassium chromate reagent\nمحلول كرومات البوتاسيوم",
   "b": "<b>5 g K₂CrO₄ in 50 mL DI water, cleared with 1 N AgNO₃ until a slight permanent red precipitate, filtered and made to 100 mL.</b><br>٥ جم K₂CrO₄ في ٥٠ مل ماء منزوع الأيونات، بيتصفّى بنترات فضة ١ عياري لحد راسب أحمر خفيف ثابت، يترشّح ويكمّل لـ١٠٠ مل."
  },
  {
   "l": 6,
   "f": "Silver nitrate 0.01 N\nنترات الفضة ٠.٠١ عياري",
   "b": "<b>Dry 3–4 g AgNO₃ at 105 °C for 2 hours, then dissolve 1.696 g of the dried salt and bring to 1 L.</b><br>جفّف ٣–٤ جم AgNO₃ على ١٠٥ °م لمدة ساعتين، وبعدها ذوّب ١.٦٩٦ جم من الملح المجفف وكمّل لـ١ لتر."
  },
  {
   "l": 6,
   "f": "Sodium chloride 0.01 N\nكلوريد الصوديوم ٠.٠١ عياري",
   "b": "<b>Dry 2–3 g NaCl at 110 °C for 3 hours, then dissolve 0.585 g of the dried salt and bring to 1 L.</b><br>جفّف ٢–٣ جم NaCl على ١١٠ °م لمدة ٣ ساعات، وبعدها ذوّب ٠.٥٨٥ جم من الملح المجفف وكمّل لـ١ لتر."
  },
  {
   "l": 6,
   "f": "Titration steps\nخطوات المعايرة",
   "b": "<b>5–10 mL extract + 4 drops 5% K₂CrO₄, titrated with 0.01 N AgNO₃ to a permanent reddish-brown colour.</b><br>٥–١٠ مل مستخلص + ٤ نقط كرومات ٥٪، ومعايرة بـ٠.٠١ عياري نترات فضة لحد لون بني محمر ثابت."
  },
  {
   "l": 6,
   "f": "The blank\nالبلانك",
   "b": "<b>Two blanks with all reagents but no soil are run exactly like the samples, and their reading is subtracted from every sample.</b><br>بلانكين فيهم كل المحاليل من غير تربة بيتشغلوا زي العينات بالظبط، وقراءتهم بتتطرح من كل عينة."
  },
  {
   "l": 6,
   "f": "Standardizing AgNO₃\nمعايرة تركيز نترات الفضة",
   "b": "<b>10 mL of 0.01 N NaCl with 4 drops K₂CrO₄, titrated with AgNO₃ to the reddish-brown end point, then the AgNO₃ normality is calculated.</b><br>١٠ مل NaCl ٠.٠١ عياري مع ٤ نقط كرومات، معايرة بنترات الفضة لحد اللون البني المحمر، وبعدها تتحسب عيارية نترات الفضة."
  },
  {
   "l": 6,
   "f": "Chloride calculation\nحساب الكلوريد",
   "b": "<b>Cl (meq/L) = ((V − B) × N × 1000) ÷ V₁, with V the sample titre, B the blank, V₁ the extract volume and N the AgNO₃ normality.</b><br>الكلوريد (مللي مكافئ/لتر) = ((V − B) × العيارية × ١٠٠٠) ÷ V₁، وV معايرة العينة وB البلانك وV₁ حجم المستخلص والعيارية عيارية نترات الفضة."
  },
  {
   "l": 7,
   "f": "Plant analysis (leaf analysis)\nتحليل النبات (تحليل الأوراق)",
   "b": "<b>A technique that determines the elemental content of a particular plant part, normally by laboratory analysis of collected plant tissue.</b><br>طريقة لتحديد المحتوى العنصري لجزء معيّن من النبات، وعادةً بتحليل معملي لأنسجة نباتية مجمّعة."
  },
  {
   "l": 7,
   "f": "Uses of plant analysis results\nاستخدامات نتايج تحليل النبات",
   "b": "<b>Determining the combined soil and crop nutrient status, from which a lime and fertilizer recommendation is made.</b><br>تحديد الحالة الغذائية المشتركة للتربة والمحصول، ومنها تتحدد توصية الجير والسماد."
  },
  {
   "l": 7,
   "f": "Sequence of analyses during the season\nسلسلة التحليلات خلال الموسم",
   "b": "<b>Tracking changes in nutrient status lets growers know when supplemental fertilizer is needed.</b><br>متابعة تغيّر الحالة الغذائية بتخلي المزارع يعرف إمتى محتاج سماد إضافي."
  },
  {
   "l": 7,
   "f": "Objective 1\nالهدف الأول",
   "b": "<b>Verification of deficiency symptoms.</b><br>التأكد من أعراض النقص."
  },
  {
   "l": 7,
   "f": "Objective 2\nالهدف الثاني",
   "b": "<b>Evaluation of the nutritional status of the soil/crop environment.</b><br>تقييم الحالة الغذائية لبيئة التربة والمحصول."
  },
  {
   "l": 7,
   "f": "Objective 3\nالهدف الثالث",
   "b": "<b>Determination of nutrient element needs for the sampled and/or future crop.</b><br>تحديد احتياج العناصر للمحصول اللي اتاخدت منه العينة و/أو المحصول الجاي."
  },
  {
   "l": 7,
   "f": "Steps of a plant analysis\nخطوات تحليل النبات",
   "b": "<b>Sampling, sample preparation, laboratory analysis, and interpretation.</b><br>أخذ العينة، وتحضير العينة، والتحليل المعملي، وتفسير النتائج."
  },
  {
   "l": 7,
   "f": "Variables affecting interpretation\nالمتغيرات اللي بتأثر على التفسير",
   "b": "<b>Plant species, age, plant part, and the time of sampling.</b><br>نوع النبات، وعمره، والجزء المأخوذ، ووقت أخذ العينة."
  },
  {
   "l": 7,
   "f": "Components of proper collection\nمكوّنات الجمع السليم",
   "b": "<b>A definite plant part at a specific location, a growth stage or time, the number of parts per plant, and the number of plants sampled.</b><br>جزء محدد من مكان محدد، ومرحلة نمو أو وقت محدد، وعدد الأجزاء من كل نبات، وعدد النباتات اللي بتتاخد منها العينة."
  },
  {
   "l": 7,
   "f": "Plants to avoid — stress and damage\nنباتات نتجنبها — الإجهاد والضرر",
   "b": "<b>Plants under long climatic or nutritional stress, damaged mechanically or by insects, or infested with disease.</b><br>نباتات تحت إجهاد مناخي أو غذائي طويل، أو متضررة ميكانيكياً أو بالحشرات، أو مصابة بمرض."
  },
  {
   "l": 7,
   "f": "Plants to avoid — contamination\nنباتات نتجنبها — التلوث",
   "b": "<b>Plants covered with dust or soil or foliar spray materials, unless these can be removed effectively.</b><br>نباتات مغطاة بتراب أو طين أو مواد رش ورقية، إلا لو أمكن إزالة دي بكفاءة."
  },
  {
   "l": 7,
   "f": "Plants to avoid — position and dead tissue\nنباتات نتجنبها — الموضع والأنسجة الميتة",
   "b": "<b>Border row plants, shaded leaves within the canopy, and any tissue that is dead.</b><br>نباتات الصفوف الحدودية، والأوراق المظللة داخل الظلة، وأي نسيج ميت."
  },
  {
   "l": 7,
   "f": "Lack of homogeneity\nعدم التجانس",
   "b": "<b>Essential elements are not equally distributed in the plant or within its parts.</b><br>العناصر الأساسية مش موزعة بالتساوي في النبات ولا جوه أجزائه."
  },
  {
   "l": 7,
   "f": "Changes as tissues mature\nالتغيّرات مع نضج الأنسجة",
   "b": "<b>Mobile elements move from older to newly developing tissues, non-mobile elements accumulate, and dry matter content falls.</b><br>العناصر المتحركة بتنتقل من الأنسجة القديمة للجديدة، وغير المتحركة بتتراكم، ومحتوى المادة الجافة بيقل."
  },
  {
   "l": 7,
   "f": "Sampling conditions\nشروط أخذ العينة",
   "b": "<b>Random, fully representative of the material, and the analysed part must represent all existing properties of the sample.</b><br>عشوائي، وممثّل تمثيل كامل للمادة، والجزء اللي بيتحلل لازم يمثّل كل خصائص العينة."
  },
  {
   "l": 8,
   "f": "Fresh tissue in plastic bags\nالنسيج الطازج في أكياس بلاستيك",
   "b": "<b>Not allowed unless the temperature is kept below 40 °F (5 °C).</b><br>ممنوع إلا لو الحرارة أقل من ٤٠ فهرنهايت (٥ °م)."
  },
  {
   "l": 8,
   "f": "Air drying before shipment\nالتجفيف في الهواء قبل الشحن",
   "b": "<b>It minimizes the loss in dry weight before the sample reaches the laboratory.</b><br>بيقلل فقد الوزن الجاف قبل ما العينة توصل المعمل."
  },
  {
   "l": 8,
   "f": "Delivery time\nوقت التوصيل",
   "b": "<b>Plant tissue should reach the laboratory within 24 hours of collection whenever possible.</b><br>النسيج النباتي يوصل المعمل في خلال ٢٤ ساعة من جمعه لو ممكن."
  },
  {
   "l": 8,
   "f": "Decontamination\nإزالة التلوث",
   "b": "<b>Wash quickly (20–30 seconds) with the tissue fresh, rubbing the surface gently with the fingers, then rinse the detergent with flowing pure water.</b><br>غسل سريع (٢٠–٣٠ ثانية) والنسيج طازج مع دعك السطح برفق بالأصابع، وبعدها شطف المنظف بماء نقي جاري."
  },
  {
   "l": 8,
   "f": "Why dry weight matters\nليه الوزن الجاف مهم",
   "b": "<b>Elemental concentration is based on the dry weight of tissue, so anything that changes dry weight changes the elemental composition.</b><br>التركيز العنصري بيتحسب على الوزن الجاف، فأي حاجة تغيّر الوزن الجاف بتغيّر التركيب العنصري."
  },
  {
   "l": 8,
   "f": "Free water\nالماء الحر",
   "b": "<b>The majority of the water in the tissues, and the easiest to remove.</b><br>معظم الماء الموجود في الأنسجة، وأسهل صورة في الإزالة."
  },
  {
   "l": 8,
   "f": "Hygroscopic water\nالماء الاسترطابي",
   "b": "<b>Water absorbed on the cell wall components; difficult to remove and needs more than 101–103 °C.</b><br>ماء ممتز على مكونات الجدار الخلوي، وصعب الإزالة ويحتاج أعلى من ١٠١–١٠٣ °م."
  },
  {
   "l": 8,
   "f": "Chemically bound water\nالماء المرتبط كيميائياً",
   "b": "<b>Water chemically linked with carbohydrates and protein; it needs about 105–120 °C and cannot be removed without breaking the bonds.</b><br>ماء مرتبط كيميائياً بالكربوهيدرات والبروتين، ويحتاج حوالي ١٠٥–١٢٠ °م وما يتشالش من غير كسر الروابط."
  },
  {
   "l": 8,
   "f": "Drying by temperature\nالتجفيف بالحرارة",
   "b": "<b>Electric oven at 100–105 °C under normal pressure, an oven with a fan, or a vacuum oven at 70 °C and 50 cm mercury.</b><br>فرن كهربائي على ١٠٠–١٠٥ °م تحت الضغط العادي، أو فرن بمروحة، أو فرن تفريغ على ٧٠ °م و٥٠ سم زئبق."
  },
  {
   "l": 8,
   "f": "Period of drying — factors\nمدة التجفيف — العوامل",
   "b": "<b>Temperature, sample type, degree of moisture, type of humidity, distribution method, and size of the sample molecules.</b><br>الحرارة، ونوع العينة، ودرجة الرطوبة، ونوع الرطوبة، وطريقة التوزيع، وحجم جزيئات العينة."
  },
  {
   "l": 8,
   "f": "Primary moisture\nالرطوبة الأولية",
   "b": "<b>Drying at 70–80 °C at normal pressure, i.e. removing free water: 50–90% in green parts, 7–15% in seeds and hard parts.</b><br>تجفيف على ٧٠–٨٠ °م تحت الضغط العادي، يعني إزالة الماء الحر: ٥٠–٩٠٪ في الأجزاء الخضراء و٧–١٥٪ في البذور والأجزاء الصلبة."
  },
  {
   "l": 8,
   "f": "Primary moisture formula\nقانون الرطوبة الأولية",
   "b": "<b>Primary moisture % = ((fresh weight − dry weight at 70 °C) × 100) ÷ fresh weight.</b><br>الرطوبة الأولية ٪ = ((الوزن الطازج − الوزن الجاف على ٧٠ °م) × ١٠٠) ÷ الوزن الطازج."
  },
  {
   "l": 8,
   "f": "Secondary moisture\nالرطوبة الثانوية",
   "b": "<b>Drying at 105 °C at normal pressure; it represents 2–5%, and its formula is ((dry 70 °C − dry 105 °C) × 100) ÷ fresh weight.</b><br>تجفيف على ١٠٥ °م تحت الضغط العادي، وتمثّل ٢–٥٪، وقانونها ((جاف ٧٠ − جاف ١٠٥) × ١٠٠) ÷ الوزن الطازج."
  },
  {
   "l": 8,
   "f": "Total moisture\nالرطوبة الكلية",
   "b": "<b>Primary + secondary moisture, equal to ((fresh weight − dry weight at 105 °C) × 100) ÷ fresh weight.</b><br>الأولية + الثانوية، وتساوي ((الوزن الطازج − الوزن الجاف على ١٠٥ °م) × ١٠٠) ÷ الوزن الطازج."
  },
  {
   "l": 8,
   "f": "Milling contamination\nتلوث الطحن",
   "b": "<b>A steel mill adds Fe to the sample, and brass fittings add Cu and Zn.</b><br>الطاحونة الصلب بتضيف حديد للعينة، والوصلات النحاس الأصفر بتضيف نحاس وزنك."
  },
  {
   "l": 8,
   "f": "Preparing the sample for analysis\nتجهيز العينة للتحليل",
   "b": "<b>Oven drying at 70 °C and milling, then destroying organic matter by wet acid oxidation or dry ashing to bring elements into a suitable form.</b><br>تجفيف على ٧٠ °م وطحن، وبعدها تكسير المادة العضوية بالأكسدة الحمضية الرطبة أو الحرق الجاف عشان العناصر تبقى في صورة مناسبة."
  },
  {
   "l": 9,
   "f": "Dry ashing — temperature\nالحرق الجاف — الحرارة",
   "b": "<b>A high temperature muffle furnace between 500 and 600 °C.</b><br>فرن حرق على حرارة عالية بين ٥٠٠ و٦٠٠ °م."
  },
  {
   "l": 9,
   "f": "What happens in dry ashing\nبيحصل إيه في الحرق الجاف",
   "b": "<b>Water and volatile materials vaporize, organic substances burn to CO₂, H₂O and N₂, and most minerals become oxides, sulfates, phosphates, chlorides or silicates.</b><br>الماء والمواد المتطايرة بتتبخر، والعضوية بتحترق لـ CO₂ و H₂O و N₂، ومعظم المعادن بتبقى أكاسيد أو كبريتات أو فوسفات أو كلوريدات أو سيليكات."
  },
  {
   "l": 9,
   "f": "Ash content\nمحتوى الرماد",
   "b": "<b>The sample is weighed before and after ashing, and the ash content is expressed on a dry basis.</b><br>العينة بتتوزن قبل وبعد الحرق، ومحتوى الرماد بيتعبّر على أساس جاف."
  },
  {
   "l": 9,
   "f": "Crucible types\nأنواع البواتق",
   "b": "<b>Quartz, Pyrex, porcelain, steel and platinum; the choice depends on the sample and the furnace temperature.</b><br>كوارتز وبايركس وبورسلين وصلب وبلاتين، والاختيار بيعتمد على العينة وحرارة الفرن."
  },
  {
   "l": 9,
   "f": "Porcelain crucibles — advantages\nبواتق البورسلين — المزايا",
   "b": "<b>Relatively inexpensive, usable up to high temperatures (< 1200 °C), easy to clean, and acid resistant.</b><br>سعرها معقول، وتتحمل حرارات عالية (أقل من ١٢٠٠ °م)، وسهلة التنظيف، ومقاومة للأحماض."
  },
  {
   "l": 9,
   "f": "Porcelain crucibles — disadvantages\nبواتق البورسلين — العيوب",
   "b": "<b>Corroded by alkaline samples, and prone to cracking with rapid temperature changes.</b><br>بتتآكل بالعينات القلوية، ومعرّضة للتشقق مع التغيّر السريع في الحرارة."
  },
  {
   "l": 9,
   "f": "Advantages of dry ashing\nمزايا الحرق الجاف",
   "b": "<b>Safe, many samples at once, not labour intensive, and the ash can be analyzed for specific minerals.</b><br>آمن، وعينات كتير في نفس الوقت، ومش محتاج مجهود كبير، والرماد بيتحلل لمعادن محددة."
  },
  {
   "l": 9,
   "f": "Disadvantages of dry ashing\nعيوب الحرق الجاف",
   "b": "<b>Long time (12–24 h), costly furnace operation, and loss of volatile minerals such as Cu, Fe, Pb, Hg, Ni and Zn.</b><br>وقت طويل (١٢–٢٤ ساعة)، وتشغيل الفرن مكلف، وفقد معادن متطايرة زي النحاس والحديد والرصاص والزئبق والنيكل والزنك."
  },
  {
   "l": 9,
   "f": "Sample weight and ignition\nوزن العينة والحرق",
   "b": "<b>1 g of dry, ground plant material, with the temperature raised slowly to 550 °C.</b><br>١ جم نبات جاف ومطحون، والحرارة تترفع بالتدريج لحد ٥٥٠ °م."
  },
  {
   "l": 9,
   "f": "Ashing time\nمدة الحرق",
   "b": "<b>6 hours after attaining 550 °C.</b><br>٦ ساعات بعد الوصول لـ٥٥٠ °م."
  },
  {
   "l": 9,
   "f": "Dissolving the ash\nإذابة الرماد",
   "b": "<b>Five drops of DI water, then 10 mL of 0.36 N sulfuric acid.</b><br>خمس نقط ماء منزوع الأيونات، وبعدها ١٠ مل حمض كبريتيك ٠.٣٦ عياري."
  },
  {
   "l": 9,
   "f": "Final step\nالخطوة الأخيرة",
   "b": "<b>Filter through Whatman No.1 into a 50-mL volumetric flask, bring to volume, and the filtrate is ready.</b><br>ترشيح بورق واتمان رقم ١ في دورق حجمي ٥٠ مل، وكمّل الحجم، والراشح يبقى جاهز."
  },
  {
   "l": 10,
   "f": "Purpose of wet ashing\nالغرض من الهضم الرطب",
   "b": "<b>Oxidizing the organic material with strong oxidizing acids at a temperature lower than dry ashing.</b><br>أكسدة المادة العضوية بأحماض مؤكسدة قوية على حرارة أقل من الحرق الجاف."
  },
  {
   "l": 10,
   "f": "Acid mixtures used\nخلطات الأحماض المستخدمة",
   "b": "<b>H₂SO₄+HNO₃, H₂SO₄+HNO₃+HClO₄, H₂SO₄+HNO₃+H₂O₂, H₂SO₄+H₂O₂, H₂SO₄+HClO₄ and HClO₄+H₂O₂.</b><br>كبريتيك+نيتريك، وكبريتيك+نيتريك+بيركلوريك، وكبريتيك+نيتريك+ماء أكسجين، وكبريتيك+ماء أكسجين، وكبريتيك+بيركلوريك، وبيركلوريك+ماء أكسجين."
  },
  {
   "l": 10,
   "f": "Disadvantage — adsorption\nعيب — الامتزاز",
   "b": "<b>Some elements adsorb on the glass pots and on the surface of silica in the sample.</b><br>بعض العناصر بتمتز على أواني الزجاج وعلى سطح السيليكا في العينة."
  },
  {
   "l": 10,
   "f": "Why HNO₃ is a problem\nليه حمض النيتريك مشكلة",
   "b": "<b>Its presence is not suitable for the determination of nitrogen.</b><br>وجوده مش مناسب لتقدير النيتروجين."
  },
  {
   "l": 10,
   "f": "Boiling point of HClO₄\nدرجة غليان البيركلوريك",
   "b": "<b>203 °C.</b><br>٢٠٣ °م."
  },
  {
   "l": 10,
   "f": "Boiling point of H₂SO₄\nدرجة غليان الكبريتيك",
   "b": "<b>338 °C.</b><br>٣٣٨ °م."
  },
  {
   "l": 10,
   "f": "Safety with H₂SO₄ + HClO₄\nالسلامة مع الكبريتيك والبيركلوريك",
   "b": "<b>Wear glasses or a mask against the fumes, and run fan ventilation for half an hour after digestion.</b><br>لبس نظارة أو ماسك ضد الأبخرة، وتشغيل الشفاط نصف ساعة بعد الهضم."
  },
  {
   "l": 10,
   "f": "Speed — wet vs dry\nالسرعة — رطب مقابل جاف",
   "b": "<b>Wet digestion is generally faster than dry ashing.</b><br>الهضم الرطب عموماً أسرع من الحرق الجاف."
  },
  {
   "l": 10,
   "f": "Reagents — wet vs dry\nالمحاليل — رطب مقابل جاف",
   "b": "<b>Wet digestion requires large amounts of reagents.</b><br>الهضم الرطب بيحتاج كميات كبيرة من المحاليل."
  },
  {
   "l": 10,
   "f": "Losses in wet digestion\nالفقد في الهضم الرطب",
   "b": "<b>Components are lost with the volatility of the boiling acid mixture.</b><br>مكونات بتفقد مع تطاير خليط الأحماض المغلي."
  },
  {
   "l": 10,
   "f": "Temperature — wet vs dry\nالحرارة — رطب مقابل جاف",
   "b": "<b>Dry ashing uses a higher temperature than wet ashing.</b><br>الحرق الجاف بيستخدم حرارة أعلى من الهضم الرطب."
  },
  {
   "l": 10,
   "f": "H₂SO₄ + HClO₄ steps — start\nخطوات الكبريتيك والبيركلوريك — البداية",
   "b": "<b>Weigh the sample, add sulfuric acid according to sample weight, leave overnight, then heat on a hot plate until the colour turns brown.</b><br>وزن العينة، وإضافة كبريتيك حسب الوزن، وسيبها ليل، وبعدها سخّن على سخّان لحد ما اللون يبقى بني."
  },
  {
   "l": 10,
   "f": "H₂SO₄ + HClO₄ steps — colour change\nخطوات الكبريتيك والبيركلوريك — تغيّر اللون",
   "b": "<b>Cool, add 5 mL of H₂SO₄ + HClO₄ (1:1), heat: red, then orange, then yellow, then white crystals.</b><br>برّد، أضف ٥ مل كبريتيك + بيركلوريك (١:١)، سخّن: أحمر ثم برتقالي ثم أصفر ثم بلورات بيضاء."
  },
  {
   "l": 11,
   "f": "Kjeldahl method\nطريقة كجدال",
   "b": "<b>Used for nitrogen (N).</b><br>بتُستخدم لتقدير النيتروجين."
  },
  {
   "l": 11,
   "f": "Colorimetry\nالقياس اللوني",
   "b": "<b>Used for boron (B), phosphorus (P) and molybdenum (Mo).</b><br>بتُستخدم للبورون والفسفور والموليبدينوم."
  },
  {
   "l": 11,
   "f": "Flame emission spectrophotometry\nالانبعاث اللهبي الطيفي",
   "b": "<b>Used for potassium (K) and sodium (Na).</b><br>بتُستخدم للبوتاسيوم والصوديوم."
  },
  {
   "l": 11,
   "f": "Flame atomic absorption\nالامتصاص الذري اللهبي",
   "b": "<b>Used for Ca, Cu, Fe, Mg, Mn and Zn.</b><br>بتُستخدم للكالسيوم والنحاس والحديد والماغنسيوم والمنجنيز والزنك."
  },
  {
   "l": 11,
   "f": "Critical value\nالقيمة الحرجة",
   "b": "<b>The concentration below which deficiency occurs.</b><br>التركيز اللي تحتيه بيحصل النقص."
  },
  {
   "l": 11,
   "f": "Why a single critical value is difficult\nليه القيمة الواحدة صعبة",
   "b": "<b>Because it is hard to use when the result is considerably above or below that value.</b><br>لأنها صعبة الاستخدام لما النتيجة تكون أعلى أو أقل من القيمة دي بكتير."
  },
  {
   "l": 11,
   "f": "Twin transition zone\nالمنطقة الانتقالية المزدوجة",
   "b": "<b>The range in elemental concentration that exists between deficiency and sufficiency.</b><br>مدى التركيز العنصري اللي بين النقص والكفاية."
  },
  {
   "l": 11,
   "f": "Critical nutrient range\nالنطاق الغذائي الحرج",
   "b": "<b>Another name for that range between deficiency and sufficiency.</b><br>اسم تاني للمدى اللي بين النقص والكفاية."
  },
  {
   "l": 11,
   "f": "Transition zone and yield\nالمنطقة الانتقالية والمحصول",
   "b": "<b>A range where 0 to 10% reduction in yield occurs, and the 10% reduction point is the critical value.</b><br>مدى بيحصل فيه نقص محصول من ٠ لـ١٠٪، ونقطة نقص ١٠٪ هي القيمة الحرجة."
  },
  {
   "l": 11,
   "f": "Symptoms and yield\nالأعراض والمحصول",
   "b": "<b>When an insufficiency occurs, visual symptoms may or may not appear, but normal plant development is slowed.</b><br>لما يحصل نقص، الأعراض المرئية ممكن تظهر أو لأ، لكن النمو الطبيعي بيبطأ."
  },
  {
   "l": 11,
   "f": "Chlorosis\nالاصفرار",
   "b": "<b>Interveinal or whole-leaf yellowing on younger and/or older leaves, due to loss or lack of chlorophyll production.</b><br>اصفرار بين العروق أو للورقة كلها في الأوراق الصغيرة و/أو الكبيرة، بسبب فقد أو نقص إنتاج الكلوروفيل."
  },
  {
   "l": 11,
   "f": "Necrosis\nالموت الموضعي",
   "b": "<b>Death of a portion of the leaf (margins or interveinal areas) or the whole leaf, usually on older leaves.</b><br>موت جزء من الورقة (الحواف أو بين العروق) أو الورقة كلها، وبيحصل عادةً في الأوراق القديمة."
  },
  {
   "l": 11,
   "f": "Rosetting\nالتورد",
   "b": "<b>Rosetting of leaves, slow or stunted terminal growth, lack of terminal growth, or death of the terminal portions.</b><br>تورد الأوراق، ونمو قمي بطيء أو متقزم، أو غياب النمو القمي، أو موت الأجزاء القمية."
  },
  {
   "l": 11,
   "f": "Reddish purpling\nالتلون الأرجواني المحمر",
   "b": "<b>Purpling of leaves, more intense on the underside of older leaves, due to anthocyanin accumulation.</b><br>تلون الأوراق بالأرجواني، وأشده على السطح السفلي للأوراق القديمة، بسبب تراكم الأنثوسيانين."
  },
  {
   "l": 12,
   "f": "Very low concentration\nالتركيز المنخفض جداً",
   "b": "<b>Growth is weak and the plant shows deficiency symptoms.</b><br>النمو ضعيف والنبات بيظهر أعراض نقص."
  },
  {
   "l": 12,
   "f": "Hidden hunger\nالجوع الخفي",
   "b": "<b>A stage where growth increases with concentration, no symptoms appear, but the element is not sufficient for maximum yield.</b><br>مرحلة النمو بيزيد فيها مع التركيز، ومفيش أعراض، لكن العنصر مش كفاية لأعلى محصول."
  },
  {
   "l": 12,
   "f": "Critical concentration\nالتركيز الحرج",
   "b": "<b>The limit at which increasing the concentration no longer increases growth, which stays constant.</b><br>الحد اللي بعده زيادة التركيز ما بتزيدش النمو، ويفضل ثابت."
  },
  {
   "l": 12,
   "f": "Very high concentration\nالتركيز العالي جداً",
   "b": "<b>It leads to toxicity of the plant and a decrease in yield.</b><br>بيوصل لسمية النبات ونقص المحصول."
  },
  {
   "l": 12,
   "f": "Deficiency level\nمستوى النقص",
   "b": "<b>Clear symptoms of the shortage appear on the plants.</b><br>أعراض النقص بتظهر بوضوح على النبات."
  },
  {
   "l": 12,
   "f": "Low level\nالمستوى المنخفض",
   "b": "<b>The plant appearance is normal, but it will respond to fertilization with that element.</b><br>شكل النبات طبيعي، لكنه بيستجيب للتسميد بالعنصر."
  },
  {
   "l": 12,
   "f": "Sufficiency level\nمستوى الكفاية",
   "b": "<b>Normal appearance, and the concentration is sufficient for the maximum yield.</b><br>شكل طبيعي، والتركيز كافي لأعلى محصول."
  },
  {
   "l": 12,
   "f": "High level\nالمستوى المرتفع",
   "b": "<b>Normal appearance with the expectation of maximum yield, but the concentration is higher than normal.</b><br>شكل طبيعي مع توقع أعلى محصول، لكن التركيز أعلى من الطبيعي."
  },
  {
   "l": 12,
   "f": "Excessive level\nالمستوى الزائد",
   "b": "<b>Growth is not normal, nutrition is disturbed, and yield is reduced.</b><br>النمو غير طبيعي، والتغذية مضطربة، والمحصول أقل."
  },
  {
   "l": 12,
   "f": "Order of the levels\nترتيب المستويات",
   "b": "<b>Deficiency, low, sufficiency, high, excessive.</b><br>نقص، منخفض، كفاية، مرتفع، زائد."
  },
  {
   "l": 12,
   "f": "Growth curve shape\nشكل منحنى النمو",
   "b": "<b>Growth rises with concentration up to the critical concentration, stays constant, then falls with toxicity.</b><br>النمو بيزيد مع التركيز لحد التركيز الحرج، ويفضل ثابت، وبعدها يقل مع السمية."
  }
 ],
 "questions": [
  {
   "l": 1,
   "q": "Why is soil sampling important?\nليه أخذ عينة التربة مهم؟",
   "o": [
    "To identify the characteristics of your soil\nلتحديد خصائص أرضك",
    "To increase the total nutrient content of the soil\nلزيادة المحتوى الكلي للعناصر في التربة",
    "To replace fertilizer application\nعشان يغني عن إضافة السماد",
    "To measure only the soil colour\nلقياس لون التربة بس"
   ],
   "a": 0,
   "e": "<b>Sampling lets you identify the characteristics of the soil, improve nutrient use efficiency and protect the environment.</b><br>أخذ العينة بيخليك تحدد خصائص التربة، وتحسّن كفاءة استخدام العناصر، وتحمي البيئة.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "An accurate soil evaluation leads to more efficient fertilizer use, which means…\nالتقييم الدقيق للتربة بيوصل لاستخدام أكفأ للأسمدة، ومعناه…",
   "o": [
    "Increase yields, reduce costs, reduce pollution\nمحصول أعلى وتكاليف أقل وتلوث أقل",
    "Higher costs and lower yields\nتكاليف أعلى ومحصول أقل",
    "No effect on yield\nمفيش تأثير على المحصول",
    "Only better soil colour\nلون تربة أحسن بس"
   ],
   "a": 0,
   "e": "<b>The three results are: increase yields, reduce costs, and potentially reduce environmental pollution.</b><br>النتايج التلاتة: زيادة المحصول، تقليل التكاليف، وتقليل تلوث البيئة.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "How long should you leave between the last fertilizer application and sampling?\nتسيب قد إيه بين آخر إضافة سماد وأخذ العينة؟",
   "o": [
    "At least 3 months\n٣ شهور على الأقل",
    "One week\nأسبوع",
    "One month\nشهر",
    "No waiting time\nمفيش انتظار"
   ],
   "a": 0,
   "e": "<b>The lecture states: leave at least 3 months between the last application of fertilizer and taking a sample.</b><br>المحاضرة بتقول: ٣ شهور على الأقل بين آخر إضافة سماد وأخذ العينة.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "Which of these is NOT one of the five steps for collecting a sample?\nأي واحدة من دول مش من الخمس خطوات لجمع العينة؟",
   "o": [
    "Fertilizer recommendation\nالتوصية السمادية",
    "Area\nالمساحة",
    "Pattern\nالنمط",
    "Depth\nالعمق"
   ],
   "a": 0,
   "e": "<b>The five steps are: area, timing, equipment, pattern and depth. The fertilizer recommendation comes later from the analysis.</b><br>الخمس خطوات: المساحة والتوقيت والأدوات والنمط والعمق. أما التوصية السمادية فبنتيجتها بعد التحليل.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "Which sampling method is considered the ideal method of field sampling?\nأنهي طريقة بتُعتبر المثلى لأخذ العينات من الحقل؟",
   "o": [
    "Random\nالعشوائية",
    "Systematic\nالمنتظمة",
    "Zigzag\nالمتعرجة",
    "Single point\nالنقطة الواحدة"
   ],
   "a": 0,
   "e": "<b>The random method is considered the ideal method of field sampling.</b><br>الطريقة العشوائية هي اللي بتُعتبر المثلى لأخذ العينات من الحقل.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "In the systematic method, the samples are taken…\nفي الطريقة المنتظمة العينات بتتاخد…",
   "o": [
    "On a regular grid at equal spacing\nعلى شبكة منتظمة بمسافات متساوية",
    "Only at the field edges\nعلى حواف الحقل بس",
    "From one point only\nمن نقطة واحدة بس",
    "Along a zigzag line\nعلى خط متعرج"
   ],
   "a": 0,
   "e": "<b>Systematic sampling uses a regular grid, one point per cell at equal spacing.</b><br>الطريقة المنتظمة بتستخدم شبكة منتظمة، نقطة لكل خلية على مسافات متساوية.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "A composite sample is…\nالعينة المركّبة هي…",
   "o": [
    "Several single samples from the same area mixed together\nعدة عينات مفردة من نفس المساحة بتتخلط مع بعض",
    "A sample from one point\nعينة من نقطة واحدة",
    "A sample taken below 1 metre\nعينة من تحت متر",
    "A sample taken after drying\nعينة بتتاخد بعد التجفيف"
   ],
   "a": 0,
   "e": "<b>A composite sample mixes several single samples from the same area so that it represents that area.</b><br>العينة المركّبة بتخلط كذا عينة مفردة من نفس المساحة عشان تمثلها.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "Why must a non-galvanized or stainless steel auger be used for micronutrient samples?\nليه لازم مثقاب غير مجلفن أو صلب لا يصدأ في عينات العناصر الصغرى؟",
   "o": [
    "Because the galvanized coating is zinc oxide and contaminates the sample\nلأن الطبقة المجلفنة أكسيد زنك وبتلوّث العينة",
    "Because steel is cheaper\nلأن الصلب أرخص",
    "Because galvanized tools break easily\nلأن الأدوات المجلفنة بتتكسر بسرعة",
    "Because it takes a deeper sample\nلأنه بياخد عينة أعمق"
   ],
   "a": 0,
   "e": "<b>The galvanized coating is zinc oxide, so it would add zinc to the sample and spoil the micronutrient result.</b><br>الطبقة المجلفنة أكسيد زنك، فبتضيف زنك للعينة وبتفسد نتيجة العناصر الصغرى.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "How are fresh soil samples handled for nitrate, nitrite and ammonium?\nبيتعامل مع العينة الطازجة إزاي بالنسبة للنترات والنيتريت والأمونيوم؟",
   "o": [
    "Analyzed directly after sampling without drying\nبتتحلل على طول بعد الأخذ من غير تجفيف",
    "Dried at 105 °C first\nبتتجفف على ١٠٥° أول",
    "Stored below zero for a week\nبتتخزن تحت الصفر أسبوع",
    "Air dried then sieved\nبتتجفف في الهوا وتتنخل"
   ],
   "a": 0,
   "e": "<b>These samples must not be dried; they are analyzed directly and the results are expressed on an oven-dry basis using a separate moisture estimate.</b><br>العينات دي ما تتجففش، بتتحلل على طول والنتايج على أساس الوزن الجاف بالفرن مع تقدير الرطوبة لوحدها.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "If short-term storage is unavoidable, the sample is kept…\nلو التخزين القصير مفيش منه بد، العينة بتتحفظ…",
   "o": [
    "In a fridge close to 0 °C, not below zero\nفي ثلاجة قريبة من صفر مئوية ومش تحت الصفر",
    "At room temperature\nفي درجة حرارة الغرفة",
    "In an oven at 70 °C\nفي فرن على ٧٠°",
    "In direct sunlight\nفي الشمس المباشرة"
   ],
   "a": 0,
   "e": "<b>Storage is in a fridge at a temperature close to 0 °C, but not below zero.</b><br>التخزين في ثلاجة على حرارة قريبة من صفر مئوية، بس مش تحت الصفر.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "Which tool takes a soil slice 1/2 inch thick?\nأنهي أداة بتاخد شريحة تربة سمكها نصف بوصة؟",
   "o": [
    "Spade\nالجاروف",
    "Soil probe\nالسوندا",
    "Auger\nالمثقاب",
    "Sieve\nالمنخل"
   ],
   "a": 0,
   "e": "<b>The spade is the tool shown taking a soil slice 1/2 inch thick.</b><br>الجاروف هو الأداة اللي بتاخد شريحة تربة سمكها نصف بوصة زي ما في رسمة المحاضرة.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 1,
   "q": "The five sampling steps include all of these EXCEPT…\nالخمس خطوات بتشمل كل دول ما عدا…",
   "o": [
    "Colour of the sample bag\nلون كيس العينة",
    "Timing\nالتوقيت",
    "Equipment\nالأدوات",
    "Depth\nالعمق"
   ],
   "a": 0,
   "e": "<b>Area, timing, equipment, pattern and depth are the five steps; the bag colour is not one of them.</b><br>الخمس خطوات هي المساحة والتوقيت والأدوات والنمط والعمق، ولون الكيس مش منها.",
   "src": "ASS 418 — Practical 1: Soil Sampling"
  },
  {
   "l": 2,
   "q": "In agriculture, which nutrients do we measure?\nفي الزراعة بنقيس أنهي عناصر؟",
   "o": [
    "The nutrients readily available to plants\nالعناصر المتاحة للنبات فعلاً",
    "The total nutrient content of the soil\nالمحتوى الكلي للعناصر في التربة",
    "Only the nitrogen content\nمحتوى النيتروجين بس",
    "Only the salt content\nمحتوى الأملاح بس"
   ],
   "a": 0,
   "e": "<b>We measure the readily available nutrients, not the total content; extraction methods were developed to estimate that available portion.</b><br>بنقيس العناصر المتاحة فعلاً مش المحتوى الكلي، وطرق الاستخلاص اتطوّرت عشان تقدّر الجزء المتاح ده.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "The standard method for determining the amount of salt in soil is…\nالطريقة القياسية لتقدير كمية الأملاح في التربة هي…",
   "o": [
    "Saturated paste extract\nمستخلص العجينة المشبعة",
    "Dry ashing\nالحرق الجاف",
    "Wet digestion\nالهضم الرطب",
    "Kjeldahl digestion\nهضم كجدال"
   ],
   "a": 0,
   "e": "<b>The saturated paste extract is the standard method for determining the amount of salt in soil.</b><br>مستخلص العجينة المشبعة هو الطريقة القياسية لتقدير الأملاح في التربة.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "Which of these is a cation measured in the saturation extract?\nأنهي واحد من دول كاتيون بيتقاس في مستخلص التشبع؟",
   "o": [
    "Sodium (Na)\nالصوديوم",
    "Chloride (Cl)\nالكلوريد",
    "Sulphate (SO₄)\nالكبريتات",
    "Bicarbonate (HCO₃)\nالبيكربونات"
   ],
   "a": 0,
   "e": "<b>The cations are Ca, Mg, K and Na; the anions are SO₄, CO₃, HCO₃ and Cl.</b><br>الكاتيونات هي Ca و Mg و K و Na، والأنيونات هي SO₄ و CO₃ و HCO₃ و Cl.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "Boron in the saturation extract is measured when…\nالبورون في مستخلص التشبع بيتقاس لما…",
   "o": [
    "Its toxicity is suspected\nيكون فيه شك في سُمّيته",
    "The soil is dry\nالتربة تكون جافة",
    "pH is above 7\nالـ pH أعلى من ٧",
    "The soil is sandy\nالتربة رملية"
   ],
   "a": 0,
   "e": "<b>Boron is often measured where its toxicity is suspected.</b><br>البورون بيتقاس غالباً لما يكون فيه شك في سُمّيته.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "In the 1:2.5 extraction procedure, how much soil and water are used?\nفي خطوات الاستخلاص ١:٢.٥ بنستخدم قد إيه تربة وماء؟",
   "o": [
    "20 g soil + 50 ml distilled water\n٢٠ جم تربة + ٥٠ مل ماء مقطر",
    "10 g soil + 25 ml water\n١٠ جم تربة + ٢٥ مل ماء",
    "50 g soil + 20 ml water\n٥٠ جم تربة + ٢٠ مل ماء",
    "100 g soil + 100 ml water\n١٠٠ جم تربة + ١٠٠ مل ماء"
   ],
   "a": 0,
   "e": "<b>The procedure is: weigh 20 g soil, add 50 ml distilled water, shake 15 min, then filter. That is the 1:2.5 ratio.</b><br>الخطوات: ٢٠ جم تربة + ٥٠ مل ماء مقطر، رج ١٥ دقيقة، ثم ترشيح، وده نسبة ١:٢.٥.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "How long is the soil-water mixture shaken in the 1:2.5 procedure?\nقد إيه بنرج خليط التربة والماء في طريقة ١:٢.٥؟",
   "o": [
    "15 minutes\n١٥ دقيقة",
    "5 minutes\n٥ دقائق",
    "1 hour\nساعة",
    "24 hours\n٢٤ ساعة"
   ],
   "a": 0,
   "e": "<b>Shaking is for 15 min, followed by filtration.</b><br>الرج لمدة ١٥ دقيقة، وبعده ترشيح.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "Soil pH is defined as…\npH التربة بيُعرّف بأنه…",
   "o": [
    "The negative log of the hydrogen ion activity\nاللوغاريتم السالب لنشاط أيون الهيدروجين",
    "The total salt concentration\nتركيز الأملاح الكلي",
    "The ratio of soil to water\nنسبة التربة للماء",
    "The amount of calcium carbonate\nكمية كربونات الكالسيوم"
   ],
   "a": 0,
   "e": "<b>pH = - log H⁺, i.e. the negative log of the hydrogen ion activity.</b><br>pH = - log H⁺، يعني اللوغاريتم السالب لنشاط أيون الهيدروجين.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "If soil pH drops by one unit, the H-ion concentration…\nلو pH التربة قل بمقدار وحدة واحدة، تركيز أيون الهيدروجين…",
   "o": [
    "Increases ten times\nبيزيد عشر مرات",
    "Increases two times\nبيزيد مرتين",
    "Stays the same\nبيفضل زي ما هو",
    "Decreases ten times\nبيقل عشر مرات"
   ],
   "a": 0,
   "e": "<b>pH is logarithmic, so a one-unit drop means the H-ion concentration increases ten times.</b><br>الـ pH لوغاريتمي، فنزول وحدة واحدة معناه زيادة تركيز أيون الهيدروجين عشر مرات.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "Which buffer solutions are used in the pH measurement?\nأنهي محاليل منظمة بتتستخدم في قياس pH؟",
   "o": [
    "pH 4.0, 7.0 and 10.0\npH ٤.٠ و٧.٠ و١٠.٠",
    "pH 2.0, 5.0 and 12.0\npH ٢.٠ و٥.٠ و١٢.٠",
    "pH 6.0 and 8.0 only\npH ٦.٠ و٨.٠ بس",
    "No buffers are used\nمفيش محاليل منظمة"
   ],
   "a": 0,
   "e": "<b>The reagents are de-ionized water and buffers at pH 7.0, pH 4.0 and pH 10.0.</b><br>المحاليل هي ماء منزوع الأيونات ومحاليل منظمة pH ٧.٠ و٤.٠ و١٠.٠.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "Soil salinity means…\nملوحة التربة معناها…",
   "o": [
    "The concentration of soluble inorganic salts in the soil\nتركيز الأملاح غير العضوية الذائبة في التربة",
    "The total nutrient content of the soil\nالمحتوى الكلي للعناصر في التربة",
    "The hydrogen ion activity\nنشاط أيون الهيدروجين",
    "The organic matter content\nمحتوى المادة العضوية"
   ],
   "a": 0,
   "e": "<b>Soil salinity refers to the concentration of soluble inorganic salts in the soil.</b><br>ملوحة التربة هي تركيز الأملاح غير العضوية الذائبة في التربة.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "Which EC range is safe for all crops (saturation extract)?\nأنهي مدى EC آمن لكل المحاصيل (مستخلص التشبع)؟",
   "o": [
    "0 – 2 dS/m\n٠ – ٢ ديسيسيمنز/م",
    "2 – 4 dS/m\n٢ – ٤ ديسيسيمنز/م",
    "4 – 8 dS/m\n٤ – ٨ ديسيسيمنز/م",
    "Above 8 dS/m\nفوق ٨ ديسيسيمنز/م"
   ],
   "a": 0,
   "e": "<b>0 to 2 dS/m is safe for all crops; 2–4 affects very sensitive crops; 4–8 affects many crops; above 8 only tolerant crops grow reasonably.</b><br>٠–٢ آمنة للكل، ٢–٤ بتأثر على شديدة الحساسية، ٤–٨ بتأثر على محاصيل كتير، وفوق ٨ المتحملة بس بتنمو معقول.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 2,
   "q": "Why is a 1:1 or wider soil : solution ratio used when soil is limited?\nليه بنستخدم نسبة ١:١ أو أوسع لما التربة قليلة؟",
   "o": [
    "It is more convenient and the extracts are rapid\nلأنها أنسب والاستخلاصات سريعة",
    "It gives the total nutrient content\nلأنها بتدي المحتوى الكلي للعناصر",
    "It removes the need for EC measurement\nلأنها بتغني عن قياس EC",
    "It raises the soil pH\nلأنها بترفع pH التربة"
   ],
   "a": 0,
   "e": "<b>Wider ratios are more convenient when the quantity of soil is limited, and such extracts are rapid; salinity is then read by EC with a conductivity bridge.</b><br>النسب الأوسع أنسب لما التربة قليلة، والاستخلاصات سريعة، وبعدها الملوحة بتتقاس بالـ EC بجهاز قنطرة التوصيلية.",
   "src": "ASS 418 — Practical 2: Soil Extractions & pH, EC"
  },
  {
   "l": 3,
   "q": "Which test is best when soil pH is 7.4 or greater?\nأنهي اختبار أفضل لما pH التربة ٧.٤ أو أعلى؟",
   "o": [
    "Olsen (sodium bicarbonate)\nأولسن (بيكربونات الصوديوم)",
    "Bray-P1\nبراي-١",
    "Mehlich-2\nميليك-٢",
    "Ammonium bicarbonate\nبيكربونات الأمونيوم"
   ],
   "a": 0,
   "e": "<b>Olsen is the best test where soil pH is 7.4 or greater; Bray-P1 suits pH 7.4 or less.</b><br>أولسن أفضل اختبار لما pH ٧.٤ أو أعلى، وبراي-١ مناسب لـ pH ٧.٤ أو أقل.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "Bray-P1 works well for soils with pH…\nبراي-١ مناسب لتربة pH…",
   "o": [
    "7.4 or less\n٧.٤ أو أقل",
    "8.5 exactly\n٨.٥ بالظبط",
    "Above 9\nفوق ٩",
    "Any pH without limit\nأي pH من غير حد"
   ],
   "a": 0,
   "e": "<b>Bray-P1 works well for most soils from slightly alkaline to highly acidic, i.e. pH 7.4 or less.</b><br>براي-١ مناسب لمعظم الأراضي من القلوية الخفيفة للحامضية الشديدة، يعني pH ٧.٤ أو أقل.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "The Olsen extracting solution is…\nمحلول الاستخلاص أولسن هو…",
   "o": [
    "0.5 M NaHCO₃ at pH 8.5\nبيكربونات صوديوم ٠.٥ مولاري على pH ٨.٥",
    "5 N H₂SO₄ at pH 1\nحمض كبريتيك ٥ عياري على pH ١",
    "0.5 M NaOH at pH 12\nهيدروكسيد صوديوم ٠.٥ مولاري على pH ١٢",
    "Distilled water only\nماء مقطر بس"
   ],
   "a": 0,
   "e": "<b>Olsen introduced a 0.5 M sodium bicarbonate solution at pH 8.5 to extract P from calcareous, alkaline and neutral soils.</b><br>أولسن قدّم محلول بيكربونات صوديوم ٠.٥ مولاري على pH ٨.٥ لاستخلاص الفسفور من الأراضي الجيرية والقلوية والمتعادلة.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "How much soil and extracting solution are used in the Olsen procedure?\nقد إيه تربة ومحلول استخلاص في طريقة أولسن؟",
   "o": [
    "5 g soil + 100 mL NaHCO₃\n٥ جم تربة + ١٠٠ مل بيكربونات",
    "20 g soil + 50 mL water\n٢٠ جم تربة + ٥٠ مل ماء",
    "10 g soil + 10 mL acid\n١٠ جم تربة + ١٠ مل حمض",
    "1 g soil + 500 mL water\n١ جم تربة + ٥٠٠ مل ماء"
   ],
   "a": 0,
   "e": "<b>The procedure weighs 5 g soil and adds 100 mL of the NaHCO₃ extracting solution, then shakes 30 minutes.</b><br>الخطوات: ٥ جم تربة + ١٠٠ مل محلول بيكربونات، ورج ٣٠ دقيقة.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "How long is the Olsen suspension shaken?\nقد إيه بيترج معلّق أولسن؟",
   "o": [
    "30 minutes\n٣٠ دقيقة",
    "15 minutes\n١٥ دقيقة",
    "2 hours\nساعتين",
    "24 hours\n٢٤ ساعة"
   ],
   "a": 0,
   "e": "<b>Shaking is 30 minutes on a mechanical shaker, then filtration through Whatman paper.</b><br>الرج ٣٠ دقيقة على هزاز ميكانيكي، وبعدها ترشيح بورق واتمان.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "Before colour development, the filtrate is acidified to pH 5 with…\nقبل ظهور اللون، الراشح بيحمّض لـ pH ٥ بـ…",
   "o": [
    "1 mL of 5 N H₂SO₄\n١ مل حمض كبريتيك ٥ عياري",
    "1 mL of 5 N NaOH\n١ مل هيدروكسيد صوديوم ٥ عياري",
    "5 mL of NaHCO₃\n٥ مل بيكربونات",
    "2 mL of stannous chloride\n٢ مل كلوريد القصديروز"
   ],
   "a": 0,
   "e": "<b>10 mL of clear filtrate is pipetted into a 50-mL flask and acidified to pH 5 by adding 1 mL of 5 N H₂SO₄.</b><br>بيتسحب ١٠ مل راشح صافي في دورق ٥٠ مل ويتحمّض لـ pH ٥ بإضافة ١ مل حمض كبريتيك ٥ عياري.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "Which reagents develop the colour in the Olsen P test?\nأنهي محاليل بتطوّر اللون في اختبار الفسفور؟",
   "o": [
    "Ammonium molybdate, then stannous chloride\nموليبدات الأمونيوم وبعده كلوريد القصديروز",
    "Sodium hydroxide and sulfuric acid\nهيدروكسيد صوديوم وحمض كبريتيك",
    "EDTA and murexide\nإيديتا وموريكسيد",
    "Silver nitrate and potassium chromate\nنترات فضة وكرومات بوتاسيوم"
   ],
   "a": 0,
   "e": "<b>5 mL ammonium molybdate is added, the volume is made to 45 mL, then 2 mL stannous chloride brings it to 50 mL.</b><br>بيتضاف ٥ مل موليبدات أمونيوم، الحجم لـ٤٥ مل، وبعدها ٢ مل كلوريد القصديروز لـ٥٠ مل.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "At what wavelength and after how long is the absorbance read?\nالامتصاصية بتتقرأ على أي طول موجي وبعد قد إيه؟",
   "o": [
    "660 nm after 10 minutes\n٦٦٠ نانومتر بعد ١٠ دقايق",
    "440 nm after 30 minutes\n٤٤٠ نانومتر بعد ٣٠ دقيقة",
    "540 nm immediately\n٥٤٠ نانومتر فوراً",
    "700 nm after 1 hour\n٧٠٠ نانومتر بعد ساعة"
   ],
   "a": 0,
   "e": "<b>Absorbance of blank, standards and samples is read after 10 minutes at 660 nm.</b><br>الامتصاصية للبلانك والقياسية والعينات بتتقرأ بعد ١٠ دقايق على ٦٦٠ نانومتر.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "2.197 g of dried KH₂PO₄ brought to 1 L gives a stock solution of…\n٢.١٩٧ جم من KH₂PO₄ المجفف مكمّلة لـ١ لتر بتدّي محلول أصلي بـ…",
   "o": [
    "500 ppm P\n٥٠٠ جزء في المليون فسفور",
    "100 ppm P\n١٠٠ جزء في المليون",
    "50 ppm P\n٥٠ جزء في المليون",
    "1000 ppm P\n١٠٠٠ جزء في المليون"
   ],
   "a": 0,
   "e": "<b>Dissolving 2.197 g dried KH₂PO₄ and bringing to 1 L gives 500 ppm P as the stock solution.</b><br>٢.١٩٧ جم KH₂PO₄ مجفف مع ١ لتر = ٥٠٠ جزء في المليون فسفور كمحلول أصلي.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "Diluting 50 mL of the 500 ppm stock to 250 mL gives…\nتخفيف ٥٠ مل من المحلول الأصلي ٥٠٠ لـ٢٥٠ مل بيدّي…",
   "o": [
    "100 ppm P\n١٠٠ جزء في المليون",
    "250 ppm P\n٢٥٠ جزء في المليون",
    "50 ppm P\n٥٠ جزء في المليون",
    "10 ppm P\n١٠ جزء في المليون"
   ],
   "a": 0,
   "e": "<b>The dilution factor is 250/50 = 5, so 500 ÷ 5 = 100 ppm P.</b><br>معامل التخفيف ٢٥٠÷٥٠ = ٥، إذن ٥٠٠ ÷ ٥ = ١٠٠ جزء في المليون.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "The standard series 5, 10, 15, 20 and 25 mL of the diluted stock made to 500 mL gives…\nسلسلة ٥ و١٠ و١٥ و٢٠ و٢٥ مل مكمّلة لـ٥٠٠ مل بتدّي…",
   "o": [
    "1, 2, 3, 4 and 5 ppm P\n١ و٢ و٣ و٤ و٥ جزء في المليون",
    "5, 10, 15, 20 and 25 ppm P\n٥ و١٠ و١٥ و٢٠ و٢٥ جزء في المليون",
    "10, 20, 30, 40 and 50 ppm P\n١٠ و٢٠ و٣٠ و٤٠ و٥٠ جزء في المليون",
    "0.5, 1, 1.5, 2 and 2.5 ppm P\n٠.٥ و١ و١.٥ و٢ و٢.٥ جزء في المليون"
   ],
   "a": 0,
   "e": "<b>Each 5 mL of the 100 ppm diluted stock made to 500 mL gives 1 ppm, so 5–25 mL give 1, 2, 3, 4 and 5 ppm P.</b><br>كل ٥ مل من المحلول المخفف ١٠٠ جزء في المليون مكمّلة لـ٥٠٠ مل بتدّي ١ جزء في المليون، فـ٥–٢٥ مل بتدّي ١ و٢ و٣ و٤ و٥.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 3,
   "q": "Why is the P concentration read from a calibration curve?\nليه تركيز الفسفور بيتقرأ من منحنى معايرة؟",
   "o": [
    "Because the spectrophotometer gives absorbance, which is converted to concentration using the standards\nلأن الجهاز بيدّي امتصاصية، وبتتحول لتركيز باستخدام المحاليل القياسية",
    "Because the sample is weighed again\nلأن العينة بتتوزن تاني",
    "Because pH must be measured first\nلأن الـ pH لازم يتقاس الأول",
    "Because absorbance equals concentration directly at any wavelength\nلأن الامتصاصية بتساوي التركيز مباشرة على أي طول موجي"
   ],
   "a": 0,
   "e": "<b>A calibration curve of absorbance against the P concentration of the standards lets you read the unknown samples' concentration from the curve.</b><br>منحنى المعايرة بين الامتصاصية وتركيز الفسفور في القياسية بيخليك تقرأ تركيز العينات المجهولة منه.",
   "src": "ASS 418 — Practical 3: Available Phosphorus"
  },
  {
   "l": 4,
   "q": "Potassium is the … element, after N and P, to limit plant productivity.\nالبوتاسيوم هو العنصر … بعد النيتروجين والفسفور في تحديد إنتاجية النبات.",
   "o": [
    "Third\nالثالث",
    "First\nالأول",
    "Fifth\nالخامس",
    "Seventh\nالسابع"
   ],
   "a": 0,
   "e": "<b>K is the third most likely element, after nitrogen and phosphorus, to limit plant productivity.</b><br>البوتاسيوم الثالث بعد النيتروجين والفسفور في احتمال تحديد الإنتاجية.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "In the soil solution, potassium is present as…\nفي محلول التربة البوتاسيوم موجود كـ…",
   "o": [
    "A positively charged cation (K⁺)\nكاتيون موجب الشحنة (K⁺)",
    "A negatively charged anion (K⁻)\nأنيون سالب الشحنة",
    "A neutral molecule\nجزيء متعادل",
    "An insoluble mineral only\nمعدن غير ذائب بس"
   ],
   "a": 0,
   "e": "<b>K is present in the soil solution as a positively charged cation (K⁺).</b><br>البوتاسيوم موجود في محلول التربة ككاتيون موجب (K⁺).",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "How does high soil pH affect potassium?\nالـ pH العالي بيأثر على البوتاسيوم إزاي؟",
   "o": [
    "It increases K fixation because of less H⁺ and Al³⁺ at exchange sites\nبيزيد تثبيت البوتاسيوم لقلة H⁺ و Al³⁺ على مواقع التبادل",
    "It decreases K fixation\nبيقلل تثبيت البوتاسيوم",
    "It has no effect\nمفيش تأثير",
    "It converts K to nitrate\nبيحوّل البوتاسيوم لنترات"
   ],
   "a": 0,
   "e": "<b>High pH increases the fixation of K because of less H⁺ and Al³⁺ at the exchange sites.</b><br>الـ pH العالي بيزيد تثبيت البوتاسيوم لقلة H⁺ و Al³⁺ على مواقع التبادل.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "What percentage of all soil K is in the primary mineral structure (unavailable)?\nكام في المية من بوتاسيوم التربة موجود في تركيب المعادن الأولية (غير متاح)؟",
   "o": [
    "90–98%\n٩٠–٩٨٪",
    "1–2%\n١–٢٪",
    "10–20%\n١٠–٢٠٪",
    "50%\n٥٠٪"
   ],
   "a": 0,
   "e": "<b>K in primary mineral structures is unavailable and makes up 90–98% of all soil K.</b><br>البوتاسيوم في تركيب المعادن الأولية غير متاح وبيشكّل ٩٠–٩٨٪ من بوتاسيوم التربة.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "The exchangeable K on soil colloid surfaces represents…\nالبوتاسيوم المتبادل على أسطح الغرويات بيمثّل…",
   "o": [
    "1–2% of all soil K, about 90% of the readily available K\n١–٢٪ من بوتاسيوم التربة، وحوالي ٩٠٪ من المتاح بسهولة",
    "90–98% of all soil K\n٩٠–٩٨٪ من بوتاسيوم التربة",
    "Half of all soil K\nنص بوتاسيوم التربة",
    "None of the soil K\nلا شيء من بوتاسيوم التربة"
   ],
   "a": 0,
   "e": "<b>Exchangeable K is 1–2% of all soil K and about 90% of the readily available K.</b><br>المتبادل ١–٢٪ من بوتاسيوم التربة وحوالي ٩٠٪ من المتاح بسهولة.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "Which K form is readily available but subject to leaching?\nأنهي صورة للبوتاسيوم متاحة بسهولة لكن معرّضة للغسيل؟",
   "o": [
    "K ions soluble in water\nأيونات البوتاسيوم الذائبة في الماء",
    "K in primary minerals\nالبوتاسيوم في المعادن الأولية",
    "K in non-exchangeable positions\nالبوتاسيوم في مواقع غير متبادلة",
    "K in the mineral structure only\nالبوتاسيوم في التركيب المعدني بس"
   ],
   "a": 0,
   "e": "<b>Water soluble K is readily available but subject to leaching, and it is in equilibrium with the exchangeable form.</b><br>الذائب في الماء متاح بسهولة لكنه معرّض للغسيل، وهو في اتزان مع الصورة المتبادلة.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "The most common method used for K fertilizer recommendations is…\nأكثر طريقة شائعة لتوصيات التسميد البوتاسي هي…",
   "o": [
    "Neutral 1 N ammonium acetate (NH₄OAc)\nخلات أمونيوم متعادلة ١ عياري",
    "Olsen sodium bicarbonate\nبيكربونات الصوديوم أولسن",
    "EDTA titration\nمعايرة الإيديتا",
    "Silver nitrate titration\nمعايرة نترات الفضة"
   ],
   "a": 0,
   "e": "<b>The neutral 1 N NH₄OAc method extracts both soluble and exchangeable K and is the most common soil test for K recommendations.</b><br>طريقة خلات الأمونيوم المتعادلة ١ عياري بتستخلص الذائب والمتبادل وهي الأكثر شيوعاً لتوصيات البوتاسيوم.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "In the K procedure, how much soil and extractant are used, and for how long is it shaken?\nفي طريقة البوتاسيوم، قد إيه تربة ومحلول، وقد إيه الرج؟",
   "o": [
    "20 g soil + 100 mL NH₄OAc, shaken 15 minutes\n٢٠ جم تربة + ١٠٠ مل خلات أمونيوم، رج ١٥ دقيقة",
    "5 g soil + 100 mL NaHCO₃, shaken 30 minutes\n٥ جم تربة + ١٠٠ مل بيكربونات، رج ٣٠ دقيقة",
    "20 g soil + 50 mL water, shaken 5 minutes\n٢٠ جم تربة + ٥٠ مل ماء، رج ٥ دقايق",
    "10 g soil + 10 mL acid, shaken 1 hour\n١٠ جم تربة + ١٠ مل حمض، رج ساعة"
   ],
   "a": 0,
   "e": "<b>The procedure weighs 20 g soil, adds 100 mL of 1 N ammonium acetate, and shakes 15 minutes.</b><br>الخطوات: ٢٠ جم تربة + ١٠٠ مل خلات أمونيوم ١ عياري، ورج ١٥ دقيقة.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "The K stock solution is prepared by dissolving…\nالمحلول الأصلي للبوتاسيوم بيتحضّر بإذابة…",
   "o": [
    "0.3728 g dried KCl in 1 L of ammonium acetate extracting solution\n٠.٣٧٢٨ جم KCl مجفف في ١ لتر محلول خلات الأمونيوم",
    "2.197 g KH₂PO₄ in 1 L of water\n٢.١٩٧ جم KH₂PO₄ في ١ لتر ماء",
    "42 g NaHCO₃ in 1 L of water\n٤٢ جم بيكربونات في ١ لتر ماء",
    "200 g NaOH in 1 L of water\n٢٠٠ جم هيدروكسيد صوديوم في ١ لتر ماء"
   ],
   "a": 0,
   "e": "<b>0.3728 g of dried KCl dissolved in one litre of the extracting solution gives 0.005 N KCl.</b><br>٠.٣٧٢٨ جم KCl مجفف في لتر من محلول الاستخلاص بيدّي ٠.٠٠٥ عياري.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 4,
   "q": "Potassium in the extract is measured with…\nالبوتاسيوم في المستخلص بيتقاس بـ…",
   "o": [
    "A flame photometer\nالفوتومتر اللهبي",
    "A spectrophotometer at 660 nm\nسبكتروفوتوميتر على ٦٦٠ نانومتر",
    "A conductivity bridge\nقنطرة توصيلية",
    "A pH meter\nجهاز pH"
   ],
   "a": 0,
   "e": "<b>K concentration in the extract is determined by flame photometer, and the calibration curve converts the reading to ppm.</b><br>تركيز البوتاسيوم بيتحدد بالفوتومتر اللهبي، ومنحنى المعايرة بيحوّل القراءة لجزء في المليون.",
   "src": "ASS 418 — Practical 4: Potassium"
  },
  {
   "l": 5,
   "q": "EDTA-disodium salt is used to…\nملح الإيديتا ثنائي الصوديوم بيُستخدم عشان…",
   "o": [
    "Chelate Ca and Mg\nيعمل مخلب للكالسيوم والماغنسيوم",
    "Precipitate chloride\nيرسّب الكلوريد",
    "Oxidize organic matter\nيأكسد المادة العضوية",
    "Measure soil pH\nيقيس pH التربة"
   ],
   "a": 0,
   "e": "<b>EDTA-disodium salt solution chelates Ca and Mg so they can be titrated.</b><br>محلول الإيديتا بيعمل مخلب للكالسيوم والماغنسيوم عشان يتعايروا.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "Calcium alone is estimated by the versenate method using…\nالكالسيوم لوحده بيتقدّر بطريقة الفرسينات باستخدام…",
   "o": [
    "Ammonium purpurate (Murexide)\nأمونيوم بيربيورات (موريكسيد)",
    "Eriochrome black\nإيريوكروم أسود",
    "Potassium chromate\nكرومات بوتاسيوم",
    "Stannous chloride\nكلوريد القصديروز"
   ],
   "a": 0,
   "e": "<b>Calcium is estimated separately by the versenate method with ammonium purpurate (Murexide) indicator.</b><br>الكالسيوم بيتقدّر لوحده بطريقة الفرسينات بدليل أمونيوم بيربيورات (موريكسيد).",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "Magnesium is obtained by…\nالماغنسيوم بيتحصل عليه بـ…",
   "o": [
    "Deduction: Mg = (Ca + Mg) − Ca\nالفرق: الماغنسيوم = (كالسيوم + ماغنسيوم) − كالسيوم",
    "A separate EDTA titration at pH 12\nمعايرة إيديتا لوحدها على pH ١٢",
    "Precipitation with silver nitrate\nترسيب بنترات الفضة",
    "Reading on a flame photometer\nقراءة على الفوتومتر اللهبي"
   ],
   "a": 0,
   "e": "<b>Mg can be obtained by deduction of Ca from the Ca + Mg content.</b><br>الماغنسيوم بيتحسب بطرح الكالسيوم من محتوى الكالسيوم + الماغنسيوم.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "Why is calcium titrated at pH 12?\nليه الكالسيوم بيتعاير على pH ١٢؟",
   "o": [
    "Because Mg precipitates as the hydroxide and does not react with EDTA\nلأن الماغنسيوم بيترسّب كهيدروكسيد ومابيتفاعلش مع الإيديتا",
    "Because EDTA works only in acid\nلأن الإيديتا بتشتغل في الوسط الحامضي بس",
    "To precipitate calcium instead\nعشان يترسّب الكالسيوم بدل الماغنسيوم",
    "To change the indicator colour\nعشان لون الدليل يتغير"
   ],
   "a": 0,
   "e": "<b>At pH 12 magnesium is quantitatively precipitated as the hydroxide and will not react with EDTA, so only calcium is titrated.</b><br>على pH ١٢ الماغنسيوم بيترسّب كمياً كهيدروكسيد ومابيتفاعلش مع الإيديتا، فالكالسيوم بس بيتعاير.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "At pH 10, the EDTA end point volume gives…\nعلى pH ١٠، حجم نهاية معايرة الإيديتا بيدّي…",
   "o": [
    "The sum of the moles of Ca and Mg\nمجموع مولات الكالسيوم والماغنسيوم",
    "The moles of calcium only\nمولات الكالسيوم بس",
    "The chloride content\nمحتوى الكلوريد",
    "The soil pH\npH التربة"
   ],
   "a": 0,
   "e": "<b>At pH 10 both Ca and Mg are titrated, so the volume with the EDTA concentration gives the sum of the moles of calcium and magnesium.</b><br>على pH ١٠ الاتنين بيتعايروا، فالحجم مع تركيز الإيديتا بيدّي مجموع مولات الكالسيوم والماغنسيوم.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "Which indicator is used for the Ca + Mg titration?\nأنهي دليل بيُستخدم في معايرة الكالسيوم والماغنسيوم؟",
   "o": [
    "Eriochrome black\nإيريوكروم أسود",
    "Murexide\nموريكسيد",
    "Potassium chromate\nكرومات بوتاسيوم",
    "Starch\nنشا"
   ],
   "a": 0,
   "e": "<b>Eriochrome black is the indicator for the Ca + Mg titration, with a purple to blue end point.</b><br>إيريوكروم أسود هو دليل معايرة الكالسيوم والماغنسيوم، ونهاية المعايرة من بنفسجي لأزرق.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "In the calcium procedure, what is added before titrating?\nفي طريقة الكالسيوم، بيتضاف إيه قبل المعايرة؟",
   "o": [
    "2–3 ml of 2 N NaOH and about 50 mg Murexide\n٢–٣ مل هيدروكسيد صوديوم ٢ عياري وحوالي ٥٠ مجم موريكسيد",
    "3–5 ml buffer and eriochrome black\n٣–٥ مل منظم وإيريوكروم أسود",
    "5 ml ammonium molybdate\n٥ مل موليبدات أمونيوم",
    "1 ml of 5 N H₂SO₄\n١ مل حمض كبريتريک ٥ عياري"
   ],
   "a": 0,
   "e": "<b>The calcium procedure adds 2–3 ml of 2 N NaOH and about 50 mg Murexide, then titrates with 0.01 N EDTA from red to lavender or purple.</b><br>طريقة الكالسيوم بتضيف ٢–٣ مل هيدروكسيد صوديوم ٢ عياري وحوالي ٥٠ مجم موريكسيد، وبعدها معايرة بـ٠.٠١ إيديتا من أحمر لبنفسجي.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "The colour at the end point of the Ca + Mg titration changes from…\nلون نهاية معايرة الكالسيوم والماغنسيوم بيتغير من…",
   "o": [
    "Purple to blue\nبنفسجي إلى أزرق",
    "Red to lavender\nأحمر إلى بنفسجي فاتح",
    "Yellow to orange\nأصفر إلى برتقالي",
    "Colourless to pink\nعديم اللون إلى وردي"
   ],
   "a": 0,
   "e": "<b>In the Ca + Mg procedure the colour changes from purple to blue; in the calcium procedure it is red to lavender or purple.</b><br>في معايرة الكالسيوم والماغنسيوم اللون من بنفسجي لأزرق، وفي معايرة الكالسيوم من أحمر لبنفسجي فاتح أو بنفسجي.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "If V₁ = 4.2 ml of 0.01 N EDTA is used for a 10 ml soil solution, Ca (meq/L) equals…\nلو استُخدم ٤.٢ مل إيديتا ٠.٠١ عياري لعينة ١٠ مل، الكالسيوم (مللي مكافئ/لتر) يساوي…",
   "o": [
    "4.2\n٤.٢",
    "0.42\n٠.٤٢",
    "42\n٤٢",
    "2.1\n٢.١"
   ],
   "a": 0,
   "e": "<b>Ca = (V₁ × N × 1000) ÷ V = (4.2 × 0.01 × 1000) ÷ 10 = 4.2 meq/L.</b><br>الكالسيوم = (٤.٢ × ٠.٠١ × ١٠٠٠) ÷ ١٠ = ٤.٢ مللي مكافئ/لتر.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 5,
   "q": "Besides titration, both cations can be estimated by…\nغير المعايرة، الاتنين ممكن يتقدّروا بـ…",
   "o": [
    "Atomic absorption spectrophotometer\nجهاز الامتصاص الذري",
    "Flame photometer only\nالفوتومتر اللهبي بس",
    "Conductivity bridge\nقنطرة توصيلية",
    "pH meter\nجهاز pH"
   ],
   "a": 0,
   "e": "<b>Both cations can also be estimated by atomic absorption spectrophotometer.</b><br>الاتنين كمان ممكن يتقدّروا بجهاز الامتصاص الذري.",
   "src": "ASS 418 — Practical 5: Calcium & Magnesium"
  },
  {
   "l": 6,
   "q": "Chloride concentration in the saturation extract is determined by…\nتركيز الكلوريد في مستخلص التشبع بيتحدد بـ…",
   "o": [
    "Silver nitrate titration\nمعايرة نترات الفضة",
    "EDTA titration\nمعايرة الإيديتا",
    "Flame photometer\nالفوتومتر اللهبي",
    "Spectrophotometer at 660 nm\nسبكتروفوتوميتر على ٦٦٠ نانومتر"
   ],
   "a": 0,
   "e": "<b>Soluble chloride is determined by silver nitrate titration, which quantifies Cl in meq/L in the saturation paste extract.</b><br>الكلوريد الذائب بيتحدد بمعايرة نترات الفضة، وبتقدّره بالمللي مكافئ/لتر في مستخلص العجينة المشبعة.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "Which indicator is used in the chloride titration?\nأنهي دليل بيُستخدم في معايرة الكلوريد؟",
   "o": [
    "Potassium chromate (K₂CrO₄) 5%\nكرومات البوتاسيوم ٥٪",
    "Murexide\nموريكسيد",
    "Eriochrome black\nإيريوكروم أسود",
    "Starch\nنشا"
   ],
   "a": 0,
   "e": "<b>Four drops of 5% K₂CrO₄ are added before titrating with 0.01 N AgNO₃.</b><br>بيتضاف ٤ نقط من كرومات البوتاسيوم ٥٪ قبل المعايرة بـ٠.٠١ عياري نترات فضة.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "What colour marks the end point of the chloride titration?\nأنهي لون بيميّز نهاية معايرة الكلوريد؟",
   "o": [
    "A permanent reddish-brown colour\nلون بني محمر ثابت",
    "Blue\nأزرق",
    "Lavender or purple\nبنفسجي فاتح أو بنفسجي",
    "Colourless\nعديم اللون"
   ],
   "a": 0,
   "e": "<b>The titration goes on until a permanent reddish-brown colour appears.</b><br>المعايرة بتكمل لحد ما يظهر لون بني محمر ثابت.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "How much extract is titrated, and how many drops of K₂CrO₄ are added?\nقد إيه مستخلص بيتعاير، وكام نقطة كرومات بتتضاف؟",
   "o": [
    "5–10 mL extract + 4 drops\n٥–١٠ مل مستخلص + ٤ نقط",
    "20 mL extract + 10 drops\n٢٠ مل مستخلص + ١٠ نقط",
    "1 mL extract + 1 drop\n١ مل مستخلص + نقطة",
    "50 mL extract + 5 drops\n٥٠ مل مستخلص + ٥ نقط"
   ],
   "a": 0,
   "e": "<b>5–10 mL of the saturation extract is pipetted into a 150-mL wide-mouth Erlenmeyer flask and 4 drops of 5% K₂CrO₄ are added.</b><br>بيتسحب ٥–١٠ مل مستخلص في دورق ١٥٠ مل واسع الفوهة وبيتضاف ٤ نقط كرومات ٥٪.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "Why are blanks run with every set of samples?\nليه بنشغّل بلانك مع كل مجموعة عينات؟",
   "o": [
    "To subtract their reading from the samples\nعشان تتطرح قراءتهم من العينات",
    "To calibrate the balance\nعشان نعاير الميزان",
    "To measure soil pH\nعشان نقيس pH التربة",
    "To prepare the standards\nعشان نحضّر المحاليل القياسية"
   ],
   "a": 0,
   "e": "<b>Two blanks with all reagents but no soil are treated exactly like the samples, and the blank reading is subtracted from all samples.</b><br>بلانكين فيهم كل المحاليل من غير تربة بيتعاملوا زي العينات، وقراءتهم بتتطرح من كل العينات.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "The AgNO₃ solution is standardized against…\nمحلول نترات الفضة بيتعاير ضد…",
   "o": [
    "0.01 N NaCl\nكلوريد صوديوم ٠.٠١ عياري",
    "0.01 N KCl\nكلوريد بوتاسيوم ٠.٠١ عياري",
    "0.5 M NaHCO₃\nبيكربونات ٠.٥ مولاري",
    "0.01 N EDTA\nإيديتا ٠.٠١ عياري"
   ],
   "a": 0,
   "e": "<b>10 mL of 0.01 N NaCl with 4 drops K₂CrO₄ is titrated with AgNO₃ to the end point, then the AgNO₃ normality is calculated.</b><br>١٠ مل NaCl ٠.٠١ عياري مع ٤ نقط كرومات بتتعاير بنترات الفضة لحد النهاية، وبعدها تتحسب عيارية نترات الفضة.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "To prepare 0.01 N AgNO₃, how much dried AgNO₃ is dissolved to 1 L?\nلتحضير نترات فضة ٠.٠١ عياري، قد إيه AgNO₃ مجفف بيتذوّب لـ١ لتر؟",
   "o": [
    "1.696 g\n١.٦٩٦ جم",
    "0.585 g\n٠.٥٨٥ جم",
    "0.3728 g\n٠.٣٧٢٨ جم",
    "42 g\n٤٢ جم"
   ],
   "a": 0,
   "e": "<b>1.696 g of dried AgNO₃ dissolved and brought to 1 L gives 0.01 N; 0.585 g of dried NaCl gives 0.01 N NaCl.</b><br>١.٦٩٦ جم AgNO₃ مجفف مكمّلة لـ١ لتر بتدّي ٠.٠١ عياري، و٠.٥٨٥ جم NaCl مجفف بتدّي ٠.٠١ عياري كلوريد صوديوم.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "In the calculation, what does B stand for?\nفي الحساب، B بتعبّر عن إيه؟",
   "o": [
    "The blank titration volume in mL\nحجم معايرة البلانك بالمل",
    "The normality of AgNO₃\nعيارية نترات الفضة",
    "The volume of extract titrated\nحجم المستخلص المعاير",
    "The mass of soil\nوزن التربة"
   ],
   "a": 0,
   "e": "<b>B is the blank titration volume in mL, subtracted from the sample titre V.</b><br>B هو حجم معايرة البلانك بالمل، وبيتطرح من معايرة العينة V.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 6,
   "q": "If V = 3.0 mL, B = 0.2 mL, N = 0.01 and V₁ = 10 mL, Cl (meq/L) equals…\nلو V = ٣.٠ مل وB = ٠.٢ مل والعيارية ٠.٠١ وV₁ = ١٠ مل، الكلوريد (مللي مكافئ/لتر) يساوي…",
   "o": [
    "2.8\n٢.٨",
    "3.0\n٣.٠",
    "0.28\n٠.٢٨",
    "28\n٢٨"
   ],
   "a": 0,
   "e": "<b>Cl = ((3.0 − 0.2) × 0.01 × 1000) ÷ 10 = 2.8 meq/L.</b><br>الكلوريد = ((٣.٠ − ٠.٢) × ٠.٠١ × ١٠٠٠) ÷ ١٠ = ٢.٨ مللي مكافئ/لتر.",
   "src": "ASS 418 — Practical 6: Chloride"
  },
  {
   "l": 7,
   "q": "Plant analysis is also called…\nتحليل النبات بيتسمى كمان…",
   "o": [
    "Leaf analysis\nتحليل الأوراق",
    "Soil extraction\nاستخلاص التربة",
    "Dry ashing\nالحرق الجاف",
    "Saturated paste\nالعجينة المشبعة"
   ],
   "a": 0,
   "e": "<b>Plant analysis is sometimes referred to as leaf analysis and normally means laboratory analysis of collected plant tissue.</b><br>تحليل النبات بيتسمى أحياناً تحليل الأوراق، ومعناه عادةً تحليل معملي لأنسجة نباتية مجمّعة.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "Which of these is one of the objectives of plant analysis?\nأنهي واحدة من أهداف تحليل النبات؟",
   "o": [
    "Verification of deficiency symptoms\nالتأكد من أعراض النقص",
    "Measuring soil EC\nقياس التوصيل الكهربي للتربة",
    "Determining soil texture\nتحديد قوام التربة",
    "Measuring soil pH only\nقياس pH التربة بس"
   ],
   "a": 0,
   "e": "<b>The objectives are: verification of deficiency symptoms, evaluation of the nutritional status of the soil/crop environment, and determination of nutrient needs.</b><br>الأهداف: التأكد من أعراض النقص، وتقييم الحالة الغذائية، وتحديد احتياج العناصر.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "The sequence of a plant analysis is…\nتسلسل تحليل النبات هو…",
   "o": [
    "Sampling, sample preparation, laboratory analysis, interpretation\nأخذ العينة، تحضير العينة، التحليل المعملي، التفسير",
    "Interpretation, sampling, analysis, preparation\nالتفسير، أخذ العينة، التحليل، التحضير",
    "Laboratory analysis, sampling, interpretation, preparation\nالتحليل، أخذ العينة، التفسير، التحضير",
    "Sampling, interpretation, preparation, analysis\nأخذ العينة، التفسير، التحضير، التحليل"
   ],
   "a": 0,
   "e": "<b>A plant analysis runs as: sampling, sample preparation, laboratory analysis and interpretation.</b><br>تحليل النبات بيمشي: أخذ العينة، تحضير العينة، التحليل المعملي، التفسير.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "Which variables affect the interpretation of a plant analysis result?\nأنهي متغيرات بتأثر على تفسير نتيجة تحليل النبات؟",
   "o": [
    "Plant species, age, plant part and time of sampling\nنوع النبات وعمره والجزء المأخوذ ووقت الأخذ",
    "Soil colour only\nلون التربة بس",
    "The laboratory number\nالرقم المعملي",
    "The type of filter paper\nنوع ورق الترشيح"
   ],
   "a": 0,
   "e": "<b>Plant species, age, plant part and time sampled are variables that affect interpretation, which is why careful sampling matters.</b><br>نوع النبات والعمر والجزء والوقت متغيرات بتأثر على التفسير، وعشان كده أخذ العينة بعناية مهم.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "Why are essential elements not equally distributed?\nليه العناصر الأساسية مش موزعة بالتساوي؟",
   "o": [
    "Because of movement of mobile elements, accumulation of non-mobile ones, and changes in dry matter\nبسبب انتقال العناصر المتحركة وتراكم غير المتحركة وتغيّر المادة الجافة",
    "Because the plant is always diseased\nلأن النبات دايماً مريض",
    "Because the soil is always sandy\nلأن التربة دايماً رملية",
    "Because the lab dries the sample\nلأن المعمل بيجفف العينة"
   ],
   "a": 0,
   "e": "<b>Distribution is not homogeneous: mobile elements move to new tissues, non-mobile elements accumulate, and dry matter content falls as tissues mature.</b><br>التوزيع مش متجانس: المتحرك بينتقل للأنسجة الجديدة، وغير المتحرك بيتراكم، والمادة الجافة بتقل مع النضج.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "Which plant should be avoided when sampling?\nأنهي نبات لازم نتجنبه وقت أخذ العينة؟",
   "o": [
    "A border row plant\nنبات في الصف الحدودي",
    "A healthy plant in the middle of the field\nنبات سليم في وسط الحقل",
    "A plant at the recommended growth stage\nنبات في مرحلة النمو المطلوبة",
    "A plant of the chosen part\nنبات من الجزء المختار"
   ],
   "a": 0,
   "e": "<b>Border row plants and shaded leaves within the canopy are among the plants to be avoided.</b><br>نباتات الصفوف الحدودية والأوراق المظللة داخل الظلة من النباتات اللي لازم نتجنبها.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "Leaves covered with dust or foliar spray materials are…\nالأوراق المغطاة بتراب أو مواد رش ورقية…",
   "o": [
    "Avoided unless the substances can be removed effectively\nبتتجنب إلا لو المواد دي اتشالت بكفاءة",
    "Always acceptable\nمقبولة دايماً",
    "Preferred for analysis\nمفضّلة للتحليل",
    "Used only for dry ashing\nبتُستخدم للحرق الجاف بس"
   ],
   "a": 0,
   "e": "<b>They are avoided unless these extraneous substances can be removed effectively.</b><br>بتتجنب إلا لو المواد الغريبة دي اتشالت بكفاءة.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "A proper plant tissue sample must be…\nعينة النسيج النباتي السليمة لازم تكون…",
   "o": [
    "Random and fully representative of the material\nعشوائية وممثلة للمادة تمثيل كامل",
    "Taken from one border plant\nمأخوذة من نبات حدودي واحد",
    "Taken only from dead tissue\nمأخوذة من أنسجة ميتة بس",
    "Collected without recording the stage\nمجمّعة من غير تسجيل المرحلة"
   ],
   "a": 0,
   "e": "<b>Sampling must be random and fully representative, and the analysed part must represent all the properties present in the sample.</b><br>أخذ العينة لازم يكون عشوائي وممثّل، والجزء اللي بيتحلل لازم يمثّل كل خصائص العينة.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "What are the components of proper plant tissue collection?\nإيه مكوّنات جمع عينة النبات السليمة؟",
   "o": [
    "Definite part, growth stage or time, number of parts per plant, number of plants\nجزء محدد، ومرحلة نمو أو وقت، وعدد الأجزاء لكل نبات، وعدد النباتات",
    "Only the plant species\nنوع النبات بس",
    "Only the laboratory number\nالرقم المعملي بس",
    "Only the soil type\nنوع التربة بس"
   ],
   "a": 0,
   "e": "<b>The four components are: a definite plant part at a specific location, the growth stage or time, the number of parts per plant, and the number of plants sampled.</b><br>المكوّنات الأربعة: جزء محدد من مكان محدد، ومرحلة النمو أو الوقت، وعدد الأجزاء لكل نبات، وعدد النباتات.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 7,
   "q": "A sequence of plant analyses during the season helps the grower to know…\nسلسلة تحليلات النبات خلال الموسم بتساعد المزارع يعرف…",
   "o": [
    "When supplemental fertilizer is needed\nإمتى محتاج سماد إضافي",
    "The soil texture class\nدرجة قوام التربة",
    "The exact chloride content of the soil\nمحتوى الكلوريد بالظبط",
    "The number of plants per hectare\nعدد النباتات في الهكتار"
   ],
   "a": 0,
   "e": "<b>Tracking nutrient status with a sequence of analyses lets growers determine when supplemental fertilizer treatments are needed.</b><br>متابعة الحالة الغذائية بسلسلة تحليلات بتخلي المزارع يحدد إمتى يحتاج جرعات سماد إضافية.",
   "src": "Practical Plant Nutrition 1 — Plant Analysis"
  },
  {
   "l": 8,
   "q": "Fresh plant tissue may be placed in plastic bags only if…\nالنسيج النباتي الطازج ممكن يتحط في أكياس بلاستيك بس لو…",
   "o": [
    "The temperature is kept below 40 °F (5 °C)\nالحرارة أقل من ٤٠ فهرنهايت (٥ °م)",
    "The sample is dry\nالعينة جافة",
    "The bag is sealed tight\nالكيس مقفول بإحكام",
    "The sample is frozen below 0 °F\nالعينة متجمدة تحت صفر فهرنهايت"
   ],
   "a": 0,
   "e": "<b>Fresh tissue should not be placed in plastic bags unless the temperature is kept below 40 °F (5 °C).</b><br>النسيج الطازج ما يتحطش في أكياس بلاستيك إلا لو الحرارة أقل من ٤٠ فهرنهايت (٥ °م).",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "Plant tissue should reach the laboratory within…\nالنسيج النباتي لازم يوصل المعمل في خلال…",
   "o": [
    "24 hours of collection\n٢٤ ساعة من الجمع",
    "One week\nأسبوع",
    "3 days\n٣ أيام",
    "12 hours of drying\n١٢ ساعة من التجفيف"
   ],
   "a": 0,
   "e": "<b>If at all possible, plant tissue should be delivered within 24 hours of collection.</b><br>لو ممكن، النسيج يوصل في خلال ٢٤ ساعة من جمعه.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "The most effective decontamination procedure is…\nأكفأ طريقة لإزالة التلوث هي…",
   "o": [
    "Quick washing for 20–30 seconds with gentle rubbing, then rinsing with flowing pure water\nغسل سريع ٢٠–٣٠ ثانية مع دعك رفيع، ثم شطف بماء نقي جاري",
    "Soaking overnight in detergent\nنقع ليلة كاملة في منظف",
    "Boiling in distilled water\nغلي في ماء مقطر",
    "Brushing with a hard brush\nفرك بفرشاة خشنة"
   ],
   "a": 0,
   "e": "<b>Wash quickly (20–30 seconds) while the tissue is fresh, rubbing gently with the fingers, then wash the detergent with flowing pure water.</b><br>غسل سريع ٢٠–٣٠ ثانية والنسيج طازج مع دعك بالأصابع، وبعدها شطف المنظف بماء نقي جاري.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "Elemental concentration is expressed on…\nالتركيز العنصري بيتحسب على…",
   "o": [
    "The dry weight of tissue\nالوزن الجاف للنسيج",
    "The fresh weight only\nالوزن الطازج بس",
    "The volume of the sample\nحجم العينة",
    "The number of leaves\nعدد الأوراق"
   ],
   "a": 0,
   "e": "<b>Concentration is based on dry weight, so any condition affecting dry weight affects the elemental composition.</b><br>التركيز على الوزن الجاف، فأي ظرف بيأثر على الوزن الجاف بيأثر على التركيب العنصري.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "Which water form is the majority and easiest to remove?\nأنهي صورة ماء هي الأكثر والأسهل إزالة؟",
   "o": [
    "Free water\nالماء الحر",
    "Hygroscopic water\nالماء الاسترطابي",
    "Chemically bound water\nالماء المرتبط كيميائياً",
    "Water of crystallization\nماء التبلور"
   ],
   "a": 0,
   "e": "<b>Free water represents the majority of the water in the tissues and is easy to remove.</b><br>الماء الحر بيمثّل معظم الماء في الأنسجة وسهل الإزالة.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "Hygroscopic water needs a temperature higher than…\nالماء الاسترطابي بيحتاج حرارة أعلى من…",
   "o": [
    "101–103 °C\n١٠١–١٠٣ °م",
    "60 °C\n٦٠ °م",
    "70 °C\n٧٠ °م",
    "150 °C\n١٥٠ °م"
   ],
   "a": 0,
   "e": "<b>Hygroscopic water is absorbed on cell wall components and needs more than 101–103 °C.</b><br>الماء الاسترطابي ممتز على مكونات الجدار الخلوي ويحتاج أعلى من ١٠١–١٠٣ °م.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "Primary moisture is obtained by drying at…\nالرطوبة الأولية بتتحصل عليها بالتجفيف على…",
   "o": [
    "70–80 °C under normal pressure\n٧٠–٨٠ °م تحت الضغط العادي",
    "105 °C under normal pressure\n١٠٥ °م تحت الضغط العادي",
    "550 °C in a muffle furnace\n٥٥٠ °م في فرن الحرق",
    "40 °C in a vacuum oven\n٤٠ °م في فرن تفريغ"
   ],
   "a": 0,
   "e": "<b>Primary moisture is drying at 70–80 °C at normal atmospheric pressure, which removes free water.</b><br>الرطوبة الأولية تجفيف على ٧٠–٨٠ °م تحت الضغط الجوي العادي، وبتشيل الماء الحر.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "Secondary moisture represents about…\nالرطوبة الثانوية بتمثّل حوالي…",
   "o": [
    "2–5%\n٢–٥٪",
    "50–90%\n٥٠–٩٠٪",
    "20–30%\n٢٠–٣٠٪",
    "7–15%\n٧–١٥٪"
   ],
   "a": 0,
   "e": "<b>Secondary moisture is obtained at 105 °C and represents 2–5%; the 7–15% figure belongs to seeds and hard parts in primary moisture.</b><br>الرطوبة الثانوية على ١٠٥ °م وتمثّل ٢–٥٪، أما ٧–١٥٪ فخاصة بالبذور والأجزاء الصلبة في الرطوبة الأولية.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "Total moisture % equals…\nالرطوبة الكلية ٪ تساوي…",
   "o": [
    "((fresh − dry at 105 °C) × 100) ÷ fresh\n((الطازج − الجاف على ١٠٥) × ١٠٠) ÷ الطازج",
    "((fresh − dry at 70 °C) × 100) ÷ fresh\n((الطازج − الجاف على ٧٠) × ١٠٠) ÷ الطازج",
    "(dry 70 − dry 105) ÷ fresh\n(جاف ٧٠ − جاف ١٠٥) ÷ الطازج",
    "fresh ÷ dry × 100\nالطازج ÷ الجاف × ١٠٠"
   ],
   "a": 0,
   "e": "<b>Total moisture is primary + secondary, which simplifies to ((fresh − dry at 105 °C) × 100) ÷ fresh.</b><br>الرطوبة الكلية = الأولية + الثانوية، وبتتساوي ((الطازج − الجاف على ١٠٥) × ١٠٠) ÷ الطازج.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "If fresh weight = 10 g, dry at 70 °C = 3 g and dry at 105 °C = 2.7 g, the primary moisture % is…\nلو الطازج ١٠ جم والجاف على ٧٠ = ٣ جم والجاف على ١٠٥ = ٢.٧ جم، الرطوبة الأولية ٪ تساوي…",
   "o": [
    "70%\n٧٠٪",
    "73%\n٧٣٪",
    "30%\n٣٠٪",
    "3%\n٣٪"
   ],
   "a": 0,
   "e": "<b>Primary moisture % = ((10 − 3) × 100) ÷ 10 = 70%.</b><br>الرطوبة الأولية ٪ = ((١٠ − ٣) × ١٠٠) ÷ ١٠ = ٧٠٪.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "A steel milling device adds … to the sample.\nجهاز الطحن الصلب بيضيف … للعينة.",
   "o": [
    "Iron (Fe)\nحديد",
    "Copper (Cu)\nنحاس",
    "Zinc (Zn)\nزنك",
    "Manganese (Mn)\nمنجنيز"
   ],
   "a": 0,
   "e": "<b>A steel mill adds Fe; brass fittings add Cu and Zn.</b><br>الطاحونة الصلب بتضيف حديد، والوصلات النحاس الأصفر بتضيف نحاس وزنك.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 8,
   "q": "After drying and milling, the organic matter is destroyed by…\nبعد التجفيف والطحن، المادة العضوية بتتكسر بـ…",
   "o": [
    "Wet acid oxidation or high temperature dry ashing\nالأكسدة الحمضية الرطبة أو الحرق الجاف على حرارة عالية",
    "Washing with detergent\nالغسل بالمنظف",
    "Air drying only\nالتجفيف في الهواء بس",
    "Sieving through Whatman paper\nالنخل بورق واتمان"
   ],
   "a": 0,
   "e": "<b>Organic matter must be destroyed by wet acid oxidation or dry ashing to bring the elements into a suitable form for analysis.</b><br>المادة العضوية لازم تتكسر بالأكسدة الحمضية الرطبة أو الحرق الجاف عشان العناصر تبقى في صورة مناسبة للتحليل.",
   "src": "Practical Plant Nutrition 2 — Sample Preparation"
  },
  {
   "l": 9,
   "q": "The muffle furnace in dry ashing maintains a temperature of…\nفرن الحرق في التجفيف الجاف بيحافظ على حرارة…",
   "o": [
    "500–600 °C\n٥٠٠–٦٠٠ °م",
    "70–80 °C\n٧٠–٨٠ °م",
    "100–105 °C\n١٠٠–١٠٥ °م",
    "1200–1300 °C\n١٢٠٠–١٣٠٠ °م"
   ],
   "a": 0,
   "e": "<b>Dry ashing uses a muffle furnace capable of maintaining 500–600 °C.</b><br>الحرق الجاف بيستخدم فرن حرق بيحافظ على ٥٠٠–٦٠٠ °م.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "In dry ashing, most minerals are converted to…\nفي الحرق الجاف، معظم المعادن بتتحول لـ…",
   "o": [
    "Oxides, sulfates, phosphates, chlorides or silicates\nأكاسيد أو كبريتات أو فوسفات أو كلوريدات أو سيليكات",
    "Free metals only\nمعادن حرة بس",
    "Organic complexes\nمركبات عضوية",
    "Carbonates only\nكربونات بس"
   ],
   "a": 0,
   "e": "<b>Most minerals become oxides, sulfates, phosphates, chlorides or silicates.</b><br>معظم المعادن بتبقى أكاسيد أو كبريتات أو فوسفات أو كلوريدات أو سيليكات.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "How is the ash content expressed?\nمحتوى الرماد بيتعبّر إزاي؟",
   "o": [
    "On a dry basis, from the weight before and after ashing\nعلى أساس جاف من الوزن قبل وبعد الحرق",
    "From the volume of the crucible\nمن حجم البوتقة",
    "From the furnace temperature only\nمن حرارة الفرن بس",
    "From the colour of the ash\nمن لون الرماد"
   ],
   "a": 0,
   "e": "<b>The sample is weighed before and after ashing, and the ash content is expressed on a dry basis.</b><br>العينة بتتوزن قبل وبعد الحرق، ومحتوى الرماد بيتعبّر على أساس جاف.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "Which crucible is the most widely used?\nأنهي بوتقة هي الأكثر استخداماً؟",
   "o": [
    "Porcelain\nالبورسلين",
    "Platinum\nالبلاتين",
    "Quartz\nالكوارتز",
    "Steel\nالصلب"
   ],
   "a": 0,
   "e": "<b>The most widely used crucibles are made from porcelain.</b><br>أكثر البواتق استخداماً هي البورسلين.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "One disadvantage of porcelain crucibles is…\nمن عيوب بواتق البورسلين…",
   "o": [
    "They crack with rapid temperature changes\nبتتشقق مع التغيّر السريع في الحرارة",
    "They cannot be cleaned\nمش بتتنضف",
    "They are not resistant to acids\nمش مقاومة للأحماض",
    "They melt at 100 °C\nبتسيح على ١٠٠ °م"
   ],
   "a": 0,
   "e": "<b>Porcelain crucibles are corroded by alkaline samples and prone to cracking with rapid temperature changes.</b><br>بواتق البورسلين بتتآكل بالعينات القلوية وبتتشقق مع التغيّر السريع في الحرارة.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "Which of these is a disadvantage of dry ashing?\nأنهي واحدة من عيوب الحرق الجاف؟",
   "o": [
    "Loss of volatile minerals such as Cu, Fe, Pb, Hg, Ni and Zn\nفقد معادن متطايرة زي النحاس والحديد والرصاص والزئبق والنيكل والزنك",
    "It needs no equipment\nمحتاجش أجهزة",
    "It is unsafe\nمش آمن",
    "It takes only one hour\nبياخد ساعة بس"
   ],
   "a": 0,
   "e": "<b>The disadvantages include the long time (12–24 h), the electrical cost, and the loss of volatile minerals at high temperature.</b><br>العيوب: وقت طويل (١٢–٢٤ ساعة)، وتكلفة كهرباء، وفقد المعادن المتطايرة على الحرارة العالية.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "How long is the sample ashed after reaching 550 °C?\nقد إيه بيتحرق بعد الوصول لـ٥٥٠ °م؟",
   "o": [
    "6 hours\n٦ ساعات",
    "30 minutes\n٣٠ دقيقة",
    "12–24 hours after reaching 550 °C\n١٢–٢٤ ساعة بعد ٥٥٠ °م",
    "Until the crucible cools\nلحد ما البوتقة تبرد"
   ],
   "a": 0,
   "e": "<b>Ashing continues for 6 hours after attaining 550 °C; the 12–24 h figure is the total procedure time.</b><br>الحرق بيكمل ٦ ساعات بعد الوصول لـ٥٥٠ °م، أما ١٢–٢٤ ساعة فهي زمن العملية ككل.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "After ashing, the ash is treated with…\nبعد الحرق، الرماد بيتعالج بـ…",
   "o": [
    "Five drops of DI water, then 10 mL of 0.36 N H₂SO₄\nخمس نقط ماء منزوع الأيونات ثم ١٠ مل حمض كبريتيك ٠.٣٦ عياري",
    "10 mL of 1 N ammonium acetate\n١٠ مل خلات أمونيوم ١ عياري",
    "4 drops of 5% K₂CrO₄\n٤ نقط كرومات ٥٪",
    "5 mL of ammonium molybdate\n٥ مل موليبدات أمونيوم"
   ],
   "a": 0,
   "e": "<b>The ash is wetted with five drops of DI water, then 10 mL of 0.36 N sulfuric acid is added.</b><br>الرماد بيتبلل بخمس نقط ماء منزوع الأيونات، وبعدها ١٠ مل حمض كبريتيك ٠.٣٦ عياري.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "The filtrate is collected in…\nالراشح بيتجمع في…",
   "o": [
    "A 50-mL volumetric flask\nدورق حجمي ٥٠ مل",
    "A 250-mL Erlenmeyer flask\nدورق إرلنماير ٢٥٠ مل",
    "A 1-L flask\nدورق ١ لتر",
    "A shaking bottle\nزجاجة رج"
   ],
   "a": 0,
   "e": "<b>It is filtered through Whatman No.1 into a 50-mL volumetric flask and brought to volume.</b><br>بيترشّح بورق واتمان رقم ١ في دورق حجمي ٥٠ مل ويكمّل الحجم.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "Why is dry ashing described as not labour intensive?\nليه الحرق الجاف بيتوصف بأنه مش محتاج مجهود بشري؟",
   "o": [
    "Because many samples can be analyzed simultaneously\nلأن عينات كتير بتتحلل في نفس الوقت",
    "Because it takes one hour\nلأنه بياخد ساعة",
    "Because it needs no weighing\nلأنه محتاجش وزن",
    "Because it uses no acid\nلأنه مش بيستخدم حمض"
   ],
   "a": 0,
   "e": "<b>Many samples can be analyzed simultaneously, which is one of its advantages.</b><br>عينات كتير بتتحلل في نفس الوقت، وده من مزاياه.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 9,
   "q": "1 g of dry ground material is used in the dry ashing procedure. What kind of crucible?\nبيتستخدم ١ جم مادة جافة مطحونة. في أي نوع بوتقة؟",
   "o": [
    "Porcelain\nبورسلين",
    "Platinum only\nبلاتين بس",
    "Glass beaker\nكأس زجاجي",
    "Steel crucible\nبوتقة صلب"
   ],
   "a": 0,
   "e": "<b>The procedure weighs 1 g of dry, ground plant material in a porcelain crucible.</b><br>الخطوات: ١ جم نبات جاف مطحون في بوتقة بورسلين.",
   "src": "Practical Plant Nutrition 3 — Dry Ashing"
  },
  {
   "l": 10,
   "q": "The purpose of wet ashing is to oxidize organic material…\nالغرض من الهضم الرطب أكسدة المادة العضوية…",
   "o": [
    "With strong oxidizing acids at a temperature lower than dry ashing\nبأحماض مؤكسدة قوية على حرارة أقل من الحرق الجاف",
    "With water at 100 °C\nبالماء على ١٠٠ °م",
    "By burning in a muffle furnace at 550 °C\nبالحرق في فرن على ٥٥٠ °م",
    "By drying at 70 °C\nبالتجفيف على ٧٠ °م"
   ],
   "a": 0,
   "e": "<b>Wet ashing oxidizes organic material using strong oxidizing acids at a temperature lower than that used in dry ashing.</b><br>الهضم الرطب بيأكسد المادة العضوية بأحماض مؤكسدة قوية على حرارة أقل من الحرق الجاف.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "Which acid mixture is listed for wet ashing?\nأنهي خلطة أحماض مذكورة للهضم الرطب؟",
   "o": [
    "H₂SO₄ + HClO₄\nكبريتيك + بيركلوريك",
    "NaOH + EDTA\nهيدروكسيد صوديوم + إيديتا",
    "NaHCO₃ + NaOH\nبيكربونات + هيدروكسيد صوديوم",
    "AgNO₃ + K₂CrO₄\nنترات فضة + كرومات"
   ],
   "a": 0,
   "e": "<b>The listed mixtures include H₂SO₄+HNO₃, H₂SO₄+HNO₃+HClO₄, H₂SO₄+HNO₃+H₂O₂, H₂SO₄+H₂O₂, H₂SO₄+HClO₄ and HClO₄+H₂O₂.</b><br>الخلطات المذكورة تشمل كبريتيك+نيتريك، وكبريتيك+نيتريك+بيركلوريك، وكبريتيك+نيتريك+ماء أكسجين، وكبريتيك+ماء أكسجين، وكبريتيك+بيركلوريك، وبيركلوريك+ماء أكسجين.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "Why is nitric acid a disadvantage in wet ashing?\nليه حمض النيتريك عيب في الهضم الرطب؟",
   "o": [
    "It is not suitable for the determination of nitrogen\nلأنه مش مناسب لتقدير النيتروجين",
    "It boils at 100 °C\nلأنه بيغلي على ١٠٠ °م",
    "It cannot oxidize anything\nلأنه مايأكسدش حاجة",
    "It destroys the glass pots\nلأنه بيكسر أواني الزجاج"
   ],
   "a": 0,
   "e": "<b>The presence of HNO₃ is not suitable for the determination of nitrogen.</b><br>وجود حمض النيتريك مش مناسب لتقدير النيتروجين.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "Which two adsorption problems are listed for wet ashing?\nأنهي مشكلتي امتزاز مذكورتين للهضم الرطب؟",
   "o": [
    "On the glass pots and on the surface of silica in the sample\nعلى أواني الزجاج وعلى سطح السيليكا في العينة",
    "On the filter paper and on the funnel\nعلى ورق الترشيح وعلى القمع",
    "On the balance pan and on the crucible\nعلى كفة الميزان وعلى البوتقة",
    "On the hot plate and on the mask\nعلى السخّان وعلى الماسك"
   ],
   "a": 0,
   "e": "<b>The disadvantages are adsorption of some elements on the glass pots and on the surface of silica in the sample.</b><br>العيوب هي امتزاز بعض العناصر على أواني الزجاج وعلى سطح السيليكا في العينة.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "HClO₄ boils at…\nالبيركلوريك بيغلي على…",
   "o": [
    "203 °C\n٢٠٣ °م",
    "338 °C\n٣٣٨ °م",
    "100 °C\n١٠٠ °م",
    "550 °C\n٥٥٠ °م"
   ],
   "a": 0,
   "e": "<b>HClO₄ boils at 203 °C and H₂SO₄ at 338 °C.</b><br>البيركلوريك بيغلي على ٢٠٣ °م والكبريتيك على ٣٣٨ °م.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "What safety measures are required with H₂SO₄ + HClO₄?\nإيه إجراءات السلامة المطلوبة مع الكبريتيك والبيركلوريك؟",
   "o": [
    "Glasses or a mask, and fan ventilation for half an hour after digestion\nنظارة أو ماسك، وتشغيل الشفاط نصف ساعة بعد الهضم",
    "No precautions are needed\nمفيش احتياطات",
    "Only gloves\nقفازات بس",
    "Working in a closed room without ventilation\nالشغل في غرفة مقفولة بدون تهوية"
   ],
   "a": 0,
   "e": "<b>You must wear glasses or a mask against the fumes and run fan ventilation, operating it for half an hour after digestion.</b><br>لازم نظارة أو ماسك ضد الأبخرة وتشغيل الشفاط، ويشتغل نصف ساعة بعد الهضم.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "Compared with dry ashing, wet digestion is generally…\nمقارنة بالحرق الجاف، الهضم الرطب عموماً…",
   "o": [
    "Faster but needs large amounts of reagents\nأسرع لكنه محتاج كميات كبيرة من المحاليل",
    "Slower and needs no reagents\nأبطأ ومش محتاج محاليل",
    "At a higher temperature\nعلى حرارة أعلى",
    "Free of any losses\nمن غير أي فقد"
   ],
   "a": 0,
   "e": "<b>Wet digestion methods were generally faster but required large amounts of reagents; dry ashing uses the higher temperature.</b><br>الهضم الرطب أسرع عموماً لكنه بيحتاج محاليل كتير، والحرق الجاف بيستخدم حرارة أعلى.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "In the H₂SO₄ + HClO₄ method, the sample with sulfuric acid is left…\nفي طريقة الكبريتيك والبيركلوريك، العينة مع الكبريتيك بتتساب…",
   "o": [
    "Throughout the night\nطول الليل",
    "For 15 minutes\n١٥ دقيقة",
    "For 6 hours in a muffle furnace\n٦ ساعات في فرن الحرق",
    "For 24 hours in a fridge\n٢٤ ساعة في الثلاجة"
   ],
   "a": 0,
   "e": "<b>Sulfuric acid is added according to the sample weight and kept throughout the night, then heated on a hot plate until the colour turns brown.</b><br>الكبريتيك بيتضاف حسب وزن العينة وتتساب طول الليل، وبعدها تتسخّن على سخّان لحد ما اللون يبقى بني.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "After adding 5 mL of H₂SO₄ + HClO₄ (1:1), the colour changes in the order…\nبعد إضافة ٥ مل كبريتيك + بيركلوريك (١:١)، اللون بيتغير بالترتيب…",
   "o": [
    "Red, then orange, then yellow, then white crystals\nأحمر ثم برتقالي ثم أصفر ثم بلورات بيضاء",
    "Blue, then green, then red\nأزرق ثم أخضر ثم أحمر",
    "White, then brown, then black\nأبيض ثم بني ثم أسود",
    "Yellow, then purple, then blue\nأصفر ثم بنفسجي ثم أزرق"
   ],
   "a": 0,
   "e": "<b>Heating converts the colour to red, then orange, then yellow, and then white crystals.</b><br>التسخين بيحوّل اللون لأحمر ثم برتقالي ثم أصفر ثم بلورات بيضاء.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "Which statement is correct about temperature?\nأنهي عبارة صحيحة عن الحرارة؟",
   "o": [
    "Dry ashing temperature is higher than wet ashing temperature\nحرارة الحرق الجاف أعلى من حرارة الهضم الرطب",
    "Wet ashing temperature is higher\nحرارة الهضم الرطب أعلى",
    "They are equal\nالاتنين متساويين",
    "Neither uses heat\nمفيش تسخين في الاتنين"
   ],
   "a": 0,
   "e": "<b>The temperature used in dry ashing is higher than the temperature used in wet ashing.</b><br>الحرارة في الحرق الجاف أعلى من الحرارة في الهضم الرطب.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 10,
   "q": "Which acid mixture ratio is used in the H₂SO₄ + HClO₄ method?\nأنهي نسبة خلط بتُستخدم في طريقة الكبريتيك والبيركلوريك؟",
   "o": [
    "1:1\n١:١",
    "1:2\n١:٢",
    "1:10\n١:١٠",
    "2:5\n٢:٥"
   ],
   "a": 0,
   "e": "<b>5 mL of the (H₂SO₄ + HClO₄) mixture is added in a 1:1 ratio.</b><br>بيتضاف ٥ مل من خليط كبريتيك + بيركلوريك بنسبة ١:١.",
   "src": "Practical Plant Nutrition 4 — Wet Ashing"
  },
  {
   "l": 11,
   "q": "Nitrogen in plant analysis is determined by…\nالنيتروجين في تحليل النبات بيتحدد بـ…",
   "o": [
    "Kjeldahl\nكجدال",
    "Colorimetry\nالقياس اللوني",
    "Flame emission\nالانبعاث اللهبي",
    "Atomic absorption\nالامتصاص الذري"
   ],
   "a": 0,
   "e": "<b>Kjeldahl is the method listed for nitrogen.</b><br>كجدال هي الطريقة المذكورة للنيتروجين.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "Boron, phosphorus and molybdenum are determined by…\nالبورون والفسفور والموليبدينوم بيتحددوا بـ…",
   "o": [
    "Colorimetry\nالقياس اللوني",
    "Kjeldahl\nكجدال",
    "Flame atomic absorption\nالامتصاص الذري اللهبي",
    "Titration with EDTA\nالمعايرة بالإيديتا"
   ],
   "a": 0,
   "e": "<b>Colorimetry is used for B, P and Mo.</b><br>القياس اللوني بيُستخدم للبورون والفسفور والموليبدينوم.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "Potassium and sodium are determined by…\nالبوتاسيوم والصوديوم بيتحددوا بـ…",
   "o": [
    "Flame emission spectrophotometry\nالانبعاث اللهبي الطيفي",
    "Kjeldahl\nكجدال",
    "Colorimetry\nالقياس اللوني",
    "Dry ashing\nالحرق الجاف"
   ],
   "a": 0,
   "e": "<b>Flame emission spectrophotometry is used for K and Na.</b><br>الانبعاث اللهبي الطيفي بيُستخدم للبوتاسيوم والصوديوم.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "Which elements are determined by flame atomic absorption?\nأنهي عناصر بتتحدد بالامتصاص الذري اللهبي؟",
   "o": [
    "Ca, Cu, Fe, Mg, Mn and Zn\nالكالسيوم والنحاس والحديد والماغنسيوم والمنجنيز والزنك",
    "N and P only\nالنيتروجين والفسفور بس",
    "K and Na only\nالبوتاسيوم والصوديوم بس",
    "B and Mo only\nالبورون والموليبدينوم بس"
   ],
   "a": 0,
   "e": "<b>Flame atomic absorption spectrometry is used for Ca, Cu, Fe, Mg, Mn and Zn.</b><br>الامتصاص الذري اللهبي بيُستخدم للكالسيوم والنحاس والحديد والماغنسيوم والمنجنيز والزنك.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "A critical value is…\nالقيمة الحرجة هي…",
   "o": [
    "The concentration below which deficiency occurs\nالتركيز اللي تحتيه بيحصل النقص",
    "The maximum concentration before toxicity\nأعلى تركيز قبل السمية",
    "The concentration at maximum yield\nالتركيز عند أعلى محصول",
    "The average of all samples\nمتوسط كل العينات"
   ],
   "a": 0,
   "e": "<b>A critical value is the concentration below which deficiency occurs.</b><br>القيمة الحرجة هي التركيز اللي تحتيه بيحصل النقص.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "The transition zone corresponds to a yield reduction of…\nالمنطقة الانتقالية بتمثّل نقص في المحصول مقداره…",
   "o": [
    "0 to 10%\n٠ لـ١٠٪",
    "10 to 20%\n١٠ لـ٢٠٪",
    "50%\n٥٠٪",
    "More than 30%\nأكتر من ٣٠٪"
   ],
   "a": 0,
   "e": "<b>The transition zone is a range where a 0 to 10% reduction in yield occurs, and the 10% point is the critical value.</b><br>المنطقة الانتقالية مدى بيحصل فيه نقص محصول من ٠ لـ١٠٪، ونقطة ١٠٪ هي القيمة الحرجة.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "Another name for the range between deficiency and sufficiency is…\nاسم تاني للمدى بين النقص والكفاية هو…",
   "o": [
    "Critical nutrient range\nالنطاق الغذائي الحرج",
    "Hidden hunger\nالجوع الخفي",
    "Toxicity level\nمستوى السمية",
    "Sufficiency point\nنقطة الكفاية"
   ],
   "a": 0,
   "e": "<b>Some authorities call it the twin transition zone, and others the critical nutrient range.</b><br>بعض المراجع بتسميه المنطقة الانتقالية المزدوجة، وآخرون النطاق الغذائي الحرج.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "When a nutrient insufficiency occurs, visual symptoms…\nلما يحصل نقص في عنصر، الأعراض المرئية…",
   "o": [
    "May or may not appear, but normal development is slowed\nممكن تظهر أو لأ، لكن النمو الطبيعي بيبطأ",
    "Always appear immediately\nبتظهر دايماً على طول",
    "Never appear\nما بتظهرش أبداً",
    "Only appear after harvest\nبتظهر بعد الحصاد بس"
   ],
   "a": 0,
   "e": "<b>Visual symptoms may or may not appear, although normal plant development will be slowed.</b><br>الأعراض المرئية ممكن تظهر أو لأ، لكن النمو الطبيعي بيبطأ.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "Chlorosis is caused by…\nالاصفرار سببه…",
   "o": [
    "Loss or lack of chlorophyll production\nفقد أو نقص إنتاج الكلوروفيل",
    "Accumulation of anthocyanin\nتراكم الأنثوسيانين",
    "Death of leaf margins\nموت حواف الورقة",
    "Excess nitrogen only\nزيادة النيتروجين بس"
   ],
   "a": 0,
   "e": "<b>Chlorosis is due to the loss or lack of chlorophyll production.</b><br>الاصفرار سببه فقد أو نقص إنتاج الكلوروفيل.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "Reddish purpling of leaves is due to…\nالتلون الأرجواني المحمر للأوراق سببه…",
   "o": [
    "Accumulation of anthocyanin, more intense on the underside of older leaves\nتراكم الأنثوسيانين، وأشده على السطح السفلي للأوراق القديمة",
    "Loss of chlorophyll\nفقد الكلوروفيل",
    "Death of the whole leaf\nموت الورقة كلها",
    "Rosetting of the leaves\nتورد الأوراق"
   ],
   "a": 0,
   "e": "<b>Reddish purpling is due to anthocyanin accumulation, frequently more intense on the underside of older leaves.</b><br>التلون الأرجواني سببه تراكم الأنثوسيانين، وغالباً أشد على السطح السفلي للأوراق القديمة.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 11,
   "q": "Necrosis usually occurs on…\nالموت الموضعي بيحصل عادةً في…",
   "o": [
    "The older leaves\nالأوراق القديمة",
    "The youngest leaves only\nالأوراق الأحدث بس",
    "The roots only\nالجذور بس",
    "The stem only\nالساق بس"
   ],
   "a": 0,
   "e": "<b>Necrosis is the death of a portion of the leaf or the whole leaf, usually occurring on the older leaves.</b><br>الموت الموضعي هو موت جزء من الورقة أو الورقة كلها، وبيحصل عادةً في الأوراق القديمة.",
   "src": "Practical Plant Nutrition 5 — Laboratory Analysis & Critical Values"
  },
  {
   "l": 12,
   "q": "At very low nutrient concentration, the plant…\nعند تركيز منخفض جداً للعنصر، النبات…",
   "o": [
    "Grows weakly and shows deficiency symptoms\nبينمو بضعف وبيظهر أعراض نقص",
    "Grows at maximum rate\nبينمو بأقصى معدل",
    "Shows toxicity\nبيظهر سمية",
    "Shows no change at all\nمفيش أي تغيير"
   ],
   "a": 0,
   "e": "<b>If the concentration is very low, growth is weak and the plant shows deficiency symptoms.</b><br>لو التركيز منخفض جداً، النمو ضعيف والنبات بيظهر أعراض نقص.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "Hidden hunger means…\nالجوع الخفي معناه…",
   "o": [
    "No symptoms appear, but the element is not sufficient for maximum yield\nمفيش أعراض، لكن العنصر مش كفاية لأعلى محصول",
    "Symptoms appear clearly\nالأعراض بتظهر بوضوح",
    "The plant is dead\nالنبات ميت",
    "The element is toxic\nالعنصر سام"
   ],
   "a": 0,
   "e": "<b>In hidden hunger the symptoms do not appear, but the element is not sufficient to give maximum yield.</b><br>في الجوع الخفي الأعراض ما بتظهرش، لكن العنصر مش كفاية لأعلى محصول.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "At the critical concentration…\nعند التركيز الحرج…",
   "o": [
    "Increasing the concentration no longer increases growth\nزيادة التركيز ما بتزيدش النمو",
    "Growth starts to fall sharply\nالنمو يبدأ يقل بشدة",
    "Deficiency symptoms appear\nأعراض النقص تظهر",
    "Yield becomes zero\nالمحصول يبقى صفر"
   ],
   "a": 0,
   "e": "<b>The critical concentration is the limit where, if the concentration increases, growth does not increase and stays constant.</b><br>التركيز الحرج هو الحد اللي بعده زيادة التركيز ما بتزيدش النمو ويفضل ثابت.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "A very large element concentration leads to…\nالتركيز الكبير جداً للعنصر بيوصل لـ…",
   "o": [
    "Toxicity and decreased yield\nالسمية ونقص المحصول",
    "Maximum yield\nأعلى محصول",
    "Hidden hunger\nالجوع الخفي",
    "Higher dry matter only\nمادة جافة أعلى بس"
   ],
   "a": 0,
   "e": "<b>A very large concentration leads to toxicity of the plant and thus decreased yield.</b><br>التركيز الكبير جداً بيوصل لسمية النبات وبالتالي نقص المحصول.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "In the low level, the plant…\nفي المستوى المنخفض، النبات…",
   "o": [
    "Looks normal but responds to fertilization with that element\nشكله طبيعي لكنه بيستجيب للتسميد بالعنصر",
    "Shows clear deficiency symptoms\nبيظهر أعراض نقص واضحة",
    "Shows toxicity\nبيظهر سمية",
    "Cannot be fertilized\nما ينفعش يتسمد"
   ],
   "a": 0,
   "e": "<b>At the low level the plant appearance is normal, but it will respond to this element by fertilization.</b><br>في المستوى المنخفض شكل النبات طبيعي، لكنه بيستجيب للعنصر بالتسميد.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "In the sufficiency level…\nفي مستوى الكفاية…",
   "o": [
    "The concentration is sufficient to give the maximum yield\nالتركيز كافي لتحقيق أعلى محصول",
    "The concentration is higher than normal\nالتركيز أعلى من الطبيعي",
    "Growth is abnormal\nالنمو غير طبيعي",
    "Symptoms of shortage appear\nأعراض النقص تظهر"
   ],
   "a": 0,
   "e": "<b>At sufficiency the appearance is normal and the concentration is sufficient for maximum yield.</b><br>في الكفاية الشكل طبيعي والتركيز كافي لأعلى محصول.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "In the high level…\nفي المستوى المرتفع…",
   "o": [
    "The concentration is higher than normal with the expectation of maximum yield\nالتركيز أعلى من الطبيعي مع توقع أعلى محصول",
    "Growth is abnormal and yield falls\nالنمو غير طبيعي والمحصول يقل",
    "Clear deficiency symptoms appear\nأعراض نقص واضحة تظهر",
    "The plant responds to fertilization\nالنبات يستجيب للتسميد"
   ],
   "a": 0,
   "e": "<b>At the high level the appearance is normal and maximum yield is expected, but the concentration inside the plant is higher than normal.</b><br>في المرتفع الشكل طبيعي وأعلى محصول متوقع، لكن التركيز داخل النبات أعلى من الطبيعي.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "In the excessive level…\nفي المستوى الزائد…",
   "o": [
    "Growth is not normal and yield is reduced\nالنمو غير طبيعي والمحصول أقل",
    "Growth is at maximum\nالنمو في أقصاه",
    "The plant looks normal\nالنبات شكله طبيعي",
    "The concentration is below normal\nالتركيز أقل من الطبيعي"
   ],
   "a": 0,
   "e": "<b>At the excessive level plant growth is not normal, with disturbances in nutrition and reduced yield.</b><br>في المستوى الزائد النمو غير طبيعي، مع اضطراب في التغذية ونقص المحصول.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "Which order of levels is correct?\nأنهي ترتيب صحيح للمستويات؟",
   "o": [
    "Deficiency, low, sufficiency, high, excessive\nنقص، منخفض، كفاية، مرتفع، زائد",
    "Low, deficiency, high, sufficiency, excessive\nمنخفض، نقص، مرتفع، كفاية، زائد",
    "Deficiency, high, low, excessive, sufficiency\nنقص، مرتفع، منخفض، زائد، كفاية",
    "Sufficiency, deficiency, low, excessive, high\nكفاية، نقص، منخفض، زائد، مرتفع"
   ],
   "a": 0,
   "e": "<b>The levels run: deficiency, low, sufficiency, high, excessive.</b><br>المستويات بالترتيب: نقص، منخفض، كفاية، مرتفع، زائد.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  },
  {
   "l": 12,
   "q": "What happens to growth after the critical concentration?\nبيحصل إيه للنمو بعد التركيز الحرج؟",
   "o": [
    "It stays constant, then falls if toxicity occurs\nبيفضل ثابت، وبعدها يقل لو حصلت سمية",
    "It keeps rising steadily\nبيفضل يزيد بانتظام",
    "It drops immediately to zero\nبيقل فوراً للصفر",
    "It doubles\nبيتضاعف"
   ],
   "a": 0,
   "e": "<b>At the critical concentration growth stays constant, and a very large concentration leads to toxicity and decreased yield.</b><br>عند التركيز الحرج النمو يفضل ثابت، والتركيز الكبير جداً بيوصل لسمية ونقص محصول.",
   "src": "Practical Plant Nutrition 6 — Interpretation of Results"
  }
 ],
 "pastExams": [],
 "practical": {
  "experiments": [],
  "equipment": []
 },
 "oral": {
  "lectures": {
   "qa": [],
   "tf": []
  },
  "sections": []
 },
 "bank": [],
 "golden": [],
 "tf": [
  "✓ صح",
  "✗ غلط"
 ],
 "keepOrder": true
};

  window.SW.registerCourse(COURSE);
})();
