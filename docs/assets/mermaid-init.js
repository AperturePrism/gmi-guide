/* Mermaid 图表初始化
 *
 * Material for MkDocs 的 Mermaid 支持需要手动初始化。
 * 这里用 ESM 动态导入官方 CDN 构建，并根据主题切换重绘图表，
 * 使图在明/暗两种配色下都可读。
 */
(function () {
  const MERMAID_ESM = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
  const THEME_KEY = "__gmi_mermaid_theme";
  let renderSeq = 0;

  function isDark() {
    return (
      document.body.getAttribute("data-md-color-scheme") === "slate" ||
      document.documentElement.getAttribute("data-theme") === "dark"
    );
  }

  function themeConfig() {
    return {
      startOnLoad: false,
      securityLevel: "loose",
      fontFamily:
        '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif',
      theme: isDark() ? "dark" : "default",
      themeVariables: {
        fontSize: "14px",
        primaryColor: "#e8eaf6",
        primaryTextColor: "#1a237e",
        primaryBorderColor: "#5c6bc0",
        lineColor: "#78909c",
        secondaryColor: "#e0f2f1",
        tertiaryColor: "#f5f7fa",
      },
      flowchart: { curve: "basis", wrap: true, useMaxWidth: true },
      sequence: { useMaxWidth: true },
      gantt: { useMaxWidth: true },
    };
  }

  async function render() {
    const blocks = Array.from(document.querySelectorAll("pre.mermaid, .mermaid"));
    if (!blocks.length) return;

    const seq = ++renderSeq;
    let mermaid;
    try {
      mermaid = (await import(MERMAID_ESM)).default;
    } catch (err) {
      console.warn("[GMI] Mermaid 加载失败，图表将显示为源码：", err);
      return;
    }
    // 主题切换期间若有新的渲染请求，放弃本次
    if (seq !== renderSeq) return;

    mermaid.initialize(themeConfig());

    blocks.forEach((el) => {
      // 保留原始源码，便于切换主题后重新渲染
      if (!el.dataset.src) {
        el.dataset.src = el.textContent;
      }
      const src = el.dataset.src;
      const id = "gmi-mermaid-" + Math.random().toString(36).slice(2, 9);
      try {
        mermaid
          .render(id, src)
          .then(({ svg }) => {
            if (seq !== renderSeq) return;
            el.innerHTML = svg;
            el.classList.add("gmi-mermaid-rendered");
            el.removeAttribute("data-src");
          })
          .catch((err) => {
            console.warn("[GMI] Mermaid 渲染失败：", err);
          });
      } catch (err) {
        console.warn("[GMI] Mermaid 渲染异常：", err);
      }
    });
  }

  // 主题切换时重绘（MkDocs Material 会改写 body 的 data-md-color-scheme）
  function watchTheme() {
    const observer = new MutationObserver(() => {
      const cur = isDark() ? "dark" : "default";
      if (window[THEME_KEY] === cur) return;
      window[THEME_KEY] = cur;
      render();
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-md-color-scheme"],
    });
  }

  // mkdocs-material 的 instant loading 会在导航时替换内容，需重新渲染
  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(function () {
      window[THEME_KEY] = isDark() ? "dark" : "default";
      render();
    });
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      window[THEME_KEY] = isDark() ? "dark" : "default";
      render();
      watchTheme();
    });
  } else {
    window[THEME_KEY] = isDark() ? "dark" : "default";
    render();
    watchTheme();
  }
})();
