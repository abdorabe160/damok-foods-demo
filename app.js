/* ============================================================
   DAMOK FOODS — v3 demo logic
   no libraries. scroll-scrub + drag-scrub + reveal + i18n.
   ============================================================ */

const ENABLE_3D = false;   // hero 3D object: off until the client approves a model

/* ---------------- data ---------------- */

const STAGES = [
  {
    img: 'field', temp: { en: 'Field', ar: 'الحقل' },
    en: { kicker: 'At the source', name: 'Agricultural sourcing', desc: 'Fruit and vegetables chosen at the source: variety, grade and season agreed before anything is picked.' },
    ar: { kicker: 'من المصدر', name: 'التوريد الزراعي', desc: 'الفاكهة والخضار بتتختار من المصدر: الصنف والدرجة والموسم بيتفقوا عليهم قبل القطف.' }
  },
  {
    img: 'harvest', temp: { en: 'Field', ar: 'الحقل' },
    en: { kicker: 'Picked ready', name: 'Harvesting', desc: 'Picked when the fruit is ready to be frozen, and moved from field to line without a long gap in between.' },
    ar: { kicker: 'قطف في وقته', name: 'الحصاد', desc: 'القطف بيحصل لما المحصول يبقى جاهز للتجميد، وبنتحرّك من الحقل للخط من غير فاصل طويل.' }
  },
  {
    img: 'wash', temp: { en: 'Chilled water', ar: 'مياه مبردة' },
    en: { kicker: 'On the line', name: 'Partner processing', desc: 'Washing, trimming and preparation on the line that handles that product, to the cut and calibre on the order.' },
    ar: { kicker: 'على الخط', name: 'التصنيع عند الشريك', desc: 'غسيل وتقطيع وتجهيز على الخط اللي بيتعامل مع الصنف، بالمقاس والقطع المطلوبين في الطلب.' }
  },
  {
    img: 'qc', temp: { en: 'Before freezing', ar: 'قبل التجميد' },
    en: { kicker: 'Against the sheet', name: 'Quality control', desc: 'Checked against the agreed specification: size, colour, defects, temperature. Anything off spec does not go forward.' },
    ar: { kicker: 'على ورقة المواصفات', name: 'مراقبة الجودة', desc: 'فحص على المواصفات المتفق عليها: الحجم واللون والعيوب والحرارة. أي حاجة برّه المواصفة مش بتكمّل.' }
  },
  {
    img: 'frozen', temp: { en: 'Frozen', ar: 'تجميد' },
    en: { kicker: 'IQF', name: 'Freezing', desc: 'Individually quick frozen so each piece stays separate: no block, no clumping, and a clean thaw later.' },
    ar: { kicker: 'تجميد فردي', name: 'التجميد', desc: 'تجميد سريع فردي عشان كل حبة تفضل لوحدها: مفيش كتلة ولا تكتّل، وذوبان نضيف بعدين.' }
  },
  {
    img: 'pack', temp: { en: '−18°C', ar: '−18°م' },
    en: { kicker: 'To the order', name: 'Packaging', desc: "Packed to the buyer's format: bulk cartons, retail packs, private label." },
    ar: { kicker: 'بشكل الطلب', name: 'التعبئة', desc: 'تعبئة بشكل المشتري: كراتين جملة، عبوات تجزئة، أو علامة خاصة.' }
  },
  {
    img: 'port', temp: { en: '−18°C', ar: '−18°م' },
    en: { kicker: 'Loaded frozen', name: 'International distribution', desc: 'Loaded and shipped with the documents the destination market asks for.' },
    ar: { kicker: 'تحميل مجمد', name: 'التوزيع الدولي', desc: 'تحميل وشحن مع المستندات اللي سوق الوصول بيطلبها.' }
  }
];

