# Bellissimo Coffee — Store

Open `index.html` in a browser. No build step.

```
bellissimo-site/
├── index.html            page structure
├── css/
│   └── style.css         all styles (colors and sizes are variables at the top)
├── js/
│   ├── data.js           menu items and prices + HERO (the 3 hero products) and CR (floating crops)
│   ├── hero.js           full-screen slider hero (parallax wipe, autoplay, swipe, keyboard)
│   └── app.js            store logic: filters, cart, WhatsApp order
│                         (order number: CFG.wa; items per page: CFG.step; product photos: IMG map;
│                         product details dialog, overview rows, load more)
└── assets/
    ├── brand/            logo.jpg, favicon.jpg
    └── products/         product photos (mango, lychee, salmon, ...)
```

Upload the whole folder as-is to any static host.

## v3 — Shams-style layer
`css/shams.css` + `js/shams.js` sit on top of the original files (nothing in style.css / app.js / hero.js / data.js was changed).
Delete the two `shams.*` includes in index.html to go back to v2.

## v4 — PRO layer
css/pro.css + js/pro.js: grain, cursor ring, card tilt+glare, magnetic buttons, fly-to-cart, scroll marquee, floating beans. Remove their 2 includes (+ .bigmq in index.html) to go back.

## v5 — product pieces from cut-out sheets (Americano, Red Berries, Caramel)
Only these three slides use the new pieces; Latte is exactly as before (round crops via `CR`).
- `assets/sheets/americano.webp`: item 1 = ice cube, 2 = coffee bean (high-res photo, 940px wide in the sheet). The orange slice was removed.
- `assets/sheets/redberry.webp`: item 1 = biscuit, 2 = berry jam, 3 = pink berry mousse.
- `assets/sheets/caramel.webp`: item 1 = pecans, 2 = caramel, 3 = biscuit.
- Each sheet is 2048×2048, transparent, 2×2 grid. Item 0 (the cup) stays `assets/products/hero-<name>.png`.
- `js/data.js` → `SHEET.<name>[item] = [x, y, w, h, zoom]`: the box of each piece inside its sheet.
- `js/hero.js` → `PCS.<name>`: the 7 pieces of that slide, `[item, x, y, width, rotation, mirror, layer]` (f = sharp, c = blurred corner).
- Another product gets the same treatment by adding `assets/sheets/<ph>.webp`, a `SHEET.<ph>` entry and a `PCS.<ph>` table.

## v7.5 — clipping fix
Pieces were drawn at zoom 1.02–1.25 inside a square box of width W, so wide pieces (bean, mousse, jam, caramel, ice) were clipped at the sides. `SHEET[..][4]` is now 0.97 (always <1) and the `PCS` widths were recomputed so the visible size is unchanged. Keep zoom <1 when adding new pieces.

## v7.9 — Latte slide
Latte now uses cut-out pieces too: `assets/sheets/latte.webp` (items: 1 milk jug, 2 ice cubes, 3 coffee-foam bowl, 4 beans bag + ground coffee, 5 coffee bean) with `SHEET.latte` and `PCS.latte`. The old round crops of the cup (`CR` l1/l2/l3) are no longer used.

## v7.10 — phone hero
`js/hero.js`: on phones only x 400..1040 of the 1440 frame is visible, so every piece now has a second, phone-only position (`SLOT`, filled in `ORD` order; blurred corners in `CSLOT`; shadows in `SHM`) at 80% size. Desktop positions (`PCS`) are untouched. Both sets are in the DOM; `.mob` on the frame (set in `fit()`) switches them (`.dm` = desktop, `.mb` = phone, rules at the end of `css/shams.css`). The brand name is shown next to the logo on phones too.

