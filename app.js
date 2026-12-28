// Fundación Por Una Sonrisa — ESM Controller (curso-web-javascript + ponytail + Vercel WIG)
// shortcut: single-language ES until full verified English copy exists, re-add with /en/ route when approved

const fmtCop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const fmtUsd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const FX_COP_PER_USD = 4000;

const heroVideo = document.getElementById('heroVideo');
const heroVideoToggle = document.getElementById('heroVideoToggle');
const heroPauseIcon = document.getElementById('heroPauseIcon');
const heroPlayIcon = document.getElementById('heroPlayIcon');
const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  document.documentElement.classList.contains('reduce-motion');

function setHeroPlaying(playing) {
  if (!heroVideo) return;
  if (playing) heroVideo.play().catch(() => {});
  else heroVideo.pause();
  heroVideoToggle?.setAttribute('aria-pressed', String(!playing));
  heroVideoToggle?.setAttribute('aria-label', playing ? 'Pausar video de portada' : 'Reproducir video de portada');
  if (heroPauseIcon) heroPauseIcon.hidden = !playing;
  if (heroPlayIcon) heroPlayIcon.hidden = playing;
}

// 1. Accessibility & Mobile Nav
const a11yToggle = document.getElementById('a11yToggle');
const a11yPanel = document.getElementById('a11yPanel');
a11yToggle?.addEventListener('click', () => {
  if (!a11yPanel) return;
  const open = a11yToggle.getAttribute('aria-expanded') === 'true';
  a11yToggle.setAttribute('aria-expanded', String(!open));
  a11yPanel.hidden = open;
});

document.querySelectorAll('[data-a11y-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const cls = btn.dataset.a11yToggle;
    const active = document.documentElement.classList.toggle(cls);
    document.querySelectorAll(`[data-a11y-toggle="${cls}"]`).forEach((b) => b.setAttribute('aria-pressed', String(active)));
    if (cls === 'reduce-motion' && active) setHeroPlaying(false);
  });
});

const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
menuToggle?.addEventListener('click', () => {
  if (!mobileNav) return;
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});
mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// 2. Hero 4-Scene Switcher + Native <dialog> Modal
const SCENES = [
  {
    webm: 'assets/videos/clip-comedor.webm',
    mp4: 'assets/videos/clip-comedor.mp4',
    poster: 'https://fporunasonrisa.org/wp-content/uploads/2023/07/banner-1.webp',
    posClass: 'hero-canvas__video--s0',
    title: '18\u00A0años en Bahía Málaga.',
    lead: '141\u00A0niños con alimentación diaria, educación, salud y hogar digno.'
  },
  {
    webm: 'assets/videos/clip-territorio.webm',
    mp4: 'assets/videos/clip-territorio.mp4',
    poster: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/banner3.webp',
    posClass: 'hero-canvas__video--s1',
    title: 'Familias que lideran el cambio.',
    lead: '4\u00A0comunidades del Pacífico trabajando juntas desde 2008.'
  },
  {
    webm: 'assets/videos/clip-brigada-medica.webm',
    mp4: 'assets/videos/clip-brigada-medica.mp4',
    poster: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/02-1.webp',
    posClass: 'hero-canvas__video--s2',
    title: 'Salud que cruza la bahía.',
    lead: '5\u00A0brigadas presenciales en lancha y telemedicina todo el año.'
  },
  {
    webm: 'assets/videos/clip-viviendas.webm',
    mp4: 'assets/videos/clip-viviendas.mp4',
    poster: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/03.webp',
    posClass: 'hero-canvas__video--s3',
    title: '8\u00A0de 75\u00A0hogares seguros.',
    lead: 'Transformamos madera húmeda y tierra en viviendas dignas.'
  }
];

const heroStage = document.getElementById('heroStage');
const heroTitle = document.getElementById('hero-heading');
const heroLead = document.getElementById('heroSceneLead');
const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));
const storyBars = Array.from(document.querySelectorAll('.story-bar'));
let activeScene = 0;
let sceneTimer = null;

