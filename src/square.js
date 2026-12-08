/*
 * Square checkout links for the Santosha shop.
 *
 * Make each link in Liz's Square Dashboard: Payment links → Create link → Sell an item.
 *   cookbook  Kitchen Contentment cookbook, $40.00 (collect a shipping address, add a shipping fee)
 *   gift1     Cooking class gift certificate for 1, $125.00
 *   gift2     Cooking class gift certificate for 2, $200.00
 * In each link's settings, turn on "Redirect to a website after checkout" and use the site's
 * /thank-you/ page. Then paste the links below, for example 'https://square.link/u/AbCd1234'.
 *
 * While a link is empty, its Buy button goes to the contact page so people can still order.
 */
const SQUARE_LINKS = {
  cookbook: '',
  gift1: '',
  gift2: '',
};

const fallback = '/contact/';
const live = Boolean(SQUARE_LINKS.cookbook || SQUARE_LINKS.gift1 || SQUARE_LINKS.gift2);

export const square = {
  cookbook: SQUARE_LINKS.cookbook || fallback,
  gift1: SQUARE_LINKS.gift1 || fallback,
  gift2: SQUARE_LINKS.gift2 || fallback,
  note: live
    ? 'Secure checkout with Square. Pay by card, Apple Pay or Google Pay.'
    : 'Online checkout with Square is coming soon. For now, send Liz a note to order.',
};
