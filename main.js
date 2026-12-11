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
      const heroDl = document.getElementById("heroDownloadBtn");
      const navDl = document.getElementById("navDownloadBtn");
      if (heroDl) heroDl.href = data.download_url;
      if (navDl) navDl.href = data.download_url;
    }
  } catch (_) {}
})();
