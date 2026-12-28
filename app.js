// Fundación Por Una Sonrisa — ESM Controller v10

const fmtCop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const fmtUsdNum = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const fmtUsdSpaced = (usd) => `$\u00A0${fmtUsdNum.format(usd)}`;
const FX_COP_PER_USD = 4000;

const FONDO_FRENTES = [
  'Alimentación escolar diaria',
  'Útiles, uniformes, becas y portátiles',
  'Misión Médica y telemedicina',
  'Aulas, comedor y Viviendas Dignas',
  'Escuela Dominical'
];

// TODO(fundación): reemplazar null por porcentajes auditados del cierre contable (suman 100).
const FONDO_AUDITADO_PCT = null;

// TODO(fundación): reemplazar null por costos unitarios verificados y documentados.
const COSTOS_UNITARIOS = {
  diaAlimentacion: null,
  kitEscolar: null,
  etapaVivienda: null
};

function buildEquivalents(cop) {
  const out = [];
  if (Number.isFinite(COSTOS_UNITARIOS.diaAlimentacion) && COSTOS_UNITARIOS.diaAlimentacion > 0) {
    out.push(`${Math.floor(cop / COSTOS_UNITARIOS.diaAlimentacion)} días de alimentación escolar`);
  }
  if (Number.isFinite(COSTOS_UNITARIOS.kitEscolar) && COSTOS_UNITARIOS.kitEscolar > 0) {
    out.push(`${Math.floor(cop / COSTOS_UNITARIOS.kitEscolar)} kits escolares`);
  }
  if (Number.isFinite(COSTOS_UNITARIOS.etapaVivienda) && COSTOS_UNITARIOS.etapaVivienda > 0) {
    out.push(`${Math.floor(cop / COSTOS_UNITARIOS.etapaVivienda)} etapas de vivienda`);
  }
  return out;
}

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  document.documentElement.classList.contains('reduce-motion');

function replayFade(el) {
  if (!el || reducedMotion()) return;
  el.classList.remove('is-entering');
  void el.offsetWidth;
  el.classList.add('is-entering');
}

