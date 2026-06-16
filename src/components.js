import { escapeHtml } from "./ui.js";

export function renderTopbar({ title, subtitle, activeTab, statusText }) {
  return `
    <header class="topbar">
      <div class="topbar__brand">
        <div class="brand-mark">LC</div>
        <div>
          <h1 class="topbar__title">${escapeHtml(title)}</h1>
          <p class="topbar__subtitle">${escapeHtml(subtitle)}</p>
        </div>
      </div>
      <div class="topbar__actions">
        <a class="nav-pill ${activeTab === "workspace" ? "is-active" : ""}" href="#/workspace">创作工作台</a>
        <a class="nav-pill ${activeTab === "materials" ? "is-active" : ""}" href="#/materials">素材库</a>
        <a class="nav-pill ${activeTab === "scripts" ? "is-active" : ""}" href="#/scripts">话术库</a>
        <a class="nav-pill ${activeTab === "profile" ? "is-active" : ""}" href="#/profile">个人中心</a>
        <div class="user-menu"><span class="avatar">S</span><span>个人中心</span><span class="plan-tag">Pro 订阅</span></div>
        <div class="status"><span class="status-dot"></span><span>${escapeHtml(statusText)}</span></div>
      </div>
    </header>
  `;
}

export function renderSidebar(active) {
  const items = [
    ["workspace", "创作工作台", "IN"],
    ["materials", "素材库", "MAT"],
    ["scripts", "话术库", "TXT"],
    ["profile", "个人中心", "PRO"]
  ];
  return `
    <aside class="side-nav">
      <div class="panel-hd"><div class="panel-title"><span class="icon">AI</span>导航</div></div>
      <nav class="tab-list">
        ${items.map(([key, label, badge]) => `
          <a class="tab-link ${active === key ? "is-active" : ""}" href="#/${key}">
            <span class="icon">${badge}</span>${label}
          </a>
        `).join("")}
      </nav>
    </aside>
  `;
}

export function renderMetricCard(item) {
  return `<div class="metric"><div class="k">${escapeHtml(item.k)}</div><div class="v">${escapeHtml(item.v)}</div></div>`;
}

export function renderInfoCard(title, text) {
  return `
    <div class="card">
      <div class="copy-bar">
        <h3>${escapeHtml(title)}</h3>
        <button class="secondary" data-copy="${escapeHtml(text)}">复制</button>
      </div>
      <pre>${escapeHtml(text)}</pre>
    </div>
  `;
}
