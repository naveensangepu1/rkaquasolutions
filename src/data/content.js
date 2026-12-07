import {
  CalendarCheck,
  Cylinder,
  Factory,
  Filter,
  FlaskConical,
  Gem,
  House,
  Layers,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Waves,
  Wrench,
} from 'lucide-react';

import orvinoFilter from '../assets/images/parts/orvino-aaa-filter.webp';
import membraneHousing from '../assets/images/parts/ro-membrane-housing.webp';
import storageTank from '../assets/images/parts/ro-storage-tank.webp';
import innovicaWall from '../assets/images/work/innovica-wall-mount.webp';
import innovicaWallSm from '../assets/images/work/innovica-wall-mount-sm.webp';
import purosisBlack from '../assets/images/work/purosis-black-kitchen.webp';
import purosisBlackSm from '../assets/images/work/purosis-black-kitchen-sm.webp';
import purosisSilver from '../assets/images/work/purosis-silver-kitchen.webp';
import purosisSilverSm from '../assets/images/work/purosis-silver-kitchen-sm.webp';
import aquaJade from '../assets/images/work/aqua-jade-wall-mount.webp';
import aquaJadeSm from '../assets/images/work/aqua-jade-wall-mount-sm.webp';
import sarwansWave from '../assets/images/work/sarwans-wave-kitchen.webp';
import sarwansWaveSm from '../assets/images/work/sarwans-wave-kitchen-sm.webp';
import roSystem from '../assets/images/work/ro-system-wall-mount.webp';
import roSystemSm from '../assets/images/work/ro-system-wall-mount-sm.webp';
import softenerTeam from '../assets/images/work/softener-with-technician.webp';
import softenerTeamSm from '../assets/images/work/softener-with-technician-sm.webp';
import softenerTwin from '../assets/images/work/softener-twin-vessel-sm.webp';
import rooftop from '../assets/images/work/hard-water-rooftop.webp';
import rooftopSm from '../assets/images/work/hard-water-rooftop-sm.webp';

/** Brands shown in the scrolling strip under the hero. */
export const brandsCarried = [
  'Purosis',
  'Puroaqua Plus',
  'Aqua Innovica',
  'Nile',
  'Pearl Copper',
  'Pure Water',
  'Filmax',
  'Orvino',
];

export const highlights = [
  {
    icon: Star,
    title: '5.0★ on Google',
    text: 'Trusted by over 1,500 families in Hyderabad, with a perfect 5-star Google rating.',
  },
  {
    icon: Wrench,
    title: 'Same-day installation',
    text: 'Our trained technicians install your purifier the same day or the next. No waiting, no hassle.',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine spare parts',
    text: 'Original Purosis, Filmax, Orvino and other brand cartridges. Never counterfeit replacements.',
  },
  {
    icon: CalendarCheck,
    title: 'AMC & service plans',
    text: 'Annual maintenance contracts with scheduled filter changes and priority service calls.',
  },
  {
    icon: House,
    title: 'Free demo at home',
    text: 'We visit, test your water’s TDS and recommend the right purifier, free of charge.',
  },
  {
    icon: MapPin,
    title: 'Two branches, 30 km service',
    text: 'Shops in Gagillapur and Gandimaisamma, with doorstep service within 30 km of both.',
  },
];

/** The four stages labelled inside the Purosis cabinet photo, in the order water flows. */
export const purificationStages = [
  {
    code: 'PPF',
    title: 'Sediment filter',
    text: 'A polypropylene filter traps sand, silt, rust and dust before they reach the finer stages.',
  },
  {
    code: 'GAC',
    title: 'Activated carbon',
    text: 'Granular activated carbon absorbs chlorine and removes bad odour and taste.',
  },
  {
    code: 'RO',
    title: 'RO membrane',
    text: 'A booster pump pushes water through the reverse-osmosis membrane, removing dissolved salts and bringing down high TDS.',
  },
  {
    code: 'ALK',
    title: 'Alkaline filter',
    text: 'Adds back healthy minerals and raises the pH, for alkaline, better-tasting drinking water.',
  },
];

/**
 * Work beyond home purifiers, from the shop's signboard and flyers.
 * topic  pre-selects the enquiry form's "I'm interested in" field
 */
