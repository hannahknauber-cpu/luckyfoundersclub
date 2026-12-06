import { SITE_URL, cities, foundersIn, igHandle, liveCities, site, webUrl } from "@/lib/content";

/* Kurzprofil für KI-Suchen (GEO), wird beim Build aus den Inhalten erzeugt. */
export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    "# Lucky Founders Club",
    "",
    `> ${site.about.definition}`,
    "",
    "## Kurzinfos",
    ...site.facts.map((f) => `- ${f.label}: ${f.value}`),
    `- Instagram: ${site.social.instagram}`,
    `- LinkedIn: ${site.social.linkedin}`,
    `- Bewerbung: ${SITE_URL}/apply`,
    `- Über uns: ${SITE_URL}/about`,
    "",
    "## Städte",
    ...cities.map((c) => `- [${c.name}](${SITE_URL}/${c.slug})${c.live ? "" : " (bald)"}`),
  ];

  for (const c of liveCities()) {
    const fs = foundersIn(c.slug);
    if (!fs.length) continue;
    lines.push("", `## Founder in ${c.name}`);
    for (const f of fs) {
      const ig = igHandle(f.instagram);
      const web = webUrl(f.website);
      let line = `- ${f.name} – ${f.brand}`;
      if (f.field) line += ` (${f.field})`;
      if (web) line += `: ${web}`;
      if (ig) line += ` · https://www.instagram.com/${ig}/`;
      lines.push(line);
    }
  }

  lines.push("", "## FAQ");
  for (const f of site.faq) lines.push(`### ${f.question}`, f.answer, "");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
