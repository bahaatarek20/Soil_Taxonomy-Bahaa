/* =========================================================
   قسم الأراضي والمياه — المختبر التفاعلي (Interactive Lab)
   أدوات علمية تفاعلية لطلبة الأراضي والمياه
   ========================================================= */
(() => {
  "use strict";

  /* ---------- 1) بيانات ومضلعات مثلث قوام التربة USDA ---------- */
  const TEXTURE_CLASSES = [
    {
      id: "clay", en: "Clay", ar: "طينية",
      fill: "rgba(184, 74, 39, 0.24)",
      note: "نسبة طين عالية — احتفاظ قوي بالماء والعناصر، لكن التهوية والصرف بطيء.",
      poly: [[45, 0, 55], [45, 15, 40], [20, 40, 40], [0, 40, 60], [0, 0, 100]],
      lbl: [17, 20, 63]
    },
    {
      id: "silty-clay", en: "Silty Clay", ar: "طينية سلتية",
      fill: "rgba(155, 86, 54, 0.22)",
      note: "قوام ناعم جداً غني بالطين والسلت — عالي الخصوبة وحساس للانضغاط.",
      poly: [[0, 40, 60], [20, 40, 40], [0, 60, 40]],
      lbl: [7, 46, 47]
    },
    {
      id: "sandy-clay", en: "Sandy Clay", ar: "طينية رملية",
      fill: "rgba(196, 106, 52, 0.22)",
      note: "خليط طين ورمل — تتماسك عند الجفاف وتحتفظ بالرطوبة بشكل متوسط.",
      poly: [[45, 0, 55], [65, 0, 35], [45, 20, 35], [45, 15, 40]],
      lbl: [52, 7, 41]
    },
    {
      id: "clay-loam", en: "Clay Loam", ar: "طمية طينية",
      fill: "rgba(199, 138, 40, 0.22)",
      note: "قوام متوازن مائل للناعم — ممتاز في الاحتفاظ بالماء والمغذيات.",
      poly: [[45, 15, 40], [45, 28, 27], [20, 53, 27], [20, 40, 40]],
      lbl: [33, 34, 33]
    },
    {
      id: "silty-clay-loam", en: "Silty Clay Loam", ar: "طمية طينية سلتية",
      fill: "rgba(122, 134, 72, 0.22)",
      note: "قوام ناعم خصب (شائع في أراضي الدلتا والوادي) — ماء ميسر مرتفع.",
      poly: [[20, 40, 40], [20, 53, 27], [0, 73, 27], [0, 60, 40]],
      lbl: [10, 57, 33]
    },
    {
      id: "sandy-clay-loam", en: "Sandy Clay Loam", ar: "طمية طينية رملية",
      fill: "rgba(209, 148, 69, 0.22)",
      note: "صرف جيد مع قدرة معقولة على حفظ الماء والعناصر.",
      poly: [[65, 0, 35], [80, 0, 20], [52, 28, 20], [45, 28, 27], [45, 20, 35]],
      lbl: [60, 13, 27]
    },
    {
      id: "loam", en: "Loam", ar: "طمية (مثالية)",
      fill: "rgba(59, 110, 56, 0.24)",
      note: "القوام الزراعي المثالي! توازن ممتاز بين التهوية والصرف وحفظ الماء والعناصر.",
      poly: [[52, 28, 20], [52, 41, 7], [43, 50, 7], [23, 50, 27], [45, 28, 27]],
      lbl: [42, 40, 18]
    },
    {
      id: "silt-loam", en: "Silt Loam", ar: "طمية سلتية",
      fill: "rgba(63, 132, 118, 0.20)",
      note: "ناعمة الملمس وتحتفظ بأعلى نسبة من الماء الميسر للنبات.",
      poly: [[23, 50, 27], [43, 50, 7], [50, 50, 0], [20, 80, 0], [8, 80, 12], [0, 88, 12], [0, 73, 27]],
      lbl: [22, 65, 13]
    },
    {
      id: "silt", en: "Silt", ar: "سلتية",
      fill: "rgba(44, 109, 133, 0.20)",
      note: "غنية جداً بالسلت — ناعمة وقد تكوّن قشرة سطحية عند الجفاف.",
      poly: [[20, 80, 0], [0, 100, 0], [0, 88, 12], [8, 80, 12]],
      lbl: [7, 88, 5]
    },
    {
      id: "sandy-loam", en: "Sandy Loam", ar: "طمية رملية",
      fill: "rgba(214, 174, 96, 0.24)",
      note: "خفيفة وسهلة الخدمة وجيدة التهوية والصرف — تحتاج ري وتسميد متوازن.",
      poly: [[85, 0, 15], [70, 30, 0], [50, 50, 0], [43, 50, 7], [52, 41, 7], [52, 28, 20], [80, 0, 20]],
      lbl: [64, 25, 11]
    },
    {
      id: "loamy-sand", en: "Loamy Sand", ar: "رملية طمية",
      fill: "rgba(224, 193, 122, 0.28)",
      note: "خشنة القوام وسريعة الصرف — احتفاظها بالماء والعناصر ضعيف نسبياً.",
      poly: [[85, 15, 0], [70, 30, 0], [85, 0, 15], [90, 0, 10]],
      lbl: [82, 12, 6]
    },
    {
      id: "sand", en: "Sand", ar: "رملية",
      fill: "rgba(235, 211, 151, 0.36)",
      note: "خشنة جداً — نفاذية عالية جداً وتهوية ممتازة لكن فقيرة في حفظ الماء والعناصر.",
      poly: [[100, 0, 0], [85, 15, 0], [90, 0, 10]],
      lbl: [92, 5, 3]
    }
  ];

  function classifyTexture(sand, silt, clay) {
    let id;
    if (silt + 1.5 * clay < 15) id = "sand";
    else if (silt + 2 * clay < 30) id = "loamy-sand";
    else if ((clay >= 7 && clay < 20 && sand > 52) || (clay < 7 && silt < 50)) id = "sandy-loam";
    else if (clay >= 7 && clay < 27 && silt >= 28 && silt < 50 && sand <= 52) id = "loam";
    else if (silt >= 80 && clay < 12) id = "silt";
    else if ((silt >= 50 && clay >= 12 && clay < 27) || (silt >= 50 && silt < 80 && clay < 12)) id = "silt-loam";
    else if (clay >= 20 && clay < 35 && silt < 28 && sand > 45) id = "sandy-clay-loam";
    else if (clay >= 27 && clay < 40 && sand > 20 && sand <= 45) id = "clay-loam";
    else if (clay >= 27 && clay < 40 && sand <= 20) id = "silty-clay-loam";
    else if (clay >= 35 && sand > 45) id = "sandy-clay";
    else if (clay >= 40 && silt >= 40) id = "silty-clay";
    else id = "clay";
    return TEXTURE_CLASSES.find((c) => c.id === id);
  }

  // إسقاط إحداثيات مثلث متساوي الأضلاع: Top=Clay, Bottom-Left=Sand, Bottom-Right=Silt
  const TRI = { topX: 180, topY: 22, leftX: 30, rightX: 330, botY: 282 };
  function toXY(sand, silt, clay) {
    const x = (sand / 100) * TRI.leftX + (silt / 100) * TRI.rightX + (clay / 100) * TRI.topX;
    const y = ((sand + silt) / 100) * TRI.botY + (clay / 100) * TRI.topY;
    return [x, y];
  }
  function fromXY(x, y) {
    const clay = ((TRI.botY - y) / (TRI.botY - TRI.topY)) * 100;
    const denom = TRI.rightX - TRI.leftX;
    const silt = ((x - TRI.leftX) / denom) * 100 - clay * 0.5;
    const sand = 100 - clay - silt;
    if (sand < 0 || silt < 0 || clay < 0) return null;
    return { sand: Math.round(sand), clay: Math.round(clay), silt: Math.round(100 - Math.round(sand) - Math.round(clay)) };
  }

  function buildTriangleSVG() {
    const polys = TEXTURE_CLASSES.map((c) => {
      const pts = c.poly.map(([sa, si, cl]) => toXY(sa, si, cl).map((n) => n.toFixed(1)).join(",")).join(" ");
      const [lx, ly] = toXY(c.lbl[0], c.lbl[1], c.lbl[2]);
      return `<polygon data-tex="${c.id}" points="${pts}" fill="${c.fill}" stroke="var(--border-strong)" stroke-width="1"/>
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" class="tri-lbl">${c.en}</text>`;
    }).join("");

    // خطوط شبكة خفيفة كل 20%
    let grid = "";
    for (let v = 20; v <= 80; v += 20) {
      const [c1x, c1y] = toXY(100 - v, 0, v), [c2x, c2y] = toXY(0, 100 - v, v);
      const [s1x, s1y] = toXY(v, 100 - v, 0), [s2x, s2y] = toXY(v, 0, 100 - v);
      const [si1x, si1y] = toXY(100 - v, v, 0), [si2x, si2y] = toXY(0, v, 100 - v);
      grid += `<line x1="${c1x}" y1="${c1y}" x2="${c2x}" y2="${c2y}" class="tri-grid"/>`;
      grid += `<line x1="${s1x}" y1="${s1y}" x2="${s2x}" y2="${s2y}" class="tri-grid"/>`;
      grid += `<line x1="${si1x}" y1="${si1y}" x2="${si2x}" y2="${si2y}" class="tri-grid"/>`;
    }

    return `
      <svg class="tri-svg" viewBox="0 0 360 318" role="img" aria-label="مثلث قوام التربة">
        ${grid}
        ${polys}
        <polygon points="${TRI.topX},${TRI.topY} ${TRI.leftX},${TRI.botY} ${TRI.rightX},${TRI.botY}" fill="none" stroke="var(--text-2)" stroke-width="2"/>
        <text x="${TRI.topX}" y="14" class="tri-axis">طين Clay 100%</text>
        <text x="34" y="304" class="tri-axis">رمل Sand 100%</text>
        <text x="326" y="304" class="tri-axis">سلت Silt 100%</text>
        <circle class="tri-pin-ring" cx="180" cy="180" r="10"/>
        <circle class="tri-pin" cx="180" cy="180" r="5"/>
      </svg>`;
  }

  /* ---------- 2) تعريفات الأدوات الخمسة ---------- */
  const TOOLS = {
    texture: {
      wide: true,
      title: "🔺 مثلث قوام التربة التفاعلي (USDA)",
      sub: "دخّل نسبة الرمل والطين (أو اضغط مباشرة جوه المثلث) وهحسبلك السلت وأحدد القوام.",
      render() {
        return `
          <div class="tri-layout">
            <div class="tri-controls">
              <div class="inputs">
                <label>رمل Sand %<input type="number" data-k="sand" min="0" max="100" value="40"></label>
                <label>طين Clay %<input type="number" data-k="clay" min="0" max="100" value="20"></label>
                <label>سلت Silt %<input type="number" data-k="silt" readonly value="40"></label>
              </div>
              <div class="presets">
                <button type="button" class="pchip" data-p="40,20">طمية مثالية</button>
                <button type="button" class="pchip" data-p="15,50">طينية (دلتا)</button>
                <button type="button" class="pchip" data-p="85,5">رملية (صحراء)</button>
                <button type="button" class="pchip" data-p="15,20">طمية سلتية</button>
              </div>
              <div class="tool-out good" data-out></div>
            </div>
            <div class="tri-wrap">${buildTriangleSVG()}</div>
          </div>`;
      },
      bind(el) {
        const iSand = el.querySelector('[data-k="sand"]');
        const iClay = el.querySelector('[data-k="clay"]');
        const iSilt = el.querySelector('[data-k="silt"]');
        const out = el.querySelector("[data-out]");
        const svg = el.querySelector(".tri-svg");
        const pin = el.querySelector(".tri-pin");
        const ring = el.querySelector(".tri-pin-ring");

        function update(changed) {
          let sand = Math.max(0, Math.min(100, parseFloat(iSand.value) || 0));
          let clay = Math.max(0, Math.min(100, parseFloat(iClay.value) || 0));
          if (sand + clay > 100) {
            if (changed === "sand") clay = +(100 - sand).toFixed(1);
            else sand = +(100 - clay).toFixed(1);
            iSand.value = sand;
            iClay.value = clay;
          }
          const silt = +(100 - sand - clay).toFixed(1);
          iSilt.value = silt;
          const res = classifyTexture(sand, silt, clay);
          const [px, py] = toXY(sand, silt, clay);
          pin.setAttribute("cx", px.toFixed(1));
          pin.setAttribute("cy", py.toFixed(1));
          ring.setAttribute("cx", px.toFixed(1));
          ring.setAttribute("cy", py.toFixed(1));
          el.querySelectorAll("polygon[data-tex]").forEach((p) =>
            p.classList.toggle("active", p.dataset.tex === res.id)
          );
          out.innerHTML = `
            <b>القوام: ${res.ar} <span dir="ltr">(${res.en})</span></b>
            <div class="tex-nums">رمل ${sand}% • سلت ${silt}% • طين ${clay}%</div>
            <div class="tex-note">${res.note}</div>`;
        }

        iSand.addEventListener("input", () => update("sand"));
        iClay.addEventListener("input", () => update("clay"));
        el.querySelectorAll("[data-p]").forEach((b) =>
          b.addEventListener("click", () => {
            const [s, c] = b.dataset.p.split(",");
            iSand.value = s; iClay.value = c; update("sand");
          })
        );
        svg.addEventListener("click", (e) => {
          const pt = svg.createSVGPoint();
          pt.x = e.clientX; pt.y = e.clientY;
          const loc = pt.matrixTransform(svg.getScreenCTM().inverse());
          const vals = fromXY(loc.x, loc.y);
          if (!vals) return;
          iSand.value = vals.sand; iClay.value = vals.clay;
          update("sand");
        });
        update("sand");
      }
    },

    salinity: {
      title: "🧂 مصنّف الملوحة والصودية (EC / SAR / ESP)",
      sub: "حدّد نوع الأرض المتأثرة بالأملاح وطريقة استصلاحها — وتقدر تحسب SAR من Na و Ca و Mg.",
      render() {
        return `
          <div class="inputs">
            <label>ECe (dS/m)<input type="number" data-k="ec" min="0" step="0.1" placeholder="مثلاً 6.5"></label>
            <label>ESP %<input type="number" data-k="esp" min="0" max="100" step="0.5" placeholder="مثلاً 18"></label>
            <label>أو SAR<input type="number" data-k="sar" min="0" step="0.1" placeholder="اختياري"></label>
          </div>
          <details class="mini-calc">
            <summary>🧮 احسب SAR من الأيونات الذائبة (meq/L)</summary>
            <div class="inputs">
              <label>Na⁺<input type="number" data-k="na" min="0" step="0.1" placeholder="meq/L"></label>
              <label>Ca²⁺<input type="number" data-k="ca" min="0" step="0.1" placeholder="meq/L"></label>
              <label>Mg²⁺<input type="number" data-k="mg" min="0" step="0.1" placeholder="meq/L"></label>
            </div>
          </details>
          <div class="tool-out" data-out>دخّل ECe مع ESP أو SAR عشان أحدد نوع الأرض ✨</div>`;
      },
      bind(el) {
        const g = (k) => el.querySelector(`[data-k="${k}"]`);
        const out = el.querySelector("[data-out]");

        function calcSAR() {
          const na = parseFloat(g("na").value), ca = parseFloat(g("ca").value), mg = parseFloat(g("mg").value);
          if (!isNaN(na) && (!isNaN(ca) || !isNaN(mg))) {
            const denom = ((isNaN(ca) ? 0 : ca) + (isNaN(mg) ? 0 : mg)) / 2;
            if (denom > 0) g("sar").value = (na / Math.sqrt(denom)).toFixed(2);
          }
          update();
        }
        function update() {
          const ec = parseFloat(g("ec").value);
          const esp = parseFloat(g("esp").value);
          const sar = parseFloat(g("sar").value);
          if (isNaN(ec) || (isNaN(esp) && isNaN(sar))) {
            out.className = "tool-out";
            out.textContent = "دخّل ECe مع ESP أو SAR عشان أحدد نوع الأرض ✨";
            return;
          }
          const saline = ec >= 4;
          const sodic = (!isNaN(esp) && esp >= 15) || (!isNaN(sar) && sar >= 13);
          let title, cls, tip;
          if (!saline && !sodic) {
            title = "✓ أرض طبيعية غير متأثرة بالأملاح (Normal)";
            cls = "good";
            tip = "ECe < 4 و ESP < 15% (SAR < 13) — مناسبة لأغلب المحاصيل.";
          } else if (saline && !sodic) {
            title = "🧂 أرض ملحية (Saline — Solonchak)";
            cls = "warn";
            tip = "ECe ≥ 4 و ESP < 15% (غالباً pH < 8.5). الاستصلاح: <b>غسيل الأملاح بماء جيد + شبكة صرف كفؤة</b>.";
          } else if (!saline && sodic) {
            title = "⚠️ أرض صودية / قلوية (Sodic — Solonetz)";
            cls = "bad";
            tip = "ECe < 4 و ESP ≥ 15% (غالباً pH > 8.5 وبناء متفرق). الاستصلاح: <b>إضافة جبس زراعي CaSO₄·2H₂O لإحلال الكالسيوم محل الصوديوم ثم الغسيل</b>.";
          } else {
            title = "🔥 أرض ملحية صودية (Saline-Sodic)";
            cls = "bad";
            tip = "ECe ≥ 4 و ESP ≥ 15%. <b>ممنوع الغسيل بالماء فقط</b> (هتتحول لصودية مقفولة) — الاستصلاح: <b>جبس زراعي + غسيل + صرف</b>.";
          }
          out.className = "tool-out " + cls;
          out.innerHTML = `<b>${title}</b><br>${tip}`;
        }
        ["ec", "esp", "sar"].forEach((k) => g(k).addEventListener("input", update));
        ["na", "ca", "mg"].forEach((k) => g(k).addEventListener("input", calcSAR));
      }
    },

    fertilizer: {
      title: "🌿 حاسبة الوحدات السمادية للفدان",
      sub: "حوّل التوصية السمادية (وحدات N أو P₂O₅ أو K₂O) لكمية سماد فعلية بالكيلوجرام والشكارة.",
      render() {
        return `
          <div class="inputs">
            <label>نوع السماد
              <select data-k="fert">
                <option value="46">يوريا (46% N)</option>
                <option value="33.5">نترات نشادر (33.5% N)</option>
                <option value="20.6">سلفات نشادر (20.6% N)</option>
                <option value="15.5">سوبر فوسفات أحادي (15.5% P₂O₅)</option>
                <option value="45">سوبر فوسفات ثلاثي (45% P₂O₅)</option>
                <option value="48">سلفات بوتاسيوم (48% K₂O)</option>
                <option value="custom">نسبة مخصصة %</option>
              </select>
            </label>
            <label data-custom-wrap hidden>نسبة العنصر %<input type="number" data-k="pct" min="1" max="100" step="0.1" value="20"></label>
            <label>الوحدات المطلوبة / فدان<input type="number" data-k="units" min="0" step="1" placeholder="مثلاً 60"></label>
          </div>
          <div class="tool-out" data-out>اختار السماد ودخّل عدد الوحدات المطلوبة ✨</div>`;
      },
      bind(el) {
        const fert = el.querySelector('[data-k="fert"]');
        const pctWrap = el.querySelector("[data-custom-wrap]");
        const pctIn = el.querySelector('[data-k="pct"]');
        const unitsIn = el.querySelector('[data-k="units"]');
        const out = el.querySelector("[data-out]");

        function update() {
          const isCustom = fert.value === "custom";
          pctWrap.hidden = !isCustom;
          const pct = isCustom ? parseFloat(pctIn.value) : parseFloat(fert.value);
          const u = parseFloat(unitsIn.value);
          if (isNaN(u) || u <= 0 || isNaN(pct) || pct <= 0) {
            out.className = "tool-out";
            out.textContent = "اختار السماد ودخّل عدد الوحدات المطلوبة ✨";
            return;
          }
          const kg = (u * 100) / pct;
          const bags = kg / 50;
          out.className = "tool-out good";
          out.innerHTML = `<b>الكمية المطلوبة: ${kg.toFixed(1)} كجم / فدان</b> (≈ ${bags.toFixed(2)} شكارة 50 كجم)<br>
            <small>المعادلة: (${u} × 100) ÷ ${pct}% = ${kg.toFixed(1)} كجم</small>`;
        }
        fert.addEventListener("change", update);
        pctIn.addEventListener("input", update);
        unitsIn.addEventListener("input", update);
      }
    },

    argillic: {
      title: "🧪 هل الأفق ده Argillic؟",
      sub: "دخّل نسبة الطين في الطبقة السطحية A وفي الأفق تحت السطحي B.",
      render() {
        return `
          <div class="inputs">
            <label>طين A %<input type="number" data-k="a" min="0" max="100" step="0.1" placeholder="مثلاً 20"></label>
            <label>طين B %<input type="number" data-k="b" min="0" max="100" step="0.1" placeholder="مثلاً 26"></label>
          </div>
          <div class="tool-out" data-out>دخّل الأرقام وهقولك ✨</div>`;
      },
      bind(el) {
        const iA = el.querySelector('[data-k="a"]'), iB = el.querySelector('[data-k="b"]'), out = el.querySelector("[data-out]");
        function update() {
          const a = parseFloat(iA.value), b = parseFloat(iB.value);
          if (isNaN(a) || isNaN(b)) { out.className = "tool-out"; out.textContent = "دخّل الأرقام وهقولك ✨"; return; }
          let ok, rule;
          if (a < 15) { ok = b - a >= 3; rule = `A أقل من 15%، يبقى لازم B يزيد +3%. الفرق = ${(b - a).toFixed(1)}%`; }
          else if (a <= 40) { const r = b / a; ok = r >= 1.2; rule = `A بين 15 و 40%، يبقى لازم B/A ≥ 1.2. النسبة = ${r.toFixed(2)}`; }
          else { ok = b - a >= 8; rule = `A أكبر من 40%، يبقى لازم B يزيد +8%. الفرق = ${(b - a).toFixed(1)}%`; }
          out.className = "tool-out " + (ok ? "good" : "bad");
          out.innerHTML = `<b>${ok ? "✓ يحقق شرط الطين للأرجيليك" : "✗ مش محقق شرط الأرجيليك"}</b><br>${rule}`;
        }
        iA.addEventListener("input", update);
        iB.addEventListener("input", update);
      }
    },

    thermal: {
      title: "🌡️ محدد النطاق الحراري (+ قاعدة Iso)",
      sub: "متوسط الحرارة السنوي للتربة على عمق 50 سم (مع الصيف والشتاء لو متاحين).",
      render() {
        return `
          <div class="inputs">
            <label>المتوسط السنوي °م<input type="number" data-k="m" step="0.1" placeholder="مثلاً 24"></label>
            <label>متوسط الصيف °م<input type="number" data-k="s" step="0.1" placeholder="اختياري"></label>
            <label>متوسط الشتاء °م<input type="number" data-k="w" step="0.1" placeholder="اختياري"></label>
          </div>
          <div class="tool-out" data-out>دخّل الأرقام وهقولك ✨</div>`;
      },
      bind(el) {
        const iM = el.querySelector('[data-k="m"]'), iS = el.querySelector('[data-k="s"]'), iW = el.querySelector('[data-k="w"]'), out = el.querySelector("[data-out]");
        function update() {
          const m = parseFloat(iM.value), s = parseFloat(iS.value), w = parseFloat(iW.value);
          if (isNaN(m)) { out.className = "tool-out"; out.textContent = "دخّل الأرقام وهقولك ✨"; return; }
          let name, note = "";
          if (m < 0) name = "Pergelic";
          else if (m < 8) {
            if (isNaN(s)) { name = "Cryic أو Frigid"; note = "دخّل متوسط الصيف عشان أفرق: لو أقل من 15°م يبقى Cryic."; }
            else name = s < 15 ? "Cryic" : "Frigid";
          }
          else if (m < 15) name = "Mesic";
          else if (m < 22) name = "Thermic";
          else name = "Hyperthermic";
          let iso = false;
          if (!isNaN(s) && !isNaN(w) && !["Pergelic", "Cryic", "Cryic أو Frigid"].includes(name)) {
            const d = Math.abs(s - w);
            iso = d < 5;
            note = `الفرق بين الصيف والشتاء = ${d.toFixed(1)}°م، ${iso ? "يعني أقل من 5، فبنضيف Iso 🌴" : "يعني مش أقل من 5، فمفيش Iso"}`;
          }
          const final = iso ? "Iso" + name.toLowerCase() : name;
          out.className = "tool-out good";
          out.innerHTML = `<b>🌡️ النطاق: ${final}</b>${note ? "<br>" + note : ""}`;
        }
        [iM, iS, iW].forEach((i) => i.addEventListener("input", update));
      }
    },

    storie: {
      title: "📊 حاسبة دليل ستوري لتقييم الأراضي (Storie Index)",
      sub: "دخّل قيم العوامل الأربعة (A العمق، B القوام، C الميل، D العوامل المغيّرة) كنسبة مئوية من 100% وهحسبلك الدليل والرتبة فوراً.",
      render() {
        return `
          <div class="inputs">
            <label>A — عمق القطاع %<input type="number" data-k="a" min="0" max="100" step="1" value="90"></label>
            <label>B — قوام السطح %<input type="number" data-k="b" min="0" max="100" step="1" value="95"></label>
            <label>C — الميل %<input type="number" data-k="c" min="0" max="100" step="1" value="100"></label>
            <label>D — العوامل المغيّرة %<input type="number" data-k="d" min="0" max="100" step="1" value="90"></label>
          </div>
          <div class="presets">
            <button type="button" class="pchip" data-sp="95,100,100,95">أرض ممتازة (رتبة 1)</button>
            <button type="button" class="pchip" data-sp="85,70,95,85">طينية متوسطة الصرف (رتبة 3)</button>
            <button type="button" class="pchip" data-sp="45,80,85,70">ضحلة/رملية (رتبة 4)</button>
            <button type="button" class="pchip" data-sp="25,10,75,80">حصوية ضعيفة (رتبة 6)</button>
          </div>
          <div class="tool-out good" data-out></div>`;
      },
      bind(el) {
        const g = (k) => el.querySelector(`[data-k="${k}"]`);
        const out = el.querySelector("[data-out]");
        function update() {
          const vals = ["a", "b", "c", "d"].map((k) => parseFloat(g(k).value));
          if (vals.some((v) => isNaN(v) || v < 0 || v > 100)) {
            out.className = "tool-out";
            out.textContent = "دخّل نسب مئوية صحيحة بين 0 و 100 لكل عامل ✨";
            return;
          }
          const [a, b, c, d] = vals;
          const idx = (a / 100) * (b / 100) * (c / 100) * (d / 100) * 100;
          let grade, cls, desc;
          if (idx >= 80) { grade = "الرتبة 1 — ممتازة (80 – 100%)"; cls = "good"; desc = "أراضي ممتازة وملائمة لجميع المحاصيل ذات إنتاج عالٍ."; }
          else if (idx >= 60) { grade = "الرتبة 2 — جيدة جداً (60 – 80%)"; cls = "good"; desc = "أراضي جيدة جداً وملائمة لإنتاج أغلب الحاصلات الزراعية."; }
          else if (idx >= 40) { grade = "الرتبة 3 — جيدة (40 – 60%)"; cls = "warn"; desc = "أراضي جيدة وتلائم العديد من المحاصيل محدودة الاستخدام نسبياً."; }
          else if (idx >= 20) { grade = "الرتبة 4 — متوسطة (20 – 40%)"; cls = "warn"; desc = "أراضي متوسطة الإنتاج وملائمة لعدد قليل من المحاصيل فقط."; }
          else if (idx >= 10) { grade = "الرتبة 5 — ضعيفة (10 – 20%)"; cls = "bad"; desc = "أراضي ضعيفة ومحدودة الإنتاج وتصلح للمراعي."; }
          else { grade = "الرتبة 6 — ضعيفة جداً (أقل من 10%)"; cls = "bad"; desc = "أراضي ضعيفة جداً وتعتبر أراضي غير زراعية."; }
          out.className = "tool-out " + cls;
          out.innerHTML = `<b>Storie Index = ${idx.toFixed(1)}% ← ${grade}</b><br>${desc}<br>
            <small dir="ltr">(${a}/100) × (${b}/100) × (${c}/100) × (${d}/100) × 100 = ${idx.toFixed(2)}%</small>`;
        }
        ["a", "b", "c", "d"].forEach((k) => g(k).addEventListener("input", update));
        el.querySelectorAll("[data-sp]").forEach((btn) =>
          btn.addEventListener("click", () => {
            const [a, b, c, d] = btn.dataset.sp.split(",");
            g("a").value = a; g("b").value = b; g("c").value = c; g("d").value = d;
            update();
          })
        );
        update();
      }
    },

    riquier: {
      wide: true,
      title: "🌾 حاسبة مؤشر الإنتاجية لريكييه (Riquier System — Pi)",
      sub: "احسب مؤشر الإنتاجية بضرب عوامل ريكييه الثمانية كنسب مئوية (0 – 100%) وحدد فئة الإنتاجية.",
      render() {
        return `
          <div class="inputs">
            <label>H — الرطوبة %<input type="number" data-k="h" min="0" max="100" value="90"></label>
            <label>D — الصرف %<input type="number" data-k="d" min="0" max="100" value="100"></label>
            <label>P — العمق الفعال %<input type="number" data-k="p" min="0" max="100" value="100"></label>
            <label>T — القوام والبناء %<input type="number" data-k="t" min="0" max="100" value="90"></label>
            <label>N أو S — القواعد/الملوحة %<input type="number" data-k="ns" min="0" max="100" value="90"></label>
            <label>O — المادة العضوية %<input type="number" data-k="o" min="0" max="100" value="90"></label>
            <label>A — CEC والطين %<input type="number" data-k="a" min="0" max="100" value="100"></label>
            <label>M — الاحتياطي المعدني %<input type="number" data-k="m" min="0" max="100" value="95"></label>
          </div>
          <div class="presets">
            <button type="button" class="pchip" data-rp="95,100,100,95,95,95,100,95">إنتاجية ممتازة (Excellent)</button>
            <button type="button" class="pchip" data-rp="90,90,90,90,90,85,95,95">إنتاجية جيدة (Good)</button>
            <button type="button" class="pchip" data-rp="80,80,85,80,75,80,90,90">إنتاجية متوسطة (Average)</button>
            <button type="button" class="pchip" data-rp="60,70,70,70,60,70,80,85">إنتاجية فقيرة (Poor)</button>
          </div>
          <div class="tool-out good" data-out></div>`;
      },
      bind(el) {
        const keys = ["h", "d", "p", "t", "ns", "o", "a", "m"];
        const g = (k) => el.querySelector(`[data-k="${k}"]`);
        const out = el.querySelector("[data-out]");
        function update() {
          const vals = keys.map((k) => parseFloat(g(k).value));
          if (vals.some((v) => isNaN(v) || v < 0 || v > 100)) {
            out.className = "tool-out";
            out.textContent = "دخّل نسب مئوية بين 0 و 100 لكل العوامل ✨";
            return;
          }
          const pi = vals.reduce((acc, v) => acc * (v / 100), 1) * 100;
          let label, cls;
          if (pi >= 65) { label = "Excellent — ممتازة الإنتاجية (65 – 100)"; cls = "good"; }
          else if (pi >= 35) { label = "Good — جيدة الإنتاجية (35 – 64)"; cls = "good"; }
          else if (pi >= 20) { label = "Average — متوسطة الإنتاجية (20 – 34)"; cls = "warn"; }
          else if (pi >= 8) { label = "Poor — فقيرة / ضعيفة الإنتاجية (8 – 19)"; cls = "bad"; }
          else { label = "Extremely poor — شديدة الفقر / ضعيفة جداً (0 – 7)"; cls = "bad"; }
          out.className = "tool-out " + cls;
          out.innerHTML = `<b>مؤشر الإنتاجية Pi = ${pi.toFixed(1)}% ← ${label}</b><br>
            <small dir="ltr">Pi = H × D × P × T × (N or S) × O × A × M</small>`;
        }
        keys.forEach((k) => g(k).addEventListener("input", update));
        el.querySelectorAll("[data-rp]").forEach((btn) =>
          btn.addEventListener("click", () => {
            const arr = btn.dataset.rp.split(",");
            keys.forEach((k, i) => (g(k).value = arr[i]));
            update();
          })
        );
        update();
      }
    }
  };

  function mount(container, ids) {
    if (!container) return;
    const list = (ids && ids.length ? ids : Object.keys(TOOLS)).filter((id) => TOOLS[id]);
    container.innerHTML = list.map((id) => {
      const t = TOOLS[id];
      return `<div class="tool ${t.wide ? "tool-wide" : ""}" data-tool="${id}">
        <h3>${t.title}</h3>
        <p class="muted">${t.sub}</p>
        ${t.render()}
      </div>`;
    }).join("");
    list.forEach((id) => {
      const el = container.querySelector(`[data-tool="${id}"]`);
      if (el) TOOLS[id].bind(el);
    });
  }

  window.SWLab = { mount, classifyTexture, TOOLS };
})();
