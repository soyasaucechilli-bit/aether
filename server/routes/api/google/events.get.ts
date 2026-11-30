import { defineHandler } from "nitro";
import { createError, getCookie, getQuery, getRequestURL, setCookie } from "nitro/h3";

export default defineHandler(async (event) => {
  const clientId = process.env.NITRO_GOOGLE_CLIENT_ID ?? "";
  const clientSecret = process.env.NITRO_GOOGLE_CLIENT_SECRET ?? "";
  let access = getCookie(event, "aether_google_access");
  const refresh = getCookie(event, "aether_google_refresh");
  if (!access && refresh) {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, refresh_token: refresh, grant_type: "refresh_token" }) });
    const tokens = await tokenResponse.json() as { access_token?: string; expires_in?: number };
    if (!tokenResponse.ok || !tokens.access_token) throw createError({ statusCode: 401, statusMessage: "Google session expired. Please reconnect." });
    access = tokens.access_token;
    setCookie(event, "aether_google_access", access, { httpOnly: true, sameSite: "lax", secure: getRequestURL(event).protocol === "https:", maxAge: tokens.expires_in ?? 3600, path: "/" });
  }
  if (!access) throw createError({ statusCode: 401, statusMessage: "Connect Google Calendar first." });
  const query = getQuery(event);
  const url = new URL("https://www.googleapis.com/calendar/v3/calendars/primary/events");
  url.searchParams.set("timeMin", String(query.timeMin ?? new Date().toISOString()));
  url.searchParams.set("timeMax", String(query.timeMax ?? new Date(Date.now() + 7 * 86400000).toISOString()));
  url.searchParams.set("singleEvents", "true");
  url.searchParams.set("orderBy", "startTime");
  const result = await fetch(url, { headers: { Authorization: `Bearer ${access}` } });
  const data = await result.json();
  if (!result.ok) throw createError({ statusCode: result.status, statusMessage: "Could not load Google Calendar events." });
  return data;
});
