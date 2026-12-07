import {
  BUSINESS_INFO,
  COUNTER_LEDGER_ITEMS,
  EVENING_RHYTHM,
  FREE_DELIVERY_THRESHOLD_INR,
  GALLERY_SLIDES,
  GUEST_REVIEWS,
  PASTRY_CATEGORIES,
  PATISSERIE_IMAGES,
  SIGNATURE_PASTRIES,
  buildWhatsAppOrderMessage,
  calculateOrderTotals,
  filterPastries,
  formatINR,
  generateOrderReference,
  getOpenStatus,
  validateNewsletterForm,
  validateOrderForm,
} from './data.js';

// ============================================================================
// Application State
// ============================================================================
const state = {
  cart: [],
  drawerOpen: false,
  mobileMenuOpen: false,
  selectedCategory: 'all',
  recentlyAddedId: null,
  galleryIndex: 0,
  galleryMode: 'photos', // 'photos' | 'reels'
  reelPlaying: true,
  reelTimerId: null,
  mapMode: 'illustrated', // 'illustrated' | 'interactive'
  fulfillment: 'pickup', // 'pickup' | 'delivery'
  orderForm: {
    customerName: '',
    phone: '',
    address: '',
    notes: '',
  },
  orderError: null,
  confirmedOrder: null,
  copiedSummary: false,
};

