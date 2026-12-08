# Rihab Retreats · "latest" homepage: Project Report

Handoff document for whoever continues this work, human or AI. Read this first.
Last updated: 8 December 2026.

---

## 1. What this is

A single-page homepage for **Rihab Retreats**: private retreats (Ghadha Rest House, Al Rihla Camp, Al Maha Camp, Stone Chalet, plus events and padel/football courts) in Rawdat Rashid, Qatar, about 35 minutes from Doha. Every booking goes through **WhatsApp** (+974 6000 0565). There is no backend.

It is a static site: plain HTML, CSS and JS with no build step. Open `index.html` in a browser. It needs internet only for Google Fonts.

**Folder:** `C:\Users\lenovo\OneDrive\Documents\Tech Eyrie\rihab retreats latest\`
**Not under git yet.** The sibling folder `rihab-retreats-2026` is the earlier version and is on GitHub (`NaflanNadeer/Rihab-Retreats`).

## 2. The brief

| Requirement | How it's met |
|---|---|
| Look and animate like **era-residence.com**, same font style | Same design language: condensed high-contrast serif in capitals, wide-grotesk captions, a script accent word, plum/powder-blue/cream palette. The same motion vocabulary is rebuilt in our own code (section 6) |
| Use the content of the 2026 site | All properties, facts, FAQs, contact details and photos carried over and rewritten into the new section structure |
| Hero is the Al Maha fire GIF | `images/hero.gif` is the hero ("by night"). A "by day" toggle shows the same fire pit in daylight (`hero-day.webp`) |
| **No prices anywhere** | Carried over. No QAR amounts, deposit amounts or court rates |
| Every booking via WhatsApp | `[data-book]` links, a "Plan a stay" modal that writes the message, and the footer |

**How the reference was studied:** the page HTML, its Webflow stylesheet (fonts, colour variables) and its animation script (eases, durations, reveal styles) were read, and the live site was screenshotted while scrolling. No code, images or font files were copied. The reference's licensed fonts were replaced with free Google Fonts (section 7).

## 3. File map

```
rihab retreats latest/
├── index.html          All content and markup. Sections numbered in comments (1–13)
├── css/styles.css      All styling. Palette + type tokens in :root at the top
├── js/main.js          Interactions + motion (one IIFE)
├── js/vendor/          gsap.min.js, ScrollTrigger.min.js, SplitText.min.js, CustomEase.min.js (GSAP 3.13.0), lenis.min.js (1.3.4)
├── images/             hero.gif, hero-day.webp, logo-mark.png + resized client photos (.webp)
├── README.md           Short overview
├── PROJECT_REPORT.md   This file
└── CLAUDE.md           Rules for AI sessions in this folder
```

Script load order (end of `index.html`): gsap → ScrollTrigger → SplitText → CustomEase → lenis → main.js.

## 4. Page structure (top to bottom)

| # | Section (id / class) | `data-bg` | Content | Motion |
|---|---|---|---|---|
| – | `#pre` preloader | – | Logo mark, "RIHAB / RETREATS" + script "Qatar", side words "RAWDAT" / "RASHID", giant faint script "Rihab", outline frame | Text reveals, then an **arch window** grows from a baseline and expands to full screen, showing the hero GIF inside. Then the preloader is hidden |
| 1 | `#top` hero | dark | Full-bleed GIF, title "RIHAB / RETREATS" + script "Rawdat Rashid", "A PLACE … TO GATHER", by day / by night toggle, ring button | **Pinned (+170%)**: copy lifts and fades, image zooms, a **powder-blue circle (`#orb`) rises** with "Three reasons to choose Rihab" on its arc, then "Rawdat ✿ Rashid" caption |
| 2 | `#reasons` | light (sky) | 3 reasons (Yours alone / Thirty-five minutes away / Fire, majlis, sky): big title, small image slider, text | Linked slider (auto every 6 s while visible): titles flip, image slanted wipe. Tall parallax image below |
| 3 | `.quote` | dark | Full image + uppercase quote (made for families) | Parallax, line reveals |
| 4 | `.concept` | light (cream) | "A rawda is a low basin…" + host note + mark | Line reveals |
| 5 | `#journey` | light | "QATAR · RAWDAT RASHID" mega title, image, "Between Doha and the dunes" text + ring, map panel "The desert you wanted *yours* this weekend" + route (Doha → Salwa Road → Rawdat Rashid → camps open 10 AM → check-in 3 PM) | **Desktop: pinned horizontal scroll**; route path draws, stops pop in, image zooms out. **Mobile: vertical stack** |
| 6 | `.bleed` | dark | Full-bleed garden image under a painted blue sky, caption | Parallax + scale. ERA-style **cloud marquee**: two rows of the six original cloud banks (`rr-wisp-1..6.webp`) drift sideways (CSS `bcDrift`, 70 s / 48 s) and lift slightly on scroll. The top fades into the cream of the journey section (`.bleed-fade`). Bottom-right `.bleed-loc` caption (line, "RAWDAT RASHID, SALWA ROAD", "35 minutes from Doha", "Qatar"). The blue `#retreats` panel rises into the photo with 45° corners (`.retreats::before`, clip-path) |
| 7 | `#retreats` | light (sky) | 5 slides: Ghadha, Al Rihla, Al Maha, Stone Chalet, Events. Title "NAME + NAME", stats (left), image (centre), text + WhatsApp pill (right). Then a statement paragraph | Linked slider (manual): title flip, image wipe, stats/text fade |
| 8 | `#courts` amenities | dark | List: Fire pit, Tent majlis, Garden, Heated pool, Padel & football. Each item has its own background image and caption | **Pinned**: scrolling steps through the items, then a **cream circle (`#amenOrb`) rises** to cover the screen. Items are also clickable |
| 9 | `.evening` | light | "THE EVENING IS *yours*" tower title, then the ERA detail layout. The Al Maha pergola at sunset (`maha-pergola.webp`) bleeds off the right edge at the top. The plum block sits flush left, set lower, with the evening-tea video and the `.fx-night` moon. The headline is under the photo, the paragraph and "View our retreats" ring step to the right, and the check-in list is under the block | Char reveals; plum block wipes in (clip-path); photo parallax |
| 10 | `.gallery` | light | Wide slider of 7 room photos | Auto slider (4.5 s) |
| 11 | `#hosp` | dark (light while the cream frame shows) | Stone Chalet lounge photo in two panels, giant "HOSPITALITY", "Hosted the way you'd host family…" with a short rule and caption, "Book now" ring | **Pinned (+320%)**, ERA "architecture" style: the two panels (`.hosp-half`, the same photo, clip-path windows) rise at different speeds into a cream frame and join. The window then opens to full screen, the white title rises in, the photo drifts up under a shade, the title scrolls off, and the story and button fade in. A Sidr branch (left, mirrored) and a date palm (right) grow from the corners and sweep outward as the window opens, in place of ERA's bougainvillea. Driven by `hospDraw()` in `buildScroll`. The panels start in view (6vh / 30vh low). With motion on, the section is see-through and tucks 16vh under the gallery (`margin-top:-16vh`), and the gallery's bottom padding is 2vh, so there is no blank band above |
| 12 | `#faq` facts | light | 6 questions as big "+" lines, answers expand | GSAP height accordion; hovering dims the others |
| 13 | `#footer` finale | dark (plum) | "PERFECT DESERT NIGHTS / FROM THE FIRE PIT" over an image → footer: mark, giant phone number, address line, legal line, links, "To top" | **Pinned (+120%)**: image clip folds into a top band (and slides so the fire stays visible), CTA fades, footer fades in |
| – | `#modal` | – | "Plan *your stay*" form: What (stays + padel court + football pitch), Date, Guests/Players, Name, live message preview, "Send on WhatsApp" | Fade/slide in; Lenis stops while open; Esc / backdrop / Close to exit |

