"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import s from "./site.module.css";

export type ReelItem = {
  href: string;
  image: string;
  name: string;
  brand: string;
  city: string;
  quote?: string;
  reel?: string;
};

/* Laufendes Porträtband der Startseite.
   Schwarzweiß: Marke und Stadt. Aktiv (Maus darüber, Tastatur-Fokus oder erster Tipp am Handy):
   Farbe, Vorname und Zitat. Ein Klick aufs Bild führt zur Stadtseite, ein Klick aufs Zitat zum Reel.
   Am Handy öffnet der erste Tipp nur die Kachel, erst der zweite navigiert. */
export default function ReelTiles({ items }: { items: ReelItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const close = (e: PointerEvent) => {
      const li = (e.target as Element | null)?.closest?.("li[data-tile]");
      if (!li || li.getAttribute("data-tile") !== active) setActive(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const onCover = (key: string) => (e: React.MouseEvent) => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (!canHover && active !== key) {
      e.preventDefault();
      setActive(key);
    }
  };

  return (
    <div className={`${s.reel} ${active ? s.reelPaused : ""}`} ref={ref}>
      <div className={s.reelTrack}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={s.reelList} aria-hidden={copy === 1 ? true : undefined}>
            {items.map((it, i) => {
              const key = `${copy}-${i}`;
              const hidden = copy === 1;
              return (
                <li key={key} data-tile={key} className={active === key ? s.reelOn : undefined}>
                  <Link
                    href={it.href}
                    className={s.reelCover}
                    onClick={onCover(key)}
                    tabIndex={hidden ? -1 : undefined}
                    aria-label={`${it.name} von ${it.brand}, ${it.city}`}
                  >
                    <Image
                      src={it.image}
                      alt=""
                      width={480}
                      height={600}
                      sizes="(max-width: 700px) 40vw, 240px"
                      priority={!hidden && i < 6}
                    />
                  </Link>
                  <div className={s.reelCap}>
                    {it.quote && (
                      <div className={s.reelMore}>
                        <div>
                          {it.reel ? (
                            <a
                              className={s.reelQuote}
                              href={it.reel}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={hidden ? -1 : undefined}
                            >
                              <q>{it.quote}</q>
                              <span>Zum Reel</span>
                            </a>
                          ) : (
                            <p className={s.reelQuote}>
                              <q>{it.quote}</q>
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                    <span className={s.reelBrand}>{it.brand}</span>
                    <span className={s.reelMeta}>
                      <span className={s.reelName}>{it.name} · </span>
                      {it.city}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
