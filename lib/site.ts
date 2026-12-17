/* Everything you are likely to change lives in this file. */

export const SITE = {
  /** Your live address, without a slash at the end. Used in sitemap.xml, robots.txt and share links. */
  url: 'https://www.example.com',
  name: 'Paradise on Earth',
  title: 'Paradise on Earth, Kothur | Luxury 4 BHK villas off NH 44, Hyderabad',
  description:
    'Urbanrise Paradise on Earth: 140 luxury G+2 4 BHK villas on 17 acres off NH 44 at Kothur, about 18 km from Hyderabad airport. Plots 267–483 sq. yd, two clubhouses, one-acre central park.',
  rera: 'Coming soon',
};

/** Where enquiries go. Fill in one. With both empty the form only shows a thank-you message. */
export const ENQUIRY = {
  /** WhatsApp number with country code, digits only, for example '919876543210'. */
  whatsapp: '',
  /** Address of a form service (Formspree, Web3Forms, your CRM) that accepts a JSON POST. */
  endpoint: '',
};

/** Launch offer: the brown box in the hero and the pricing card. The ₹ sign is added by the page. */
export const OFFER = {
  lead: 'Launching at',
  price: '4 Cr',
  action: 'Submit your EOI',
  when: 'mid January 2027',
};

/** Pricing card: plot size and price, one row each */
export const PRICES = [
  ['267 sq. yd · about 3,800 sq. ft.', '₹4 Cr onwards*'],
  ['483 sq. yd · about 5,500 sq. ft.', 'On request'],
] as const;

export const PRICE_NOTE =
  '*Starting price is indicative and can change. Final price depends on plot size, facing and location in the layout. Registration, taxes and other charges may be extra. EMI figures are for guidance only.';

/** EMI calculator sliders: [key, label, min, max, step, start]. Price is in crore. */
export const EMI = [
  ['price', 'Villa price', 4, 10, 0.1, 4],
  ['down', 'Down payment', 10, 60, 5, 20],
  ['rate', 'Interest rate', 7, 12, 0.05, 8.5],
  ['yrs', 'Loan tenure', 5, 30, 1, 20],
] as const;

/** Plot sizes with floor plans */
export const PLOTS = ['267', '483'] as const;

export const UNITS = ['Plot from 267 sq. yd', 'Plot up to 483 sq. yd', '4 BHK villa, any size', 'Not sure yet'];
/** Placeholder ranges: replace with the real ones. */
export const BUDGETS = ['₹4 – 5 Cr', '₹5 – 6 Cr', '₹6 – 8 Cr', 'Above ₹8 Cr', 'Not decided yet'];

export const LINKS = [
  ['Overview', 'overview'],
  ['Villas', 'villas'],
  ['Floor plans', 'floor-plans'],
  ['Pricing', 'pricing'],
  ['Master plan', 'plans'],
  ['Clubhouse', 'clubhouse'],
  ['Amenities', 'amenities'],
  ['Location', 'location'],
  ['Developer', 'developer'],
  ['FAQ', 'faq'],
] as const;

export const HERO = [
  ['wide-evening', 'G+2 villas along a tree-lined lane at sunset'],
  ['amphitheatre', 'A row of villas in warm sunset light'],
  ['detail-dusk', 'Lit upper floor of a villa'],
  ['arrival', 'A family walking home along the lane'],
  ['detail-planters', 'Planted balcony'],
] as const;

/** Master plan: number, left %, top %, name, group (a arrive, u unwind, p play, g gather) */
export const PLACES: [number, number, number, string, 'a' | 'u' | 'p' | 'g'][] = [
  [1, 6, 33, 'Kitty corner', 'g'],
  [2, 19, 33, 'Open library', 'u'],
  [3, 30, 30, 'Miyawaki forest', 'u'],
  [4, 39, 44, 'Outdoor gym', 'p'],
  [5, 53, 59, 'Clubhouse', 'g'],
  [6, 51, 78, 'Central park', 'u'],
  [7, 80, 87, 'Senior citizen lounge', 'g'],
  [8, 37, 92, 'Entrance', 'a'],
  [9, 94, 93, 'Sports corner', 'p'],
];
export const PLACE_GROUPS = [['all', 'All'], ['a', 'Arrive'], ['u', 'Unwind'], ['p', 'Play'], ['g', 'Gather']] as const;

/** picture, time of day, title, note */
export const CLUB = [
  ['pool-lanes', 'Clear blue water', 'Early morning', 'A cold plunge', 'Then whole-body cryotherapy.'],
  ['yoga', 'Yoga mats in a bright room', 'Late morning', 'A slow stretch', 'Then a walk round the one-acre central park.'],
  ['badminton', 'Badminton players on an indoor court', 'Afternoon', 'A game with friends', 'One badminton court and three for pickleball.'],
  ['garden-path', 'Tree-lined lane between villas at dusk', 'Early evening', 'Tea with old friends', 'At the senior citizen lounge.'],
  ['evening-terrace', 'Villa terraces in warm evening light', 'Night', 'Home by lamplight', 'A short walk back to your villa.'],
] as const;

/** picture, alt, habit, title, note */
export const HABITS = [
  ['pool-lanes', 'Clear blue water', 'Recover', 'Cold plunge', 'With whole-body cryotherapy in the same community.'],
  ['butterfly', 'Butterfly on wild flowers', 'Breathe', 'Central park', 'One open acre for a morning stretch.'],
  ['supermarket', 'Vegetables', 'Eat fresh', 'Greenhouse', 'Organic vegetables grown on site.'],
  ['canopy', 'Tree canopy over the villas', 'Rest', 'Miyawaki forest', 'A dense, native mini forest inside the gate.'],
  ['gym', 'Weights in a gym', 'Move', 'Outdoor gym', 'With a sports corner and three pickleball courts.'],
] as const;

