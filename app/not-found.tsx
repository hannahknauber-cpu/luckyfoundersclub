import type { Metadata } from "next";
import Link from "next/link";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import Arrow from "@/components/site/Arrow";
import { cities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const firstLive = cities.find((c) => c.live);
  return (
    <SiteShell current="404" join={false}>
      <section className={`${s.chead} ${s.cheadSolo}`}>
        <div className={s.wrap}>
          <h1>Diese Seite gibt es nicht.</h1>
          <p className={s.heroSub} style={{ marginTop: 20 }}>
            Vielleicht hat sich die Adresse geändert. Hier geht es weiter:
          </p>
          <div className={s.heroActions}>
            <Link className={s.btn} href="/">
              Zur Startseite
            </Link>
            {firstLive && (
              <Link className={s.textLink} href={`/${firstLive.slug}`}>
                Founder ansehen <Arrow />
              </Link>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
