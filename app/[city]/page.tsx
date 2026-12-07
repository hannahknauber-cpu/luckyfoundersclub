import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import JsonLd from "@/components/site/JsonLd";
import PortraitCard from "@/components/site/PortraitCard";
import {
  SITE_URL,
  absolute,
  cities,
  founderId,
  foundersIn,
  igHandle,
  orgLd,
  webUrl,
  websiteLd,
} from "@/lib/content";

type Props = { params: Promise<{ city: string }> };

/* Nur Städte aus content/cities.json bekommen eine Seite, alles andere ist 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

function findCity(slug: string) {
  return cities.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = findCity(slug);
  if (!city) return {};
  const fs = foundersIn(city.slug);
  const live = city.live && fs.length > 0;
  const title = live
    ? `Founder aus ${city.name} – ${fs.length} kreative Gründer*innen | Lucky Founders Club`
    : `Lucky Founders Club in ${city.name} – bald`;
  const description = live
    ? `Lerne kreative Gründer*innen aus ${city.name} kennen: ${fs
        .map((f) => `${f.name} (${f.brand})`)
        .join(", ")}. Vorgestellt vom Lucky Founders Club.`
    : `Der Lucky Founders Club kommt nach ${city.name}. Du gründest dort? Bewirb dich jetzt und sei beim Start dabei.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${city.slug}` },
    openGraph: { title, description, url: `/${city.slug}` },
    robots: live ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = findCity(slug);
  if (!city) notFound();

  const fs = foundersIn(city.slug);
  const live = city.live && fs.length > 0;
  const path = `${SITE_URL}/${city.slug}`;

  const ld: Record<string, unknown>[] = [
    orgLd,
    websiteLd,
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: city.name, item: path },
      ],
    },
  ];
  if (live) {
    ld.push({
      "@type": "CollectionPage",
      "@id": path,
      url: path,
      name: `Founder aus ${city.name}`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      inLanguage: "de-DE",
      about: { "@type": "City", name: city.name },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: fs.length,
        itemListElement: fs.map((f, i) => {
          const ig = igHandle(f.instagram);
          const web = webUrl(f.website);
          const brand: Record<string, unknown> = { "@type": "Organization", name: f.brand };
          if (web) brand.url = web;
          if (f.field) brand.description = f.field;
          if (ig) brand.sameAs = [`https://www.instagram.com/${ig}/`];
          return {
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Person",
              "@id": `${path}#${founderId(f)}`,
              name: f.name,
              jobTitle: `Gründer*in von ${f.brand}`,
              image: absolute(f.image),
              homeLocation: { "@type": "City", name: city.name },
              memberOf: { "@id": `${SITE_URL}/#org` },
              worksFor: brand,
            },
          };
        }),
      },
    });
  }

  return (
    <SiteShell current={city.slug}>
      <JsonLd data={ld} />
      <section className={s.chead}>
        <div className={s.wrap}>
          <nav className={s.crumb} aria-label="Brotkrumen">
            <Link href="/">Start</Link> / {city.name}
          </nav>
          <div className={s.cheadGrid}>
            <h1>Founder aus {city.name}</h1>
            <div>
              <p className={s.intro}>
                {live
                  ? `Wer steckt hinter den Marken in ${city.name}? Hier stellen wir dir ${fs.length} Gründer*innen aus dem Club vor.`
                  : `Wir sammeln gerade die ersten Gründer*innen aus ${city.name}.`}
              </p>
            </div>
          </div>
          <nav className={s.ctabs} aria-label="Städte">
            {cities.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                aria-current={c.slug === city.slug ? "page" : undefined}
                className={c.live ? undefined : s.ctabSoon}
                title={c.live ? undefined : "Bald"}
              >
                {c.name}
                {!c.live && <span className={s.srOnly}> (bald)</span>}
              </Link>
            ))}
            <Link href="/apply">Deine Stadt?</Link>
          </nav>
          {live ? (
            <div className={s.pgrid}>
              {fs.map((f, i) => (
                <PortraitCard key={founderId(f)} founder={f} city={city} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className={s.soon}>
              <h2>{city.name} ist als Nächstes dran.</h2>
              <p>
                Du gründest in {city.name} oder kennst jemanden, der hierher gehört? Bewirb dich schon jetzt, dann bist du
                beim Start dabei.
              </p>
              <Link className={s.btn} href="/apply">
                Für {city.name} bewerben
              </Link>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