function renderListItems(ul, items) {
  if (!ul) return;
  ul.replaceChildren(...items.map((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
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
    if (cls === 'reduce-motion' && active) setHeroAutoplay(false);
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
mobileNav?.querySelectorAll('a, button.mobile-search-btn').forEach((el) => {
  el.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// 2. Hero 3-scene selector
const HERO_SCENES = [
  {
    src: 'assets/images/banner-1.webp',
    alt: 'Tres niños sonriendo alrededor de la mesa amarilla del comedor escolar en Bahía Málaga',
    caption: 'Comedor escolar en Bahía Málaga'
  },
  {
    src: 'assets/images/ayuda2.jpg',
    alt: 'Albañil instalando piso cerámico junto a un muro en ladrillo en Bahía Málaga',
    caption: 'Obra comunitaria de Viviendas Dignas'
  },
  {
    src: 'assets/images/04-1.webp',
    alt: 'Voluntaria de salud midiendo a un niño durante una jornada médica en Bahía Málaga',
    caption: 'Brigada de Misión Médica en Bahía Málaga'
  }
];
const heroPhoto = document.getElementById('heroPhoto');
const heroCaption = document.getElementById('heroCaption');
const heroSceneBtns = Array.from(document.querySelectorAll('[data-hero-scene]'));
const heroPauseBtn = document.getElementById('heroPauseBtn');
let heroIdx = 0;
let heroTimer = null;
let heroPaused = false;

function showHeroScene(idx) {
  const s = HERO_SCENES[idx];
  if (!s || !heroPhoto) return;
  heroIdx = idx;
  heroPhoto.src = s.src;
  heroPhoto.alt = s.alt;
  if (heroCaption) heroCaption.textContent = s.caption;
  heroSceneBtns.forEach((b) => {
    const active = Number(b.dataset.heroScene) === idx;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  replayFade(heroPhoto);
}

function setHeroAutoplay(run) {
  clearInterval(heroTimer);
  heroPaused = !run;
  if (heroPauseBtn) {
    heroPauseBtn.setAttribute('aria-pressed', String(heroPaused));
    heroPauseBtn.setAttribute('aria-label', heroPaused ? 'Reanudar cambio automático de escenas' : 'Pausar cambio automático de escenas');
    heroPauseBtn.textContent = heroPaused ? '▶' : '❚❚';
  }
  if (run && !reducedMotion() && heroPhoto) {
    heroTimer = setInterval(() => showHeroScene((heroIdx + 1) % HERO_SCENES.length), 6500);
  }
}

heroSceneBtns.forEach((b) => b.addEventListener('click', () => {
  showHeroScene(Number(b.dataset.heroScene));
  if (!heroPaused) setHeroAutoplay(true);
}));
heroPauseBtn?.addEventListener('click', () => setHeroAutoplay(heroPaused));
if (heroPhoto) {
  setHeroAutoplay(!reducedMotion());
  let touchX = 0;
  let touchY = 0;
  heroPhoto.addEventListener('touchstart', (e) => {
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  heroPhoto.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const next = dx < 0 ? (heroIdx + 1) % HERO_SCENES.length : (heroIdx - 1 + HERO_SCENES.length) % HERO_SCENES.length;
      showHeroScene(next);
      if (!heroPaused) setHeroAutoplay(true);
    }
  }, { passive: true });
}

// 3. Modals (Video + Clean Lightbox + Ctrl+K Search) with focus return
const cinemaDialog = document.getElementById('cinemaDialog');
const modalVideo = document.getElementById('modalVideo');
const modalTrack = document.getElementById('modalTrack');
const cinemaDialogTitle = document.getElementById('cinemaDialogTitle');
const CLIPS = {
  general: {
    title: 'Video en terreno · Bahía Málaga (0:12)',
    webm: 'assets/videos/hero-bahia-malaga.webm',
    mp4: 'assets/videos/hero-bahia-malaga.mp4',
    poster: 'assets/images/banner-1.webp',
    vtt: 'assets/videos/hero-es.vtt'
  },
  viviendas: {
    title: 'Territorio y comunidad (0:06)',
    webm: 'assets/videos/clip-viviendas.webm',
    mp4: 'assets/videos/clip-viviendas.mp4',
    poster: 'assets/images/03.webp',
    vtt: 'assets/videos/viviendas-es.vtt'
  },
  medica: {
    title: 'Salud que cruza en lancha (0:06)',
    webm: 'assets/videos/clip-brigada-medica.webm',
    mp4: 'assets/videos/clip-brigada-medica.mp4',
    poster: 'assets/images/02-1.webp',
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
  document.querySelectorAll('.cinema-playlist [data-clip]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.clip === key);
  });
  if (!modalVideo) return;
  modalVideo.poster = clip.poster;
  const sources = modalVideo.querySelectorAll('source');
  if (sources[0]) sources[0].src = clip.webm;
  if (sources[1]) sources[1].src = clip.mp4;
  if (modalTrack) modalTrack.src = clip.vtt;
  modalVideo.load();
  if (autoplay) modalVideo.play().catch(() => {});
}

let lastCinemaTrigger = null;
function openCinemaWith(key, trigger = null) {
  if (!cinemaDialog) return;
  lastCinemaTrigger = trigger || document.activeElement;
  loadModalClip(key, true);
  if (!cinemaDialog.open) cinemaDialog.showModal();
}

document.getElementById('openCinemaModal')?.addEventListener('click', (e) => openCinemaWith('general', e.currentTarget));
document.querySelectorAll('[data-open-clip]').forEach((b) => b.addEventListener('click', (e) => openCinemaWith(b.dataset.openClip, e.currentTarget)));
document.querySelectorAll('.cinema-playlist [data-clip]').forEach((b) => b.addEventListener('click', () => loadModalClip(b.dataset.clip, true)));
cinemaDialog?.addEventListener('close', () => {
  cinemaDialog.returnValue = '';
  modalVideo?.pause();
  lastCinemaTrigger?.focus?.();
  lastCinemaTrigger = null;
});
wireBackdropClose(cinemaDialog);

const lightboxDialog = document.getElementById('lightboxDialog');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxDesc = document.getElementById('lightboxDesc');
let lastLightboxTrigger = null;
document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!lightboxDialog || !lightboxImg) return;
    lastLightboxTrigger = btn;
    lightboxImg.src = btn.dataset.lightboxSrc;
    lightboxImg.alt = btn.dataset.lightboxDesc || 'Fotografía en terreno';
    if (lightboxDesc) lightboxDesc.textContent = btn.dataset.lightboxDesc || '';
    lightboxDialog.showModal();
  });
});
lightboxDialog?.addEventListener('close', () => {
  lastLightboxTrigger?.focus?.();
  lastLightboxTrigger = null;
});
wireBackdropClose(lightboxDialog);

// Quick Search (Ctrl/Cmd + K) with instant zero-reload same-page navigation
const SEARCH_INDEX = [
  { label: 'Alimentación diaria (La Sierpe y Miramar)', group: 'Programa', href: 'index.html#programas', program: 0, keywords: 'comedor comida desayuno almuerzo' },
  { label: 'Salud y Misión Médica', group: 'Programa', href: 'index.html#programas', program: 1, keywords: 'medico brigada telemedicina armada' },
  { label: 'Educación y Escuela Dominical', group: 'Programa', href: 'index.html#programas', program: 2, keywords: 'utiles becas portatiles domingo' },
  { label: 'Viviendas Dignas (8 / 75 · Vivienda #9)', group: 'Programa', href: 'index.html#viviendas', keywords: 'casa hogar ladrillo alba cecilia' },
  { label: 'La Sierpe', group: 'Comunidad', href: 'index.html?comunidad=sierpe#territorio', community: 'sierpe', keywords: 'bahia malaga comedor 2016 2021' },
  { label: 'Miramar', group: 'Comunidad', href: 'index.html?comunidad=miramar#territorio', community: 'miramar', keywords: 'bahia malaga comedor 2022' },
  { label: 'La Plata', group: 'Comunidad', href: 'index.html?comunidad=plata#territorio', community: 'plata', keywords: 'bahia malaga salud botiquin' },
  { label: 'Mangaña', group: 'Comunidad', href: 'index.html?comunidad=mangana#territorio', community: 'mangana', keywords: 'bahia malaga becas educacion' },
  { label: 'Apadrinar Fondo Común ($ 100.000 COP)', group: 'Aporte', href: 'sumate.html?destino=fondo&monto=100000', keywords: 'donar apadrinar mensual' },
  { label: 'Aportar a la Vivienda #9', group: 'Aporte', href: 'sumate.html?destino=vivienda', keywords: 'donar casa materiales' },
  { label: 'Empresas y Certificado de Donación DIAN', group: 'RSE', href: 'sumate.html?perfil=empresa', keywords: 'art 257 renta impuestos esal' },
  { label: 'Principios innegociables (qué sí y qué no)', group: 'Transparencia', href: 'transparencia.html#principios', keywords: 'nomina voluntaria etica' },
  { label: 'Fondo Común (gráfico interactivo)', group: 'Transparencia', href: 'transparencia.html#fondo-comun', keywords: 'dona cinco frentes cuentas' },
  { label: 'Documentación ESAL y resumen en PDF', group: 'Transparencia', href: 'transparencia.html#documentos', keywords: 'nit rut estados financieros imprimir pdf' },
  { label: 'Política de datos (Ley 1581) y cancelación', group: 'Legal', href: 'transparencia.html#politica-datos', keywords: 'habeas data privacidad cancelar' }
];

const searchDialog = document.getElementById('searchDialog');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const searchEmpty = document.getElementById('searchEmpty');
let lastSearchTrigger = null;
let searchActiveIdx = 0;

function navigateSearchItem(item) {
  searchDialog?.close();
  const targetUrl = new URL(item.href, location.href);
  const samePage = targetUrl.pathname.replace(/\/$/, '/index.html') === location.pathname.replace(/\/$/, '/index.html');
  if (samePage) {
    if (typeof item.program === 'number' && programCards[item.program]) selectProgram(programCards[item.program]);
    if (item.community && COMMUNITIES[item.community]) selectCommunity(item.community, true);
    const id = targetUrl.hash.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
      return;
    }
  }
  location.href = item.href;
}

function renderSearchResults(query = '') {
  if (!searchResults) return;
  const q = query.trim().toLowerCase();
  const matches = q
    ? SEARCH_INDEX
      .filter((item) => `${item.label} ${item.group} ${item.keywords}`.toLowerCase().includes(q))
      .sort((a, b) => {
        const aScore = a.label.toLowerCase().startsWith(q) ? 0 : a.label.toLowerCase().includes(q) ? 1 : 2;
        const bScore = b.label.toLowerCase().startsWith(q) ? 0 : b.label.toLowerCase().includes(q) ? 1 : 2;
        return aScore - bScore;
      })
    : SEARCH_INDEX.slice(0, 8);
  searchActiveIdx = 0;
  if (searchEmpty) searchEmpty.hidden = matches.length > 0;
  searchResults.replaceChildren(...matches.map((item, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `search-result-btn${i === 0 ? ' is-active' : ''}`;
    btn.dataset.href = item.href;
    const title = document.createElement('strong');
    title.textContent = item.label;
    const meta = document.createElement('span');
    meta.textContent = item.group;
    btn.append(title, meta);
    btn.addEventListener('click', () => navigateSearchItem(item));
    li.append(btn);
    return li;
  }));
}

function openSearch(trigger = null) {
  if (!searchDialog) return;
  lastSearchTrigger = trigger || document.activeElement;
  if (searchInput) searchInput.value = '';
  renderSearchResults('');
  if (!searchDialog.open) searchDialog.showModal();
  searchInput?.focus();
}

document.getElementById('openSearchBtn')?.addEventListener('click', (e) => openSearch(e.currentTarget));
document.querySelectorAll('[data-open-search]').forEach((b) => b.addEventListener('click', (e) => openSearch(e.currentTarget)));
searchInput?.addEventListener('input', (e) => renderSearchResults(e.target.value));
searchInput?.addEventListener('keydown', (e) => {
  const btns = Array.from(searchResults?.querySelectorAll('.search-result-btn') || []);
  if (!btns.length) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    searchActiveIdx = (searchActiveIdx + 1) % btns.length;
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    searchActiveIdx = (searchActiveIdx - 1 + btns.length) % btns.length;
  } else if (e.key === 'Enter') {
    e.preventDefault();
    btns[searchActiveIdx]?.click();
    return;
  } else {
    return;
  }
  btns.forEach((b, i) => b.classList.toggle('is-active', i === searchActiveIdx));
  btns[searchActiveIdx]?.scrollIntoView({ block: 'nearest' });
});
searchDialog?.addEventListener('close', () => {
  lastSearchTrigger?.focus?.();
  lastSearchTrigger = null;
});
wireBackdropClose(searchDialog);
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (searchDialog?.open) searchDialog.close();
    else openSearch(document.activeElement);
  }
});

