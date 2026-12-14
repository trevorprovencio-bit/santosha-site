# Santosha Nutrition website

The new website for Santosha Nutrition, Chef Liz Murphy's plant-based food business in Vista, California: cooking classes, catering and events, farm-to-table experiences, menu consulting and her cookbook *Kitchen Contentment*. Trevor Provencio is building it to replace the old Squarespace site.

On this branch (`react`) it's a React app built with Vite: one component per page, a shared layout, React Router for moving between pages, and the Santosha component library as JSX modules. `npm run build` turns it into a static site in `dist/`. The `main`, `live` and `coming-soon` branches are still plain HTML with no build step.

## Branches and where they deploy

| Branch | What it is | Deploys to |
| --- | --- | --- |
| `react` | **Where the work happens.** The site as a Vite + React app. | Every push builds it twice: to https://beta.santoshanutrition.com (through the `beta` branch) and to the GitHub Pages preview, https://trevorprovencio-bit.github.io/santosha-site/. Both are `noindex` with forms switched off. |
| `beta` | Built files only, written by `.github/workflows/beta.yml`. Never edit it by hand. Its history before the first "Build of react" commit is the earlier HTML site with working forms. | https://beta.santoshanutrition.com. Hostinger publishes every push within a minute. |
| `live` | Production. Today it holds the "new website coming soon" page. | **https://santoshanutrition.com**. Hostinger publishes every push, so a push here changes the live site. |
| `main` | The earlier HTML version of the full site, plus docs. | Nothing. |
| `coming-soon` | The original coming-soon page; `live` replaced it. Kept for reference. | Nothing. |

Hostinger's GitHub connection does the deploys, so nothing has to be clicked in Hostinger or Squarespace. Squarespace only holds the domain's DNS: it is needed (with its emailed code) only to add a new DNS record such as another subdomain. **Ask Trevor before pushing or merging into `live`.**

## How the app is laid out

```
index.html            the one HTML shell; Vite adds the script and styles
src/main.jsx          starts React
src/App.jsx           the routes: one <Route> per page
src/Layout.jsx        header, footer, page titles and scrolling, wrapped around every page
src/pages.js          each page's path, title, description and share image
src/pages/*.jsx       one component per page (Home, CookingClasses, Catering, Events, Cookbook, About, Contact, ThankYou)
src/components/       the Santosha component library, one file per component
src/site.js           nav links, the header button, footer columns and asset()
src/square.js         Square checkout links
src/forms.js          sends the forms to Liz
src/styles/, src/fonts/   tokens.css, components.css and the font files
public/assets/        photos and video, copied to the site as they are
scripts/postbuild.mjs writes dist/<page>/index.html for every page after a build
```

- **Page changes and keyboard users:** `src/Layout.jsx` also holds the "Skip to main content" link and, after each page change, moves focus to the new page's `h1`. Every page needs exactly one `h1` inside its content for that to work.
- **Header and footer** live in `src/Layout.jsx` and their data in `src/site.js`, so a nav change is one edit. The current page is marked in the nav automatically.
- **Links:** write site paths from the root with a trailing slash, such as `/catering/#farm-to-table`. `Button`, `TextLink` and the `A` component turn those into React Router links, so pages change without a reload. `#anchors` and outside URLs stay ordinary links. Vite's base path is added for you.
- **Contact links that carry a choice:** `ask('classes', 'virtual')` from `src/site.js` links to the contact form with "Cooking classes" ticked and "Virtual class" named above the form. Use it for any button that leads to an enquiry. The allowed keys are the `interests` and `topics` lists in the same file.
- **Photos and video:** `asset('img/liz-portrait.jpg')` gives the URL of a file in `public/assets/`. Show photos with `<Photo src={asset('img/…')} alt="…" sizes="…" />`, not `<img>`: it serves a smaller WebP copy sized for the slot and loads lazily. Give `sizes` the width the photo is shown at, and `loading="eager"` to a photo at the top of a page. `scripts/images.mjs` makes the copies in `public/assets/img/r/` (not committed) and runs before `npm run dev` and `npm run build`; after adding a photo, run `npm run images` and commit the updated `src/photos.json`.
- **Unknown addresses** show `src/pages/NotFound.jsx`, and the build writes a `404.html` so GitHub Pages does the same.
- **Adding a page:** create `src/pages/Name.jsx`, add a `<Route>` in `src/App.jsx` and an entry in `src/pages.js`.
- **Page layout** is still written with inline `style={{…}}` objects and the token classes, converted one for one from the earlier HTML templates. The eight pages render the same as the HTML version, checked by screenshot at 1440px and 390px.

## Components, tokens and brand rules

