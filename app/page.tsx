import type { Metadata } from "next";
import Link from "next/link";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import JsonLd from "@/components/site/JsonLd";
import Arrow from "@/components/site/Arrow";
import ReelTiles from "@/components/site/ReelTiles";
import { SITE_URL, cities, founderId, foundersIn, orgLd, site, websiteLd } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/" },
};

export default function Home() {
  /* Keyvisual: alle Founder aus Live-Städten als laufendes Porträtband.
     Neue Founder erscheinen hier automatisch. */
  const reel = cities
    .filter((c) => c.live)
    .flatMap((c) => foundersIn(c.slug).map((f) => ({ f, c })));
  const firstLive = cities.find((c) => c.live);
  let loop = reel;
  while (loop.length > 0 && loop.length < 10) loop = [...loop, ...reel];
  const ld = [
    orgLd,
    websiteLd,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: site.title,
      description: site.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#org` },
      inLanguage: "de-DE",
    },
    {
      "@type": "SiteNavigationElement",
      name: [...cities.map((c) => c.name), "Über uns"],
      url: [...cities.map((c) => `${SITE_URL}/${c.slug}`), `${SITE_URL}/about`],
    },
  ];

  return (
    <SiteShell current="home" join={false}>
      <JsonLd data={ld} />
      <section className={s.landing}>
        <div className={`${s.wrap} ${s.landingText}`}>
          <h1>{site.hero.headline}</h1>
          <p className={s.heroSub}>{site.hero.sub}</p>
          <div className={s.heroActions}>
            <Link className={`${s.btn} ${s.btnBig}`} href="/apply">
              {site.hero.button}
            </Link>
            {firstLive && (
              <Link className={s.textLink} href={`/${firstLive.slug}`}>
                Founder ansehen <Arrow />
              </Link>
            )}
            {site.hero.buttonNote && <p className={s.heroNote}>{site.hero.buttonNote}</p>}
          </div>
        </div>
        {loop.length > 0 && (
          <ReelTiles
            items={loop.map(({ f, c }) => ({
              href: `/${c.slug}#${founderId(f)}`,
              image: f.image,
              brand: f.brand,
              city: c.name,
              label: `${f.brand}, ${f.name} aus ${c.name}`,
            }))}
          />
        )}
      </section>
    </SiteShell>
  );
}