// 4. Count-Up Architectural Figures (zero-flicker above the fold; animates only when scrolled into view)
const strip = document.getElementById('impactStrip');
if (strip && !reducedMotion() && 'IntersectionObserver' in window) {
  const alreadyVisible = strip.getBoundingClientRect().top < window.innerHeight * 0.95;
  if (!alreadyVisible) {
    let done = false;
    const io = new IntersectionObserver((entries) => {
      if (done || !entries[0].isIntersecting) return;
      done = true;
      io.disconnect();
      strip.querySelectorAll('.count-num').forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / 600);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.35 });
    io.observe(strip);
  }
}

// 5. Programas 1–4 collapsible editorial index
const programCards = Array.from(document.querySelectorAll('.program-card'));
const programStageImg = document.getElementById('programStageImg');
const programStageCaption = document.getElementById('programStageCaption');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

function selectProgram(card) {
  if (!card) return;
  programCards.forEach((c) => {
    const active = c === card;
    c.classList.toggle('is-active', active);
    c.querySelector('.program-card__select')?.setAttribute('aria-expanded', String(active));
    const icon = c.querySelector('.program-card__toggle');
    if (icon) icon.textContent = active ? '−' : '+';
  });
  const img = card.querySelector('.program-card__img');
  const name = card.querySelector('.program-card__name')?.textContent.trim() || '';
  if (programStageImg && img && programStageImg.getAttribute('src') !== img.getAttribute('src')) {
    programStageImg.src = img.getAttribute('src');
    programStageImg.alt = img.getAttribute('alt') || name;
    replayFade(programStageImg);
  }
  if (programStageCaption) programStageCaption.textContent = name;
}

programCards.forEach((card) => {
  card.addEventListener('mouseenter', () => { if (finePointer.matches) selectProgram(card); });
  card.addEventListener('focusin', () => selectProgram(card));
  card.querySelector('.program-card__select')?.addEventListener('click', () => selectProgram(card));
});

