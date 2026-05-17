import type { MeetingStatus, TaskStatus } from "@/types/meeting";

const labels: Record<MeetingStatus | TaskStatus, string> = {
  scheduled: "待准备",
  prepared: "已准备",
  summarized: "已整理",
  todo: "待办",
  doing: "进行中",
  blocked: "阻塞",
  done: "完成"
};

export function StatusPill({ status }: { status: MeetingStatus | TaskStatus }) {
  return (
    <span className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
      {labels[status]}
    </span>
  );
}