const RANGE = [
  { en: { name: 'Frozen Strawberry', form: 'IQF · whole & halves', spec: 'On request' }, ar: { name: 'فراولة مجمدة', form: 'كاملة وأنصاف · IQF', spec: 'عند الطلب' } },
  { en: { name: 'Frozen Strawberry', form: 'IQF · slices', spec: 'On request' }, ar: { name: 'فراولة مجمدة', form: 'شرائح · IQF', spec: 'عند الطلب' } },
  { en: { name: 'Frozen Mango', form: 'IQF · dice & slices', spec: 'On request' }, ar: { name: 'مانجو مجمدة', form: 'مكعبات وشرائح · IQF', spec: 'عند الطلب' } },
  { en: { name: 'Frozen Molokhia', form: 'IQF · chopped', spec: 'On request' }, ar: { name: 'ملوخية مجمدة', form: 'مقطعة · IQF', spec: 'عند الطلب' } },
  { en: { name: 'Frozen Vegetables', form: 'IQF · mixed', spec: 'On request' }, ar: { name: 'خضار مجمدة', form: 'مشكل · IQF', spec: 'عند الطلب' } }
];

/* what floats around the berry, stage by stage */
const STAGE_BITS = [
  ['leaf', 'mote', 'leaf', 'leaf', 'mote', 'leaf', 'mote'],                  // 0 sourcing
  ['leaf', 'leaf', 'mote', 'leaf', 'mote', 'leaf', 'leaf'],                  // 1 harvesting
  ['drop', 'drop', 'drop', 'drop', 'drop', 'drop', 'drop', 'drop', 'drop'],  // 2 processing
  ['drop', 'drop', 'drop', 'drop', 'drop', 'drop'],                          // 3 quality control
  ['ice', 'fog', 'ice', 'fog', 'ice', 'ice', 'fog', 'ice'],                  // 4 freezing
  ['ice', 'mote', 'ice', 'mote', 'ice', 'ice'],                              // 5 packaging
  ['mote', 'ice', 'mote', 'ice', 'mote', 'ice', 'mote']                      // 6 distribution
];

const IMG = n => `assets/${n}-1600.webp`;
const IMG_SM = n => `assets/${n}-900.webp`;

/* ---------------- state ---------------- */

let lang = 'ar';
let stageIndex = -1;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n + 1).padStart(2, '0');

/* ---------------- i18n ---------------- */

