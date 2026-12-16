interface ImportMetaEnv {
  readonly PUBLIC_FORM_ENDPOINT?: string;
  readonly PUBLIC_FORM_KEY?: string;
  /** Google Analytics 4 measurement ID (G-XXXXXXXXXX). Empty = no analytics, no cookie bar. */
  readonly PUBLIC_GA_ID?: string;
  /** "true" on preview builds: tells search engines not to index the site. */
  readonly PUBLIC_NOINDEX?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