## v7.11 — Pistachio Lava Cake slide + drag-swipe
- New 5th hero slide. `data.js` → `HERO` entry (`sc:'lava cake'` = script word), `SHEET.pistachio`; `assets/products/hero-pistachio.png` (cake + plate + sauce stream, the baked-in word removed, stream extended upward so it always starts at the top of the screen); `assets/sheets/pistachio.webp` (items: 1 pair, 2 green nut, 3 striped nut, 4 brown nut).
- `hero.js`: `PCS.pistachio` (desktop pieces), `SLOTP.pistachio` (its own phone slots), `SC` (position/size of the script word: `dm` desktop, `mb` phone).
- Swipe: the hero now follows the finger/mouse (touch + mouse drag). Let go past ~18% of the width or with a flick to change slide, otherwise it springs back. Vertical scroll on phones still works. Arrows, keys and autoplay unchanged.
- Phone (`mob`): slides are laid side by side on a track (`place`, `goM` in `hero.js`); the track follows the finger, slides change when you drag past 20% of the width or flick, arrows/autoplay animate the same way. Layers get a small parallax. Desktop keeps the wipe transition + mouse drag.
- v7.13: coffee beans in the Americano and Latte hero slides are 30% smaller (`PCS.americano` / `PCS.latte`, same centre; phone size follows automatically).
- v7.14: milk jug removed from the Latte hero slide (`PCS.latte`); `SLOTP.latte` keeps the other pieces in the same phone positions as before.
- v7.15: navigation bar is smaller on laptop/desktop (min-width 961px, block at the end of `css/shams.css`: height 64→50px, smaller logo, text, icons and buttons). Tweak the numbers there.

## v7.16 — hero piece motion
- Hero opens on the Pistachio slide (`START` in js/hero.js).
- Pieces pop in with a stagger on every slide change (`pcin` in css/style.css, `burst()` in hero.js), drift wider (`bob`), and follow the mouse by depth (`--k` per piece). All off under prefers-reduced-motion.

## v7.18 — ticker + features strip
- Features strip rebuilt as one panel of 3 links (`.pk` in index.html / css/shams.css): truck/bag/cup icons matching the ticker, aligned titles, arrow, hover glow + icon spin, live "N new items" pill on Summer menu. Links: Delivery -> #contact, Easy ordering -> #shop, Summer menu -> summer category.
- Ticker: faded edges, diamond separators.

## v7.19 — phone menu
- Dark mode + language buttons moved into the slide-down menu on phones/tablets (<=960px): `.mn-set` in index.html. Header keeps them on desktop. Theme button keeps the menu open; language reloads as before.

## v8 — DEPTH layer (3D)
`css/depth.css` + `js/depth.js` (remove their 2 includes in index.html to go back).
- Hero: layers sit at different Z (word far, product mid, pieces near, blurred corners nearest) and the whole frame tilts in real 3D with the mouse; idle sway when the mouse is still / on touch.
- Categories: 3D coverflow on desktop (>=1001px) that follows the pointer; the normal scroller stays on phones.
- Summer banner: spinning 3D logo coin (tilts with the pointer). Also fixed the banner layout: the beans layer was taking a grid cell and pushing the number under the text.
- Titles/reveals enter at an angle; gallery tiles tilt with glare; feature icons flip like a coin on hover.
- Everything is off under prefers-reduced-motion.

## v8.1 — shop sort dropdown
The native <select id="sort"> is hidden and replaced by a branded dropdown (js/dropdown.js + a block at the end of css/style.css). The real select still drives app.js. Keyboard: arrows / Enter / Esc.

## v8.3 — phone fixes + summer spotlight
- Phones: products are 2 per row (block at the end of the product section in `css/shams.css`); categories use the 3D coverflow with swipe (`js/depth.js`, `css/depth.css`).
- Summer banner: the "7 + spinning coin" art was replaced by a fan of real summer products (`css/spot.css` + `js/spot.js`). Autoplay, swipe, dots; tap the front card to open the product. Change the products in `NAMES` at the top of `js/spot.js`. Delete the 2 spot includes in index.html to remove it (the number "7" stays in the text next to the title).

## v8.5 — theme fix
The saved theme was stored as JSON (`"dark"` with quotes) but read raw in the `<head>` script, so after a reload `data-theme` became `"dark"` and matched neither theme (half-light / half-dark page). Now it is saved and read as plain `dark` / `light` (old quoted values are cleaned on load), `color-scheme` is declared, and card text colours always follow the card.

## v8.6 — hero pieces fix
The summer spotlight (v8.3/8.4) used the class `.sp`, which the hero already uses for its cut-out pieces, so the pieces got `opacity:0` and disappeared. The spotlight classes are now `.sv`, `.sv-t`, `.sv-n`, `.sv-dots`. Do not reuse `.sp` / `.pc` / `.cn` / `.mb` / `.dm` for new components.

