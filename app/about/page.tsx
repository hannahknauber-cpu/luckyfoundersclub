import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import JsonLd from "@/components/site/JsonLd";
import Arrow from "@/components/site/Arrow";
import { SITE_URL, cities, foundersIn, orgLd, site, websiteLd } from "@/lib/content";

const title = "Über den Lucky Founders Club – Community für kreative Gründer*innen";
const description =
  "Was ist der Lucky Founders Club? Wer steckt dahinter, in welchen Städten sind wir und wie wirst du Teil des Clubs? Alle Antworten auf einer Seite.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
};

export default function AboutPage() {
  const soon = cities.filter((c) => !c.live || foundersIn(c.slug).length === 0);
  const ld = [
    orgLd,
    websiteLd,
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Über uns", item: `${SITE_URL}/about` },
      ],
    },
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about`,
      url: `${SITE_URL}/about`,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#org` },
      inLanguage: "de-DE",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/about#faq`,
      mainEntity: site.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <SiteShell current="about">
      <JsonLd data={ld} />
      <section className={`${s.chead} ${s.cheadSolo}`}>
        <div className={s.wrap}>
          <nav className={s.crumb} aria-label="Brotkrumen">
            <Link href="/">Start</Link> / Über uns
          </nav>
          <div className={s.cheadGrid}>
            <h1>{site.about.headline}</h1>
            <p className={s.intro}>{site.tagline}</p>
          </div>
        </div>
      </section>

      <section className={`${s.sec} ${s.about}`} aria-labelledby="h-what">
        <div className={`${s.wrap} ${s.twoCol}`}>
          <h2 id="h-what">Was ist der LFC?</h2>
          <div>
            <p className={s.def}>{site.about.definition}</p>
            {site.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className={s.facts}>
            {site.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={s.sec} id="staedte" aria-labelledby="h-staedte">
        <div className={s.wrap}>
          <div className={s.secHead}>
            <h2 id="h-staedte">Unsere Städte</h2>
          </div>
          <div className={s.cities}>
            {cities
              .filter((c) => c.live && foundersIn(c.slug).length > 0)
              .map((c) => {
                const fs = foundersIn(c.slug);
                return (
                  <Link key={c.slug} href={`/${c.slug}`} className={`${s.city} ${s.cityLive}`}>
                    <div className={s.mosaic}>
                      {fs.slice(0, 3).map((f) => (
                        <Image key={f.image} src={f.image} alt="" width={320} height={400} sizes="120px" />
                      ))}
                    </div>
                    <h3>{c.name}</h3>
                    <p>{fs.length} Founder</p>
                    <span className={s.go}>
                      Founder ansehen <Arrow />
                    </span>
                  </Link>
                );
              })}
            {soon.length > 0 && (
              <div className={`${s.city} ${s.cityNext}`}>
                <h3>Als Nächstes</h3>
                <ul className={s.nextList}>
                  {soon.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/${c.slug}`}>{c.name}</Link>
                    </li>
                  ))}
                </ul>
                <p>Hier sammeln wir gerade die ersten Founder.</p>
              </div>
            )}
            <Link href="/apply" className={s.city}>
              <h3>Deine Stadt?</h3>
              <p>Du willst den Club in deine Stadt holen? Bewirb dich.</p>
              <span className={s.go}>
                Bewerben <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className={s.sec} id="faq" aria-labelledby="h-faq">
        <div className={`${s.wrap} ${s.twoCol}`}>
          <h2 id="h-faq">Häufige Fragen</h2>
          <div>
            {site.faq.map((f) => (
              <details key={f.question} className={s.q}>
                <summary>
                  <h3>{f.question}</h3>
                </summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
