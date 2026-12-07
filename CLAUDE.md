# Rihab Retreats · "latest" homepage

Static site (no build). Open index.html directly in a browser.

Before doing anything, read **PROJECT_REPORT.md** in this folder: it has the brief, architecture, file map, known issues and how to make common changes.

Rules:
- Design language follows era-residence.com (condensed serif capitals, wide-grotesk captions, script accent, plum / powder-blue / cream / ink palette). Match the look with original code. Never copy their code, images or font files.
- No prices anywhere. Every booking goes to WhatsApp (`WHATSAPP` in js/main.js).
- Every section is animated (GSAP 3.13 + ScrollTrigger + SplitText + CustomEase + Lenis, vendored in js/vendor). Text animates via `data-h` / `data-a` / `data-p` attributes. Keep the `prefers-reduced-motion` / no-GSAP fallback (`html.no-motion`) working.
- Every `main > section` needs `data-bg="light"` or `"dark"` (drives the fixed UI colour). Pins in `buildScroll()` must stay in DOM order.
- The hero is the Al Maha fire GIF (images/hero.gif), also shown inside the preloader arch (`#preWindow`).
- The palette is not final: the 2026 folder uses white + navy #0F1E33 + gold #AE905C. Confirm with the user before changing it.