// ============================================================================
// Reusable Inline SVG Icons (Matching Lucide Geometry)
// ============================================================================
const ICONS = {
  plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  minus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  pause: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>`,
  star: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
  copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  phone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
};

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// ============================================================================
// Decorative SVG Builders (Silhouette Marquee & Terracotta Corner Mosaics)
// ============================================================================
function renderPatisserieMarquee() {
  const track = document.getElementById('patisserie-marquee-track');
  if (!track) return;

  const paths = [
    'M14 58 H46 V54 H34 V40 H48 C48 30 42 26 30 26 C18 26 12 30 12 40 H26 V54 H14 Z M22 24 C22 17 25 14 30 14 C35 14 38 17 38 24 Z',
    'M10 46 C12 30 24 22 36 24 C46 26 52 34 50 48 C43 44 38 40 30 40 C22 40 17 44 10 46 Z',
    'M10 50 H50 V55 H10 Z M14 48 C14 28 21 18 30 18 C39 18 46 28 46 48 Z M30 11 A3.5 3.5 0 1 1 29.9 11 Z',
    'M12 52 H44 V56 H12 Z M16 28 H40 V42 C40 48 35 51 28 51 C21 51 16 48 16 42 Z M40 31 H46 C49 31 50 35 48 39 C46 42 43 43 40 43 V39 C43 39 45 38 45 35 C45 34 43 34 40 34 Z',
    'M27 8 H33 V26 H27 Z M30 26 C20 34 18 48 24 55 C27 58 33 58 36 55 C42 48 40 34 30 26 Z',
    'M12 54 H50 V34 L22 22 L12 34 Z M15 39 H47 V42 H15 Z M15 46 H47 V49 H15 Z',
    'M14 54 H46 V48 H14 Z M17 45 H43 V39 H17 Z M20 36 H40 V30 H20 Z M23 27 H37 V21 H23 Z',
    'M10 38 L15 54 H45 L50 38 Z M14 35 C18 28 25 27 30 27 C35 27 42 28 46 35 Z',
  ];

  const groupMarkup = `<div class="marquee-group">${paths
    .map(
      (d) =>
        `<svg viewBox="0 0 60 60" class="marquee-icon" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`
    )
    .join('')}</div>`;

  track.innerHTML = groupMarkup.repeat(4);
}

function renderScatteredMosaics() {
  const tiles = [
    [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [8, 0], [9, 0],
    [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [6, 1], [7, 1], [10, 1],
    [0, 2], [1, 2], [2, 2], [4, 2], [5, 2], [8, 2],
    [0, 3], [1, 3], [3, 3], [6, 3],
    [0, 4], [1, 4], [2, 4], [5, 4],
    [0, 5], [1, 5], [3, 5],
    [0, 6], [2, 6],
  ];

  const svgMarkup = `<svg viewBox="0 0 360 220">${tiles
    .map(([col, row]) => {
      const x = col * 30 + 2;
      const y = row * 30 + 2;
      return `<g transform="translate(${x}, ${y})"><path d="M13 1 L25 13 L13 25 L1 13 Z" fill="none" stroke="#B75017" stroke-width="2.4"/><path d="M13 7.5 L18.5 13 L13 18.5 L7.5 13 Z" fill="#B75017"/></g>`;
    })
    .join('')}</svg>`;

  document.querySelectorAll('[data-mosaic]').forEach((el) => {
    el.innerHTML = svgMarkup;
  });
}

// ============================================================================
// Cart & Order Count Sync
// ============================================================================
function getCartCount() {
  return state.cart.reduce((sum, entry) => sum + entry.quantity, 0);
}

function syncOrderButtonLabels() {
  const count = getCartCount();
  const desktopLabel = count > 0 ? `Order (${count})` : 'Order Online';
  const mobileLabel = count > 0 ? `Box (${count})` : 'Order';
  const bandLabel = count > 0 ? `Open Your Box (${count})` : 'Build a Pastry Box';

  document.querySelectorAll('[data-order-label]').forEach((el) => {
    el.textContent = desktopLabel;
  });
  document.querySelectorAll('[data-mobile-order-label]').forEach((el) => {
    el.textContent = mobileLabel;
  });
  document.querySelectorAll('[data-band-order-label]').forEach((el) => {
    el.textContent = bandLabel;
  });
}

function addItemToCart(item) {
  const existing = state.cart.find((entry) => entry.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      id: item.id,
      name: item.name,
      priceInr: item.priceInr,
      quantity: 1,
    });
  }
  state.confirmedOrder = null;
  state.recentlyAddedId = item.id;
  syncOrderButtonLabels();
  renderPastriesSection();
  if (state.drawerOpen) {
    renderOrderDrawer();
  }

  window.setTimeout(() => {
    if (state.recentlyAddedId === item.id) {
      state.recentlyAddedId = null;
      renderPastriesSection();
    }
  }, 1100);
}

function updateCartQty(id, delta) {
  state.cart = state.cart
    .map((entry) =>
      entry.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
    )
    .filter((entry) => entry.quantity > 0);
  syncOrderButtonLabels();
  renderOrderDrawer();
}

function removeCartItem(id) {
  state.cart = state.cart.filter((entry) => entry.id !== id);
  syncOrderButtonLabels();
  renderOrderDrawer();
}

// ============================================================================
// Header Sticky Scroll & Mobile Menu
// ============================================================================
function initNavigation() {
  const stickyBar = document.getElementById('sticky-bar');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const menuTriggers = document.querySelectorAll('[data-open-mobile-menu]');

  const onScroll = () => {
    const pastHero = window.scrollY > 560;
    if (stickyBar) {
      stickyBar.classList.toggle('is-visible', pastHero);
      stickyBar.setAttribute('aria-hidden', String(!pastHero));
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMobileMenu = (open) => {
    state.mobileMenuOpen = open;
    if (mobileDrawer) {
      mobileDrawer.hidden = !open;
    }
    menuTriggers.forEach((btn) =>
      btn.setAttribute('aria-expanded', String(open))
    );
  };

  menuTriggers.forEach((btn) => {
    btn.addEventListener('click', () => setMobileMenu(true));
  });

  document.querySelectorAll('[data-close-mobile-menu]').forEach((el) => {
    el.addEventListener('click', () => setMobileMenu(false));
  });

  document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setMobileMenu(false);
      openOrderDrawer();
    });
  });

  document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => closeOrderDrawer());
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.drawerOpen) closeOrderDrawer();
      if (state.mobileMenuOpen) setMobileMenu(false);
    }
  });
}

// ============================================================================
// Gallery Carousel & Short Reels Controller
// ============================================================================
function stopReelTimer() {
  if (state.reelTimerId !== null) {
    window.clearInterval(state.reelTimerId);
    state.reelTimerId = null;
  }
}

function syncReelTimer() {
  stopReelTimer();
  if (state.galleryMode === 'reels' && state.reelPlaying) {
    state.reelTimerId = window.setInterval(() => {
      state.galleryIndex = (state.galleryIndex + 1) % GALLERY_SLIDES.length;
      renderGallery(true);
    }, 5500);
  }
}

function renderGallery(withFade = false) {
  const slide = GALLERY_SLIDES[state.galleryIndex];
  const mediaWrap = document.getElementById('gallery-media-wrap');
  const imgFrame = document.getElementById('gallery-img-frame');
  const img = document.getElementById('gallery-img');
  const counter = document.getElementById('gallery-counter');
  const locationEl = document.getElementById('gallery-location');
  const reelSep = document.getElementById('gallery-reel-sep');
  const reelDuration = document.getElementById('gallery-reel-duration');
  const titleEl = document.getElementById('gallery-title');
  const descEl = document.getElementById('gallery-desc');
  const reelToggle = document.getElementById('gallery-reel-toggle');
  const dotsWrap = document.getElementById('gallery-dots');
  const photosBtn = document.getElementById('gallery-mode-photos');
  const reelsBtn = document.getElementById('gallery-mode-reels');

  const isReels = state.galleryMode === 'reels';

  if (photosBtn && reelsBtn) {
    photosBtn.classList.toggle('is-active-photos', !isReels);
    photosBtn.setAttribute('aria-pressed', String(!isReels));
    reelsBtn.classList.toggle('is-active-reels', isReels);
    reelsBtn.setAttribute('aria-pressed', String(isReels));
  }

  if (imgFrame) {
    imgFrame.classList.toggle('is-reel-playing', isReels && state.reelPlaying);
    imgFrame.classList.toggle('is-reel-paused', isReels && !state.reelPlaying);
  }

  const applySlideContent = () => {
    if (img) {
      img.src = PATISSERIE_IMAGES[slide.imageKey];
      img.alt = slide.title;
    }
    if (counter) {
      counter.textContent = `${String(state.galleryIndex + 1).padStart(
        2,
        '0'
      )} / ${String(GALLERY_SLIDES.length).padStart(2, '0')}`;
    }
    if (locationEl) locationEl.textContent = slide.locationTag;
    if (reelSep) reelSep.hidden = !isReels;
    if (reelDuration) {
      reelDuration.hidden = !isReels;
      reelDuration.textContent = `Reel ${slide.reelDuration}`;
    }
    if (titleEl) titleEl.textContent = slide.title;
    if (descEl) {
      descEl.textContent = isReels ? slide.reelCaption : slide.subtitle;
    }
  };

  if (withFade && mediaWrap) {
    mediaWrap.classList.add('is-fading');
    window.setTimeout(() => {
      applySlideContent();
      mediaWrap.classList.remove('is-fading');
    }, 150);
  } else {
    applySlideContent();
  }

  if (reelToggle) {
    reelToggle.hidden = !isReels;
    reelToggle.setAttribute(
      'aria-label',
      state.reelPlaying ? 'Pause reel playback' : 'Play reel playback'
    );
    reelToggle.innerHTML = state.reelPlaying
      ? `${ICONS.pause}<span>Pause</span>`
      : `${ICONS.play}<span>Play</span>`;
  }

  if (dotsWrap) {
    dotsWrap.innerHTML = GALLERY_SLIDES.map((s, idx) => {
      const active = idx === state.galleryIndex;
      return `<button type="button" role="tab" aria-selected="${active}" aria-label="Show slide ${
        idx + 1
      }: ${escapeHtml(s.title)}" class="gallery-dot ${
        active ? 'is-active' : ''
      }" data-gallery-dot="${idx}"></button>`;
    }).join('');
  }
}

