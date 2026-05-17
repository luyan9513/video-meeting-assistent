export function getServerEnv(name: string) {
  return process.env[name]?.trim();
}

export function hasSupabaseEnv() {
  return Boolean(
    getServerEnv("NEXT_PUBLIC_SUPABASE_URL") && getServerEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY")
  );
}

