"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { type City, type Founder, founderId, igHandle, webUrl } from "@/lib/content";
import s from "./site.module.css";

/* Founder-Kachel auf der Stadtseite.
   Schwarzweiß: Name und Marke (am Handy zusätzlich „Zum Reel“ als Hinweis).
   Aktiv (Maus darüber, Tastatur-Fokus oder Tipp am Handy): Farbe, Beschreibung, Zitat,
   Website und Instagram. Kommt man über einen Link mit #founder auf die Seite, ist die Kachel offen.
   Am Handy öffnet der erste Tipp die Kachel; „Zum Reel“ ist immer direkt antippbar. */
export default function PortraitCard({ founder, city, priority = false }: { founder: Founder; city: City; priority?: boolean }) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const id = founderId(founder);
  const ig = igHandle(founder.instagram);
  const web = webUrl(founder.website);

  // Über den Link von der Startseite (…/stuttgart#name-marke) direkt geöffnet ankommen
  useEffect(() => {
    const check = () => {
      if (window.location.hash === `#${id}`) setOn(true);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [id]);

  useEffect(() => {
    if (!on) return;
    const close = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOn(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [on]);

  const onClickCapture = (e: React.MouseEvent) => {
    if (on || window.matchMedia("(hover: hover)").matches) return;
    if ((e.target as Element).closest?.("[data-reel]")) return;
    e.preventDefault();
    e.stopPropagation();
    setOn(true);
  };

  return (
    <article ref={ref} className={`${s.pc} ${on ? s.pcOn : ""}`} id={id} onClickCapture={onClickCapture}>
      <Image
        src={founder.image}
        alt={`${founder.name}, Gründer*in von ${founder.brand} in ${city.name}`}
        width={960}
        height={1200}
        sizes="(max-width: 380px) 100vw, (max-width: 700px) 50vw, (max-width: 1100px) 50vw, 400px"
        priority={priority}
      />
      <div className={s.pcCap}>
        <h3>{founder.name}</h3>
        <p className={s.pcBrand}>{founder.brand}</p>
        <div className={s.pcMore}>
          <div>
            {founder.field ? <p className={s.pcField}>{founder.field}</p> : null}
            {founder.quote ? (
              <p className={s.pcQuote}>
                <q>{founder.quote}</q>
              </p>
            ) : null}
            {web || ig ? (
              <p className={s.pcLinks}>
                {web ? (
                  <a href={web} target="_blank" rel="noopener noreferrer">
                    Website
                  </a>
                ) : null}
                {ig ? (
                  <a href={`https://www.instagram.com/${ig}/`} target="_blank" rel="noopener noreferrer">
                    @{ig}
                  </a>
                ) : null}
              </p>
            ) : null}
          </div>
        </div>
        {founder.reel ? (
          <a className={s.pcReel} href={founder.reel} target="_blank" rel="noopener noreferrer" data-reel>
            Zum Reel
          </a>
        ) : null}
      </div>
    </article>
  );
}