// 6. Territory Atlas (clickable map pins + underline tabs + minimal fact lines)
const COMMUNITIES = {
  sierpe: {
    title: 'La Sierpe',
    facts: ['Comedor en ladrillo y cerámica', 'Acceso en lancha desde Buenaventura', 'Inicio en 2016 · Remodelado en 2021', 'Red de 141 niños'],
    img: 'assets/images/ayuda1.jpg',
    alt: 'Desembarco en lancha Correo La Sierpe 2 en Bahía Málaga'
  },
  miramar: {
    title: 'Miramar',
    facts: ['Comedor escolar activo', 'Abierto el 4 de octubre de 2022', 'Trabajo con madres y docentes', 'Red de 141 niños'],
    img: 'assets/images/banner5.webp',
    alt: 'Estudiantes en el comedor escolar de Miramar'
  },
  plata: {
    title: 'La Plata',
    facts: ['Brigadas de Misión Médica', 'Articulación con Armada Nacional', 'Botiquín comunitario mensual', 'Consultas de telemedicina'],
    img: 'assets/images/04-1.webp',
    alt: 'Atención médica preventiva en Bahía Málaga'
  },
  mangana: {
    title: 'Mangaña',
    facts: ['Becas y permanencia escolar', 'Dotación de útiles y uniformes', 'Trabajo colectivo con familias', 'Red de 141 niños'],
    img: 'assets/images/banner7.webp',
    alt: 'Familias y niños de Mangaña en jornada educativa'
  }
};

function selectCommunity(key, syncUrl = true) {
  const c = COMMUNITIES[key];
  const img = document.getElementById('commImg');
  if (!c || !img) return;
  img.src = c.img;
  img.alt = c.alt;
  const titleEl = document.getElementById('commTitle');
  const factsEl = document.getElementById('commFacts');
  if (titleEl) titleEl.textContent = c.title;
  if (factsEl) renderListItems(factsEl, c.facts);
  replayFade(document.getElementById('dispatchCard'));
  document.querySelectorAll('.map-pin').forEach((p) => p.classList.toggle('is-active', p.dataset.community === key));
  document.querySelectorAll('.underline-tab[data-community]').forEach((t) => {
    const a = t.dataset.community === key;
    t.classList.toggle('is-active', a);
    t.setAttribute('aria-pressed', String(a));
  });
  if (syncUrl) {
    const u = new URL(location.href);
    u.searchParams.set('comunidad', key);
    history.replaceState(null, '', u);
  }
}

document.querySelectorAll('[data-community]').forEach((b) => b.addEventListener('click', () => selectCommunity(b.dataset.community)));

// 7. Dark Editorial Room "En terreno" Filters
const storyFilterBtns = Array.from(document.querySelectorAll('[data-story-filter]'));
const storiesGrid = document.getElementById('storiesGrid');
const storyCards = Array.from(document.querySelectorAll('#storiesGrid .reel-card'));

storyFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.storyFilter;
    storyFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    storiesGrid?.classList.toggle('is-filtered', filter !== 'todo');
    storyCards.forEach((card) => {
      const show = filter === 'todo' || card.dataset.storyCat === filter;
      card.hidden = !show;
      if (show) replayFade(card);
    });
  });
});

// 8. Transparencia: Interactive 5-Segment Equal SVG Donut synced with Accordion
const donutSegs = Array.from(document.querySelectorAll('#fundDonut .donut-seg'));
const fundRows = Array.from(document.querySelectorAll('#fundAccordion .fund-row'));
const donutCenterValue = document.getElementById('donutCenterValue');
const donutCenterLabel = document.getElementById('donutCenterLabel');
const FUND_LABELS = [
  'Alimentación',
  'Educación',
  'Salud',
  'Viviendas',
  'Escuela Dom.'
];

function selectFundItem(idx) {
  donutSegs.forEach((seg, i) => {
    seg.classList.toggle('is-active', i === idx);
    seg.classList.toggle('is-dimmed', i !== idx);
  });
  fundRows.forEach((row, i) => {
    const active = i === idx;
    row.classList.toggle('is-active', active);
    row.querySelector('.fund-row__btn')?.setAttribute('aria-expanded', String(active));
    const sign = row.querySelector('.fund-row__sign');
    if (sign) sign.textContent = active ? '−' : '+';
  });
  if (donutCenterValue && donutCenterLabel) {
    if (Array.isArray(FONDO_AUDITADO_PCT) && Number.isFinite(FONDO_AUDITADO_PCT[idx])) {
      donutCenterValue.textContent = `${FONDO_AUDITADO_PCT[idx]} %`;
    } else {
      donutCenterValue.textContent = '100 %';
    }
    donutCenterLabel.textContent = FUND_LABELS[idx] || 'Fondo Común';
  }
}

donutSegs.forEach((seg) => {
  const idx = Number(seg.dataset.fund);
  seg.addEventListener('click', () => selectFundItem(idx));
  seg.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectFundItem(idx);
    }
  });
});
fundRows.forEach((row) => {
  const idx = Number(row.dataset.fund);
  row.querySelector('.fund-row__btn')?.addEventListener('click', () => selectFundItem(idx));
});
document.getElementById('printReportBtn')?.addEventListener('click', () => window.print());

