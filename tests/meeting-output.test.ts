import { describe, expect, it } from "vitest";
import { parseMeetingOutput } from "@/lib/meeting-output";

describe("parseMeetingOutput", () => {
  it("normalizes AI output into summary, decisions, risks, and action items", () => {
    const output = parseMeetingOutput({
      summary: "Team aligned on launch readiness.",
      decisions: ["Launch beta on May 28"],
      risks: ["Docs are still incomplete"],
      actionItems: [
        {
          title: "Finish onboarding checklist",
          owner: "Mia",
          dueAt: "2026-05-22",
          status: "todo"
        }
      ]
    });

    expect(output.actionItems[0]).toEqual({
      title: "Finish onboarding checklist",
      owner: "Mia",
      dueAt: "2026-05-22",
      status: "todo",
      source: "ai"
    });
  });

  it("rejects empty summaries so bad provider responses are visible", () => {
    expect(() =>
      parseMeetingOutput({
        summary: "",
        decisions: [],
        risks: [],
        actionItems: []
      })
    ).toThrow("AI output summary is required");
  });
});

