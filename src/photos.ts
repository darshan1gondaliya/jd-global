export const PHOTOS = {
  hero: '/photos/hero-solar-wind.jpg',
  aerial: '/photos/aerial-solar.jpg',
  rooftopSunset: '/photos/rooftop-sunset.jpg',
  rooftop: '/photos/rooftop.jpg',
  solarPanels: '/photos/solar-panels.jpg',
  solarFarm: '/photos/solar-farm.jpg',
  wind: '/photos/wind-hills.jpg',
  sunset: '/photos/sunset-fields.jpg',
  transmission: '/photos/transmission.jpg',
  technician: '/photos/technician.jpg',
  maintenance: '/photos/maintenance.jpg',
  engineers: '/photos/engineers.jpg',
  bess: '/photos/bess.jpg',
  band: '/photos/project-band.jpg',
  logo: '/photos/jd-global-green-energy-logo.jpg',
  logoTransparent: '/photos/jd-global-green-energy-logo-transparent.png',
} as const;

// WebP copies of public/photos, named <photo>-<width>.webp. The pages show these, so when a
// photo in public/photos is replaced, its copies in src/webp must be replaced too.
const WEBP = import.meta.glob<string>('./webp/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const SRC_SETS: Record<string, string> = {};
for (const [file, url] of Object.entries(WEBP)) {
  const match = file.match(/([^/]+)-(\d+)\.webp$/);
  if (match) {
    const [, name, width] = match;
    SRC_SETS[name] = `${SRC_SETS[name] ? `${SRC_SETS[name]}, ` : ''}${url} ${width}w`;
  }
}

/** Resized WebP candidates for a PHOTOS path, for use as an <img> srcSet. */
export function webpSrcSet(src: string): string | undefined {
  return SRC_SETS[src.replace(/^.*\//, '').replace(/\.\w+$/, '')];
}

/** Centre square of the hero photo: all that a phone-shaped hero shows of it. */
export const HERO_MOBILE = WEBP['./webp/hero-solar-wind-mobile.webp'];

export const LOGO_ALT =
  'JD Global Green Energy Private Limited logo with a globe, solar panel, wind turbines, and sun';

export const SERVICE_PHOTOS: Record<string, { src: string; alt: string }> = {
  'solar-epc': { src: PHOTOS.solarPanels, alt: 'Ground-mounted solar panels in sunlight' },
  ipp: { src: PHOTOS.transmission, alt: 'Power lines carrying generated electricity' },
  om: { src: PHOTOS.technician, alt: 'Technician inspecting a solar array' },
  bess: { src: PHOTOS.bess, alt: 'Battery energy storage containers beside a solar plant' },
  'wind-hybrid': { src: PHOTOS.wind, alt: 'Wind turbines on green hills' },
};

export const PROJECT_PHOTOS: Record<string, { src: string; alt: string }> = {
  'tracker-ground-mount-om': {
    src: PHOTOS.solarFarm,
    alt: 'Illustrative view of a ground-mounted solar plant, not the client site',
  },
  'utility-ground-mount-om': {
    src: PHOTOS.aerial,
    alt: 'Illustrative aerial view of a solar plant, not the client site',
  },
  'inverter-amc-six': {
    src: PHOTOS.technician,
    alt: 'Illustrative view of inverter maintenance, not the client site',
  },
  'inverter-repair-15mw': {
    src: PHOTOS.maintenance,
    alt: 'Illustrative view of solar plant maintenance, not the client site',
  },
  'inverter-repair-rate-contract': {
    src: PHOTOS.engineers,
    alt: 'Illustrative view of engineers at a solar site, not the client site',
  },
};

export const SITE_ORIGIN = 'https://www.jdglobalgreen.com';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/photos/hero-solar-wind.jpg`;
export const DEFAULT_OG_IMAGE_ALT =
  'Solar panels and wind turbines on a green hillside — JD Global Green Energy';
