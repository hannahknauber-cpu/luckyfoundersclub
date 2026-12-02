import Link from "next/link";
import Image from "next/image";
import { cities, liveCities, site } from "@/lib/content";
import { displayFont, textFont } from "@/lib/fonts";
import s from "./site.module.css";

type Props = {
  /** "home", "about" oder der Slug einer Stadt */
  current: string;
  /** Bewerbungs-Band über dem Footer anzeigen */
  join?: boolean;
  children: React.ReactNode;
};

export default function SiteShell({ current, join = true, children }: Props) {
  return (
    <div className={`${s.site} ${displayFont.variable} ${textFont.variable}`}>
      <a className={s.skip} href="#main">
        Zum Inhalt
      </a>
      <Header current={current} />
      <main id="main" className={s.main}>
        {children}
        {join && <JoinBand />}
      </main>
      <Footer />
    </div>
  );
}

function SoonTag() {
  return <span className={s.soonTag}>bald</span>;
}

function Header({ current }: { current: string }) {
  return (
    <header className={`${s.top} ${current === "home" ? s.topHome : ""}`}>
      <div className={`${s.wrap} ${s.topInner}`}>
        <Link className={s.logo} href="/" aria-label="Lucky Founders Club, Startseite">
          <Image src="/lfc/logo-black-180.png" alt="" width={44} height={44} priority />
          <span className={s.logoText}>Lucky Founders Club</span>
        </Link>
        <nav className={s.dnav} aria-label="Hauptnavigation">
          {cities.map((c) => (
            <Link key={c.slug} href={`/${c.slug}`} aria-current={current === c.slug ? "page" : undefined}>
              {c.name}
              {!c.live && <SoonTag />}
            </Link>
          ))}
          <Link href="/apply">Deine Stadt?</Link>
          <span className={s.sep} aria-hidden="true" />
          <Link href="/about" aria-current={current === "about" ? "page" : undefined}>
            Über uns
          </Link>
        </nav>
        <Link className={s.cta} href="/apply">
          {site.hero.button}
        </Link>
        <details className={s.menu}>
          <summary aria-label="Menü öffnen">
            <span />
            <span />
            <span />
          </summary>
          <nav className={s.menuNav} aria-label="Mobil">
            <span className={s.menuLabel}>Städte</span>
            {cities.map((c) => (
              <Link key={c.slug} href={`/${c.slug}`}>
                {c.name}
                {!c.live && <SoonTag />}
              </Link>
            ))}
            <Link href="/apply">Deine Stadt?</Link>
            <span className={s.menuLabel}>Club</span>
            <Link href="/about">Über uns</Link>
            <Link href="/apply" className={s.menuCta}>
              {site.hero.button}
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

function JoinBand() {
  return (
    <section className={`${s.sec} ${s.join}`} aria-labelledby="h-join">
      <div className={`${s.wrap} ${s.joinGrid}`}>
        <h2 id="h-join">{site.join.headline}</h2>
        <div>
          <p>{site.join.text}</p>
          <Link className={s.btn} href="/apply">
            {site.join.button}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={s.foot}>
      <div className={`${s.wrap} ${s.ft}`}>
        <Link href="/" className={s.ftLogo} aria-label="Startseite">
          <Image src="/lfc/logo-white-180.png" alt="Lucky Founders Club" width={88} height={88} />
        </Link>
        <div>
          <p className={s.ftClaim}>{site.footer.claim}</p>
          <p className={s.ftFunding}>
            Gefördert von
            <Image src="/STUTTGART%20mit%20Pferd%20wei%C3%9F.png" alt="Landeshauptstadt Stuttgart" width={140} height={36} />
          </p>
        </div>
        <nav aria-label="Footer" className={s.ftNav}>
          {liveCities().map((c) => (
            <Link key={c.slug} href={`/${c.slug}`}>
              {c.name}
            </Link>
          ))}
          <Link href="/about">Über uns</Link>
          {site.social.instagram && (
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
          {site.social.linkedin && (
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          <Link href="/apply">Bewerben</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/impressum#datenschutz">Datenschutz</Link>
        </nav>
        <p className={s.ftSmall}>© {new Date().getFullYear()} Lucky Founders Club</p>
      </div>
    </footer>
  );
}

export { s as styles };