function switchScene(idx, swapVideo = true) {
  const s = SCENES[idx];
  if (!s) return;
  activeScene = idx;
  if (heroTitle) heroTitle.textContent = s.title;
  if (heroLead) heroLead.textContent = s.lead;

  [chapterBtns, storyBars].forEach((group) => {
    group.forEach((b, i) => {
      b.classList.remove('is-active', 'is-done');
      void b.offsetWidth;
      if (i < idx) b.classList.add('is-done');
      if (i === idx) b.classList.add('is-active');
      if (b.getAttribute('role') === 'tab') b.setAttribute('aria-selected', String(i === idx));
    });
  });

  if (swapVideo && heroVideo) {
    const wasPaused = heroVideo.paused;
    heroVideo.style.opacity = '0.35';
    heroVideo.className = `hero-canvas__video ${s.posClass}`;
    heroVideo.poster = s.poster;
    const sources = heroVideo.querySelectorAll('source');
    if (sources[0]) sources[0].src = s.webm;
    if (sources[1]) sources[1].src = s.mp4;
    heroVideo.load();
    if (!wasPaused && !reducedMotion()) heroVideo.play().catch(() => {});
    requestAnimationFrame(() => { heroVideo.style.opacity = '1'; });
  }
}

function startRotation() {
  clearInterval(sceneTimer);
  if (reducedMotion()) return;
  sceneTimer = setInterval(() => {
    if (heroVideo && !heroVideo.paused) switchScene((activeScene + 1) % SCENES.length, true);
  }, 6000);
}

document.querySelectorAll('[data-scene]').forEach((b) => {
  b.addEventListener('click', () => {
    switchScene(Number(b.dataset.scene), true);
    startRotation();
  });
});

// Touch swipe left/right on Mobile Cinema Hero (Stories UX)
if (heroStage) {
  let touchX = 0;
  let touchY = 0;
  heroStage.addEventListener('touchstart', (e) => {
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  heroStage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const next = dx < 0 ? (activeScene + 1) % SCENES.length : (activeScene - 1 + SCENES.length) % SCENES.length;
      switchScene(next, true);
      startRotation();
    }
  }, { passive: true });
}

heroVideoToggle?.addEventListener('click', () => {
  if (!heroVideo) return;
  const willPlay = heroVideo.paused;
  setHeroPlaying(willPlay);
  if (willPlay) startRotation();
  else clearInterval(sceneTimer);
});

if (heroVideo) {
  if (reducedMotion()) setHeroPlaying(false);
  else { setHeroPlaying(true); startRotation(); }
  switchScene(0, false);
}

const cinemaDialog = document.getElementById('cinemaDialog');
const modalVideo = document.getElementById('modalVideo');
const modalTrack = document.getElementById('modalTrack');
const cinemaDialogTitle = document.getElementById('cinemaDialogTitle');
const CLIPS = {
  general: {
    title: 'Documental en terreno · Bahía Málaga',
    webm: 'assets/videos/hero-bahia-malaga.webm',
    mp4: 'assets/videos/hero-bahia-malaga.mp4',
    poster: 'https://fporunasonrisa.org/wp-content/uploads/2023/07/banner-1.webp',
    vtt: 'assets/videos/hero-es.vtt'
  },
  viviendas: {
    title: 'Viviendas Dignas · Un techo firme en comunidad',
    webm: 'assets/videos/clip-viviendas.webm',
    mp4: 'assets/videos/clip-viviendas.mp4',
    poster: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/03.webp',
    vtt: 'assets/videos/viviendas-es.vtt'
  },
  medica: {
    title: 'Misión Médica · Salud que cruza la bahía en lancha',
    webm: 'assets/videos/clip-brigada-medica.webm',
    mp4: 'assets/videos/clip-brigada-medica.mp4',
    poster: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/02-1.webp',
    vtt: 'assets/videos/medica-es.vtt'
  }
};

function wireBackdropClose(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
  const outside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let downOut = false;
  dialog.addEventListener('pointerdown', (e) => { downOut = outside(e); });
  dialog.addEventListener('pointerup', (e) => { if (downOut && outside(e)) dialog.close(); });
}

