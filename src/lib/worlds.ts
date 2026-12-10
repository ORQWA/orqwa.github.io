// The worlds on the Worlds page. Payhip only takes the payment and delivers the file; everything a
// rider sees before checkout comes from this list. Texts are in English and translated with t().
// A world is sold whole, with all its routes; in a world of several routes each route can also be
// sold on its own, as its own Payhip product.
import type { ImageMetadata } from 'astro';
import { SAMPLE_WORLD } from './assets';
import twannProfile from './twann-profile.json';
import firstCourse from './first-course.json';
import brienzProfiles from './brienz-profiles.json';
// The worlds' pictures are teaser shots in orqwa-worlds (worlds/<world>/teaser/), the best of them
// where a world has many, in route order after the first.
import twannVineyards from '../assets/shots/twann-aerial-vineyards.jpg';
import twannVineyardsRide from '../assets/shots/twann-free-vineyards.jpg';
import twannRidge from '../assets/shots/twann-free-ridge.jpg';
import twannSummitAerial from '../assets/shots/twann-aerial-summit.jpg';
import twannSummit from '../assets/shots/twann-free-summit.jpg';
import twannTeaser from '../assets/shots/twann-teaser-poster.jpg';
import brienzAerial from '../assets/shots/brienz-aerial-brienz.jpg';
import brienzNiederried from '../assets/shots/brienz-drone-niederried.jpg';
import brienzNiederriedRide from '../assets/shots/brienz-ride-niederried.jpg';
import brienzGiessbach from '../assets/shots/brienz-aerial-giessbach.jpg';
import brienzSouthShore from '../assets/shots/brienz-free-south-shore.jpg';
import brienzIseltwald from '../assets/shots/brienz-aerial-iseltwald.jpg';
import brienzIseltwaldRide from '../assets/shots/brienz-ride-iseltwald.jpg';
import brienzLuetschine from '../assets/shots/brienz-drone-luetschine.jpg';
import brienzGrindelwald from '../assets/shots/brienz-aerial-grindelwald.jpg';
import brienzScheideggUp from '../assets/shots/brienz-aerial-scheidegg-grindelwald.jpg';
import brienzWetterhorn from '../assets/shots/brienz-free-wetterhorn.jpg';
import brienzScheidegg from '../assets/shots/brienz-ride-grosse-scheidegg.jpg';
import brienzScheideggDown from '../assets/shots/brienz-aerial-scheidegg-meiringen.jpg';
import brienzRosenlaui from '../assets/shots/brienz-drone-rosenlaui.jpg';
import brienzTeaser from '../assets/shots/brienz-teaser-poster.jpg';
import gotthardProfiles from './gotthard-profiles.json';
// Swiss Alpine Passes' shots, rendered in native ORQWA at Ultra (its README.md, Teaser). The Tremola's
// are left out until its fixes are rendered.
import alpineFurka from '../assets/shots/alpine-aerial-furka.jpg';
import alpineAndermatt from '../assets/shots/alpine-aerial-andermatt.jpg';
import alpineSchoellenen from '../assets/shots/alpine-free-schoellenen.jpg';
import alpineWassen from '../assets/shots/alpine-free-wassen.jpg';
import alpineSusten from '../assets/shots/alpine-ride-susten.jpg';
import alpineGadmen from '../assets/shots/alpine-free-gadmen.jpg';
import alpineGuttannen from '../assets/shots/alpine-ride-guttannen.jpg';
import alpineGrimsel from '../assets/shots/alpine-aerial-grimsel.jpg';
import alpineGrimselRide from '../assets/shots/alpine-ride-grimsel-lake.jpg';
import alpineBelvedere from '../assets/shots/alpine-free-belvedere.jpg';
import alpineRealp from '../assets/shots/alpine-ride-realp.jpg';
import alpineObergesteln from '../assets/shots/alpine-free-obergesteln.jpg';
import alpineNufenen from '../assets/shots/alpine-free-nufenen.jpg';
import alpineBedretto from '../assets/shots/alpine-ride-bedretto.jpg';
import alpineGotthard from '../assets/shots/alpine-free-gotthard-lakes.jpg';
import alpineFaido from '../assets/shots/alpine-ride-faido.jpg';
import alpineBiasca from '../assets/shots/alpine-aerial-biasca.jpg';
import alpineLukmanier from '../assets/shots/alpine-aerial-lukmanier.jpg';
import alpineDisentis from '../assets/shots/alpine-aerial-disentis.jpg';
import alpineSedrun from '../assets/shots/alpine-free-sedrun.jpg';
import alpineOberalp from '../assets/shots/alpine-ride-oberalp-lake.jpg';
import alpineTeaser from '../assets/shots/alpine-teaser-poster.jpg';
// The maps, last in each gallery, are the world files' preview.png (their card in ORQWA's library):
// every route drawn on the terrain. Twann – Chasseral from the free .oqx file, Lake Brienz and Swiss
// Alpine Passes from their builds in orqwa-worlds (worlds/<world>/build/world/).
import brienzMap from '../assets/maps/lake-brienz.png';
import twannMap from '../assets/maps/twann-chasseral.png';
import gotthardMap from '../assets/maps/swiss-alpine-passes.png';
import routeLines from './route-lines.json';

