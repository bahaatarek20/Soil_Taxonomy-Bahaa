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
 "defaultLecture": "f1",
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
  "todo": "ابدأ بس١ (أخذ عينات التربة)، وبعدها س٢ الاستخلاص و pH و EC.",
  "done": "قفّلت سكاشن التربة الستة."
 },
 "capsuleNote": "خصوبة ASS 418: امتحان الأربع ١٦ ديسمبر ١:٤٥ ظهراً (نظري + عملي). س١ نازل، والباقي بينزل ورا بعضه.",
 "cardFilters": [
  {
   "id": "1",
   "label": "🧪 س١: أخذ عينات التربة"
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
     "id": "f1",
     "label": "س١",
     "filter": (q) => q.l === 1
    }
   ]
  }
 ],
 "plan": [
  {
   "id": "f1",
   "hz": "س١",
   "title": "أخذ عينات التربة — Soil Sampling",
   "desc": "أهداف أخذ العينة، الخمس خطوات، الطرق الثلاث (منتظمة وعشوائية ومتعرجة)، أنواع العينات، الأدوات، والتعامل مع العينة في المعمل.",
   "go": "summary/f1"
  }
 ],
 "lectures": [
  {
   "id": "f1",
   "title": "س١: أخذ عينات التربة — Soil Sampling",
   "topic": "أخذ عينات التربة",
   "badge": "Practical 1",
   "badgeType": "read",
   "quizLabel": "س١",
   "note": "كل جملة إنجليزي وتحتها العربي: أهداف أخذ العينة، خطوات الجمع الخمس، الطرق الثلاث، أنواع العينات والأدوات، والتعامل مع العينة في المعمل.",
   "sections": [
    {
     "title": "🎯 ليه بناخد عينة تربة؟",
     "html": "<p class=\"sec-en\">Why take a soil sample?</p><div class=\"def\"><div class=\"bi-en\">Collecting soil samples is important when you want to specifically identify the characteristics of your soil.</div><div class=\"bi-ar\">أخذ عينة التربة مهم لما تكون عايز تحدد خصائص أرضك بالتحديد.</div></div><div class=\"def\"><div class=\"bi-en\">Soil sampling improves nutrient use efficiency and protects the environment.</div><div class=\"bi-ar\">أخذ العينة بيحسّن كفاءة استخدام العناصر الغذائية وبيحمي البيئة.</div></div><div class=\"def\"><div class=\"bi-en\">An accurate evaluation will result in more efficient fertilizer use, which can:</div><div class=\"bi-ar\">التقييم الدقيق بيوصل لاستخدام أكفأ للأسمدة، وده بيؤدي إلى:</div></div><div class=\"def\"><div class=\"bi-en\"><b>1.</b> Increase yields.</div><div class=\"bi-ar\"><b>١)</b> زيادة المحصول.</div></div><div class=\"def\"><div class=\"bi-en\"><b>2.</b> Reduce costs.</div><div class=\"bi-ar\"><b>٢)</b> تقليل التكاليف.</div></div><div class=\"def\"><div class=\"bi-en\"><b>3.</b> Potentially reduce environmental pollution.</div><div class=\"bi-ar\"><b>٣)</b> تقليل تلوث البيئة بشكل محتمل.</div></div><p class=\"src-line\">المصدر: ASS 418 — Practical 1: Soil Sampling (ص ٢ و٣).</p>"
    },
    {
     "title": "🔄 دورة أخذ العينة وخطواتها",
     "html": "<p class=\"sec-en\">The sampling cycle and its steps</p><div class=\"def\"><div class=\"bi-en\">Soil sampling is a cycle of four linked parts: collection, preparation, methods and tools.</div><div class=\"bi-ar\">أخذ عينة التربة دورة من أربع أجزاء مترابطة: الجمع (Collection)، والتحضير (Preparation)، والطرق (Methods)، والأدوات (Tools).</div></div><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Step / الخطوة</th><th>What it means / معناها</th></tr></thead><tbody><tr><td>1. Area<br>المساحة</td><td><div class=\"bi-en\">The area the sample will represent.</div><div class=\"bi-ar\">المساحة اللي العينة هتمثّلها.</div></td></tr><tr><td>2. Timing<br>التوقيت</td><td><div class=\"bi-en\">Leave at least 3 months between the last application of fertilizer and taking a sample.</div><div class=\"bi-ar\">سيب ٣ شهور على الأقل بين آخر إضافة سماد وأخذ العينة.</div></td></tr><tr><td>3. Equipment<br>الأدوات</td><td><div class=\"bi-en\">Use the right equipment to collect and record the samples.</div><div class=\"bi-ar\">استخدم الأدوات الصح لجمع العينات وتسجيلها.</div></td></tr><tr><td>4. Pattern<br>النمط</td><td><div class=\"bi-en\">The pattern of sampling points across the field.</div><div class=\"bi-ar\">نمط توزيع نقاط أخذ العينة في الحقل.</div></td></tr><tr><td>5. Depth<br>العمق</td><td><div class=\"bi-en\">The depth from which the sample is taken.</div><div class=\"bi-ar\">العمق اللي بتاخد منه العينة.</div></td></tr></tbody></table></div><p class=\"src-line\">المصدر: ASS 418 — Practical 1 (ص ٤ و٦).</p>"
    },
    {
     "title": "📐 طرق أخذ العينات",
     "html": "<p class=\"sec-en\">Methods of soil sampling</p><div class=\"def\"><div class=\"bi-en\">There are three common sampling methods: systematic, random and zigzag.</div><div class=\"bi-ar\">في ثلاث طرق شائعة لأخذ العينات: المنتظمة (Systematic)، والعشوائية (Random)، والمتعرجة (Zigzag).</div></div><div class=\"def\"><div class=\"bi-en\"><b>Systematic method:</b> the samples are taken on a regular grid, so every cell of the field gets one point at equal spacing.</div><div class=\"bi-ar\"><b>الطريقة المنتظمة:</b> بتقسم الحقل شبكة منتظمة، وكل خلية بتاخد نقطة واحدة على مسافات متساوية (زي ما في رسمة المحاضرة).</div></div><div class=\"def\"><div class=\"bi-en\"><b>Random method:</b> the points are scattered without a fixed pattern. This method is considered the ideal method of field sampling.</div><div class=\"bi-ar\"><b>الطريقة العشوائية:</b> النقاط بتتوزع من غير نمط ثابت، والطريقة دي بتُعتبر الطريقة المثلى لأخذ العينات من الحقل.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Zigzag method:</b> the sampler walks the field in a zigzag line and takes the points along it.</div><div class=\"bi-ar\"><b>الطريقة المتعرجة:</b> بتلف الحقل في خط متعرج (زيج زاج) وبتاخد النقاط على طول الخط.</div></div><p class=\"src-line\">المصدر: ASS 418 — Practical 1 (ص ٧–١٠).</p>"
    },
    {
     "title": "🧪 أنواع العينات وأدواتها",
     "html": "<p class=\"sec-en\">Sample types and sampling tools</p><div class=\"tbl-scroll\"><table class=\"tbl\"><thead><tr><th>Type / النوع</th><th>Meaning / المعنى</th></tr></thead><tbody><tr><td>Single sample<br>عينة مفردة</td><td><div class=\"bi-en\">A sample taken from one point.</div><div class=\"bi-ar\">عينة بتتاخد من نقطة واحدة.</div></td></tr><tr><td>Composite sample<br>عينة مركّبة</td><td><div class=\"bi-en\">Several single samples from the same area mixed together to represent it.</div><div class=\"bi-ar\">عدة عينات مفردة من نفس المساحة بتتخلط مع بعض عشان تمثّل المساحة كلها.</div></td></tr></tbody></table></div><div class=\"def\"><div class=\"bi-en\">The soil profile is divided into horizons A, B and C, and the depth of sampling follows the horizon you are studying.</div><div class=\"bi-ar\">قطاع التربة بيتقسم لآفاق A و B و C، وعمق أخذ العينة بيتبع الأفق اللي بتدرسه.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Sampling tools:</b> soil probe, auger, and spade (a soil slice 1/2 inch thick).</div><div class=\"bi-ar\"><b>أدوات أخذ العينة:</b> سوندا التربة (Soil probe)، والمثقاب (Auger)، والجاروف (Spade) اللي بياخد شريحة تربة سمكها نصف بوصة.</div></div><div class=\"def\"><div class=\"bi-en\"><b>Soil samples for micronutrient analysis</b> should be taken using a stainless steel auger, or at least a non-galvanized auger, because the galvanized coating is zinc oxide.</div><div class=\"bi-ar\"><b>عينات التربة لتحليل العناصر الصغرى</b> لازم تتاخد بمثقاب من الصلب الذي لا يصدأ (Stainless steel)، أو على الأقل مثقاب غير مجلفن، لأن الطبقة المجلفنة عبارة عن أكسيد الزنك وده بيلوّث العينة بالزنك.</div></div><p class=\"src-line\">المصدر: ASS 418 — Practical 1 (ص ١١–١٣).</p>"
    },
    {
     "title": "🔬 التعامل مع العينة في المعمل",
     "html": "<p class=\"sec-en\">Handling soil samples in the laboratory</p><div class=\"def\"><div class=\"bi-en\">As soon as the samples are received at the soil preparation facility, they should be checked against the accompanying information list: sample number, depth and date of sampling, written on the bag from outside and on a sample card placed inside the bag.</div><div class=\"bi-ar\">أول ما العينات توصل لوحدة تحضير التربة، بتتراجع مع قائمة المعلومات المرافقة: رقم العينة والعمق وتاريخ أخذ العينة، ومكتوبين على الكيس من بره وعلى كارت عينة جوه الكيس.</div></div><div class=\"def\"><div class=\"bi-en\">Information about the samples should be entered in a register, and each sample is given a laboratory number.</div><div class=\"bi-ar\">معلومات العينات بتتسجل في سجل، وكل عينة بتاخد رقم معملي.</div></div><div class=\"def\"><div class=\"bi-en\">The fresh soil sample should be analyzed directly after sampling to determine nitrate, nitrite and ammonium.</div><div class=\"bi-ar\">العينة الطازجة لازم تتحلل على طول بعد أخذها عشان يتحدد النترات (Nitrate) والنيتريت (Nitrite) والأمونيوم (Ammonium).</div></div><div class=\"def\"><div class=\"bi-en\">These samples should not be dried, and the results are expressed on an oven-dry basis by separately estimating the moisture content of the samples.</div><div class=\"bi-ar\">العينات دي ما تتجففش، والنتايج بتتُعبّر على أساس الوزن الجاف بالفرن (Oven-dry basis) عن طريق تقدير نسبة الرطوبة في العينة كل واحدة لوحدها.</div></div><div class=\"def\"><div class=\"bi-en\">If short-term storage is unavoidable, it must be done in a fridge at a temperature close to 0 °C, but not below zero.</div><div class=\"bi-ar\">لو التخزين لفترة قصيرة مفيش منه بد، يبقى في ثلاجة على حرارة قريبة من صفر مئوية، بس مش تحت الصفر.</div></div><p class=\"src-line\">المصدر: ASS 418 — Practical 1 (ص ١٤ و١٥).</p>"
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
