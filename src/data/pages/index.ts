import type { ServicePage } from './types';
import { servis } from './servis';
import { ekasa } from './ekasa';
import { siete } from './siete';
import { zabezpecovacieSystemy } from './zabezpecovacie-systemy';
import { kancelarskaTechnika } from './kancelarska-technika';
import { mailoveRiesenia } from './mailove-riesenia';
import { prenajom } from './prenajom';
import { dalsieSluzby } from './dalsie-sluzby';

/** Service pages rendered by src/pages/[slug].astro. PIS has its own page. */
export const servicePages: readonly ServicePage[] = [
  servis,
  ekasa,
  siete,
  zabezpecovacieSystemy,
  kancelarskaTechnika,
  mailoveRiesenia,
  prenajom,
  dalsieSluzby,
];

export type { ServicePage, Topic, Notice, Link, TopicWidget } from './types';
