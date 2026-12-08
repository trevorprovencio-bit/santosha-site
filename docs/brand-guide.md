# Santosha brand guide

> From the Santosha design system. In this repo the component library is `assets/js/santosha.js` and `assets/css/components.css`, the tokens are `assets/css/tokens.css` (source: `docs/tokens.json`), and the fonts are in `assets/fonts/`. The logo and photo files named below are in `assets/img/` when the site uses them; the full photo library lives in the design system on claude.ai.

Santosha Nutrition is Liz Murphy's plant-based food business, based in Vista, California. Liz is a plant-based chef and educator with eCornell certificates in Plant-Based Nutrition (2018) and Nutrition & Healthy Living (2019). Santosha offers cooking classes (in person, virtual, and group dinners), catering and event food for 10 to 1,000 guests, farm-to-table experiences, restaurant menu consulting, and the cookbook *Kitchen Contentment: A Seasonal Guide to Cooking With Plants*. *Santosha* is the Sanskrit word for contentment. Liz also founded the zero-waste nonprofit Sustainability is Sexy.

The website has one job: get people to book. That means a class, a catering inquiry, an event seat, or a newsletter sign-up. Every page should end with one of those actions.

## Voice and copy

Santosha sounds like Liz at her own table: warm, encouraging, practical, and a little playful. Always lead with the food, then health, then the planet.

- **Pick one point of view per block.** Liz speaks in the first person when she invites ("I look forward to cooking with you!"). Bios and service intros use the third person ("Chef Liz brings the cooking class to you!"). Don't switch between them inside one paragraph.
- **Encourage, never lecture.** Use the FAQ's answer as the model: "Of course not! Your diet is your choice." Never shame anyone for eating meat.
- **Keep sentences short and plain.** Allow one exclamation mark per block at most.
- **Use the signature lines sparingly:** "Yay plants!" for confirmations, "Eat more plants." as a sign-off, and "Find your santosha…" in the footer and on the contact page.
- **Use sentence case for headings, buttons and nav.** The live site's "BOOK EXPERIENCE" becomes "Book experience". Capitals appear only in `eyebrow` text.
- **Spell it "plant-based"** with a hyphen. Use "vegan" for dishes and menus, and "plant-based" for the approach.
- **Write prices in the site's format:** "$100/guest", "$150/class", "($125 minimum)", "$40.00". When there is no list price, write "Inquire for pricing".
- **Recipe details follow the cookbook:** "Yield: 6 servings // Prep time: 20 min // Cook time: 20 min". Ingredient amounts come first and the preparation is in italics ("1 yellow onion, *diced*").
- **Navigation links end in »:** "See all services »", "FAQs »", "Contact Liz »". `TextLink` adds the » for you.
- **Use no emoji.** That applies to headings, buttons and body copy, even though old event listings used them.
- **Link the Medical Disclaimer wherever nutrition advice appears.** Describe benefits, never promise outcomes.

## Color

The palette is forest green, aubergine, and lemon on cool marble white. Forest and aubergine come from the logo files. Lemon comes from the food photography.

- **Grounds:** use `surface` for the page. Alternate sections with `surface-sunk`. Put cards, fields and the header on `surface-raised`.
- **Text:** set text in `ink`. Use `ink-muted` for metadata, hints and attributions.
- **Forest is the brand and the action color.** It covers primary buttons, links (`link`), the current nav item and focus. Label forest fills with `on-forest`, never with literal white, because the dark theme lightens `forest` to mint and the label turns dark.
- **Full-width brand moments use `band-forest`,** or `band-aubergine` at most once per page. Text on them is `on-band`. Both bands keep the true logo colors in the dark theme.
- **`aubergine` is the second voice:** event dates, format tags and the favicon. It never competes with forest on the same element.
- **Citrus is a highlight.** Use it in small doses: the Pre-sale tag, the active-nav underline, the hover underline on links, the rule above a pull quote. Text on it is `on-citrus`. Never set citrus text on a light ground.
- **`sprout` belongs to Food Fest and event graphics only.**
- **`pomegranate` is for errors only,** and always comes with words.
- **`wordmark-gray` exists for the logo artwork.** Never set text in it (2.9:1).
- **Proportions:** about 70% neutral grounds and photography, 20% forest, and 10% aubergine and citrus combined.
- **Contrast:** every text token's usage note names the grounds it passes on, at 4.5:1 or better in both themes.