function applyStatic() {
  $$('[data-en]').forEach(el => {
    const v = el.dataset[lang];
    if (v) el.textContent = v;
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar'
    ? 'DAMOK FOODS — رحلة الفراولة المجمدة'
    : 'DAMOK FOODS — the strawberry journey';
  $('#lang .lang-on').textContent = lang === 'ar' ? 'ع' : 'EN';
  $('#lang .lang-off').textContent = lang === 'ar' ? 'EN' : 'ع';
}

/* ---------------- build ---------------- */

function buildStages() {
  const photos = $('#stagePhotos');
  photos.innerHTML = '';
  STAGES.forEach((s, i) => {
    const fig = document.createElement('figure');
    fig.className = 'stage-photo';
    fig.dataset.i = i;
    fig.innerHTML = `<img src="${i < 2 ? IMG(s.img) : ''}" data-src="${IMG(s.img)}" data-src-sm="${IMG_SM(s.img)}" alt="">`;
    photos.appendChild(fig);
  });

  // seven colour washes, cross-faded by stage
  const bg = $('#stageBg');
  bg.innerHTML = STAGES.map((_, i) => `<i class="bg-${i}" data-i="${i}"${i === 0 ? ' data-on="true"' : ''}></i>`).join('');

  // static list for readers who ask for reduced motion
  $('#stageFallback').innerHTML = STAGES.map((s, i) => `
    <article>
      <img src="${IMG_SM(s.img)}" alt="" loading="lazy">
      <div>
        <b>${pad(i)}</b>
        <p class="fb-kicker">${s[lang].kicker}</p>
        <h3>${s[lang].name}</h3>
        <p>${s[lang].desc}</p>
      </div>
    </article>`).join('');
  const rail = $('#rail');
  rail.innerHTML = '';
  STAGES.forEach((s, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" data-i="${i}" aria-current="false"><b>${pad(i)}</b><span></span></button>`;
    rail.appendChild(li);
  });
  $('#stageTotal').textContent = pad(STAGES.length - 1);
  $('#strip').innerHTML = STAGES.map((s, i) => `
    <figure data-i="${i}">
      <img src="${IMG_SM(s.img)}" alt="" loading="lazy">
      <figcaption><b>${pad(i)}</b><span>${s[lang].name}</span></figcaption>
    </figure>`).join('');
}

function buildRange() {
  $('#rangeTable').innerHTML = RANGE.map((r, i) => `
    <div class="range-row">
      <b>${pad(i)}</b>
      <span class="range-name">${r[lang].name}</span>
      <span class="range-form">${r[lang].form}</span>
      <span class="range-spec">${r[lang].spec}</span>
    </div>`).join('');
}

function renderCopy() {
  STAGES.forEach((s, i) => {
    const btn = $(`#rail button[data-i="${i}"] span`);
    if (btn) btn.textContent = s[lang].name;
    const cap = $(`#strip figure[data-i="${i}"] figcaption span`);
    if (cap) cap.textContent = s[lang].name;
  });
  if (stageIndex >= 0) paintStage(stageIndex, true);
}

/* ---------------- stage painting ---------------- */

function paintStage(i, instant) {
  const s = STAGES[i];
  if (!s) return;
  stageIndex = i;
  $$('.stage-photo').forEach((f, k) => {
    const on = k === i;
    f.dataset.active = on ? 'true' : 'false';
    // lazy: give src to current + neighbours
    const img = f.querySelector('img');
    if (Math.abs(k - i) <= 1 && !img.getAttribute('src')) {
      img.src = matchMedia('(max-width:760px)').matches ? img.dataset.srcSm : img.dataset.src;
    }
  });
  const copy = $('.stage-copy');
  copy.dataset.swap = 'false';
  $('#stageNow').textContent = pad(i);
  $('#stageCount').textContent = pad(i);
  $('#stageKicker').textContent = s[lang].kicker;
  $('#stageTitle').textContent = s[lang].name;
  $('#stageDesc').textContent = s[lang].desc;
  $('#stageTemp').textContent = s[lang].temp;
  $$('#rail button').forEach(b => b.setAttribute('aria-current', +b.dataset.i === i ? 'true' : 'false'));
  $('#pin').dataset.stage = i;
  $$('#stageBg i').forEach(el => el.dataset.on = (+el.dataset.i === i) ? 'true' : 'false');
  $('#thumbIndex').textContent = pad(i);
  $('#thumbName').textContent = s[lang].name;
  buildBits(i);
  if (!instant) { void copy.offsetWidth; copy.dataset.swap = 'true'; }
  const pre = $('#stagePhotos figure[data-i="' + (i + 1) + '"] img');
  if (pre && !pre.getAttribute('src')) pre.src = pre.dataset.src;
}

/* ---------------- the strawberry ---------------- */

let targetP = 0;
let bitEls = [];
let berryApi = null;

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function buildBits(i) {
  const host = $('#berryBits');
  if (!host) return;
  const kinds = STAGE_BITS[i] || [];
  host.innerHTML = '';
  const rnd = mulberry32(9173 + i * 131);
  kinds.forEach((kind, k) => {
    const el = document.createElement('span');
    el.className = 'bit bit-' + kind;
    const size = kind === 'drop' ? 9 + rnd() * 21
      : kind === 'leaf' ? 22 + rnd() * 34
        : kind === 'ice' ? 16 + rnd() * 26
          : kind === 'fog' ? 70 + rnd() * 90
            : 6 + rnd() * 13;
    el.style.width = size.toFixed(1) + 'px';
    el.style.height = (kind === 'leaf' ? size * 0.9 : kind === 'drop' ? size * 1.3 : size).toFixed(1) + 'px';
    el.dataset.ang = ((k / kinds.length) * 360 + rnd() * 42 - 21).toFixed(1);
    el.dataset.rad = (0.34 + rnd() * 0.38).toFixed(3);
    el.dataset.depth = (0.3 + rnd() * 1.0).toFixed(2);
    el.dataset.phase = (rnd() * 6.283).toFixed(2);
    el.dataset.spin = (rnd() * 46 - 23).toFixed(1);
    el.dataset.on = 'false';
    host.appendChild(el);
  });
  bitEls = $$('.bit', host);
  if (berryApi) berryApi.reposition();
  requestAnimationFrame(() => {
    bitEls.forEach((el, k) => setTimeout(() => { el.dataset.on = 'true'; }, 40 + k * 35));
  });
}

function initBerry() {
  const journey = $('#journey');
  const scene = $('#berryScene');
  const berry = $('#berry');
  const shadow = $('#berryShadow');
  if (!scene || !berry || !journey) return;

  let raf = 0, live = false, t0 = performance.now(), R = 320;
  const cur = { p: 0 };

  const measureR = () => { R = Math.max(120, scene.clientHeight * 0.34); };
  measureR();
  addEventListener('resize', measureR);

  const place = t => {
    const p = cur.p;
    const d = p * 2 - 1;
    const ry = d * 17;
    const rx = -1.5 + Math.sin(t * 0.55) * 1.3;
    const rz = d * 7.5 + Math.sin(t * 0.34) * 1.8;
    const sc = 1 + 0.05 * Math.sin(Math.PI * p);
    const bob = Math.sin(t * 0.9) * 5;
    berry.style.transform = `translate3d(0,${bob.toFixed(2)}px,0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    if (shadow) shadow.style.transform = `translate(-50%,-40%) scaleX(${(1 - Math.abs(ry) / 70).toFixed(3)})`;

    for (let k = 0; k < bitEls.length; k++) {
      const el = bitEls[k];
      const a = (+el.dataset.ang) * Math.PI / 180;
      const rad = +el.dataset.rad, dep = +el.dataset.depth, ph = +el.dataset.phase;
      const x = Math.cos(a) * rad * R + d * dep * 26 + Math.sin(t * 0.5 + ph) * 9;
      const y = Math.sin(a) * rad * R * 0.95 + d * dep * 34 + Math.cos(t * 0.42 + ph * 1.3) * 11;
      const rot = (+el.dataset.spin) + Math.sin(t * 0.3 + ph) * 14;
      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px),calc(-50% + ${y.toFixed(1)}px),0) rotate(${rot.toFixed(1)}deg)`;
    }
  };

  const loop = now => {
    cur.p += (targetP - cur.p) * 0.085;
    place((now - t0) / 1000);
    raf = requestAnimationFrame(loop);
  };

  const start = () => {
    if (live) return;
    live = true; t0 = performance.now(); cur.p = targetP;
    place(0);
    raf = requestAnimationFrame(loop);
  };
  const stop = () => { if (!live) return; live = false; cancelAnimationFrame(raf); raf = 0; };

  new IntersectionObserver(es => {
    es.forEach(e => (e.isIntersecting ? start() : stop()));
  }, { rootMargin: '25% 0px' }).observe(journey);

  berryApi = { reposition: () => place((performance.now() - t0) / 1000) };
}

/* ---------------- journey scrub ---------------- */


const journey = $('#journey');
let journeyRange = 1;

function measure() {
  journeyRange = Math.max(1, journey.offsetHeight - innerHeight);
  const p = Math.min(1, Math.max(0, -journey.getBoundingClientRect().top / journeyRange));
  targetP = p;
  $('#stageBar').style.width = (p * 100).toFixed(2) + '%';
  if (!reduced) {
    const i = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length * 0.999));
    if (i !== stageIndex) paintStage(i, false);
  }
  const inJourney = journey.getBoundingClientRect().top < innerHeight * 0.5 && journey.getBoundingClientRect().bottom > innerHeight * 0.5;
  $('.site-header').dataset.hidden = inJourney ? 'true' : 'false';
}

