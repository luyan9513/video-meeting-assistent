import Link from "next/link";
import { CalendarCheck, CheckSquare, LayoutDashboard, LogIn, LogOut } from "lucide-react";
import { signOut } from "@/app/auth/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const navItems = [
  { href: "/", label: "驾驶舱", icon: LayoutDashboard },
  { href: "/tasks", label: "待办", icon: CheckSquare }
];

export async function AppShell({ children }: { children: React.ReactNode }) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user }
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  const userEmail = user?.email ?? null;

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
              <CalendarCheck size={18} />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-950">MeetingFlow</span>
              <span className="block text-xs text-slate-500">视频会议助手</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
          </nav>
          {userEmail ? (
            <div className="flex items-center gap-2">
              <span className="hidden max-w-52 truncate rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 md:block">
                {userEmail}
              </span>
              <form action={signOut}>
                <button className="flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">
                  <LogOut size={16} />
                  退出
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <LogIn size={16} />
              登录 / 连接日历
            </Link>
          )}
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-8">{children}</div>
    </main>
  );
}