export const solutions = [
  {
    id: 'softeners',
    title: 'Water softeners',
    text: 'Softener systems for hard borewell water, for independent houses and apartments. They cut the white scale on taps, geysers and bathroom fittings.',
    image: softenerTwin,
    alt: 'A twin-vessel water softener installed outside a house',
    topic: 'softener',
  },
  {
    id: 'hard-water',
    title: 'Hard-water treatment at the tank',
    text: 'Power scaler, filter and softener set-ups at the overhead tank, so every tap in the house gets treated water.',
    image: rooftopSm,
    alt: 'A power scaler, filter housings and a softener vessel installed on a rooftop',
    topic: 'softener',
  },
  {
    id: 'plants',
    title: 'Commercial & industrial RO plants',
    text: 'RO plants for offices, apartments, institutions and industry, with installation and servicing.',
    icon: Factory,
    topic: 'plant',
  },
  {
    id: 'chemicals',
    title: 'RO, boiler & cooling-tower chemicals',
    text: 'Antiscalants and treatment chemicals for RO plants, boilers and cooling towers, available at our shops.',
    icon: FlaskConical,
    topic: 'chemicals',
  },
  {
    id: 'media',
    title: 'Filter media & plant spares',
    text: 'Carbon, resin, sand, membranes, pumps and filter housings for home and commercial systems.',
    icon: Layers,
    topic: 'parts',
  },
  {
    id: 'service',
    title: 'Service & AMC for all brands',
    text: 'Repairs, filter changes and annual maintenance for every major purifier brand, at your doorstep.',
    icon: Wrench,
    topic: 'amc',
  },
];

/**
 * Real installations by the R.K team. `thumb` is used in the grid, `image` in the full-screen viewer.
 * wide: true for landscape photos, which span two columns of the grid.
 */
export const installations = [
  {
    id: 'innovica-wall',
    wide: true,
    title: 'Aqua Innovica',
    caption: 'Wall-mounted with a sediment pre-filter',
    category: 'Purifier',
    image: innovicaWall,
    thumb: innovicaWallSm,
    width: 960,
    height: 576,
  },
  {
    id: 'purosis-black',
    title: 'Purosis RO+ALK',
    caption: 'Fresh install, still in its protective cover',
    category: 'Purifier',
    image: purosisBlack,
    thumb: purosisBlackSm,
    width: 720,
    height: 960,
  },
  {
    id: 'softener-team',
    title: 'Twin-vessel softener',
    caption: 'Hard-water softener for an independent house',
    category: 'Softener',
    image: softenerTeam,
    thumb: softenerTeamSm,
    width: 720,
    height: 960,
  },
  {
    id: 'sarwans-wave',
    title: 'Sarwan’s Wave',
    caption: 'RO + UV + UF purifier with alkaline and copper',
    category: 'Purifier',
    image: sarwansWave,
    thumb: sarwansWaveSm,
    width: 899,
    height: 1200,
  },
  {
    id: 'rooftop',
    wide: true,
    title: 'Power scaler + softener',
    caption: 'Hard-water treatment at the overhead tank',
    category: 'Hard water',
    image: rooftop,
    thumb: rooftopSm,
    width: 716,
    height: 538,
  },
  {
    id: 'purosis-silver',
    title: 'Purosis RO+ALK',
    caption: 'Wall-mounted, with a pre-filter below',
    category: 'Purifier',
    image: purosisSilver,
    thumb: purosisSilverSm,
    width: 720,
    height: 960,
  },
  {
    id: 'aqua-jade',
    title: 'Aqua Jade RO',
    caption: 'Wall-mounted with a sediment pre-filter',
    category: 'Purifier',
    image: aquaJade,
    thumb: aquaJadeSm,
    width: 720,
    height: 960,
  },
  {
    id: 'ro-system',
    title: '5-stage RO system',
    caption: 'Wall-mounted with a pre-filter housing',
    category: 'Purifier',
    image: roSystem,
    thumb: roSystemSm,
    width: 900,
    height: 1200,
  },
];

/** Spare parts with photos, shown as large cards. Photos are 4:3. */
export const featuredParts = [
  {
    name: 'AAA Filter',
    brand: 'Orvino',
    detail: 'Alkaline · Antioxidant · Mineral',
    image: orvinoFilter,
  },
  {
    name: 'RO Membrane Housing',
    brand: 'Spare part',
    detail: 'Replacement housing and cap',
    image: membraneHousing,
  },
  {
    name: 'RO Storage Tank',
    brand: 'Spare part',
    detail: 'Pressure tank for under-sink and plant RO systems',
    image: storageTank,
  },
];

