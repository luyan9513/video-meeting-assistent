import { describe, expect, it } from "vitest";
import { getNextTaskStatus, updateTaskStatus } from "@/lib/tasks";

describe("updateTaskStatus", () => {
  it("updates only the selected task status without mutating the input list", () => {
    const tasks = [
      { id: "a", title: "Send recap", status: "todo" as const },
      { id: "b", title: "Confirm budget", status: "blocked" as const }
    ];

    const updated = updateTaskStatus(tasks, "a", "done");

    expect(updated).toEqual([
      { id: "a", title: "Send recap", status: "done" },
      { id: "b", title: "Confirm budget", status: "blocked" }
    ]);
    expect(tasks[0]?.status).toBe("todo");
  });
});

describe("getNextTaskStatus", () => {
  it("cycles ordinary task statuses through an office follow-up flow", () => {
    expect(getNextTaskStatus("todo")).toBe("doing");
    expect(getNextTaskStatus("doing")).toBe("done");
    expect(getNextTaskStatus("done")).toBe("todo");
  });

  it("moves blocked tasks back to doing when the blocker is resolved", () => {
    expect(getNextTaskStatus("blocked")).toBe("doing");
  });
});