## Typography

- **Two families.** `display` is Aleo, a soft slab serif that echoes the rounded slab of the SANTOSHA wordmark. Use it for headlines, quotes, eyebrows and taglines. `text` is Sofia Sans Semi Condensed. Use it for everything people read in paragraphs or click.
- **`display-xl` appears once,** in the home hero. Other page titles use `display`. Big type is Light (300). Never bold a display size.
- **`eyebrow` is always set in capitals and wide tracking,** above a heading: "COOKING CLASSES", "SANTOSHA PRESENTS". This echoes the wordmark and the Food Fest posters.
- **`tagline` is lowercase italic,** like the wordmark's "plant-based nutrition". Use it for short asides and the footer line.
- **Running text uses `body`,** no wider than `text-max`. The first paragraph after a title can use `lead`.
- **Prices use `price`,** which has tabular figures.
- **On phones (below 640px wide),** `display-xl` drops to `display`'s size and `display` drops to `heading-1`'s size.
- **Font files:** both families ship in `fonts/` as variable woff2 (Latin subset) under the SIL Open Font License. They are also on Google Fonts. The current Squarespace site uses jubilat and Acumin Pro Semi Condensed from Adobe Fonts. A build that stays on Adobe Fonts can swap those two in through `type.families` with no other change.

## Logo

The logo is a single-line "S" drawn as a growing vine, with round line ends, leaves and tendrils. It sits in a square tile beside the SANTOSHA wordmark and the italic "plant-based nutrition". All files are in the Logos group.

- **Header on light grounds:** `santosha-lockup.png`.
- **On `band-forest`, on photos, and in dark sections:** `santosha-mark-white.svg` next to `santosha-wordmark-white.png`.
- **The mark alone:** `santosha-mark-forest.svg` on light grounds and `santosha-mark-white.svg` on bands and photos.
- **Square avatars and favicons:** `santosha-mark-tile-forest.png` or `santosha-mark-tile-aubergine.png`. The aubergine tile is the current favicon.
- **Clear space:** at least a quarter of the mark's width on every side.
- **Size:** the header lockup is 64px tall on desktop and 44px on phones. Minimum 32px tall for the mark and 40px for the lockup.
- **Color:** use only forest, white, or the aubergine tile. Never put the gray wordmark on a photo or a colored band. Never stretch, outline, add shadows to, or rotate the logo.
- **Vector source:** the SVG marks were traced from the 1,200px favicon. The PNGs are the original exports. Get the designer's original vector file before printing large.

## Photography

The photo library is the brand's strongest asset. It shows real food, real classes and real people, so never substitute stock.

- **Food:** shot overhead or at 45° in natural light, on marble, wood or slate, with whole ingredients scattered around: lemons, almonds, herbs, peppers. The yellow bowls and lemons are where `citrus` comes from.
- **People:** Liz cooking, teaching, and at the market and farm. The shots are candid and smiling.
- **Gatherings:** long tables, hands-on classes, tastings.
- **Mix:** pair at least one people or gathering photo with the food on every page. A page of only plated food reads like a restaurant, and Santosha is a person.
- **Edges:** photos run full-bleed or with square corners (`radius-none`). Inside a card, they follow the card's `radius-md`.
- **Text over photos** sits on `scrim` in `on-band`. Prefer the split Hero (text beside the photo) to overlays.
- **Credits:** credit `liz-garden-edible-sd.jpg` as "Photo: B. Vance for Edible San Diego".
- **Video:** the full Save the Food Festival reel (Video group), with sound, plays only when the visitor presses play, in a native player with its cover frame. Only a silent cut without the logo card may loop, and only behind the home hero, through `Hero`'s `video` prop.
- **Alt text:** name the dish or the moment, such as "Falafel over a herbed grain salad with tzatziki and hummus". Never write just "food".

