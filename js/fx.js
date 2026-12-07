/* Rihab Retreats: ambient effects.
   - birds over the photo skies, embers from the finale fire (CSS-animated, built here)
   - the rawda horizon in the concept section: dunes, acacia and sidr trees, a Bedouin
     tent with its fire, grazing Arabian oryx, a camel caravan and a rain pool.
     Drawn as SVG; animated with SMIL. Under reduced motion the scene is drawn still. */
(function () {
  'use strict';
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var seed = 7;
  function rnd(a, b) { seed = (seed * 16807) % 2147483647; return a + (b - a) * ((seed - 1) / 2147483646); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function vars(el, o) { for (var k in o) el.style.setProperty('--' + k, o[k]); }

  /* ---- birds: small loose flocks crossing the sky ---- */
  if (!still) each('.fx-birds', function (box) {
    for (var f = 0; f < 2; f++) {
      var dur = rnd(26, 40), lead = -rnd(0, dur), top = rnd(6, 26), n = Math.round(rnd(2, 4));
      for (var b = 0; b < n; b++) {
        var i = document.createElement('i'), t = top + rnd(-3, 4);
        vars(i, {
          s: rnd(14, 22).toFixed(1) + 'px', d: (dur + rnd(-1.5, 1.5)).toFixed(2) + 's',
          l: (lead - b * rnd(0.4, 1.1)).toFixed(2) + 's', f: rnd(0.28, 0.42).toFixed(2) + 's',
          t: t.toFixed(1) + '%', t2: (t - rnd(2, 9)).toFixed(1) + '%'
        });
        box.appendChild(i);
      }
    }
  });

  /* ---- embers rising from the fire ---- */
  if (!still) each('.fx-embers', function (box) {
    for (var k = 0; k < 22; k++) {
      var i = document.createElement('i');
      vars(i, {
        s: rnd(2, 4).toFixed(1) + 'px', x0: rnd(-5, 5).toFixed(1) + 'vmin', dx: rnd(-8, 8).toFixed(1) + 'vmin',
        dy: -rnd(18, 42).toFixed(1) + 'vmin', d: rnd(2.2, 4.6).toFixed(2) + 's', l: -rnd(0, 4.6).toFixed(2) + 's'
      });
      box.appendChild(i);
    }
  });

  /* ================= the rawda horizon ================= */
  var NS = 'http://www.w3.org/2000/svg';
  var INK = '#17233B', PLUM = '#340C24', SKY = '#B5CEDB';
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function g(parent, x, y, s, extra) {
    var a = { transform: 'translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') };
    for (var k in extra) a[k] = extra[k];
    return el('g', a, parent);
  }
  /* SMIL helpers (skipped under reduced motion) */
  function spin(node, values, dur, begin) {
    if (still) return;
    el('animateTransform', { attributeName: 'transform', type: 'rotate', values: values, dur: dur + 's', begin: (begin || 0) + 's', repeatCount: 'indefinite', calcMode: 'spline',
      keyTimes: values.split(';').map(function (_, i, a) { return (i / (a.length - 1)).toFixed(3); }).join(';'),
      keySplines: values.split(';').slice(1).map(function () { return '.45 0 .55 1'; }).join(';') }, node);
  }
  function anim(node, attr, values, dur, begin) {
    if (still) return;
    el('animate', { attributeName: attr, values: values, dur: dur + 's', begin: (begin || 0) + 's', repeatCount: 'indefinite' }, node);
  }
  /* y of a dune ridge at x (samples the path once it is in the DOM) */
  function ridge(path) {
    var L = path.getTotalLength(), pts = [];
    for (var s = 0; s <= L; s += 4) { var q = path.getPointAtLength(s); if (q.y < 250) pts.push(q); }
    return function (x) {
      var best = pts[0];
      for (var i = 1; i < pts.length; i++) if (Math.abs(pts[i].x - x) < Math.abs(best.x - x)) best = pts[i];
      return best.y;
    };
  }

  /* --- pieces, each drawn with its base at (0,0) --- */
  function acacia(p, x, y, s, delay) {
    var t = g(p, x, y, s);
    el('path', { d: 'M-3 0 C-2 -20 -4 -38 -10 -52 M-3 0 C0 -22 6 -40 18 -54 M-2 -28 C-14 -40 -26 -46 -38 -50 M4 -30 C14 -40 26 -46 40 -50', stroke: INK, 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round', opacity: 0.85 }, t);
    var crown = el('g', {}, t);
    el('path', { d: 'M-62 -50 C-50 -66 -20 -72 0 -70 C24 -72 52 -66 64 -52 C40 -46 22 -50 6 -48 C-12 -50 -36 -44 -62 -50Z', fill: INK, opacity: 0.82 }, crown);
    el('path', { d: 'M-40 -64 C-24 -78 18 -80 38 -66 C18 -64 -10 -62 -40 -64Z', fill: INK, opacity: 0.55 }, crown);
    spin(crown, '-1.6 0 -50;1.8 0 -50;-1.6 0 -50', 7 + (delay || 0) % 3, -(delay || 0));
  }
  function sidr(p, x, y, s, delay) {
    var t = g(p, x, y, s);
    el('path', { d: 'M-2 0 C-2 -14 -3 -24 -6 -34 M-2 -16 C4 -24 8 -30 12 -36', stroke: INK, 'stroke-width': 3.4, fill: 'none', 'stroke-linecap': 'round', opacity: 0.85 }, t);
    var crown = el('g', {}, t);
    [[-18, -44, 18], [4, -52, 22], [22, -42, 16], [-4, -36, 16], [-30, -34, 12], [30, -32, 11]].forEach(function (c) {
      el('circle', { cx: c[0], cy: c[1], r: c[2], fill: INK, opacity: 0.78 }, crown);
    });
    spin(crown, '1.4 0 -30;-1.4 0 -30;1.4 0 -30', 6 + (delay || 0) % 2, -(delay || 0));
  }
  function oryx(p, x, y, s, flip, delay) {
    var o = g(p, x, y, s);
    var body = el('g', { transform: flip ? 'scale(-1 1)' : '' }, o);
    [[-24, -22, -25], [-17, -22, -15], [16, -22, 17], [23, -23, 23]].forEach(function (l) {
      el('line', { x1: l[0], y1: l[1], x2: l[2], y2: 0, stroke: PLUM, 'stroke-width': 3, 'stroke-linecap': 'round' }, body);
    });
    el('path', { d: 'M-30 -31 C-31 -42 -18 -46 0 -45 C14 -45 25 -45 29 -37 L30 -29 C28 -22 20 -20 13 -21 L-20 -21 C-28 -22 -31 -25 -30 -31Z', fill: PLUM }, body);
    el('path', { d: 'M-30 -38 C-34 -34 -36 -28 -35 -22', stroke: PLUM, 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, body);
    var head = el('g', {}, body);   /* pivots at the shoulder so the oryx can graze */
    el('path', { d: 'M20 -44 C26 -50 31 -56 34 -62 L40 -60 C38 -54 34 -46 30 -38Z', fill: PLUM }, head);
    el('path', { d: 'M33 -63 C37 -66 42 -64 46 -56 C47 -53 45 -52 42 -53 L36 -58Z', fill: PLUM }, head);
    el('path', { d: 'M34 -63 C30 -78 24 -92 16 -104 M37 -64 C34 -79 29 -92 22 -104', stroke: PLUM, 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }, head);
    spin(head, '0 24 -40;0 24 -40;58 24 -40;58 24 -40;0 24 -40', 9 + (delay || 0) % 4, -(delay || 0));
  }
  function camel(p, flipDelay) {
    var c = el('g', {}, p);
    var legs = [[-28, 1], [-20, 0], [14, 0], [22, 1]];
    legs.forEach(function (l, i) {
      var leg = el('line', { x1: l[0], y1: -40, x2: l[0], y2: 0, stroke: INK, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, c);
      spin(leg, (i % 2 ? '-14 ' : '14 ') + l[0] + ' -40;' + (i % 2 ? '14 ' : '-14 ') + l[0] + ' -40;' + (i % 2 ? '-14 ' : '14 ') + l[0] + ' -40', 1.7, -(flipDelay || 0));
    });
    el('path', { d: 'M-40 -48 C-38 -70 -10 -82 6 -62 C14 -56 24 -56 30 -60 L44 -84 C46 -90 54 -92 58 -88 L63 -84 C59 -82 55 -82 53 -80 L41 -52 C38 -44 30 -40 22 -40 L-30 -40 C-38 -40 -41 -44 -40 -48Z', fill: INK }, c);
    el('path', { d: 'M-40 -50 C-44 -44 -45 -38 -43 -32', stroke: INK, 'stroke-width': 2, fill: 'none' }, c);
    return c;
  }
  function tent(p, x, y, s) {
    var t = g(p, x, y, s);
    el('path', { d: 'M-78 0 L-70 -26 L-40 -36 L-6 -30 L0 -40 L6 -30 L40 -36 L70 -26 L78 0Z', fill: INK }, t);
    el('path', { d: 'M-72 -18 L72 -18 M-74 -10 L74 -10', stroke: '#F3F3EC', 'stroke-width': 1.6, opacity: 0.55 }, t);   /* the sadu stripes */
    el('path', { d: 'M-20 0 L-16 -24 L16 -24 L20 0Z', fill: PLUM }, t);
    el('path', { d: 'M-12 0 L-10 -18 L10 -18 L12 0Z', fill: '#E9A35A', opacity: 0.55 }, t);   /* lamp-lit majlis inside */
    el('path', { d: 'M-70 -26 L-86 2 M70 -26 L86 2', stroke: INK, 'stroke-width': 1, opacity: 0.6 }, t);
  }
  function fire(p, x, y, s) {
    var f = g(p, x, y, s);
    var glow = el('circle', { cx: 0, cy: -8, r: 26, fill: 'url(#rwGlow)' }, f);
    anim(glow, 'r', '24;29;25;31;24', 2.2);
    for (var k = 0; k < 3; k++) {          /* smoke */
      var puff = el('circle', { cx: 0, cy: -16, r: 4, fill: INK, opacity: 0 }, f);
      anim(puff, 'cy', '-16;-70', 6, -k * 2);
      anim(puff, 'cx', '0;' + (8 + k * 4), 6, -k * 2);
      anim(puff, 'r', '3;12', 6, -k * 2);
      anim(puff, 'opacity', '0;.1;0', 6, -k * 2);
    }
    el('path', { d: 'M-10 0 L10 -4 M-10 -4 L10 0', stroke: INK, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, f);
    var flame = el('path', { d: 'M-6 -3 C-8 -10 -3 -14 -1 -22 C2 -15 8 -11 6 -3Z', fill: '#E9783A' }, f);
    anim(flame, 'd', 'M-6 -3 C-8 -10 -3 -14 -1 -22 C2 -15 8 -11 6 -3Z;M-6 -3 C-7 -12 -1 -15 1 -25 C3 -16 8 -10 6 -3Z;M-6 -3 C-9 -9 -4 -12 -2 -19 C1 -13 7 -10 6 -3Z;M-6 -3 C-8 -10 -3 -14 -1 -22 C2 -15 8 -11 6 -3Z', 0.9);
    var core = el('path', { d: 'M-3 -3 C-4 -8 -1 -10 0 -14 C2 -9 4 -7 3 -3Z', fill: '#F6C66B' }, f);
    anim(core, 'opacity', '1;.7;1', 0.6);
  }
  function pool(p, x, y, s) {
    var w = g(p, x, y, s);
    el('ellipse', { cx: 0, cy: 0, rx: 90, ry: 9, fill: SKY, opacity: 0.75 }, w);
    el('ellipse', { cx: 6, cy: -1, rx: 60, ry: 5, fill: '#FFFFFF', opacity: 0.35 }, w);
    for (var k = 0; k < 3; k++) {
      var r = el('ellipse', { cx: -30 + k * 30, cy: 0, rx: 2, ry: 0.5, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 1, opacity: 0 }, w);
      anim(r, 'rx', '2;22', 4, -k * 1.4);
      anim(r, 'ry', '.5;3', 4, -k * 1.4);
      anim(r, 'opacity', '0;.9;0', 4, -k * 1.4);
    }
  }
  function tufts(p, ridgeY, from, to, n) {
    for (var k = 0; k < n; k++) {
      var x = rnd(from, to), y = ridgeY(x) + 2, t = g(p, x, y, rnd(0.6, 1.1));
      el('path', { d: 'M0 0 C-2 -8 -6 -12 -9 -15 M0 0 C0 -9 1 -14 2 -19 M0 0 C2 -7 6 -11 10 -13', stroke: '#7C8F6C', 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' }, t);
    }
  }

  each('.fx-rawda', function (box) {
    var svg = el('svg', { viewBox: '0 0 1600 260', preserveAspectRatio: 'xMidYMax slice', focusable: 'false' }, box);
    var defs = el('defs', {}, svg);
    var rg = el('radialGradient', { id: 'rwGlow' }, defs);
    el('stop', { offset: '0', 'stop-color': '#F6B35A', 'stop-opacity': '.55' }, rg);
    el('stop', { offset: '1', 'stop-color': '#F6B35A', 'stop-opacity': '0' }, rg);

    var back = el('path', { d: 'M0 172 C200 142 380 150 560 158 C760 166 900 134 1100 140 C1300 146 1450 130 1600 142 L1600 260 L0 260Z', fill: SKY, opacity: 0.45 }, svg);
    var far = ridge(back);
    /* the caravan walks the far ridge */
    var line = 'M-160 ' + far(0) + ' ' + Array.apply(null, Array(36)).map(function (_, i) { var x = i * 50; return 'L' + x + ' ' + (far(x) + 1).toFixed(1); }).join(' ') + ' L1780 ' + far(1600);
    for (var c = 0; c < 3; c++) {
      var cg = g(svg, 0, 0, null, { opacity: 0.5 });
      var inner = g(cg, 0, 0, 0.42);
      camel(inner, c * 0.5);
      if (!still) el('animateMotion', { path: line, dur: '140s', begin: (-c * 3.2 - 40) + 's', repeatCount: 'indefinite' }, cg);
      else cg.setAttribute('transform', 'translate(' + (1180 + c * 34) + ' ' + far(1180 + c * 34) + ')');
    }

    var mid = el('path', { d: 'M0 206 C180 188 360 196 520 201 C700 207 860 180 1040 187 C1240 195 1400 178 1600 190 L1600 260 L0 260Z', fill: '#E6DCCB' }, svg);
    var near = ridge(mid);

    /* left: camp at dusk */
    acacia(svg, 120, near(120) + 3, 1.15, 0);
    tent(svg, 300, near(300) + 2, 1);
    fire(svg, 410, near(410) + 2, 1);
    oryx(svg, 520, near(520) + 2, 0.78, false, 1.5);
    oryx(svg, 600, near(600) + 2, 0.7, true, 5);
    tufts(svg, near, 60, 640, 12);

    /* right: the rain pool, trees and the herd */
    pool(svg, 1040, near(1040) + 6, 1);
    sidr(svg, 1200, near(1200) + 3, 1.1, 2);
    acacia(svg, 1490, near(1490) + 3, 0.95, 3);
    oryx(svg, 1310, near(1310) + 2, 0.82, true, 3);
    oryx(svg, 1385, near(1385) + 2, 0.74, false, 7);
    oryx(svg, 1580, near(1580) + 2, 0.66, true, 0.5);
    tufts(svg, near, 960, 1600, 12);

    el('path', { d: 'M0 238 C260 228 520 242 800 238 C1080 234 1320 244 1600 232 L1600 260 L0 260Z', fill: '#D9CBB0', opacity: 0.85 }, svg);
  });
})();
