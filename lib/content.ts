import siteData from "@/content/site.json";
import citiesData from "@/content/cities.json";
import foundersData from "@/content/founders.json";

/* Alle Inhalte der Website kommen aus /content/*.json.
   Bearbeitet werden sie über /admin (Decap CMS) oder direkt auf GitHub. */

export type Site = typeof siteData;

export type City = {
  slug: string;
  name: string;
  live: boolean;
};

export type Founder = {
  name: string;
  brand: string;
  city: string;
  field?: string;
  website?: string;
  instagram?: string;
  /** Zitat aus dem Reel, erscheint auf der Startseite */
  quote?: string;
  /** Link zum Reel auf Instagram */
  reel?: string;
  image: string;
};

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.luckyfounders.club").replace(/\/$/, "");

export const site: Site = siteData;
export const cities: City[] = (citiesData.cities as City[]).filter((c) => c.slug && c.name);
export const founders: Founder[] = foundersData.founders as Founder[];

export function foundersIn(slug: string): Founder[] {
  // immer alphabetisch nach Vorname, egal in welcher Reihenfolge sie eingetragen wurden
  return founders
    .filter((f) => f.city === slug)
    .sort((a, b) => a.name.localeCompare(b.name, "de", { sensitivity: "base" }));
}

export function liveCities(): City[] {
  return cities.filter((c) => c.live);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function founderId(f: Founder): string {
  return slugify(`${f.name} ${f.brand}`);
}

/** Instagram-Handle ohne @ und ohne URL-Teile */
export function igHandle(value?: string): string {
  if (!value) return "";
  return value
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/\/.*$/, "");
}

export function webUrl(value?: string): string {
  if (!value) return "";
  const v = value.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export function absolute(path: string): string {
  return /^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export const orgLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: "Lucky Founders Club",
  alternateName: "LFC",
  url: SITE_URL,
  logo: `${SITE_URL}/lfc/logo-black-180.png`,
  description: siteData.about.definition,
  foundingDate: "2026-02",
  foundingLocation: { "@type": "Place", name: "Stuttgart" },
  sameAs: [siteData.social.instagram, siteData.social.linkedin].filter(Boolean),
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Lucky Founders Club",
  inLanguage: "de-DE",
  publisher: { "@id": `${SITE_URL}/#org` },
};
