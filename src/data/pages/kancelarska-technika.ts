import photo from '../../assets/photos/technika-telefon.jpg';
import type { ServicePage } from './types';

export const kancelarskaTechnika: ServicePage = {
  slug: 'kancelarska-technika',
  formKey: 'kancelarska-technika',
  title: 'Kancelárska technika a ústredne',
  description:
    'Notebooky, počítače, tlačiarne, multifunkčné zariadenia a telefónne ústredne pre firmy v Trenčíne. Nová aj repasovaná technika, inštalácia a servis.',
  lead:
    'Notebooky, počítače, tlačiarne, multifunkčné zariadenia aj telefónne ústredne. Poradíme s výberom, dodáme, nainštalujeme a zaškolíme.',
  image: photo,
  imageAlt: 'Stolový IP telefón s displejom',
  highlights: ['Nová aj repasovaná technika', 'Inštalácia a zaškolenie', 'Záručný aj pozáručný servis'],
  topics: [
    {
      id: 'pocitace',
      title: 'Notebooky a počítače',
      text: [
        'Podľa vašich potrieb navrhneme kancelárske IT vybavenie – od jedného notebooku po celú firmu.',
        'Dodávame aj repasovanú (obnovenú) techniku svetových značiek za zlomok pôvodnej ceny. Oplatí sa najmä vtedy, keď podnikanie len rozbiehate a ešte presne neviete, čo budete potrebovať.',
      ],
      items: [
        'notebooky, počítače, príslušenstvo a komponenty',
        'vybavenie firiem na služobné cesty',
        'počítač zostavený presne podľa vašich požiadaviek',
        'káble, redukcie, zdroje, batérie a servisné diely',
        'čistenie IT techniky',
        'poradenstvo a zaškolenie',
      ],
      brands: ['HP', 'ASUS', 'Acer', 'Dell', 'Lenovo', 'MSI', 'Apple', 'Fujitsu'],
    },
    {
      id: 'tlac',
      title: 'Tlačiarne a multifunkčné zariadenia',
      text: [
        'Multifunkčné zariadenie tlačí, skenuje, kopíruje aj faxuje. Nastavíme ho podľa toho, ako tlačíte – technológia tlače, formáty, rozhrania aj funkcie.',
        'Malým aj veľkým firmám navrhneme efektívne spracovanie dokumentov s využitím dokumentových a cloudových riešení. Dodáme aj jednoúčelové tlačiarne – na etikety, plastové karty či priemyselné. Zariadenie si môžete aj prenajať.',
      ],
      items: [
        'multifunkčné a kopírovacie zariadenia, tlačiarne',
        'spotrebný materiál a servisné príslušenstvo',
        'návrh riešenia, inštalácia, poradenstvo a zaškolenie',
        'záručný a pozáručný servis',
      ],
      brands: ['Konica Minolta', 'HP', 'Zebra', 'Canon', 'Xerox', 'Brother', 'Samsung', 'Lexmark'],
    },
    {
      id: 'ustredne',
      title: 'Telefónne ústredne',
      text: [
        'Ústredňu navrhneme presne pre vás a prepojíme ju s ďalšou technikou, napríklad s audio-video vrátnikmi alebo prístupovými systémami.',
        'Hodí sa do firiem, hotelov aj taxislužieb – všade, kde sa volá vo vnútri bez zbytočných poplatkov operátorom.',
      ],
      items: [
        'poradenstvo pri výbere vhodnej ústredne',
        'montáž, prípadne demontáž a odpojenie starej ústredne',
        'dovoz, inštalácia a zaškolenie',
        'záručný a pozáručný servis',
      ],
    },
  ],
  related: ['prenajom', 'servis', 'siete'],
};
