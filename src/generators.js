function pickWords(text) {
  return String(text || "").split(/[、,，\n]/).map((s) => s.trim()).filter(Boolean);
}

export function buildSummary(data) {
  const hook = data.reference?.includes("太假") || data.reference?.includes("假")
    ? "从“怕假”切入"
    : "从用户痛点切入";
  const conversion = data.price ? `商品价格 / 优惠：${data.price}` : "未填写商品价格";
  const toneRisk = data.taboo ? "已设置禁用词" : "需补充禁用词";
  return [
    { k: "定位", v: `${data.scenario || "美瞳"}带货内容助手` },
    { k: "对标钩子", v: hook },
    { k: "输出风格", v: `${data.tone || "闺蜜聊天"} · ${data.platform || "抖音"}` },
    { k: "转化信息", v: `${conversion} / ${toneRisk}` }
  ];
}

export function buildBreakdown(data) {
  const points = pickWords(data.sellingPoints);
  const lead = data.reference?.includes("开头") ? "开头 3 秒直接切痛点。" : "开头用用户抱怨场景切入。";
  const mid = points[0] ? `中段围绕“${points[0]}”展开展示。` : "中段围绕核心卖点展开展示。";
  const end = data.price ? `结尾用价格与轻促单收口，突出 ${data.price}。` : "结尾用轻促单收口。";
  return [
    { title: "视频结构", text: "痛点钩子 -> 上眼 / 对比 -> 卖点解释 -> 轻转化结尾" },
    { title: "节奏判断", text: `${lead} ${mid} ${end}` },
    { title: "模仿原则", text: "模仿结构，不复制措辞；保留节奏，不照搬内容，避免账号同质化。" }
  ];
}

export function buildScripts(data) {
  const p = data.product || "这款商品";
  const price = data.price || "当前优惠";
  const points = pickWords(data.sellingPoints);
  const main = points.slice(0, 3).join("、") || "自然、日常、好上手";
  return [
    { title: "口播版", text: `姐妹们，如果你和我一样，最怕美瞳戴上去太假，那 ${p} 可以先看一眼。它打动我的地方是${main}，属于日常拍视频也不夸张的款。今天是${price}，如果你刚好在找通勤能戴的颜色，可以先收藏。` },
    { title: "测评版", text: `我拿 ${p} 做了一个直观对比。素眼的时候会觉得眼睛没精神，但上眼后不是一眼夸张的放大，而是更自然、更有神。它适合淡妆、通勤和日常出门，整体是很稳的风格。` },
    { title: "直播切片版", text: `这个款我先说结论：不是夸张型，是自然型。你如果平时怕戴上去像假眼，它会比较友好。边缘处理很柔，近看也不突兀，适合淡妆和日常出镜。` }
  ];
}

export function buildLiveTalk(data) {
  const p = data.product || "这款商品";
  const tone = data.tone || "闺蜜聊天";
  return [
    { title: "开场留人", text: `今天想给大家看一个更适合日常的 ${p}，不是那种一戴就很夸张的款，适合通勤和淡妆。` },
    { title: "讲品话术", text: `它舒服的一点是，上眼不会太跳，整体还是自然的。如果你喜欢${tone}这种表达，我们就用很直白的话讲：它是让眼睛更有神，不是硬放大。` },
    { title: "答疑话术", text: "如果你担心会不会太大，我的感受是不会。它更像轻轻把眼睛衬出来，不是夸张放大。" },
    { title: "轻促单", text: "如果你最近刚好在看自然款，可以先拍一盒试试，不用一下子囤很多，先看自己上眼效果。" }
  ];
}

export function buildEditDraft(data) {
  const product = data.product || "商品";
  return [
    { label: "镜头 01", blocks: ["痛点钩子", "字幕：怕太假？", "近景眼部", "0:00-0:03"] },
    { label: "镜头 02", blocks: ["素眼对比", "字幕：自然放大", "试戴画面", "0:03-0:08"] },
    { label: "镜头 03", blocks: ["卖点解释", `字幕：${product}`, "口播讲解", "0:08-0:18"] },
    { label: "镜头 04", blocks: ["轻转化", "字幕：先拍一盒试试", "收口动作", "0:18-0:25"] }
  ];
}
