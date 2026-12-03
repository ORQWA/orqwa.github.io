// The worlds on the Worlds page. Payhip only takes the payment and delivers the file; everything a
// rider sees before checkout comes from this list. Texts are in English and translated with t().
// A world is sold whole, with all its routes; in a world of several routes each route can also be
// sold on its own, as its own Payhip product.
import type { ImageMetadata } from 'astro';
import { SAMPLE_WORLD } from './assets';
import twannProfile from './twann-profile.json';
import firstCourse from './first-course.json';
import brienzProfile from './brienz-profile.json';
// The worlds' pictures are the teaser shots in orqwa-worlds (<world>/teaser/), in route order.
import twannVineyards from '../assets/shots/twann-aerial-vineyards.jpg';
import twannVineyardsRide from '../assets/shots/twann-free-vineyards.jpg';
import twannRidge from '../assets/shots/twann-free-ridge.jpg';
import twannSummitAerial from '../assets/shots/twann-aerial-summit.jpg';
import twannSummit from '../assets/shots/twann-free-summit.jpg';
import twannTeaser from '../assets/shots/twann-teaser-poster.jpg';
import brienzOberried from '../assets/shots/brienz-aerial-oberried.jpg';
import brienzRinggenberg from '../assets/shots/brienz-aerial-ringgenberg.jpg';
import brienzNiederried from '../assets/shots/brienz-free-niederried.jpg';
import brienzShore from '../assets/shots/brienz-drone-lakeshore.jpg';
import brienzEbligen from '../assets/shots/brienz-free-ebligen.jpg';
import brienzArrival from '../assets/shots/brienz-free-brienz.jpg';
import brienzAerial from '../assets/shots/brienz-aerial-brienz.jpg';
import brienzTunnels from '../assets/shots/brienz-drone-tunnels.jpg';
import brienzViaduct from '../assets/shots/brienz-drone-viaduct.jpg';
import brienzViaductRide from '../assets/shots/brienz-free-viaduct.jpg';
import brienzTeaser from '../assets/shots/brienz-teaser-poster.jpg';
import gotthardProfiles from './gotthard-profiles.json';
// Swiss Alpine Passes has no teaser shots yet: these are review renders from orqwa-worlds alpenbrevet/reviews/.
import gotthardHospental from '../assets/shots/gotthard-hospental-drone.jpg';
import gotthardTremolaAerial from '../assets/shots/gotthard-tremola-drone.jpg';
import gotthardTremola from '../assets/shots/gotthard-tremola.jpg';
import gotthardBedretto from '../assets/shots/gotthard-val-bedretto.jpg';
import gotthardNufenen from '../assets/shots/gotthard-nufenen-top.jpg';
import gotthardPass from '../assets/shots/gotthard-pass-top.jpg';

/** The currency of the prices, as Payhip charges them. */
export const CURRENCY = 'USD';
/** A price as the page shows it: whole amounts without cents (9), others with both digits (3.49). */
export const money = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(2));
export const payhipUrl = (key: string) => `https://payhip.com/b/${key}`;

export interface Pic { src: ImageMetadata; alt: string }
export interface Route {
  name: string;
  km: number;
  /** Metres of climbing. */
  climb: number;
  /** Start and highest point, in metres. */
  start: number;
  top: number;
  /** The elevation along the route, as [km, m]. */
  profile?: [number, number][];
  /** The route on its own, in a world of several routes: its price in CURRENCY and Payhip product key. */
  price?: number;
  payhip?: string;
}
export interface World {
  slug: string;
  name: string;
  region: string;
  /** Where the world is, as an ISO 3166 code ("CH"), for its flag and the country filter. */
  country: string;
  blurb: string;
  /** The whole world with all its routes, in CURRENCY; 0 for a free world. */
  price: number;
  /** The Payhip product key (the part after payhip.com/b/) of the whole world, for worlds that are sold. */
  payhip?: string;
  /** A direct download, for free worlds. */
  download?: string;
  /** In bytes. */
  size: number;
  pics: Pic[];
  /** The teaser video in public/ (no sound) and its first picture, shown first in the gallery. */
  video?: { src: string; poster: ImageMetadata };
  routes: Route[];
  /** The real event the routes follow, named only as a fact: linked from the page, which says ORQWA isn't
   *  affiliated with it. Never in the world's or its routes' names. */
  event?: { name: string; url: { en: string; de: string } };
  /** The sources the data's terms ask to be named wherever the world is shown, as one sentence. */
  credits: string;
  /** Devices the world was tested on; smooth means full detail ran well. */
  tested: { name: string; /** In GB. */ memory: number; smooth: boolean }[];
  /** Shown large at the top of the page. */
  featured?: boolean;
  /** Only shown while developing (npm run dev), never built into the site. */
  draft?: boolean;
}

