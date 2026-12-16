import photo from '../../assets/photos/prenajom-tlaciaren.jpg';
import type { ServicePage } from './types';

export const prenajom: ServicePage = {
  slug: 'prenajom',
  formKey: 'prenajom',
  title: 'Prenájom techniky',
  description:
    'Prenájom multifunkčných zariadení a serverov pre firmy v Trenčíne na 48 mesiacov. Servis a spotrebný materiál v cene, možnosť odkúpenia.',
  lead:
    'Multifunkčné zariadenia a servery do firmy bez jednorazovej investície. V prenájme je zahrnutý servis aj spotrebný materiál.',
  image: photo,
  imageAlt: 'Multifunkčná tlačiareň na pulte v kancelárii',
  highlights: ['Doba prenájmu 48 mesiacov', 'Servis a spotrebný materiál v cene', 'Možnosť odkúpenia'],
  topics: [
    {
      id: 'ako',
      title: 'Ako prenájom funguje',
      text: [
        'Prenajímame multifunkčné zariadenia a servery. Servis je súčasťou zmluvy podľa vopred dohodnutých podmienok.',
        'Po skončení zmluvy si zariadenie môžete odkúpiť alebo ho vymeniť za nové, opäť v prenájme.',
      ],
      items: [
        'zariadenie vyberiete podľa svojich požiadaviek',
        'doba prenájmu 48 mesiacov',
        'servis a spotrebný materiál zahrnuté v prenájme',
        'možnosť odkúpenia zariadenia po skončení prenájmu',
      ],
    },
    {
      id: 'preco',
      title: 'Prečo prenájom',
      text: [
        'Nemusíte naraz minúť peniaze na nákup zariadenia.',
        'A ak by ste zariadenie nakoniec využívali menej, ako ste čakali, pri prenájme neprerobíte na drahom nákupe.',
      ],
    },
  ],
  related: ['kancelarska-technika', 'servis', 'informacny-system-pis'],
};