// Live scroll-spy for sticky horizontal anchor nav (transparencia.html)
const anchorLinks = Array.from(document.querySelectorAll('.anchor-nav a[href^="#"]'));
if (anchorLinks.length && 'IntersectionObserver' in window) {
  const linkBySection = new Map(anchorLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      anchorLinks.forEach((a) => { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
      const active = linkBySection.get(entry.target.id);
      if (active) {
        active.classList.add('is-active');
        active.setAttribute('aria-current', 'location');
        active.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      }
    });
  }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });
  linkBySection.forEach((_, id) => {
    const sec = document.getElementById(id);
    if (sec) spy.observe(sec);
  });
}

// 9. Participation Hub (sumate.html) — 2-Step Guided Flow
function openHubTab(id, syncUrl = true) {
  document.querySelectorAll('[data-hub]').forEach((tab) => {
    const a = tab.dataset.hub === id;
    tab.classList.toggle('is-active', a);
    tab.setAttribute('aria-pressed', String(a));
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

const donateStep1 = document.getElementById('donateStep1');
const donateStep2 = document.getElementById('donateStep2');
const stepperLabel = document.getElementById('stepperLabel');
const stepBar2 = document.getElementById('stepBar2');
const stepSummaryTag = document.getElementById('stepSummaryTag');
const donateNextBtn = document.getElementById('donateNextBtn');
const donateBackBtn = document.getElementById('donateBackBtn');

function setDonateStep(step, focusTarget = false) {
  if (!donateStep1 || !donateStep2) return;
  const isTwo = step === 2;
  donateStep1.hidden = isTwo;
  donateStep2.hidden = !isTwo;
  if (stepperLabel) stepperLabel.textContent = isTwo ? 'Paso 2 de 2 · Tus datos y respaldo' : 'Paso 1 de 2 · Elige tu aporte';
  stepBar2?.classList.toggle('is-filled', isTwo);
  replayFade(isTwo ? donateStep2 : donateStep1);
  if (focusTarget) {
    if (isTwo) document.getElementById('spName')?.focus();
    else donateNextBtn?.focus();
  }
}

donateNextBtn?.addEventListener('click', () => setDonateStep(2, true));
donateBackBtn?.addEventListener('click', () => setDonateStep(1, true));

document.querySelectorAll('[data-hub]').forEach((t) => t.addEventListener('click', () => openHubTab(t.dataset.hub)));
document.querySelectorAll('[data-jump-tab]').forEach((btn) => btn.addEventListener('click', () => {
  openHubTab(btn.dataset.jumpTab);
  if (btn.dataset.jumpTab === 'apadrinar') setDonateStep(1, false);
  if (btn.dataset.jumpDest && DESTINATIONS[btn.dataset.jumpDest]) {
    simDest = btn.dataset.jumpDest;
    const u = new URL(location.href);
    u.searchParams.set('destino', simDest);
    history.replaceState(null, '', u);
  }
  if (btn.dataset.jumpFreq) {
    simFreq = btn.dataset.jumpFreq;
    document.querySelectorAll('[data-freq]').forEach((b) => {
      const active = b.dataset.freq === simFreq;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }
  renderDonationState();
  document.getElementById('hub')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
}));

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
const AMOUNT_MIN = 50000;
const AMOUNT_MAX = 500000;
const AMOUNT_STEP = 10000;

function clampAmount(value, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(AMOUNT_MAX, Math.max(AMOUNT_MIN, Math.round(n / AMOUNT_STEP) * AMOUNT_STEP));
}

const DESTINATIONS = {
  fondo: {
    label: 'Fondo Común (141 niños)',
    short: 'Fondo Común',
    img: 'assets/images/banner3.webp',
    alt: 'Niños compartiendo alimentos en el comedor escolar de Bahía Málaga',
    caption: 'Comedores escolares en Bahía Málaga.'
  },
  vivienda: {
    label: 'Vivienda #9 de 75',
    short: 'Vivienda #9',
    img: 'assets/images/ayuda2.jpg',
    alt: 'Trabajo de albañilería con muro en ladrillo y piso cerámico en Bahía Málaga',
    caption: 'Obra comunitaria de Viviendas Dignas.'
  },
  medica: {
    label: 'Próxima Brigada Médica',
    short: 'Brigada médica',
    img: 'assets/images/04-1.webp',
    alt: 'Voluntaria de salud atendiendo a un niño durante una brigada médica en Bahía Málaga',
    caption: 'Brigada de Misión Médica en Bahía Málaga.'
  }
};

const CALC_MEDIA = {
  fondo: {
    img: 'assets/images/banner3.webp',
    alt: 'Niños compartiendo alimentos en el comedor escolar de Bahía Málaga',
    caption: 'Comedores escolares en Bahía Málaga.'
  },
  vivienda: {
    img: 'assets/images/ayuda2.jpg',
    alt: 'Obra comunitaria con muro en ladrillo y piso cerámico en Bahía Málaga',
    caption: 'Obra comunitaria de Viviendas Dignas.'
  },
  empresa: {
    img: 'assets/images/bienvenidos.jpg',
    alt: 'Voluntario de la Fundación Por Una Sonrisa sosteniendo a un niño en Bahía Málaga',
    caption: 'Voluntariado en terreno en Bahía Málaga.'
  }
};

const donationDisplay = document.getElementById('donationDisplay');
const donateOther = document.getElementById('donateOther');
const donatePhoto = document.getElementById('donatePhoto');
const donatePhotoCaption = document.getElementById('donatePhotoCaption');
const taxEstimate = document.getElementById('taxEstimate');
const impactList = document.getElementById('impactList');
const impactTitle = document.getElementById('impactTitle');
const paymentMethodNote = document.getElementById('paymentMethodNote');
const sponsorSubmitBtn = document.getElementById('sponsorSubmitBtn');
const amountChips = Array.from(document.querySelectorAll('#panel-apadrinar .amount-chip'));
const destChips = Array.from(document.querySelectorAll('[data-dest]'));

function formatMoney(cop) {
  return simCurrency === 'USD'
    ? `≈ ${fmtUsdSpaced(Math.max(12, Math.round(cop / FX_COP_PER_USD)))} USD`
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
  const destMeta = DESTINATIONS[simDest] || DESTINATIONS.fondo;

  donationDisplay.textContent = simCurrency === 'USD'
    ? `${formatMoney(simCop)} (${copLabel}${simFreq === 'mensual' ? ' / mes' : ''})`
    : `${copLabel}${simFreq === 'mensual' ? ' / mes' : ' · única vez'}`;

  if (donateNextBtn) {
    donateNextBtn.textContent = simCurrency === 'USD'
      ? `Continuar con ${copLabel}${freqSuffix} (${formatMoney(simCop)}) →`
      : `Continuar con ${copLabel}${freqSuffix} →`;
  }
  sponsorSubmitBtn.textContent = simCurrency === 'USD'
    ? `Registrar aporte de ${copLabel}${freqSuffix} (${formatMoney(simCop)})`
    : `Registrar aporte de ${copLabel}${freqSuffix}`;
  if (stepSummaryTag) stepSummaryTag.textContent = `${copLabel}${freqSuffix} · ${destMeta.short}`;

  if (donatePhoto && donatePhoto.getAttribute('src') !== destMeta.img) {
    donatePhoto.src = destMeta.img;
    donatePhoto.alt = destMeta.alt;
    replayFade(donatePhoto);
  }
  if (donatePhotoCaption) donatePhotoCaption.textContent = destMeta.caption;

  renderTaxEstimate();

  amountChips.forEach((chip) => {
    const val = Number(chip.dataset.cop);
    chip.textContent = simCurrency === 'USD'
      ? `≈ ${fmtUsdSpaced(Math.round(val / FX_COP_PER_USD))}`
      : fmtCop.format(val);
    const active = val === simCop;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  });

  destChips.forEach((btn) => {
    const active = btn.dataset.dest === simDest;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const part = (v) => (simCurrency === 'USD' ? `≈ ${fmtUsdSpaced(Math.max(1, Math.round(v / FX_COP_PER_USD)))} USD` : `${fmtCop.format(v)} COP`);
  const amountLabel = simCurrency === 'USD' ? `${part(simCop)} (${fmtCop.format(simCop)} COP)` : part(simCop);
  if (impactTitle) {
    impactTitle.textContent = simDest === 'vivienda'
      ? 'Asignación directa a la Vivienda #9'
      : simDest === 'medica'
        ? 'Asignación directa a la Brigada médica'
        : 'Cómo se suma al Fondo Común';
  }
  if (simDest === 'vivienda') {
    renderListItems(impactList, [
      `${amountLabel} destinados a materiales para la Vivienda #9 de 75`,
      'Ladrillo, cemento y cubierta trasladados en lancha junto a la comunidad'
    ]);
  } else if (simDest === 'medica') {
    renderListItems(impactList, [
      `${amountLabel} destinados a la próxima brigada de Misión Médica`,
      'Botiquines comunitarios y consultas virtuales con especialistas voluntarios'
    ]);
  } else {
    renderListItems(impactList, [
      `${amountLabel} se integran al Fondo Común para los 141 niños de las 4 comunidades`,
      'Alimentación diaria, útiles y becas, salud, aulas y viviendas, y Escuela Dominical'
    ]);
  }

  const usdNote = simCurrency === 'USD' ? ' Referencia en USD; el ingreso se recibe en COP.' : '';
  paymentMethodNote.textContent = simFreq === 'mensual'
    ? `Flujo actual: coordinamos tu aporte mensual por WhatsApp oficial (sin permanencia) mientras se integra la pasarela en línea.${usdNote}`
    : `Flujo actual: coordinamos tu aporte único por transferencia o WhatsApp oficial mientras se integra la pasarela en línea.${usdNote}`;
}

function setDonateAmount(val, fromInput = false) {
  simCop = clampAmount(val, simCop);
  if (donateOther) {
    const isBase = amountChips.some((c) => Number(c.dataset.cop) === simCop);
    donateOther.value = fromInput && !isBase ? String(simCop) : '';
  }
  renderDonationState();
}

amountChips.forEach((c) => c.addEventListener('click', () => setDonateAmount(c.dataset.cop)));
const commitDonateOther = () => { if (donateOther?.value) setDonateAmount(donateOther.value, true); };
donateOther?.addEventListener('change', commitDonateOther);
donateOther?.addEventListener('blur', commitDonateOther);
donateOther?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); commitDonateOther(); } });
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

// 10. Home Impact Calculator (sin "Incluido" repetido, grid 3×2 exacto)
const calcAmount = document.getElementById('calcAmount');
const calcResult = document.getElementById('calcResult');
const calcDonateLink = document.getElementById('calcDonateLink');
const calcChips = Array.from(document.querySelectorAll('.calc-chips [data-cop]'));
const calcDestBtns = Array.from(document.querySelectorAll('[data-calc-dest]'));
const calcOther = document.getElementById('calcOther');
const calcPhoto = document.getElementById('calcPhoto');
const calcPhotoCaption = document.getElementById('calcPhotoCaption');
const calcProfileBtns = Array.from(document.querySelectorAll('[data-calc-profile]'));
const calcPanelPersona = document.getElementById('calcPanelPersona');
const calcPanelEmpresa = document.getElementById('calcPanelEmpresa');
const calcLive = document.getElementById('calcLive');
let calcCop = 100000;
let calcDest = 'fondo';
let calcProfile = 'persona';

function updateCalcMedia() {
  const key = calcProfile === 'empresa' ? 'empresa' : calcDest === 'vivienda' ? 'vivienda' : 'fondo';
  const media = CALC_MEDIA[key];
  if (!media) return;
  if (calcPhoto && calcPhoto.getAttribute('src') !== media.img) {
    calcPhoto.src = media.img;
    calcPhoto.alt = media.alt;
    replayFade(calcPhoto);
  }
  if (calcPhotoCaption) calcPhotoCaption.textContent = media.caption;
}

function buildLegendRow(label, value = '') {
  const li = document.createElement('li');
  li.className = 'calc-legend__row';
  const l = document.createElement('span');
  l.className = 'calc-legend__label';
  l.textContent = label;
  li.append(l);
  if (value) {
    const v = document.createElement('strong');
    v.className = 'calc-legend__value';
    v.textContent = value;
    li.append(v);
  }
  return li;
}

function renderCalc() {
  if (!calcResult || !calcDonateLink) return;
  if (calcAmount) calcAmount.textContent = `${fmtCop.format(calcCop)} COP`;
  calcChips.forEach((c) => {
    const active = Number(c.dataset.cop) === calcCop;
    c.classList.toggle('is-active', active);
    c.setAttribute('aria-pressed', String(active));
  });
  calcDestBtns.forEach((b) => {
    const active = b.dataset.calcDest === calcDest;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  updateCalcMedia();

  const heading = document.createElement('h3');
  const caption = document.createElement('p');
  caption.className = 'calc-result__caption';
  const nodes = [heading, caption];

  if (calcDest === 'vivienda') {
    heading.textContent = `${fmtCop.format(calcCop)} COP para la Vivienda #9`;
    caption.textContent = 'Asignación directa a materiales de obra para el siguiente hogar digno en Bahía Málaga.';

    const goal = document.createElement('div');
    goal.className = 'calc-goal';
    const goalHead = document.createElement('div');
    goalHead.className = 'calc-goal__head';
    const goalLabel = document.createElement('span');
    goalLabel.textContent = 'Avance del plan';
    const goalValue = document.createElement('strong');
    goalValue.textContent = '8 / 75 hogares';
    goalHead.append(goalLabel, goalValue);
    const goalTrack = document.createElement('div');
    goalTrack.className = 'calc-goal__track';
    goalTrack.setAttribute('aria-hidden', 'true');
    const goalFill = document.createElement('span');
    goalFill.style.width = `${(8 / 75) * 100}%`;
    goalTrack.append(goalFill);
    goal.append(goalHead, goalTrack);

    const list = document.createElement('ul');
    list.className = 'calc-legend';
    list.append(
      buildLegendRow('Materiales de obra (ladrillo, cemento, cerámica y cubierta)', '100 %'),
      buildLegendRow('Traslado en lancha y obra comunitaria')
    );
    nodes.push(goal, list);
  } else {
    heading.textContent = `Tu aporte de ${fmtCop.format(calcCop)} COP entra al Fondo Común`;
    caption.textContent = 'Se integra a la bolsa común que sostiene a los 141 niños de las 4 comunidades:';
    const list = document.createElement('ul');
    list.className = 'calc-legend';
    FONDO_FRENTES.forEach((label) => list.append(buildLegendRow(label)));
    nodes.push(list);

    const equivalents = buildEquivalents(calcCop);
    if (equivalents.length) {
      const eqList = document.createElement('ul');
      eqList.className = 'calc-equivalents';
      eqList.setAttribute('aria-label', 'Equivalencias verificadas');
      equivalents.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        eqList.append(li);
      });
      nodes.push(eqList);
    }
  }

  calcResult.replaceChildren(...nodes);
  const destLabel = calcDest === 'vivienda' ? 'a la Vivienda #9' : 'al Fondo Común';
  calcDonateLink.textContent = `Aportar ${fmtCop.format(calcCop)} COP ${destLabel} →`;
  calcDonateLink.href = `sumate.html?destino=${calcDest}&monto=${calcCop}`;
}

function setCalcAmount(value, fromInput = false) {
  calcCop = clampAmount(value, calcCop);
  if (calcOther) {
    const isBase = calcChips.some((c) => Number(c.dataset.cop) === calcCop);
    calcOther.value = fromInput && !isBase ? String(calcCop) : '';
  }
  renderCalc();
}

calcChips.forEach((c) => c.addEventListener('click', () => setCalcAmount(c.dataset.cop)));
calcDestBtns.forEach((b) => b.addEventListener('click', () => { calcDest = b.dataset.calcDest || 'fondo'; renderCalc(); }));
const commitCalcOther = () => { if (calcOther?.value) setCalcAmount(calcOther.value, true); };
calcOther?.addEventListener('change', commitCalcOther);
calcOther?.addEventListener('blur', commitCalcOther);
calcOther?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); commitCalcOther(); } });

