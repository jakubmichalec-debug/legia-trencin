export interface Package {
  key: 'balik-firma' | 'balik-prevadzka';
  title: string;
  forWhom: string;
  items: readonly string[];
  image: 'firma' | 'prevadzka';
}

export const packages: readonly Package[] = [
  {
    key: 'balik-firma',
    title: 'Pre firmu',
    forWhom: 'Kancelária, výroba alebo služby, ktoré chcú mať ekonomiku aj techniku v jedných rukách.',
    items: [
      'Informačný systém PIS',
      'Servis počítačov a notebookov',
      'Tlačiarne a multifunkcie v prenájme',
      'Firemná pošta',
    ],
    image: 'firma',
  },
  {
    key: 'balik-prevadzka',
    title: 'Pre prevádzku',
    forWhom: 'Obchod, kaviareň alebo salón, ktorý otvára alebo modernizuje predajňu.',
    items: [
      'Pokladnica eKasa a príslušenstvo',
      'Vybavenie predajne: pulty, regály',
      'Kamerový systém',
      'Sieť a Wi-Fi',
    ],
    image: 'prevadzka',
  },
];