/** The currency of the prices, as Payhip charges them. */
export const CURRENCY = 'USD';
/** A price as the page shows it: whole amounts without cents (9), others with both digits (3.49). */
export const money = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(2));
export const payhipUrl = (key: string) => `https://payhip.com/b/${key}`;
/** The oldest ORQWA that opens the worlds: the first with licence keys. */
export const MIN_ORQWA = '0.7.1';
/** ORQWA's graphics presets, lightest first, as its settings name them. */
export const PRESETS = ['Low', 'Medium', 'High', 'Ultra'] as const;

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
  /** The route seen from above, as [east, north] in metres. */
  line?: [number, number][];
  /** The route on its own, in a world of several routes: its price in CURRENCY and Payhip product key. */
  price?: number;
  payhip?: string;
}
export interface Device {
  name: string;
  /** In GB. */
  memory: number;
  /** The average frame rate at each of PRESETS over every route of the world ridden end to end,
   *  as orqwa-worlds measures it (worlds/<world>/memory.md); null for a preset not ridden. */
  fps?: [number | null, number | null, number | null, number | null];
  smooth?: boolean;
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
  /** The same as source notes laid on the world's picture when it is the featured world on the
   *  home page: the data's terms ask for a visible note where it is shown. Names, so not
   *  translated. */
  picCredit: string;
  /** Devices the world was tested on: its measured frame rate where there is one, else whether
   *  full detail ran smoothly. */
  tested: Device[];
  /** The ORQWA version the tested devices ran the world on. */
  testedWith?: string;
  /** The most memory ORQWA needs to ride any of the world's routes end to end, at each of PRESETS,
   *  in GB, as orqwa-worlds measures it (worlds/<world>/memory.md). */
  memory?: [number, number, number, number];
  /** Shown with its pictures and routes, but not on sale yet: no price and no Buy. */
  soon?: boolean;
  /** Shown large at the top of the page. */
  featured?: boolean;
  /** Only shown while developing (npm run dev), never built into the site. */
  draft?: boolean;
}

// The sources of both Swiss worlds, named as their data's terms ask (orqwa-worlds <world>/LICENSING.md):
// swisstopo, Canton Bern's cadastral survey and the federal building register, then the CC0 materials.
const SWISS_CREDITS = 'Built with the help of geodata © swisstopo (modified), Amtliche Vermessung © Amt für Geoinformation des Kantons Bern, the Eidg. Gebäude- und Wohnungsregister of the Bundesamt für Statistik, and CC0 materials from ambientCG and Poly Haven.';
// As source notes on the pictures: the surveys' own wording, the building register shortened.
const SWISS_PIC_CREDIT = '© swisstopo · Amtliche Vermessung © Amt für Geoinformation des Kantons Bern · GWR, BFS';

