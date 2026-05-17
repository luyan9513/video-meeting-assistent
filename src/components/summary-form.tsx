"use client";

import { useState } from "react";
import { FileText, Mic, Sparkles, Upload } from "lucide-react";
import type { MeetingOutput } from "@/types/meeting";

export function SummaryForm({ meetingId, meetingTitle }: { meetingId: string; meetingTitle: string }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [output, setOutput] = useState<MeetingOutput | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submit() {
    setError("");
    setIsLoading(true);

    const formData = new FormData();
    formData.set("meetingId", meetingId);
    formData.set("meetingTitle", meetingTitle);
    formData.set("text", text);
    if (file) {
      formData.set("file", file);
    }

    const response = await fetch("/api/ai/summarize", {
      method: "POST",
      body: formData
    });
    const payload = await response.json();
    setIsLoading(false);

    if (!response.ok) {
      setError(payload.error ?? "生成失败，请稍后重试。");
      return;
    }

    setOutput(payload.output);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-950">AI 纪要生成</h2>
          <p className="mt-1 text-sm text-slate-500">粘贴会议文本或上传文档，生成摘要、决策、风险和待办。</p>
        </div>
        <Sparkles className="text-slate-500" size={20} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="粘贴会议转写、聊天记录或原始纪要..."
          className="min-h-44 resize-y rounded-md border border-slate-300 bg-white p-3 text-sm outline-none focus:border-slate-500"
        />
        <div className="space-y-3">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-600 hover:bg-slate-100">
            <Upload size={18} />
            <span className="mt-2 font-medium">{file ? file.name : "上传 txt / md / pdf / docx"}</span>
            <input
              type="file"
              accept=".txt,.md,.pdf,.docx"
              className="hidden"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </label>
          <button
            type="button"
            onClick={submit}
            disabled={isLoading || (!text.trim() && !file)}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <FileText size={16} />
            {isLoading ? "生成中..." : "生成纪要和待办"}
          </button>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-500"
            disabled
          >
            <Mic size={16} />
            录音转写即将支持
          </button>
        </div>
      </div>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      {output ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <div className="rounded-md border border-slate-200 p-4 lg:col-span-3">
            <h3 className="text-sm font-semibold text-slate-950">摘要</h3>
            <p className="mt-2 text-sm text-slate-600">{output.summary}</p>
          </div>
          <ResultList title="决策" items={output.decisions} />
          <ResultList title="风险" items={output.risks} />
          <ResultList title="待办" items={output.actionItems.map((item) => item.title)} />
        </div>
      ) : null}
    </section>
  );
}

function ResultList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-md border border-slate-200 p-4">
      <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
      <ul className="mt-2 space-y-2 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

