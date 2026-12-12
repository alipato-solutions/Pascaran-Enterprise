# QA report: Pascaran Enterprise

## Round 1 (full), 2026-12-12

RESULT: FAIL

Checks: build OK; no sideways scroll or broken images at 375/1440; no placeholders or dead links; real facts exact, no invented contacts (all links tel:/sms:09172002888 or Google Maps search of the address); logo n/a (none supplied); 3D n/a. Motion present: hero intro, scroll reveals, word reveals with full heading text, all picked library effects, reduced motion and JS-off show everything, one smooth-scroll engine.

Fixes needed:
1. Handaan.astro `.frame`: Kaarawan/Merienda tiles 400px wide in ~384px columns (min-height + aspect-ratio), top-right tile overruns the content edge.
2. family-meal.jpg and family-table.jpg: dated 1990s NCI stock of a Western family, off-topic for a Filipino home. Replace with recent Filipino family meal photos; update CREDITS.md.
3. content.json facts: "15+ years" and "300+ kilos a month" are invented proof (PRODUCT.md principle 4). Swap for true facts.
4. Faq.astro: `summary:hover` styles lack matching `:focus-visible`.
5. Header.astro `.brand`: no hover/focus-visible style.
6. Order.astro `.step` cards: no card hover.
7. Header.astro `.cta` at 375: "ORDER NA" wraps; add nowrap.
8. Presyo.astro / Find.astro: SMS links use the WhatsApp-looking chat icon; use phone or plain bubble.
9. content.json step 1: "Tap Order na" doesn't match the fallback button label.

## Round 2 (recheck), 2026-12-12

RESULT: FAIL

Passed: build; scan (no hits); 1440 no overflow; items 2, 3, 4, 5, 6, 8, 9; item 1 fixed at 1440.

Fixes needed:
1. Handaan.astro mobile: `.c0 .frame { min-height: 300px }` beats the mobile reset, so with aspect-ratio 4/3 the first tile is 400px wide at 375 and the page scrolls sideways. Add `min-height: 0; height: auto;` to the mobile `.c0 .frame`.
2. Header.astro `.cta` at 375: squeezed by flex; first letter cut, arrow hidden. Add `flex-shrink: 0`, smaller gap and hide the arrow on phones (or a smaller brand).

Minor: Step 1 title "Message si Jorge" above a call button; "Tawagan o i-text si Jorge" would match until the Facebook link arrives.

## Round 3 (recheck), 2026-12-12

RESULT: PASS

Build clean; no sideways scroll or broken images at 375 and 1440; scan found nothing. Item 1 (Handaan first tile 335px at 375) and item 2 (full "ORDER NA" label, brand fits) fixed. Step 1 title now "Tawagan o i-message si Jorge". No fixes needed.

## Round 4 (recheck after raw-miki change), 2026-12-12

RESULT: FAIL

Passed: build, screens, scan, facts, photos and credits, header, Making section, form logic (sms body, total, validation, address toggle), copy reads as raw miki.

Fixes needed:
1. OrderForm "Kopyahin ang order" ghost button turns cream on a cream card on hover/focus.
2. OrderForm kilos: decimal or empty input gives a total that doesn't match the field.
3. Presyo h2 "Isang kilo, isang bilaong pancit" can read as selling cooked pancit.
4. OrderForm legend asterisk wraps to its own line.
Notes: steps reused hero/zoom photos; Pang-negosyo tile showed crispy pork; sample phone looked like a real number.

## Round 5 (recheck), 2026-12-12

RESULT: FAIL on one item, then fixed and verified by the builder.

Passed: build, screens (no overflow, no broken images), scan, copy button hover/focus, Presyo headline, legend asterisk, photo swaps, all 11 photos credited.
Failed: emptying the kilos box showed ₱69 and silently reset to 1, so "Pakilagay ang ilang kilo" never appeared.
Fix verified in the browser: empty box shows "₱0 / Ilang kilo?", stays empty on blur, Copy/Send shows "Pakilagay ang ilang kilo."; + from empty gives 1 kilo ₱69; 2.5 becomes 2 kilos ₱138. Build clean.
