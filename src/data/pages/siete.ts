import photo from '../../assets/photos/siete-kabelaz.jpg';
import type { ServicePage } from './types';

export const siete: ServicePage = {
  slug: 'siete',
  formKey: 'siete',
  title: 'Počítačové siete a Wi-Fi',
  description:
    'Optické a metalické siete, racky, switche, routre a Wi-Fi pre firmy v Trenčíne. Od návrhu cez realizáciu po certifikáciu siete s protokolom.',
  lead:
    'Navrhneme, postavíme a oživíme sieť vo vašej firme – od kabeláže a rackov po switche, routre a Wi-Fi. Na záver sieť otestujeme a certifikujeme.',
  image: photo,
  imageAlt: 'Patch panel so zapojenými sieťovými káblami',
  highlights: ['Od návrhu po realizáciu', 'Certifikácia s protokolom', 'Ponuka pri akomkoľvek objeme prác'],
  topics: [
    {
      id: 'kabelaz',
      title: 'Optické a metalické siete',
      text: [
        'Zabezpečujeme komplexné služby v oblasti optických a metalických sietí od návrhu po realizáciu. Naši technici vypracujú návrh, prípadne projektovú dokumentáciu.',
        'Cenovú ponuku pripravíme bez ohľadu na objem prác. Sieť vieme aj certifikovať a odovzdať vám certifikačný protokol.',
      ],
      items: [
        'metalické siete kategórií Cat5, Cat5e, Cat6, Cat6a a Cat7',
        'optické siete single-mode a multi-mode',
        'racky – závesné, stojanové, jednodielne, dvojdielne, klimatizované, priemyselné',
        'príslušenstvo do rackov – optické a metalické patch panely, vyväzovacie panely, patch káble',
        'ukončovacie body – zásuvky UTP a FTP RJ45, optické ukončenia LC, SC, ST',
        'inštalácia káblov v priestore, zváranie a opravy vedení',
        'nadzemné a podzemné káblové vedenia',
        'testovanie, meranie a certifikácia sietí',
      ],
    },
    {
      id: 'wifi',
      title: 'Aktívne prvky a Wi-Fi',
      text: [
        'Sieť „oživíme“ aktívnymi prvkami – switchmi, routrami a firewallmi. Vďaka nim sa sieť jednoducho spravuje a dá sa rozdeliť na VLAN podsiete.',
        'Z prístupových bodov a riadiacich kontrolérov navrhneme Wi-Fi od jednoduchej po zložitú. Sieť bude spolupracovať a prispôsobí sa tomu, ako pracujete.',
      ],
      items: [
        'obhliadka, návrh, nacenenie a kompletná realizácia',
        'inštalácia, konfigurácia a nastavenie aktívnych prvkov',
        'komplexná konfigurácia Wi-Fi siete',
        'testovanie a meranie siete',
        'komplexný servis',
      ],
      brands: ['Cisco', 'Zyxel', 'Netgear', 'Ubiquiti', 'TP-Link', 'D-Link', 'Netis'],
    },
  ],
  related: ['zabezpecovacie-systemy', 'servis', 'mailove-riesenia'],
};