function setCalcProfile(profile, announce = true) {
  calcProfile = profile === 'empresa' ? 'empresa' : 'persona';
  calcProfileBtns.forEach((b) => {
    const active = b.dataset.calcProfile === calcProfile;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  if (calcPanelPersona) calcPanelPersona.hidden = calcProfile !== 'persona';
  if (calcPanelEmpresa) calcPanelEmpresa.hidden = calcProfile !== 'empresa';
  updateCalcMedia();
  replayFade(calcProfile === 'empresa' ? calcPanelEmpresa : calcPanelPersona);
  if (announce && calcLive) {
    calcLive.textContent = calcProfile === 'empresa'
      ? 'Vista para empresas. Certificado de Donación DIAN y ruta de alianzas.'
      : `Vista para personas. Aporte de ${fmtCop.format(calcCop)} COP ${calcDest === 'vivienda' ? 'a la Vivienda #9' : 'al Fondo Común'}.`;
  }
}

calcProfileBtns.forEach((b) => b.addEventListener('click', () => setCalcProfile(b.dataset.calcProfile)));
if (calcResult) renderCalc();
if (calcProfileBtns.length) setCalcProfile('persona', false);

// Restore URL deep-linked state (?tab=...&comunidad=...&destino=...&monto=...&perfil=empresa)
const params = new URLSearchParams(location.search);
if (params.get('comunidad') && COMMUNITIES[params.get('comunidad')]) selectCommunity(params.get('comunidad'), false);
if (['apadrinar', 'voluntariado', 'empresas'].includes(params.get('tab'))) openHubTab(params.get('tab'), false);
if (params.get('perfil') === 'empresa') openHubTab('empresas', false);
const montoParam = Number(params.get('monto'));
if (Number.isFinite(montoParam) && montoParam >= AMOUNT_MIN && montoParam <= AMOUNT_MAX) setDonateAmount(montoParam, true);
if (params.get('destino') && DESTINATIONS[params.get('destino')]) {
  simDest = params.get('destino');
  renderDonationState();
}

// 11. Accessible Form Validation + Post-Registration Share Kit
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

function buildShareKit(shareMessage) {
  const kit = document.createElement('div');
  kit.className = 'share-kit';

  const label = document.createElement('span');
  label.className = 'share-kit__label';
  label.textContent = 'Multiplica las buenas acciones';

  const text = document.createElement('p');
  text.className = 'share-kit__text';
  text.textContent = shareMessage;

  const actions = document.createElement('div');
  actions.className = 'share-kit__actions';

  const waShare = document.createElement('a');
  waShare.className = 'btn btn--outline btn--sm';
  waShare.href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  waShare.target = '_blank';
  waShare.rel = 'noopener noreferrer';
  waShare.textContent = 'Compartir en WhatsApp';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'btn btn--outline btn--sm';
  copyBtn.textContent = 'Copiar mensaje';

  const status = document.createElement('p');
  status.className = 'share-kit__status';
  status.setAttribute('aria-live', 'polite');
  status.hidden = true;

  copyBtn.addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareMessage);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = shareMessage;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      ta.remove();
    }
    status.hidden = false;
    status.textContent = copied ? 'Mensaje copiado al portapapeles.' : 'Selecciona el texto de arriba para copiarlo.';
    copyBtn.textContent = copied ? 'Mensaje copiado ✓' : 'Copiar mensaje';
    if (announcer) announcer.textContent = status.textContent;
  });

  actions.append(waShare, copyBtn);
  kit.append(label, text, actions, status);
  return kit;
}

