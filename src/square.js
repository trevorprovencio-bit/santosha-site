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
 * While a link is empty, its button reads "Order" instead of "Buy" and opens the contact
 * form with the item already chosen, so people can still order.
 */
import { ask } from './site.js';

const SQUARE_LINKS = {
  cookbook: '',
  gift1: '',
  gift2: '',
};

const live = Boolean(SQUARE_LINKS.cookbook || SQUARE_LINKS.gift1 || SQUARE_LINKS.gift2);

export const square = {
  cookbook: SQUARE_LINKS.cookbook || ask('cookbook'),
  gift1: SQUARE_LINKS.gift1 || ask('classes', 'gift-1'),
  gift2: SQUARE_LINKS.gift2 || ask('classes', 'gift-2'),
  cookbookLabel: SQUARE_LINKS.cookbook ? 'Buy the cookbook' : 'Order the cookbook',
  gift1Label: SQUARE_LINKS.gift1 ? 'Buy gift certificate' : 'Order a gift certificate',
  gift2Label: SQUARE_LINKS.gift2 ? 'Buy gift certificate' : 'Order a gift certificate',
  gift1Short: SQUARE_LINKS.gift1 ? 'Buy for 1' : 'Order for 1',
  gift2Short: SQUARE_LINKS.gift2 ? 'Buy for 2' : 'Order for 2',
  note: live
    ? 'Secure checkout with Square. Pay by card, Apple Pay or Google Pay.'
    : 'Online checkout with Square is coming soon. For now, send Liz a note to order.',
};
