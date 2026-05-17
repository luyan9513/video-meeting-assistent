import OpenAI from "openai";
import { meetingOutputJsonInstruction, parseJsonMeetingOutput } from "@/lib/meeting-output";
import { sampleOutput } from "@/data/sample";
import type { MeetingOutput } from "@/types/meeting";

export type GenerateMeetingSummaryInput = {
  meetingTitle?: string;
  rawText: string;
};

export async function generateMeetingSummary(
  input: GenerateMeetingSummaryInput
): Promise<MeetingOutput> {
  const provider = process.env.AI_PROVIDER?.trim().toLowerCase() || "openai";

  if (provider === "mock") {
    return sampleOutput;
  }

  if (provider !== "openai") {
    throw new Error(`Unsupported AI provider: ${provider}`);
  }

  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
    instructions: [
      "You are a meeting assistant for office teams.",
      "Summarize the transcript in Chinese.",
      "Extract decisions, risks, and concrete follow-up action items.",
      meetingOutputJsonInstruction
    ].join("\n"),
    input: [
      input.meetingTitle ? `Meeting title: ${input.meetingTitle}` : "",
      "Raw meeting text:",
      input.rawText
    ]
      .filter(Boolean)
      .join("\n\n")
  });

  return parseJsonMeetingOutput(response.output_text);
}
