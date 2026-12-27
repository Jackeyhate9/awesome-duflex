# 30 秒维护指南：如何新增配方、上传封面/视频或更新活动（非技术人员友好）

**Awesome-DuFlex** 采用**「数据与界面彻底分离」**的设计。你完全不需要懂 React 或网页代码，只需把素材丢进 `public/` 目录并修改两个纯文本 JSON 文件，网站就会自动更新卡片、筛选标签和弹窗内容！

---

## 一、图片与视频素材放哪里？（零裂图防呆机制）

项目已经提前为你建好了两个静态资源文件夹：
- **封面图片目录：** `public/images/`（支持 `.png` / `.jpg` / `.webp`）
- **演示视频目录：** `public/videos/`（支持 `.mp4` / `.webm` / `.gif`）

> **自动渐变兜底：** 当 `coverImage` 或 `videoUrl` 留空 `""`（甚至填错了文件名导致加载失败）时，卡片和弹窗会**自动切换为极客风流光渐变占位背景**，绝不会报错或出现难看的“裂图”图标！你可以先上线文字配方，后续随时补拍视频。

---

## 二、30 秒新增一条「场景配方」

1. （可选）将封面图 `kitchen.jpg` 放入 `public/images/`，将 15 秒演示视频 `kitchen.mp4` 放入 `public/videos/`。
2. 打开文件：`src/data/recipes.json`
3. 在文件最外层的方括号 `[ ... ]` 里，复制任意一个现有的 `{ ... }` 块，在末尾加一个英文逗号 `,` 后粘贴，修改里面的中文字段即可：

```json
  {
    "id": "my-new-recipe-01",
    "title": "这里填配方标题（如：厨房备菜免动手大厨）",
    "category": "生活陪伴",
    "author": "@你的名字 · 城市局 Vol.01",
    "model": "MiniCPM-o 5.5",
    "coverImage": "./images/kitchen.jpg",
    "videoUrl": "./videos/kitchen.mp4",
    "runtime": "CPMo-Desktop · 8GB VRAM",
    "latency": "75ms 端侧采样",
    "tokenSaving": "对比纯云端方案：预计节省 90% Token 消耗",
    "demoMeta": {
      "duration": "00:15",
      "sceneTitle": "15 秒演示视频的场景一句话描述",
      "signalTrace": "画面/声音传感器触发简述"
    },
    "states": {
      "silent": "【静默态】写清楚 AI 什么时候必须闭嘴不打扰",
      "trigger": "【触发态】写清楚出现什么信号时 AI 开口或浮现提示",
      "background": "【后台动作】写清楚 CPMo-Desktop 在后台默默干什么"
    },
    "ruleSummary": "用两三句话讲明白这个配方的设计巧思。",
    "configFormat": "yaml",
    "configCode": "recipe_id: duflex.custom.demo\nmodel: openbmb/MiniCPM-o-5.5\n# 多行配置用 \\n 表示换行"
  }
```

> **提示：**
> - 如果暂时没有封面图或视频，把 `"coverImage": ""` 和 `"videoUrl": ""` 保持为空字符串即可。
> - `category` 请从 **`内容创作`**、**`效率办公`**、**`游戏娱乐`**、**`生活陪伴`** 四个分类中选择一个，顶部筛选按钮会自动归类。

---

## 三、30 秒新增一场「线下共创活动」

1. 打开文件：`src/data/events.json`
2. 在数组最上方复制并粘贴一段活动记录（同样支持可选的 `coverImage` 与 `videoUrl`，留空即显示极客渐变封面）：

```json
  {
    "id": "shanghai-vol-01",
    "issue": "Vol.02",
    "city": "上海 · 徐汇模速空间",
    "date": "2026.06.06（周六）14:00 - 18:00",
    "title": "上海 Vol.01：端侧多模态硬件改装局",
    "status": "招募中",
    "statusType": "recruiting",
    "coverImage": "",
    "videoUrl": "",
    "highlight": "一句话写出这场活动最吸引人的亮点总结！",
    "tags": ["限额 30 人", "端侧实机体验"],
    "ctaText": "立即报名",
    "ctaLink": "https://你的飞书报名表单链接"
  }
```

> **状态徽章颜色切换：**
> - 正在招募的活动：`"statusType": "recruiting"`（显示青色呼吸灯高亮徽章）
> - 已结束并沉淀配方的活动：`"statusType": "archived"`（显示翠绿沉淀归档徽章）

---

## 四、防踩坑三原则（保存前扫一眼）

1. **英文标点：** 键名外面的双引号 `"`、冒号 `:`、逗号 `,` 必须是**英文半角符号**。
2. **最后一个不加逗号：** 列表里**最后一条数据**的右花括号 `}` 后面**不要**多写逗号。
3. **直接生效：** 保存文件后，在本地浏览器会自动热更新刷新；推送到 GitHub 后，Vercel / GitHub Pages 会自动重新发布上线！
