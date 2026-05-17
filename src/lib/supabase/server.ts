import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { hasSupabaseEnv } from "@/lib/env";

type CreateSupabaseServerClientOptions = {
  writableCookies?: boolean;
};

export function createSupabaseServerClient(options: CreateSupabaseServerClientOptions = {}) {
  if (!hasSupabaseEnv()) {
    return null;
  }

  const cookieStore = cookies();
  const cookieMethods = {
    async getAll() {
      return (await cookieStore).getAll();
    }
  };

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: options.writableCookies
        ? {
            ...cookieMethods,
            async setAll(cookiesToSet) {
              const store = await cookieStore;
              cookiesToSet.forEach(({ name, value, options }) => {
                store.set(name, value, options);
              });
            }
          }
        : cookieMethods
    }
  );
}
