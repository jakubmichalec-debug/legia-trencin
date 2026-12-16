export interface Service {
  slug: string;
  key: string; // matches SERVICE_OPTIONS in src/lib/preselect.ts
  title: string;
  summary: string;
  icon: string; // lucide-static icon name
}

export const services: readonly Service[] = [
  {
    slug: 'informacny-system-pis',
    key: 'pis',
    title: 'Informačný systém PIS',
    summary: 'Vlastný ekonomický systém: personalistika, mzdy, dochádzka, sklad a účtovníctvo.',
    icon: 'layout-grid',
  },
  {
    slug: 'servis',
    key: 'servis',
    title: 'Servis výpočtovej techniky',
    summary: 'Počítače, notebooky, tlačiarne aj pokladnice. U nás, u vás alebo na diaľku.',
    icon: 'wrench',
  },
  {
    slug: 'ekasa',
    key: 'ekasa',
    title: 'eKasa a pokladničné systémy',
    summary: 'Predaj, inštalácia a servis pokladníc vrátane kompletného vybavenia predajne.',
    icon: 'receipt',
  },
  {
    slug: 'siete',
    key: 'siete',
    title: 'Počítačové siete a Wi-Fi',
    summary: 'Návrh, inštalácia a správa optických a metalických sietí a Wi-Fi.',
    icon: 'network',
  },
  {
    slug: 'zabezpecovacie-systemy',
    key: 'kamery',
    title: 'Kamerové a zabezpečovacie systémy',
    summary: 'Kamery, zabezpečovacie, prístupové a dochádzkové systémy.',
    icon: 'cctv',
  },
  {
    slug: 'kancelarska-technika',
    key: 'kancelarska-technika',
    title: 'Kancelárska technika a ústredne',
    summary: 'Notebooky, multifunkčné zariadenia, tlačiarne a telefónne ústredne.',
    icon: 'printer',
  },
  {
    slug: 'mailove-riesenia',
    key: 'mail',
    title: 'Mailové riešenia',
    summary: 'Firemná pošta na IceWarp, Microsoft Exchange alebo Kerio Connect.',
    icon: 'mail',
  },
];

export const otherServices: readonly string[] = [
  'ESET antivírus',
  'účtovnícke programy',
  'spotrebný materiál do tlačiarní',
  'potlač kariet',
  'štítky a etikety',
  'prenájom výpočtovej techniky',
];

/** Pages linked from the menu and footer besides the seven main services. */
export const morePages: readonly Service[] = [
  {
    slug: 'prenajom',
    key: 'prenajom',
    title: 'Prenájom techniky',
    summary: 'Multifunkčné zariadenia a servery v prenájme na 48 mesiacov, so servisom a spotrebným materiálom.',
    icon: 'printer',
  },
  {
    slug: 'dalsie-sluzby',
    key: 'ine',
    title: 'Ďalšie služby',
    summary: 'Antivírus ESET, účtovnícke programy, potlač kariet, štítky a etikety.',
    icon: 'layers',
  },
];

/** Every service-type page, for "related services" links. */
export const pageLinks: readonly Service[] = [...services, ...morePages];
