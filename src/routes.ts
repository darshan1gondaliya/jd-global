import { PageRoute } from './data/companyData';
import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_ORIGIN } from './photos';

export const VALID_PAGES: PageRoute[] = ['home', 'services', 'projects', 'about', 'contact'];

export function pageFromPath(pathname: string): PageRoute {
  const segment = pathname.replace(/^\/+|\/+$/g, '').split('/')[0]?.toLowerCase() ?? '';
  if (VALID_PAGES.includes(segment as PageRoute)) {
    return segment as PageRoute;
  }
  return 'home';
}

/** Ends in a slash because the pages are served as folders; without it the server redirects. */
export function pathFromPage(page: PageRoute): string {
  return PAGE_META[page].path;
}

export interface PageMeta {
  title: string;
  description: string;
  keywords: string;
  image: string;
  imageAlt: string;
  path: string;
}

const sharedKeywords =
  'JD Global Green Energy, Solar EPC Rajkot, IPP Gujarat, solar O&M, BESS, wind hybrid, rooftop solar, jdglobalgreen.com';

export const PAGE_META: Record<PageRoute, PageMeta> = {
  home: {
    title: 'JD Global Green Energy Private Limited | Solar EPC, IPP, O&M, BESS & Hybrid',
    description:
      'Powering a Greener Tomorrow. JD Global Green Energy Private Limited designs, builds, owns, and maintains solar, wind, hybrid, and battery storage plants from Rajkot, Gujarat.',
    keywords: sharedKeywords,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    path: '/',
  },
  services: {
    title: 'Solar EPC, IPP, O&M, BESS & Wind Hybrid Services | JD Global Green Energy',
    description:
      'Turnkey Solar EPC, independent power generation, plant O&M, battery energy storage, and wind-solar hybrid projects engineered in Rajkot for industries across India.',
    keywords: 'Solar EPC, IPP power purchase, solar O&M, BESS storage, wind hybrid, rooftop solar Gujarat',
    image: `${SITE_ORIGIN}/photos/solar-farm.jpg`,
    imageAlt: 'Utility-scale solar farm engineered by JD Global Green Energy in Gujarat',
    path: '/services/',
  },
  projects: {
    title: 'Solar O&M References | JD Global Green Energy',
    description:
      'Solar O&M references for ground-mounted plants, with the company name and site location from each work record. Capacities and plant equipment are taken from the operating records.',
    keywords: 'solar O&M portfolio, ground-mounted solar maintenance, JD Global Green Energy',
    image: `${SITE_ORIGIN}/photos/aerial-solar.jpg`,
    imageAlt: 'Aerial view of a utility-scale solar park delivered by JD Global Green Energy',
    path: '/projects/',
  },
  about: {
    title: 'About JD Global Green Energy Private Limited | Rajkot, Gujarat',
    description:
      'Meet JD GLOBAL GREEN ENERGY PRIVATE LIMITED, led by Director Dharmesh Desani from Kothariya, Rajkot, Gujarat.',
    keywords: 'JD Global Green Energy about, Dharmesh Desani, Rajkot renewable company, GSTIN 24AAHCJ7387H1Z6',
    image: `${SITE_ORIGIN}/photos/engineers.jpg`,
    imageAlt: 'Engineers at a JD Global Green Energy renewable power site',
    path: '/about/',
  },
  contact: {
    title: 'Contact & Free Quote | JD Global Green Energy, Rajkot',
    description:
      'Request a solar, wind, hybrid, or BESS proposal. Call +91 9662311964 or email info@jdglobalgreen.com. Galaxy Industrial Area, Kothariya, Rajkot, Gujarat 360022.',
    keywords: 'solar quote Rajkot, JD Global Green Energy contact, info@jdglobalgreen.com',
    image: `${SITE_ORIGIN}/photos/rooftop-sunset.jpg`,
    imageAlt: 'Industrial rooftop solar plant at sunset in Rajkot, Gujarat',
    path: '/contact/',
  },
};

export function canonicalUrl(page: PageRoute): string {
  return `${SITE_ORIGIN}${pathFromPage(page)}`;
}
