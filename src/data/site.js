/**
 * Business details used across the whole site.
 * Change a phone number, address or hours here and every section updates.
 */
export const site = {
  name: 'R.K Aqua Solutions',
  tagline: 'Pure Water, Pure Life',
  established: 2022,
  city: 'Hyderabad',
  rating: '5.0',
  /** Shown in the footer, as printed on the shop's flyers */
  gstin: '36BCHPT6156J1Z1',
  /** Doorstep service radius around the two branches, in km */
  serviceRadiusKm: 30,
  phones: [
    { display: '086866 09718', e164: '+918686609718' },
    { display: '95506 96495', e164: '+919550696495' },
  ],
  /** WhatsApp number in international format, digits only */
  whatsappNumber: '918686609718',
  hours: 'Open every day · 9:00 AM – 9:30 PM',
  hoursShort: 'every day, 9 AM – 9:30 PM',
  region: 'Telangana',
  postalCode: '500043',
};

/**
 * Both shops. `lines` is the postal address as printed on the shop's flyers;
 * `mapsQuery` is what Google Maps searches for when "Get directions" is tapped.
 */
export const branches = [
  {
    id: 'gagillapur',
    label: 'Branch 1',
    name: 'Gagillapur',
    lines: [
      '2-71/1/1, Shop No. 6, Main Road',
      'Gagillapur Village, Dundigal-Gandimaisamma Mandal',
      'Medchal-Malkajgiri District, Hyderabad 500043',
    ],
    street: '2-71/1/1, Shop No. 6, Main Road, Gagillapur Village',
    mapsQuery: 'R.K Aqua Solutions, Main Road, Gagillapur Village, Hyderabad 500043',
  },
  {
    id: 'gandimaisamma',
    label: 'Branch 2',
    name: 'Gandimaisamma',
    lines: [
      'Narsapur X Road, opp. Universe Bakery',
      'Gandimaisamma, Medchal-Malkajgiri District',
      'Hyderabad 500043',
    ],
    street: 'Narsapur X Road, opp. Universe Bakery, Gandimaisamma',
    mapsQuery: 'R.K Aqua Solutions, Narsapur X Road, Gandimaisamma, Hyderabad 500043',
  },
];

export const primaryPhone = site.phones[0];

export const telHref = (phone = primaryPhone) => `tel:${phone.e164}`;

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hi R.K Aqua Solutions! I am interested in a water purifier. Please help me.';

export const whatsappHref = (message = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mapsHref = (branch = branches[0]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapsQuery)}`;

export const branchNames = branches.map((b) => b.name).join(' & ');
