# Handoff notes: Pascaran Enterprise

_Demo made 2026-12-12 with the create-demo-webpage skill. This file is private: it is never shown on the site._

Preview: http://localhost:4321
QA result: rechecked after the raw-miki change; last form fix verified by hand (details in QA-REPORT.md)

## First: before showing the client
- **Facebook / Messenger connected:** Facebook page (`https://www.facebook.com/share/1NmpXFzDMo/?mibextid=wwXIfr`, Mikicabagan page ID `61597605300342`) and Messenger (`https://m.me/61597605300342`) are now set in `src/data/site.json`. Every Order button opens Messenger, and the order form redirects to `https://m.me/61597605300342?text=...` with the order pre-filled (and copied to the clipboard as a backup).
- **Address spelling:** the client wrote "Novalches". The page shows "Novaliches" (the correct spelling of the district). Confirm.
- **Raw miki only:** confirmed by the owner 2026-12-12. The page sells raw miki per kilo, not cooked pancit.
- **Order form:** it doesn't send anything to a server. It copies the formatted order to the clipboard as a backup and redirects to `https://m.me/61597605300342?text=...` with the form details pre-filled in Messenger so the customer just taps Send.

## Revision 1 (2026-12-15): client feedback from Messenger

Requests from the client (Bin Asis, Facebook chat) and what was done:

| # | Client said | Done |
|---|---|---|
| 1 | "Huwag mo na lagay name ko" | Jorge Pascaran's name removed from the page (story, FAQ, Hanapin, footer). |
| 2 | Words sound AI/Taglish, "Tagalog nalang" | All page copy rewritten in plain Tagalog, incl. the Pancit Cabagan description (client's own English text, translated at his request) and the SEO title. Page `lang` is now `tl`. Loanwords kept where people say them: order, kilo, Lalamove, notes. |
| 3 | Use "masisingo" (Ibanag/Cabagan) instead of masarap | Used in the hero description, story, cooking steps and the price badge. |
| 4 | "Masisingo" as big as "Presyong kapitbahay", "kahit wala ng miki" | Hero price badge now reads Presyong kapitbahay / ₱69 / per kilo / Masisingo, both lines the same script size. |
| 5 | Remove every "hilaw", use fresh/sariwa | No "hilaw" left anywhere (hero, story, price board, facts, FAQ, order message). |
| 6 | "By the kilo", remove "the" | Line is now Tagalog: "kada kilo". |
| 7 | Miki is milk-colored and thin, not "Dilaw at makapal" | Trait is now "Kulay gatas at manipis"; big band says "Sariwa. Manipis."; Ang Miki photo is now a pale-miki frame from his video. |
| 8 | Process steps 03 and 04 wrong; he uses a noodle machine | 03 "Dinadaan sa makina" and 04 "Sariwang miki, tuloy-tuloy" now show frames of the machine from his video. |
| 9 | Machine makes 50 kg in 15 minutes | Added to the facts strip, the "Gawa sa simpleng sangkap" text and the reseller FAQ. |
| 10 | Customer books Lalamove themselves, order is ready right away | Order steps, FAQ, Hanapin text and order form changed: "Kukunin sa Nagkaisang Nayon" or "Lalamove (ako ang magbu-book)"; the address field is gone. |
| 11 | "Kailangan kasama kung paano iluto", 15-second clip | New "Paano iluto ang Pancit Cabagan" section (`Cook.astro`, `#iluto`, in the menu) with his 15-second cooking video and 4 steps. The price section now uses a still instead of the same video. |
| 12 | Cards: 1st long one family/araw-araw, 2nd handaan, 3rd negosyo; "Hindi na yan lutong pancit" | Now 3 cards: Pang-araw-araw (tall), Pang-handaan, Pang-negosyo, with pancit shots instead of non-pancit photos. |
| 13 | "Tama lang pala spelling ng miki" | No change. |

**Still waiting on the client:**
- **His 3 videos for the cards** (family eating, fiesta, negosyo; he sent them in chat). The cards use frames of his plated-pancit video for now. Drop the files in `_originals/` and swap `pancit-araw-araw`, `pancit-handaan` and `miki-nests-rows` in `src/data/content.json` → `occasions`.
- **Facebook page access**: he asked to connect the page once the site is final; the Facebook link is still empty in `site.json`.
- Not site changes, for the agency: he asked about running FB ads that open the order site, about designer services, and said his menus.io page (Mikicabagan) can link to this website.

Sample content added in this revision: the 4 cooking steps, the Lalamove wording, ordering hours in Tagalog.

## Sample content to replace
Everything here was written for the proposal. Replace it with real information before launch.

- Ang Miki story (Tagalog, no owner name): "nagsisimula ang masisingong pancit sa tamang miki… ginagawa namin dito sa Nagkaisang Nayon".
- 3 traits: "Sariwa, hindi bilasa", "Kulay gatas at manipis" (from the client), "Handa nang lutuin".
- Facts strip: "₱69 kada kilo" (real), "50 kg sa 15 minuto" (real, from the client), "Cabagan, Isabela".
- "Gawa sa simpleng sangkap" strip: flour and egg, dough, cutting, packing (real ingredients and process to confirm).
- "Presyo" list, incl. "1 kilo raw = 8 to 10 people cooked".
- Order steps text: packed fresh on the day, pick-up at Nagkaisang Nayon, delivery around Quezon City by rider.
- Order form: sample order (Ana Reyes, 0917 XXX XXXX, 3 kilos, delivery, Blk 4 Lot 12 Sampaguita St.). Fields asked: name, contact, kilos, date, pick-up or delivery, address, notes.
- Who buys: Pang-araw-araw, Pang-handaan, Pang-negosyo (order from the client; photos are stand-ins).
- 3 reviews: Marites D. (Novaliches, QC), Ramon V. (Fairview, QC), Joy A. (Caloocan), all 5 stars.
- FAQ (6), incl. storage "refrigerator, cook within 3 days", "minimum 1 kilo", "10 kilos or more, a day ahead".
- Ordering hours: "Lunes hanggang Sabado, 8:00 AM hanggang 6:00 PM".
- Script lines ("Sariwang miki", "Presyong kapitbahay", "Sariwa. Manipis. Pang-Pancit Cabagan.", "Masisingo sa sariling kusina").

## Stand-in photos
Unsplash photos used until the client sends their own (credits: `src/assets/images/CREDITS.md`). The client sent no photos. None is his actual miki; they are close-looking fresh egg noodles and Filipino food scenes.

- Hero: looping video of plated Pancit Cabagan (owner's `...3_02PM-3.mp4` → `public/videos/pancit-plated*.mp4`), on the right, fading to black behind the text. **AI-generated**: replace with a real clip before launch.
- Paano iluto section: looping video of the miki cooked in a wok (owner's `...3_02PM-2.mp4` → `public/videos/pancit-cooking*.mp4`). **AI-generated**: replace before launch.
- Presyo section: still `pancit-kawali.jpg` (frame of the same video) behind the price board.
- Ang Miki: miki-nests-tray.jpg (frame from the owner's machine video)
- Made strip (`Making.astro`): **Replaced with real workshop photos & frames** (`making-egg.jpg`, `making-dough.jpg`, `making-rollers.jpg`, `making-cutter.jpg`) from the owner's real production batch (2026-12-15).
- Big band (`ZoomBand.astro`): **Replaced AI video with 3-panel real workshop video triptych** (`public/videos/workshop-flour.mp4`, `workshop-rollers.mp4`, `workshop-cutter.mp4` + posters; silent, audio stripped). Desktop shows all three vertical 9:16 clips side-by-side; mobile (`<= 700px`) shows the cutter clip full-bleed in native portrait.
- The cooked-pancit videos show what customers can make with the raw miki; the copy still says Pascaran sells raw miki only.
- Order steps: miki-nests-bin.jpg, miki-tray-pack.jpg (owner's video), fresh-miki.jpg
- Who buys: pancit-araw-araw.jpg, pancit-handaan.jpg (owner's video, until his 3 card videos arrive), miki-nests-rows.jpg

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