**Fixed UI** (`[data-ui]`, colour switches with the section under the top edge):
- Top-left: rotating circular badge (logo mark + "RIHAB RETREATS · RAWDAT RASHID ·" on a ring). It spins slowly and faster with scroll velocity.
- Top-right: "PLAN A STAY" (opens the modal), "Our retreats", "Book a court", "Contact".
- Left edge: scroll bar with a 00–100 counter that can be dragged to scrub the page, and a vertical "SCROLL ↓". Hidden ≤900px.

## 5. Content sources

Everything comes from the 2026 site (`../rihab-retreats-2026/index.html`), which came from the old site's `app.js`. Prices were excluded.
- Ghadha: 2 bedrooms, 3 majlis, removable 4×2 m pool, BBQ, drivers' majlis. Overnight 3 PM → 12 PM; day use any 12 hours.
- Al Rihla: Bait Al Sha'ar tent, glass-fronted majlis, fire pit, 3 bathrooms. Open 10 AM → 4 AM.
- Al Maha: fire pit with sheepskin stones, striped tent majlis, garden, outdoor kitchen, 2 bathrooms, trampoline. Check-in ~2–3 PM.
- Stone Chalet: 3 bedrooms, master with jacuzzi, heated pool, 2 living rooms, projector, driver's room.
- Courts: 8 AM–midnight, 90-minute sessions, half day = 4 afternoon hours.
- Contact: +974 6000 0565, Instagram @ghatha.qtr and @stone_chalet.

