import type { ServicePage } from './types';

export const dalsieSluzby: ServicePage = {
  slug: 'dalsie-sluzby',
  formKey: 'ine',
  title: 'Ďalšie služby',
  description:
    'Antivírus ESET, účtovnícke a ekonomické programy, potlač plastových kariet, štítky a etikety. LEGIA a.s., Trenčín.',
  lead: 'Antivírus ESET, účtovnícke programy, potlač plastových kariet a štítky či etikety s vašou grafikou.',
  highlights: [],
  topics: [
    {
      id: 'eset',
      title: 'Antivírus ESET',
      text: [
        'Antivírusové riešenie ESET chráni počítače doma aj vo firme a systém zaťažuje len minimálne. Útoky nielen odhalí, ale ich aj zablokuje.',
      ],
      items: [
        'antivírus a antispyware',
        'ochrana pred ransomvérom a phishingom',
        'ochrana platieb v internetovom bankovníctve a pri nákupoch',
        'kontrola UEFI ešte pred spustením systému',
      ],
    },
    {
      id: 'uctovnictvo',
      title: 'Účtovnícke a ekonomické programy',
      text: [
        'Sprostredkujeme účtovnícky alebo ekonomický program podľa toho, čo vaša firma potrebuje – na fakturáciu, sklad, mzdy, účtovníctvo či servisné zásahy.',
      ],
      items: [
        'poradenstvo pri výbere',
        'prvotná inštalácia',
        'sprostredkovanie a konfigurácia',
        'prepojenie s pokladničnými systémami',
      ],
    },
    {
      id: 'karty',
      title: 'Potlač plastových kariet',
      text: [
        'Potlačíme malé aj veľké množstvo plastových kariet štandardného rozmeru, približne 85 × 54 mm, na tlačiarni určenej priamo na karty.',
        'Plnofarebne aj čiernobielo, obojstranne a s grafikou podľa vás. Potlač je odolná voči oteru.',
      ],
      items: [
        'zamestnanecké, dochádzkové a prístupové karty',
        'preukazy, napríklad v zdravotníctve',
        'zákaznícke, klubové a vernostné karty',
        'parkovacie a hotelové karty',
      ],
    },
    {
      id: 'etikety',
      title: 'Štítky a etikety',
      text: [
        'Etikety a štítky v štandardných aj neštandardných rozmeroch, z rôznych materiálov, biele aj farebné.',
        'Hodia sa na označenie výrobkov, nákladu v logistike či na poriadok v sklade.',
      ],
      items: [
        'grafické spracovanie podľa zaslaných podkladov',
        'výroba na kotúčoch alebo na hárkoch',
        'sieťotlač, digitálna potlač, termotlač, laserová potlač a flexotlač',
      ],
    },
  ],
  related: ['kancelarska-technika', 'informacny-system-pis', 'servis'],
};