function renderFeedback(fb, message, actionLink, shareMessage) {
  fb.hidden = false;
  fb.classList.remove('is-error');
  const p = document.createElement('p');
  p.textContent = message;
  const nodes = [p];
  if (actionLink) {
    const a = document.createElement('a');
    a.className = 'form-feedback__wa';
    a.href = actionLink.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = actionLink.label;
    nodes.push(a);
  }
  if (shareMessage) nodes.push(buildShareKit(shareMessage));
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
    const { message, actionLink, shareMessage } = buildResult(form);
    renderFeedback(fb, message, actionLink, shareMessage);
    form.reset();
    if (taxFields) taxFields.hidden = true;
    if (spDocNum) spDocNum.required = false;
    form.querySelectorAll('input, select').forEach((f) => { f.classList.remove('user-invalid-fallback'); syncAria(f, false); });
  });
}

// shortcut: static preview routes leads to official WhatsApp links until Wompi checkout & form endpoint are deployed
wireForm('sponsorForm', 'sponsorFeedback', () => {
  const cert = spTaxCert?.checked ? ' con solicitud de Certificado de Donación (Art. 257 E.T.).' : '.';
  const freqLabel = simFreq === 'mensual' ? 'mensual' : 'única vez';
  const destLabel = DESTINATIONS[simDest]?.label || 'Fondo Común';
  const amountLabel = simCurrency === 'USD' ? `${fmtCop.format(simCop)} COP (${formatMoney(simCop)})` : `${fmtCop.format(simCop)} COP`;
  return {
    message: `Registro validado para ${amountLabel} (${freqLabel}, ${destLabel})${cert} Coordina tu aporte hoy por WhatsApp oficial:`,
    actionLink: { href: 'https://wa.link/n3vdrg', label: 'Coordinar aporte por WhatsApp oficial →' },
    shareMessage: 'Hoy me sumé a Fundación Por Una Sonrisa, que desde 2008 acompaña a 141 niños de Bahía Málaga en alimentación diaria, salud, educación y viviendas dignas. Conoce su labor en https://fporunasonrisa.org/'
  };
});
wireForm('volunteerForm', 'volunteerFeedback', () => ({
  message: 'Datos de postulación validados. Confírmala por WhatsApp oficial:',
  actionLink: { href: 'https://wa.link/sz1nx1', label: 'Enviar postulación por WhatsApp oficial →' },
  shareMessage: 'Me postulé como voluntario en Fundación Por Una Sonrisa para acompañar a 141 niños y 4 comunidades de Bahía Málaga. Súmate en https://fporunasonrisa.org/'
}));
wireForm('corpForm', 'corpFeedback', () => ({
  message: 'Datos institucionales validados. Solicita el portafolio por WhatsApp oficial:',
  actionLink: { href: 'https://wa.link/sz1nx1', label: 'Escribir a WhatsApp oficial →' },
  shareMessage: 'Conoce las alianzas sociales con Certificado de Donación DIAN de Fundación Por Una Sonrisa en Bahía Málaga: https://fporunasonrisa.org/'
}));
