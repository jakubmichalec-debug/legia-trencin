import photo from '../../assets/photos/ekasa-pokladna.jpg';
import type { ServicePage } from './types';

export const ekasa: ServicePage = {
  slug: 'ekasa',
  formKey: 'ekasa',
  title: 'eKasa a pokladničné systémy',
  description:
    'Pokladnice eKasa, fiškálne tlačiarne a kompletné vybavenie predajní v Trenčíne. Registrovaná servisná organizácia: predaj, montáž, zaškolenie a servis.',
  lead:
    'Navrhneme a dodáme pokladničný systém pre váš obchod, kaviareň či prevádzku – od pokladnice eKasa po pulty a regály. Sme registrovaná servisná organizácia na daňovom úrade.',
  image: photo,
  imageAlt: 'Platba pri pokladničnom termináli v obchode',
  highlights: ['Registrovaná servisná organizácia', 'Montáž a zaškolenie', 'Servis pokladníc'],
  topics: [
    {
      id: 'ekasa',
      title: 'Pokladnice eKasa',
      text: [
        'Pokladnica eKasa je online napojená na finančnú správu. Predáme vám nové zariadenie eKasa vybraných značiek, nainštalujeme ho a postaráme sa o servis.',
        'Pomôžeme aj s aktualizáciou existujúcich pokladníc od výrobcov ELCOM a VAROS TRADE.',
      ],
      brands: ['Elcom', 'Varos Trade', 'Fiskal Pro'],
    },
    {
      id: 'predajna',
      title: 'Kompletné vybavenie predajne',
      text: [
        'Navrhneme a zrealizujeme vybavenie predajne pokladničným systémom podľa vašich predstáv.',
        'Cenovú ponuku pripravíme na mieru, presne podľa požiadaviek a vyťaženia vašej prevádzky.',
      ],
      items: [
        'registračné pokladnice a fiškálne tlačiarne',
        'príslušenstvo k pokladniciam – peňažné zásuvky, váhy, overovače bankoviek',
        'zariadenie predajní – pulty, regály, košíky',
        'pokladničný softvér',
        'poradenstvo, montáž, zaškolenie a servis',
      ],
    },
  ],
  notice: {
    title: 'Zaokrúhľovanie platieb v hotovosti',
    text: [
      'Od 1. júla 2022 sa každá platba v hotovosti zaokrúhľuje na celých päť centov. Pri platbe kartou sa nezaokrúhľuje.',
      'Softvér všetkých pokladníc preto musí výslednú cenu nákupu v hotovosti zaokrúhľovať podľa platnej legislatívy. Ak to vaša pokladnica nerobí správne, ozvite sa nám.',
    ],
    links: [{ label: 'Informácie o eKase na financnasprava.sk', href: 'https://www.financnasprava.sk/sk/podnikatelia/dane/ekasa' }],
    widget: 'cash-rounding',
  },
  related: ['servis', 'zabezpecovacie-systemy', 'siete'],
};
