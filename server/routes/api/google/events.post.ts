import { defineHandler } from "nitro";
import { createError, getCookie, readBody } from "nitro/h3";

export default defineHandler(async (event) => {
  const access = getCookie(event, "aether_google_access");
  if (!access) throw createError({ statusCode: 401, statusMessage: "Connect Google Calendar first." });
  const body = await readBody<{ summary?: string; description?: string; start?: string; end?: string; timeZone?: string }>(event);
  if (!body?.summary?.trim() || !body.start || !body.end) throw createError({ statusCode: 400, statusMessage: "Title, start, and end are required." });
  const result = await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events", {
    method: "POST", headers: { Authorization: `Bearer ${access}`, "Content-Type": "application/json" },
    body: JSON.stringify({ summary: body.summary.trim(), description: body.description ?? "", start: { dateTime: body.start, timeZone: body.timeZone ?? "Asia/Kolkata" }, end: { dateTime: body.end, timeZone: body.timeZone ?? "Asia/Kolkata" } }),
  });
  const data = await result.json();
  if (!result.ok) throw createError({ statusCode: result.status, statusMessage: "Could not add the event to Google Calendar." });
  return data;
});