The 2026 site's FAQ answer on court booking and the "How it works" steps were condensed (FAQ list, hospitality section). The "Which dates book up first" and deposit answers are kept as written.

## 6. Technical architecture (`js/main.js`)

| Lines (approx.) | Block |
|---|---|
| 4 | `WHATSAPP` number (the only place it is set in JS; it also appears as text in `index.html`) |
| 17–21 | `[data-wa]` / `[data-book]` links → `wa.me` with a prefilled message |
| 23–55 | **Text primitives.** `split`, `textInit`, `textIn`, `textOut`, `textsIn`, `textsOut`. Three kinds chosen by attribute: `data-h` headings (chars: opacity 0, yPercent 50, rotateY 90 → 0), `data-a` script (chars: rotateX 90, x 1.2em → 0), `data-p` paragraphs (lines rise from masks, yPercent 110 → 0). Duration 1.25 s in / 0.6 s out |
| 57–72 | `slideTo`: slanted clip-path polygon wipe + inner image scale 1.5 / xPercent 25 → 1 / 0 |
| 74–111 | `linked(o)`: a slider whose slides, titles (char flip), texts and panels (fade) move together, with a pager (n / bar / total) and optional autoplay while visible. Used 3 times (reasons, retreats, gallery) |
| 113–124 | Hero day/night toggle (crossfades `#heroDay` / `#heroNight`) |
| 126–135 | Amenities `setAmen(k)`, also bound to list clicks |
| 137–151 | FAQ accordion (GSAP height; plain height in fallback) |
| 153–187 | Modal + WhatsApp message builder (`build`, `update`, `openModal(preset)`, `closeModal`). `[data-modal]` opens it; `[data-court]` opens it preset to "the padel court" |
| 189–205 | **Static fallback** (no GSAP or `prefers-reduced-motion`): adds `html.no-motion`, removes the preloader, scroll listener for UI theme, then `return` |
| 207–243 | Motion setup: register plugins, custom eases, Lenis (driven by the GSAP ticker, stopped until the intro ends), anchor links via `lenis.scrollTo`. Waits for fonts and the hero GIF, then `textInit` on every text and runs `intro()` |
| 245–274 | `intro()`: preloader timeline (≈5.2 s), then `buildScroll()` |
| 276–405 | `buildScroll()`: hero pin + orb, journey horizontal (desktop) / vertical (mobile), parallax, amenities pin + orb, detail wipe, hospitality pin, finale pin, generic scroll reveals, fixed-UI theme + badge spin + scroll bar |

**Custom eases** (CustomEase): `Out` = cubic-bezier(.25,1,.5,1), `InOut` = (.75,0,.25,1), `In` = (.5,0,.75,0). The same curves exist as CSS vars `--ease-out` / `--ease-io`.

**Generic reveals:** every `[data-h] [data-a] [data-p]` in `main` gets a ScrollTrigger (`top 90%`): it reveals on enter and resets on leave-back, so animations replay. Excluded (the `managed` selector): the preloader, hero copy, inactive slider titles, slider texts, hospitality copy and finale CTA, which are revealed by their own timelines. In the journey track on desktop, reveals use `containerAnimation` (horizontal), except the first panel.

**UI theme:** `onScroll` finds the `main > section` under y=60 px and toggles `body.ui-light` from its `data-bg`. It also turns light when the hero orb (`orbP > .62`) or the amenities orb (`amenOrbP > .93`) covers the screen. **New sections need a `data-bg` of `light` or `dark`.**

**Pins** (created in DOM order, keep it that way): hero `+170%`, journey `+= track overflow`, amenities `+= (items×70 + 90)%`, hospitality `+140%`, finale `+120%`.

## 7. Design system (`css/styles.css`)

