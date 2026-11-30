// The worlds on the Worlds page. Payhip only takes the payment and delivers the file; everything a
// rider sees before checkout comes from this list. Texts are in English and translated with t().
import type { ImageMetadata } from 'astro';
import { SAMPLE_WORLD } from './assets';
import twannProfile from './twann-profile.json';
import firstCourse from './first-course.json';
import twannVineyards from '../assets/shots/twann-vineyards.jpg';
import chasseralPlateau from '../assets/shots/chasseral-plateau.jpg';

/** The currency of the prices, as Payhip charges them. */
export const CURRENCY = 'CHF';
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
}
export interface World {
  slug: string;
  name: string;
  region: string;
  blurb: string;
  /** In CURRENCY; 0 for a free world. */
  price: number;
  /** The Payhip product key (the part after payhip.com/b/), for worlds that are sold. */
  payhip?: string;
  /** A direct download, for free worlds. */
  download?: string;
  /** In bytes. */
  size: number;
  pics: Pic[];
  routes: Route[];
  /** Devices the world was tested on; smooth means full detail ran well. */
  tested: { name: string; smooth: boolean }[];
  /** Shown large at the top of the page. */
  featured?: boolean;
  /** Only shown while developing (npm run dev), never built into the site. */
  draft?: boolean;
}

const twann: World = {
  slug: 'twann-chasseral',
  name: 'Twann – Chasseral',
  region: 'Lake Biel · Swiss Jura',
  blurb: 'The course from your first ride, as a detailed 3D world: the vineyards above Lake Biel, the Jura forest and the tower on the summit. Free to download and ride offline.',
  price: 0,
  download: SAMPLE_WORLD.url,
  size: SAMPLE_WORLD.size,
  pics: [
    { src: twannVineyards, alt: 'Climbing through the vineyards above Twann, with Lake Biel and the old village below' },
    { src: chasseralPlateau, alt: 'Riding across open fields towards the Chasseral, its transmitter tower on the ridge ahead' },
  ],
  routes: [{
    name: 'Twann – Chasseral',
    km: twannProfile.length_km,
    climb: twannProfile.gain_m,
    start: firstCourse.start_m,
    top: firstCourse.summit_m,
    profile: twannProfile.profile as [number, number][],
  }],
  // TODO: the devices the sample world was tested on.
  tested: [],
};

// The examples are loaded only while developing, so neither they nor their pictures reach the build.
const examples: World[] = import.meta.env.DEV ? (await import('./worlds-examples')).exampleWorlds : [];

export const worlds: World[] = [...examples, twann].filter((w) => !w.draft || import.meta.env.DEV);

export const totalKm = (w: World) => w.routes.reduce((a, r) => a + r.km, 0);
export const maxClimb = (w: World) => Math.max(...w.routes.map((r) => r.climb));
export const summit = (w: World) => Math.max(...w.routes.map((r) => r.top));
