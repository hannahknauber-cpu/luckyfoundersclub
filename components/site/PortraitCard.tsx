import Image from "next/image";
import { type City, type Founder, founderId, igHandle, webUrl } from "@/lib/content";
import s from "./site.module.css";

export default function PortraitCard({ founder, city, priority = false }: { founder: Founder; city: City; priority?: boolean }) {
  const ig = igHandle(founder.instagram);
  const web = webUrl(founder.website);
  return (
    <article className={s.pc} id={founderId(founder)}>
      <Image
        src={founder.image}
        alt={`${founder.name}, Gründer*in von ${founder.brand} in ${city.name}`}
        width={960}
        height={1200}
        sizes="(max-width: 700px) 50vw, (max-width: 1100px) 50vw, 400px"
        priority={priority}
      />
      <div className={s.pcCap}>
        <p className={s.pcBrand}>{founder.brand}</p>
        <h3>{founder.name}</h3>
        {founder.field ? <p className={s.pcField}>{founder.field}</p> : null}
        {web || ig ? (
          <p className={s.pcLinks}>
            {web ? (
              <a href={web} target="_blank" rel="noopener noreferrer">
                Website <span aria-hidden="true">↗</span>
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
    </article>
  );
}