// The devices the worlds were tested on; more to come. The Mac's frame rates come from each
// world's rides in orqwa-worlds (build/memory/<world>-<date>/): all its frames over all its time.
// They were ridden ten times sped up in a development build, which is slower than a release.
const MAC = { name: 'Mac (M5 Pro)', memory: 64 };
// The phone's come from its rides of each route on Low, ORQWA's preset on Android, also all its
// frames over all its time (orqwa-worlds worlds/<world>/memory.md); the other presets were not ridden.
const S25_ULTRA = { name: 'Samsung Galaxy S25 Ultra', memory: 12 };

// A route of a world built in orqwa-worlds, sold on its own too: its figures and elevation from the
// world's <world>-profiles.json, its line from route-lines.json, both from the build's routes/<id>.json.
type Profiles = Record<string, string | { length_km: number; gain_m: number; start_m: number; top_m: number; profile: number[][] }>;
const builtRoute = (profiles: Profiles, id: Exclude<keyof typeof routeLines, 'source'>, name: string, price: number, payhip: string): Route => {
  const p = profiles[id];
  if (typeof p !== 'object') throw new Error(`worlds.ts: no profile for the route ${id}`);
  return { name, km: p.length_km, climb: p.gain_m, start: p.start_m, top: p.top_m, profile: p.profile as [number, number][],
    line: routeLines[id] as [number, number][], price, payhip };
};

// Four routes from Interlaken Ost, stretches of one line round the lake and over the Grosse
// Scheidegg (orqwa-worlds worlds/lake-brienz/), easiest first. The prices are as its Payhip
// products have them: each step up a route that rides noticeably more, and the world about 60 %
// of its routes. The blurb is the first paragraph of its teaser.md.
const brienz: World = {
  slug: 'lake-brienz',
  name: 'Lake Brienz',
  region: 'Interlaken · Bernese Oberland',
  country: 'CH',
  blurb: 'Four routes from Interlaken Ost around Lake Brienz in the Bernese Oberland. Ride the north shore to Brienz, loop the lake past the Giessbach Grand Hotel and Iseltwald, or climb over the Grosse Scheidegg below the Wetterhorn to Meiringen.',
  price: 6.99,
  payhip: 'S1Hf3',
  // The world with all four routes (lake-brienz.oqx); each route alone is 0.98 to 2.9 GB.
  size: 3_217_207_430,
  video: { src: 'media/worlds/lake-brienz-teaser.mp4', poster: brienzTeaser },
  pics: [
    { src: brienzAerial, alt: 'Lake Brienz from above, Brienz on its shore and the mountains of the Bernese Oberland behind' },
    { src: brienzNiederried, alt: 'The road along the north shore near Niederried, the railway and the lake below, seen from above' },
    { src: brienzNiederriedRide, alt: 'Riding the north shore near Niederried, the lake below on the right' },
    { src: brienzGiessbach, alt: 'The Giessbach Grand Hotel on its wooded promontory above the lake, seen from above' },
    { src: brienzSouthShore, alt: 'Riding the narrow road through the forest on the south shore' },
    { src: brienzIseltwald, alt: 'Iseltwald on its peninsula, the forest of the south shore above it, seen from above' },
    { src: brienzIseltwaldRide, alt: 'Riding into Iseltwald, the lake on the right' },
    { src: brienzLuetschine, alt: 'Riding up the Lütschine valley beside the river and the railway, seen from above' },
    { src: brienzGrindelwald, alt: 'The chalets of Grindelwald on their meadows below the mountains, seen from above' },
    { src: brienzScheideggUp, alt: 'The road winding up through the pastures above Grindelwald towards the Grosse Scheidegg, seen from above' },
    { src: brienzWetterhorn, alt: "Climbing through the pasture below the Wetterhorn's cliffs" },
    { src: brienzScheidegg, alt: 'Riding up to the Grosse Scheidegg, the buildings on the pass ahead' },
    { src: brienzScheideggDown, alt: 'From the Grosse Scheidegg down the valley towards Meiringen, seen from above' },
    { src: brienzRosenlaui, alt: 'Riding down beside the Reichenbach near Rosenlaui, seen from above' },
    { src: brienzMap, alt: 'Map of the routes' },
  ],
  routes: [
    builtRoute(brienzProfiles, 'interlaken-brienz', 'Interlaken – Brienz', 1.49, 'QVeiH'),
    builtRoute(brienzProfiles, 'lake-brienz-loop', 'Lake Brienz Loop', 2.99, 'ayF7i'),
    builtRoute(brienzProfiles, 'interlaken-meiringen', 'Interlaken – Grosse Scheidegg – Meiringen', 3.49, 'PKGCX'),
    builtRoute(brienzProfiles, 'grosse-scheidegg-loop', 'Grosse Scheidegg Loop', 3.99, 'DKdoI'),
  ],
  credits: SWISS_CREDITS,
  picCredit: SWISS_PIC_CREDIT,
  tested: [{ ...MAC, fps: [86, 77, 53, 32] }, { ...S25_ULTRA, fps: [41, null, null, null] }],
  testedWith: '0.7.1',
  memory: [4, 5, 6, 8],
  featured: true,
};