// The sources of both Swiss worlds, named as their data's terms ask (orqwa-worlds <world>/LICENSING.md):
// swisstopo, Canton Bern's cadastral survey and the federal building register, then the CC0 materials.
const SWISS_CREDITS = 'Built with the help of geodata © swisstopo (modified), Amtliche Vermessung © Amt für Geoinformation des Kantons Bern, the Eidg. Gebäude- und Wohnungsregister of the Bundesamt für Statistik, and CC0 materials from ambientCG and Poly Haven.';

// The devices the worlds were tested on; more to come.
const TESTED: World['tested'] = [
  { name: 'Mac (M5 Pro)', memory: 64, smooth: true },
  { name: 'Samsung Galaxy S25 Ultra', memory: 12, smooth: true },
];

const brienz: World = {
  slug: 'lake-brienz',
  name: 'Lake Brienz',
  region: 'Interlaken – Brienz · Bernese Oberland',
  country: 'CH',
  blurb: 'Follow the turquoise waters of Lake Brienz, surrounded by the impressive mountains of the Bernese Oberland. Ride through the charming Swiss villages of Interlaken, Ringgenberg, Niederried and Oberried all the way up to Brienz, past traditional wooden chalets and along scenic lakeside roads. With gentle gradients and stunning mountain views, this route is ideal for a relaxed and enjoyable ride.',
  price: 3.49,
  payhip: 'S1Hf3',
  size: 957_923_025,
  video: { src: 'media/worlds/lake-brienz-teaser.mp4', poster: brienzTeaser },
  pics: [
    { src: brienzOberried, alt: 'Lake Brienz from above, with Oberried on the shore and the road along the lake' },
    { src: brienzTunnels, alt: 'The road beside the railway and its tunnels, seen from above' },
    { src: brienzRinggenberg, alt: 'The roofs of Ringgenberg above the lake, the valley to Brienz behind' },
    { src: brienzViaduct, alt: 'The road through a village beside the railway viaduct, seen from above' },
    { src: brienzNiederried, alt: 'Riding below a rock wall above the lake, near Niederried' },
    { src: brienzShore, alt: 'The road between the forest and the water, seen from above' },
    { src: brienzViaductRide, alt: 'The railway viaduct above the lake shore and the road below it' },
    { src: brienzEbligen, alt: 'Riding beside the lake under the trees at Ebligen' },
    { src: brienzArrival, alt: 'Riding the last straight into Brienz, the lake on the right' },
    { src: brienzAerial, alt: 'Meadows and forest above the lake, the mountains of the Bernese Oberland behind' },
  ],
  routes: [{
    name: 'Interlaken – Brienz',
    km: brienzProfile.length_km,
    climb: brienzProfile.gain_m,
    start: brienzProfile.start_m,
    top: brienzProfile.top_m,
    profile: brienzProfile.profile as [number, number][],
  }],
  credits: SWISS_CREDITS,
  tested: TESTED,
  featured: true,
};

const twann: World = {
  slug: 'twann-chasseral',
  name: 'Twann – Chasseral',
  region: 'Lake Biel · Swiss Jura',
  country: 'CH',
  blurb: 'The course from your first ride, as a detailed 3D world: the vineyards above Lake Biel, the Jura forest and the tower on the summit. Free to download and ride offline.',
  price: 0,
  download: SAMPLE_WORLD.url,
  size: SAMPLE_WORLD.size,
  video: { src: 'media/worlds/twann-chasseral-teaser.mp4', poster: twannTeaser },
  pics: [
    { src: twannVineyards, alt: 'Twann and its vineyards on the shore of Lake Biel, seen from above' },
    { src: twannVineyardsRide, alt: 'Riding up through the vineyards above Twann, the village and the lake below' },
    { src: twannRidge, alt: 'Riding the open ridge, with the Seeland and its lakes far below' },
    { src: twannSummitAerial, alt: 'The road winding up the last grassy ridge to the Chasseral tower, seen from above' },
    { src: twannSummit, alt: 'Riding the last metres to the Chasseral transmitter tower' },
  ],
  routes: [{
    name: 'Twann – Chasseral',
    km: twannProfile.length_km,
    climb: twannProfile.gain_m,
    start: firstCourse.start_m,
    top: firstCourse.summit_m,
    profile: twannProfile.profile as [number, number][],
  }],
  credits: SWISS_CREDITS,
  tested: TESTED,
};

// Planned: a second Lake Brienz route on the south shore, by Bönigen to Iseltwald, drawn along
// swissTLM3D's roads but not built into the world yet. No road goes all round the lake: between
// Iseltwald and Brienz the south shore has only the motorway. Shown only while developing (npm run dev),
// to see the world sold whole or route by route; the prices and the Payhip keys marked PLANNED are
// placeholders, and the world as a whole would need a Payhip product of its own.
const planned = import.meta.env.DEV ? (await import('./brienz-south-profile.json')).default : null;
if (planned) {
  brienz.routes = [{ ...brienz.routes[0], price: brienz.price, payhip: brienz.payhip }, {
    name: 'Interlaken – Iseltwald',
    km: planned.length_km,
    climb: planned.gain_m,
    start: planned.start_m,
    top: planned.top_m,
    profile: planned.profile as [number, number][],
    price: 2.49,
    payhip: 'PLANNED',
  }];
  Object.assign(brienz, { price: 4.99, payhip: 'PLANNED' });
}

