# Inhalte bearbeiten – Lucky Founders Club

Alle Texte, Städte und Founder liegen in drei Dateien im Ordner `content/`:

| Datei | Inhalt |
| --- | --- |
| `content/site.json` | Seitentitel, Startseiten-Headline, Über uns, Eckdaten, FAQ, Footer, Social Links |
| `content/cities.json` | Städte mit Adresse (`slug`) und `live: true/false` |
| `content/founders.json` | Founder mit Vorname, Marke, Stadt, Kurzbeschreibung, Instagram, Website, Porträt |

Porträts liegen in `public/founders/` (Hochformat, in Farbe – das Schwarzweiß macht die Website).

## Variante A: Redaktionssystem (empfohlen)

1. `https://www.luckyfounders.club/admin` öffnen
2. „Mit GitHub anmelden“ (wer Schreibrechte auf dieses Repository hat, kann bearbeiten)
3. Inhalte → Founder / Städte / Texte bearbeiten → „Veröffentlichen“
4. Nach ca. 1 Minute ist die Änderung live (Vercel baut automatisch neu)

Einmalige Einrichtung (Repository-Owner):
- GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
  - Homepage URL: `https://www.luckyfounders.club`
  - Authorization callback URL: `https://www.luckyfounders.club/api/decap/callback`
- In Vercel → Project → Settings → Environment Variables:
  `GITHUB_OAUTH_CLIENT_ID` und `GITHUB_OAUTH_CLIENT_SECRET` aus der OAuth App eintragen, dann neu deployen.

## Variante B: direkt auf GitHub

Datei in `content/` öffnen → Stift-Symbol → ändern → „Commit changes“.

## Neue Stadt

In `content/cities.json` eintragen (slug nur Kleinbuchstaben, z. B. `hamburg`). Solange `live: false`, erscheint die Stadt mit „bald“ und wird nicht von Google indexiert. Sobald Founder mit dieser Stadt eingetragen sind, `live: true` setzen.

## Seiten

- `/` Startseite · `/about` Über uns + FAQ · `/stuttgart`, `/muenchen`, … Stadtseiten
- `/apply` Bewerbung und `/impressum` bleiben unverändert
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` werden automatisch aus den Inhalten erzeugt
