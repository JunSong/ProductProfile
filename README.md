# Designer Portfolio

一个面向设计师个人品牌的静态作品集网站。整体风格采用编辑式网格、强排版层级、克制动效和高对比色块，重点突出作品、方法、能力和联系转化。

## 设计方向

- 第一屏直接展示设计师姓名、定位、合作状态和精选作品入口。
- 视觉语言避免模板化卡片堆叠，用大图、边线、网格和少量红/绿/蓝/金色建立识别度。
- 页面节奏按作品集浏览习惯组织：身份建立 → 精选案例 → 方法论 → 能力范围 → 个人说明 → 联系。
- 所有案例图片是本项目生成的原创位图占位资产，真实上线前可替换为项目截图或品牌视觉图。

## 软件架构

- `src/app`：Next.js App Router 页面入口、布局和全局样式。
- `src/components`：页面区块组件，保持展示逻辑独立。
- `src/data/portfolio.ts`：作品、能力、流程和个人信息的类型化内容源。
- `scripts/generate-assets.mjs`：生成首屏和案例预览位图。
- `public/assets`：静态图片资产目录。

当前版本是纯静态站点，不依赖数据库、认证或服务端 API。后续可以平滑扩展案例详情页、MDX 内容、无头 CMS 或访客表单。

## 本地开发

```bash
npm install
npm run dev
```

开发服务器默认运行在 `http://localhost:3000`。

## 构建与预览

```bash
npm run build
npm start
```

`npm run build` 会生成静态产物到 `out/`。

## 部署

### Vercel

1. 推送到 GitHub。
2. 在 Vercel 导入仓库。
3. Build Command 使用 `npm run build`。
4. Output Directory 使用 `out`。

### Netlify

仓库已包含 `netlify.toml`，导入仓库后使用默认配置即可：

- Build command: `npm run build`
- Publish directory: `out`

### GitHub Pages

仓库已包含 GitHub Actions 工作流。推送到 `main` 后，在仓库 Settings → Pages 中选择 GitHub Actions 作为部署来源。
