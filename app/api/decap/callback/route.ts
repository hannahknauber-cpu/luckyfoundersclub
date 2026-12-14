import { NextResponse } from "next/server";
import { cookies } from "next/headers";

/* Schritt 2 der Anmeldung: tauscht den GitHub-Code gegen ein Token
   und gibt es per postMessage an das Decap-Fenster (/admin) zurück. */
export const dynamic = "force-dynamic";

function page(status: "success" | "error", content: Record<string, string>, origin: string) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Anmeldung</title></head><body>
<p>${status === "success" ? "Anmeldung erfolgreich, dieses Fenster schließt sich gleich." : "Anmeldung fehlgeschlagen."}</p>
<script>
(function () {
  var origin = ${JSON.stringify(origin)};
  var message = ${JSON.stringify(message).replace(/</g, "\\u003c")};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(message, origin);
    window.removeEventListener("message", receive, false);
  }
  window.addEventListener("message", receive, false);
  if (window.opener) window.opener.postMessage("authorizing:github", origin);
})();
</script></body></html>`;
  return new NextResponse(html, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const jar = await cookies();
  const expected = jar.get("decap_oauth_state")?.value;

  if (!code || !state || !expected || state !== expected) {
    return page("error", { error: "Ungültige Anmeldung, bitte erneut versuchen." }, origin);
  }

  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return page("error", { error: "GitHub-Zugangsdaten fehlen in Vercel." }, origin);
  }

  try {
    const res = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${origin}/api/decap/callback`,
      }),
    });
    const data = (await res.json()) as { access_token?: string; error_description?: string };
    if (!data.access_token) {
      return page("error", { error: data.error_description || "Kein Token erhalten." }, origin);
    }
    return page("success", { token: data.access_token, provider: "github" }, origin);
  } catch {
    return page("error", { error: "GitHub war nicht erreichbar." }, origin);
  }
}
