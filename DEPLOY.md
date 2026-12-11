# Tradt 官网 (`tradt.cc`) 上线部署指南

本目录是一个**零依赖纯静态站点**，无需构建工具，直接上传或托管即可访问。

## 目录结构
- `index.html`：官网主页面
- `style.css`：暗黑终端风响应式样式
- `main.js`：界面预览切换、FAQ、一键复制命令、自动同步 `version.json`
- `version.json`：版本与下载链接清单（发新版只需改这一个文件，同时未来可供 `Tradt.app` 做自动更新检测）
- `assets/tradt-icon.jpg`：Tradt 最新平直锋角 `T` 应用图标

---

## 推荐上线方式（0 成本 · 3 分钟搞定）

### 方式一：Cloudflare Pages（推荐，免费 HTTPS + 全球加速）
1. 将本目录推送到一个 GitHub 仓库（例如 `你的用户名/tradt-website`）；
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**；
3. 选择你的仓库，**Build command** 留空，**Build output directory** 填 `/` → 点击 **Save and Deploy**；
4. 部署成功后，在 **Custom domains** 里添加 **`tradt.cc`**（及 `www.tradt.cc`），按提示添加 DNS 解析即可自动签发 HTTPS 证书。

### 方式二：自有服务器 / Nginx
直接把本目录全部文件传到服务器（如 `/var/www/tradt.cc`），配置 Nginx 静态站点指向该目录并开启 HTTPS。

---

## 发新版时怎么更新官网下载链接？
1. 在 GitHub 仓库的 **Releases** 发布新版本并上传 `Tradt-x.x.x-macOS.dmg`；
2. 修改本目录下的 `version.json` 中的 `version` 和 `download_url`（例如 `https://github.com/你的用户名/tradt/releases/latest/download/Tradt-2.0.0-macOS.dmg`）；
3. 推送更新，全站所有下载按钮与版本号标签会自动同步为最新版本。
