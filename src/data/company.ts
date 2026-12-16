/** Company facts. Every claim on the site must come from here or the other data files. */
export const company = {
  name: 'LEGIA a.s.',
  shortName: 'LEGIA',
  foundedYear: 1991,
  jointStockSince: 1994,
  street: 'Bratislavská 9',
  postalCode: '911 05',
  city: 'Trenčín',
  country: 'SK',
  phoneDisplay: '+421 32 652 12 85',
  phoneHref: 'tel:+421326521285',
  email: 'legia@legia.sk',
  ico: '34101985',
  dic: 'SK2020385521',
  hours: { label: 'Po – Pia 7:30 – 16:00', schema: 'Mo-Fr 07:30-16:00' },
  facebook: 'https://www.facebook.com/Legia-as-1651704635112235/',
  mapsSearch:
    'https://www.google.com/maps/search/?api=1&query=LEGIA+a.s.,+Bratislavsk%C3%A1+9,+911+05+Tren%C4%8D%C3%ADn',
  mapsDirections:
    'https://www.google.com/maps/dir/?api=1&destination=Bratislavsk%C3%A1+9,+911+05+Tren%C4%8D%C3%ADn',
  mapsEmbed:
    'https://www.google.com/maps?q=Bratislavsk%C3%A1+9,+911+05+Tren%C4%8D%C3%ADn&output=embed',
} as const;

export const addressLine = `${company.street}, ${company.postalCode} ${company.city}`;
