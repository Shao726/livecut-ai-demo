import { buildLiveTalk, buildScripts } from "../generators.js";
import { escapeHtml } from "../ui.js";

export function createScriptsPage({ state }) {
  const scriptItems = [...buildScripts(state), ...buildLiveTalk(state)];
  return `
    <section class="page page--scripts">
      <div class="page-hd">
        <div class="page-title"><span class="icon">TXT</span>话术库</div>
        <small class="meta">脚本、口播、直播收口话术历史</small>
      </div>
      <div class="page-bd">
        <div class="history-list">
          ${scriptItems.map((item) => `
            <div class="history-item">
              <div class="copy-bar">
                <h3>${escapeHtml(item.title)}</h3>
                <button class="secondary" data-copy="${escapeHtml(item.text)}">复制</button>
              </div>
              <p class="meta">${escapeHtml(item.text)}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}
