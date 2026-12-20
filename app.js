/* Damok Foods — v2 */

const COPY = {
  en: {
    "nav.range": "Range",
    "nav.process": "Process",
    "nav.quality": "Quality",
    "nav.rfq": "Request a quote",
    "hero.kicker": "Damok Foods — Egypt",
    "hero.h1": "Frozen at the field.<br>Shipped on spec.",
    "hero.sub": "IQF fruit and vegetables from Egypt, for importers, distributors and food manufacturers.",
    "hero.f1k": "Origin", "hero.f1v": "Egypt",
    "hero.f2k": "Method", "hero.f2v": "IQF",
    "hero.f3k": "Supply", "hero.f3v": "Export & private label",
    "intro.statement": "One partner from the field to the reefer.",
    "journey.h2": "Seven steps.<br>One accountable partner.",
    "intro.p1": "Damok Foods sources fruit and vegetables in Egypt, freezes them individually, and ships them to buyers who need the same specification held, lot after lot.",
    "intro.p2": "Five lines today. Each order is quoted with its own specification, packing and shipping documents.",
    "range.h2": "The range",
    "range.note": "Product forms below. Calibres, packing and codes are confirmed on the quotation.",
    "quality.h2": "What travels with the order",
    "quality.note": "Tell us the destination market and we confirm what applies.",
    "rfq.h2": "Request a quote",
    "rfq.note": "Product, volume, destination. We come back with specification, packing and price.",
    "rfq.company": "Company", "rfq.name": "Contact name", "rfq.email": "Email",
    "rfq.market": "Destination market", "rfq.product": "Product",
    "rfq.volume": "Volume per month", "rfq.notes": "Notes", "rfq.send": "Send RFQ",
    "rfq.ok": "Request prepared. This demo does not send email.",
    "credit.photo": "Illustrative photography",
    "foot.mid": "IQF fruit and vegetables — Egypt",
    "foot.credit": "Illustrative photography from Pexels",
    "col.product": "Product", "col.form": "Form", "col.spec": "Specification",
    "spec.onrequest": "On request"
  },
  ar: {
    "nav.range": "الأصناف",
    "nav.process": "الرحلة",
    "nav.quality": "الجودة",
    "nav.rfq": "اطلب عرض سعر",
    "hero.kicker": "داموك فودز — مصر",
    "hero.h1": "متجمّد من الحقل.<br>ويوصل بالمواصفات.",
    "hero.sub": "فواكه وخضروات بتقنية IQF من مصر، للمستوردين والموزعين ومصنّعي الأغذية.",
    "hero.f1k": "المصدر", "hero.f1v": "مصر",
    "hero.f2k": "طريقة التجميد", "hero.f2v": "IQF",
    "hero.f3k": "التوريد", "hero.f3v": "تصدير وعلامة خاصة",
    "intro.statement": "شريك واحد من الحقل لحد الكونتينر.",
    "journey.h2": "سبع مراحل.<br>شريك واحد مسؤول.",
    "intro.p1": "داموك فودز بتورّد الفواكه والخضروات من مصر، بتجمّدها فرديًا، وبتشحنها لمشترين محتاجين نفس المواصفات تتكرر في كل شحنة.",
    "intro.p2": "خمسة أصناف حاليًا. كل طلب بيتقدّم معاه مواصفاته وتعبئته ومستندات شحنه.",
    "range.h2": "الأصناف",
    "range.note": "أشكال الأصناف تحت. المقاسات والتعبئة والأكواد بتتأكد في عرض السعر.",
    "quality.h2": "اللي بيمشي مع الطلب",
    "quality.note": "قولنا سوق الوصول وإحنا نأكد اللي ينطبق.",
    "rfq.h2": "اطلب عرض سعر",
    "rfq.note": "الصنف والكمية والسوق. نرجعلك بالمواصفات والتعبئة والسعر.",
    "rfq.company": "الشركة", "rfq.name": "اسم المسؤول", "rfq.email": "الإيميل",
    "rfq.market": "سوق الوصول", "rfq.product": "الصنف",
    "rfq.volume": "الكمية شهريًا", "rfq.notes": "ملاحظات", "rfq.send": "ابعت الطلب",
    "rfq.ok": "تم تجهيز الطلب. النسخة دي للعرض ومفيش إرسال فعلي.",
    "credit.photo": "تصوير توضيحي",
    "foot.mid": "فواكه وخضروات مجمدة — مصر",
    "foot.credit": "تصوير توضيحي من Pexels",
    "col.product": "الصنف", "col.form": "الشكل", "col.spec": "المواصفات",
    "spec.onrequest": "عند الطلب"
  }
};

