# Handoff notes: Pascaran Enterprise

_Demo made 2026-12-12 with the create-demo-webpage skill. This file is private: it is never shown on the site._

Preview: http://localhost:4321
QA result: rechecked after the raw-miki change; last form fix verified by hand (details in QA-REPORT.md)

## First: before showing the client
- **No Facebook link yet.** The owner wants every order and inquiry to go to his Facebook page or profile, but no URL was given. Right now every "Order" button calls 09172002888 ("Tumawag para umorder"). To switch: put his Facebook page or `m.me/...` Messenger link in `src/data/site.json` (`"facebook"` or `"messenger"`). Every Order button then says "Order na sa Facebook" and opens Facebook.
- **Address spelling:** the client wrote "Novalches". The page shows "Novaliches" (the correct spelling of the district). Confirm.
- **Raw miki only:** confirmed by the owner 2026-12-12. The page sells raw miki per kilo, not cooked pancit.
- **Order form:** it doesn't send anything to a server. It writes the order as a text to 09172002888 (or, once the Facebook link is set, copies the order and opens Facebook so the customer pastes it).

## Sample content to replace
Everything here was written for the proposal. Replace it with real information before launch.

- Ang Miki story: "pancit starts with the right miki… makes the same fresh, raw miki for Metro Manila… from his home in Nagkaisang Nayon."
- 3 traits: "Sariwa, hindi bilasa", "Dilaw at makapal", "Handa nang lutuin".
- Facts strip: "₱69 per kilo" (real), "1 produkto lang", "Cabagan, Isabela".
- "Gawa sa simpleng sangkap" strip: flour and egg, dough, cutting, packing (real ingredients and process to confirm).
- "Presyo" list, incl. "1 kilo raw = 8 to 10 people cooked".
- Order steps text: packed fresh on the day, pick-up at Nagkaisang Nayon, delivery around Quezon City by rider.
- Order form: sample order (Ana Reyes, 0917 XXX XXXX, 3 kilos, delivery, Blk 4 Lot 12 Sampaguita St.). Fields asked: name, contact, kilos, date, pick-up or delivery, address, notes.
- Who buys: Pang-handaan, Pang-pamilya, Pang-kaarawan, Pang-negosyo.
- 3 reviews: Marites D. (Novaliches, QC), Ramon V. (Fairview, QC), Joy A. (Caloocan), all 5 stars.
- FAQ (6), incl. storage "refrigerator, cook within 3 days", "minimum 1 kilo", "10 kilos or more, a day ahead".
- Ordering hours: "Monday to Saturday, 8:00 AM to 6:00 PM".
- Script lines and Taglish taglines ("Sariwang hilaw na miki", "Presyong kapitbahay", "Sariwa. Dilaw. Pang-Pancit Cabagan.").

## Stand-in photos
Unsplash photos used until the client sends their own (credits: `src/assets/images/CREDITS.md`). The client sent no photos. None is his actual miki; they are close-looking fresh egg noodles and Filipino food scenes.

- Hero: looping video of plated Pancit Cabagan (owner's `...3_02PM-3.mp4` → `public/videos/pancit-plated*.mp4`), on the right, fading to black behind the text. **AI-generated**: replace with a real clip before launch.
- Presyo section: looping video of the miki cooked in a wok (owner's `...3_02PM-2.mp4` → `public/videos/pancit-cooking*.mp4`), behind the price board. **AI-generated**: replace before launch.
- Ang Miki: fresh-miki.jpg (fresh egg noodles)
- Made strip: flour-egg.jpg, miki-dough.jpg, miki-making.jpg, miki-tray.jpg
- Big band: looping video of the miki being made (egg into flour, dough through the cutter, fresh nests). From the owner's file `src/assets/videos/Generated Video December 12, 2026 - 3_02PM.mp4`, compressed to `public/videos/miki-making.mp4` (1080p) and `miki-making-720.mp4` (phones), silent, with a poster frame. **It is an AI-generated video**: replace with a real clip of Jorge's miki before launch.
- The cooked-pancit videos show what customers can make with the raw miki; the copy still says Pascaran sells raw miki only.
- Order steps: miki-tray.jpg, miki-nests-bin.jpg, fresh-miki.jpg
- Who buys: boodle-banana-leaf.jpg, family-home-table.jpg, kids-party.jpg, miki-nests-rows.jpg

## Ask the client
What to collect if they say yes.

- His Facebook page or profile link (or Messenger link) for the Order buttons
- Real photos of his raw miki (by the kilo, packed), and where he makes it
- How the miki is packed (per kilo bags?), shelf life, minimum order
- Ordering hours, pick-up vs delivery, delivery area and fee, minimum order
- Payment methods (cash, GCash)
- How long he has been cooking/selling, and his story from Cabagan
- Real customer reviews (Facebook comments or messages, with permission)
- A logo, if he has one