function loadModalClip(key, autoplay = true) {
  const clip = CLIPS[key] || CLIPS.general;
  if (cinemaDialogTitle) cinemaDialogTitle.textContent = clip.title;
  document.querySelectorAll('.playlist-chip').forEach((b) => b.classList.toggle('is-active', b.dataset.clip === key));
  if (!modalVideo) return;
  modalVideo.poster = clip.poster;
  const sources = modalVideo.querySelectorAll('source');
  if (sources[0]) sources[0].src = clip.webm;
  if (sources[1]) sources[1].src = clip.mp4;
  if (modalTrack) modalTrack.src = clip.vtt;
  modalVideo.load();
  if (autoplay) modalVideo.play().catch(() => {});
}

function openCinemaWith(key) {
  if (!cinemaDialog) return;
  heroVideo?.pause();
  clearInterval(sceneTimer);
  loadModalClip(key, true);
  if (!cinemaDialog.open) cinemaDialog.showModal();
}

document.getElementById('openCinemaModal')?.addEventListener('click', () => openCinemaWith('general'));
document.querySelectorAll('[data-open-clip]').forEach((b) => b.addEventListener('click', () => openCinemaWith(b.dataset.openClip)));
document.querySelectorAll('.playlist-chip').forEach((b) => b.addEventListener('click', () => loadModalClip(b.dataset.clip, true)));

cinemaDialog?.addEventListener('close', () => {
  cinemaDialog.returnValue = '';
  modalVideo?.pause();
  if (!reducedMotion()) { setHeroPlaying(true); startRotation(); }
});
wireBackdropClose(cinemaDialog);

// Editorial Lightbox <dialog> for documentary photos & obra log
const lightboxDialog = document.getElementById('lightboxDialog');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxMeta = document.getElementById('lightboxMeta');
const lightboxDesc = document.getElementById('lightboxDesc');
document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!lightboxDialog || !lightboxImg) return;
    lightboxImg.src = btn.dataset.lightboxSrc;
    lightboxImg.alt = btn.dataset.lightboxTitle || 'Evidencia en terreno';
    if (lightboxTitle) lightboxTitle.textContent = btn.dataset.lightboxTitle || '';
    if (lightboxMeta) lightboxMeta.textContent = btn.dataset.lightboxMeta || '';
    if (lightboxDesc) lightboxDesc.textContent = btn.dataset.lightboxDesc || '';
    lightboxDialog.showModal();
  });
});
wireBackdropClose(lightboxDialog);

