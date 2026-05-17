# 真实环境配置清单

这份清单用于把 MeetingFlow 从本地演示接到真实 Supabase、Google Calendar、OpenAI 和 Vercel。

## 需要你提供

请不要把密钥提交到 Git。可以直接发给当前 Codex 会话用于本机配置；如果不想在聊天里暴露密钥，也可以自己写入 `.env.local` 和 Vercel Dashboard。

- Supabase project URL：形如 `https://xxxx.supabase.co`
- Supabase anon public key：`NEXT_PUBLIC_SUPABASE_ANON_KEY`
- OpenAI API key：`OPENAI_API_KEY`
- 生产站点 URL：Vercel 部署后形如 `https://xxxx.vercel.app`
- Google Cloud OAuth client id/secret：只填到 Supabase Dashboard，不需要写入本项目 `.env`

## 本地 `.env.local`

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=<supabase-project-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase-anon-key>
OPENAI_API_KEY=<openai-api-key>
OPENAI_MODEL=gpt-5.4-mini
AI_PROVIDER=openai
GOOGLE_CALENDAR_SCOPE="openid email profile https://www.googleapis.com/auth/calendar.readonly"
```

## Supabase

1. 在 Supabase SQL editor 审阅并执行 `supabase/migrations/202605160001_initial_schema.sql`。
2. Auth > Providers > Email：启用 email magic link。
3. Auth > Providers > Google：填入 Google OAuth client id/secret。
4. Auth > URL Configuration：
   - Site URL 本地设为 `http://localhost:3000`。
   - Redirect URLs 添加 `http://localhost:3000/auth/callback`。
   - 部署后再添加 `https://<your-vercel-domain>/auth/callback`。

## Google Cloud Console

1. 创建或选择 Google Cloud project。
2. 启用 Google Calendar API。
3. 配置 OAuth consent screen。
4. 创建 Web OAuth client。
5. Authorized redirect URIs 添加 Supabase 提供的 OAuth callback URL，通常在 Supabase Google provider 配置页显示。
6. Scope 至少包含：
   - `openid`
   - `email`
   - `profile`
   - `https://www.googleapis.com/auth/calendar.readonly`

## Vercel

在 Vercel Project Settings > Environment Variables 设置：

- `NEXT_PUBLIC_SITE_URL=https://<your-vercel-domain>`
- `NEXT_PUBLIC_SUPABASE_URL=<supabase-project-url>`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase-anon-key>`
- `OPENAI_API_KEY=<openai-api-key>`
- `OPENAI_MODEL=gpt-5.4-mini`
- `AI_PROVIDER=openai`
- `GOOGLE_CALENDAR_SCOPE=openid email profile https://www.googleapis.com/auth/calendar.readonly`

生产部署后，把 Vercel 域名同步回 Supabase Redirect URLs。
