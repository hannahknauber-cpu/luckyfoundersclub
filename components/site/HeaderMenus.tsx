"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Arrow from "./Arrow";
import s from "./site.module.css";

type NavCity = { slug: string; name: string; live: boolean };

/* Städte-Menü auf dem Desktop: öffnet bei Hover (Maus) und per Klick/Tipp (Touch, Tastatur). */
export function CityDropdown({ cities, current }: { cities: NavCity[]; current: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const live = cities.filter((c) => c.live);
  const soon = cities.filter((c) => !c.live);
  const active = cities.find((c) => c.slug === current);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div className={`${s.drop} ${open ? s.dropOpen : ""}`} ref={ref}>
      <button
        type="button"
        className={`${s.dropBtn} ${active ? s.dropOn : ""}`}
        aria-expanded={open}
        aria-controls="city-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {active?.name ?? "Städte"}
        <svg aria-hidden="true" width="10" height="6" viewBox="0 0 10 6">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      <div className={s.dropPanel} id="city-menu">
        <ul>
          {live.map((c) => (
            <li key={c.slug}>
              <Link href={`/${c.slug}`} aria-current={current === c.slug ? "page" : undefined}>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
        {soon.length > 0 && (
          <p className={s.dropSoon}>
            <span className={s.soonChip}>Bald</span>
            {soon.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/${c.slug}`} aria-current={current === c.slug ? "page" : undefined}>
                  {c.name}
                </Link>
                {i < soon.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        )}
        <Link className={s.dropMore} href="/apply">
          Deine Stadt? <Arrow />
        </Link>
      </div>
    </div>
  );
}

/* Menü auf dem Handy: X zum Schließen, Esc, Hintergrund gesperrt, aktuelle Seite markiert. */
export function MobileMenu({ cities, current, cta }: { cities: NavCity[]; current: string; cta: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const live = cities.filter((c) => c.live);
  const soon = cities.filter((c) => !c.live);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const here = (slug: string) => (current === slug ? "page" : undefined);

  return (
    <div className={`${s.menu} ${open ? s.menuOpen : ""}`}>
      <button
        type="button"
        className={s.burger}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Menü schließen" : "Menü öffnen"}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={s.menuNav} id="mobile-menu" aria-label="Mobil" hidden={!open}>
        {live.map((c) => (
          <Link key={c.slug} href={`/${c.slug}`} aria-current={here(c.slug)}>
            {c.name}
          </Link>
        ))}
        {soon.length > 0 && (
          <p className={s.menuSoon}>
            <span className={s.soonChip}>Bald</span>
            {soon.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/${c.slug}`} aria-current={here(c.slug)}>
                  {c.name}
                </Link>
                {i < soon.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        )}
        <Link href="/apply" className={s.menuSmall}>
          Deine Stadt? <Arrow />
        </Link>
        <Link href="/about" aria-current={here("about")}>
          Über uns
        </Link>
        <Link href="/apply" className={`${s.btn} ${s.menuCta}`}>
          {cta}
        </Link>
      </nav>
    </div>
  );
}
