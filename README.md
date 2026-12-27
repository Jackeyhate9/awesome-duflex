# Awesome-DuFlex · 给端侧 AI 装上“眼力见”

> **OpenBMB Community Showcase & Offline Co-Creation Archive**
> 面向 `MiniCPM-o 5.5` 全双工端侧模型与 `DuFlex` 范式的开源场景配方展厅 + 线下共创活动档案馆。

## 核心特性

- **纯前端零后端架构**：基于 `Vite + React + Tailwind CSS + Lucide React`，零服务器与数据库成本，支持一键部署至 GitHub Pages / Vercel。
- **数据与视图严格分离**：
  - `src/data/recipes.json`：所有 DuFlex 场景配方数据（支持预留 `coverImage` 与 `videoUrl`，为空或加载失败时自动回退至面壁官方风格粉彩轴测占位图，零报错零裂图）。
  - `src/data/events.json`：所有线下活动与黑客松归档记录。
  - 详见 [HOW_TO_EDIT.md](./HOW_TO_EDIT.md)：非技术人员 30 秒新增配方或活动指南。

## 本地开发与构建

```bash
npm install
npm run dev
```

生产静态打包：

```bash
npm run build
```

---

*Built for AI for Lives · 欢迎各地 OpenBMB 社区大使 Fork 此模板*
