
# 漫游世界 — 旅游网站（前端大作业）

## 📖 项目简介
一个基于 **HTML5 / CSS3 / JavaScript** 实现的旅游主题网站，包含首页、目的地展示、用户登录注册、收藏功能、互动小游戏、联系我们等模块。支持响应式布局，移动端友好。

## 📂 项目结构
```
.
├── index.html          # 首页（粒子背景、轮播、收藏展示、视频）
├── login.html          # 登录页（表单验证、本地存储）
├── register.html       # 注册页（表单验证、本地存储）
├── destinations.html   # 目的地页（搜索、筛选、收藏、分页）
├── about.html          # 关于我们 + 联系我们表单
├── game.html           # 互动小游戏（答题奖励码）
│
├── css/style.css       # 样式文件（含夜间模式）
├── js/main.js          # 全局脚本（登录/注册逻辑、收藏、互动、打字机效果等）
├── js/particle.js      # Canvas 粒子背景
├── js/carousel.js      # 轮播图逻辑
│
├── data/destinations.json # 目的地数据（支持分页加载）
├── images/             # 图片目录（可替换为真实景点图）
├── video/              # 视频目录（示例占位）
│
├── fetch_images.sh     # 脚本：下载真实图片到 images/
├── deploy.sh           # 脚本：本地一键推送到 gh-pages 分支
├── .github/workflows/deploy.yml # GitHub Actions 自动部署配置
└── README.md           # 项目说明（本文档）
```

## 🚀 使用方法
1. 克隆或下载本项目后，直接用浏览器打开 `index.html` 即可本地预览。
2. 目的地页面（`destinations.html`）会从 `data/destinations.json` 加载数据并支持分页。

### 替换图片
- 执行 `fetch_images.sh`，将其中的 URL 替换为你在 [Unsplash](https://unsplash.com) 搜索并复制的真实图片直链。  
- 运行脚本后，真实图片会保存到 `images/` 下并替换占位图。

### 部署到 GitHub Pages
**方法一：GitHub Actions（推荐）**
1. 将本项目推送到 GitHub 仓库的 `main` 分支。
2. GitHub Actions 会自动运行 `.github/workflows/deploy.yml`，发布网站到 `gh-pages` 分支。
3. 在 GitHub → Settings → Pages 中启用 Pages，选择 `gh-pages` 分支。
4. 稍等片刻即可通过 `https://用户名.github.io/仓库名/` 访问。

**方法二：本地脚本**
```bash
./deploy.sh
```
会将当前目录内容推送到 `gh-pages` 分支（需提前配置好 `origin` 远程仓库）。

## 🛠️ 技术点覆盖
- **HTML5**：语义化标签、表单、多媒体
- **CSS3**：Flex/Grid 布局、动画、过渡、夜间模式
- **JavaScript**：表单验证、localStorage 数据存储、粒子背景、轮播图、互动小游戏
- **响应式设计**：Media Queries
- **前端优化**：数据驱动渲染（JSON）、分页加载

## ✨ 功能亮点
- 目的地搜索 / 筛选 / 收藏（收藏结果可在首页查看并管理）
- 夜间模式切换
- 粒子背景 + 轮播图
- 互动答题小游戏（生成奖励码并保存历史）
- 联系我们表单（保存留言到本地存储）

---
© 2025 漫游世界 | 课程大作业演示
