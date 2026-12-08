import type { Metadata } from "next";
import Link from "next/link";
import SiteShell, { styles as s } from "@/components/site/SiteShell";
import l from "@/components/site/legal.module.css";

export const metadata: Metadata = {
  title: { absolute: "Datenschutzerklärung | Lucky Founders Club" },
  description: "Datenschutzerklärung der Website des Lucky Founders Club.",
  alternates: { canonical: "/datenschutz" },
  robots: { index: true, follow: true },
};

const MAIL = "hello@hannahlee.media";

export default function Datenschutz() {
  return (
    <SiteShell current="datenschutz" join={false}>
      <section className={s.chead}>
        <div className={s.wrap}>
          <nav className={s.crumb} aria-label="Brotkrumen">
            <Link href="/">Start</Link> / Datenschutz
          </nav>
          <h1>Datenschutz&shy;erklärung</h1>
        </div>
      </section>

      <div className={`${s.wrap} ${l.legal} ${l.single}`}>
        <div className={l.text}>
          <h3>1. Verantwortlich</h3>
          <p>
            Hannah Knauber, Burgstallstraße 68, 70199 Stuttgart
            <br />
            E-Mail: <a href={`mailto:${MAIL}`}>{MAIL}</a>
          </p>
          <p>Wenn hier von „wir“ die Rede ist, ist die Verantwortliche gemeint.</p>

          <h3>2. Hosting und Server-Logfiles</h3>
          <p>
            Die Website wird bei Vercel Inc., USA, gehostet. Bei jedem Seitenaufruf verarbeitet Vercel automatisch
            Server-Logfiles: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer-URL, Browser und
            Betriebssystem. Diese Daten sind nötig, um die Website auszuliefern und vor Angriffen zu schützen.
            Rechtsgrundlage ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Vercel verarbeitet die
            Daten in unserem Auftrag und speichert sie nur so lange, wie es für diese Zwecke nötig ist.
          </p>

          <h3>3. Datenübermittlung in die USA</h3>
          <p>
            Vercel und Discord (siehe Punkt 5) sitzen in den USA. Werden Daten dorthin übermittelt, stützt sich das auf
            den Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework, soweit der Anbieter danach
            zertifiziert ist, und im Übrigen auf EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
          </p>

          <h3>4. Schriften</h3>
          <p>
            Die Schriften dieser Website werden zusammen mit der Website über unseren Hosting-Anbieter ausgeliefert.
            Eine Verbindung zu Google Fonts oder anderen Schriftanbietern wird dabei nicht aufgebaut.
          </p>

          <h3>5. Bewerbungsformular</h3>
          <p>
            Wenn du dich über „Join the club“ bewirbst, verarbeiten wir deinen Namen, deine E-Mail-Adresse, deine
            Angaben zu deinem Business und zu deinen Interessen sowie deine Antwort zur Interview-Serie. Wir nutzen
            diese Daten nur, um deine Bewerbung zu prüfen und dich zu kontaktieren. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. b DSGVO.
          </p>
          <p>
            Deine Angaben sind freiwillig. Ohne sie können wir deine Bewerbung aber nicht bearbeiten.
          </p>
          <p>
            Das Formular übermittelt deine Angaben in einen internen, nicht öffentlichen Kanal beim Dienst Discord
            (Discord Inc., USA). Zugriff auf diesen Kanal hat nur unser Team. Wir löschen die Daten, sobald sie für die Bewerbung
            nicht mehr gebraucht werden, spätestens sechs Monate nach Abschluss des Bewerbungsverfahrens, es sei denn,
            eine gesetzliche Aufbewahrungspflicht steht dem entgegen.
          </p>

          <h3>6. Kontakt per E-Mail</h3>
          <p>
            Wenn du uns eine E-Mail schreibst, verarbeiten wir deine Angaben, um deine Anfrage zu beantworten.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um eine Teilnahme am Club geht, sonst Art. 6 Abs. 1
            lit. f DSGVO. Wir löschen die Daten, wenn die Anfrage erledigt ist und keine Aufbewahrungspflicht besteht.
          </p>

          <h3>7. Links zu Instagram, LinkedIn und Founder-Websites</h3>
          <p>
            Auf dieser Website sind keine Social-Media-Plugins eingebunden. Instagram, LinkedIn und die Websites der
            Founder sind nur verlinkt. Erst wenn du einen Link anklickst, werden Daten an den jeweiligen Anbieter
            übertragen. Für die Verarbeitung dort ist dieser Anbieter verantwortlich.
          </p>

          <h3>8. Cookies</h3>
          <p>
            Diese Website setzt keine Cookies für Statistik, Marketing oder Werbung und bindet keine Analyse-Tools ein.
            Nur beim Login in den internen Redaktionsbereich (/admin) wird ein technisch notwendiges Cookie gesetzt.
            Dafür ist keine Einwilligung nötig (§ 25 Abs. 2 Nr. 2 TDDDG).
          </p>

          <h3>9. Keine automatisierten Entscheidungen</h3>
          <p>Über Bewerbungen entscheiden Menschen. Ein automatisiertes Profiling findet nicht statt.</p>

          <h3>10. Deine Rechte</h3>
          <p>Du hast das Recht auf</p>
          <ul>
            <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO),</li>
            <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO),</li>
            <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
            <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
            <li>Widerspruch gegen Verarbeitungen nach Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO).</li>
          </ul>
          <p>
            Wende dich dafür an <a href={`mailto:${MAIL}`}>{MAIL}</a>. Außerdem kannst du dich bei einer
            Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die
            Informationsfreiheit Baden-Württemberg.
          </p>

          <h3>11. Änderungen</h3>
          <p>
            Wir passen diese Datenschutzerklärung an, wenn sich die Website oder die Rechtslage ändert. Es gilt die
            Fassung, die hier veröffentlicht ist.
          </p>

          <p className={l.stand}>Stand: Dezember 2026</p>
        </div>
        <p className={l.other}>
          Angaben zum Anbieter dieser Website findest du im <Link href="/impressum">Impressum</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
