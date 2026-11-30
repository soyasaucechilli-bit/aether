import { defineHandler } from "nitro";
import { createError, deleteCookie, getCookie, getQuery, getRequestURL, setCookie } from "nitro/h3";

export default defineHandler(async (event) => {
  const query = getQuery(event);
  const expected = getCookie(event, "aether_oauth_state");
  if (!query.code || !query.state || !expected || query.state !== expected) {
    throw createError({ statusCode: 400, statusMessage: "Google authorization could not be verified." });
  }
  const clientId = process.env.NITRO_GOOGLE_CLIENT_ID ?? "";
  const clientSecret = process.env.NITRO_GOOGLE_CLIENT_SECRET ?? "";
  const redirectUri = process.env.NITRO_GOOGLE_REDIRECT_URI ?? "";
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code: String(query.code), client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri, grant_type: "authorization_code" }),
  });
  const tokens = await response.json() as { access_token?: string; refresh_token?: string; expires_in?: number };
  if (!response.ok || !tokens.access_token) throw createError({ statusCode: 502, statusMessage: "Google token exchange failed." });
  const secure = getRequestURL(event).protocol === "https:";
  setCookie(event, "aether_google_access", tokens.access_token, { httpOnly: true, sameSite: "lax", secure, maxAge: Math.max(tokens.expires_in ?? 3600, 60), path: "/" });
  if (tokens.refresh_token) setCookie(event, "aether_google_refresh", tokens.refresh_token, { httpOnly: true, sameSite: "lax", secure, maxAge: 60 * 60 * 24 * 30, path: "/" });
  deleteCookie(event, "aether_oauth_state", { path: "/" });
  return new Response(null, { status: 302, headers: { Location: "/?calendar=connected" } });
});
