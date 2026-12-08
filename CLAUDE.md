# Santosha Nutrition website

The new website for Santosha Nutrition, Chef Liz Murphy's plant-based food business in Vista, California: cooking classes, catering and events, farm-to-table experiences, menu consulting and her cookbook *Kitchen Contentment*. Trevor Provencio is building it to replace the old Squarespace site.

It's a static site with no build step: plain HTML pages, a small React component library and a runtime that turns each page's template into the page.

## Branches and where they deploy

| Branch | What it is | Deploys to |
| --- | --- | --- |
| `live` | Production. Today it holds the "new website coming soon" page. | **https://santoshanutrition.com**. Hostinger deploys every push automatically, so a push here changes the live site within a minute. |
| `beta` | Staging: the full site plus working forms (the contact form and newsletter sign-ups email Liz through FormSubmit, `assets/js/forms.js`). | https://beta.santoshanutrition.com. Hostinger deploys every push automatically. |
| `main` | The full site as a design preview, marked `noindex`, plus these docs. Forms don't send anything. Square buttons fall back to the contact page. | GitHub Pages: https://trevorprovencio-bit.github.io/santosha-site/ |
| `coming-soon` | The original coming-soon page. `live` replaced it as the production branch; kept for reference. | Nothing. |

Hostinger's GitHub connection does the deploys (`live` → santoshanutrition.com, `beta` → beta.santoshanutrition.com), so nothing has to be clicked in Hostinger or Squarespace. The domain's DNS already points at Hostinger. **Ask Trevor before pushing or merging into `live`.**

`.htaccess` keeps `CLAUDE.md`, `README.md`, `docs/` and `tools/` from being served on Hostinger (they return 404). Keep it on `beta` and `live`.

## Going live

The full site goes live by merging it into `live`. No Squarespace step is needed.

1. Get Trevor's OK.
2. Finish and test the site on `beta`, at beta.santoshanutrition.com.
3. On a branch from `beta`, make the production changes:
   - remove `<meta name="robots" content="noindex">` from every page
   - point `og:url` and `og:image` at `https://santoshanutrition.com/`
   - replace `robots.txt` with one that allows crawling
   - keep `.htaccess`
4. Run `tools/check-site.js`, then open a pull request into `live`. Merging it deploys to santoshanutrition.com within a minute.
5. To roll back, revert the merge on `live`. The coming-soon page is commit `bb76fd2`.

Squarespace still hosts the domain's DNS and registration until the domain is transferred, so only new DNS records (such as another subdomain) need Squarespace.

## How a page works

Each page is a folder with an `index.html` (`/`, `cooking-classes/`, `catering/`, `events/`, `cookbook/`, `about/`, `contact/`, `thank-you/`). Inside each:

- `<template id="tpl">` holds the page's markup. It uses three conventions:
  - `<x-import component-from-global-scope="Santosha.Button" href="…">Book a class</x-import>` renders a component from `window.Santosha`. Attributes are written in kebab-case and arrive as camelCase props (`cta-label` → `ctaLabel`).
  - `{{name}}` is a value from the page's `renderVals()`, and `{{item.title}}` works inside loops. Booleans and arrays are passed this way too (`featured="{{yes}}"`, `links="{{navLinks}}"`).
  - `<sc-for list="{{media}}" as="m">…</sc-for>` repeats its children for each item.
- A `<script>` defines `class Component extends DCLogic` with `renderVals()`, which returns every `{{value}}` the template uses (nav links, footer columns, Square links, tags and so on), then calls `mountDC(Component)`. Use `this.setState()` for interactive state (the contact form uses it).
- `assets/js/dc-runtime.js` turns the template into React elements and re-renders on state changes. You shouldn't need to touch it.

Header and footer data (`navLinks`, `headerCta`, `footerColumns`) is repeated in every page's script, so a nav change means editing all eight pages.

Paths are relative, because the preview lives under `/santosha-site/` on GitHub Pages. The home page uses `assets/…` and `cooking-classes/`. Pages in folders use `../assets/…` and `../catering/#farm-to-table`.

## Components, tokens and brand rules

