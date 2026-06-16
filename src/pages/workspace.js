import { buildBreakdown, buildEditDraft, buildLiveTalk, buildScripts, buildSummary } from "../generators.js";
import { sampleProject, sampleMaterials } from "../mock-data.js";
import { renderInfoCard, renderMetricCard } from "../components.js";
import { escapeHtml } from "../ui.js";

export function createWorkspacePage({ state }) {
  const data = Object.keys(state).length ? state : sampleProject;
  const summary = buildSummary(data);
  const timeline = [
    ["00:00-00:03", "痛点钩子", "先说用户最怕的那件事。"],
    ["00:03-00:08", "效果展示", "快速展示上眼 / 对比 / 变化。"],
    ["00:08-00:18", "卖点解释", "把核心卖点讲成日常口语。"],
    ["00:18-00:25", "轻转化", "用低压迫感方式收口。"]
  ];

  return `
    <section class="page page--workspace">
      <div class="page-hd">
        <div class="page-title"><span class="icon">WK</span>主创作台</div>
        <button class="ghost" data-action="polish">更像真人</button>
      </div>
      <div class="page-bd page__stack">
        <div class="grid-2">
          <div class="panel">
            <div class="panel-hd"><div class="panel-title"><span class="icon">IN</span>项目输入</div></div>
            <div class="panel-bd">
              <div class="field">
                <label>场景</label>
                <div class="select-wrap">
                  <select name="scenario">
                    ${["美瞳", "美妆", "饰品", "穿搭"].map((item) => `<option ${data.scenario === item ? "selected" : ""}>${item}</option>`).join("")}
                  </select>
                </div>
              </div>
              <div class="field">
                <label>平台</label>
                <div class="select-wrap">
                  <select name="platform">
                    ${["抖音", "小红书", "视频号"].map((item) => `<option ${data.platform === item ? "selected" : ""}>${item}</option>`).join("")}
                  </select>
                </div>
              </div>
              <div class="field">
                <label>对标视频 / 标题 <span class="hint">可粘链接或描述</span></label>
                <textarea name="reference" placeholder="例如：自然通勤美瞳测评，开头先说痛点：戴美瞳总觉得太假">${escapeHtml(data.reference || "")}</textarea>
              </div>
              <div class="field">
                <label>商品名称</label>
                <input name="product" value="${escapeHtml(data.product || "")}" placeholder="例如：灰棕色自然放大日抛美瞳" />
              </div>
              <div class="field">
                <label>核心卖点</label>
                <textarea name="sellingPoints" placeholder="例如：自然放大、通勤可戴、边缘柔和、含水量高">${escapeHtml(data.sellingPoints || "")}</textarea>
              </div>
              <div class="grid-2">
                <div class="field">
                  <label>商品价格 / 优惠</label>
                  <input name="price" value="${escapeHtml(data.price || "")}" placeholder="例如：直播间 69 元，第二件半价" />
                </div>
                <div class="field">
                  <label>文案风格</label>
                  <div class="select-wrap">
                    <select name="tone">
                      ${["闺蜜聊天", "直播间口语", "温柔种草", "轻促单"].map((item) => `<option ${data.tone === item ? "selected" : ""}>${item}</option>`).join("")}
                    </select>
                  </div>
                </div>
              </div>
              <div class="field">
                <label>禁用词 / 避免表达</label>
                <input name="taboo" value="${escapeHtml(data.taboo || "")}" placeholder="例如：最强、100%有效、绝对不踩雷" />
              </div>
              <div class="grid-3">
                <button class="primary" data-action="generate">生成 Demo</button>
                <button class="secondary" data-action="sample">填入示例</button>
                <button class="ghost" data-action="reset">清空</button>
              </div>
              <div class="note">这版是本地静态 Demo，但已经按真实前端架构拆分。后续只需要替换生成器和数据源，就能接成真正的内容生产工作台。</div>
            </div>
          </div>
          <div class="page__stack">
            <div class="section">
              <div class="page-hd">
                <div class="page-title"><span class="icon">PV</span>短视频生成画布</div>
                <button class="ghost" data-action="polish">更像真人</button>
              </div>
              <div class="page-bd">
                <div class="phone-preview">
                  <div class="phone">
                    <div class="phone-video">
                      <div class="video-badge">${escapeHtml(data.platform || "抖音")} · ${escapeHtml(data.scenario || "美瞳")}</div>
                      <div class="video-caption">${escapeHtml(data.product || "商品")} 的首版脚本已生成，当前语气是 ${escapeHtml(data.tone || "闺蜜聊天")}。</div>
                    </div>
                  </div>
                  <div class="timeline">
                    <h2>AI 剪辑时间线</h2>
                    <div class="track">
                      ${timeline.map(([time, title, desc]) => `
                        <div class="clip"><time>${time}</time><span><strong style="color: var(--ink)">${title}</strong><br>${desc}</span></div>
                      `).join("")}
                    </div>
                    <div class="grid-3">
                      ${sampleMaterials.map((item) => `
                        <div class="media-card">
                          <strong>${item.name}</strong>
                          <p>${item.desc}</p>
                          <div class="media-thumb">${item.tag}</div>
                        </div>
                      `).join("")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="grid-3">
              ${summary.map(renderMetricCard).join("")}
            </div>
          </div>
        </div>

        <div class="section">
          <div class="page-hd">
            <div class="page-title"><span class="icon">拆</span>对标拆解</div>
            <div class="toolbar">
              ${[data.scenario, data.platform, data.tone, data.price || "未填价格"].filter(Boolean).map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <div class="page-bd grid-3">
            ${buildBreakdown(data).map((item) => renderInfoCard(item.title, item.text)).join("")}
          </div>
        </div>

        <div class="section">
          <div class="page-hd">
            <div class="page-title"><span class="icon">稿</span>短视频脚本</div>
            <small class="meta">支持复制与二次改写</small>
          </div>
          <div class="page-bd grid-3">
            ${buildScripts(data).map((item) => renderInfoCard(item.title, item.text)).join("")}
          </div>
        </div>

        <div class="section">
          <div class="page-hd">
            <div class="page-title"><span class="icon">播</span>直播话术</div>
            <small class="meta">偏真人口语，不走硬广感</small>
          </div>
          <div class="page-bd grid-3">
            ${buildLiveTalk(data).map((item) => renderInfoCard(item.title, item.text)).join("")}
          </div>
        </div>

        <div class="section">
          <div class="page-hd">
            <div class="page-title"><span class="icon">剪</span>AI 剪辑草稿</div>
            <button class="secondary" data-action="export-draft">导出剪映草稿</button>
          </div>
          <div class="page-bd">
            <div class="edit-draft">
              ${buildEditDraft(data).map((row) => `
                <div class="edit-row">
                  <b>${escapeHtml(row.label)}</b>
                  <div class="edit-lane">
                    ${row.blocks.map((block) => `<div class="edit-block">${escapeHtml(block)}</div>`).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
