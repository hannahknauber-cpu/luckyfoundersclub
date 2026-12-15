import Link from "next/link";
import Image from "next/image";
import s from "./site.module.css";

export type ReelItem = {
  href: string;
  image: string;
  brand: string;
  city: string;
  label: string;
};

/* Laufendes Porträtband der Startseite: Bild, Stadt und Marke, beim Hovern farbig.
   Ein Klick führt zur Stadtseite, direkt zum Founder. Name, Zitat und Links stehen dort. */
export default function ReelTiles({ items }: { items: ReelItem[] }) {
  return (
    <div className={s.reel}>
      <div className={s.reelTrack}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={s.reelList} aria-hidden={copy === 1 ? true : undefined}>
            {items.map((it, i) => (
              <li key={`${copy}-${i}`}>
                <Link href={it.href} className={s.reelCover} tabIndex={copy === 1 ? -1 : undefined} aria-label={it.label}>
                  <Image
                    src={it.image}
                    alt=""
                    width={480}
                    height={600}
                    sizes="(max-width: 700px) 40vw, 240px"
                    priority={copy === 0 && i < 6}
                  />
                  <span className={s.reelCap}>
                    <span className={s.reelCity}>{it.city}</span>
                    <span className={s.reelBrand}>{it.brand}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
