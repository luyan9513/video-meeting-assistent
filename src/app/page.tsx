import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, ClipboardList, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { MeetingCard } from "@/components/meeting-card";
import { sampleOutput, sampleTasks } from "@/data/sample";
import { getMeetingsForCurrentUser } from "@/lib/db";

export default async function DashboardPage() {
  const meetings = await getMeetingsForCurrentUser();
  const nextMeeting = meetings[0];
  const isShowingSampleData = meetings.every((meeting) => meeting.source === "sample");

  return (
    <AppShell>
      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Sparkles size={16} />
            会前准备 · 会后纪要 · 待办跟进
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950">
            把会前准备、会议纪要和待办跟进放到一个工作台
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            登录后可以连接日历查看即将开始的会议；会后粘贴转写或上传文档，即可生成摘要、决策、风险和待办，减少人工整理和遗漏。
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-slate-950">今日工作概览</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Metric label="会议" value={meetings.length.toString()} />
            <Metric label="待办" value={sampleTasks.length.toString()} />
            <Metric label="风险" value={sampleOutput.risks.length.toString()} />
          </div>
          {isShowingSampleData ? (
            <p className="mt-3 rounded-md bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-500">
              当前展示示例会议，便于快速体验。连接日历后，这里会显示你的真实会议安排。
            </p>
          ) : null}
          <Link
            href="/login"
            className="mt-4 flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
          >
            连接日历
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-3">
        <WorkflowCard
          icon={<CalendarDays size={18} />}
          title="会前准备"
          body="汇总会议时间、参会人、资料和问题清单，让下一场会议不用临时翻日历和聊天记录。"
        />
        <WorkflowCard
          icon={<ClipboardList size={18} />}
          title="会后纪要"
          body="粘贴会议转写或上传文档，一键生成摘要、决策和风险，减少人工整理时间。"
        />
        <WorkflowCard
          icon={<CheckCircle2 size={18} />}
          title="待办跟进"
          body="自动整理待办事项，按负责人、截止时间和状态跟踪，降低遗漏风险。"
        />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-950">即将开始的会议</h2>
            <Link href="/tasks" className="text-sm font-medium text-slate-600 hover:text-slate-950">
              查看全部待办
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {meetings.map((meeting) => (
              <MeetingCard key={meeting.id} meeting={meeting} />
            ))}
          </div>
        </div>
        <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-950">下一步建议</h2>
          <div className="mt-4 space-y-3">
            {sampleTasks.map((task) => (
              <div key={task.id} className="rounded-md border border-slate-200 p-3">
                <p className="text-sm font-medium text-slate-950">{task.title}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {task.owner ?? "未分配"} · {task.dueAt ?? "暂无截止时间"}
                </p>
              </div>
            ))}
          </div>
          {nextMeeting ? (
            <Link
              href={`/meetings/${nextMeeting.id}`}
              className="mt-4 flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700"
            >
              准备下一场会议
              <ArrowRight size={16} />
            </Link>
          ) : null}
        </aside>
      </section>
    </AppShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
      <p className="text-xl font-semibold text-slate-950">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}

function WorkflowCard({
  icon,
  title,
  body
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-100 text-slate-700">
        {icon}
      </div>
      <h2 className="mt-4 text-base font-semibold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
