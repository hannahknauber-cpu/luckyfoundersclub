import { NextResponse } from "next/server";

/* Schritt 1 der Anmeldung für das Redaktionssystem (/admin):
   leitet zu GitHub weiter. Benötigt in Vercel die Umgebungsvariablen
   GITHUB_OAUTH_CLIENT_ID und GITHUB_OAUTH_CLIENT_SECRET. */
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return new NextResponse("GITHUB_OAUTH_CLIENT_ID fehlt in den Vercel-Umgebungsvariablen.", { status: 500 });
  }
  const url = new URL(req.url);
  const state = crypto.randomUUID();
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", clientId);
  authorize.searchParams.set("redirect_uri", `${url.origin}/api/decap/callback`);
  authorize.searchParams.set("scope", url.searchParams.get("scope") || "repo,user");
  authorize.searchParams.set("state", state);

  const res = NextResponse.redirect(authorize.toString());
  res.cookies.set("decap_oauth_state", state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api/decap",
    maxAge: 600,
  });
  return res;
}