const twann: World = {
  slug: 'twann-chasseral',
  name: 'Twann – Chasseral',
  region: 'Lake Biel · Swiss Jura',
  country: 'CH',
  blurb: 'The course of your first ride as a detailed 3D world, free to download. It climbs from the vineyards above Lake Biel through the Jura forest to the Chasseral, the highest summit of the Bernese Jura.',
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
    { src: twannMap, alt: 'Map of the route' },
  ],
  routes: [{
    name: 'Twann – Chasseral',
    km: twannProfile.length_km,
    climb: twannProfile.gain_m,
    start: firstCourse.start_m,
    top: firstCourse.summit_m,
    profile: twannProfile.profile as [number, number][],
    line: routeLines['twann-chasseral'] as [number, number][],
  }],
  credits: SWISS_CREDITS,
  picCredit: SWISS_PIC_CREDIT,
  tested: [{ ...MAC, fps: [210, 98, 76, 48] }],
  testedWith: '0.7.1',
  memory: [3, 4, 5, 7],
};

// The pass roads round Andermatt that the Alpenbrevet's four 2026 courses ride (orqwa-worlds
// worlds/swiss-alpine-passes/), one route each, easiest first. Named by its passes, not by the event:
// the text refers to the event as a fact only (worlds/swiss-alpine-passes/LICENSING.md, "The event's
// name"); its name in the world's or routes' names would need the organiser's permission.
// Coming soon, so not sold yet: the Payhip keys marked PLANNED are placeholders.
const gotthard: World = {
  slug: 'swiss-alpine-passes',
  name: 'Swiss Alpine Passes',
  region: 'Andermatt · Central Swiss Alps',
  country: 'CH',
  blurb: 'Ride the 2026 courses of the Swiss Cycling Alpenbrevet at home, without traffic and in any season. Four routes over seven passes around the Gotthard: the Susten, Grimsel, Nufenen, Lukmanier, Oberalp, Furka and Gotthard.',
  event: { name: 'Swiss Cycling Alpenbrevet', url: { en: 'https://alpenbrevet.ch/en/', de: 'https://alpenbrevet.ch/' } },
  price: 14.99,
  payhip: 'PLANNED',
  // The world with all four routes (swiss-alpine-passes.oqx); each route alone is 2.1 to 9.5 GB.
  size: 10_971_405_737,
  video: { src: 'media/worlds/swiss-alpine-passes-teaser.mp4', poster: alpineTeaser },
  pics: [
    { src: alpineFurka, alt: "Gletsch, the Rhône glacier and the Furka's hairpins, seen from above" },
    { src: alpineAndermatt, alt: "Andermatt in the Urseren valley, the Oberalp road's hairpins above it, seen from above" },
    { src: alpineSchoellenen, alt: 'The hairpins and galleries of the Schöllenen gorge, seen from above' },
    { src: alpineWassen, alt: 'Riding through Wassen between its timber houses' },
    { src: alpineSusten, alt: 'Riding the Susten road between a rock face and a stone parapet' },
    { src: alpineGadmen, alt: 'Riding through Gadmen below the Susten' },
    { src: alpineGuttannen, alt: 'Riding into Guttannen past its church, cliffs above the valley' },
    { src: alpineGrimselRide, alt: 'Climbing to the Grimsel Pass beside a reservoir' },
    { src: alpineGrimsel, alt: 'The Grimselsee, the hairpins to the Grimsel Pass and the Totensee, seen from above' },
    { src: alpineBelvedere, alt: "Riding up to the Hotel Belvédère on the Furka's hairpins" },
    { src: alpineRealp, alt: 'Riding into Realp below the Furka' },
    { src: alpineObergesteln, alt: 'Riding into Obergesteln in the Goms between the railway and the Rhône' },
    { src: alpineNufenen, alt: 'The lakes on the Nufenen, the Bernese Alps beyond' },
    { src: alpineBedretto, alt: 'Riding down the Val Bedretto between meadows and forest' },
    { src: alpineGotthard, alt: 'The hospice on the Gotthard Pass by its lake' },
    { src: alpineFaido, alt: 'Riding through the narrow street of Faido' },
    { src: alpineBiasca, alt: 'The Leventina above Biasca, seen from above' },
    { src: alpineLukmanier, alt: 'The road up to the Lukmanier Pass by the Lago di Santa Maria, seen from above' },
    { src: alpineDisentis, alt: 'Disentis in the Surselva, seen from above' },
    { src: alpineSedrun, alt: 'Riding into Sedrun, its church beside the road' },
    { src: alpineOberalp, alt: 'Riding beside the Oberalpsee and the railway, just past the Oberalp Pass' },
    { src: gotthardMap, alt: 'Map of the routes' },
  ],
  routes: [
    builtRoute(gotthardProfiles, 'nufenen-gotthard', 'Ulrichen – Nufenen – Gotthard', 4.99, 'PLANNED'),
    builtRoute(gotthardProfiles, 'three-passes', 'Gotthard – Nufenen – Furka', 5.99, 'PLANNED'),
    builtRoute(gotthardProfiles, 'four-passes', 'Oberalp – Lukmanier – Nufenen – Furka', 6.99, 'PLANNED'),
    builtRoute(gotthardProfiles, 'five-passes', 'Susten – Grimsel – Nufenen – Lukmanier – Oberalp', 7.99, 'PLANNED'),
  ],
  credits: 'Built with the help of geodata © swisstopo (modified), the cadastral surveys © Amt für Geoinformation des Kantons Bern, Lisag AG (Canton Uri), Canton Valais and Amministrazione cantonale – Canton Ticino, the Eidg. Gebäude- und Wohnungsregister of the Bundesamt für Statistik, and CC0 materials from ambientCG and Poly Haven.',
  picCredit: '© swisstopo · Amtliche Vermessung © Amt für Geoinformation des Kantons Bern · Quelle: Lisag AG, Kanton Wallis · Fonte: Amministrazione cantonale – Canton Ticino · GWR, BFS',
  // Not tested on any device yet, and its memory is measured for one route so far.
  tested: [],
  soon: true,
};

export const worlds: World[] = [brienz, twann, gotthard].filter((w) => !w.draft || import.meta.env.DEV);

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
