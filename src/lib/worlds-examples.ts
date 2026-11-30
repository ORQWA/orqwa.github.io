// Example worlds, to see the Worlds page filled while developing. Every one is a draft, so none of
// them is built into the site; prices, figures and Payhip keys are made up. Replace them with the
// real worlds in worlds.ts as they go on sale.
import type { World, Route } from './worlds';
import furkaDrone from '../../orqwa-docs/images/showcase/alpenbrevet-furka-drone.jpg';
import furkaGroup from '../../orqwa-docs/images/showcase/alpenbrevet-furka-group-climb.jpg';
import oberalp from '../../orqwa-docs/images/showcase/alpenbrevet-oberalpsee-evening.jpg';
import fujiEvening from '../../orqwa-docs/images/showcase/fuji-lake-evening.jpg';
import fujiSpring from '../../orqwa-docs/images/showcase/fuji-lake-spring-group.jpg';
import wadaHairpins from '../../orqwa-docs/images/showcase/wada-hairpin-autumn-group.jpg';
import wadaEvening from '../../orqwa-docs/images/showcase/wada-autumn-evening.jpg';
import scheideggMeadow from '../../orqwa-docs/images/showcase/grosse-scheidegg-meadow.jpg';
import scheideggWinter from '../../orqwa-docs/images/showcase/grosse-scheidegg-winter.jpg';
import nesque from '../../orqwa-docs/images/showcase/nesque-gorge-autumn.jpg';
import saimaaEvening from '../../orqwa-docs/images/showcase/saimaa-ridge-evening.jpg';
import saimaaSide from '../../orqwa-docs/images/showcase/saimaa-ridge-side.jpg';

type Shape = 'climb' | 'hairpins' | 'rolling';

/** A made-up route with a smooth profile of the given shape. */
function route(name: string, km: number, start: number, top: number, shape: Shape): Route {
  let seed = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const ph = [rnd() * 6, rnd() * 6, rnd() * 6];
  const raw: number[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    raw.push(shape === 'rolling'
      ? .5 + .28 * Math.sin(t * 9 + ph[0]) + .16 * Math.sin(t * 23 + ph[1]) + .06 * Math.sin(t * 51 + ph[2])
      : (shape === 'hairpins' ? Math.pow(t, 1.15) : t < .12 ? t * .5 : .06 + (t - .12) / .88 * .94)
        + .025 * Math.sin(t * 31 + ph[0]) + .015 * Math.sin(t * 73 + ph[1]));
  }
  const lo = Math.min(...raw), hi = Math.max(...raw);
  const profile = raw.map((h, i): [number, number] => [i / 120 * km, Math.round(start + (h - lo) / (hi - lo) * (top - start))]);
  const climb = profile.reduce((a, [, m], i) => a + Math.max(0, m - (profile[i - 1]?.[1] ?? m)), 0);
  return { name, km, climb: Math.round(climb), start, top, profile };
}

const tested = [
  { name: 'MacBook Air M1', smooth: true },
  { name: 'Windows PC, GeForce GTX 1660', smooth: true },
  { name: 'Samsung Galaxy Tab S9', smooth: true },
  { name: 'Lenovo Tab M10 (2020)', smooth: false },
];
const GB = 1024 ** 3;

