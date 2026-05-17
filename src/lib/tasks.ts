import type { ActionItem, TaskStatus } from "@/types/meeting";

export function updateTaskStatus<T extends Pick<ActionItem, "id" | "status">>(
  tasks: T[],
  id: string,
  status: TaskStatus
): T[] {
  return tasks.map((task) => (task.id === id ? { ...task, status } : task));
}

export function getNextTaskStatus(status: TaskStatus): TaskStatus {
  if (status === "todo") {
    return "doing";
  }

  if (status === "doing") {
    return "done";
  }

  if (status === "blocked") {
    return "doing";
  }

  return "todo";
}

export function groupTasksByStatus(tasks: ActionItem[]) {
  return {
    todo: tasks.filter((task) => task.status === "todo"),
    doing: tasks.filter((task) => task.status === "doing"),
    blocked: tasks.filter((task) => task.status === "blocked"),
    done: tasks.filter((task) => task.status === "done")
  };
}
