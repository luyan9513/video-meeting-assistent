import Link from "next/link";
import { Users, Video } from "lucide-react";
import { getMeetingTimeLabel } from "@/lib/calendar";
import { StatusPill } from "@/components/status-pill";
import type { MeetingSnapshot } from "@/types/meeting";

export function MeetingCard({ meeting }: { meeting: MeetingSnapshot }) {
  return (
    <Link
      href={`/meetings/${meeting.id}`}
      className="block rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-950">{meeting.title}</h3>
          <p className="mt-1 text-xs text-slate-500">
            {getMeetingTimeLabel(meeting.startAt, meeting.endAt)}
          </p>
        </div>
        <StatusPill status={meeting.status} />
      </div>
      <p className="mt-3 line-clamp-2 min-h-10 text-sm text-slate-600">
        {meeting.description ?? "暂无会议说明，建议补充议程、资料和关键问题。"}
      </p>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <Users size={14} />
          {meeting.attendees.length || 0} 位参会人
        </span>
        {meeting.meetingUrl ? (
          <span className="flex items-center gap-1 text-slate-700">
            <Video size={14} />
            会议链接
          </span>
        ) : null}
      </div>
    </Link>
  );
}