## v8.7 — product page theme + scroll
- The full-screen product page now follows the theme: light = cream + brown, dark = espresso + gold (block at the end of `css/shams.css`).
- "You may also like" always has at least 4 products (same category first, then others), so every product page scrolls (`showP` in `js/app.js`). Before, a category with one item (Hot) had nothing below the photo.

## v8.8 — card size buttons
The dark product-page styling of `.sz button` / `.qty button` leaked onto product cards, so in light mode the unselected size (e.g. 105) was almost invisible. Cards now use their own colours (`.p .sz button`, `.p .qty button`, end of `css/shams.css`); the product-page overrides are scoped to `#pm`.

## v8.9 — category names above the products
The category label was removed from the product cards. Each category name is now centred above its products: in the overview, as the row title (`.rh h3`) with "View all" under it; when a category tab is selected, as a title above the grid (`#cathead`, set in `render()` in `js/app.js`). No title is shown for search / favourites results. Styles: end of `css/shams.css`.

## v8.10 — nav underline
Desktop nav: the current section is marked by a short rounded gold underline (inset 16px from each side, 3px high) instead of a filled pill. Block at the end of `css/shams.css` — change `inset-inline` for a shorter/longer line, `height` for thickness. The phone menu is unchanged.

## v8.22
- Product photos removed everywhere except the hero (hero-*.png, sheets/*.webp and the 4 hero jpgs hero.js reads are kept). Shop cards, category tiles, quick view and cart are image-free; the "world of Bellissimo" photo grid and the summer photo fan were removed. See css/noimg.css. The IMG map in js/app.js still decides which products are listed.
- Reels heading: Cormorant Garamond, single underline.

## v8.23 — Iced Strawberry Matcha
- New 6th hero slide: `HERO` entry in `js/data.js` (`w:'Matcha'`, script word `sc:'iced strawberry'`, script colour `scc`, bg `#B7C98E`), cup `assets/products/hero-strawberrymatcha.png` (trimmed from the uploaded PNG), pieces `assets/sheets/strawberrymatcha.webp` (item 1 = berry jam, 2 = pink berry mousse, taken from the Red Berries sheet) + `SHEET.strawberrymatcha` and `PCS.strawberrymatcha` in `js/hero.js`. Phone slots use the default `SLOT` set.
- `hero.js`: a slide can set `scc` to colour its script word.
- Menu: `Iced Strawberry Matcha|130` added to the Summer drinks (`js/data.js`) and to `IMG` in `js/app.js`, so SHOP NOW opens its product page. Price 130 is a placeholder (same as the other matcha drinks) — change it in `js/data.js`.

## v8.24 — product cards like the app
- `css/cards.css` (loaded last): shop cards restyled — big photo area, heart + share on one corner, "New" pill on the other, name, price and a round bronze "+" button. The hero is untouched.
- Photos: `PHOTO` map at the end of `js/data.js` (`'Product name':{src:'assets/menu/x.jpg',bg:'optional backdrop'}`). Products not in the map show an empty placeholder. Only Iced Strawberry Matcha has a photo for now (`assets/menu/iced-strawberry-matcha.webp`).
- `js/app.js`: `pic()` / `picS()` read `PHOTO`. Delete `css/cards.css` + its `<link>` to go back to v8.23 cards.

## v8.25 — photo on the product details page
- The photo was hidden by `css/noimg.css` (`#pm .pmi{display:none}`); that rule is removed and `css/detail.css` (loaded last) restores the two-column product page: photo + info (stacked on phones).
- Photo order: `PHOTO[name]` (cards + details) -> `DPHOTO[name]` (details only, end of `js/data.js`) -> empty placeholder. Done in `picD()` in `js/app.js`.
- `DPHOTO` has Iced Americano, Iced Latte, Red Berries Digestive, Salted Caramel Digestive (`assets/products/*.jpg`) and Pistachio Lava Cake (`assets/menu/pistachio-lava-cake-detail.webp`, cropped from the hero cake). Iced Strawberry Matcha uses its `PHOTO` entry.
- Add a photo for any other product: drop it in `assets/menu/` and add `'Product name':{src:'assets/menu/x.jpg',fit:'cover'|'contain',bg:'optional backdrop'}` to `DPHOTO` (or `PHOTO` to show it on the card too).

## v8.26 — product shown in full (cards + details)
- Cause: `height:100%` on the photo did not resolve inside the card's aspect-ratio box / the details frame, so the photo grew taller than its frame and the bottom was clipped; details also used `cover`, and shams.js shifted card photos with a scroll parallax.
- `css/cards.css`, `css/detail.css` (end of each file): photo is absolutely positioned inside its frame, `object-fit:contain` with padding, parallax off for card photos, hover zoom removed/reduced.
- `js/data.js` → `DPHOTO`: the 4 dark-background photos now use `fit:'contain'` with `bg:'#100b08'` (their own background colour) so the frame blends with the photo.

## v8.27 — products shown on the homepage cards
- Cards had an empty placeholder for every product except Iced Strawberry Matcha. Added `CPHOTO` at the end of `js/data.js` (card-only photos): Iced Americano, Iced Latte, Red Berries Digestive, Salted Caramel Digestive (transparent hero cut-outs `assets/products/hero-*.png`) and Pistachio Lava Cake (`assets/menu/pistachio-lava-cake-detail.webp`), each on its own hero colour.
- `js/app.js`: `cph()` reads `PHOTO` then `CPHOTO` for cards (`pic()` / `picS()`). The details page still uses `PHOTO` -> `DPHOTO` (unchanged).
- Homepage rows (4 per category): products that have a photo are listed first, so the 6 photo products appear without pressing "View all". Order of the rest is unchanged.
- Other products still show the placeholder until a photo is added (drop it in `assets/menu/` and add a line to `CPHOTO`).

## v8.28 — Pumpkin Spice Latte (7th hero slide + menu item)
- Made from the uploaded Bellissimo ad photo (513×640): the mug + cream were cut out and upscaled 3× → `assets/products/hero-pumpkin.png`; pumpkin cubes + cinnamon sticks cut into `assets/sheets/pumpkin.webp` (items: 1 = cube, 2 = cube, 3 = cinnamon sticks — cut by the photo's edge, so used only as the blurred bottom-left corner piece).
- `js/data.js`: `HERO` entry (`w:'Pumpkin'`, script word `sc:'spice latte'`, colour `scc`, bg `#E8A15B`, `scp` = script position desktop/phone), `SHEET.pumpkin`, `PHOTO['Pumpkin Spice Latte']` (card + details photo), menu line `Pumpkin Spice Latte|125` in Hot drinks (125 is a placeholder price).
- `js/hero.js`: `PCS.pumpkin` (desktop pieces) and `SLOTP.pumpkin` (phone slots). `js/app.js`: added to `IMG` so it is listed and SHOP NOW opens its page.
- The source photo is low-res, so the mug is a little soft on big/retina screens. A higher-resolution photo → replace `hero-pumpkin.png` (same name) and nothing else changes. Coffee beans were not used (too small to cut cleanly).

## v8.29 — Pumpkin: new high-res cut-out
- Replaced the low-res photo with the new transparent PNG (1536×1024). Cut into: mug + cream → `assets/products/hero-pumpkin.png` (818×871, native resolution, no upscaling); `assets/sheets/pumpkin.webp` items: 1 = pumpkin wedge + cubes, 2 = spoon with cinnamon powder, 3 = coffee beans.
- `js/data.js` → `SHEET.pumpkin` updated to the new boxes. `js/hero.js` → `PCS.pumpkin` (wedge, spoon, beans ×2 sharp; wedge + beans blurred corners) and `SLOTP.pumpkin` (phone slots, 4 sharp pieces).
- The card / details photo (`PHOTO['Pumpkin Spice Latte']`) uses the same `hero-pumpkin.png`, so it updated automatically.

## v8.30 — two combo products (shop only, NOT in the hero)
- New photos: `assets/menu/pepperoni-combo.webp` (iced matcha coffee + stacked pepperoni sandwich) and `assets/menu/salmon-combo.webp` (lime drink + stacked smoked salmon sandwich) — the uploaded transparent PNGs, trimmed to their content and converted to WebP. Nothing is cropped inside the photo, so the whole drink + sandwich shows on the card and the details page.
- `js/data.js`: menu lines `Pepperoni Combo|250` and `Smoked Salmon Combo|315` in `bites` (under Sandwiches), and two `PHOTO` entries (card + details). **250 / 315 are placeholder prices** (sandwich + drink) — change them in `js/data.js`. Descriptions are the Arabic text after the price; their English versions are in `js/i18n.js`.
- `js/app.js`: both names added to `IMG` so they are listed. `css/detail.css`: wide combo photos get `max-width:80%` so they stay clear of the gallery arrows.
- The hero slider is unchanged.

## v8.31 — Pumpkin: cinnamon spoon above the mug
- `js/hero.js`: `PCS.pumpkin` spoon piece moved to the top centre, above the cream (`[2,570,28,300,-7,0,'f']`), and its phone slot in `SLOTP.pumpkin` is now `[720,160]`.

## v8.32 — "The world of Bellissimo" photo grid is back (end of the page)
- Restored from `bellissimo-site-v8-19.zip`: the `<section id="look">` block in `index.html` (between the shop and the footer) and its 5 photos `assets/products/{mango,molten,coffee,lychee,waffle}.jpg`. Its CSS (`.lk-grid`, `.lk` in `css/shams.css` / `css/depth.css`), the hover label (`js/pro.js`) and the click-to-open-category logic (`js/shams.js`) were never removed, so nothing else changed.
- Each tile opens its category in the shop (`data-go`). The Arabic/English title + subtitle are already in `js/i18n.js`.
- Not restored: the summer photo fan (`css/spot.css` / `js/spot.js`) — only the photo grid was asked for.

## v8.33 — scroll-driven 3D on phones
- New `css/scroll3d.css` + `js/scroll3d.js` (included last in `index.html`). Phones / touch only (`max-width:820px` or `pointer:coarse`); off with reduced-motion and on desktop. Delete the two files + their 2 includes to remove.
- Shop cards (`#grid .p`) and the "world of Bellissimo" tiles (`#look .lk`): as they enter from the bottom they lean back and sink, sit flat around the middle of the screen, and tip forward as they leave at the top; the left/right columns also fold in toward the centre. Uses the `transform` property only, so the existing reveal / press / parallax effects (which use `translate` / `scale`) are untouched.
- Hero: scrolling past it tips it back in 3D and pulls its layers apart (`--hs` 0→1 on `#hero`, used in `css/scroll3d.css`).
- Tweak the strength at the top of `js/scroll3d.js`: `LEAN_IN`, `LEAN_OUT`, `FOLD` (degrees), `SINK` (px depth), `PERSP`.
- Not changed: the categories 3D coverflow and the reels cylinder (already 3D).

- v8.34: "The Art of Bellissimo" carousel is bigger on phones only (<=600px) — phone geometry lives in js/reels.js size(); desktop/tablet unchanged.
- v8.35: molten.jpg, coffee.jpg, waffle.jpg replaced with high-resolution versions (1400px wide, same file names so every place that uses them updates).

## v8.36 — two sandwiches (shop only, NOT in the hero)
- `Smoked Turkey Sandwich Brown` (130) and `Double Cheese Sandwich` (120): existing menu lines, now listed with photos (`assets/menu/*-sandwich.webp`) and descriptions. Edit names/prices in `js/data.js` (a rename also needs `PHOTO`, and `IMG` in `js/app.js`).

## v8.37 — photo grid
- Low-resolution mango/lychee tiles replaced by Iced Strawberry Matcha and Smoked Salmon Combo. All 5 photos are shown in full; one column on phones. Styles: end of `css/cards.css`.

## v8.38 — heading font + sections swapped

- "THE ART OF BELLISSIMO" now uses the same font/size/weight as "The world of Bellissimo" (css/reels.css, `.rl-head h2`).
- The two sections swapped places in index.html: the "world of Bellissimo" photo grid is now right after the sale banner (above the shop), and the "Art of Bellissimo" video carousel is now at the end of the page (above the footer).

## v8.39 — Latte art cup photo on the hot "Latte" card

- assets/menu/latte-art-cup.webp added to PHOTO in js/data.js for "Latte" (shop card + product page). Not added to HERO.

## v8.40 — 4 new desserts with photos

- New sub-heading "حلويات مميزة" at the top of sweets: Strawberry Trifle, Kunafa Cream Bowl, Pistachio Baklava, Pistachio Kunafa (js/data.js, photos in assets/menu/). PRICES ARE PLACEHOLDERS (130) - edit them in the sweets block of js/data.js.

## v8.41 — Cream Hot Chocolate photo (hot)

- assets/menu/cream-hot-chocolate.webp added to PHOTO for "Cream Hot Chocolate".

## v8.42 — missing products on the homepage + section order
- Cause: `js/app.js` lists only names present in the `IMG` map. Six products that already had photos in `PHOTO` (Latte, Cream Hot Chocolate, Strawberry Trifle, Kunafa Cream Bowl, Pistachio Baklava, Pistachio Kunafa) were not in `IMG`, so they were skipped everywhere (home rows, shop, search). They are added to `IMG` now. **A new product must be added to `IMG` as well as `M` / `PHOTO`.**
- Sections swapped back: the "THE ART OF BELLISSIMO" video carousel is above the shop (after the summer banner) and "The world of Bellissimo" photo grid is at the end of the page (above the footer).

## v8.43 — Cream Hot Chocolate photo fills the frame
The photo is a crop (stream cut at the top, hand cut at the bottom), so with the usual padding it floated as a cut-off rectangle. Now it fills the frame top-to-bottom with feathered sides (end of `css/cards.css` and `css/detail.css`).

## v8.44 — 4 new products + unified headings
- Added Lemon Mousse Dome, Iced Chocolate Mocha Delight (summer), Chocolate Coffee Cup (hot), Coffee and Caramel Cheesecake (cold). Prices are placeholders (js/data.js).
- css/type.css (loaded last): every section title uses Italiana, regular weight, ALL CAPS in English (incl. THE ART OF BELLISSIMO). Product names stay Outfit.

## v8.46 — Chocolate Coffee Cup photo fix
The photo is a crop of a bigger scene (sleeve cut at the photo's top and right edges), so with the usual padding the cut edges floated inside the card as hard lines. Now the photo is pinned to the top-right corner with no padding on those sides, so the sleeve leaves the frame exactly where the photo was cropped (end of `css/cards.css` for the cards, end of `css/detail.css` for the details page; on phones the details frame takes the photo's own proportions).

## v8.58 — products without a photo removed from the shop
- Removed from the `IMG` whitelist in `js/app.js` (so they no longer appear on the home rows, shop, search or counts): Matcha Passion Mango, Lychee Spicy Soda, Smoked Salmon, Chocolate Coconut Espresso, Waffle Ice Cream, Almond Cheesecake, Molten Cake, Coffee Chocolate Orange Frappé, Coffee Chocolate Cinnamon Frappé, Oreo Mocha Original, Cappuccino. None of them had an entry in `PHOTO` / `CPHOTO` / `DPHOTO`.
- Their lines in `js/data.js` are untouched. To bring one back: add a photo to `PHOTO` and add the name back to `IMG`.
- The 21 remaining products all have a card photo.

## v8.59 — product details: smaller, even capsules
- End of `css/detail.css`: quantity pill + Add to cart are both 44px tall (button capped at 260px wide, text .95rem); Favorites / Share are 34px tall with 1px outlines. Delete the v8.59 block to go back.

## v8.60 — "Your order" drawer redesigned (v8.61: now opens centred, see end of css/cart.css)
- New `css/cart.css` (loaded last). No capsules: quantity is a flat 3-cell control, the form fields are underline-only, Send is a 6px-radius solid block, Clear cart is a small text link. Total is bigger, labels are quieter.
- No scrollbars: hidden inside the drawer, and the page behind is locked (`html:has(#cart.open){overflow:hidden}`) while it is open — that was the scrollbar on the right edge.
- Fixes: the drawer and its dim layer now sit above the floating header (the header used to cut across the "Your order" title); the − / + buttons were almost invisible in light mode.
- To go back: delete `css/cart.css` and its `<link>` in `index.html`.

## v8.61 — order window opens in the centre
- End of `css/cart.css`: `#cart` is a centred window (max 520px wide, 16px corners, fades/scales in) instead of a side drawer. It is as tall as its content, and the item list only scrolls (scrollbar hidden) when the order is long. Same dim layer behind it; Esc / ✕ / clicking outside still close it.

## v8.62 — footer phone number smaller
- End of `css/type.css`: `.ft .ft-num` is 1.2rem / weight 600 (was 1.7rem / 800), so it sits on the same scale as the footer links and buttons.

## v8.63 — phone scroll-down animations
- New `css/scrollfx.css` + `js/scrollfx.js` (included last in `index.html`). Phones / touch only; off on desktop and with reduced-motion. Uses `scale` / `translate` only, so it does not clash with the reveals (`data-r`), the staggered shop items (`mobile.js`) or the 3D card tilt (`scroll3d.js`).
- 1) **Sections grow into place:** categories, summer banner, reels, shop, gallery and footer start ~10% smaller with rounded corners and expand to full width as their top rises into view.
- 2) **Titles drift:** the section titles slide sideways with the scroll (alternating direction) and settle in the middle.
- 3) **Header:** the floating header slides up and fades while scrolling down, and returns as soon as you scroll up (it stays when the cart / menu is open or the search is focused).
- Tweak at the top of `js/scrollfx.js`: `MIN_SCALE`, `MAX_RADIUS`, `RISE`, `DRIFT`; `HIDE_HEADER=false` keeps the header always visible. Delete the 2 files + 2 includes to remove.

## v8.64 — creative UI layer
- New `css/ui2.css` + `js/ui2.js` (included last). 1) Aurora: three soft colour glows drift slowly behind the page. 2) Tap "add" and coffee beans burst out of the button; favouriting a product releases hearts. 3) The dark/light switch grows the new theme as a circle from the button (View Transitions; falls back to the normal instant switch where unsupported). 4) The toast is a glass card with a gold edge + check mark instead of a capsule.
- Everything is off with reduced-motion. Delete the 2 files + 2 includes to remove.

## v8.65 — removed the "N items in 5 categories. Pick a category or search." line
- `js/app.js`: the shop overview no longer writes that sentence into `#res` (the "Showing X of Y items" line still appears when you filter or search). `css/cards.css`: `#res:empty{display:none}` so no blank gap is left.

## v8.66 — shop toolbar without capsules
- End of `css/cards.css`: the search box, the sort dropdown and the Favorites button are now flat rectangles (10px corners, 1px outline, 46px tall); the search box gets a magnifier icon; the sort menu and its options have smaller corners to match. The category tabs under it were not changed.

## v8.67 — category tab counts removed
- `css/cards.css`: `#tabs button i{display:none}` hides the small numbers on the shop tabs. The numbers are still generated in `js/app.js`, so delete that CSS line to bring them back. The counts on the category cards (e.g. "4 items") were not touched.

## v8.68 — header gap + new cart button
- End of `css/ui2.css`: on phones (<=760px) the header pill now wraps its content (width:max-content, like desktop), so there is no empty space between the logo/name and the cart / menu buttons.
- Cart button: a 40px rounded-square gold button with a dark bag icon and a soft glow; it lifts on hover. The count badge (dark with a gold ring) pops in only when the cart has items (`data-n` is set on the button by `js/ui2.js`).

## v8.69 — header nav: inactive links take the active colours
- End of `css/ui2.css`: Home / Shop / Favorites / Contact all use white text and a gold icon, like the active one (before: inactive were 74% faded). The active link is still told apart by its underline and filled icon.

## v8.70 — cart button like its neighbours + nav hover colour
- `css/ui2.css`: the header cart button is back to the same glass circle as the search / language / theme buttons (32px, white icon, same hover); only the count badge remains (gold, hidden when the cart is empty).
- Nav links (Home / Shop / Favorites / Contact) turn gold — the colour of their underline — while hovered.

## v8.71 — header brand alignment
- End of `css/ui2.css`: the "Bellissimo" script name is nudged down (`top:.12em`, `line-height:1`) so it lines up with the round logo instead of floating above it. Change `.12em` to tune it (bigger = lower).
