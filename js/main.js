/* Rihab Retreats · "latest" homepage
   Motion: GSAP 3.13 (ScrollTrigger, SplitText, CustomEase) + Lenis.
   Every booking goes to WhatsApp. The number lives here: */
var WHATSAPP = '97460000565';

(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var wa = function (t) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger && window.SplitText);
  var motion = hasGsap && !reduce;
  var lenis = null;

  /* =====================================================
     WHATSAPP LINKS
     ===================================================== */
  $$('[data-wa]').forEach(function (a) { a.href = wa('Hello, I would like to know more about Rihab Retreats in Rawdat Rashid.'); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-book]').forEach(function (a) { a.href = wa('Hello, I would like to book ' + a.dataset.book + '. Could you share availability?'); a.target = '_blank'; a.rel = 'noopener'; });

  /* =====================================================
     TEXT ANIMATION PRIMITIVES
     h = heading chars flip in, a = script chars swing in,
     p = lines rise out of a mask
     ===================================================== */
  var DUR = 1.25, DUR_S = 0.6;
  function split(el) {
    if (el._s) return el._s;
    if (el.hasAttribute('data-p')) el._s = SplitText.create(el, { type: 'lines', linesClass: 'split-line', mask: 'lines' });
    else el._s = SplitText.create(el, { type: 'words,chars', wordsClass: 'split-word', charsClass: 'split-char' });
    return el._s;
  }
  function kind(el) { return el.hasAttribute('data-p') ? 'p' : el.hasAttribute('data-a') ? 'a' : 'h'; }
  function textInit(el) {
    var s = split(el), k = kind(el);
    if (k === 'p') gsap.set(s.lines, { yPercent: 110 });
    else if (k === 'a') gsap.set(s.chars, { opacity: 0, rotateX: -90, x: '-1.2em', transformOrigin: '50% 0%', transformPerspective: 600 });
    else gsap.set(s.chars, { opacity: 0, yPercent: 50, rotateY: 90, transformPerspective: 600 });
  }
  function textIn(el, delay) {
    var s = split(el), k = kind(el), d = delay || 0;
    if (k === 'p') return gsap.fromTo(s.lines, { yPercent: 110 }, { yPercent: 0, duration: DUR, delay: d, stagger: 0.08, ease: 'Out', overwrite: true });
    if (k === 'a') return gsap.fromTo(s.chars, { opacity: 0, rotateX: 90, x: '1.2em', transformOrigin: '50% 100%' }, { opacity: 1, rotateX: 0, x: 0, duration: DUR, delay: d, stagger: 0.035, ease: 'Out', overwrite: true });
    return gsap.fromTo(s.chars, { opacity: 0, yPercent: 50, rotateY: 90 }, { opacity: 1, yPercent: 0, rotateY: 0, duration: DUR, delay: d, stagger: 0.022, ease: 'Out', overwrite: true });
  }
  function textOut(el, delay) {
    var s = split(el), k = kind(el), d = delay || 0;
    if (k === 'p') return gsap.to(s.lines, { yPercent: -110, duration: DUR_S, delay: d, stagger: 0.04, ease: 'In', overwrite: true });
    if (k === 'a') return gsap.to(s.chars, { opacity: 0, rotateX: -90, x: '-1.2em', transformOrigin: '50% 0%', duration: DUR_S, delay: d, stagger: 0.02, ease: 'In', overwrite: true });
    return gsap.to(s.chars, { opacity: 0, yPercent: -50, rotateY: -90, duration: DUR_S, delay: d, stagger: 0.01, ease: 'In', overwrite: true });
  }
  function textsIn(root, delay) { $$('[data-h],[data-a],[data-p]', root).forEach(function (el, i) { textIn(el, (delay || 0) + i * 0.06); }); }
  function textsOut(root) { $$('[data-h],[data-a],[data-p]', root).forEach(function (el) { textOut(el); }); }

  /* =====================================================
     IMAGE SLIDE TRANSITION (slanted wipe + inner zoom)
     ===================================================== */
  function slideTo(slides, from, to, dir) {
    var a = slides[from], b = slides[to];
    if (!motion) { a.classList.remove('is-on'); b.classList.add('is-on'); return; }
    var fwd = dir >= 0;
    b.classList.add('is-on');
    gsap.set(b, { zIndex: 2 }); gsap.set(a, { zIndex: 1 });
    gsap.fromTo(b, { clipPath: fwd ? 'polygon(100% 0%, 100% 0%, 101% 100%, 125% 100%)' : 'polygon(-25% 0%, 0% 0%, 0% 100%, -1% 100%)' },
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: DUR, ease: 'InOut', overwrite: true });
    gsap.fromTo(b.firstElementChild, { scale: 1.5, xPercent: fwd ? 25 : -25 }, { scale: 1, xPercent: 0, duration: DUR, ease: 'InOut', overwrite: true });
    gsap.to(a.firstElementChild, { scale: 1.3, xPercent: fwd ? -20 : 20, duration: DUR, ease: 'InOut', overwrite: true,
      onComplete: function () { a.classList.remove('is-on'); gsap.set(a.firstElementChild, { scale: 1, xPercent: 0 }); } });
  }

  /* A slider whose image, title, text and stats move together. */
  function linked(o) {
    var i = 0, n = o.slides.length, busy = false, timer = 0;
    var pager = o.pager, num = $('.pager-n', pager), bar = $('.pager-bar b', pager);
    function setBar() { num.textContent = i + 1; bar.style.transform = 'scaleX(' + ((i + 1) / n) + ')'; }
    function swap(list, k, mode) {
      if (!list || !list.length) return;
      var cur = list[i], nxt = list[k];
      if (!motion) { cur.classList.remove('is-on'); nxt.classList.add('is-on'); return; }
      if (mode === 'text') {
        textsOut(cur);
        setTimeout(function () { cur.classList.remove('is-on'); nxt.classList.add('is-on'); $$('[data-h],[data-a],[data-p]', nxt).forEach(textInit); textsIn(nxt, 0.05); if (nxt.matches('[data-p]')) { textInit(nxt); textIn(nxt, 0.05); } }, DUR_S * 1000);
        if (cur.matches('[data-p]')) textOut(cur);
      } else {
        gsap.to(cur, { opacity: 0, y: -16, duration: DUR_S, ease: 'In', onComplete: function () { cur.classList.remove('is-on'); } });
        nxt.classList.add('is-on');
        gsap.fromTo(nxt, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: DUR, delay: DUR_S * 0.8, ease: 'Out' });
      }
    }
    function go(k, dir) {
      k = (k + n) % n; if (k === i || busy) return;
      busy = true; setTimeout(function () { busy = false; }, DUR * 1000);
      slideTo(o.slides, i, k, dir);
      swap(o.titles, k, 'text'); swap(o.texts, k, o.textMode || 'text'); swap(o.panels, k, 'fade');
      i = k; setBar();
    }
    $('.pager-next', pager).addEventListener('click', function () { go(i + 1, 1); restart(); });
    $('.pager-prev', pager).addEventListener('click', function () { go(i - 1, -1); restart(); });
    function restart() { if (!o.auto) return; clearInterval(timer); timer = setInterval(function () { if (o.visible()) go(i + 1, 1); }, o.auto); }
    setBar(); restart();
    return { go: go };
  }

  linked({ slides: $$('.reasons-slider .slide'), pager: $('.reasons-slider .pager'), titles: $$('[data-slide-title]'), texts: $$('[data-slide-text]'), textMode: 'fade', auto: 6000, visible: inView($('#reasons')) });
  linked({ slides: $$('#rtSlider .slide'), pager: $('#rtPager'), titles: $$('[data-rt-title]'), panels: $$('.rt-stats [data-rt-panel]').concat([]), texts: $$('.rt-texts [data-rt-panel]'), textMode: 'fade' });
  var gw = $('.gal-wide');
  linked({ slides: $$('.slide', gw), pager: $('.pager', gw), auto: 4500, visible: inView(gw) });

  function inView(el) { return function () { var r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }; }

  /* =====================================================
     HERO: by day / by night
     ===================================================== */
  var toggle = $('.toggle');
  toggle.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var day = b.dataset.time === 'day', night = $('#heroNight');
    if (!day && night.dataset.src) { night.src = night.dataset.src; night.removeAttribute('data-src'); }   /* the 6 MB fire GIF loads only when asked for */
    $$('button', toggle).forEach(function (x) { x.classList.toggle('is-on', x === b); });
    toggle.classList.toggle('day', day);
    $('#heroDay').classList.toggle('is-on', day);
    $('#heroNight').classList.toggle('is-on', !day);
  });

  /* =====================================================
     AMENITIES: list items also work on click
     ===================================================== */
  var amenItems = $$('#amenList li'), amenImgs = $$('.amen-media img'), amenTexts = $$('.amen-text');
  function setAmen(k) {
    amenItems.forEach(function (li, j) { li.classList.toggle('is-on', j === k); });
    amenImgs.forEach(function (im, j) { im.classList.toggle('is-on', j === k); });
    amenTexts.forEach(function (t, j) { t.classList.toggle('is-on', j === k); });
  }
  amenItems.forEach(function (li, k) { li.style.cursor = 'pointer'; li.addEventListener('click', function () { setAmen(k); }); });

  /* =====================================================
     FAQ ("good to know")
     ===================================================== */
  $$('.fact-q').forEach(function (q) {
    var a = q.nextElementSibling;
    q.addEventListener('click', function () {
      var open = q.getAttribute('aria-expanded') !== 'true';
      $$('.fact-q[aria-expanded="true"]').forEach(function (o) { if (o !== q) { o.setAttribute('aria-expanded', 'false'); close(o.nextElementSibling); } });
      q.setAttribute('aria-expanded', open);
      open ? openA(a) : close(a);
    });
  });
  function openA(a) { if (!motion) { a.style.height = 'auto'; return; } gsap.fromTo(a, { height: 0 }, { height: 'auto', duration: 0.9, ease: 'Out', onComplete: refresh }); }
  function close(a) { if (!motion) { a.style.height = '0'; return; } gsap.to(a, { height: 0, duration: 0.6, ease: 'InOut', onComplete: refresh }); }
  function refresh() { if (motion) ScrollTrigger.refresh(); }

  /* =====================================================
     PLAN-A-STAY MODAL → WhatsApp message
     ===================================================== */
  var modal = $('#modal'), fWhat = $('#fWhat'), fDate = $('#fDate'), fCount = $('#fCount'), fName = $('#fName'), fPrev = $('#fPreview'), fSend = $('#fSend'), fLab = $('#fCountLabel');
  fDate.min = new Date().toISOString().slice(0, 10);
  function isCourt() { return /court|pitch/.test(fWhat.value); }
  function build() {
    var s = 'Hello' + (fName.value.trim() ? ', this is ' + fName.value.trim() : '') + '. I would like to book ' + fWhat.value;
    if (fDate.value) s += ' on ' + new Date(fDate.value + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    if (fCount.value) s += isCourt() ? ' for ' + fCount.value + ' players' : ' for ' + fCount.value + ' guests';
    return s + '. Is it available?';
  }
  function update() { fLab.textContent = isCourt() ? 'Players' : 'Guests'; var t = build(); fPrev.textContent = t; fSend.href = wa(t); }
  [fWhat, fDate, fCount, fName].forEach(function (el) { el.addEventListener('input', update); el.addEventListener('change', update); });
  $('#planForm').addEventListener('submit', function (e) { e.preventDefault(); window.open(fSend.href, '_blank', 'noopener'); });
  update();
  var lastFocus = null;
  function openModal(preset) {
    if (preset) fWhat.value = preset; update();
    lastFocus = document.activeElement;
    modal.hidden = false;
    if (lenis) lenis.stop();
    if (motion) { gsap.fromTo('.modal-back', { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'Out' }); gsap.fromTo('.modal-card', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'Out' }); }
    setTimeout(function () { fWhat.focus(); }, 50);
  }
  function closeModal() {
    var done = function () { modal.hidden = true; if (lenis) lenis.start(); if (lastFocus) lastFocus.focus(); };
    if (!motion) return done();
    gsap.to('.modal-card', { y: 40, opacity: 0, duration: 0.5, ease: 'In' });
    gsap.to('.modal-back', { opacity: 0, duration: 0.5, ease: 'In', onComplete: done });
  }
  $$('[data-modal]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); openModal(); }); });
  $$('[data-court]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); openModal('the padel court'); }); });
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* =====================================================
     STATIC FALLBACK (no GSAP or reduced motion)
     ===================================================== */
  var body = document.body;
  if (!motion) {
    document.documentElement.classList.add('no-motion');
    var pre = $('#pre'); if (pre) pre.remove();
    var secs = $$('main > section');
    var theme = function () {
      var hit = null;
      secs.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= 60 && r.bottom > 60) hit = s; });
      body.classList.toggle('ui-light', !!hit && hit.dataset.bg === 'light');
    };
    window.addEventListener('scroll', theme, { passive: true }); theme();
    $$('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); $(id).scrollIntoView(); } }); });
    return;
  }

  /* =====================================================
     MOTION SETUP
     ===================================================== */
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create('Out', '0.25,1,0.5,1');
  CustomEase.create('InOut', '0.75,0,0.25,1');
  CustomEase.create('In', '0.5,0,0.75,0');
  gsap.config({ force3D: true });

  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
  lenis.stop();

  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var el = $(id); if (!el) return;
      e.preventDefault();
      lenis.scrollTo(id === '#top' ? 0 : el, { duration: 2, easing: gsap.parseEase('InOut') });
    });
  });

  var ui = $$('[data-ui]');
  gsap.set(ui, { opacity: 0 });

  /* hide every scroll-revealed text up front so nothing flashes */
  /* web fonts come from Google: wait for them, but never more than 0.7 s */
  var whenFonts = Promise.race([document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(), new Promise(function (r) { setTimeout(r, 700); })]);
  var heroImg = $('#heroDay img');
  var whenImg = new Promise(function (res) { if (heroImg.complete && heroImg.naturalWidth) res(); else { heroImg.onload = res; heroImg.onerror = res; } });

  Promise.all([whenFonts, whenImg]).then(function () {
    $$('[data-h],[data-a],[data-p]').forEach(textInit);
    intro();
  });

  /* =====================================================
     PRELOADER → the arch opens into the fire
     ===================================================== */
  function intro() {
    var pre = $('#pre'), win = $('#preWindow');
    var vw = innerWidth, vh = innerHeight, desk = vw > 900;
    var aw = desk ? Math.min(vw * 0.3, vh * 0.62) : vw * 0.62, ah = desk ? vh * 0.86 : vh * 0.7;
    var baseY = vh;                                   /* the arch rises from the bottom edge */
    var rings = $$('.pre-ring'), gap = desk ? 26 : 14;
    gsap.set(win, { width: aw, height: 0, top: baseY, yPercent: -100, xPercent: -50, x: 0, y: 0, borderRadius: aw / 2 + 'px ' + aw / 2 + 'px 0 0' });
    rings.forEach(function (r, i) {
      var g = (i + 1) * gap;
      gsap.set(r, { width: aw + 2 * g, height: 0, top: baseY, yPercent: -100, xPercent: -50, borderRadius: (aw / 2 + g) + 'px ' + (aw / 2 + g) + 'px 0 0' });
    });
    /* like a door: the arch waits for the first scroll, tap or key (or 0.6 s) */
    /* listen from the start, so a scroll made while the title is still animating counts too */
    var evs = ['wheel', 'touchstart', 'keydown', 'pointerdown'], asked = false, paused = false;
    var go = function () {
      asked = true;
      if (!paused) return;
      paused = false; evs.forEach(function (e) { removeEventListener(e, go); }); tl.resume();
    };
    evs.forEach(function (e) { addEventListener(e, go, { passive: true }); });
    var waitForVisitor = function () {
      paused = true;
      if (asked) { setTimeout(go, 0); return; }
      setTimeout(go, 600);
    };
    /* keep the photo still on screen while the arch grows, so it lands exactly on the hero frame */
    var winImg = $('img', win);
    var holdImg = function () { var r = win.getBoundingClientRect(); winImg.style.left = -r.left + 'px'; winImg.style.top = -r.top + 'px'; };
    holdImg();
    gsap.set('.pre-mark', { opacity: 0, scale: 0.6 });
    gsap.set('.pre-foot', { opacity: 0, y: 20 });

    var tl = gsap.timeline({ onUpdate: holdImg });
    tl.to('.pre-mark', { opacity: 1, scale: 1, duration: 1.2, ease: 'Out' }, 0.2)
      .add(function () { gsap.set(['.pre-title', '.pre-l', '.pre-r'], { opacity: 1 }); textsIn($('.pre-title'), 0); textIn($('.pre-l'), 0.3); textIn($('.pre-r'), 0.3); }, 0.4)
      .to('.pre-foot', { opacity: 1, y: 0, duration: 1, ease: 'Out' }, 0.6)
      .to('.pre-frame', { opacity: 1, duration: 1.2, ease: 'Out' }, 0.6)
      .to('.pre-ghost', { opacity: 1, duration: 1.6, ease: 'Out' }, 0.6)
      .addPause(1.3, waitForVisitor)
      .to(win, { height: ah, duration: 1.1, ease: 'InOut' }, 1.35)
      .to(rings, { height: function (i) { return ah + (i + 1) * gap; }, duration: 1.2, ease: 'InOut', stagger: 0.06 }, 1.35)
      .add(function () { textsOut($('.pre-title')); textOut($('.pre-l')); textOut($('.pre-r')); }, 2.2)
      .to(['.pre-mark', '.pre-foot', '.pre-ghost', '.pre-frame', rings], { opacity: 0, duration: 0.5, ease: 'In' }, 2.2)
      .to(win, { width: vw, height: vh, top: vh, borderRadius: '0px 0px 0 0', duration: 1.2, ease: 'InOut' }, 2.4)
      .add(function () {
        textsIn($('#heroCopy'), 0);
        gsap.fromTo(['.toggle', '.hero-cta'], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: DUR, ease: 'Out', stagger: 0.1, delay: 0.5 });
        gsap.to(ui, { opacity: 1, duration: 1.2, ease: 'Out', delay: 0.4 });
      }, 3.3)
      .set(pre, { display: 'none' }, 3.6)
      .add(function () { lenis.start(); buildScroll(); }, 3.6);
  }

  /* =====================================================
     SCROLL CHOREOGRAPHY
     ===================================================== */
  function buildScroll() {
    var mm = gsap.matchMedia();
    var desk = window.matchMedia('(min-width: 901px)').matches;
    var orbP = 0, amenOrbP = 0, hospP = 0;

    /* ---- 1. hero: copy lifts away, the sky orb rises over the fire ---- */
    var orb = $('#orb');
    var orbEnd = function () { return 0; };   /* rests with its top on the top edge, photo visible in the corners */
    var heroTl = gsap.timeline({ scrollTrigger: { trigger: '#top', start: 'top top', end: '+=240%', pin: '#heroPin', scrub: 1, invalidateOnRefresh: true,
      onUpdate: function (s) { orbP = s.progress; } } });
    heroTl.to('#heroCopy', { yPercent: -18, opacity: 0, ease: 'none', duration: 0.4 }, 0)
      .to('.hero-spots', { opacity: 0, ease: 'none', duration: 0.25 }, 0)
      .to('#heroDay', { y: function () { return Math.min(0, innerHeight - $('#heroDay').offsetHeight); }, ease: 'none', duration: 0.55 }, 0)
      .to('#heroNight', { scale: 1.08, ease: 'none', duration: 1 }, 0)
      .fromTo(orb, { y: function () { return innerHeight; } }, { y: orbEnd, ease: 'none', duration: 0.8 }, 0.5)
      .fromTo('#orbCopy', { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'Out', duration: 0.2 }, 1.15);

    /* ---- 2. reasons: tall image parallax handled by the generic parallax ---- */

    /* ---- 5. journey: horizontal on desktop ---- */
    var hz = null, track = $('#journeyTrack'), route = $('#routePath'), rLen = route.getTotalLength();
    gsap.set(route, { strokeDasharray: rLen, strokeDashoffset: rLen });
    gsap.set('.stop', { opacity: 0, y: 14 });
    if (desk) {
      var jMap = $('.j-map');
      var dist = function () { return jMap.offsetLeft - track.offsetLeft; };   /* stop with the map panel exactly filling the screen */
      hz = gsap.to(track, { x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: '#journey', start: 'top top', end: function () { return '+=' + dist(); }, pin: '#journeyPin', scrub: 1, invalidateOnRefresh: true } });
      gsap.to(route, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.j-map', containerAnimation: hz, start: 'left 70%', end: 'right right', scrub: true } });
      $$('.stop').forEach(function (s, k) {
        gsap.to(s, { opacity: 1, y: 0, duration: 1, ease: 'Out', scrollTrigger: { trigger: '.j-map', containerAnimation: hz, start: 'left ' + (55 - k * 9) + '%', toggleActions: 'play none none reverse' } });
      });
      /* the section's palm + Sidra corners give way to the map's own hanging Sidra */
      gsap.to('.journey-pin > .fx-corner', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.j-map', containerAnimation: hz, start: 'left 75%', end: 'left 25%', scrub: true } });
      gsap.fromTo('.j-img .fx-scene', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.j-img', containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } });
    } else {
      gsap.to(route, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.route', start: 'top 85%', end: 'bottom 50%', scrub: true } });
      gsap.to('.stop', { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'Out', scrollTrigger: { trigger: '.route', start: 'top 80%' } });
    }

    /* ---- 6/3/9/10: parallax images ---- */
    $$('[data-parallax]').forEach(function (img) {
      var w = img.closest('[data-parallax-wrap]');
      gsap.fromTo(img, { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
    });
    /* bleed clouds lift and part at different speeds as the section scrolls by */
    $$('.bc-row').forEach(function (r, i) {
      gsap.fromTo(r, { yPercent: 0 }, { yPercent: -(10 + i * 18), xPercent: (i ? 4 : -4), ease: 'none', scrollTrigger: { trigger: '.bleed', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.fromTo('.bleed-media .fx-scene', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.bleed', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* ---- 8. amenities: list steps through, then a cream orb rises ---- */
    var aOrb = $('#amenOrb'), nA = amenItems.length, curA = 0;
    var amenTl = gsap.timeline({ scrollTrigger: { trigger: '#courts', start: 'top top', end: '+=' + (nA * 70 + 90) + '%', pin: '#amenPin', scrub: 1, invalidateOnRefresh: true,
      onUpdate: function (s) {
        amenOrbP = s.progress;
        var k = Math.min(nA - 1, Math.floor(s.progress / 0.8 * nA));
        if (k !== curA) { curA = k; setAmen(k); }
      } } });
    amenTl.to({}, { duration: 0.8 })
      .fromTo(aOrb, { y: function () { return innerHeight; } }, { y: function () {   /* stop as soon as the circle covers all four corners, so the evening title follows straight on (no empty cream hold) */
        var r = aOrb.offsetHeight / 2;
        return Math.sqrt(Math.max(0, r * r - innerWidth * innerWidth / 4)) - r - 20;
      }, ease: 'none', duration: 0.2 });

    /* ---- 9. detail block slides in ---- */
    gsap.fromTo('.detail-block', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'InOut', scrollTrigger: { trigger: '.detail', start: 'top 75%' } });

    /* ---- 11. hospitality (ERA-style): two panels rise into a cream frame and join, the window opens to full screen,
           the title appears, the photo drifts up and the story comes in. Sidr and palm grow from the frame's corners. ---- */
    var hospShown = false, hv = { l: 1, r: 1, open: 0, drift: 0 };
    var hL = $('.hosp-half--l'), hR = $('.hosp-half--r'), hImgs = $$('.hosp-half img');
    function hospDraw() {
      var desk = innerWidth > 900, o = 1 - hv.open;
      var t = (desk ? 18.5 : 20) * o, sd = (desk ? 22 : 7) * o, g = 0.3 * o, c = 50 + g;
      hL.style.clipPath = 'inset(' + t + '% ' + c + '% ' + t + '% ' + sd + '%)';
      hR.style.clipPath = 'inset(' + t + '% ' + sd + '% ' + t + '% ' + c + '%)';
      hL.style.transform = 'translateY(' + (hv.l * 6) + 'vh)';
      hR.style.transform = 'translateY(' + (hv.r * 30) + 'vh)';
      var y = -hv.drift * 15;
      hImgs.forEach(function (im) { im.style.transform = 'translateY(' + y + '%)'; });
    }
    hospDraw();
    gsap.timeline({ scrollTrigger: { trigger: '.hosp', start: 'top top', end: '+=320%', pin: '#hospPin', scrub: 1,
      onUpdate: function (s) {
        hospP = s.progress;
        if (s.progress > 0.74 && !hospShown) { hospShown = true; textsIn($('#hospCopy'), 0); }
        if (s.progress < 0.6 && hospShown) { hospShown = false; $$('[data-h],[data-a],[data-p]', $('#hospCopy')).forEach(textInit); }
      } } })
      .to(hv, { l: 0, ease: 'power2.out', duration: 0.26, onUpdate: hospDraw }, 0)
      .to(hv, { r: 0, ease: 'power2.out', duration: 0.34, onUpdate: hospDraw }, 0)
      .fromTo('.hosp-plant', { y: '15vh' }, { y: 0, ease: 'power2.out', duration: 0.26 }, 0)
      .to(hv, { open: 1, ease: 'power1.inOut', duration: 0.28, onUpdate: hospDraw }, 0.36)
      .to('.hosp-plant--l', { x: '-22vw', y: '18vh', scaleX: -1.8, scaleY: 1.8, rotation: -14, ease: 'power1.in', duration: 0.3 }, 0.36)
      .to('.hosp-plant--r', { x: '22vw', y: '14vh', scale: 1.8, rotation: 12, ease: 'power1.in', duration: 0.3 }, 0.36)
      .fromTo('#hospWord', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'power2.out', duration: 0.14 }, 0.5)
      .to(hv, { drift: 1, ease: 'none', duration: 0.36, onUpdate: hospDraw }, 0.64)
      .to('#hospWord', { yPercent: -140, ease: 'none', duration: 0.24 }, 0.66)
      .to('.hosp-shade', { opacity: 1, ease: 'none', duration: 0.16 }, 0.66)
      .to('#hospCopy', { opacity: 1, duration: 0.08 }, 0.74)
      .to('#hospBtn', { opacity: 1, duration: 0.1 }, 0.78)
      .to({}, { duration: 0.06 });

    /* ---- 13. finale: the image folds up into a band, the footer appears ---- */
    var footShown = false;
    gsap.timeline({ scrollTrigger: { trigger: '#footer', start: 'top top', end: '+=120%', pin: '#finalePin', scrub: 1,
      onUpdate: function (s) {
        if (s.progress > 0.55 && !footShown) { footShown = true; gsap.fromTo('.foot > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: DUR, ease: 'Out' }); }
        if (s.progress < 0.4 && footShown) footShown = false;
      } } })
      .to('#finaleCta', { yPercent: -25, opacity: 0, ease: 'none', duration: 0.4 }, 0)
      .fromTo('#finaleMedia', { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 11% 80% 11%)', ease: 'none', duration: 0.6 }, 0.1)
      .fromTo('#finaleMedia .fx-cover', { yPercent: 0 }, { yPercent: -38, ease: 'none', duration: 0.6 }, 0.1)
      .fromTo('#foot', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.5);
    $$('[data-h],[data-a],[data-p]', $('#finaleCta')).forEach(function (el) {
      ScrollTrigger.create({ trigger: '#footer', start: 'top 70%', onEnter: function () { textIn(el); }, onLeaveBack: function () { textInit(el); } });
    });

    /* ---- generic scroll reveals for every other text ---- */
    var managed = '.pre, #heroCopy, [data-slide-title]:not(.is-on), [data-rt-title]:not(.is-on), #hospCopy, #finaleCta, [data-slide-text], .rt-texts';
    $$('main [data-h], main [data-a], main [data-p]').forEach(function (el) {
      if (el.closest(managed)) return;
      var inTrack = hz && el.closest('#journeyTrack') && !el.closest('.j-title');
      ScrollTrigger.create({
        trigger: el.closest('.j-panel') && inTrack ? el.closest('.j-panel') : el,
        containerAnimation: inTrack ? hz : undefined,
        start: inTrack ? 'left 85%' : 'top 90%',
        onEnter: function () { textIn(el); },
        onLeaveBack: function () { textInit(el); }
      });
    });

    /* ---- fixed UI: theme, badge spin, scroll bar ---- */
    var sections = $$('main > section'), sbar = $('#sbar'), sNum = $('#sbarNum'), badgeSvg = $('.badge svg');
    var spin = 0;
    gsap.ticker.add(function (t, dt) { spin += dt * 0.006 + Math.abs(lenis.velocity || 0) * 0.15; badgeSvg.style.transform = 'rotate(' + spin.toFixed(2) + 'deg)'; });
    function onScroll() {
      var max = ScrollTrigger.maxScroll(window), p = max ? lenis.scroll / max : 0;
      sbar.style.setProperty('--p', p.toFixed(4));
      sNum.textContent = String(Math.round(p * 100)).padStart(2, '0');
      var hit = null;
      sections.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= 60 && r.bottom > 60) hit = s; });
      var light = !!hit && hit.dataset.bg === 'light';
      if (hit && hit.id === 'courts' && amenOrbP > 0.98) light = true;
      if (hit && hit.id === 'hosp' && hospP < 0.5) light = true;   /* cream frame around the panels */
      body.classList.toggle('ui-light', light);
    }
    lenis.on('scroll', onScroll); onScroll();

    /* drag the scroll-bar number to scrub the page */
    var dragging = false;
    sNum.addEventListener('pointerdown', function (e) { dragging = true; sNum.setPointerCapture(e.pointerId); sNum.style.cursor = 'grabbing'; });
    sNum.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var r = $('.sbar-track').getBoundingClientRect(), p = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      lenis.scrollTo(p * ScrollTrigger.maxScroll(window), { immediate: true });
    });
    sNum.addEventListener('pointerup', function () { dragging = false; sNum.style.cursor = ''; });

    ScrollTrigger.refresh();
  }
})();
