import { describe, expect, it } from "vitest";
import { mapGoogleEventToMeeting } from "@/lib/calendar";

describe("mapGoogleEventToMeeting", () => {
  it("maps a timed Google Calendar event into a meeting snapshot", () => {
    const meeting = mapGoogleEventToMeeting({
      id: "event-123",
      summary: "Q2 Sales Review",
      description: "Review renewal risks and pipeline.",
      start: { dateTime: "2026-05-16T10:00:00+08:00" },
      end: { dateTime: "2026-05-16T10:45:00+08:00" },
      attendees: [
        { email: "ana@example.com", displayName: "Ana" },
        { email: "lee@example.com" }
      ],
      hangoutLink: "https://meet.google.com/abc-defg-hij"
    });

    expect(meeting).toEqual({
      id: "event-123",
      title: "Q2 Sales Review",
      description: "Review renewal risks and pipeline.",
      startAt: "2026-05-16T10:00:00+08:00",
      endAt: "2026-05-16T10:45:00+08:00",
      attendees: ["Ana <ana@example.com>", "lee@example.com"],
      meetingUrl: "https://meet.google.com/abc-defg-hij",
      source: "google_calendar",
      sourceEventId: "event-123",
      status: "scheduled"
    });
  });

  it("uses all-day dates and safe fallbacks when fields are missing", () => {
    const meeting = mapGoogleEventToMeeting({
      id: "all-day-1",
      start: { date: "2026-05-20" },
      end: { date: "2026-05-21" }
    });

    expect(meeting.title).toBe("Untitled meeting");
    expect(meeting.startAt).toBe("2026-05-20");
    expect(meeting.endAt).toBe("2026-05-21");
    expect(meeting.attendees).toEqual([]);
  });
});

