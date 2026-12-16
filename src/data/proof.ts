/**
 * Proof points. ISO stays OFF until the owner confirms a valid certificate
 * (design doc §9 Q1). Set ISO_VALID = true and ISO_CERT_PDF once confirmed.
 */
export const ISO_VALID = false;
export const ISO_CERT_PDF: string | null = null;

export const heroTicks: readonly string[] = ISO_VALID
  ? ['ISO 9001 a 14001', 'Registrovaná servisná organizácia', 'Servis u vás aj na diaľku']
  : ['Registrovaná servisná organizácia', 'Servis u vás aj na diaľku', 'Servis všetkých značiek'];

export interface ProofItem {
  value: string;
  label: string;
  /** When set, the number counts up from 0 on first view. */
  countTo?: number;
}

export function proofItems(years: number): ProofItem[] {
  return [
    { value: `${years}+`, countTo: years, label: 'rokov na trhu v Trenčíne' },
    { value: 'Registrovaná', label: 'servisná organizácia pre pokladnice' },
    ISO_VALID
      ? { value: 'ISO', label: '9001 a 14001' }
      : { value: 'Záruka', label: 'na každý servisný zásah' },
    { value: 'A', label: 'hodnotenie dôveryhodnosti Bisnode (2020)' },
  ];
}

export const whyLegia: readonly { title: string; text: string }[] = [
  {
    title: 'Jeden partner pre celé IT',
    text: 'Informačný systém, počítače, pokladnice, sieť aj kamery. Nemusíte koordinovať piatich dodávateľov.',
  },
  {
    title: 'Servis všetkých značiek',
    text: 'Opravujeme v našom servisnom stredisku, priamo u vás alebo cez vzdialený prístup.',
  },
  {
    title: 'Záruka na každý servisný zásah',
    text: 'Na každú opravu, ktorú urobíme, dostanete záruku.',
  },
  ISO_VALID
    ? { title: 'Od 1991, certifikované ISO', text: 'Systém manažérstva kvality a environmentu podľa ISO 9001 a 14001.' }
    : { title: 'Na trhu od roku 1991', text: 'Viac ako tri desaťročia skúseností s firmami, prevádzkami aj samosprávou.' },
];
