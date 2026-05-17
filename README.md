# 视频会议助手

MeetingFlow 是一个轻量级视频会议助手 MVP，聚焦办公会议的会前准备和会后跟进。

## 核心能力

- 三段式会议驾驶舱：会前准备、会后纪要、待办跟进。
- 游客模式：无需登录即可查看示例会议和示例待办。
- Google 登录与邮箱登录：通过 Supabase Auth 接入。
- Google Calendar：登录后读取用户即将到来的会议。
- AI 纪要：粘贴文本或上传 `txt/md/pdf/docx`，调用 OpenAI 生成摘要、决策、风险和待办。
- Supabase Postgres：保存会议快照、AI 输出和 action items。

## 本地开发

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

## 验证

```bash
npm run lint
npm test
npm run build
```

## 环境变量

复制 `.env.example` 为 `.env.local`，不要提交真实值。

- `NEXT_PUBLIC_SITE_URL`：本地为 `http://localhost:3000`，生产为 Vercel 域名。
- `NEXT_PUBLIC_SUPABASE_URL`：Supabase project URL。
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`：Supabase anon key。
- `OPENAI_API_KEY`：OpenAI API key。
- `OPENAI_MODEL`：默认 `gpt-5.4-mini`。
- `AI_PROVIDER`：默认 `openai`，可设为 `mock` 做离线演示。
- `GOOGLE_CALENDAR_SCOPE`：默认包含 Google profile 和 Calendar readonly。

Google OAuth 的 client id/secret 配在 Supabase Auth provider 和 Google Cloud Console，不写入本项目环境变量。

## Supabase 配置

1. 创建 Supabase 项目。
2. 在 SQL editor 中审阅并执行 `supabase/migrations/202605160001_initial_schema.sql`。
3. 开启 Email Auth。
4. 配置 Google provider，并确保 Google OAuth 同意屏包含 Calendar readonly scope。
5. 在 Supabase Auth URL configuration 中加入：
   - `http://localhost:3000/auth/callback`
   - `https://<your-vercel-domain>/auth/callback`

## Vercel 部署

1. 在 Vercel 创建项目并连接仓库。
2. 配置 `.env.example` 中列出的环境变量。
3. 在 Google Cloud Console 和 Supabase 中加入生产回调地址。
4. 部署后先用游客模式检查首页，再用测试账号验证 Google 登录、日历读取和 AI 生成。

## 首版不做

- 不接 Zoom/Teams 真实数据。
- 不做真实录音转写。
- 不做手机号和微信扫码真登录。
- 不做复杂团队权限和多人协作。
