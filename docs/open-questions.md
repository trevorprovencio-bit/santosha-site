# Open questions

Everything the site is still waiting on, grouped by who can answer it. Written 7 December 2026. Tick a box when it's answered and note the answer beside it.

## For Liz: facts and copy

### Cooking classes
- [ ] How long does each kind of class run (in-person, virtual, interactive dinner)?
- [ ] How far will you travel for an in-person class or dinner? Is there a travel fee?
- [ ] What does a host's kitchen need to have?
- [ ] Which cuisines or themes can people choose from? A short list would replace "you choose the cuisine".
- [ ] Can you share two or three more sample menus? The page has only the Valentine's Day one.
- [ ] Do you want a section aimed at teams and companies (team-building classes)?
- [ ] Are the prices still right: $100/guest ($125 minimum) in person, $150/class virtual for up to 10, $110/guest for interactive dinners of 5–15?

### Catering and events
- [ ] Can you share one real sample menu for each style: plated, buffet and food vending?
- [ ] Is there a starting price we can show ("from $X/guest") for catering, farm-to-table and menu consulting? All three say "Inquire for pricing".
- [ ] Is "allergen-free" the right promise, or should it say "allergen-friendly"?
- [ ] Are these one-line descriptions right?
  - Plated: "Courses served at the table, for dinners and celebrations."
  - Buffet: "A generous spread your guests serve themselves, for retreats and workshops."
  - Food vending: "A Santosha food stand at your festival, market or fair."
- [ ] Are the three farm-to-table steps right: tour the farmers market, cook together, sit down to dinner?
- [ ] Is "10 to 1,000 guests" still the right range?

### Cookbook
- [ ] How does the book reach the buyer: shipping, local pickup or both? What does shipping cost and how long does it take?
- [ ] Page count and format (hardcover or paperback, size)?
- [ ] Are signed copies available?
- [ ] Can we print one full recipe on the page as a sample?
- [ ] Do you have any reader reviews we can quote?
- [ ] Do any shops carry the book?
- [ ] How should orders of several copies be handled, and is there a discount?

### Events
- [ ] Are any public dinners or workshops planned? The page currently says nothing is on the calendar.
- [ ] Food Fest 2021: the poster says Saturday, August 28. The old site's listing said August 11. Which is right?
- [ ] Will there be another Food Fest?

### About and Contact
- [ ] How quickly do you usually reply to a message? The Contact page gives no response time.
- [ ] Should the site show an email address or phone number, or only the form?
- [ ] Is "Serving North County San Diego, and online" the right service area?
- [ ] Are the press and podcast names and links all correct?
- [ ] Can you send the two eCornell certificate PDFs, so "View certificate" links can be added?
- [ ] What should the full medical disclaimer say? Only a short summary exists.

### Photos and video
- [ ] Can you share more photos, especially people cooking in a class, catered events and plated dishes? Every photo in the library is already in use, and two repeat across pages (the farm photo on About and Catering; a market photo on About and Contact).
- [ ] Does the Save the Food Festival video have speech? If so it needs captions.
- [ ] Is there a higher-quality version of the home page footage? The current file is 1280×720 and looks soft on large screens.

## For Liz: accounts

### Square (payments)
- [ ] Create three payment links in your Square account, each redirecting to the thank-you page after checkout:
  - Kitchen Contentment cookbook, $40.00
  - Gift certificate for 1, $125.00
  - Gift certificate for 2, $200.00
- [ ] Or connect your Square account so the links can be created for you. The account connected today belongs to Bodega Market, not Santosha, so it can't be used.
- [ ] Do you want class booking with real dates and payment through Square Appointments? Today every class request goes through the contact form.
- [ ] Should ticketed events (dinners, workshops) sell through Square too?

### Newsletter
- [ ] What do you send the newsletter from (Mailchimp, Square Marketing, something else, or nothing yet)? Sign-ups currently arrive as one email per person instead of joining a list.

### Contact form
- [ ] The first real message will trigger a one-time "Activate form" email from FormSubmit to liz@santoshanutrition.com. Someone needs to click it, or no messages are delivered.

## For Trevor: decisions

### Forms
- [ ] Stay on FormSubmit (free, emails only, keeps no record of messages) or move to a form service with an inbox and spam filtering, such as Formspree or Basin?

### Going live
- [ ] Which version goes live: the React version on the `react` branch, or the earlier HTML version on `beta`?
- [ ] How should the React version be published? It needs a build step, so either a GitHub Actions workflow for GitHub Pages, or the built `dist/` folder pushed to the branch Hostinger pulls.
- [ ] When should santoshanutrition.com switch from the coming-soon page to the full site?
- [ ] Before that switch: remove `noindex`, set share links to the real domain, add `CNAME` and `robots.txt`.
- [ ] Should `react` be merged into `beta` or `main`, or stay separate for now?

### Design
- [ ] The home page keeps the video hero (decided 7 December). The video file is still 4.4 MB; compressing it needs a tool that isn't installed here (ffmpeg).
- [ ] The earlier request to "get the GitHub named" was never clarified. Was that about renaming the repository, the account, or something else?