- `assets/js/santosha.js` and `assets/css/components.css` hold the component library: Button, TextLink, Tag, SiteHeader, Hero, Band, ServiceCard, EventCard, Testimonial, PullQuote, FaqItem, TextField, NewsletterSignup and SiteFooter. `docs/components.d.ts` documents every prop.
- `assets/css/tokens.css` declares the CSS variables (`--forest`, `--surface-sunk`, `--space-5` and so on), one class per text style (`display`, `heading-1`, `lead`, `body`, `eyebrow`, `caption`, `price`…) and the font faces. `docs/tokens.json` is its source, with a usage note on every token.
- `docs/brand-guide.md` is the brand book: voice, color, type, logo, photography, layout, motion and components. Follow it. The points that matter most day to day:
  - **Voice:** warm, encouraging and practical, in sentence case, with no emoji. Write "plant-based" with a hyphen. Prices look like "$100/guest", "($125 minimum)" or "$40.00". Navigation links end in », which `TextLink` adds.
  - **Booking:** one label everywhere, "Book a class". The phone header shortens it to "Book".
  - **Color:** forest is the brand and action color. Use `band-aubergine` at most once per page and citrus only as a highlight. Set no text in `wordmark-gray`.
  - **Photos:** use only Santosha's own photos, never stock. Every page pairs people or gatherings with the food, and alt text names the dish or the moment.
  - **Motion:** only the home hero's silent video and the press marquee move, and both have Pause buttons. Honor `prefers-reduced-motion`.
  - **Tap targets:** every link and button is at least 44px tall.
- Inner-page heroes (Cooking classes, Catering, Events, About) use the "forest stage" layout: a green band, a citrus-underlined eyebrow, an italic phrase in the headline, and three photos that step down into the next section. The home page uses the video hero, with `Hero layout="overlay"`.
- Images in `assets/img/` are sized for the web (JPEG at most 1600px, quality 80). Keep new photos the same.

The original design file (every page at desktop and phone width, plus the hero options) and the Santosha design system live as artifacts in Trevor's claude.ai project "santoshanutrition.com". Changes made here don't flow back to them.

## Shop: Square checkout

Buttons for the cookbook ($40.00) and the class gift certificates ($125.00 for one, $200.00 for two) open Square payment links. The links go in `assets/js/square-links.js`. Each page's `renderVals()` reads them through `santoshaSquare('../')`. While a link is empty, its button goes to the contact page and the note under it says online checkout is coming soon. Square's checkout can't change the quantity, so larger cookbook orders go through Contact. After paying, Square redirects buyers to `/thank-you/`.

The three links don't exist yet. They have to be made in Liz's Square account (Payment links → Create link → Sell an item, with "Redirect to a website after checkout" set to the thank-you page). The README has the full steps.

## Forms

On `main` the contact form only shows its thank-you message. On `beta`, `assets/js/forms.js` posts to FormSubmit, which emails liz@santoshanutrition.com. The first message triggers FormSubmit's one-time "Activate form" email to Liz. **Never send a test submission:** it emails Liz.

## Checking your work

```sh
python3 -m http.server 8765          # from the repo root
node tools/check-site.js             # in another terminal; add --shots /tmp/shots for screenshots
```

The check opens every page at 1440px and 390px wide. It reports sideways scrolling, broken images, console errors, failed requests and links or buttons under 44px, then follows every internal link and #anchor. It never submits forms. Look at the screenshots after any layout change.

## Open items

- Square payment links for the three products (see above).
- The About page lists Liz's two eCornell certificates without "View certificate" links until the PDFs are added (they're in the old site's archive on Trevor's computer).
- The full Medical disclaimer page isn't built. The Contact page has a short summary, and footer links point to it.
- Copy to confirm with Liz:
  - the one-line descriptions of plated, buffet and food vending
  - the three farm-to-table steps
  - "Serving North County San Diego, and online"
  - the Food Fest 2021 date (the poster says August 28, the old listing said August 11)
  - the press outlet names
  - starting prices for catering, farm-to-table and consulting
- If the Save the Food Festival reel has speech, it needs captions.
- Class booking still goes through Contact. Square Appointments, or Square "event or class" links for ticketed events, could take this over.
- Going live: see "Going live" above.
