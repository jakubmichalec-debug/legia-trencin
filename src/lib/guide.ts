/**
 * The home page's 3-step guide: who you are, what you need, how soon.
 * Pure logic, kept apart from the DOM so it can be unit-tested.
 */

export type AudienceKey = 'firma' | 'prevadzka' | 'organizacia';
export type NeedKey = 'pis' | 'ekasa' | 'servis' | 'siete' | 'kamery' | 'tlac' | 'mail';
export type UrgencyKey = 'surne' | 'mesiac' | 'zistujem';
export type PackageKey = 'balik-firma' | 'balik-prevadzka';

export interface Choice<K extends string> { key: K; label: string }
export interface Need extends Choice<NeedKey> { formService: string; href: string }

export const AUDIENCES: readonly Choice<AudienceKey>[] = [
  { key: 'firma', label: 'Firma / kancelária' },
  { key: 'prevadzka', label: 'Obchod, kaviareň, salón' },
  { key: 'organizacia', label: 'Mesto, obec, organizácia' },
];

export const NEEDS: readonly Need[] = [
  { key: 'pis', label: 'Ekonomika a mzdy – PIS', formService: 'pis', href: '/informacny-system-pis' },
  { key: 'ekasa', label: 'Pokladnica eKasa', formService: 'ekasa', href: '/ekasa' },
  { key: 'servis', label: 'Pokazená technika', formService: 'servis', href: '/servis' },
  { key: 'siete', label: 'Sieť a Wi-Fi', formService: 'siete', href: '/siete' },
  { key: 'kamery', label: 'Kamery', formService: 'kamery', href: '/zabezpecovacie-systemy' },
  { key: 'tlac', label: 'Tlačiarne a prenájom', formService: 'prenajom', href: '/prenajom' },
  { key: 'mail', label: 'Firemná pošta', formService: 'mail', href: '/mailove-riesenia' },
];

export const URGENCIES: readonly Choice<UrgencyKey>[] = [
  { key: 'surne', label: 'Niečo nefunguje – súrne' },
  { key: 'mesiac', label: 'Do mesiaca' },
  { key: 'zistujem', label: 'Len zisťujem' },
];

/** Which needs each package covers, and which audience it is for. */
const PACKAGES: readonly { key: PackageKey; audience: AudienceKey; needs: readonly NeedKey[] }[] = [
  { key: 'balik-firma', audience: 'firma', needs: ['pis', 'servis', 'tlac', 'mail'] },
  { key: 'balik-prevadzka', audience: 'prevadzka', needs: ['ekasa', 'kamery', 'siete'] },
];

/** A package is recommended once at least this many of the visitor's needs are in it. */
const PACKAGE_MATCH_MIN = 2;

export interface GuideAnswers {
  audience: AudienceKey | null;
  needs: readonly NeedKey[];
  urgency: UrgencyKey | null;
}

export interface CompleteAnswers {
  audience: AudienceKey;
  needs: readonly NeedKey[];
  urgency: UrgencyKey;
}

export interface Recommendation {
  packageKey: PackageKey | null;
  services: readonly Need[];
  formService: string;
  primary: 'call' | 'form';
  summary: string;
}

export function isComplete(answers: GuideAnswers): answers is CompleteAnswers {
  return answers.audience !== null && answers.needs.length > 0 && answers.urgency !== null;
}

const labelOf = <K extends string>(list: readonly Choice<K>[], key: K): string =>
  list.find((c) => c.key === key)?.label ?? key;

export function recommend(answers: GuideAnswers): Recommendation {
  if (!isComplete(answers)) throw new Error('Guide answers are incomplete');

  const services = NEEDS.filter((n) => answers.needs.includes(n.key));
  const match = PACKAGES.find(
    (p) => p.audience === answers.audience && p.needs.filter((n) => answers.needs.includes(n)).length >= PACKAGE_MATCH_MIN,
  );
  const packageKey = match?.key ?? null;

  const summary = [
    'Z krátkeho sprievodcu na webe:',
    `Kto ste: ${labelOf(AUDIENCES, answers.audience)}`,
    `Čo riešite: ${services.map((s) => s.label).join(', ')}`,
    `Termín: ${labelOf(URGENCIES, answers.urgency)}`,
  ].join('\n');

  return {
    packageKey,
    services,
    formService: packageKey ?? services[0].formService,
    primary: answers.urgency === 'surne' ? 'call' : 'form',
    summary,
  };
}