const PRODUCTS = [
  { en: { name: "California Vegetable Mix", form: "IQF blend", spec: "On request" },
    ar: { name: "California Vegetable Mix", form: "خلطة IQF", spec: "عند الطلب" } },
  { en: { name: "Frozen Apricot Halves", form: "IQF · halves", spec: "On request" },
    ar: { name: "Frozen Apricot Halves", form: "أنصاف · IQF", spec: "عند الطلب" } },
  { en: { name: "IQF Mango Cubes", form: "IQF dice", spec: "20 × 20 mm" },
    ar: { name: "IQF Mango Cubes", form: "مكعبات · IQF", spec: "٢٠ × ٢٠ مم" } },
  { en: { name: "Roasted Peppers", form: "IQF · roasted", spec: "On request" },
    ar: { name: "Roasted Peppers", form: "مشوي · IQF", spec: "عند الطلب" } },
  { en: { name: "Frozen Strawberry", form: "IQF · whole & halves", spec: "On request" },
    ar: { name: "Frozen Strawberry", form: "كاملة وأنصاف · IQF", spec: "عند الطلب" } }
];

const STAGES = [
  { img: "field", en: { name: "Agricultural sourcing", desc: "Fruit and vegetables chosen at the source: variety, grade and season agreed before anything is picked." },
    ar: { name: "التوريد الزراعي", desc: "الفاكهة والخضار بتتختار من المصدر: الصنف والدرجة والموسم بيتفقوا عليهم قبل القطف." } },
  { img: "harvest", en: { name: "Harvesting", desc: "Picked when the fruit is ready to be frozen, and moved from field to line without a long gap in between." },
    ar: { name: "الحصاد", desc: "القطف بيحصل لما المحصول يبقى جاهز للتجميد، وبنتحرّك من الحقل للخط من غير فاصل طويل." } },
  { img: "wash", en: { name: "Partner processing", desc: "Washing, trimming and preparation on the line that handles that product, to the cut and calibre on the order." },
    ar: { name: "التصنيع عند الشريك", desc: "غسيل وتقطيع وتجهيز على الخط اللي بيتعامل مع الصنف، بالمقاس والقطع المطلوبين في الطلب." } },
  { img: "qc", en: { name: "Quality control", desc: "Checked against the agreed specification: size, colour, defects, temperature. Anything off spec does not go forward." },
    ar: { name: "مراقبة الجودة", desc: "فحص على المواصفات المتفق عليها: الحجم واللون والعيوب والحرارة. أي حاجة برّه المواصفة مش بتكمّل." } },
  { img: "pack", en: { name: "Packaging", desc: "Packed to the buyer's format: bulk cartons, retail packs, private label." },
    ar: { name: "التعبئة", desc: "تعبئة بشكل المشتري: كراتين جملة، عبوات تجزئة، أو علامة خاصة." } },
  { img: "cold", en: { name: "Cold storage", desc: "Held at frozen temperature from the end of the line until it is loaded." },
    ar: { name: "التخزين المبرد", desc: "المحصول بيفضل على حرارة التجميد من آخر الخط لحد التحميل." } },
  { img: "port", en: { name: "International distribution", desc: "Loaded and shipped with the documents the destination market asks for." },
    ar: { name: "التوزيع الدولي", desc: "تحميل وشحن مع المستندات اللي سوق الوصول بيطلبها." } }
];

const QUALITY = [
  { en: { t: "Specification sheet", d: "Variety, calibre, defects and temperature, written per product." },
    ar: { t: "ورقة مواصفات", d: "الصنف والمقاس والعيوب والحرارة، مكتوبة لكل منتج." } },
  { en: { t: "Packing & labelling", d: "Bulk carton, retail pack or private label, set per order." },
    ar: { t: "التعبئة والملصقات", d: "كرتونة جملة أو عبوة تجزئة أو علامة خاصة، حسب الطلب." } },
  { en: { t: "Destination documents", d: "What the market you ship to asks for, confirmed before loading." },
    ar: { t: "مستندات السوق", d: "اللي السوق اللي بتشحن له بيطلبه، بيتأكد قبل التحميل." } },
  { en: { t: "Cold chain", d: "Frozen from the end of the line to the moment the reefer closes." },
    ar: { t: "سلسلة التبريد", d: "تجميد من آخر الخط لحد ما الكونتينر يتقفل." } }
];

let lang = "en";

/* ---------- helpers ---------- */
function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}
const pad2 = n => String(n).padStart(2, "0");

/* ---------- render ---------- */
function renderStatic() {
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const key = node.getAttribute("data-i18n");
    const val = COPY[lang][key];
    if (val == null) return;
    if (val.includes("<br>")) node.innerHTML = val;
    else node.textContent = val;
  });
}

function renderNav() {
  const nav = document.getElementById("nav");
  nav.innerHTML = "";
  [["#range", "nav.range"], ["#process", "nav.process"], ["#quality", "nav.quality"]]
    .forEach(([href, key]) => {
      const a = el("a");
      a.href = href;
      a.textContent = COPY[lang][key];
      nav.appendChild(a);
    });
}

