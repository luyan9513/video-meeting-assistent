import { NextResponse } from "next/server";
import { extractTextFromUpload } from "@/lib/file-input";
import { generateMeetingSummary } from "@/lib/ai/provider";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const meetingId = String(formData.get("meetingId") ?? "");
  const meetingTitle = String(formData.get("meetingTitle") ?? "");
  const pastedText = String(formData.get("text") ?? "").trim();
  const file = formData.get("file");

  try {
    const fileText = file instanceof File ? await extractTextFromUpload(file) : "";
    const rawText = [pastedText, fileText].filter(Boolean).join("\n\n").trim();

    if (!rawText) {
      return NextResponse.json({ error: "请粘贴会议文本或上传文件" }, { status: 400 });
    }

    const output = await generateMeetingSummary({ meetingTitle, rawText });
    await saveOutput(meetingId, rawText, output);

    return NextResponse.json({ output });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "AI summarize failed" },
      { status: 500 }
    );
  }
}

async function saveOutput(
  meetingId: string,
  rawText: string,
  output: Awaited<ReturnType<typeof generateMeetingSummary>>
) {
  const supabase = createSupabaseServerClient({ writableCookies: true });
  if (!supabase || !meetingId) {
    return;
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  const { data: meetingOutput } = await supabase
    .from("meeting_outputs")
    .insert({
      meeting_id: meetingId,
      summary: output.summary,
      decisions: output.decisions,
      risks: output.risks,
      raw_input: rawText
    })
    .select("id")
    .single();

  if (meetingOutput?.id && output.actionItems.length > 0) {
    await supabase.from("action_items").insert(
      output.actionItems.map((item) => ({
        meeting_id: meetingId,
        output_id: meetingOutput.id,
        title: item.title,
        owner: item.owner ?? null,
        due_at: item.dueAt ?? null,
        status: item.status,
        source: item.source
      }))
    );
  }
}
