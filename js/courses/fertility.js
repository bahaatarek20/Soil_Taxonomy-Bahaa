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
   "state": "soon"
  }
 ],
 "bedrock": {
  "todo": "ابدأ بس١ (أخذ عينات التربة)، وبعدها س٢ الاستخلاص و pH و EC، وبعدها الفسفور.",
  "done": "قفّلت سكاشن التربة الستة."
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
    }
   ]
  }
 ],
 "plan": [
  {
   "id": "s1",
   "hz": "س١",
   "title": "أخذ عينات التربة — Soil Sampling",
   "desc": "أهداف أخذ العينة، الخمس خطوات، الطرق الثلاث، أنواع العينات، الأدوات، والتعامل مع العينة في المعمل.",
   "go": "summary/s1"
  },
  {
   "id": "s2",
   "hz": "س٢",
   "title": "استخلاص التربة و pH و EC — Soil Extractions",
   "desc": "جاهزية العناصر، العجينة المشبعة، نسب الاستخلاص وخطوات ١:٢.٥، pH التربة، والملوحة والتوصيل الكهربي.",
   "go": "summary/s2"
  }
 ],
 "lectures": [
  {
   "id": "s1",
   "title": "س١: أخذ عينات التربة",
   "topic": "أخذ عينات التربة — Soil Sampling",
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
   "topic": "استخلاص التربة و pH و EC — Soil Extractions, pH & EC",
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