/**
 * Filters and cartridges.
 * tone   tint for the icon tile: blue | teal | violet | green | amber | slate
 */
export const spareParts = [
  { name: 'UF Filter', brand: 'Purosis', detail: 'Up to 5,000 gallons', icon: Waves, tone: 'blue' },
  { name: 'Activated Carbon Filter', brand: 'Purosis', detail: 'Removes chlorine', icon: Cylinder, tone: 'slate' },
  { name: 'Mineral Cartridge', brand: 'Purosis', detail: '5-stage minerals', icon: Gem, tone: 'violet' },
  { name: 'Antioxidant Alkaline', brand: 'Purosis', detail: 'pH booster', icon: Leaf, tone: 'green' },
  { name: 'Post-Carbon Filter', brand: 'Filmax Gold', detail: 'USA technology', icon: Sparkles, tone: 'amber' },
  { name: 'Pre-Carbon Filter', brand: 'Filmax Gold', detail: 'Removes chlorine', icon: Filter, tone: 'teal' },
  { name: 'Sediment Filter', brand: 'Filmax Gold', detail: 'Removes dirt and sand', icon: Layers, tone: 'blue' },
];

/** Options for the "I'm interested in" field of the enquiry form. */
export const enquiryTopics = [
  { id: 'buy', label: 'Buying a new purifier' },
  { id: 'tds', label: 'Free water TDS test / home demo' },
  { id: 'amc', label: 'Annual maintenance (AMC)' },
  { id: 'repair', label: 'Purifier repair / service' },
  { id: 'parts', label: 'Filters & spare parts' },
  { id: 'softener', label: 'Water softener / hard water' },
  { id: 'plant', label: 'Commercial / industrial RO plant' },
  { id: 'chemicals', label: 'RO, boiler or cooling-tower chemicals' },
];

/** Customer reviews, quoted word for word. */
export const reviews = [
  {
    name: 'Srinivas Reddy',
    location: 'Gagillapur, Hyderabad',
    text: 'Best water purifier shop in Hyderabad! Got the Purosis Copper Gold installed — the water quality is amazing and the team was very professional and quick.',
  },
  {
    name: 'Priya Kumar',
    location: 'Kompally, Hyderabad',
    text: 'Bought the Aqua Innovica for my new flat. RK Aqua Solutions gave me the best price and installed it same day. Very happy with the service and after-sales support.',
  },
  {
    name: 'Venkat Murthy',
    location: 'Medchal, Hyderabad',
    text: 'Genuine spare parts at great prices! I needed a Filmax filter for my old RO and they had it in stock. Will recommend to everyone in the area.',
  },
];

export const faqs = [
  {
    q: 'Do you offer a free home demo?',
    a: 'Yes. We visit your home, test your water’s TDS and recommend the purifier that suits your water and family, free of charge.',
  },
  {
    q: 'How quickly can you install a purifier?',
    a: 'Most installations are done the same day or the next day by our trained technicians.',
  },
  {
    q: 'Which areas do you serve?',
    a: 'We have two branches, in Gagillapur Village and at Narsapur X Road, Gandimaisamma, and we provide doorstep service within about 30 km of both.',
  },
  {
    q: 'My borewell water is hard. Can you help?',
    a: 'Yes. Besides purifiers for drinking water, we install water softeners and power scaler systems that treat water for the whole house. We will check your water and suggest the right set-up.',
  },
  {
    q: 'Do you set up RO plants for businesses?',
    a: 'Yes. We sell, install and service commercial and industrial RO plants, and we stock RO, boiler and cooling-tower chemicals.',
  },
  {
    q: 'Do you sell genuine filters and spare parts?',
    a: 'Yes. We stock original cartridges and filters for Purosis, Filmax, Orvino and other major brands, plus membranes, pumps, carbon, resin and sand. Doorstep delivery is available.',
  },
  {
    q: 'What is included in your AMC plans?',
    a: 'Our annual maintenance contracts include scheduled filter changes and priority service calls, so your purifier keeps working at its best all year.',
  },
  {
    q: 'Can I buy a purifier on EMI?',
    a: 'Yes, easy EMI options are available. Ask us for the details when you choose your model.',
  },
];