export const AMENITIES = [
  ['Wellness', [['pool-lanes', 'Cryotherapy and cold plunges'], ['yoga', 'Yoga in the central park'], ['gym', 'Outdoor gym'], ['track', 'Walking loop']]],
  ['Sport', [['pickleball-court', 'Three pickleball courts'], ['badminton', 'Badminton court'], ['kids-play', 'Sports corner'], ['shuttlecock', 'Clubhouse games']]],
  ['Gather', [['garden-seating', 'Senior citizen lounge'], ['resource-centre', 'Open library'], ['garden-flowers', 'Kitty corner'], ['arrival', '4,500 sq. ft. of everyday retail']]],
  ['Nature', [['canopy', 'Miyawaki forest'], ['supermarket', 'Organic greenhouse'], ['butterfly', 'One-acre central park'], ['lake-stream', 'A private garden with every villa']]],
] as const;

/** picture, alt, who, what there is for them */
export const GENERATIONS = [
  ['kids-play', 'Children playing', 'Little ones', ['Sports corner', 'One-acre central park', 'Open library']],
  ['badminton', 'Badminton', 'Teens', ['Badminton court', 'Pickleball', 'Sports corner']],
  ['pickleball', 'Pickleball', 'Adults', ['Three pickleball courts', 'Outdoor gym', 'Cryotherapy and cold plunges']],
  ['yoga', 'Yoga', 'Elders', ['Walks in the central park', 'Miyawaki forest', 'Senior citizen lounge']],
] as const;

/** picture, alt, caption, shorter picture */
export const GALLERY: [string, string, string, boolean?][] = [
  ['villa-front', 'A lane of G+2 villas with families walking', 'The lane'],
  ['detail-planters', 'Planted balcony', 'The balcony', true],
  ['villa-render-a', 'Corner villa at sunset', 'Sunset'],
  ['garden-flowers', 'Flowering hedge', 'Flowering hedge', true],
  ['arrival', 'A family walking home past the villas', 'Coming home'],
];

export const NEARBY = [
  ['RGI Airport', 'About 18 km'],
  ['Financial District', 'About 30 km'],
  ['HITEC City', 'About 35 km'],
  ['Central Hyderabad', 'About 36 km'],
] as const;

export const MAP_SRC = 'https://www.google.com/maps?q=Kothur,+Ranga+Reddy,+Telangana&z=11&output=embed';

/** The developer: [number, before, after, title, note]. Numbers count up when seen. */
export const DEVELOPER: [number, string, string, string, string][] = [
  [81, '', 'M+ sq. ft.', 'Portfolio', 'Homes and communities built and being built.'],
  [24000, '', '+', 'Happy families', 'Living in Urbanrise homes.'],
  [63000, '₹', 'Cr', 'Project valuation', 'Across all Urbanrise projects.'],
  [15, '', '', 'Projects delivered', 'Out of 47 projects in three cities.'],
];
export const PARTNER = 'Motilal Oswal Real Estate';

/** Questions and answers. They also go to search engines as a FAQ. */
export const FAQ = [
  ['Where is Paradise on Earth?', 'In Kothur, off NH 44 (the Hyderabad to Bengaluru highway), in Ranga Reddy district. It is south of Hyderabad airport, between Shamshabad and Shadnagar, just outside the ORR. PIN 509228.'],
  ['What sizes are the villas?', 'They are 4 BHK G+2 villas on plots of 267 to 483 sq. yd, with 3,800 to 5,500 sq. ft. built up. Every villa has a private garden.'],
  ['How many villas are there?', '140 villas on 17 acres, about 8 to an acre.'],
  ['When is the launch and handover?', 'The official launch is planned for mid January 2027 and handover for May 2029.'],
  ['What is the price?', 'Villas start from ₹4 Cr*. The final price depends on plot size and facing. Leave your details and we will send the current price sheet.'],
  ['How far is Kothur from Hyderabad airport?', 'About 18 km in a straight line to RGI Airport. The road distance is longer, so try the drive at the time you would travel.'],
  ['Is Kothur a good place to buy a villa?', 'It suits you if you want a larger home for your budget, fly often or work near the airport or NH 44, want a second home, or plan to hold for 10 years or more. HITEC City is about 35 km away in a straight line, so a daily drive there is long.'],
  ['Is the Regional Ring Road coming near Kothur?', "Its southern part is proposed, but central approval was still awaited in October 2026. Don't count on it when you decide. NH 44 and the ORR are open today."],
  ['Can NRIs buy a villa in Kothur?', 'Yes. NRIs can buy villas on land converted to residential use. NRIs and OCIs cannot buy agricultural land or farmhouses.'],
  ['What should I check before buying?', 'TG-RERA registration, HMDA or DTCP layout approval, that the land is converted to residential use, stamp duty and registration (about 7.5%), the water source and power load in writing, and the drive at peak hour.'],
] as const;

export const DISCLAIMER =
  'Disclaimer: This website is meant only for information purposes. It should not be considered an official site. This website belongs to an authorised channel partner. Images are artistic impressions and lifestyle photos show the mood, not the project; specifications, prices and plans are indicative and subject to change.';