// 3. Count-Up Architectural Figures
const strip = document.getElementById('impactStrip');
if (strip && !reducedMotion() && 'IntersectionObserver' in window) {
  let done = false;
  const io = new IntersectionObserver((entries) => {
    if (done || !entries[0].isIntersecting) return;
    done = true;
    io.disconnect();
    strip.querySelectorAll('.count-num').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 800);
        el.textContent = `${prefix}${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.35 });
  io.observe(strip);
}

// 4. Before / After Slider + Auto-Glide Entrance + Mobile Quick Buttons
const compareWrap = document.getElementById('compareWrap');
const compareRange = document.getElementById('compareRange');
const compareBefore = document.getElementById('compareBefore');
const compareDivider = document.getElementById('compareDivider');
const quickPills = Array.from(document.querySelectorAll('[data-compare-set]'));
let userTouchedCompare = false;

function setCompare(val) {
  const pct = Math.max(5, Math.min(95, Number(val)));
  if (compareBefore) compareBefore.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
  if (compareDivider) compareDivider.style.left = `${pct}%`;
  if (compareRange) compareRange.value = String(pct);
  quickPills.forEach((b) => b.classList.toggle('is-active', Math.abs(Number(b.dataset.compareSet) - pct) <= 14));
}
compareRange?.addEventListener('input', (e) => { userTouchedCompare = true; setCompare(e.target.value); });
quickPills.forEach((b) => b.addEventListener('click', () => { userTouchedCompare = true; setCompare(b.dataset.compareSet); }));
if (compareRange) setCompare(50);

// Gentle one-time kinetic glide when Viviendas enters view so the transformation feels alive
if (compareWrap && !reducedMotion() && 'IntersectionObserver' in window) {
  let glided = false;
  const cmpIo = new IntersectionObserver((entries) => {
    if (glided || userTouchedCompare || !entries[0].isIntersecting) return;
    glided = true;
    cmpIo.disconnect();
    const t0 = performance.now();
    const glide = (now) => {
      if (userTouchedCompare) return;
      const p = Math.min(1, (now - t0) / 1600);
      const val = 50 + Math.sin(p * Math.PI * 2) * 24 * (1 - p * 0.25);
      setCompare(p >= 1 ? 50 : val);
      if (p < 1) requestAnimationFrame(glide);
    };
    requestAnimationFrame(glide);
  }, { threshold: 0.45 });
  cmpIo.observe(compareWrap);
}

// 5. Territory Atlas (Visual Dispatch Card + URL param sync)
const COMMUNITIES = {
  sierpe: {
    title: 'La Sierpe · Comedor en ladrillo',
    desc: 'Primer comedor levantado en madera (2016) y reconstruido en ladrillo y cerámica (2021).',
    img: 'https://fporunasonrisa.org/wp-content/uploads/2023/07/ayuda1.jpg',
    alt: 'Desembarco en lancha Correo La Sierpe 2 en Bahía Málaga',
    list: []
  },
  miramar: {
    title: 'Miramar · Desayunos en la bahía',
    desc: 'Comedor escolar abierto el 4 de octubre de 2022 junto a madres y docentes locales.',
    img: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/banner5.webp',
    alt: 'Estudiantes en el comedor escolar de Miramar',
    list: []
  },
  plata: {
    title: 'La Plata · Brigadas y botiquín',
    desc: 'Jornadas médicas con la Armada Nacional, telemedicina y botiquín mensual.',
    img: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/04-1.webp',
    alt: 'Atención médica preventiva en Bahía Málaga',
    list: []
  },
  mangana: {
    title: 'Mangaña · Becas y permanencia',
    desc: 'Becas académicas, uniformes, útiles y trabajo colectivo liderado por las familias.',
    img: 'https://fporunasonrisa.org/wp-content/uploads/2024/01/banner7.webp',
    alt: 'Familias y niños de Mangaña en jornada educativa',
    list: []
  }
};

function renderListItems(ul, items) {
  if (!ul) return;
  const nodes = items.map((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  });
  ul.replaceChildren(...nodes);
}

function replayFade(el) {
  if (!el || reducedMotion()) return;
  el.classList.remove('is-entering');
  void el.offsetWidth;
  el.classList.add('is-entering');
}

function selectCommunity(key, syncUrl = true) {
  const c = COMMUNITIES[key];
  const img = document.getElementById('commImg');
  if (!c || !img) return;
  img.src = c.img;
  img.alt = c.alt;
  const titleEl = document.getElementById('commTitle');
  const descEl = document.getElementById('commDesc');
  if (titleEl) titleEl.textContent = c.title;
  if (descEl) descEl.textContent = c.desc;
  renderListItems(document.getElementById('commHighlights'), c.list);
  replayFade(document.getElementById('dispatchCard'));

  document.querySelectorAll('.map-pin').forEach((p) => {
    const a = p.dataset.community === key;
    p.classList.toggle('is-active', a);
    p.setAttribute('aria-pressed', String(a));
  });
  document.querySelectorAll('.comm-tab').forEach((t) => {
    const a = t.dataset.community === key;
    t.classList.toggle('is-active', a);
    t.setAttribute('aria-selected', String(a));
  });
  if (syncUrl) {
    const u = new URL(location.href);
    u.searchParams.set('comunidad', key);
    history.replaceState(null, '', u);
  }
}

document.querySelectorAll('[data-community]').forEach((b) => b.addEventListener('click', () => selectCommunity(b.dataset.community)));

// 6. Participation Hub (URL state sync + Intl.NumberFormat + Safe DOM)
function openHubTab(id, syncUrl = true) {
  document.querySelectorAll('.hub-tab').forEach((tab) => {
    const a = tab.dataset.hub === id;
    tab.classList.toggle('is-active', a);
    tab.setAttribute('aria-selected', String(a));
  });
  document.querySelectorAll('.hub-panel').forEach((panel) => {
    const show = panel.id === `panel-${id}`;
    panel.hidden = !show;
    if (show) replayFade(panel);
  });
  if (syncUrl) {
    const u = new URL(location.href);
    u.searchParams.set('tab', id);
    history.replaceState(null, '', u);
  }
}

document.querySelectorAll('.hub-tab').forEach((t) => t.addEventListener('click', () => openHubTab(t.dataset.hub)));
document.querySelectorAll('[data-jump-tab]').forEach((a) => a.addEventListener('click', () => openHubTab(a.dataset.jumpTab)));

const spTaxCert = document.getElementById('spTaxCert');
const taxFields = document.getElementById('taxFields');
const spDocNum = document.getElementById('spDocNum');
spTaxCert?.addEventListener('change', () => {
  if (taxFields) taxFields.hidden = !spTaxCert.checked;
  if (spDocNum) {
    spDocNum.required = spTaxCert.checked;
    if (!spTaxCert.checked) {
      spDocNum.classList.remove('user-invalid-fallback');
      syncAria(spDocNum, false);
    }
  }
});

let simCop = 100000;
let simCurrency = 'COP';
let simFreq = 'mensual';
let simDest = 'fondo';

const DESTINATIONS = {
  fondo: { label: 'Fondo Común (141 niños)' },
  vivienda: { label: 'Vivienda #9 de 75' },
  medica: { label: 'Próxima Brigada Médica' }
};

const donationSlider = document.getElementById('donationSlider');
const donationDisplay = document.getElementById('donationDisplay');
const taxEstimate = document.getElementById('taxEstimate');
const impactList = document.getElementById('impactList');
const paymentMethodNote = document.getElementById('paymentMethodNote');
const sponsorSubmitBtn = document.getElementById('sponsorSubmitBtn');
const amountChips = Array.from(document.querySelectorAll('.amount-chip'));
const destChips = Array.from(document.querySelectorAll('[data-dest]'));

function formatMoney(cop) {
  return simCurrency === 'USD'
    ? `≈ ${fmtUsd.format(Math.max(12, Math.round(cop / FX_COP_PER_USD)))} USD`
    : `${fmtCop.format(cop)} COP`;
}

function renderTaxEstimate() {
  if (!taxEstimate) return;
  const baseCop = simFreq === 'mensual' ? simCop * 12 : simCop;
  const benefitCop = Math.round(baseCop * 0.25);
  const period = simFreq === 'mensual' ? '/año' : '';
  const lead = document.createTextNode('Descuento tributario orientativo (Art.\u00A0257\u00A0E.T.): hasta ');
  const strong = document.createElement('strong');
  strong.textContent = `${fmtCop.format(benefitCop)} COP${period}`;
  const tail = document.createTextNode(' en renta (25\u00A0%, sujeto a tope legal y vigencia RTE).');
  taxEstimate.replaceChildren(lead, strong, tail);
}

function renderDonationState() {
  if (!donationDisplay || !sponsorSubmitBtn || !impactList || !paymentMethodNote) return;
  const copLabel = `${fmtCop.format(simCop)} COP`;
  const freqSuffix = simFreq === 'mensual' ? '/mes' : '';
  donationDisplay.textContent = simCurrency === 'USD'
    ? `${formatMoney(simCop)} (${copLabel}${simFreq === 'mensual' ? ' / mes' : ''})`
    : `${copLabel}${simFreq === 'mensual' ? ' / mes' : ' · única vez'}`;
  sponsorSubmitBtn.textContent = simCurrency === 'USD'
    ? `Donar ${copLabel}${freqSuffix} (${formatMoney(simCop)}) con Wompi`
    : `Donar ${copLabel}${freqSuffix} con Wompi`;

  renderTaxEstimate();

  amountChips.forEach((chip) => {
    const val = Number(chip.dataset.cop);
    chip.textContent = simCurrency === 'USD'
      ? `≈ ${fmtUsd.format(Math.round(val / FX_COP_PER_USD))}`
      : fmtCop.format(val);
    chip.classList.toggle('is-active', val === simCop);
  });

  destChips.forEach((btn) => {
    const active = btn.dataset.dest === simDest;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const part = (v) => (simCurrency === 'USD' ? `≈ ${fmtUsd.format(Math.max(1, Math.round(v / FX_COP_PER_USD)))}` : fmtCop.format(v));
  if (simDest === 'vivienda') {
    renderListItems(impactList, [
      `${part(simCop)} asignados al avance de la Vivienda #9 de 75 en Bahía Málaga`,
      'Materiales de obra (ladrillo, cemento, cerámica y cubierta) trasladados en lancha',
      'Co-construcción directa con mano de obra comunitaria y seguimiento técnico'
    ]);
  } else if (simDest === 'medica') {
    renderListItems(impactList, [
      `${part(simCop)} destinados a la próxima brigada de Misión Médica en Bahía Málaga`,
      'Reposición mensual de botiquines comunitarios y medicamentos esenciales',
      'Soporte a consultas virtuales con especialistas voluntarios de Cali y Bogotá'
    ]);
  } else {
    // Proportional Fondo Común split (sums strictly to 100% of simCop; zero double-counting)
    const foodCop = Math.round(simCop * 0.45);
    const eduCop = Math.round(simCop * 0.20);
    const restCop = simCop - foodCop - eduCop;
    renderListItems(impactList, [
      `${part(foodCop)} orientados a alimentación escolar diaria (L–V en La Sierpe y Miramar)`,
      `${part(eduCop)} para becas, uniformes, útiles escolares y portátiles`,
      `${part(restCop)} entre Misión Médica, Viviendas Dignas y Escuela Dominical`
    ]);
  }

  const usdNote = simCurrency === 'USD' ? ' El cobro con tarjeta internacional se liquida en COP vía Wompi.' : '';
  paymentMethodNote.textContent = simFreq === 'mensual'
    ? `Recurrencia mensual vía Tarjeta, Nequi o Daviplata (Wompi), sin permanencia. PSE aplica para aporte único.${usdNote}`
    : `Aporte único por PSE, Botón Bancolombia, Nequi, Daviplata o Tarjetas vía Wompi.${usdNote}`;
}

