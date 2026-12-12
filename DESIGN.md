---
name: Pascaran Enterprise
description: Karatula. A hand-painted carinderia sign in front of the house: maroon and mustard boards, heavy sign caps, a script flourish, and steaming soy-brown noodles on a dark stage.
colors:
  ink: "#1d1410"
  ink-2: "#2a1d16"
  maroon: "#7d1d1a"
  maroon-deep: "#5e1412"
  mustard: "#f2b632"
  mustard-soft: "#f8d27a"
  leaf: "#2f5d34"
  cream: "#fff7e8"
  cream-2: "#f4e6cc"
  on-ink-soft: "#f1e3c8"
  ink-soft: "#5a4636"
typography:
  display:
    fontFamily: "Bowlby One, Impact, sans-serif"
    fontSize: "clamp(64px, 8vw, 120px)"
    lineHeight: 0.92
    textTransform: uppercase
  headline:
    fontFamily: "Bowlby One, Impact, sans-serif"
    fontSize: "clamp(40px, 5vw, 64px)"
    lineHeight: 1
    textTransform: uppercase
  script:
    fontFamily: "Yellowtail, cursive"
    fontSize: "clamp(28px, 3.4vw, 48px)"
    lineHeight: 1.1
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    textTransform: uppercase
    letterSpacing: "0.02em"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "19px"
    lineHeight: 1.6
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 800
    letterSpacing: "0.14em"
    textTransform: uppercase
rounded:
  control: "6px"
  card: "10px"
  media: "8px"
spacing:
  gutter: "clamp(20px, 4.4vw, 64px)"
  section: "clamp(72px, 9vw, 120px)"
components:
  button-primary: { backgroundColor: "{colors.mustard}", textColor: "{colors.ink}", rounded: "{rounded.control}", padding: "18px 28px", shadow: "4px 4px 0 {colors.maroon}" }
  button-ghost: { textColor: "currentColor", border: "2px solid currentColor", rounded: "{rounded.control}", padding: "16px 26px" }
  price-board: { backgroundColor: "{colors.maroon}", border: "6px solid {colors.mustard}", rotate: "-3deg" }
  sign-band: { backgroundColor: "{colors.mustard}", textColor: "{colors.ink}", typography: "{typography.headline}" }
---

# Design System: Pascaran Enterprise

**Style base:** `image-first-grid-layout` (full-bleed photo hero, copy anchored low-left), mixed with Filipino sign-painting ("karatula") for type and color.

## Overview

**Creative North Star: "Karatula"**

The page is the hand-painted sign in front of a Novaliches house that sells one thing very well. Big heavy caps (Bowlby One) like brush-painted letters, a Yellowtail script flourish the way sign painters add "Tunay na…" above the name, and flat boards of maroon and mustard with a thick painted border. The food photos sit on a warm dark stage (soy brown, near-black), so the glossy noodles glow. "Home" comes through in the voice (Taglish, kapitbahay warmth), the family photos and the banana-leaf handaan, not in soft pastels.

**Key characteristics**
- Dark ink stage for photo sections, cream paper for reading sections, maroon and mustard only as painted boards and bands.
- Price always on a painted board, tilted a little, never in body type.
- Buttons are flat sign plates with a hard maroon offset (a painted drop shadow, zero blur). This is the one hard shadow on purpose; photos and cards get soft warm shadows.
- One script line per section at most.

## Colors
- **Ink** `#1d1410`: hero and photo stages, body text on cream. **Ink-2** for cards on ink.
- **Maroon** `#7d1d1a`: price boards, the reviews field, footer, button shadow. Maroon-deep for hover.
- **Mustard** `#f2b632`: main button, the sign band (marquee), script lines on dark, board borders, step 3 card. Never small text on cream (contrast); on ink and maroon it is fine.
- **Leaf** `#2f5d34`: rare accent: the "fresh daily" tag and the FAQ icons. Banana-leaf nod.
- **Cream** `#fff7e8` and cream-2: reading sections and cards.

