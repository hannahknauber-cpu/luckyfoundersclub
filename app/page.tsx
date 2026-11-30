import type { Metadata } from "next";
import Link from "next/link";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import JsonLd from "@/components/site/JsonLd";
import { SITE_URL, cities, orgLd, site, websiteLd } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/" },
};

export default function Home() {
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
        <div className={s.wrap}>
          <h1>{site.hero.headline}</h1>
          <Link className={`${s.btn} ${s.btnBig}`} href="/apply">
            {site.hero.button}
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