donationSlider?.addEventListener('input', (e) => { simCop = Number(e.target.value); renderDonationState(); });
amountChips.forEach((c) => c.addEventListener('click', () => {
  simCop = Number(c.dataset.cop);
  if (donationSlider) donationSlider.value = String(simCop);
  renderDonationState();
}));
destChips.forEach((btn) => btn.addEventListener('click', () => {
  simDest = btn.dataset.dest;
  const u = new URL(location.href);
  u.searchParams.set('destino', simDest);
  history.replaceState(null, '', u);
  renderDonationState();
}));
document.getElementById('printBriefBtn')?.addEventListener('click', () => window.print());
document.querySelectorAll('[data-freq]').forEach((btn) => btn.addEventListener('click', () => {
  simFreq = btn.dataset.freq;
  document.querySelectorAll('[data-freq]').forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
  renderDonationState();
}));
document.querySelectorAll('[data-currency]').forEach((btn) => btn.addEventListener('click', () => {
  simCurrency = btn.dataset.currency;
  document.querySelectorAll('[data-currency]').forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
  renderDonationState();
}));
renderDonationState();

// Restore URL deep-linked state (?tab=...&comunidad=...&destino=...)
const params = new URLSearchParams(location.search);
if (params.get('comunidad') && COMMUNITIES[params.get('comunidad')]) selectCommunity(params.get('comunidad'), false);
if (['apadrinar', 'voluntariado', 'empresas'].includes(params.get('tab'))) openHubTab(params.get('tab'), false);
if (params.get('destino') && DESTINATIONS[params.get('destino')]) {
  simDest = params.get('destino');
  renderDonationState();
}

