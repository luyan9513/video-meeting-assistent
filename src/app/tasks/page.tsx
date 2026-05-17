import { AppShell } from "@/components/app-shell";
import { TaskBoard } from "@/components/task-board";
import { sampleTasks } from "@/data/sample";

export default function TasksPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-950">跨会议待办看板</h1>
        <p className="mt-2 text-sm text-slate-600">
          从会议纪要中整理待办事项，按状态跟踪负责人、截止日期和来源会议。
        </p>
      </div>
      <TaskBoard initialTasks={sampleTasks} />
    </AppShell>
  );
}
