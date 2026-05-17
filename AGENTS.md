# AGENTS.md

本文件约束本项目内的 Codex 工作方式。任何源码、配置、文档修改都必须遵守这里的规则。

## 项目定位

这是一个「视频会议助手」网页应用，面向办公场景的会前准备与会后跟进。首版目标是可部署、可演示、可验证的 MVP：

- 游客打开链接即可看到示例会议数据。
- 登录后可读取 Google Calendar 会议。
- 用户可粘贴或上传会议文本，由 AI 生成纪要、决策、风险和待办。
- 会议快照、AI 输出、待办保存到 Supabase Postgres。

## 技术栈

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth/Postgres
- Google Calendar API
- OpenAI Responses API
- Vitest 单元测试
- Vercel 部署

## 目录约定

- `src/app/`：Next.js 页面、布局和 API Route Handlers。
- `src/components/`：可复用 UI 组件。
- `src/lib/`：业务逻辑、第三方服务封装、数据映射和校验。
- `src/data/`：游客模式示例数据。
- `src/types/`：共享类型。
- `tests/`：单元测试和 API 级测试。
- `supabase/migrations/`：数据库迁移脚本。只允许创建或修改脚本，不得在未确认前执行真实迁移。

## 环境变量

不得提交 `.env*`、密钥、token、证书或真实凭据。需要的变量只写入 `.env.example` 和 README：

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY`
- `AI_PROVIDER`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_CALENDAR_SCOPE`

## 常用命令

只使用 `package.json` 中声明的命令：

- `npm run dev`：本地开发。
- `npm run lint`：静态检查。
- `npm test`：运行单元测试。
- `npm run build`：生产构建验证。

## 开发规则

- 大改动前先有计划；计划确认后再执行。
- 新功能和核心业务逻辑先写测试，再实现。
- 修改范围保持外科手术式，不做无关重构。
- 不为了让代码跑通而绕过错误、注释掉问题或吞掉异常。
- 数据库 schema 或真实数据迁移执行前必须再次获得用户确认。
- 不执行 `git push`、`git rebase`、`git reset --hard`、生产部署或公开发布，除非用户明确要求。

## 验证要求

源码改完后必须尽量运行：

1. `npm run lint`
2. `npm test`
3. `npm run build`

如果命令不存在、依赖无法安装或验证失败，最终回复必须说明原因、输出要点和剩余风险。