function scrollToStage(i) {
  const y = journey.offsetTop + ((i + 0.5) / STAGES.length) * journeyRange;
  window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}

/* ---------------- drag to scrub ---------------- */

function initScrub() {
  const pin = $('#pin');
  let dragging = false, lastX = 0, lastY = 0, axis = null, velocity = 0, lastT = 0, raf = 0;
  const dir = () => 1;   // a leftward drag always moves forward, in both reading directions
  const factor = () => journeyRange / (STAGES.length * 260); // one stage ≈ 260px of drag

  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const glide = () => {
    if (Math.abs(velocity) < 0.4) return;
    window.scrollBy(0, velocity);
    velocity *= 0.93;
    raf = requestAnimationFrame(glide);
  };

  pin.addEventListener('pointerdown', e => {
    if (e.target.closest('button, a')) return;
    dragging = true; axis = null;
    lastX = e.clientX; lastY = e.clientY; lastT = performance.now(); velocity = 0;
    stop();
  });

  pin.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (!axis) axis = Math.abs(dx) > Math.abs(dy) + 2 ? 'x' : 'y';
    if (axis !== 'x') { lastX = e.clientX; lastY = e.clientY; return; }
    const now = performance.now();
    const dt = Math.max(now - lastT, 8);
    const step = -dx * dir() * factor();
    window.scrollBy(0, step);
    velocity = step * (16 / dt);
    lastX = e.clientX; lastY = e.clientY; lastT = now;
    if (e.pointerType !== 'touch') e.preventDefault();
  }, { passive: false });

  const end = () => {
    if (!dragging) return;
    dragging = false;
    if (Math.abs(velocity) > 1 && !reduced) { stop(); raf = requestAnimationFrame(glide); }
  };
  pin.addEventListener('pointerup', end);
  pin.addEventListener('pointercancel', end);
  pin.addEventListener('pointerleave', end);

  $$('#rail button').forEach(b => b.addEventListener('click', () => scrollToStage(+b.dataset.i)));
  $$('#strip figure').forEach(f => f.addEventListener('click', () => {
    scrollToStage(+f.dataset.i);
  }));
}

