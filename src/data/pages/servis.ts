import photo from '../../assets/photos/servis-notebook.jpg';
import type { ServicePage } from './types';

export const servis: ServicePage = {
  slug: 'servis',
  formKey: 'servis',
  title: 'Servis výpočtovej techniky',
  description:
    'Servis počítačov, notebookov, tlačiarní, pokladníc aj kamerových systémov všetkých značiek v Trenčíne. U nás, u vás alebo na diaľku, so zárukou.',
  lead:
    'Opravíme počítače, notebooky, tlačiarne, pokladnice aj kamerové systémy, a to všetkých značiek. V našom servise v Trenčíne, priamo u vás alebo na diaľku.',
  image: photo,
  imageAlt: 'Otvorený notebook s odkrytými vnútornými súčiastkami na servisnom stole',
  highlights: ['Servis všetkých značiek', 'Záruka na každý servisný zásah', 'U nás, u vás alebo na diaľku'],
  topics: [
    {
      id: 'co-opravujeme',
      title: 'Čo opravujeme',
      text: [
        'Robíme pozáručný servis výpočtovej techniky všetkých značiek.',
        'Naši technici sú odborne vyškolení a majú dlhoročnú prax.',
      ],
      items: [
        'počítače a notebooky',
        'monitory',
        'multifunkčné a kopírovacie zariadenia, tlačiarne',
        'pokladničné systémy a vybavenie obchodnej techniky',
        'zabezpečovacie a monitorovacie systémy',
      ],
    },
    {
      id: 'kde',
      title: 'Kde servis urobíme',
      text: ['Vyberte si, čo vám vyhovuje. Pri menších poruchách často pomôžeme na diaľku ešte v ten istý deň.'],
      items: [
        'v našom servisnom stredisku na Bratislavskej 9 v Trenčíne',
        'priamo u vás vo firme alebo v prevádzke',
        'na diaľku cez vzdialený prístup',
      ],
    },
    {
      id: 'zaruka',
      title: 'Záruka a cenník',
      text: [
        'Na každý servis, ktorý urobíme, poskytujeme záruku.',
        'Ceny servisných úkonov nájdete v cenníku služieb platnom od 1. 11. 2025.',
      ],
    },
  ],
  documents: [{ label: 'Cenník služieb platný od 1. 11. 2025 (PDF)', href: '/docs/cennik.pdf' }],
  related: ['kancelarska-technika', 'prenajom', 'ekasa'],
};