- `src/components/` and `src/styles/components.css` hold the component library: Button, TextLink, Tag, SiteHeader, Hero, Band, ServiceCard, EventCard, Testimonial, PullQuote, FaqItem, TextField, NewsletterSignup and SiteFooter. `docs/components.d.ts` documents every prop.
- `src/styles/tokens.css` declares the CSS variables (`--forest`, `--surface-sunk`, `--space-5` and so on), one class per text style (`display`, `heading-1`, `lead`, `body`, `eyebrow`, `caption`, `price`…) and the font faces. `docs/tokens.json` is its source, with a usage note on every token. The JSON gives type sizes in pixels; the CSS writes the same sizes in `rem` (pixels ÷ 16) so text follows the reader's browser font size. Paragraphs inside `main` are capped at `--text-max` (54ch, about 72 characters a line).
- `docs/brand-guide.md` is the brand book: voice, color, type, logo, photography, layout, motion and components. Follow it. The points that matter most day to day:
  - **Voice:** warm, encouraging and practical, in sentence case, with no emoji. Write "plant-based" with a hyphen. The cookbook is the only price on the site ("$40.00"); every service says "Inquire for pricing" (Liz's call, December 2026). Navigation links end in », which `TextLink` adds.
  - **Booking:** one label everywhere, "Request a class date" (`requestClass` in `src/site.js`). The phone header shortens it to "Request". Nothing says "Book" or "Buy" unless it really books or takes payment.
  - **Color:** forest is the brand and action color. Use `band-aubergine` at most once per page and citrus only as a highlight. Set no text in `wordmark-gray`.
  - **Photos:** use only Santosha's own photos, never stock. Every page pairs people or gatherings with the food, and alt text names the dish or the moment.
  - **Motion:** only the home hero's silent video and the press marquee move, and both have Pause buttons. Honor `prefers-reduced-motion`.
  - **Tap targets:** every link and button is at least 44px tall.
- Inner-page heroes (Cooking classes, Catering, Events, About) use the "forest stage" layout: a green band, a citrus-underlined eyebrow, an italic phrase in the headline, and three photos that step down into the next section. The home page uses the video hero, with `Hero layout="overlay"`.
- Images in `public/assets/img/` are sized for the web (JPEG at most 1600px, quality 80). Keep new photos the same.

The original design file (every page at desktop and phone width, plus the hero options) and the Santosha design system live as artifacts in Trevor's claude.ai project "santoshanutrition.com". Changes made here don't flow back to them.

## Shop: Square checkout

The cookbook ($40.00) is the only thing sold on the site. Liz asked for every service to show no prices and no ordering: visitors inquire for pricing and availability, and gift certificates are not offered online. The cookbook button opens a Square payment link, which goes in `src/square.js`. While the link is empty, the button reads "Order" instead of "Buy", opens the contact form with the cookbook ticked, and the note under it says online checkout is coming soon. Square's checkout can't change the quantity, so larger orders go through Contact. After paying, Square redirects buyers to `/thank-you/`.

The link doesn't exist yet. It has to be made in Liz's Square account (Payment links → Create link → Sell an item, with "Redirect to a website after checkout" set to the thank-you page).

## Forms

`src/forms.js` posts the contact form and newsletter sign-ups to FormSubmit, which emails liz@santoshanutrition.com. The address is `VITE_FORM_ENDPOINT` in `.env.production`. Messages are only sent from a built site on a real host: under `npm run dev`, and on localhost in general, the forms show their thank-you message without sending. The contact form checks name and email itself (the form is `noValidate`), shows one "Error:" message under each field that needs fixing and moves focus to the first one. The first real message triggers FormSubmit's one-time "Activate form" email to Liz. **Never send a test submission from a deployed copy:** it emails Liz.

## Running and checking your work

```sh
npm install
npm run dev                          # the site at http://127.0.0.1:8765/, reloading as you edit
node tools/check-site.cjs            # in another terminal; add --shots /tmp/shots for screenshots
```

The check needs Playwright (`npm install playwright` somewhere above the repo, then `npx playwright install chromium`). It opens every page at 1440px and 390px wide. It reports sideways scrolling, broken images, console errors, failed requests and links or buttons under 44px, then follows every internal link and #anchor. It never submits forms. Look at the screenshots after any layout change.

## Deploying

`npm run build` writes the finished site to `dist/`, with an `index.html` for every page. Upload or publish that folder, not the repo.

- `npm run build` builds for the real domain (paths from `/`, share links on santoshanutrition.com, `noindex` on).
- `npm run build:preview` builds for the GitHub Pages preview under `/santosha-site/`.
- `ALLOW_INDEXING=1 npm run build` drops `noindex` for go-live.
- `npm run preview` serves `dist/` locally to try a build.

Every push to this branch runs two workflows. `.github/workflows/beta.yml` builds for beta.santoshanutrition.com and commits `dist/` to the `beta` branch, which Hostinger publishes. `.github/workflows/preview.yml` runs `npm run build:preview` and publishes to GitHub Pages. Both empty the form address, so review clicks never email Liz. `public/.htaccess` gives Hostinger the app's 404 page.

Going live means putting a build on `live` the same way: built with `ALLOW_INDEXING=1`, the real form address and `SITE_URL` left at its default. Ask Trevor before setting that up.

## Open items

- The Square payment link for the cookbook (see above).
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
- Before the full site goes live on the domain:
  - remove `noindex`
  - set the share URLs to santoshanutrition.com
  - add `CNAME` and `robots.txt` (put them in `public/`)
  - on this branch only `dist/` is published, so `CLAUDE.md`, `docs/` and `tools/` stay off the public site.