/* ---------------- strip drag ---------------- */

function initStrip() {
  const strip = $('#strip');
  let down = false, startX = 0, startLeft = 0, moved = 0;
  strip.addEventListener('pointerdown', e => {
    down = true; moved = 0; startX = e.clientX; startLeft = strip.scrollLeft;
    strip.dataset.dragging = 'true';
    strip.setPointerCapture?.(e.pointerId);
  });
  strip.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    const s = document.documentElement.dir === 'rtl' ? 1 : -1;
    strip.scrollLeft = startLeft + dx * s;
  });
  const up = () => { down = false; strip.dataset.dragging = 'false'; };
  strip.addEventListener('pointerup', up);
  strip.addEventListener('pointercancel', up);
  strip.addEventListener('click', e => { if (moved > 8) e.preventDefault(); }, true);
  strip.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (e.shiftKey) { strip.scrollLeft += e.deltaY; e.preventDefault(); }
  }, { passive: false });
}

/* ---------------- reveal, gauge, tilt, cursor, magnet ---------------- */

function initObservers() {
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.16 });
  $$('[data-reveal]').forEach(el => io.observe(el));

  const gauge = $('.gauge');
  if (gauge) {
    const go = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { gauge.dataset.on = 'true'; go.unobserve(gauge); } });
    }, { threshold: 0.4 });
    go.observe(gauge);
  }
}

function initTilt() {
  if (reduced || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const media = $('.hero-media');
  const img = $('.hero-img');
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    img.style.transform = `scale(1.08) translate3d(${(-cx * 14).toFixed(2)}px, ${(-cy * 10).toFixed(2)}px, 0)`;
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(loop); else raf = 0;
    if (raf) {} // keep loop alive while settling
  };
  media.addEventListener('pointermove', e => {
    const r = media.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width * 2 - 1;
    ty = (e.clientY - r.top) / r.height * 2 - 1;
    if (!raf) raf = requestAnimationFrame(loop);
  });
  media.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
}

function initCursor() {
  if (reduced || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const cur = $('#cursor');
  const dot = cur.querySelector('span');
  let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
  const loop = () => {
    cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
    cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.4 ? requestAnimationFrame(loop) : 0;
  };
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    cur.classList.add('is-on');
    if (!raf) raf = requestAnimationFrame(loop);
    const dragZone = e.target.closest('[data-drag], .strip, #pin');
    cur.classList.toggle('is-drag', !!dragZone);
    dot.dataset.label = dragZone?.dataset.dragLabel || (lang === 'ar' ? 'اسحب' : 'Drag');
  });
  addEventListener('pointerdown', () => cur.classList.add('is-down'));
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
}

