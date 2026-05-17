"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { StatusPill } from "@/components/status-pill";
import { getNextTaskStatus, updateTaskStatus } from "@/lib/tasks";
import type { ActionItem } from "@/types/meeting";

export function TaskFollowups({ initialTasks }: { initialTasks: ActionItem[] }) {
  const [tasks, setTasks] = useState(initialTasks);

  function advanceTask(task: ActionItem) {
    if (!task.id) {
      return;
    }

    setTasks((current) => updateTaskStatus(current, task.id!, getNextTaskStatus(task.status)));
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div key={task.id ?? task.title} className="rounded-md border border-slate-200 p-3">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-slate-950">{task.title}</p>
            <StatusPill status={task.status} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {task.owner ?? "未分配"} · {task.dueAt ?? "暂无截止时间"}
          </p>
          <button
            type="button"
            onClick={() => advanceTask(task)}
            className="mt-3 inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            推进状态
            <ArrowRight size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
