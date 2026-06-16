import { store } from "./store.js";
import { getRoute } from "./router.js";
import { setAppContent } from "./ui.js";
import { renderSidebar, renderTopbar } from "./components.js";
import { createWorkspacePage } from "./pages/workspace.js";
import { createMaterialsPage } from "./pages/materials.js";
import { createScriptsPage } from "./pages/scripts.js";
import { createProfilePage } from "./pages/profile.js";
import { sampleProject } from "./mock-data.js";
import { buildEditDraft } from "./generators.js";

const app = document.getElementById("app");

function readFormFromDom(root) {
  const get = (name) => root.querySelector(`[name="${name}"]`);
  return {
    scenario: get("scenario")?.value || "",
    platform: get("platform")?.value || "",
    reference: get("reference")?.value || "",
    product: get("product")?.value || "",
    sellingPoints: get("sellingPoints")?.value || "",
    price: get("price")?.value || "",
    tone: get("tone")?.value || "",
    taboo: get("taboo")?.value || ""
  };
}

function render() {
  const route = getRoute();
  const state = { ...sampleProject, ...store.loadState() };
  const topbar = renderTopbar({
    title: "真会说 LiveCut",
    subtitle: "面向短视频博主的内容 AI 工作台：拆对标、写口播、生成直播话术，并输出可交给剪映继续处理的 AI 剪辑草稿。",
    activeTab: route.split("/")[1] || "workspace",
    statusText: route === "/profile" ? "个人中心 · Pro 订阅" : "本地模式 · 无需联网"
  });
  const sidebar = renderSidebar(route.split("/")[1] || "workspace");

  let page = "";
  if (route === "/materials") page = createMaterialsPage({ state });
  else if (route === "/scripts") page = createScriptsPage({ state });
  else if (route === "/profile") page = createProfilePage();
  else page = createWorkspacePage({ state });

  setAppContent(app, `
    <div class="app-shell">
      ${topbar}
      <main class="workspace-shell">
        ${sidebar}
        <div class="page-host">${page}</div>
      </main>
    </div>
  `);

  bindEvents();
}

function bindEvents() {
  const root = app.querySelector(".page-host");
  if (!root) return;

  root.querySelectorAll("[data-action='sample']").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.saveState(sampleProject);
      render();
    });
  });

  root.querySelectorAll("[data-action='reset']").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.saveState({});
      render();
    });
  });

  root.querySelectorAll("[data-action='generate']").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.saveState(readFormFromDom(root));
      render();
    });
  });

  root.querySelectorAll("[data-action='polish']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = store.loadState();
      store.saveState({
        ...current,
        tone: current.tone === "闺蜜聊天" ? "温柔种草" : "闺蜜聊天"
      });
      render();
    });
  });

  root.querySelectorAll("[data-action='export-draft']").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const current = { ...sampleProject, ...store.loadState() };
      const text = buildEditDraft(current)
        .map((row) => `${row.label}: ${row.blocks.join(" / ")}`)
        .join("\n");
      await navigator.clipboard.writeText(text);
      btn.textContent = "已导出";
      setTimeout(() => render(), 700);
    });
  });

  root.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(btn.getAttribute("data-copy") || "");
      btn.textContent = "已复制";
      setTimeout(() => { btn.textContent = "复制"; }, 900);
    });
  });
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);
