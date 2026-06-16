import { sampleSubscription } from "../mock-data.js";

export function createProfilePage() {
  return `
    <section class="page page--profile">
      <div class="page-hd">
        <div class="page-title"><span class="icon">PRO</span>个人中心</div>
        <small class="meta">订阅、额度、导出次数都放这里</small>
      </div>
      <div class="page-bd">
        <div class="grid-2">
          <div class="page-balance">
            ${sampleSubscription.tier}
            <strong>${sampleSubscription.state}</strong>
            <div class="meta">剩余额度：${sampleSubscription.quota}</div>
          </div>
          <div class="page-balance">
            下次续费
            <strong>${sampleSubscription.renew}</strong>
            <div class="meta">订阅入口与商品价格已彻底分离</div>
          </div>
        </div>
        <div class="grid-3">
          <div class="card"><h3>基础版</h3><p class="meta">适合体验 Demo，每月 10 次生成。</p></div>
          <div class="card"><h3>Pro 创作者版</h3><p class="meta">适合短视频博主，每月 80 次生成，支持剪辑草稿导出。</p></div>
          <div class="card"><h3>团队版</h3><p class="meta">适合 MCN 和商家团队，支持素材库协作和话术模板共用。</p></div>
        </div>
      </div>
    </section>
  `;
}
