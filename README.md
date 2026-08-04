# Listener

“聆听此刻”是一处安静的个人数字空间。项目包含沉浸式首页、倾听者自述、环境声音画廊、时间胶囊和匿名访客留言。

## 技术栈

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS 4
- Framer Motion
- Three.js / React Three Fiber
- GSAP / ScrollTrigger
- Supabase / Zod
- Vitest / Testing Library

## 本地运行

需要 Node.js 22 或更高版本。

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。没有 Supabase 环境变量时，`/moment` 会显示演示数据和“预览模式”标记；演示留言只更新当前浏览器界面，不会永久保存。

## Supabase

1. 创建 Supabase 项目。
2. 在 SQL Editor 中运行 `supabase/migrations/202608040001_listener_schema.sql`。
3. 复制 `.env.example` 为 `.env.local` 并填写：

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

`SUPABASE_SERVICE_ROLE_KEY` 只供 Next.js 服务端路由使用，切勿暴露到浏览器或提交到 Git。

## 环境声音

声音只会在用户主动点击后加载，且同一时间只播放一个。首版通过 Wikimedia Commons 流式播放四段公共领域或 CC0 录音；每张卡片都提供原始来源链接，完整说明见 `public/audio/README.md`。

如需自托管，将音频放入 `public/audio/`，再修改 `lib/content.ts` 中各音轨的 `source` 与 `creditUrl`。

## 验证

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

生产构建显式使用 Webpack，避免部分受限托管环境中 Turbopack 的 CSS 子进程端口限制。

## 部署

项目可直接部署到 Vercel：导入 GitHub 仓库、配置上述两个环境变量并部署。未配置 Supabase 时网站仍能上线用于视觉预览，但访客留言不会持久化。

## 路由

- `/`：沉浸式首页
- `/about`：倾听者自述
- `/sound`：环境声音画廊
- `/moment`：时间胶囊与访客留言
- `/api/messages`：留言读取与写入
- `/api/moments`：时刻读取与受控写入
