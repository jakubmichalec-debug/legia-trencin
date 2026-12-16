import type { ImageMetadata } from 'astro';

/** Interactive extras a topic can show under its text. */
export type TopicWidget = 'mail-plans' | 'cash-rounding';

export interface Link {
  label: string;
  href: string;
}

/** One part of a service page, e.g. "Kamerové systémy" on the security page. */
export interface Topic {
  /** Anchor in the URL (#id), lowercase without diacritics. */
  id: string;
  title: string;
  /** Paragraphs. */
  text: readonly string[];
  /** What we do / supply, shown as a checklist. */
  items?: readonly string[];
  /** Brands we work with. */
  brands?: readonly string[];
  widget?: TopicWidget;
}

export interface Notice {
  title: string;
  text: readonly string[];
  links?: readonly Link[];
  widget?: TopicWidget;
}

/**
 * Content of one service page. Every fact must come from the original legia.sk
 * (December 2026) or from the company. Edit the files in this folder to change the pages.
 */
export interface ServicePage {
  slug: string;
  /** Pre-selected service in the contact form (see src/lib/preselect.ts). */
  formKey: string;
  title: string;
  /** Text for search results, up to about 155 characters. */
  description: string;
  lead: string;
  image?: ImageMetadata;
  imageAlt?: string;
  highlights: readonly string[];
  topics: readonly Topic[];
  notice?: Notice;
  documents?: readonly Link[];
  /** Slugs of up to three related pages. */
  related: readonly string[];
}
