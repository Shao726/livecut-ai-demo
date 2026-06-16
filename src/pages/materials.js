import { sampleMaterials } from "../mock-data.js";
import { escapeHtml } from "../ui.js";

export function createMaterialsPage({ state }) {
  const product = state.product || "当前商品";
  const projectMaterials = [
    ...sampleMaterials,
    { name: "商品卖点卡", status: state.sellingPoints ? "已生成" : "待补充", tag: "SELL", desc: `${product} 的核心卖点已整理为口播素材。` },
    { name: "禁用词清单", status: state.taboo ? "已设置" : "未设置", tag: "SAFE", desc: "用于降低违规和夸大表达风险。" },
    { name: "剪映草稿", status: "可导出", tag: "DRAFT", desc: "镜头、字幕、节奏点可复制到剪辑工具继续处理。" }
  ];
  return `
    <section class="page page--materials">
      <div class="page-hd">
        <div class="page-title"><span class="icon">MAT</span>素材库</div>
        <small class="meta">管理上眼素材、直播切片、字幕模板</small>
      </div>
      <div class="page-bd">
        <div class="source-grid">
          ${projectMaterials.map((item) => `
            <div class="source-card">
              <span class="badge">${escapeHtml(item.status)}</span>
              <h3>${escapeHtml(item.name)}</h3>
              <p class="meta">${escapeHtml(item.desc)}</p>
              <div class="media-thumb">${escapeHtml(item.tag)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