function initGallery() {
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  const photosBtn = document.getElementById('gallery-mode-photos');
  const reelsBtn = document.getElementById('gallery-mode-reels');
  const reelToggle = document.getElementById('gallery-reel-toggle');
  const dotsWrap = document.getElementById('gallery-dots');

  prevBtn?.addEventListener('click', () => {
    state.galleryIndex =
      (state.galleryIndex - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
    renderGallery(true);
    syncReelTimer();
  });

  nextBtn?.addEventListener('click', () => {
    state.galleryIndex = (state.galleryIndex + 1) % GALLERY_SLIDES.length;
    renderGallery(true);
    syncReelTimer();
  });

  photosBtn?.addEventListener('click', () => {
    state.galleryMode = 'photos';
    stopReelTimer();
    renderGallery(false);
  });

  reelsBtn?.addEventListener('click', () => {
    state.galleryMode = 'reels';
    state.reelPlaying = true;
    renderGallery(false);
    syncReelTimer();
  });

  reelToggle?.addEventListener('click', () => {
    state.reelPlaying = !state.reelPlaying;
    renderGallery(false);
    syncReelTimer();
  });

  dotsWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gallery-dot]');
    if (!btn) return;
    state.galleryIndex = Number(btn.getAttribute('data-gallery-dot'));
    renderGallery(true);
    syncReelTimer();
  });

  renderGallery(false);
}

