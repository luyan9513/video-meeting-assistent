"use client";

import { useFormStatus } from "react-dom";
import { Mail } from "lucide-react";

export function EmailSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
    >
      <Mail size={16} />
      {pending ? "发送中..." : "发送登录链接"}
    </button>
  );
}