function renderTable() {
  const box = document.getElementById("rangeTable");
  box.innerHTML = "";
  const head = el("div", "table-head");
  head.innerHTML = "<span></span>" +
    `<span>${COPY[lang]["col.product"]}</span>` +
    `<span>${COPY[lang]["col.form"]}</span>` +
    `<span>${COPY[lang]["col.spec"]}</span>`;
  box.appendChild(head);

  PRODUCTS.forEach((p, i) => {
    const d = p[lang];
    const row = el("div", "table-row");
    row.innerHTML = `<span class="idx">${pad2(i + 1)}</span>` +
      `<span class="name">${d.name}</span>` +
      `<span class="form">${d.form}</span>` +
      `<span class="spec">${d.spec}</span>`;
    box.appendChild(row);
  });

  const sel = document.getElementById("productSelect");
  sel.innerHTML = "";
  PRODUCTS.forEach(p => {
    const o = el("option");
    o.value = p.en.name;
    o.textContent = p[lang].name;
    sel.appendChild(o);
  });
}

function renderQuality() {
  const list = document.getElementById("qualityList");
  list.innerHTML = "";
  QUALITY.forEach((q, i) => {
    const d = q[lang];
    const li = el("li");
    li.innerHTML = `<span class="q-n">${pad2(i + 1)}</span><div class="q-t">${d.t}</div><p class="q-d">${d.d}</p>`;
    list.appendChild(li);
  });
}

function renderShots() {
  const box = document.getElementById("shots");
  box.innerHTML = "";
  STAGES.forEach((s, i) => {
    const fig = el("figure", "shot" + (i === 0 ? " on" : ""));
    fig.dataset.index = i;
    const img = el("img");
    img.alt = "";
    img.dataset.src = `assets/${s.img}-1600.webp`;
    img.dataset.srcset = `assets/${s.img}-900.webp 900w, assets/${s.img}-1600.webp 1600w`;
    img.sizes = "100vw";
    fig.appendChild(img);
    box.appendChild(fig);
  });
  loadShot(0);
}

function loadShot(i) {
  const shots = [...document.querySelectorAll(".shot")];
  for (let k = i - 1; k <= i + 1; k++) {
    const fig = shots[k];
    if (!fig) continue;
    const img = fig.querySelector("img");
    if (img && !img.src && img.dataset.src) {
      img.srcset = img.dataset.srcset;
      img.src = img.dataset.src;
    }
  }
}

/* ---------- journey ---------- */
let stageIndex = -1;
let journeyBound = false;

function applyStage(i) {
  stageIndex = i;
  const s = STAGES[i][lang];
  document.querySelectorAll(".shot").forEach((f, fi) => f.classList.toggle("on", fi === i));
  document.getElementById("stageNum").textContent = pad2(i + 1);
  document.getElementById("stageName").textContent = s.name;
  document.getElementById("stageDesc").textContent = s.desc;
  document.getElementById("railNow").textContent = pad2(i + 1);
  loadShot(i);
}

function setupJourney() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    renderStaticJourney();
    return;
  }
  stageIndex = -1;
  applyStage(0);
  if (journeyBound) { updateJourney(); return; }
  journeyBound = true;

  const journey = document.getElementById("process");
  let ticking = false;
  function updateJourney() {
    ticking = false;
    const rect = journey.getBoundingClientRect();
    const total = journey.offsetHeight - window.innerHeight;
    const p = Math.max(0, Math.min(1, -rect.top / Math.max(1, total)));
    const fill = document.getElementById("railFill");
    if (fill) fill.style.width = (p * 100).toFixed(2) + "%";
    const idx = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
    if (idx !== stageIndex) applyStage(idx);
    document.body.classList.toggle("in-journey", rect.top <= 1 && rect.bottom >= window.innerHeight - 1);
  }
  window.__updateJourney = updateJourney;
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateJourney); }
  }, { passive: true });
  window.addEventListener("resize", updateJourney);
  updateJourney();
}
function updateJourney() { if (window.__updateJourney) window.__updateJourney(); }

function renderStaticJourney() {
  const stick = document.querySelector(".journey-stick");
  let list = document.getElementById("stageList");
  if (list) list.remove();
  list = el("div", "stage-list");
  list.id = "stageList";
  STAGES.forEach((s, i) => {
    const d = s[lang];
    const fig = el("figure");
    fig.innerHTML = `<img src="assets/${s.img}-900.webp" alt="">` +
      `<div><span class="stage-n">${pad2(i + 1)}</span>` +
      `<h3 class="stage-t">${d.name}</h3><p class="stage-d">${d.desc}</p></div>`;
    list.appendChild(fig);
  });
  stick.appendChild(list);
  const h = stick.querySelector(".journey-h");
  if (h) h.style.color = "";
}

/* ---------- language ---------- */
function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("langToggle").textContent = lang === "ar" ? "EN" : "AR";
  renderStatic();
  renderNav();
  renderTable();
  renderQuality();
  const list = document.getElementById("stageList");
  if (list) { list.remove(); }
  journeyBound = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : journeyBound;
  setupJourney();
}

/* ---------- header ---------- */
function setupBar() {
  const bar = document.getElementById("bar");
  const onScroll = () => bar.classList.toggle("solid", window.scrollY > window.innerHeight * 0.7);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderShots();
  applyLang("en");
  setupBar();
  document.getElementById("langToggle").addEventListener("click", () => applyLang(lang === "en" ? "ar" : "en"));
  document.getElementById("rfqForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("formNote").textContent = COPY[lang]["rfq.ok"];
  });
});
