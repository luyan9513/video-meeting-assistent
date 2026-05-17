import Link from "next/link";
import { ArrowLeft, CalendarDays, Link2, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatusPill } from "@/components/status-pill";
import { SummaryForm } from "@/components/summary-form";
import { TaskFollowups } from "@/components/task-followups";
import { getMeetingTimeLabel } from "@/lib/calendar";
import { getMeetingDetail } from "@/lib/db";

export default async function MeetingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { meeting, output, tasks } = await getMeetingDetail(id);

  return (
    <AppShell>
      <Link href="/" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-600">
        <ArrowLeft size={16} />
        返回驾驶舱
      </Link>
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-slate-950">{meeting.title}</h1>
              <StatusPill status={meeting.status} />
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              {meeting.description ?? "暂无会议说明。建议在会前补充背景、目标和需要确认的问题。"}
            </p>
          </div>
          {meeting.meetingUrl ? (
            <a
              href={meeting.meetingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Link2 size={16} />
              打开会议链接
            </a>
          ) : null}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <InfoBox icon={<CalendarDays size={16} />} label="时间" value={getMeetingTimeLabel(meeting.startAt, meeting.endAt)} />
          <InfoBox icon={<Users size={16} />} label="参会人" value={`${meeting.attendees.length} 人`} />
          <InfoBox icon={<Link2 size={16} />} label="来源" value={meeting.source === "google_calendar" ? "日历导入" : "示例数据"} />
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <Panel title="会前准备">
            <ul className="space-y-3 text-sm text-slate-600">
              <li>• 明确本次会议目标和需要达成的决策。</li>
              <li>• 检查参会人是否覆盖业务、产品和执行负责人。</li>
              <li>• 提前准备需要共享的资料链接和关键问题。</li>
            </ul>
          </Panel>
          <Panel title="待办跟进">
            <TaskFollowups initialTasks={tasks} />
          </Panel>
        </div>
        <div className="space-y-6">
          <Panel title="最近一次纪要">
            <p className="text-sm leading-6 text-slate-600">{output.summary}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <MiniList title="决策" items={output.decisions} />
              <MiniList title="风险" items={output.risks} />
            </div>
          </Panel>
          <SummaryForm meetingId={meeting.id} meetingTitle={meeting.title} />
        </div>
      </section>
    </AppShell>
  );
}

function InfoBox({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-2 text-xs font-medium uppercase text-slate-500">
        {icon}
        {label}
      </div>
      <p className="mt-2 text-sm font-medium text-slate-950">{value}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-950">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function MiniList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
      <ul className="mt-2 space-y-2 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
