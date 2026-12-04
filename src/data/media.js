/*
 * ALL placeholder imagery lives here.
 *
 * Every image on the site is referenced by a key from this file, so swapping
 * placeholders for real footage stills or photos is a one-line change:
 *
 *   1. Drop your file in /public/media/ (e.g. /public/media/hero-reel.jpg)
 *   2. Replace the value below with that path: hero: '/media/hero-reel.jpg'
 *
 * Values may be a full URL, a /public path, or an Unsplash photo id (photo-xxxx).
 * When real videos are ready, add a `video` entry next to the image in the
 * data files (see Media.jsx: it plays `video` when given, `src` is the poster).
 */

const u = (id) => `unsplash:${id}`;

export const MEDIA = {
  // Hero reel cards
  reel1: u('1492691527719-9d1e07e534b4'),
  reel2: u('1574717024653-61fd2cf4d44d'),
  reel3: u('1559028012-481c04fa702d'),
  reel4: u('1478737270239-2f02b77fc618'),
  reel5: u('1551288049-bebda4e38f71'),
  reel6: u('1542038784456-1ea8e935640e'),
  reel7: u('1626785774573-4b799315345d'),
  reel8: u('1540575467063-178a50c2df87'),
  reel9: u('1531297484001-80022131f5a1'),

  // Divisions
  branding: u('1561070791-2526d30994b5'),
  video: u('1516035069371-29a1b244cc32'),
  motion: u('1550745165-9bc0b252726f'),
  marketing: u('1460925895917-afdab827c52f'),
  web: u('1559028012-481c04fa702d'),
  software: u('1461749280684-dccba630e2f6'),
  content: u('1590602847861-f357a9332bbc'),
  ai: u('1531297484001-80022131f5a1'),

  // Industries
  retail: u('1441986300917-64674bd600d8'),
  realestate: u('1560518883-ce09059eeffa'),
  hospitality: u('1517248135467-4c7edcad34c4'),
  healthcare: u('1576091160399-112ba8d25d1d'),
  education: u('1531403009284-440f080d1e12'),
  corporate: u('1497366216548-37526070297c'),
  technology: u('1518770660439-4636190af475'),
  events: u('1505373877841-8d25f7d46678'),

  // Studio / about / process
  studio: u('1522071820081-009f0129c71c'),
  meeting: u('1552664730-d307ca884978'),
  workshop: u('1600880292203-757bb62b4baf'),
  editing: u('1574717024653-61fd2cf4d44d'),
  sketch: u('1581291518857-4e27b48ff24e'),
  set: u('1598488035139-bdbb2231ce04'),
  desk: u('1519389950473-47ba0277781c'),
  analytics: u('1551288049-bebda4e38f71'),
  office: u('1504384308090-c894fdcc538d'),
  camera: u('1492691527719-9d1e07e534b4'),
  lens: u('1516035069371-29a1b244cc32'),
  social: u('1512941937669-90a1b58e7e9c'),
  code: u('1542831371-29b0f74f9713'),
  ux: u('1586717791821-3f44a563fa4c'),
  ecommerce: u('1556742049-0cfed4f6a45d'),
  food: u('1414235077428-338989a2e8c0'),
  circuit: u('1550751827-4bd374c3f58b'),
  laptop: u('1517694712202-14dd9538aa97'),
  charts: u('1504868584819-f8e8b4b6d7e3'),
  tablet: u('1558655146-9f40138edfeb'),
  team2: u('1556761175-5973dc0f32e7'),
  team3: u('1542744173-8e7e53415bb0'),

  // Portraits (testimonials, team)
  p1: u('1494790108377-be9c29b29330'),
  p2: u('1507003211169-0a1dd7228f2d'),
  p3: u('1500648767791-00dcc994a43e'),
  p4: u('1438761681033-6461ffad8d80'),
  p5: u('1580489944761-15a19d654956'),
  p6: u('1472099645785-5658abf4ff4e'),
};

/** Resolve a media key / id / url into a usable src at a given width. */
export function resolveMedia(ref, w = 1200) {
  const v = MEDIA[ref] ?? ref;
  if (!v) return '';
  if (v.startsWith('unsplash:')) {
    return `https://images.unsplash.com/photo-${v.slice(9)}?auto=format&fit=crop&w=${w}&q=72`;
  }
  return v;
}

export function srcSet(ref, widths = [480, 800, 1200, 1800]) {
  const v = MEDIA[ref] ?? ref;
  if (!v || !v.startsWith('unsplash:')) return undefined;
  return widths.map((w) => `${resolveMedia(ref, w)} ${w}w`).join(', ');
}
