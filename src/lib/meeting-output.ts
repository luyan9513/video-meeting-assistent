import { z } from "zod";
import type { MeetingOutput } from "@/types/meeting";

const actionItemSchema = z.object({
  id: z.string().optional(),
  meetingId: z.string().optional(),
  title: z.string().trim().min(1, "Action item title is required"),
  owner: z.string().trim().optional(),
  dueAt: z.string().trim().optional(),
  status: z.enum(["todo", "doing", "blocked", "done"]).default("todo"),
  source: z.enum(["ai", "manual", "sample"]).default("ai")
});

const meetingOutputSchema = z.object({
  summary: z.string().trim().min(1, "AI output summary is required"),
  decisions: z.array(z.string().trim().min(1)).default([]),
  risks: z.array(z.string().trim().min(1)).default([]),
  actionItems: z.array(actionItemSchema).default([])
});

export function parseMeetingOutput(value: unknown): MeetingOutput {
  const parsed = meetingOutputSchema.safeParse(value);

  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "AI output is invalid";
    throw new Error(message);
  }

  return parsed.data;
}

export function parseJsonMeetingOutput(text: string): MeetingOutput {
  const trimmed = text.trim();
  const jsonText = trimmed.startsWith("```")
    ? trimmed.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim()
    : trimmed;

  try {
    return parseMeetingOutput(JSON.parse(jsonText));
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("AI output must be valid JSON");
    }

    throw error;
  }
}

export const meetingOutputJsonInstruction = `
Return only JSON with this shape:
{
  "summary": "one concise paragraph in Chinese",
  "decisions": ["decision strings"],
  "risks": ["risk strings"],
  "actionItems": [
    {"title": "task", "owner": "person or team", "dueAt": "YYYY-MM-DD if known", "status": "todo"}
  ]
}
`;

