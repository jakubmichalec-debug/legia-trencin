/**
 * Full feature list of the PIS information system, copied from the original
 * legia.sk PIS page (December 2026). Shown on /informacny-system-pis.
 */
export interface FeatureGroup {
  title?: string;
  features: readonly string[];
}

export interface PisModule {
  id: string;
  name: string;
  summary: string;
  groups: readonly FeatureGroup[];
}

export const pisSpec: readonly { label: string; value: string }[] = [
  { label: 'Typ', value: 'komplexný ekonomický softvér pre firmy všetkých veľkostí' },
  { label: 'Architektúra', value: 'klient – server, modulárny systém s otvorenou architektúrou' },
  { label: 'Prostredie', value: 'databázové prostredie Progress a .NET' },
  { label: 'Legislatíva', value: 'agenda podľa platných legislatívnych pravidiel' },
  { label: 'Vývoj', value: 'navrhnutý a naprogramovaný v LEGIA a.s., Trenčín' },
];

export const pisModulesDetail: readonly PisModule[] = [
  {
    id: 'system',
    name: 'Systém',
    summary: 'Nastavenia, používatelia a prístupové práva, číselníky a správa GDPR pre celý systém.',
    groups: [
      {
        features: [
          'nastavenie parametrov a inicializačných hodnôt',
          'používatelia a prístupové práva, časovo nastaviteľné zastupovanie používateľov',
          'doklady pre jednotlivé moduly a centrálna správa ich číslovania',
          'definícia a správa číselníkov',
          'strediská v členení na materské, hospodárske a nákladové',
          'kurzový lístok',
          'adresár firiem a kontaktov',
          'správa GDPR',
          'merné jednotky a ich prevody',
        ],
      },
    ],
  },
  {
    id: 'personalistika',
    name: 'Personalistika',
    summary: 'Ucelené spracovanie personálnej agendy a riadenie ľudských zdrojov.',
    groups: [
      {
        features: [
          'údaje o pracovníkoch a ich pracovných vzťahoch',
          'priebeh pracovných vzťahov a poistenia (zdravotné a sociálne poistenie, SDS, DDS)',
          'pohyby pracovníkov v evidenčnom a mimoevidenčnom stave',
          'rodinní príslušníci, vzdelanie, jazykové znalosti, predchádzajúce zamestnania',
          'povinné aj nepovinné zdravotné prehliadky a rehabilitačné pobyty so sledovaním platnosti',
          'podania pre ZP a SP (hromadné oznámenia, registračné listy), XML podania a dávky',
          'evidencia uchádzačov o zamestnanie',
          'evidencia a štatistika školení',
          'evidencia a čerpanie prostriedkov BOZP',
          'evidencia návštev v podniku',
          'evidencia stravovania pracovníkov',
          'mesačné a denné stavy pracovníkov (evidenčný a prepočítaný počet)',
          'tlačové zostavy podľa zadaných výberových podmienok',
        ],
      },
    ],
  },
  {
    id: 'mzdy',
    name: 'Mzdy',
    summary: 'Komplexné spracovanie miezd, úzko prepojené s Personalistikou a Dochádzkou.',
    groups: [
      {
        features: [
          'všetky druhy miezd – mesačná, hodinová, úkolová a ďalšie',
          'základné mzdové údaje pracovníkov a mzdové dekréty',
          'hromadné načítanie údajov z dochádzky, stravovania aj externého dochádzkového systému',
          'nastavenie a schvaľovanie príplatkov podľa plnenia a odpracovaných hodín',
          'mzdové náklady po strediskách a zákazkách',
          'mzdové kalendáre pre viaczmenné prevádzky, kĺzavé voľno',
          'register nemocenských dávok',
          'daňové a odvodové položky',
          'evidencia a výpočet zrážok z exekučných rozhodnutí',
          'evidenčné listy dôchodkového poistenia',
          'mzdový list podľa potrieb organizácie',
          'vzorce pre výpočet mzdy podľa platnej legislatívy a ich jednoduchá zmena',
          'mesačné spracovanie – výpočet, rekapitulácie, výkazy do ZP, SP a DDS, uzávierka',
          'tlač výplatných pások v rôznych formátoch',
          'ročné spracovanie – priemery na pracovnoprávne účely, ročné zúčtovanie dane',
          'tlač mzdových dokladov a potvrdení',
          'štatistické výkazy (ISCP 1-04, Práca 2-04, ÚNP 1-01 a ďalšie)',
        ],
      },
    ],
  },
  {
    id: 'dochadzka',
    name: 'Dochádzka',
    summary: 'Sledovanie a spracovanie dochádzky pomocou bezkontaktných čipových kariet.',
    groups: [
      {
        features: [
          'dochádzka zamestnancov z bezkontaktných čipových kariet',
          'pevný, pružný aj nerovnomerne rozvrhnutý pracovný čas',
          'pracovné zmeny s parametrami a prestávkami, harmonogramy striedania zmien',
          'hromadné plánovanie zmien a prestávok',
          'spracovanie, schválenie a uzavretie dochádzky za obdobie',
          'nadčasy, náhradné voľno a konto pracovného času',
          'prítomnosť na pracovisku v reálnom čase aj k zvolenému dňu a hodine',
          'tlačové zostavy podľa zadaných výberových podmienok',
        ],
      },
    ],
  },
  {
    id: 'sklad',
    name: 'Sklad',
    summary: 'Skladové hospodárstvo pre ľubovoľný počet skladov, so šaržami, sériovými číslami a čiarovými kódmi.',
    groups: [
      {
        features: [
          'ľubovoľný počet skladov s vlastným spôsobom výpočtu skladovej ceny',
          'prístupové práva k jednotlivým skladom',
          'sortiment podľa jednoznačného kódu, základné a alternatívne merné jednotky',
          'sériové čísla a šarže',
          'minimálne a maximálne množstvá na sklade',
          'skladové pohyby na skladových kartách',
          'príjemka, výdajka, dodací list a žiadanka',
          'presuny medzi skladmi s automatickou príjemkou a výdajkou',
          'zákaznícke označovanie sortimentu',
          'montáž a demontáž sortimentu z ďalších položiek',
          'položky z číselníka, z objednávok alebo z nasnímaných čiarových kódov',
          'skladové pozície na paletových miestach',
          'rekapitulácie, mesačné stavy a mesačná uzávierka skladov',
          'inventúry pre jednotlivé sklady',
          'prehľady ležiakov a expirácie šarží',
          'vlastné používateľské polia',
        ],
      },
    ],
  },
  {
    id: 'uctovnictvo',
    name: 'Účtovníctvo',
    summary: 'Faktúry, pokladňa, banka, interné doklady a DPH, od zaúčtovania po účtovnú závierku.',
    groups: [
      {
        features: [
          'dokladová evidencia faktúr, pokladničných dokladov, bankových výpisov a interných dokladov',
          'predkontácie pre automatické účtovanie a rozúčtovanie dokladov',
          'hromadné zaúčtovanie a odúčtovanie',
          'účtovné výkazy a výkazy DPH vo formáte XML',
          'on-line a historické saldokonto, tlač upomienok',
          'účtovný denník a stavy na účtoch',
          'účtovná závierka, ročná hlavná kniha, hospodársky výsledok',
          'účtovanie po strediskách a zákazkách',
          'vlastné fiškálne obdobie a blokovanie uzatvoreného obdobia',
          'automatické párovanie dokladov a výpočet kurzových rozdielov',
          'úhrady vzájomnými zápočtami',
          'účtovníctvo viacerých firiem (účtovných jednotiek)',
          'účtový rozvrh aj v cudzojazyčných názvoch',
        ],
      },
      {
        title: 'Faktúry',
        features: [
          'rôzne typy prijatých a vystavených faktúr',
          'položky z príjemky, výdajky alebo objednávky',
          'grafická tlač faktúr s vlastným logom',
          'likvidačný list prijatých faktúr',
        ],
      },
      {
        title: 'Pokladňa a banka',
        features: [
          'pokladňa v rôznych menách, predaj v hotovosti s tlačou bločkov',
          'pokladničná kniha',
          'viac bankových účtov',
          'elektronické bankovníctvo – načítanie výpisov a kurzových lístkov, príkazy na úhradu',
        ],
      },
      {
        title: 'DPH',
        features: [
          'rôzne sadzby DPH a daňové prípady',
          'prenesenie daňovej povinnosti (reverse charge)',
          'kontrolné mechanizmy na vyhľadanie a opravu chýb v DPH',
          'kontrola firiem v registroch platiteľov DPH',
        ],
      },
    ],
  },
];

export function featureCount(module: PisModule): number {
  return module.groups.reduce((sum, group) => sum + group.features.length, 0);
}
