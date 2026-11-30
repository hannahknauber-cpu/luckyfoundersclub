import type { Metadata } from "next";
import Link from "next/link";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import l from "@/components/site/legal.module.css";

export const metadata: Metadata = {
  title: { absolute: "Impressum & Datenschutz | Lucky Founders Club" },
  description: "Impressum und Datenschutzerklärung des Lucky Founders Club.",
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
            <Link href="/">Start</Link> / Impressum &amp; Datenschutz
          </nav>
          <h1>Impressum &amp; Datenschutz</h1>
          <nav className={l.toc} aria-label="Inhalt">
            <a href="#impressum">Impressum</a>
            <a href="#datenschutz">Datenschutzerklärung</a>
          </nav>
        </div>
      </section>

      <div className={`${s.wrap} ${l.legal}`}>
        <section id="impressum" className={l.block} aria-labelledby="h-impressum">
          <h2 id="h-impressum">Impressum</h2>
          <div className={l.text}>
            <h3>Angaben gemäß § 5 DDG</h3>
            <address>
              Hannah Knauber
              <br />
              Lucky Founders Club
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
        </section>

        <section id="datenschutz" className={l.block} aria-labelledby="h-datenschutz">
          <h2 id="h-datenschutz">Datenschutz&shy;erklärung</h2>
          <div className={l.text}>
            <h3>1. Verantwortliche</h3>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist Hannah Knauber, Burgstallstraße 68, 70199
              Stuttgart, E-Mail: <a href={`mailto:${MAIL}`}>{MAIL}</a>.
            </p>

            <h3>2. Hosting und Server-Logfiles</h3>
            <p>
              Diese Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf der Seiten verarbeitet Vercel automatisch
              technische Daten, die dein Browser übermittelt: IP-Adresse, Datum und Uhrzeit des Abrufs, aufgerufene
              Seite, Referrer-URL, Browser und Betriebssystem. Das ist nötig, um die Website sicher und stabil
              auszuliefern. Rechtsgrundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Die Daten
              können dabei in die USA übermittelt werden; die Übermittlung stützt sich auf den
              Angemessenheitsbeschluss der EU-Kommission (EU-US Data Privacy Framework) bzw. auf
              EU-Standardvertragsklauseln.
            </p>

            <h3>3. Schriftarten</h3>
            <p>
              Die Schriftarten dieser Website werden lokal von unserem Server geladen. Beim Seitenaufruf wird keine
              Verbindung zu Google oder anderen Schriftanbietern hergestellt.
            </p>

            <h3>4. Bewerbungsformular „Join the club“</h3>
            <p>
              Wenn du dich über das Formular bewirbst, verarbeiten wir die Angaben, die du dort machst: Name, dein
              Business bzw. deine Idee, ob du an der Interview-Serie teilnehmen möchtest, deine E-Mail-Adresse und deine
              Interessen. Wir nutzen sie ausschließlich, um deine Bewerbung zu prüfen und mit dir Kontakt aufzunehmen.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung einer Teilnahme am Club).
            </p>
            <p>
              Die Angaben werden uns über den Dienst Discord (Discord Inc., USA) zugestellt und dort in einem internen,
              nicht öffentlichen Kanal gespeichert. Dabei können Daten in die USA übermittelt werden; die Übermittlung
              stützt sich auf das EU-US Data Privacy Framework bzw. auf EU-Standardvertragsklauseln. Wir löschen deine
              Angaben, sobald sie für die Bewerbung nicht mehr benötigt werden, spätestens sechs Monate nach Abschluss
              des Bewerbungsprozesses, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.
            </p>

            <h3>5. Kontakt per E-Mail</h3>
            <p>
              Wenn du uns per E-Mail schreibst, verarbeiten wir deine Angaben, um deine Anfrage zu beantworten
              (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Wir löschen die Daten, sobald die Anfrage erledigt ist.
            </p>

            <h3>6. Links zu Instagram, LinkedIn und Founder-Websites</h3>
            <p>
              Wir binden keine Social-Media-Plugins ein. Links zu Instagram, LinkedIn und den Websites der Founder sind
              einfache Verweise: Erst wenn du darauf klickst, wirst du zum jeweiligen Anbieter weitergeleitet, und dort
              gelten dessen Datenschutzbestimmungen.
            </p>

            <h3>7. Cookies und Tracking</h3>
            <p>
              Diese Website setzt keine Cookies zu Analyse- oder Werbezwecken und verwendet keine Tracking-Tools. Nur im
              geschützten Redaktionsbereich (/admin), den ausschließlich das Team nutzt, wird bei der Anmeldung ein
              technisch notwendiges Cookie gesetzt (§ 25 Abs. 2 TDDDG).
            </p>

            <h3>8. Deine Rechte</h3>
            <p>Du hast jederzeit das Recht auf</p>
            <ul>
              <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO),</li>
              <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO),</li>
              <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
              <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
              <li>Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO).</li>
            </ul>
            <p>
              Schreib dafür einfach an <a href={`mailto:${MAIL}`}>{MAIL}</a>. Außerdem kannst du dich bei einer
              Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die
              Informationsfreiheit Baden-Württemberg.
            </p>

            <p className={l.stand}>Stand: November 2026</p>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