- **Palette (copied from the reference's look):** `--plum #340C24` (preloader, footer, colour blocks), `--sky #B5CEDB` (powder-blue sections and orb), `--cream #F3F3EC` (light sections), `--ink #17233B` (text on light), `--white` (text on photos). Tints: `--ink-60/30/10`, `--cream-60/30/12`.
- **Fonts (Google Fonts):**
  - `--display` Instrument Serif: headings, always uppercase, line-height ~.84. Stands in for Ambroise Francois.
  - `--body` Archivo at `font-stretch:125%`: body and `.cap` captions (≈.62vw, 600, tracking .16em, uppercase). Stands in for Maison Neue Extended.
  - `--script` Mrs Saint Delafield: accent words (`.script`), usually rotated −8° to −12° and overlapping the heading. Stands in for Sloop Script.
- **Sizing:** mostly `vw` with `clamp()` so the layout scales like the reference. Mobile overrides are in one `@media (max-width:900px)` block near the end.
- **Components:** `.ring-btn` (circle with a partially drawn arc that completes and rotates on hover), `.pill` (outline → ink fill on hover), `.pager`, `.vline`, `.mark` (logo via CSS mask).
- **Logo mask:** `.mark` uses the logo PNG **embedded as a data URI**, because Chrome blocks CSS masks from `file://`. If the logo changes, regenerate the data URI.
- Lining numerals are forced on every element (`*{font-variant-numeric:lining-nums}`).
- Stacked swaps (slider titles, texts, stats) use `display:grid` with every child in `grid-area:1/1`; only `.is-on` is visible.
- `html.no-motion` rules (near the end) un-pin the journey, show the hospitality copy and lay the footer out normally.

## 8. Images (`images/`)

All photos were resized to ≤1920 px and converted to WebP (quality 80) from `D:\rihab retreats - new\images\` and the 2026 folder.

| File | Source | Used in |
|---|---|---|
| `hero.gif` | Client's Al Maha fire loop (now 17 frames, 1376×768, ~6 MB) | Hero (night), preloader arch |
| `main-hero.webp`, `main-hero-fg/-sky.webp` | `main hero.jpg` (client's main hero, 1085×976). `-fg`/`-sky` are the moving-sky split | **Main hero, shown by default ("By day")**, with drifting sky and birds; also the preloader arch |
| `hero-day.webp` | `al-maha hero.jpg` | Amenities "Fire pit" |
| `maha-1..4` | Al maha 4, al maha camp, al maha 3, al maha camp 1 | Reasons, amenities, detail, hospitality |
| `rihla-1..5` | Al Rihla camp 1–4, Al Rihla camp | Reasons, quote, journey, bleed, retreats, finale |
| `ghadha-1..3` | ghadha rest house, Ghadha resort 2, 3 | Retreats, amenities (`ghadha-3` unused) |
| `stone-1..7` | stone chalet 7, 1, 3, 4, 5, 6, chalet | Retreats, amenities, gallery (`stone-3` unused) |
| `maha-day-fg/-sky.webp` | Edited from `maha camp 2`: the sky is cut out (transparent) of `-fg`, and `-sky` is the sky alone, extended downward and mirror-tiled so it loops | Reasons tall frame (moving sky + birds) |
| `maha-sunset-fg/-sky.webp` | Same treatment, from `maha camp 3` | Journey panel (moving sunset clouds + birds) |
| `stone-garden-fg/-sky.webp` | Same treatment, from `stone chalet`. The cut stops above the distant buildings, with a soft seam | Full-bleed "Rawdat Rashid" (moving sky + birds) |
| `maha-night.webp` | Crop of `maha camp 1` (1440×1100) | Finale (fire glow + embers) |
| `maha-pergola.webp` | 4:3 crop of `maha camp 4` | Retreats slider, Al Maha |
| `stone-pool.webp` + `stone-pool-water.png` | `stone chalets heated swimming pool` + a hand-drawn water mask. The mask is also inlined in the CSS as `--water`, because Chrome blocks CSS masks over `file://` | Retreats slider, Stone (water ripple); amenities "Heated pool" (replaces the missing `stone-1`) |
| `ghatha-night`, `ghatha-room`, `stone-bed-2`, `stone-lounge`, `stone-bed-3` | Clean-named copies of `ghatha resort`, `ghatha resort 10`, `stone chalet 1/2/3` | Retreats (Events), gallery slider |
| `maha-kitchen.webp` | `maha camp 4` resized to 1080×1440 | "The evening is yours" detail image (replaces `maha-3`) |
| `host-fg.webp` | `host image.png` (client cut-out, sky already transparent) | Quote section: moving sky (reuses `stone-garden-sky.webp`) + birds. The `reasons-tall` frame was removed, so `maha-day-*` is unused |
| `rihla-4.webp` (1440×1800) | Al Rihla Camp 2 | Unused (was the Hospitality background) |
| `videos/ghatha.mp4`, `al-maha.mp4`, `stone-chalet.mp4` (+ `.webp` posters) | Client videos (`… video.mp4`), re-encoded 720×1280 H.264, audio removed | Retreats slider slides 1–3, frame now 9:16. Only the slide on show plays, and only while the slider is visible (`fx.js`). Slide 4 is Al Rihla (`rihla-1`); Events & Occasions was removed |
| `videos/evening-tea.mp4` (+ poster) | `evening tea video.mp4`, re-encoded, no audio | "The evening is yours" detail frame (replaces `maha-kitchen.webp`) |
| `logo-mark.png` | 2026 folder | Favicon (CSS uses the embedded copy) |

Section-specific swaps (Dec 2026): the quote ("made for families") uses `ghadha-3` (lawn majlis), and the amenities "Fire pit" slide uses `hero-day`.
**Ambient effects** (CSS block "ambient effects" in `styles.css`; `js/fx.js` builds the elements). All are original, not taken from ERA:
- `.fx-scene` = moving `.fx-sky` behind a sky-less foreground photo. The tile is 2 container widths, and the element is 400 % wide, so `translateX(-50%)` loops seamlessly.
- `.fx-birds`: small flocks with flapping wings (Al Maha overlooks a wildlife park).
- `.fx-pool`: SVG `#fxRipple` turbulence displacement plus a caustic shimmer, both masked to the water.
- `.fx-cover` emulates `object-fit:cover` (container units), so `.fx-fire` (glow + embers) stays on the fire at any screen size.
- `.fx-rawda` (concept section): an SVG Rawdat Rashid horizon drawn by `fx.js`, animated with SMIL, with soft `.fx-clouds` drifting behind. It has:
  - layered dunes
  - umbrella acacia and sidr trees whose canopies sway (native rawda trees)
  - a black sadu-striped Bedouin tent with a flickering fire and smoke
  - Arabian oryx that lower their heads to graze
  - a camel caravan walking the far ridge (`animateMotion`)
  - a rain pool with ripples

  Under reduced motion it is drawn still. To move a piece, change its x in the `each('.fx-rawda', …)` block; y follows the dune automatically (`ridge()`).
- Intro (ERA-style): the preloader pauses (`addPause` in `intro()`) until the first wheel, touch, key or click, with a 5 s fallback. Then the arch rises from the bottom edge with two outline `.pre-ring` arches and opens into the full-screen hero.
- Hero day photo is never cropped top/bottom: `#heroDay` is full width at the photo's ratio (1085:976), and the pinned hero scroll pans it upward (0–0.55 of `heroTl`, `end:+=240%`) before the sky orb rises (0.5–1.3). The night GIF keeps `cover` with a slight zoom.
- Quote section: no overlay. The section background is `--sky`, which joins the transparent sky of `host-fg.webp` (cut-out PNG, full width, uncropped, at the bottom). The quote sits on the photo, bottom right, in white over a soft radial shade limited to that corner (`.quote-media::after`). White `.fx-clouds--white` and birds drift in the sky.
- Sky orb (ERA-style): `max(102vw,100vh)` wide, rising until its top meets the viewport top (`orbEnd` = 0), so the hero photo shows in the corners and the UI stays white. The arc text is display caps at 34 user units with wide word spacing.
- Hero hotspots: `.hero-spots` holds pulsing `.spot` markers placed on the photo through `.fx-cover`, with labels on hover. They fade out on scroll.
- Sky tiles are rebuilt from each `-fg` alpha with the photo edges trimmed, so no lamp, pole or dark border scrolls with the clouds.
- `.fx-corner` plants (journey section): date-palm fronds with a cluster of dates (top left) and Sidra branches, Qatar's national tree, rising from the bottom right. A young date palm with dates rises in the bottom-right of `.j-map` (`palm-up`), and a hanging Sidra branch sits in its top-left, ERA's hanging-bougainvillea idea made local. They are drawn by `fx.js` (`frond`, `dates`, `sidraBranch`) and sway with SMIL. The section corners fade out as the map slides in. The sideways scroll distance is `jMap.offsetLeft`, so it stops with the map panel exactly filling the screen (centered).
- Under reduced motion, `fx.js` builds nothing and the CSS stops every effect.

- Bleed clouds: `rr-wisp-1..6.webp` are original procedural clouds (scratchpad `wisps.py`: warped fractal noise, lit from above). The garden's moving photo sky is replaced in this section by a CSS blue gradient (`.bleed .fx-sky`) so white clouds read, as on ERA. Each row lists the 6 clouds twice and moves -50%, so the loop is seamless. Speed: `--d` on `.bc-row--1/2`. The `cloud 1/2/3.avif` files in `images/` are ERA's own artwork. They are **not used** and must not be, under the "never copy their images" rule.

- Retreats slide (desktop, ERA-style): `.rt-stage` is one screen. The video is centred at 79vh tall and cropped to 3:4 (`object-fit:cover`). The giant title overlaps its lower part, stats sit left and text right (anchored to the image edges with `50% ± 29.6vh`), and the pager is under the image. The Ghatha clip has a price burned into the top of every frame ("استراحة ب الف ريال قطري بس"). `object-position:50% 100%` crops it out. Keep that rule, or re-edit the video, if the crop ever changes. Mobile keeps the stacked layout.

- Amenities → evening hand-off (ERA-style): the cream `#amenOrb` stops rising as soon as it covers all four corners (computed in `amenTl`), and `.evening` overlaps the last screen of the amenities pin (`margin-top:-100vh`, see-through top 100vh, `z-index:6`). "THE EVENING IS yours" therefore rises inside the growing circle, with no empty cream screen. Only with motion on: `html.no-motion` keeps the normal flow.

To swap an image, keep the file name or update the `src` in `index.html`.

## 9. Testing done

Playwright with real Chrome, screenshots throughout:
- Desktop 1440×900: preloader, every section, both orb transitions, horizontal journey, slider click, modal (message and link checked), FAQ open, day/night toggle. No console errors.
- Mobile 390×844: full scroll. No errors.
- Reduced motion: static layout and journey checked. No errors.

**Not yet tested:** Safari/iOS, Firefox, real touch devices, slow connections.

## 10. Known limitations and open items

1. **Palette decision pending.** This folder uses the reference's plum/sky/cream/ink. The 2026 folder's rule is white + Midnight Navy + Champagne Gold. Confirm with the client which applies. Swapping means changing the `:root` tokens; `--plum` and `--sky` are the two to replace.
2. **Hero GIF weight:** ~6 MB and only 17 frames, upscaled on large and portrait screens. A short MP4/WebM loop (≥1920 px) would be lighter and smoother. Swap `<img id="heroNight">` (and the copy in `#preWindow`) for a muted autoplay `<video>`.
3. **Fonts are lookalikes** and load from Google Fonts. For the exact reference look, the client would need licences for Ambroise Francois, Maison Neue Extended and Sloop Script. For offline use, self-host the three free fonts.
4. **Unused images:** `ghadha-3.webp`, `stone-3.webp`.
5. **Al Maha garden photo** (`maha-1`) shows a "غضا" (Ghadha) banner. This is in the client's own photos; confirm with the client that it's expected.
6. **Section snapping** (the reference snaps to sections on desktop) was not added, to keep scrolling free.
7. **No Arabic/RTL version, no SEO structured data, no per-property pages.**
8. **Not under version control.** Run `git init` here or add it to the existing GitHub repo before more edits.

## 11. How to make common changes

- **Text:** edit `index.html`. Keep the `data-h` / `data-a` / `data-p` attribute so it animates. Headings in `.big-title`, `.rt-title` etc. must keep their `<span data-h>` wrappers.
- **Add a retreat slide:** add matching items in all four lists in `#retreats` (`.rt-title`, `.rt-stats dl`, `.rt-view .slide`, `.rt-text`), then update the pager total (`.pager-t`).
- **Add a reason or amenity:** same pattern (titles + slides + texts; or list `li` + `.amen-media img` + `.amen-text`). The amenities pin length adapts automatically.
- **New section:** give it `data-bg="light|dark"`. If you pin it, add the pin in `buildScroll()` in DOM order.
- **WhatsApp number:** `WHATSAPP` in `main.js` + the literal number in `index.html` (footer, modal).
- **Motion timing:** `DUR` / `DUR_S` at the top of the text primitives; pin lengths in `buildScroll()`.

## 12. Rules for anyone editing

- **No prices.** Every booking goes to WhatsApp.
- Keep every section animated, and keep the `prefers-reduced-motion` / no-GSAP fallback working (test with the OS "reduce motion" setting).
- Don't copy code, images or font files from era-residence.com. Match the look with our own implementation.
- Keep the hero as the Al Maha fire GIF.
