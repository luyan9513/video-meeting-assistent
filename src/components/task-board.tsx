"use client";

import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { StatusPill } from "@/components/status-pill";
import { getNextTaskStatus, groupTasksByStatus, updateTaskStatus } from "@/lib/tasks";
import type { ActionItem, TaskStatus } from "@/types/meeting";

const columns: Array<{ status: TaskStatus; title: string }> = [
  { status: "todo", title: "待办" },
  { status: "doing", title: "进行中" },
  { status: "blocked", title: "阻塞" },
  { status: "done", title: "完成" }
];

export function TaskBoard({ initialTasks }: { initialTasks: ActionItem[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const groups = useMemo(() => groupTasksByStatus(tasks), [tasks]);

  function advanceTask(task: ActionItem) {
    if (!task.id) {
      return;
    }

    setTasks((current) => updateTaskStatus(current, task.id!, getNextTaskStatus(task.status)));
  }

  function resetTasks() {
    setTasks(initialTasks);
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">点击任务上的按钮即可推进演示状态，不会写入真实数据库。</p>
        <button
          type="button"
          onClick={resetTasks}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          重置
        </button>
      </div>
      <div className="grid gap-4 lg:grid-cols-4">
        {columns.map((column) => (
          <section key={column.status} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-950">{column.title}</h2>
              <StatusPill status={column.status} />
            </div>
            <div className="space-y-3">
              {groups[column.status].map((task) => (
                <article key={task.id ?? task.title} className="rounded-md border border-slate-200 bg-slate-50 p-3">
                  <p className="text-sm font-medium text-slate-950">{task.title}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    {task.owner ?? "未分配"} · {task.dueAt ?? "暂无截止时间"}
                  </p>
                  <button
                    type="button"
                    onClick={() => advanceTask(task)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    推进状态
                    <ArrowRight size={14} />
                  </button>
                </article>
              ))}
              {groups[column.status].length === 0 ? (
                <p className="rounded-md border border-dashed border-slate-200 p-3 text-sm text-slate-400">
                  暂无任务
                </p>
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