function initMagnet() {
  if (reduced || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  $$('[data-magnet]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) / r.width;
      const dy = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.transform = `translate(${(dx * 9).toFixed(2)}px,${(dy * 6).toFixed(2)}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ---------------- keyboard ---------------- */

function initKeys() {
  addEventListener('keydown', e => {
    const r = journey.getBoundingClientRect();
    const visible = r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4;
    if (!visible || stageIndex < 0) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowLeft') { scrollToStage(Math.min(STAGES.length - 1, stageIndex + (document.documentElement.dir === 'rtl' ? 1 : -1))); }
    if (e.key === 'ArrowRight') { scrollToStage(Math.max(0, stageIndex - (document.documentElement.dir === 'rtl' ? 1 : -1))); }
  });
}

/* ---------------- hero 3D (off by default) ---------------- */

async function init3D() {
  const host = $('#hero3d');
  if (!ENABLE_3D || !host) return;
  host.hidden = false;
  const THREE = await import('./vendor/three.module.js');
  const { GLTFLoader } = await import('./vendor/loaders/GLTFLoader.js');
  const { KTX2Loader } = await import('./vendor/loaders/KTX2Loader.js');
  const { MeshoptDecoder } = await import('./vendor/libs/meshopt_decoder.module.js');
  const { RoomEnvironment } = await import('./vendor/environments/RoomEnvironment.js');

  const canvas = $('#hero3d-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.01, 50);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight('#ffe6c8', 3.2); key.position.set(-2.6, 3.4, 2.6); scene.add(key);
  const cold = new THREE.DirectionalLight('#9ec9ff', 3.6); cold.position.set(2.2, 1.6, -3.2); scene.add(cold);
  scene.add(new THREE.AmbientLight('#1b1f26', 1.1));

  const ktx2 = new KTX2Loader().setTranscoderPath('./vendor/libs/basis/').detectSupport(renderer);
  const gltf = await new Promise((res, rej) =>
    new GLTFLoader().setKTX2Loader(ktx2).setMeshoptDecoder(MeshoptDecoder).load('./models/strawberry.glb', res, undefined, rej));
  const root = gltf.scene;
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  root.position.sub(center);
  const H = size.y;
  const holder = new THREE.Group(); holder.add(root); scene.add(holder);
  const dist = (H / 2) / Math.tan((26 * Math.PI / 180) / 2) / 0.8;
  camera.position.set(0, H * 0.08, dist); camera.lookAt(0, 0, 0);

  let angle = 0.6, target = 0.6, vel = 0, dragging = false, lastX = 0, lastT = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; lastT = performance.now(); vel = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const now = performance.now();
    const d = (e.clientX - lastX) * 0.01;
    target += d;
    vel = d / Math.max((now - lastT) / 1000, 0.016);
    lastX = e.clientX; lastT = now;
  });
  const up = () => { dragging = false; };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  const resize = () => {
    const r = host.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  };
  resize(); addEventListener('resize', resize);

  const tick = () => {
    if (!dragging) { target += vel * 0.016; vel *= 0.94; target += (0.6 - target) * 0.0; }
    angle += (target - angle) * 0.12;
    holder.rotation.y = angle;
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };
  tick();
}

/* ---------------- form + boot ---------------- */

function initForm() {
  const form = $('#rfq');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const note = $('#rfqNote');
    note.dataset.sent = 'true';
    note.textContent = lang === 'ar' ? 'ديمو — مفيش أي حاجة اتبعتت فعلًا.' : 'Demo — nothing was actually sent.';
  });
}

function boot() {
  buildStages();
  buildRange();
  applyStatic();
  renderCopy();
  paintStage(0, true);
  if (!reduced) initBerry();
  initScrub();
  initStrip();
  initObservers();
  initTilt();
  initCursor();
  initMagnet();
  initKeys();
  initForm();
  if (ENABLE_3D) init3D().catch(err => console.warn('3D off:', err));

  $('#lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    applyStatic();
    buildRange();
    renderCopy();
    paintStage(Math.max(0, stageIndex), true);
  });

  addEventListener('scroll', measure, { passive: true });
  addEventListener('resize', () => { measure(); paintStage(Math.max(0, stageIndex), true); });
  measure();

  const veil = $('#veil');
  const hide = () => { veil.dataset.ready = 'true'; };
  if (document.readyState === 'complete') setTimeout(hide, 500);
  else addEventListener('load', () => setTimeout(hide, 450));
  setTimeout(hide, 2600); // never hold the page hostage
}

boot();
