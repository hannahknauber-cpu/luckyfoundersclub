import type { Metadata } from "next";
import Link from "next/link";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import l from "@/components/site/legal.module.css";

export const metadata: Metadata = {
  title: { absolute: "Impressum | Lucky Founders Club" },
  description: "Impressum der Website des Lucky Founders Club.",
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: true },
};

const MAIL = "hello@hannahlee.media";

export default function Impressum() {
  return (
    <SiteShell current="impressum" join={false}>
      <section className={s.chead}>
        <div className={s.wrap}>
          <nav className={s.crumb} aria-label="Brotkrumen">
            <Link href="/">Start</Link> / Impressum
          </nav>
          <h1>Impressum</h1>
        </div>
      </section>

      <div className={`${s.wrap} ${l.legal} ${l.single}`}>
        <div className={l.text}>
          <h3>Angaben gemäß § 5 DDG</h3>
          <address>
            Hannah Knauber
            <br />
            Burgstallstraße 68
            <br />
            70199 Stuttgart
            <br />
            Deutschland
          </address>

          <h3>Kontakt</h3>
          <p>
            E-Mail: <a href={`mailto:${MAIL}`}>{MAIL}</a>
          </p>

          <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
          <address>
            Hannah Knauber
            <br />
            Burgstallstraße 68, 70199 Stuttgart
          </address>

          <h3>Haftung für Links</h3>
          <p>
            Diese Website enthält Links zu externen Websites, etwa zu den Websites und Instagram-Profilen der
            vorgestellten Founder. Auf deren Inhalte haben wir keinen Einfluss, dafür ist stets der jeweilige Anbieter
            verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir solche Links umgehend.
          </p>
        </div>
        <p className={l.other}>
          Wie wir mit deinen Daten umgehen, steht in der <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