export const exampleWorlds: World[] = [
  {
    slug: 'alpenbrevet', name: 'Alpenbrevet', region: 'Furka, Nufenen and Oberalp · Swiss Alps',
    blurb: 'Three of the great Alpine passes around Andermatt, with the hairpins below the Rhone Glacier, the long valley up to the Nufenen and the lake on the Oberalp. Climb them one by one or link them into a full day.',
    price: 14, payhip: 'EXAMPLE', size: 2.4 * GB, featured: true, draft: true, tested,
    pics: [
      { src: furkaDrone, alt: 'The Furka road winding up from Gletsch, seen from above' },
      { src: furkaGroup, alt: 'A group climbing the Furka, with the HUD and the list of riders' },
      { src: oberalp, alt: 'Evening light on the Oberalpsee' },
    ],
    routes: [
      route('Furka from Realp', 12.9, 1538, 2429, 'climb'),
      route('Furka from Gletsch', 10.4, 1757, 2429, 'hairpins'),
      route('Nufenen from Ulrichen', 13.2, 1347, 2478, 'climb'),
      route('Oberalp from Andermatt', 10.1, 1437, 2044, 'climb'),
    ],
  },
  {
    slug: 'fuji-five-lakes', name: 'Fuji Five Lakes', region: 'Lake Kawaguchi and Lake Saiko · Japan',
    blurb: 'Flat, fast shore roads around the lakes below Mount Fuji, with a longer loop that links two of them.',
    price: 9, payhip: 'EXAMPLE', size: 1.6 * GB, draft: true, tested,
    pics: [
      { src: fujiEvening, alt: 'Evening sun over the lake below Mount Fuji' },
      { src: fujiSpring, alt: 'A group riding along a lake below Mount Fuji' },
    ],
    routes: [route('Kawaguchi shore loop', 19.8, 833, 905, 'rolling'), route('Two lakes', 38.5, 833, 1010, 'rolling')],
  },
  {
    slug: 'wada-pass', name: 'Wada Pass', region: 'Nagano · Japan',
    blurb: 'A steady climb through deep forest to a quiet pass in the Japanese Alps, with tight hairpins near the top.',
    price: 9, payhip: 'EXAMPLE', size: 1.3 * GB, draft: true, tested,
    pics: [
      { src: wadaHairpins, alt: 'A group on hairpins in the forest, seen from above' },
      { src: wadaEvening, alt: 'A forest and the hills at evening' },
    ],
    routes: [route('Wada Pass from Nagakubo', 17.6, 720, 1531, 'hairpins')],
  },
  {
    slug: 'grosse-scheidegg', name: 'Grosse Scheidegg', region: 'Grindelwald – Meiringen · Bernese Oberland',
    blurb: 'A narrow road under the north face of the Wetterhorn, closed to traffic and open to bikes, from either side of the pass.',
    price: 9, payhip: 'EXAMPLE', size: 1.5 * GB, draft: true, tested,
    pics: [
      { src: scheideggMeadow, alt: 'Meadows on the Grosse Scheidegg' },
      { src: scheideggWinter, alt: 'Riding through snow below the Wetterhorn' },
    ],
    routes: [route('From Grindelwald', 11.2, 1034, 1962, 'climb'), route('From Meiringen', 22.8, 595, 1962, 'hairpins')],
  },
  {
    slug: 'gorges-de-la-nesque', name: 'Gorges de la Nesque', region: 'Vaucluse · Provence',
    blurb: 'A gentle, constant climb along a canyon wall, through rock tunnels, to the viewpoint over the gorge below Mont Ventoux.',
    price: 9, payhip: 'EXAMPLE', size: 1.2 * GB, draft: true, tested,
    pics: [{ src: nesque, alt: 'The road along the Gorges de la Nesque' }],
    routes: [route('Villes-sur-Auzon to Monieux', 21.4, 255, 735, 'climb')],
  },
  {
    slug: 'saimaa-ridge', name: 'Saimaa Ridge', region: 'Punkaharju · Finland',
    blurb: 'A pine ridge between two lakes, with short rollers and water on both sides. Good for long, steady endurance rides.',
    price: 7, payhip: 'EXAMPLE', size: 0.9 * GB, draft: true, tested,
    pics: [
      { src: saimaaEvening, alt: 'The Saimaa ridge between two lakes at evening' },
      { src: saimaaSide, alt: 'Riding along the pine ridge, water on both sides' },
    ],
    routes: [route('Punkaharju ridge', 24.6, 79, 128, 'rolling')],
  },
];
