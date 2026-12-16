import photo from '../../assets/photos/mail-notebook.jpg';
import type { ServicePage } from './types';

export const mailoveRiesenia: ServicePage = {
  slug: 'mailove-riesenia',
  formKey: 'mail',
  title: 'Mailové riešenia',
  description:
    'Firemný e-mail Legia E-mail na IceWarp s dátami na Slovensku, Microsoft Exchange a Kerio Connect. Ceny od 8,80 € za používateľa a mesiac.',
  lead:
    'Firemná pošta, kalendáre a kontakty dostupné kdekoľvek. Prevádzkujeme vlastnú službu Legia E-mail s údajmi uloženými na Slovensku a nasadíme aj Microsoft Exchange alebo Kerio Connect.',
  image: photo,
  imageAlt: 'Ruky píšuce na klávesnici notebooku',
  highlights: ['Údaje uložené na Slovensku', 'Antispam a antivírus v cene', '1 mesiac na vyskúšanie zadarmo'],
  topics: [
    {
      id: 'legia-email',
      title: 'Legia E-mail na platforme IceWarp',
      text: [
        'Kompletná firemná komunikácia ako služba: e-maily, kontakty, kalendár, úlohy a súbory, synchronizované s mobilmi aj tabletmi. Nemusíte kupovať ani inštalovať hardvér či softvér – stačí internet, o dáta sa staráme my.',
        'Všetky údaje sú uložené na Slovensku. E-mailovú komunikáciu archivujeme 6 mesiacov a účet si môžete na 1 mesiac vyskúšať zadarmo.',
      ],
      items: [
        'webový e-mail s kalendárom, poznámkami a kontaktmi',
        'zdieľanie kalendárov, kontaktov a dokumentov vo firme',
        'antispam a antivírus v cene',
        'priestor na súbory v rámci e-mailového konta',
      ],
      widget: 'mail-plans',
    },
    {
      id: 'exchange',
      title: 'Microsoft Exchange',
      text: [
        'Popredný firemný e-mail pre väčšie firmy. E-maily, kalendáre a kontakty sa synchronizujú do všetkých vašich zariadení v reálnom čase.',
        'Stratený telefón môžete na diaľku odhlásiť alebo vymazať, aby vaše údaje neboli zneužité. Exchange Online je hosťované riešenie, ktoré získate samostatne alebo s predplatným Microsoft 365.',
      ],
      items: [
        'vlastná doména a vlastný formát e-mailov',
        'ochrana proti malvéru a filtrovanie nevyžiadanej pošty',
        'jednoduché centrum správy používateľov a kont',
      ],
    },
    {
      id: 'kerio',
      title: 'Kerio Connect',
      text: [
        'E-mailový server so skupinovými funkciami – e-maily, kontakty, kalendáre a úlohy dostupné odkiaľkoľvek, bez zložitostí a vysokých nákladov.',
        'Ako Kerio Cloud ho používate bez starostí o server. Ako Kerio Connect Server si ho spravujete sami na Windows alebo Mac. Funguje vo webovom prehliadači, v Outlooku, Apple Mail aj Thunderbirde.',
      ],
      items: [
        'antispam, antivírus, šifrovanie, zálohovanie a archivácia',
        'chat s kolegami a prehľad, kto je práve online',
        'súkromný cloud so šifrovaním SSL a firewallom',
      ],
    },
  ],
  related: ['siete', 'servis', 'informacny-system-pis'],
};

/** Legia E-mail price list, as published on the original legia.sk. Prices without VAT. */
export const mailPlans = [
  {
    name: 'BASIC',
    monthly: 8.8,
    features: ['Mail server', 'Antivírus a antispam', 'Zdieľanie kalendárov, kontaktov, adresárov a dokumentov'],
  },
  {
    name: 'BUSINESS',
    monthly: 12.5,
    features: [
      'Všetko z balíka BASIC',
      'Instant messaging server – chat a VoIP',
      'OutlookSync a ActiveSync',
    ],
  },
] as const;

export const mailPlanNote =
  'Cena za jedného používateľa, bez DPH 20 %. Schránka 2 GB (dá sa navýšiť po 1 GB), najväčší odosielaný súbor 15 MB.';