// 7. Accessible Form Validation (:user-invalid + ARIA Sync)
const announcer = document.getElementById('a11yAnnouncer');
let announceTimer;
const flagged = new WeakSet();

function linkError(el, shown) {
  const errorId = el.dataset?.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
}

function syncAria(el, announce = false) {
  if (!el?.matches?.('input, select, textarea')) return;
  const invalid = CSS.supports('selector(:user-invalid)') ? el.matches(':user-invalid') : el.classList.contains('user-invalid-fallback');
  if (invalid) {
    el.setAttribute('aria-invalid', 'true');
    linkError(el, true);
    flagged.add(el);
    if (announce && announcer && el.dataset.error) {
      const msg = document.getElementById(el.dataset.error)?.textContent?.trim();
      if (msg) { clearTimeout(announceTimer); announceTimer = setTimeout(() => { announcer.textContent = msg; }, 350); }
    }
  } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
    el.setAttribute('aria-invalid', 'false');
    linkError(el, false);
    flagged.delete(el);
  }
}

document.querySelectorAll('input, select, textarea').forEach((el) => el.setAttribute('aria-invalid', 'false'));
document.addEventListener('blur', (e) => syncAria(e.target, true), true);
document.addEventListener('input', (e) => { if (e.target.hasAttribute?.('aria-invalid')) syncAria(e.target); });
document.addEventListener('change', (e) => syncAria(e.target, true), true);