// The pass roads round Andermatt that the Alpenbrevet's four 2026 courses ride (orqwa-worlds
// alpenbrevet/), one route each, easiest first. Named by its passes, not by the event: the text
// refers to the event as a fact only (alpenbrevet/LICENSING.md, "The event's name"); its name in the
// world's or routes' names would need the organiser's permission.
// The pictures, prices and Payhip keys marked PLANNED are placeholders.
const gotthardRoute = (name: string, id: Exclude<keyof typeof gotthardProfiles, 'source'>, price: number): Route => {
  const p = gotthardProfiles[id];
  return { name, km: p.length_km, climb: p.gain_m, start: p.start_m, top: p.top_m, profile: p.profile as [number, number][], price, payhip: 'PLANNED' };
};

const gotthard: World = {
  slug: 'swiss-alpine-passes',
  name: 'Swiss Alpine Passes',
  region: 'Andermatt · Central Swiss Alps',
  country: 'CH',
  blurb: 'Ride the 2026 courses of the Swiss Cycling Alpenbrevet at home, without traffic and in any season. Four routes over the pass roads round Andermatt, true to their gradients, from 64 km over two passes to 268 km over five, the cobbled Tremola included.',
  event: { name: 'Swiss Cycling Alpenbrevet', url: { en: 'https://alpenbrevet.ch/en/', de: 'https://alpenbrevet.ch/' } },
  price: 9.99,
  payhip: 'PLANNED',
  // The world with all four routes (alpenbrevet.oqx); each route alone is 2.6 to 9.7 GB.
  size: 10_669_619_484,
  pics: [
    { src: gotthardTremolaAerial, alt: 'A hairpin of the Tremola on its stone walls, seen from above' },
    { src: gotthardTremola, alt: 'Riding the cobbled Tremola, the old Gotthard road, between its walls' },
    { src: gotthardPass, alt: 'Riding over the Gotthard Pass between bare grey mountains' },
    { src: gotthardNufenen, alt: 'Riding the last metres to the top of the Nufenen Pass' },
    { src: gotthardBedretto, alt: 'Riding down the Val Bedretto, forest on the slopes' },
    { src: gotthardHospental, alt: 'The road through Hospental, the valley to Andermatt behind, seen from above' },
  ],
  routes: [
    gotthardRoute('Ulrichen – Nufenen – Gotthard', 'nufenen-gotthard', 2.99),
    gotthardRoute('Gotthard – Nufenen – Furka', 'three-passes', 3.99),
    gotthardRoute('Oberalp – Lukmanier – Nufenen – Furka', 'four-passes', 4.99),
    gotthardRoute('Susten – Grimsel – Nufenen – Lukmanier – Oberalp', 'five-passes', 5.99),
  ],
  credits: 'Built with the help of geodata © swisstopo (modified), the cadastral surveys © Amt für Geoinformation des Kantons Bern, Lisag AG (Canton Uri), Canton Valais and Amministrazione cantonale – Canton Ticino, the Eidg. Gebäude- und Wohnungsregister of the Bundesamt für Statistik, and CC0 materials from ambientCG and Poly Haven.',
  // Not tested on any device yet.
  tested: [],
  draft: true,
};

export const worlds: World[] = [brienz, gotthard, twann].filter((w) => !w.draft || import.meta.env.DEV);

/** The routes sold one by one; none in a world of one route, where the route is the world. */
export const singles = (w: World) => (w.routes.length > 1 ? w.routes.filter((r) => r.price) : []);
/** The lowest price of a single route. */
export const fromPrice = (w: World) => Math.min(...singles(w).map((r) => r.price!));
/** What the whole world saves over buying each of its routes on its own, if every route is sold. */
export const saving = (w: World) =>
  singles(w).length === w.routes.length ? Math.max(0, Math.round((singles(w).reduce((a, r) => a + r.price!, 0) - w.price) * 100) / 100) : 0;

// A Buy button without its Payhip product would lead nowhere, so the site isn't built with one.
if (!import.meta.env.DEV) {
  for (const w of worlds) {
    for (const item of [w, ...singles(w)]) {
      if (item.price && !item.payhip) throw new Error(`worlds.ts: ${w.slug}: "${item.name}" has a price but no Payhip key`);
    }
  }
}

/** A country's name in the page's language, from its ISO code. */
export const countryName = (code: string, lang: string) =>
  new Intl.DisplayNames([lang], { type: 'region' }).of(code) ?? code;

export const totalKm = (w: World) => w.routes.reduce((a, r) => a + r.km, 0);
export const maxClimb = (w: World) => Math.max(...w.routes.map((r) => r.climb));
export const summit = (w: World) => Math.max(...w.routes.map((r) => r.top));
