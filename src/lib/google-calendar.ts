import { google } from "googleapis";
import { mapGoogleEventToMeeting } from "@/lib/calendar";

export async function fetchGoogleCalendarMeetings(providerToken: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: providerToken });

  const calendar = google.calendar({ version: "v3", auth });
  const response = await calendar.events.list({
    calendarId: "primary",
    timeMin: new Date().toISOString(),
    maxResults: 12,
    singleEvents: true,
    orderBy: "startTime"
  });

  return (response.data.items ?? []).map(mapGoogleEventToMeeting);
}

