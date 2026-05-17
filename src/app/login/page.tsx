import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { signInWithEmail, signInWithGoogle } from "@/app/login/actions";
import { EmailSubmitButton } from "@/components/email-submit-button";

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const error = typeof params.error === "string" ? params.error : "";
  const sent = params.sent === "1";
  const errorMessage =
    error === "supabase-not-configured"
      ? "登录服务还没有配置完成。"
      : error === "email-login-unavailable"
        ? "请输入有效邮箱，或稍后重试。"
        : error === "auth-callback-failed"
          ? "登录链接校验失败，请重新发送一封登录邮件。"
          : error;

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
          <ArrowLeft size={16} />
          返回驾驶舱
        </Link>
        <section className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-900 text-white">
            <ShieldCheck size={20} />
          </div>
          <h1 className="mt-5 text-2xl font-semibold text-slate-950">登录并连接会议数据</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Google 登录可读取日历会议；邮箱登录用于普通账号访问。手机号和微信入口保留为未来能力。
          </p>
          {error ? (
            <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              登录未完成：{errorMessage}
            </p>
          ) : null}
          {sent ? (
            <p className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              登录邮件已发送，请查收邮箱。
            </p>
          ) : null}
          <form action={signInWithGoogle} className="mt-6">
            <button className="w-full rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white">
              使用 Google 登录并连接日历
            </button>
          </form>
          <form action={signInWithEmail} className="mt-4">
            <label htmlFor="email" className="block text-xs font-medium text-slate-600">
              邮箱登录
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="name@company.com"
                className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
              />
              <EmailSubmitButton />
            </div>
          </form>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button disabled className="flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400">
              <Phone size={16} />
              手机号即将支持
            </button>
            <button disabled className="flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400">
              <MessageCircle size={16} />
              微信扫码即将支持
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