// ============================================================================
// Signature Pastries, Counter Ledger & Guest Reviews
// ============================================================================
function renderPastriesSection() {
  const tabsWrap = document.getElementById('pastry-filter-tabs');
  const grid = document.getElementById('pastries-grid');
  const ledgerBox = document.getElementById('counter-ledger-box');
  const ledgerList = document.getElementById('counter-ledger-list');

  if (tabsWrap) {
    tabsWrap.innerHTML = PASTRY_CATEGORIES.map((cat) => {
      const active = state.selectedCategory === cat.id;
      return `<button type="button" role="tab" aria-selected="${active}" class="filter-tab ${
        active ? 'is-active' : ''
      }" data-category-tab="${cat.id}">${escapeHtml(cat.label)}</button>`;
    }).join('');
  }

  const visiblePastries = filterPastries(
    SIGNATURE_PASTRIES,
    state.selectedCategory
  );

  if (grid) {
    grid.innerHTML = visiblePastries
      .map((pastry) => {
        const isAdded = state.recentlyAddedId === pastry.id;
        return `
          <article class="pastry-card">
            <div class="pastry-card__media">
              <img
                src="${PATISSERIE_IMAGES[pastry.imageKey]}"
                alt="${escapeHtml(pastry.name)}"
                loading="lazy"
                referrerpolicy="no-referrer"
                class="pastry-card__img"
              />
            </div>
            <div class="pastry-card__body">
              <div class="pastry-card__meta">
                <span>${escapeHtml(pastry.categoryLabel)}</span>
                <span>${escapeHtml(pastry.servingNote)}</span>
              </div>
              <div class="pastry-card__head">
                <h3 class="pastry-card__title">${escapeHtml(pastry.name)}</h3>
                <span class="pastry-card__price tabular-nums">${formatINR(
                  pastry.priceInr
                )}</span>
              </div>
              <p class="pastry-card__subtitle">${escapeHtml(
                pastry.frenchSubtitle
              )}</p>
              <p class="pastry-card__desc">${escapeHtml(pastry.description)}</p>
              <div class="pastry-card__footer">
                <span class="pastry-card__note">${escapeHtml(
                  pastry.tastingNote
                )}</span>
                <button
                  type="button"
                  class="add-box-btn ${isAdded ? 'is-added' : ''}"
                  aria-label="Add ${escapeHtml(pastry.name)} to order box"
                  data-add-item="${pastry.id}"
                >
                  ${isAdded ? `${ICONS.check}<span>Added</span>` : `${ICONS.plus}<span>Add to Box</span>`}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  const visibleLedger =
    state.selectedCategory === 'all'
      ? COUNTER_LEDGER_ITEMS
      : COUNTER_LEDGER_ITEMS.filter(
          (item) => item.category === state.selectedCategory
        );

  if (ledgerBox && ledgerList) {
    ledgerBox.hidden = visibleLedger.length === 0;
    ledgerList.innerHTML = visibleLedger
      .map((item) => {
        const isAdded = state.recentlyAddedId === item.id;
        return `
          <li>
            <div>
              <p class="ledger-item__name">${escapeHtml(item.name)}</p>
              <p class="ledger-item__desc">${escapeHtml(item.note)}</p>
            </div>
            <div class="ledger-item__right">
              <span class="ledger-item__price tabular-nums">${formatINR(
                item.priceInr
              )}</span>
              <button
                type="button"
                class="ledger-add-btn ${isAdded ? 'is-added' : ''}"
                aria-label="Add ${escapeHtml(item.name)} to order box"
                data-add-item="${item.id}"
              >
                ${isAdded ? `${ICONS.check}<span>Added</span>` : `${ICONS.plus}<span>Add</span>`}
              </button>
            </div>
          </li>
        `;
      })
      .join('');
  }
}

function renderGuestReviews() {
  const starsEl = document.getElementById('reviews-stars');
  const grid = document.getElementById('reviews-grid');
  if (starsEl) {
    starsEl.innerHTML = ICONS.star.repeat(5);
  }
  if (grid) {
    grid.innerHTML = GUEST_REVIEWS.map(
      (review) => `
        <blockquote class="review-card">
          <p class="review-card__quote">“${escapeHtml(review.quote)}”</p>
          <footer class="review-card__footer">
            <p class="review-card__author">${escapeHtml(review.author)}</p>
            <p class="review-card__meta">${escapeHtml(
              review.context
            )} · ${escapeHtml(review.dishMentioned)}</p>
          </footer>
        </blockquote>
      `
    ).join('');
  }
}

function initPastries() {
  const pastriesSection = document.getElementById('pastries');
  const allMenuItems = [...SIGNATURE_PASTRIES, ...COUNTER_LEDGER_ITEMS];

  pastriesSection?.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-category-tab]');
    if (tabBtn) {
      state.selectedCategory = tabBtn.getAttribute('data-category-tab') || 'all';
      renderPastriesSection();
      return;
    }

    const addBtn = e.target.closest('[data-add-item]');
    if (addBtn) {
      const id = addBtn.getAttribute('data-add-item');
      const found = allMenuItems.find((item) => item.id === id);
      if (found) {
        addItemToCart({
          id: found.id,
          name: found.name,
          priceInr: found.priceInr,
        });
      }
    }
  });

  renderPastriesSection();
  renderGuestReviews();
}

// ============================================================================
// Visit Us: Live IST Opening Hours, Evening Rhythm & Map Toggle
// ============================================================================
function initVisitSection() {
  const statusLabel = document.getElementById('open-status-label');
  const statusSublabel = document.getElementById('open-status-sublabel');
  const rhythmList = document.getElementById('evening-rhythm-list');

  const status = getOpenStatus(new Date());
  if (statusLabel) statusLabel.textContent = status.label;
  if (statusSublabel) statusSublabel.textContent = status.sublabel;

  if (rhythmList) {
    rhythmList.innerHTML = EVENING_RHYTHM.map(
      (item) => `
        <div>
          <div class="rhythm-row__top tabular-nums">
            <span class="rhythm-row__slot">${escapeHtml(item.slot)}</span>
            <span class="rhythm-row__note">${escapeHtml(item.note)}</span>
          </div>
          <div class="rhythm-bar">
            <div
              class="rhythm-bar__fill ${
                item.level >= 80 ? 'rhythm-bar__fill--peak' : ''
              }"
              style="width: ${item.level}%"
            ></div>
          </div>
        </div>
      `
    ).join('');
  }

  const btnIllustrated = document.getElementById('map-btn-illustrated');
  const btnInteractive = document.getElementById('map-btn-interactive');
  const viewIllustrated = document.getElementById('map-view-illustrated');
  const viewInteractive = document.getElementById('map-view-interactive');
  let iframeMounted = false;

  const setMapMode = (mode) => {
    state.mapMode = mode;
    const isInteractive = mode === 'interactive';
    btnIllustrated?.classList.toggle('is-active', !isInteractive);
    btnIllustrated?.setAttribute('aria-pressed', String(!isInteractive));
    btnInteractive?.classList.toggle('is-active', isInteractive);
    btnInteractive?.setAttribute('aria-pressed', String(isInteractive));

    if (viewIllustrated) viewIllustrated.hidden = isInteractive;
    if (viewInteractive) {
      viewInteractive.hidden = !isInteractive;
      if (isInteractive && !iframeMounted) {
        iframeMounted = true;
        viewInteractive.innerHTML = `<iframe title="The Baker &amp; Co on Google Maps — Eranhipalam, Kozhikode" src="${BUSINESS_INFO.googleMapsEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="map-iframe"></iframe>`;
      }
    }
  };

  btnIllustrated?.addEventListener('click', () => setMapMode('illustrated'));
  btnInteractive?.addEventListener('click', () => setMapMode('interactive'));
}

