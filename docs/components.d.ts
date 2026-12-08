import type * as React from 'react';

type TagSpec = string | { label: string; tone?: TagProps['tone'] };

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = forest fill (one per view); secondary = forest outline; citrus = highlight (tickets, pre-sales); on-band = white pill inside a Band, Hero overlay or footer. */
  variant?: 'primary' | 'secondary' | 'citrus' | 'on-band';
  /** md is 48px tall; lg is 56px, for heroes only. */
  size?: 'md' | 'lg';
  /** When set, renders an <a>. */
  href?: string;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  /** The words only. The » is added. */
  children: React.ReactNode;
  /** on-band: white, for use on band-forest, band-aubergine or a photo. */
  tone?: 'default' | 'on-band';
}
export declare function TextLink(props: TextLinkProps): React.ReactElement;

export interface TagProps {
  /** neutral (status like Sold out), forest (diet: Vegan, Gluten-free), aubergine (format: Virtual, In person), citrus (New, Pre-sale), sprout (Food Fest only). */
  tone?: 'neutral' | 'forest' | 'aubergine' | 'citrus' | 'sprout';
  children: React.ReactNode;
  className?: string;
}
export declare function Tag(props: TagProps): React.ReactElement;

export interface SiteHeaderProps {
  /** URL of santosha-lockup.png (light grounds). */
  logoSrc: string;
  logoAlt?: string;
  homeHref?: string;
  /** 4–6 links. Mark the current page with current: true. */
  links: { label: string; href?: string; current?: boolean }[];
  /** The one booking action, e.g. { label: 'Request a class date', shortLabel: 'Request', href: '/contact/?interest=classes#form' }. It stays in the bar on phones; shortLabel (the same verb) shows there, with label as its accessible name. */
  cta?: { label: string; href: string; shortLabel?: string };
  className?: string;
}
export declare function SiteHeader(props: SiteHeaderProps): React.ReactElement;

export interface HeroProps {
  /** split: text left, photo right (default). overlay: text on a scrimmed photo. */
  layout?: 'split' | 'overlay';
  eyebrow?: string;
  title: React.ReactNode;
  /** h1 by default. */
  titleAs?: 'h1' | 'h2';
  /** display-xl on the home page, display elsewhere. */
  titleStyle?: 'display-xl' | 'display';
  lead?: React.ReactNode;
  /** Usually one primary Button and one TextLink or secondary Button. Pass as `actions` or as children (nested components on a Design canvas). */
  actions?: React.ReactNode;
  children?: React.ReactNode;
  image: string;
  imageAlt: string;
  /** A silent background loop (mp4, no audio, under about 40 seconds). Plays muted and looped behind the text, stays on its poster under reduced motion, and always shows a Pause button. */
  video?: string;
  /** Still frame shown before the loop starts and under reduced motion. Defaults to image. */
  videoPoster?: string;
  /** Photo credit when required, e.g. 'Photo: B. Vance for Edible San Diego'. */
  credit?: string;
  className?: string;
}
export declare function Hero(props: HeroProps): React.ReactElement;

export interface BandProps {
  /** forest and aubergine use on-band text; sunk is a quiet surface-sunk section. */
  tone?: 'forest' | 'aubergine' | 'sunk';
  eyebrow?: string;
  title: React.ReactNode;
  titleAs?: 'h2' | 'h3';
  /** One or two short paragraphs. */
  children?: React.ReactNode;
  /** Buttons inside forest or aubergine bands use variant on-band. */
  actions?: React.ReactNode;
  className?: string;
}
export declare function Band(props: BandProps): React.ReactElement;

export interface ServiceCardProps {
  title: React.ReactNode;
  titleAs?: 'h2' | 'h3' | 'h4';
  /** '$100/guest', '$150/class'. Omitted: the note leads in the price style and a small 'Inquire for pricing' follows. */
  price?: string;
  /** e.g. '($125 minimum)', '5–15 guests', '10–1,000 guests'. Give every card without a price a note. */
  note?: string;
  tags?: TagSpec[];
  image?: string;
  imageAlt?: string;
  /** Link to book or inquire. */
  href?: string;
  ctaLabel?: string;
  /** The description, one short paragraph. */
  children?: React.ReactNode;
  className?: string;
}
export declare function ServiceCard(props: ServiceCardProps): React.ReactElement;

export interface EventCardProps {
  /** 'Aug' */
  month: string;
  /** '27' */
  day: string;
  /** 'Sun' */
  weekday?: string;
  title: React.ReactNode;
  titleAs?: 'h2' | 'h3' | 'h4';
  href?: string;
  /** '1–5pm' */
  time?: string;
  /** 'Helia Brewing Co., San Marcos' */
  venue?: string;
  status?: 'presale' | 'soldout' | 'past';
  tags?: TagSpec[];
  className?: string;
}
export declare function EventCard(props: EventCardProps): React.ReactElement;

export interface TestimonialProps {
  /** The client's words, unedited. */
  children: React.ReactNode;
  /** As the client signs: 'Devra G.' */
  name: string;
  /** Company or context: 'Galley Solutions'. */
  org?: string;
  /** Sets the quote in the display quote style. Use for one short testimonial per page. */
  featured?: boolean;
  className?: string;
}
export declare function Testimonial(props: TestimonialProps): React.ReactElement;

export interface PullQuoteProps {
  children: React.ReactNode;
  /** Who said it. */
  cite: string;
  /** Their role or the source. */
  source?: string;
  className?: string;
}
export declare function PullQuote(props: PullQuoteProps): React.ReactElement;

export interface FaqItemProps {
  question: string;
  /** The answer: one to three short paragraphs. */
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}
export declare function FaqItem(props: FaqItemProps): React.ReactElement;

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  /** The fix, in a sentence. 'Error:' is added in front. */
  error?: string | null;
  multiline?: boolean;
  rows?: number;
  optional?: boolean;
}
export declare function TextField(props: TextFieldProps): React.ReactElement;

export interface NewsletterSignupProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
  privacyNote?: string;
  successMessage?: string;
  /** For previews and tests. */
  initialState?: 'idle' | 'error' | 'success';
  /** Called with the email once it validates. Wire to the mailing list here. */
  onSubscribe?: (email: string) => void;
  className?: string;
}
export declare function NewsletterSignup(props: NewsletterSignupProps): React.ReactElement;

export interface SiteFooterProps {
  /** URL of santosha-mark-white.svg. */
  markSrc?: string;
  tagline?: string;
  location?: string;
  columns: { title: string; links: { label: string; href?: string }[] }[];
  legal?: string;
  className?: string;
}
export declare function SiteFooter(props: SiteFooterProps): React.ReactElement;

declare global {
  interface Window {
    Santosha: {
      Button: typeof Button; TextLink: typeof TextLink; Tag: typeof Tag; SiteHeader: typeof SiteHeader; Hero: typeof Hero;
      Band: typeof Band; ServiceCard: typeof ServiceCard; EventCard: typeof EventCard; Testimonial: typeof Testimonial;
      PullQuote: typeof PullQuote; FaqItem: typeof FaqItem; TextField: typeof TextField; NewsletterSignup: typeof NewsletterSignup;
      SiteFooter: typeof SiteFooter;
    };
  }
}
