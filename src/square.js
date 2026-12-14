/*
 * Square checkout link for the Santosha shop. The cookbook is the only thing sold online;
 * classes, catering and everything else are arranged by enquiry.
 *
 * Make the link in Liz's Square Dashboard: Payment links → Create link → Sell an item.
 *   cookbook  Kitchen Contentment cookbook, $40.00 (collect a shipping address, add a shipping fee)
 * In the link's settings, turn on "Redirect to a website after checkout" and use the site's
 * /thank-you/ page. Then paste the link below, for example 'https://square.link/u/AbCd1234'.
 *
 * While the link is empty, the button reads "Order" instead of "Buy" and opens the contact
 * form with the cookbook already chosen, so people can still order.
 */
import { ask } from './site.js';

const SQUARE_LINKS = {
  cookbook: '',
};

const live = Boolean(SQUARE_LINKS.cookbook);

export const square = {
  cookbook: SQUARE_LINKS.cookbook || ask('cookbook'),
  cookbookLabel: live ? 'Buy the cookbook' : 'Order the cookbook',
  note: live
    ? 'Secure checkout with Square. Pay by card, Apple Pay or Google Pay.'
    : 'Online checkout with Square is coming soon. For now, send Liz a note to order.',
};
