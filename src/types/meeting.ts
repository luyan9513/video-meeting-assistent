export type MeetingStatus = "scheduled" | "prepared" | "summarized";

export type TaskStatus = "todo" | "doing" | "blocked" | "done";

export type MeetingSource = "sample" | "google_calendar" | "manual";

export type MeetingSnapshot = {
  id: string;
  title: string;
  description?: string;
  startAt: string;
  endAt: string;
  attendees: string[];
  meetingUrl?: string;
  source: MeetingSource;
  sourceEventId?: string;
  status: MeetingStatus;
};

export type ActionItem = {
  id?: string;
  meetingId?: string;
  title: string;
  owner?: string;
  dueAt?: string;
  status: TaskStatus;
  source: "ai" | "manual" | "sample";
};

export type MeetingOutput = {
  summary: string;
  decisions: string[];
  risks: string[];
  actionItems: ActionItem[];
};

export type CalendarEventLike = {
  id?: string | null;
  summary?: string | null;
  description?: string | null;
  start?: {
    dateTime?: string | null;
    date?: string | null;
  } | null;
  end?: {
    dateTime?: string | null;
    date?: string | null;
  } | null;
  attendees?: Array<{
    email?: string | null;
    displayName?: string | null;
  }> | null;
  hangoutLink?: string | null;
  conferenceData?: {
    entryPoints?: Array<{
      uri?: string | null;
      entryPointType?: string | null;
    }> | null;
  } | null;
};