// ============================================================================
// Order Online Slide-Over Drawer
// ============================================================================
function openOrderDrawer() {
  state.drawerOpen = true;
  const drawer = document.getElementById('order-drawer');
  if (drawer) drawer.hidden = false;
  renderOrderDrawer();
}

function closeOrderDrawer() {
  state.drawerOpen = false;
  const drawer = document.getElementById('order-drawer');
  if (drawer) drawer.hidden = true;
}

function renderOrderDrawer() {
  const body = document.getElementById('order-drawer-body');
  if (!body) return;

  if (state.confirmedOrder) {
    const order = state.confirmedOrder;
    body.innerHTML = `
      <div class="receipt-card">
        <div>
          <p class="receipt-kicker">Order Prepared · Ref #${escapeHtml(
            order.orderRef
          )}</p>
          <h3 class="receipt-title">Ready to Confirm with Our Counter</h3>
          <p class="receipt-desc">
            Your order summary (${formatINR(
              order.totalInr
            )}) is ready. Send it directly via WhatsApp or call our Eranhipalam
            counter to lock in your pickup or delivery slot.
          </p>
        </div>
        <pre class="receipt-pre">${escapeHtml(order.summaryText)}</pre>
        <div class="receipt-actions">
          <a
            href="${escapeHtml(order.whatsappUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="receipt-whatsapp-btn"
          >
            <span>Send Order on WhatsApp</span>
            ${ICONS.external}
          </a>
          <div class="receipt-secondary-row">
            <button type="button" class="receipt-secondary-btn" data-copy-summary>
              ${
                state.copiedSummary
                  ? `${ICONS.check}<span>Copied</span>`
                  : `${ICONS.copy}<span>Copy Summary</span>`
              }
            </button>
            <a href="${BUSINESS_INFO.phoneHref}" class="receipt-secondary-btn">
              ${ICONS.phone}<span>Call Counter</span>
            </a>
          </div>
          <button type="button" class="receipt-reset-btn" data-reset-receipt>
            Start another pastry box
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (state.cart.length === 0) {
    const quickPicks = SIGNATURE_PASTRIES.slice(0, 3);
    body.innerHTML = `
      <div class="drawer-empty">
        <p class="drawer-empty__title">Your pastry box is currently empty.</p>
        <p class="drawer-empty__sub">
          Add house-favourite slices or a whole celebration cake to arrange
          pickup or Kozhikode delivery.
        </p>
      </div>
      <div class="quick-picks">
        <p class="quick-picks__kicker">Quick-Add Counter Favourites</p>
        <div class="quick-picks__list">
          ${quickPicks
            .map(
              (item) => `
              <div class="quick-pick-card">
                <div>
                  <p class="quick-pick-card__name">${escapeHtml(item.name)}</p>
                  <p class="quick-pick-card__meta tabular-nums">${formatINR(
                    item.priceInr
                  )} · ${escapeHtml(item.servingNote)}</p>
                </div>
                <button
                  type="button"
                  class="add-box-btn"
                  aria-label="Quick add ${escapeHtml(item.name)}"
                  data-quick-add="${item.id}"
                >
                  ${ICONS.plus}<span>Add</span>
                </button>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
    return;
  }

  const totals = calculateOrderTotals(state.cart, state.fulfillment);
  const isDelivery = state.fulfillment === 'delivery';

  body.innerHTML = `
    <div class="fulfillment-toggle">
      <button
        type="button"
        class="fulfillment-btn ${!isDelivery ? 'is-active-pickup' : ''}"
        aria-pressed="${!isDelivery}"
        data-set-fulfillment="pickup"
      >
        Counter Pickup
      </button>
      <button
        type="button"
        class="fulfillment-btn ${isDelivery ? 'is-active-delivery' : ''}"
        aria-pressed="${isDelivery}"
        data-set-fulfillment="delivery"
      >
        Kozhikode Delivery
      </button>
    </div>

    <ul class="cart-list">
      ${state.cart
        .map(
          (entry) => `
          <li class="cart-item">
            <div class="cart-item__info">
              <p class="cart-item__name">${escapeHtml(entry.name)}</p>
              <p class="cart-item__each tabular-nums">${formatINR(
                entry.priceInr
              )} each</p>
            </div>
            <div class="cart-item__controls">
              <div class="qty-stepper">
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Decrease quantity of ${escapeHtml(entry.name)}"
                  data-qty-dec="${entry.id}"
                >
                  ${ICONS.minus}
                </button>
                <span class="qty-val tabular-nums">${entry.quantity}</span>
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Increase quantity of ${escapeHtml(entry.name)}"
                  data-qty-inc="${entry.id}"
                >
                  ${ICONS.plus}
                </button>
              </div>
              <span class="cart-item__line-total tabular-nums">${formatINR(
                entry.priceInr * entry.quantity
              )}</span>
              <button
                type="button"
                class="cart-remove-btn"
                aria-label="Remove ${escapeHtml(entry.name)}"
                data-remove-item="${entry.id}"
              >
                ${ICONS.trash}
              </button>
            </div>
          </li>
        `
        )
        .join('')}
    </ul>

    <div class="totals-card tabular-nums">
      <div class="totals-row">
        <span>Subtotal (${totals.itemCount} items)</span>
        <span>${formatINR(totals.subtotalInr)}</span>
      </div>
      <div class="totals-row">
        <span>${
          isDelivery ? 'Kozhikode Local Delivery' : 'Pickup at OP Raman Rd'
        }</span>
        <span>${
          totals.deliveryFeeInr === 0 ? 'Free' : formatINR(totals.deliveryFeeInr)
        }</span>
      </div>
      ${
        isDelivery && !totals.qualifiesForFreeDelivery
          ? `<p class="totals-hint">Add ${formatINR(
              totals.amountToFreeDeliveryInr
            )} more for complimentary delivery (free over ${formatINR(
              FREE_DELIVERY_THRESHOLD_INR
            )}).</p>`
          : ''
      }
      <div class="totals-grand">
        <span>Estimated Total</span>
        <span>${formatINR(totals.totalInr)}</span>
      </div>
    </div>

    <form id="pastry-order-form" class="order-form" novalidate>
      <div>
        <label for="order-name" class="order-label">Your Name *</label>
        <input
          id="order-name"
          name="customerName"
          type="text"
          required
          value="${escapeHtml(state.orderForm.customerName)}"
          placeholder="e.g. Meera Nair"
          class="order-input"
        />
      </div>

      <div>
        <label for="order-phone" class="order-label">Phone Number *</label>
        <input
          id="order-phone"
          name="phone"
          type="tel"
          required
          value="${escapeHtml(state.orderForm.phone)}"
          placeholder="+91 98470 00000"
          class="order-input"
        />
      </div>

      ${
        isDelivery
          ? `
        <div>
          <label for="order-address" class="order-label">Kozhikode Delivery Address *</label>
          <input
            id="order-address"
            name="address"
            type="text"
            required
            value="${escapeHtml(state.orderForm.address)}"
            placeholder="House / Flat, Street, Landmark (Kozhikode)"
            class="order-input"
          />
        </div>
      `
          : ''
      }

      <div>
        <label for="order-notes" class="order-label">Cake Message or Timing Note</label>
        <input
          id="order-notes"
          name="notes"
          type="text"
          value="${escapeHtml(state.orderForm.notes)}"
          placeholder="e.g. Pickup at 7:30 PM, Happy Birthday plaque"
          class="order-input"
        />
      </div>

      ${
        state.orderError
          ? `<p role="alert" class="order-error">${escapeHtml(
              state.orderError
            )}</p>`
          : ''
      }

      <button type="submit" class="order-submit-btn">
        Confirm Order · ${formatINR(totals.totalInr)}
      </button>
    </form>
  `;
}

function initOrderDrawer() {
  const body = document.getElementById('order-drawer-body');
  if (!body) return;

  body.addEventListener('click', async (e) => {
    const quickBtn = e.target.closest('[data-quick-add]');
    if (quickBtn) {
      const id = quickBtn.getAttribute('data-quick-add');
      const found = SIGNATURE_PASTRIES.find((p) => p.id === id);
      if (found) {
        addItemToCart({
          id: found.id,
          name: found.name,
          priceInr: found.priceInr,
        });
      }
      return;
    }

    const fulfillBtn = e.target.closest('[data-set-fulfillment]');
    if (fulfillBtn) {
      state.fulfillment = fulfillBtn.getAttribute('data-set-fulfillment');
      state.orderError = null;
      renderOrderDrawer();
      return;
    }

    const decBtn = e.target.closest('[data-qty-dec]');
    if (decBtn) {
      updateCartQty(decBtn.getAttribute('data-qty-dec'), -1);
      return;
    }

    const incBtn = e.target.closest('[data-qty-inc]');
    if (incBtn) {
      updateCartQty(incBtn.getAttribute('data-qty-inc'), 1);
      return;
    }

    const remBtn = e.target.closest('[data-remove-item]');
    if (remBtn) {
      removeCartItem(remBtn.getAttribute('data-remove-item'));
      return;
    }

    const copyBtn = e.target.closest('[data-copy-summary]');
    if (copyBtn && state.confirmedOrder) {
      try {
        await navigator.clipboard.writeText(state.confirmedOrder.summaryText);
        state.copiedSummary = true;
        renderOrderDrawer();
        window.setTimeout(() => {
          state.copiedSummary = false;
          if (state.confirmedOrder) renderOrderDrawer();
        }, 1800);
      } catch {
        // Clipboard unavailable
      }
      return;
    }

    const resetBtn = e.target.closest('[data-reset-receipt]');
    if (resetBtn) {
      state.confirmedOrder = null;
      renderOrderDrawer();
    }
  });

  body.addEventListener('input', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.name in state.orderForm) {
      state.orderForm[target.name] = target.value;
      if (state.orderError) {
        state.orderError = null;
        const alertEl = body.querySelector('[role="alert"]');
        if (alertEl) alertEl.remove();
      }
    }
  });

  body.addEventListener('submit', (e) => {
    const form = e.target.closest('#pastry-order-form');
    if (!form) return;
    e.preventDefault();

    const totals = calculateOrderTotals(state.cart, state.fulfillment);
    const validation = validateOrderForm({
      customerName: state.orderForm.customerName,
      phone: state.orderForm.phone,
      address: state.orderForm.address,
      fulfillment: state.fulfillment,
      itemCount: totals.itemCount,
    });

    if (!validation.valid) {
      state.orderError = validation.error || 'Please review your details.';
      renderOrderDrawer();
      return;
    }

    state.orderError = null;
    const summaryText = buildWhatsAppOrderMessage({
      entries: state.cart,
      fulfillment: state.fulfillment,
      customerName: state.orderForm.customerName,
      phone: state.orderForm.phone,
      address: state.orderForm.address,
      notes: state.orderForm.notes,
    });
    const whatsappUrl = `https://wa.me/${
      BUSINESS_INFO.whatsappDigits
    }?text=${encodeURIComponent(summaryText)}`;

    state.confirmedOrder = {
      orderRef: generateOrderReference(state.orderForm.phone, totals.totalInr),
      whatsappUrl,
      summaryText,
      totalInr: totals.totalInr,
    };
    state.cart = [];
    syncOrderButtonLabels();
    renderOrderDrawer();
  });
}

// ============================================================================
// Footer Newsletter Form
// ============================================================================
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  const firstNameInput = document.getElementById('footer-first-name');
  const emailInput = document.getElementById('footer-email');
  const monthSelect = document.getElementById('footer-celebration-month');
  const errorEl = document.getElementById('newsletter-error');
  const successBox = document.getElementById('newsletter-success');
  const successTitle = document.getElementById('newsletter-success-title');
  const resetBtn = document.getElementById('newsletter-reset-btn');
  const yearEl = document.getElementById('copyright-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  emailInput?.addEventListener('input', () => {
    if (errorEl) errorEl.hidden = true;
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = firstNameInput?.value || '';
    const email = emailInput?.value || '';
    const check = validateNewsletterForm({ firstName, email });

    if (!check.valid) {
      if (errorEl) {
        errorEl.textContent = check.error || 'Please check your email address.';
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) errorEl.hidden = true;
    if (form) form.hidden = true;
    if (successTitle) {
      successTitle.textContent = `Merci, ${firstName.trim() || 'Friend'}!`;
    }
    if (successBox) successBox.hidden = false;
  });

  resetBtn?.addEventListener('click', () => {
    if (firstNameInput) firstNameInput.value = '';
    if (emailInput) emailInput.value = '';
    if (monthSelect) monthSelect.value = '';
    if (successBox) successBox.hidden = true;
    if (form) form.hidden = false;
  });
}

// ============================================================================
// Scroll Reveal Animations (IntersectionObserver)
// ============================================================================
function initScrollReveals() {
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    revealNodes.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealNodes.forEach((el) => observer.observe(el));
}

// ============================================================================
// Boot Application
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderPatisserieMarquee();
  renderScatteredMosaics();
  initNavigation();
  initGallery();
  initPastries();
  initVisitSection();
  initOrderDrawer();
  initNewsletter();
  initScrollReveals();
  syncOrderButtonLabels();
});
