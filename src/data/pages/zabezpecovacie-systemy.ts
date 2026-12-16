import photo from '../../assets/photos/kamery-kamera.jpg';
import type { ServicePage } from './types';

export const zabezpecovacieSystemy: ServicePage = {
  slug: 'zabezpecovacie-systemy',
  formKey: 'kamery',
  title: 'Kamerové a zabezpečovacie systémy',
  description:
    'Kamerové, zabezpečovacie, protipožiarne, prístupové a dochádzkové systémy v Trenčíne. Návrh, montáž, konfigurácia a servis.',
  lead:
    'Kamery, alarmy, prístupové a dochádzkové systémy pre firmy, prevádzky aj rodinné domy. Navrhneme ich, namontujeme a postaráme sa o servis.',
  image: photo,
  imageAlt: 'Biela bezpečnostná kamera s anténami na stene budovy',
  highlights: ['Návrh, montáž a servis', 'Drôtové aj bezdrôtové systémy', 'Poradíme s legislatívou ku kamerám'],
  topics: [
    {
      id: 'kamery',
      title: 'Kamerové systémy',
      text: [
        'Kamerový systém pomáha predchádzať škodám a odhaliť chyby či nedostatky v prevádzke.',
        'Rozmiestnenie a typ kamier navrhneme podľa toho, čo je pri zázname vo vašich priestoroch najdôležitejšie.',
      ],
      items: [
        'návrh riešenia monitorovacieho systému',
        'montáž kamerových systémov',
        'inštalácia dátových kabeláží',
        'spracovanie a archivácia obrazu na záznamové médiá',
        'poradenstvo pri legislatívnych náležitostiach prevádzky kamier',
      ],
    },
    {
      id: 'alarmy',
      title: 'Zabezpečovacie a protipožiarne systémy',
      text: [
        'Zabezpečovací systém zabráni vniknutiu nepovolanej osoby do chráneného priestoru alebo vás o ňom okamžite informuje – na mobilný telefón alebo prepojením na strážnu službu.',
        'Funguje na báze ústredne, ktorá vyhodnocuje prijaté signály a rozhodne o spustení poplachu. Jeho súčasťou môže byť aj protipožiarny systém, ktorý spoľahlivo vyhodnotí požiarnu situáciu.',
      ],
      items: [
        'návrh riešenia – drôtové, bezdrôtové aj kombinované systémy',
        'komplexná montáž, konfigurácia a servis',
        'protipožiarne zabezpečenie',
      ],
    },
    {
      id: 'pristup',
      title: 'Prístupové systémy a vrátniky',
      text: [
        'Prístupový systém úplne nahradí mechanické odomykanie vchodových dverí – stačí čipový FAB kľúč.',
        'Dorozumievací a prístupový systém prispôsobíme vašim požiadavkám.',
      ],
      items: [
        'dorozumievacie a prístupové systémy pre rodinné domy, kancelárie a obytné budovy',
        'video a audio vrátniky',
        'projekt dorozumievacieho a prístupového systému',
        'montáž systémov',
      ],
    },
    {
      id: 'dochadzka',
      title: 'Dochádzkové systémy',
      text: [
        'Typ dochádzkového systému nakonfigurujeme podľa vašich potrieb a požiadaviek.',
        'Dochádzku z čipových kariet viete spracovať aj priamo v module Dochádzka nášho informačného systému PIS.',
      ],
      items: [
        'výber dochádzkového systému podľa potrieb',
        'obhliadka skúseným technikom a projekt',
        'záručný a pozáručný servis',
      ],
    },
  ],
  related: ['siete', 'informacny-system-pis', 'servis'],
};
