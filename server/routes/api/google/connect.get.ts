import { defineHandler } from "nitro";
import { createError, getRequestURL, setCookie } from "nitro/h3";

export default defineHandler((event) => {
  const clientId = process.env.NITRO_GOOGLE_CLIENT_ID;
  const redirectUri = process.env.NITRO_GOOGLE_REDIRECT_URI;
  if (!clientId || !redirectUri) {
    throw createError({ statusCode: 503, statusMessage: "Add NITRO_GOOGLE_CLIENT_ID and NITRO_GOOGLE_REDIRECT_URI to enable Google Calendar." });
  }
  const state = crypto.randomUUID();
  setCookie(event, "aether_oauth_state", state, { httpOnly: true, sameSite: "lax", secure: getRequestURL(event).protocol === "https:", maxAge: 600, path: "/" });
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.readonly");
  url.searchParams.set("access_type", "offline");
  url.searchParams.set("prompt", "consent");
  url.searchParams.set("state", state);
  return new Response(null, { status: 302, headers: { Location: url.toString() } });
});
