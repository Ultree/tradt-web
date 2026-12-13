// Tradt Official Website — tradt.cc

// 1. 界面预览标签切换
document.querySelectorAll(".preview-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.panel;
    document.querySelectorAll(".preview-tab").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".preview-panel").forEach((p) => {
      p.classList.toggle("active", p.dataset.panel === target);
    });
  });
});

// 2. FAQ 折叠展开
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    if (item) item.classList.toggle("open");
  });
});

// 3. 复制首次安装信任命令
const copyBtn = document.getElementById("copyCmdBtn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const cmd = document.getElementById("installCmd")?.textContent || "xattr -cr /Applications/Tradt.app";
    try {
      await navigator.clipboard.writeText(cmd);
      copyBtn.textContent = "已复制 ✓";
    } catch (_) {
      copyBtn.textContent = "请手动复制";
    }
    setTimeout(() => {
      copyBtn.textContent = "复制命令";
    }, 1800);
  });
}

// 4. 自动读取 version.json，统一同步全站版本号与最新下载链接
(async function syncLatestRelease() {
  try {
    const resp = await fetch("./version.json", { cache: "no-store" });
    if (!resp.ok) return;
    const data = await resp.json();
    const ver = data.version ? `v${data.version.replace(/^v/i, "")}` : "v2.0.0";
    const heroVer = document.getElementById("heroVersionText");
    const btnTag = document.getElementById("btnVersionTag");
    if (heroVer) heroVer.textContent = `Tradt ${ver} · 原生 macOS 桌面应用 · 免费开源接口`;
    if (btnTag) btnTag.textContent = ver;
    if (data.download_url && !data.download_url.includes("YOUR_USERNAME")) {
      document.querySelectorAll('[data-dl-arch="arm64"]').forEach((el) => {
        el.href = data.download_url;
        el.setAttribute("download", "");
      });
    }
    if (data.download_url_intel) {
      document.querySelectorAll('[data-dl-arch="intel"]').forEach((el) => {
        el.href = data.download_url_intel;
        el.setAttribute("download", "");
      });
    }
  } catch (_) {}
})();

// 4.5 下载版本下拉菜单（Apple Silicon / Intel 双架构选择）
const downloadDropdowns = document.querySelectorAll("[data-download-dropdown]");

function closeAllDownloadMenus() {
  downloadDropdowns.forEach((dd) => {
    dd.classList.remove("open");
    const trigger = dd.querySelector(".download-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  });
}

downloadDropdowns.forEach((dd) => {
  const trigger = dd.querySelector(".download-trigger");
  if (!trigger) return;
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !dd.classList.contains("open");
    closeAllDownloadMenus();
    if (willOpen) {
      dd.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
  dd.querySelectorAll(".download-item").forEach((item) => {
    item.addEventListener("click", () => {
      setTimeout(closeAllDownloadMenus, 120);
    });
  });
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-download-dropdown]")) {
    closeAllDownloadMenus();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllDownloadMenus();
});


// 5. 全屏图片灯箱（支持点击放大、左右切换、Esc 关闭）
const GALLERY_SHOTS = [
  { src: "./assets/screenshots/shot-stock-ai.png", caption: "个股看盘 · 策略买卖点、持仓成本线、MACD 副图与五档盘口" },
  { src: "./assets/screenshots/shot-ai-analysis.png", caption: "AI 投研分析 · 多模型并发会诊、大盘指数卡片与吸金行业可视化" },
  { src: "./assets/screenshots/shot-hot.png", caption: "今日热点 · 7×24 财经热词词云、4 条爆火原因拆解与基本面驱动事件" },
  { src: "./assets/screenshots/shot-radar.png", caption: "资金雷达 · 1/3/5/10 日行业主力净流入与净流出轮动排行" },
  { src: "./assets/screenshots/shot-broad.png?v=2", caption: "宽基观测 · 16 只核心宽基 ETF 资金流向与护盘共振监控" },
  { src: "./assets/screenshots/shot-global.png?v=2", caption: "全球股市 · 中国/港股、美洲、亚太、欧洲 20 大核心指数实时监控" },
];

let lbIndex = 0;
const lbEl = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");

function openLightbox(idx) {
  lbIndex = (idx + GALLERY_SHOTS.length) % GALLERY_SHOTS.length;
  const item = GALLERY_SHOTS[lbIndex];
  if (!lbEl || !item) return;
  lbImg.src = item.src;
  lbImg.alt = item.caption;
  lbCaption.textContent = `${lbIndex + 1} / ${GALLERY_SHOTS.length} · ${item.caption}`;
  lbEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lbEl) return;
  lbEl.classList.add("hidden");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => openLightbox(Number(el.dataset.lightbox || 0)));
});

document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(lbIndex - 1));
document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(lbIndex + 1));
lbEl?.addEventListener("click", (e) => {
  if (e.target === lbEl) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (!lbEl || lbEl.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
  if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
});
