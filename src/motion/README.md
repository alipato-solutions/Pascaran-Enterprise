# Animations

Copy, don't rewrite: `cp -r "_library/animations" "<client>/src/motion"`, then `npm install gsap lenis`.
1. Paste `head-snippet.html` into `<head>`. 2. `@import '../motion/motion.css'`, `hovers.css` and (if you use them) `carousel.css` and `motion-gfx.css` (motion graphics) in global.css. Carousels run even with reduced motion (no autoplay or flings then).
3. In index.astro: `<script>import { initMotion } from '../motion/motion'; initMotion();</script>`.
4. Turn an effect on by adding its marker. Pick 4 to 7 per site (rules: skill `references/motion-effects.md`).

| Effect | Marker | Fits |
|---|---|---|
| Hero intro | `data-intro-rail`, `data-intro-lines`, `data-intro="1..n"` | every site |
| Scroll reveal | `data-reveal` | every site |
| Word reveal | `data-split` | every site, big headings |
| Kinetic letters | `data-split="chars"` | friendly, bold, techy; one heading |
| Blur in | `data-blur` | calm, premium (spa, clinic, resort, architecture) |
| Count-up | `data-count="1500"` (+ `data-format="time\|slash"`) | stats on any site |
| Line grow | `data-grow` on a thin div | process steps, timelines |
| Line draw (SVG) | `data-draw` on paths, `data-draw-pop` on dots | maps, routes, plans, signatures, icons |
| Mask band | `data-mask` + `data-mask-img` | one big photo moment per page |
| Clip reveal | `data-clip="up\|left\|right"` on a `.frame` | photo-led: builders, food, retail, real estate |
| Parallax | `data-parallax="10"` | hero photos, bands; desktop only |
| Typewriter | `data-type-group` > `data-type`, `data-type-done="…"` | techy, logistics tracking, short status lines |
| Text scramble | `data-scramble` | techy: codes, prices, short labels |
| Magnetic button | `data-magnetic` | bold, agency, modern brands; main CTA only |
| 3D tilt card | `data-tilt` | products, services, packages |
| Cursor spotlight | `data-spotlight` (+ CSS in file) | dark sites, cards; keep ≤ 8% white |
| Stacking cards | `data-stack` (+ sticky CSS) | services, steps, packages; desktop |
| Horizontal pin | `data-hscroll` + `data-hscroll-track` | galleries, projects, process; desktop |
| Progress bar | `data-progress` on `.progress` | long pages |
| Marquee (CSS) | `.marquee > .marquee-track` | friendly, bold; never on trust-first |
| Cursor badge | `data-badge="View"` on cards + one `[data-cursor-badge]` | portfolios, projects, galleries; mouse only |
| Header over dark | `data-nav-dark` on dark sections (header gets `.nav-on-dark`) | any site with a dark photo hero |
| Hero photo: lamp | `data-intro-img="lamp"` | moody: bars, salons, studios, night scenes |
| Hero photo: focus | `data-intro-img="focus"` | calm: clinics, hotels, real estate |
| Signature | `data-sign` (script font) | owner's note, about, crafts, fashion |
| Polite marquee | `.marquee` (auto) + `data-marquee-toggle` button | reviews loops, logo strips |
| Live dot (CSS) | `.pulse-dot` | "open now", map pins, availability |
| Carousel: snap | `data-carousel="snap"` + `data-carousel-track` (+ prev/next/dots) | cards, packages, reviews; every niche |
| Carousel: focus | `data-carousel="focus"` | featured items, rooms, products, menus |
| Carousel: fade | `data-carousel="fade"` `data-interval="5"` | hero slideshow, testimonials; calm niches |
| Carousel: thumbs | `data-carousel="thumbs"` + `data-carousel-thumbs` buttons | property listings, product photos, galleries |
| Carousel: drag | `data-carousel="drag"` | galleries, logos, long menus; mouse throw |
| Carousel: deck | `data-carousel="deck"` | playful: offers, team, steps |
| Carousel: coverflow | `data-carousel="coverflow"` (`data-start="0"` to start first) | portfolios, albums, product range, car models; trend |
| Carousel: fan | `data-carousel="fan"` | playful: team, menu picks, offers, styles |
| Scroll-lit text | `data-scroll-text` | one big statement: mission, "why us"; trend |
| Zoom-out band | `data-zoom-out` (or `="in"`) on a photo frame | after the hero, big photo moments; trend |
| Odometer | `data-odometer` (real number as text) | stats bands; punchier than count-up |
| Speed skew | `data-velocity` (`="0.5"` softer) | giant type, marquees, photo rows; desktop |
| Native scroll (CSS) | `.sd-rise .sd-scale .sd-fade .sd-spin` | zero-JS scroll motion; any niche; trend |
| Image trail | `data-trail` + hidden `img[data-trail-img]` | studios, travel, food, fashion heroes; mouse only |
| Morph lightbox | `data-morph` (+ `data-morph-src`) on a thumbnail button | galleries, projects, menus, listings; trend |
| Expanding panels (CSS) | `.panels > .panel` | galleries, services, rooms |
| Text rotate | `data-rotate="fast\|safe\|on time"` (+ `data-rotate-mode="fade"`, `data-rotate-every="2.4"`) | one swapping word in a hero headline; any niche; trend |
| Slat shutter | `data-slats="6"` + `img[data-slats-back]` + `img[data-slats-front]` | before/after heroes: construction, cleaning, salons, auto; trend |
| Scroll timeline | `ol[data-timeline]` | history, project phases, how a job runs |
| Flip countdown | `data-countdown="2027-01-15T09:00+08:00"` (+ `data-countdown-done`) | openings, promos, events, enrolment deadlines |
| Zoom lens | `data-zoom-lens="2.5"` on a photo wrapper | products, menus, tiles, finishes, property details; mouse only |
| Velocity marquee | `.marquee[data-velocity-marquee="60"]` (negative = other way) | big type bands, logo rows; trend |
| Phone hero | `data-phone-hero` + `[data-phone]` (`.phone` mockup) | booking apps, online ordering, member portals; trend |
| Hide-on-scroll header | `data-hide-on-scroll` on the header | long pages, phones; every niche |
| Progressive blur card (CSS) | `.blur-card` + `.blur-card-body` | rooms, services, team, menu; trend |
| Corner frame (CSS) | `.corner-frame` (`--cf-c`) | portfolio, team, featured work |
| Aurora (gfx) | `.aurora` with 3 `<i>` | tech, beauty, wellness, events heroes |
| Film grain (gfx) | `.grain` | editorial, moody, fashion, cafes |
| Spinning badge (gfx) | `.spin-badge` (SVG textPath) | "Since 2014", "Open daily" stamps |
| Scribble (gfx) | `.scribble` + `path[data-draw]` | one key word in a headline |
| Wave divider (gfx) | `.wave` (2 SVGs) | beach, pools, water, kids, food |
| Float (gfx) | `.float` (`--float-delay`, `--float-dist`) | playful stickers, shapes |
| Orbit (gfx) | `.orbit` + `.orbit-item` (`--i`, `--n`) | services round a hub |
| Shimmer text (gfx) | `.shimmer-text` | premium, launch, "new" |
| Glow border (gfx) | `.glow-border` | featured plan, main CTA card |
| Ticker ring (gfx) | `data-ticker-ring="Free quote · "` on a button (`--ring-color`) | main CTA, promo badge |
| Lamp (gfx) | `.lamp` on a section | dark sections: tech, gyms, bars, events; trend |
| Hovers (CSS) | `.btn .btn-primary .btn-sweep .tlink .frame .lift .row-shift` | every site |
| More hovers (CSS) | `.straighten` (`--tilt`) `.colorize .nudge .spin-x .sticker` | playful cards, team grids, links, dialogs |

Safety built in: content visible without JS, `prefers-reduced-motion` skips all, failsafe shows anything stuck.
Source: Boxmate demo (2026-12-07), plus modern effects researched the same day, plus effects pulled from older demos (8mts, haligi, Mankey-Mouze, Smile-Precision, odm, Dental-Heights, cheapox) on 2026-12-07. The 18 "build next" picks from REFERENCES.md (21st.dev ideas, rebuilt in our own code) added the same day.