## Layout and spacing

- **Sections:** pad sections with `space-8` vertically on desktop and `space-7` on phones. Content stays within `layout-max`. Side gutters are never less than `space-4`.
- **Alignment:** left-align headings and text. Center nothing longer than one line.
- **Card grids:** wrap a row of cards in `.sn-card-row`. It is a grid with `space-5` gaps on wide screens and a swipeable row on phones, which keeps phone pages short. Set `--sn-card-min` to change the column width (250px by default).
- **Home page order:** split Hero → services (ServiceCards) → forest Band "Why plant based?" → About Liz (photo beside bio) → testimonials on `surface-sunk` → cookbook → events → NewsletterSignup → SiteFooter.
- **Events on the home page:** show upcoming dates only, up to three EventCards, soonest first. With none on the calendar, show a "Host a dinner of your own" pitch instead. Past events never appear on the home page.
- **Borders and shadows:** put `line` hairlines around cards and between list rows. Nothing has a shadow at rest. Cards gain `shadow-sm` on hover, and the mobile menu uses `shadow-lg`.
- **Radii:** photos, bands and the logo tile are square. Cards use `radius-md`, fields and tags use `radius-sm`, and buttons are pills (`radius-pill`), echoing the round line ends of the vine.

## States and motion

- **Transitions:** 150ms ease, for color, underline and shadow only. Nothing slides, bounces or fades in on scroll. Honor `prefers-reduced-motion`.
- **Only two things move:** the home hero's silent background video and a marquee. Both pause on a visible Pause button and stand still under reduced motion. Never add a third.
- **The marquee** is for a short row of names, such as the press strip: `.sn-marquee` around `.sn-marquee__track`, with the list repeated four times (copies after the first get `aria-hidden`). It moves about 28px a second, pauses on hover or focus, needs a visible Pause button (`.sn-marquee__toggle`, which sets `.is-paused`), and stands still under reduced motion. Never put links or anything people need to click inside it.
- **Hover:** forest fills go to `forest-deep`. Text links draw a citrus underline. Cards gain `shadow-sm`.
- **Focus:** use `focus-ring` on light grounds and `focus-ring-on-band` on bands and photos. Never remove it.
- **Tap targets:** every link and button is at least 44px tall to tap, including text links and footer links.
- **Booking:** one label for one action. "Request a class date" everywhere it opens the request form; the phone header shortens it to "Request". Classes are arranged with Liz by email, so no button says "Book". Shop buttons say "Order" while they open the contact form and "Buy" once they open Square checkout. A link that only goes to another page says "See…".
- **Disabled:** 45% opacity, with no hover.
- **Errors:** a `pomegranate` border plus a sentence that starts with "Error:" and says how to fix the problem.

## Iconography

There is no icon set. The brand speaks through type, photography and the vine mark.

- **Use words for actions** and » for "go somewhere" links.
- **Social links in the footer are words:** "Instagram".
- **Don't use the mark as an icon,** a bullet, or a decoration in body copy.
- **If the site needs interface icons** (menu, cart, play), use one outline set with a 1.5px stroke and round caps to match the vine. Color them `ink` or `forest`. This would be an addition to the brand, so flag it for Liz's approval.

## Components

The components live in `components/bundle.js` as `window.Santosha` and need React 18. Each component has a README with the props it needs.

On a Design canvas or any other page, load `tokens.css` first, then `components/bundle.css`, then `components/bundle.js`. `tokens.css` declares every token as a CSS variable, one class per text style, and the `@font-face` rules for the files in `fonts/`. Logos and photos are uploads kept by id, so a canvas needs its own copies of the ones it uses.

- **Actions:** `Button` and `TextLink`.
- **Status:** `Tag`.
- **Page:** `SiteHeader`, `Hero`, `Band` and `SiteFooter`.
- **Content:** `ServiceCard`, `EventCard`, `Testimonial`, `PullQuote` and `FaqItem`.
- **Forms:** `TextField` and `NewsletterSignup`.