## Typography
- Display: Bowlby One, uppercase, line-height .92. Hero "MIKI CABAGAN" and section titles only.
- Script: Yellowtail, mustard on dark, maroon on cream. One short line above or after a title.
- Body: Archivo 17 to 19px, 1.6. Titles and labels Archivo 800 caps.
- Phone: display down to 64px hero, 40px titles.

## Layout and sections
Gutter clamp(20px, 4.4vw, 64px). Max width 1320px for content.

1. **Header**: transparent over the hero (Header over dark), name in Bowlby (ENTERPRISE in mustard), 4 links, "Order na" button. Phone: name + button only. Hide-on-scroll.
2. **Hero** (approved sketch): full-bleed `noodles-platter.jpg`, left-to-right ink gradient, copy anchored low-left (script "Tunay na lasang Isabela", h1 MIKI / CABAGAN, the verbatim description, two buttons), price board low-right. Phone: copy stacks under a 56vh photo, board overlaps the photo seam.
3. **Sign band**: mustard marquee of "Pancit Cabagan ✶ Lutong Isabela ✶ ₱69 kada kilo ✶ Novaliches, QC ✶ Order na".
4. **Ang Miki** (cream): two columns: left title "Ito ang miki ng Cabagan" + short story + 3 ticked traits; right `fresh-miki.jpg` in a frame with a leaf "Sariwa araw-araw" tag. Then Facts strip (library Facts skeleton) with 3 numbers.
5. **Zoom-out band**: full-width `noodles-pork-plate.jpg` with one big caption line "Malapot. Malasa. Pang-handaan."
6. **Presyo** (ink): big price board ₱69 / kilo center-left, right a short list of what a kilo is good for and the Order buttons.
7. **Paano Umorder** (cream): 3 stacking cards (Steps idea, built as stack): message, luto namin, kain na; photos `wok-flame.jpg`, `wok-stove.jpg`, `banana-leaf-spread.jpg`. Card 3 mustard.
8. **Para sa handaan** (ink): photo grid of 4 (`boodle-banana-leaf`, `family-table`, `family-meal`, `crispy-pork`) with mustard caption tags (Fiesta, Kaarawan, Merienda, Pang-negosyo).
9. **Sabi ng suki** (maroon): 3 sample reviews on cream cards, library Reviews skeleton.
10. **FAQ** (cream): library Faq skeleton, 5 questions.
11. **Hanapin Kami** (ink): address in display type on a painted board, phone, buttons Order / Text / Directions (Google Maps search link).
12. **Footer** (maroon): name, owner line, address, phone, credits line small.

## Motion
- Base: Hero intro (`data-intro`), Scroll reveal (`data-reveal`), Word reveal (`data-split`) on section titles, hovers on everything, Hide-on-scroll header.
- Library: Hero photo: lamp (`data-intro-img="lamp"`) → hero photo warms up like a stove light. Fits the dark stage.
- Library: Kinetic letters (`data-split="chars"`) → "MIKI CABAGAN" only, sign letters flip up.
- Library: Velocity marquee (`.marquee[data-velocity-marquee="70"]`) → the mustard sign band.
- Library: Parallax (`data-parallax="12"`) → hero photo, desktop only.
- Library: Zoom-out band (`data-zoom-out`) → section 5.
- Library: Stacking cards (`data-stack`) → order steps, desktop.
- Library: Count-up (`data-count`) → facts strip. Library: `.btn-sweep` on the main buttons.
- Header over dark (`data-nav-dark`) on the hero and ink sections.
- Hovers: buttons press down into their maroon shadow (translate 2px, shadow 2px) and sweep; photos `.frame` slow zoom; cards `.lift`; links `.tlink`; caption tags tilt (`.sticker`).

## Do / Don't
- Do keep real facts exact; the price only as "₱69" + "per kilo" / "kada kilo".
- Do keep script to one line per section.
- Don't add gradients outside the hero photo wash; boards and bands are flat.
- Don't use emoji; icons are the starter's SVG set.
- Don't tilt anything past 4deg except caption tags (max 6deg).