function renderFeedback(fb, message, actionLink) {
  fb.hidden = false;
  fb.classList.remove('is-error');
  const p = document.createElement('p');
  p.textContent = message;
  const nodes = [p];
  if (actionLink) {
    const a = document.createElement('a');
    a.href = actionLink.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = actionLink.label;
    nodes.push(a);
  }
  fb.replaceChildren(...nodes);
}

function wireForm(formId, feedbackId, buildResult) {
  const form = document.getElementById(formId);
  const fb = document.getElementById(feedbackId);
  if (!form || !fb) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      const bad = Array.from(form.querySelectorAll(':invalid'));
      bad.forEach((f) => { f.classList.add('user-invalid-fallback'); syncAria(f, false); });
      fb.hidden = false;
      fb.classList.add('is-error');
      fb.textContent = 'Completa los campos marcados antes de enviar.';
      bad[0]?.focus();
      return;
    }
    const { message, actionLink } = buildResult(form);
    renderFeedback(fb, message, actionLink);
    form.reset();
    if (taxFields) taxFields.hidden = true;
    if (spDocNum) spDocNum.required = false;
    form.querySelectorAll('input, select').forEach((f) => { f.classList.remove('user-invalid-fallback'); syncAria(f, false); });
  });
}

// shortcut: static preview routes leads to official WhatsApp links until Wompi checkout & form endpoint are deployed
wireForm('sponsorForm', 'sponsorFeedback', () => {
  const cert = spTaxCert?.checked ? ' con Certificado de Donación (Art. 257 E.T.).' : '.';
  const freqLabel = simFreq === 'mensual' ? 'mensual' : 'única vez';
  const destLabel = DESTINATIONS[simDest]?.label || 'Fondo Común';
  const amountLabel = simCurrency === 'USD' ? `${fmtCop.format(simCop)} COP (${formatMoney(simCop)})` : `${fmtCop.format(simCop)} COP`;
  return {
    message: `Vista previa local: aquí se abrirá Wompi por ${amountLabel} (${freqLabel}, ${destLabel})${cert} Si deseas aportar hoy mismo, hazlo por WhatsApp:`,
    actionLink: { href: 'https://wa.link/n3vdrg', label: 'Continuar aporte por WhatsApp oficial →' }
  };
});
wireForm('volunteerForm', 'volunteerFeedback', () => ({
  message: 'Vista previa local: los datos son válidos. Mientras conectamos el correo institucional en producción, confirma tu postulación por WhatsApp:',
  actionLink: { href: 'https://wa.link/sz1nx1', label: 'Enviar postulación por WhatsApp institucional →' }
}));
wireForm('corpForm', 'corpFeedback', () => ({
  message: 'Vista previa local: los datos son válidos. Mientras activamos el envío automático en producción, solicita el portafolio por WhatsApp:',
  actionLink: { href: 'https://wa.link/sz1nx1', label: 'Escribir a WhatsApp institucional →' }
}));
