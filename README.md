# Rihab Retreats · "latest" homepage

Static single page (HTML/CSS/JS, no build step). Open `index.html` in a browser.
Design language modelled on era-residence.com: condensed serif capitals, wide-grotesk captions, a script accent, plum / powder-blue / cream palette, and GSAP-driven motion. The code, layout and images are original to this project.

## Files
- `index.html`: all content (sections are numbered in comments)
- `css/styles.css`: palette and type tokens at the top (`--plum`, `--sky`, `--cream`, `--ink`)
- `js/main.js`: interactions + motion. The WhatsApp number is set once in `WHATSAPP` at the top
- `js/vendor/`: GSAP 3.13 (core, ScrollTrigger, SplitText, CustomEase) and Lenis
- `images/`: `hero.gif` (fire, "by night") and `hero-day.webp` ("by day"), plus resized client photos (`.webp`)

## Fonts (Google Fonts, need internet)
The reference uses licensed fonts, so free lookalikes are used:
| Role | Reference | Used here |
|---|---|---|
| Display | Ambroise Francois | Instrument Serif |
| Body/captions | Maison Neue Extended | Archivo (width 125%) |
| Script accent | Sloop Script | Mrs Saint Delafield |

## Motion vocabulary
- Headings `[data-h]`: characters flip in (rotateY) · scripts `[data-a]`: characters swing in (rotateX) · paragraphs `[data-p]`: lines rise out of masks. All replay when scrolled back.
- Preloader: title + side words, then an arch opens and grows into the full-screen hero.
- Hero pinned: copy lifts away while a powder-blue circle rises with text on its arc.
- Sliders: slanted clip-path wipe with inner zoom (reasons, retreats, gallery).
- "Rawdat Rashid" journey scrolls horizontally on desktop; the route line draws itself.
- Amenities pinned: the list steps through images, then a cream circle rises into "The evening is yours".
- "Hospitality" giant word lifts away; finale image folds into a band above the plum footer.
- Fixed UI: rotating badge, nav and 00–100 scroll counter (draggable) switch colour per section.
- `prefers-reduced-motion` or no GSAP: static layout, no pins, everything visible.

## Rules carried over
- No prices anywhere. Every booking goes to WhatsApp (+974 6000 0565).
