// src/locales/en.json
var en_default = {
  "action.collapse": "Show less",
  "action.details": "Show details",
  "action.openMonitor": "Open Magpie Usage",
  "action.refresh": "Refresh now",
  "action.retry": "Retry",
  "action.save": "Save",
  "agent.all": "All agents",
  "agent.filter": "Filter by agent",
  "chart.accessibleName": "{metric} by model · {period}",
  "chart.byModel": "By model · server time",
  "chart.empty": "No usage in this period",
  "chart.grouped": "Grouped in chart as Other models · {value}",
  "chart.metric": "Chart metric",
  "chart.moreModels": {
    one: "{n} more model",
    other: "{n} more models"
  },
  "chart.other": "Other models",
  "common.loading": "Loading…",
  "connection.advanced": "Advanced options",
  "connection.clearKey": "Clear the saved key for this URL",
  "connection.close": "Close connection settings",
  "connection.httpWarning": "Remote HTTP sends the gateway key in cleartext. Use HTTPS or an encrypted network such as Tailscale or a VPN.",
  "connection.key": "Gateway key",
  "connection.keyPlaceholder": "Leave blank to use the saved key for this URL",
  "connection.saving": "Saving…",
  "connection.settings": "Connection settings",
  "connection.setupHint": "Enter the service URL in Connection settings.",
  "connection.test": "Test connection",
  "connection.testSuccess": "Connected. Magpie usage data received.",
  "connection.testing": "Testing…",
  "connection.url": "Service URL",
  "connection.urlPlaceholder": "http://host:port",
  "connection.webPlaceholder": "https://magpie.example/?view=usage",
  "connection.webUrl": "Separate web URL",
  "error.access": "Check this server’s access key and sharing permissions",
  "error.connect": "Cannot connect to {url}. Check the URL, port, and network.",
  "error.filters": "Invalid filters",
  "error.hostDiscovery": "Could not load paired Orca servers. Reopen the server list or sidebar to retry.",
  "error.installation": "Cannot identify this Magpie Usage installation. Open the panel from the Orca sidebar.",
  "error.invalidKey": "Invalid key format",
  "error.ledger": "This URL did not return a Magpie usage ledger",
  "error.read": "Read failed",
  "error.requestEnded": "Request ended",
  "error.resource": "{resource}: {error}",
  "error.response": "This URL did not return valid Magpie data",
  "error.selectHost": "Select the server again.",
  "error.separator": ", ",
  "error.serverList": "Use a JSON array with a unique, nonempty string ID per server.",
  "error.url": "Enter a full HTTP(S) URL without credentials, a query, or a fragment.",
  "error.webUrl": "Enter a full HTTP(S) dashboard URL without a username or password.",
  "host.addFirst": "Add a server first",
  "host.configure": "Configure a server in Orca Settings → Plugins → Magpie Usage",
  "host.local": "Local",
  "host.openWeb": "Open Magpie in browser",
  "host.openWebTitle": "Open Magpie for the selected server",
  "host.server": "Server",
  "latency.bands": " · Green ≤10 s, amber >10–30 s, red >30 s",
  "latency.estimated": " (estimated from session logs)",
  "latency.first": "Time to first token: ",
  "latency.noFirst": "No first-token timing",
  "latency.noTotal": "No total duration",
  "latency.total": "Total time: ",
  "metric.cost": "Cost",
  "metric.requests": "Requests",
  "metric.speed": "Output speed",
  "metric.tokens": "Tokens",
  "period.month": "30 days",
  "period.today": "Today",
  "period.week": "7 days",
  "phase.connecting": "Connecting",
  "phase.queued": "Queued",
  "phase.retrying": "Retrying",
  "phase.streaming": "Streaming",
  "phase.thinking": "Thinking",
  "phase.waiting": "Waiting",
  "picker.separator": ", ",
  "quota.account": "Account",
  "quota.accounts": {
    one: "{n} account",
    other: "{n} accounts"
  },
  "quota.balance": "Balance {value}",
  "quota.empty": "No quota records",
  "quota.gateway": "Gateway key · ",
  "quota.lastReading": " · Read at ",
  "quota.limit": "Limit {value}",
  "quota.meterLabel": "{name} · {period} remaining quota",
  "quota.noReading": "No quota reading",
  "quota.percent": "{pct}% left",
  "quota.previousReading": "Last known reading",
  "quota.remaining": "Remaining quota",
  "quota.unlimited": "Unlimited",
  "quota.window": "Quota",
  "refresh.updated": "Updated at {time}",
  "requests.activePhase": "In progress",
  "requests.cache": "Cache read / write",
  "requests.cacheHit": "Cache",
  "requests.count": {
    one: "{n} request",
    other: "{n} requests"
  },
  "requests.elapsed": "Elapsed",
  "requests.empty": "No requests in this period",
  "requests.failedCount": {
    one: "{n} failed",
    other: "{n} failed"
  },
  "requests.inProgress": {
    one: "{n} request in progress",
    other: "{n} requests in progress"
  },
  "requests.io": "Input / output",
  "requests.latency": "TTFT / total",
  "requests.list": "Recent request list",
  "requests.localSession": "Local session",
  "requests.model": "Model",
  "requests.phase": "Phase",
  "requests.recent": "Recent requests",
  "requests.rowCount": "{n}",
  "requests.shortCount": {
    one: "{n} req",
    other: "{n} req"
  },
  "requests.shortFailed": {
    one: "{n} failed",
    other: "{n} failed"
  },
  "requests.source": "Source",
  "requests.speed": "Output speed",
  "requests.status": "Status",
  "requests.time": "Time",
  "reset.at": "Resets {time}",
  "reset.countdown": " ({remaining})",
  "reset.days": "{days}d left",
  "reset.daysHours": "{days}d {hours}h left",
  "reset.due": "Reset due",
  "reset.hours": "{n}h left",
  "reset.minutes": "{n}m left",
  "reset.underMinute": "Less than 1 min",
  "resource.active": "Activity",
  "resource.quota": "Quota",
  "resource.status": "Status bar",
  "speed.avgFirst": "TTFT {time}",
  "speed.avgFirstTitle": "Avg first token {time} · {n} timed",
  "speed.measured": "Measured output speed",
  "speed.minimum": "Minimum output speed",
  "speed.missing": "No speed reading",
  "speed.timedCount": {
    one: "{n} timed",
    other: "{n} timed"
  },
  "status.canceled": "Canceled",
  "status.failed": "Failed",
  "status.succeeded": "Succeeded",
  "statusBar.cacheHit": "Cache ",
  "statusBar.cacheHitRate": "Cache hit rate: ",
  "statusBar.disconnected": " · Disconnected",
  "statusBar.empty": " · No requests today",
  "statusBar.latency": "TTFT/total ",
  "statusBar.noCacheHit": "No cache hit for this request",
  "statusBar.noRate": "No output speed recorded for this request",
  "statusBar.noReading": "No reading",
  "statusBar.rate": "Output speed: ",
  "statusBar.requestTime": "Request time: ",
  "unit.milliseconds": " ms",
  "unit.seconds": " s",
  "unit.tokenRate": " token/s",
  "usage.cacheDetail": "Cache read {read} · write {write}",
  "usage.cacheHit": "Cache {pct}%",
  "usage.heading": "Usage",
  "usage.ioBreakdown": "In {in} · Out {out}",
  "usage.period": "Usage period",
  "usage.priced": "Priced",
  "usage.showing": "Showing {period}",
  "usage.unpriced": "{n} unpriced",
  "window.fiveHours": "5 hours",
  "window.month": "This month",
  "window.sevenDays": "7 days",
  "window.week": "This week"
};

// src/locales/zh-CN.json
var zh_CN_default = {
  "action.collapse": "收起",
  "action.details": "查看详情",
  "action.openMonitor": "打开 Magpie 用量面板",
  "action.refresh": "立即刷新",
  "action.retry": "重试",
  "action.save": "保存",
  "agent.all": "全部 Agent",
  "agent.filter": "筛选 Agent",
  "chart.accessibleName": "{period}按模型统计的{metric}",
  "chart.byModel": "按模型 · 服务器时间",
  "chart.empty": "所选范围暂无用量",
  "chart.grouped": "图中合并为「其他模型」 · {value}",
  "chart.metric": "图表指标",
  "chart.moreModels": {
    one: "其余 {n} 个模型",
    other: "其余 {n} 个模型"
  },
  "chart.other": "其他模型",
  "common.loading": "正在读取…",
  "connection.advanced": "高级选项",
  "connection.clearKey": "清除此地址已保存的密钥",
  "connection.close": "关闭连接设置",
  "connection.httpWarning": "远程 HTTP 会以明文传输网关密钥。请使用 HTTPS，或确认连接经过 Tailscale、VPN 等加密网络。",
  "connection.key": "网关密钥",
  "connection.keyPlaceholder": "留空沿用此地址已保存的密钥",
  "connection.saving": "正在保存…",
  "connection.settings": "连接设置",
  "connection.setupHint": "请在「连接设置」中填写服务地址。",
  "connection.test": "测试连接",
  "connection.testSuccess": "连接成功，已读到 Magpie 用量。",
  "connection.testing": "正在测试…",
  "connection.url": "服务地址",
  "connection.urlPlaceholder": "http://主机:端口",
  "connection.webPlaceholder": "https://magpie.example/?view=usage",
  "connection.webUrl": "单独的网页地址",
  "error.access": "请检查此服务器的访问密钥和共享权限",
  "error.connect": "无法连接 {url}，请检查地址、端口和网络",
  "error.filters": "无效的筛选条件",
  "error.hostDiscovery": "未能读取 Orca 配对列表，重新展开服务器列表或侧栏可重试。",
  "error.installation": "无法确定当前 Magpie 插件实例。请从 Orca 侧栏打开用量面板。",
  "error.invalidKey": "密钥格式无效",
  "error.ledger": "该地址返回的不是 Magpie 用量记录",
  "error.read": "读取失败",
  "error.requestEnded": "请求已结束",
  "error.resource": "{resource}：{error}",
  "error.response": "该地址返回的不是有效的 Magpie 数据",
  "error.selectHost": "请重新选择服务器。",
  "error.separator": "、",
  "error.serverList": "请使用 JSON 数组，每台服务器的 ID 须为唯一的非空字符串。",
  "error.url": "请填写完整的 HTTP(S) 地址，去掉用户名和密码、查询参数和片段（#）。",
  "error.webUrl": "请填写完整的 HTTP(S) 网页地址，去掉用户名和密码。",
  "host.addFirst": "请先添加服务器",
  "host.configure": "在 Orca 设置 → 插件 → Magpie Usage 配置服务器",
  "host.local": "本机",
  "host.openWeb": "打开 Magpie 网页",
  "host.openWebTitle": "打开所选服务器的 Magpie 网页",
  "host.server": "服务器",
  "latency.bands": " · ≤10 秒绿色，>10 至 30 秒琥珀色，>30 秒红色",
  "latency.estimated": "（会话日志估算）",
  "latency.first": "首字耗时 ",
  "latency.noFirst": "没有首字计时",
  "latency.noTotal": "没有总耗时",
  "latency.total": "总耗时 ",
  "metric.cost": "费用",
  "metric.requests": "请求",
  "metric.speed": "输出速度",
  "metric.tokens": "Token",
  "period.month": "30 日",
  "period.today": "今天",
  "period.week": "7 日",
  "phase.connecting": "连接中",
  "phase.queued": "排队中",
  "phase.retrying": "重试中",
  "phase.streaming": "输出中",
  "phase.thinking": "思考中",
  "phase.waiting": "等待首字",
  "picker.separator": "，",
  "quota.account": "账户",
  "quota.accounts": {
    one: "{n} 个账户",
    other: "{n} 个账户"
  },
  "quota.balance": "余额 {value}",
  "quota.empty": "暂无额度记录",
  "quota.gateway": "网关密钥 · ",
  "quota.lastReading": " · 读取于 ",
  "quota.limit": "上限 {value}",
  "quota.meterLabel": "{name} · {period}剩余额度",
  "quota.noReading": "暂无额度读数",
  "quota.percent": "剩 {pct}%",
  "quota.previousReading": "上次读数",
  "quota.remaining": "剩余额度",
  "quota.unlimited": "无限",
  "quota.window": "配额",
  "refresh.updated": "更新于 {time}",
  "requests.activePhase": "进行中",
  "requests.cache": "缓存读 / 写",
  "requests.cacheHit": "命中率",
  "requests.count": {
    one: "{n} 次请求",
    other: "{n} 次请求"
  },
  "requests.elapsed": "已耗时",
  "requests.empty": "所选范围暂无请求",
  "requests.failedCount": {
    one: "{n} 次失败",
    other: "{n} 次失败"
  },
  "requests.inProgress": {
    one: "{n} 个请求进行中",
    other: "{n} 个请求进行中"
  },
  "requests.io": "输入 / 输出",
  "requests.latency": "首 / 总",
  "requests.list": "最近请求列表",
  "requests.localSession": "本地会话",
  "requests.model": "模型",
  "requests.phase": "阶段",
  "requests.recent": "最近请求",
  "requests.rowCount": "{n} 条",
  "requests.shortCount": {
    one: "{n} 次",
    other: "{n} 次"
  },
  "requests.shortFailed": {
    one: "{n} 失败",
    other: "{n} 失败"
  },
  "requests.source": "来源",
  "requests.speed": "输出速度",
  "requests.status": "状态",
  "requests.time": "时间",
  "reset.at": "重置 {time}",
  "reset.countdown": "（{remaining}）",
  "reset.days": "剩 {days} 天",
  "reset.daysHours": "剩 {days} 天 {hours} 小时",
  "reset.due": "已到重置时间",
  "reset.hours": "剩 {n} 小时",
  "reset.minutes": "剩 {n} 分钟",
  "reset.underMinute": "不足 1 分钟",
  "resource.active": "活动",
  "resource.quota": "额度",
  "resource.status": "状态栏",
  "speed.avgFirst": "首字均 {time}",
  "speed.avgFirstTitle": "首字平均 {time} · {n} 次计时",
  "speed.measured": "测得的输出速度",
  "speed.minimum": "输出速度下限",
  "speed.missing": "暂无有效测速",
  "speed.timedCount": {
    one: "{n} 次计时",
    other: "{n} 次计时"
  },
  "status.canceled": "已取消",
  "status.failed": "失败",
  "status.succeeded": "成功",
  "statusBar.cacheHit": "命中 ",
  "statusBar.cacheHitRate": "缓存命中率 ",
  "statusBar.disconnected": " · 未连接",
  "statusBar.empty": " · 今日暂无请求",
  "statusBar.latency": "首/总 ",
  "statusBar.noCacheHit": "本次请求未命中缓存",
  "statusBar.noRate": "本次请求未记录输出速度",
  "statusBar.noReading": "无读数",
  "statusBar.rate": "输出速度 ",
  "statusBar.requestTime": "请求时间 ",
  "unit.milliseconds": " 毫秒",
  "unit.seconds": " 秒",
  "unit.tokenRate": " token/s",
  "usage.cacheDetail": "缓存读 {read} · 写 {write}",
  "usage.cacheHit": "缓存命中 {pct}%",
  "usage.heading": "用量",
  "usage.ioBreakdown": "入 {in} · 出 {out}",
  "usage.period": "用量时间范围",
  "usage.priced": "已计价",
  "usage.showing": "暂显{period}",
  "usage.unpriced": "{n} 次未定价",
  "window.fiveHours": "5 小时",
  "window.month": "本月",
  "window.sevenDays": "7 天",
  "window.week": "本周"
};

// src/i18n.js
var messages = { en: en_default, "zh-CN": zh_CN_default };
function normalizeLocale(tag) {
  return /^zh(?:[-_]|$)/i.test(tag || "") ? "zh-CN" : "en";
}
var locale = normalizeLocale(Intl.DateTimeFormat().resolvedOptions().locale);
function setLocale(tag) {
  locale = normalizeLocale(tag);
}
function t(key, values) {
  const entry = messages[locale][key];
  if (entry === void 0) throw new Error(`Unknown translation key: ${key}`);
  const text = typeof entry === "string" ? entry : entry[Number(values?.n) === 1 ? "one" : "other"];
  return values ? text.replace(/\{(\w+)\}/g, (_, name) => String(values[name])) : text;
}

// src/request-cache.js
var retentionMs = 5 * 60 * 1e3;
function keyFor(host, spec) {
  return JSON.stringify([
    host.id,
    host.origin,
    spec.kind,
    spec.period,
    spec.agent,
    spec.limit
  ]);
}
var RequestCache = class {
  #entries = /* @__PURE__ */ new Map();
  peek(host, spec) {
    return this.#entries.get(keyFor(host, spec))?.snapshot;
  }
  async read(host, spec, { ttl, mode = "auto" }, load) {
    const now = Date.now();
    for (const [key2, entry2] of this.#entries) {
      if (!entry2.pending && now - entry2.lastUsed >= retentionMs) this.#entries.delete(key2);
    }
    const key = keyFor(host, spec);
    let entry = this.#entries.get(key);
    if (!entry) {
      entry = { hostId: host.id, origin: host.origin };
      this.#entries.set(key, entry);
    }
    entry.lastUsed = now;
    const previous = entry.pending;
    const refresh = mode === "refresh" || mode === "live";
    if (previous && (!refresh || entry.refreshing)) return previous;
    if (!refresh && entry.snapshot && !entry.stale && now - entry.fetchedAt < ttl) return entry.snapshot;
    const controller = entry.controller ?? new AbortController();
    entry.controller = controller;
    entry.refreshing = refresh;
    const ready = previous ? previous.catch(() => {
    }) : Promise.resolve();
    const pending = ready.then(async () => {
      controller.signal.throwIfAborted();
      const data = await load(controller.signal, mode);
      controller.signal.throwIfAborted();
      entry.fetchedAt = Date.now();
      const updated = Math.max(entry.fetchedAt, (entry.snapshot?.updated ?? 0) + 1);
      entry.snapshot = { data, updated };
      entry.lastUsed = entry.fetchedAt;
      entry.stale = false;
      return entry.snapshot;
    });
    entry.pending = pending;
    try {
      return await pending;
    } finally {
      if (entry.pending === pending) {
        entry.controller = void 0;
        entry.pending = void 0;
      }
    }
  }
  invalidate(host) {
    for (const entry of this.#entries.values()) {
      if (entry.hostId === host.id && entry.origin === host.origin) entry.stale = true;
    }
  }
  cancelPending() {
    for (const entry of this.#entries.values()) {
      entry.controller?.abort();
      entry.controller = void 0;
      entry.pending = void 0;
    }
  }
  clear(hostId) {
    for (const [key, entry] of this.#entries) {
      if (hostId !== void 0 && hostId !== entry.hostId) continue;
      entry.controller?.abort();
      this.#entries.delete(key);
    }
  }
};

// src/readings.js
var ledFailed_ = (r) => !r.canceled && (r.failed || r.status >= 400);
var ledHeldShort_ = (w, from) => w < 1e3 && from > 4 * w;
var ledSpan_ = (r) => {
  const think = r.reasoning > 0 ? r.reasoning : 0, fr = r.first_reasoning_ms > 0 ? r.first_reasoning_ms : 0, ft = r.first_text_ms > 0 ? r.first_text_ms : 0;
  const from = think && ft ? ft : r.ttft_ms;
  if (think && !fr) return ft ? { n: r.out - think, start: ft, from, think, answer: true } : null;
  if (think > r.out) return null;
  return { n: r.out, start: fr && fr < r.ttft_ms ? fr : r.ttft_ms, from, think };
};
var ledDecode = (r) => {
  if (ledFailed_(r) || r.canceled || r.reasoning_hidden && !(r.first_text_ms > 0) && !(r.first_reasoning_ms > 0) || !(r.ttft_ms > 0))
    return null;
  const s = ledSpan_(r);
  if (!s) return null;
  const n = s.n, w = r.ms - s.start, tail = r.ms - s.from;
  if (!(n > 0 && w >= 100 && n * 1e3 <= 1e4 * w)) return null;
  if (r.flow_ms > 0 && r.flow_ms * 4 < tail) return null;
  if (ledHeldShort_(w, s.start)) return null;
  if (s.think && r.first_text_ms > 0 && (r.out - s.think) * (r.first_text_ms - r.ttft_ms) > 20 * s.think * tail)
    return null;
  if (ledCodexTurn(r) && (w < LED_CODEX_WINDOW_MS || n < LED_CODEX_BODY)) return null;
  return { n, w, answer: !!s.answer };
};
var LED_CODEX_WINDOW_MS = 1e3;
var LED_CODEX_BODY = 100;
var ledCodexTurn = (r) => r.source === "log" && r.agent === "codex" && r.ttft_ms > 0;
var ledRowSpeed = (r) => {
  const d = ledDecode(r);
  return d ? d.n / (d.w / 1e3) : 0;
};
var LED_FLOOR_AGENTS = /* @__PURE__ */ new Set(["claude", "claude-desktop", "codex"]);
var ledWhole_ = (r) => r.out >= 1e3 && r.ms >= 1e3 && r.out * 1e3 <= 1e4 * r.ms;
var ledFloor_ = (r) => {
  if (ledFailed_(r) || r.canceled || ledRowSpeed(r)) return null;
  if (r.source !== "log") {
    const n = r.out - (r.reasoning || 0), w = r.ms - r.ttft_ms;
    if (r.ttft_ms > 0 && r.reasoning > 0 && !(r.first_text_ms > 0) && n >= LED_CODEX_BODY && w >= LED_CODEX_WINDOW_MS && n * 1e3 <= 1e4 * w && !(r.flow_ms > 0 && r.flow_ms * 4 < w))
      return { n, w, answer: true, gateway: true };
    return ledWhole_(r) ? { n: r.out, w: r.ms, gateway: true } : null;
  }
  if (!LED_FLOOR_AGENTS.has(r.agent)) return null;
  if (ledCodexTurn(r)) {
    const n = r.out - (r.reasoning || 0), w = r.ms - r.ttft_ms;
    if (r.reasoning > 0 && n >= LED_CODEX_BODY && w >= LED_CODEX_WINDOW_MS && n * 1e3 <= 1e4 * w)
      return { n, w, answer: true };
    return ledWhole_(r) ? { n: r.out, w: r.ms, turn: true } : null;
  }
  return ledWhole_(r) ? { n: r.out, w: r.ms } : null;
};
function speedLabel(row) {
  const speed = ledRowSpeed(row);
  if (speed) return String(Math.round(speed));
  const floor = ledFloor_(row);
  return floor ? "≥" + Math.round(floor.n * 1e3 / floor.w) : "";
}
var positive = (value) => Number.isFinite(value) && value > 0 ? value : 0;
function promptTokens(row) {
  return row ? positive(row.in) + positive(row.cache_read) + positive(row.cache_write) : 0;
}
function cacheHitRate(row) {
  const total = promptTokens(row);
  const read = row ? positive(row.cache_read) : 0;
  return total > 0 && read > 0 ? Number((read / total * 100).toFixed(1)) : null;
}
function sample(rows) {
  let latest = null;
  let latestTime = -Infinity;
  for (const row of rows) {
    const time = new Date(row.t).getTime();
    if (!latest || time > latestTime) {
      latest = row;
      latestTime = Number.isFinite(time) ? time : -Infinity;
    }
  }
  return latest ? { row: latest, speed: speedLabel(latest), cacheHit: cacheHitRate(latest) } : null;
}
function modelOf(row) {
  return row?.served || row?.model || "";
}
function compactTime(ms) {
  return ms > 0 ? String(Number((ms / 1e3).toFixed(ms < 1e3 ? 3 : 1))) : "-";
}
function requestTime(value) {
  const date = new Date(value);
  if (value == null || !Number.isFinite(date.getTime())) return "-";
  const pad = (n) => String(n).padStart(2, "0");
  const day = [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join("-");
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()].map(pad).join(":");
  return day + " " + time;
}

// src/status-bar.js
var DEFAULT_STATUS_METRICS = {
  speed: true,
  latency: true,
  cacheHit: true
};
function statusMetrics(settings = {}) {
  return {
    speed: settings?.statusShowSpeed !== false,
    latency: settings?.statusShowLatency !== false,
    cacheHit: settings?.statusShowCacheHit !== false
  };
}
function statusReading(hostName, rows, options = DEFAULT_STATUS_METRICS) {
  const show = { ...DEFAULT_STATUS_METRICS, ...options };
  const measurement = sample(rows);
  if (!measurement) return { text: hostName + t("statusBar.empty"), tooltip: t("action.openMonitor") };
  const { row, speed, cacheHit } = measurement;
  const model = modelOf(row) || "-";
  const leaf = model.split("/").filter(Boolean).pop() || model;
  const shortModel = leaf.length > 26 ? leaf.slice(0, 13) + "…" + leaf.slice(-12) : leaf;
  const estimate = row.source === "log" ? "≈" : "";
  const first = compactTime(row.ttft_ms), total = compactTime(row.ms);
  let latency = "-/-";
  if (total !== "-") latency = (first === "-" ? "-/" + estimate : estimate + first + "/") + total + "s";
  else if (first !== "-") latency = estimate + first + "s/-";
  const rate = (speed || "-") + t("unit.tokenRate");
  const cache = cacheHit != null ? cacheHit + "%" : "-";
  const describe = (time) => time === "-" ? t("statusBar.noReading") : estimate + time + t("unit.seconds");
  const hasPrompt = promptTokens(row) > 0;
  const textParts = [hostName, shortModel];
  const tooltipParts = [hostName, model];
  if (show.speed) {
    textParts.push(rate);
    tooltipParts.push(speed ? t("statusBar.rate") + rate : t("statusBar.noRate"));
  }
  if (show.latency) {
    textParts.push(t("statusBar.latency") + latency);
    tooltipParts.push(t("latency.first") + describe(first), t("latency.total") + describe(total));
  }
  if (show.cacheHit) {
    textParts.push(t("statusBar.cacheHit") + cache);
    tooltipParts.push(
      cacheHit != null ? t("statusBar.cacheHitRate") + cache : hasPrompt ? t("statusBar.noCacheHit") : t("statusBar.cacheHitRate") + t("statusBar.noReading")
    );
  }
  tooltipParts.push(t("statusBar.requestTime") + requestTime(row.t));
  return {
    text: textParts.join(" · "),
    tooltip: tooltipParts.join(" · ")
  };
}

// src/gateway.js
var tokens = (x) => (x.input || 0) + (x.output || 0) + (x.cache_read || 0) + (x.cache_write || 0);
var pick = (obj, fields) => Object.fromEntries(
  fields.split(" ").filter((k) => obj[k] !== void 0).map((k) => [k, obj[k]])
);
function compactUsage(u) {
  const groups = (u.by?.model || []).map((m) => ({
    ...pick(m, "id name calls cost"),
    tokens: tokens(m)
  }));
  const series = (u.series || []).map((p) => ({
    ...pick(p, "time label calls cost"),
    tokens: tokens(p),
    by: {
      model: Object.fromEntries(
        Object.entries(p.by?.model || {}).map(([id, v]) => [id, pick(v, "tokens calls cost")])
      )
    }
  }));
  const rows = (u.rows || []).slice(0, 30).map((r) => ({
    ...pick(
      r,
      "t in out cache_read cache_write priced cost ms ttft_ms first_text_ms first_reasoning_ms reasoning reasoning_hidden flow_ms agent agentName source status canceled model served providerName"
    ),
    failed: Boolean(r.err)
  }));
  return {
    ...pick(u, "bucket calls cost errors unpriced"),
    input: u.input || 0,
    output: u.output || 0,
    cacheRead: u.cache_read || 0,
    cacheWrite: u.cache_write || 0,
    timed: u.timed || 0,
    ttftMs: u.ttft_ms || 0,
    decodeMs: u.decode_ms || 0,
    decodeOut: u.decode_out || 0,
    decodeN: u.decode_n || 0,
    tokens: tokens(u),
    agents: (u.agents || []).map((a) => pick(a, "id name")),
    groups: { model: groups },
    series,
    rows
  };
}
async function readResource(host, key, spec, signal, mode = "auto") {
  if (!host.origin) throw Error(t("connection.setupHint"));
  const base = host.origin + "/v1/magpie/";
  async function request(path2, timeoutMs = 1e4) {
    let response;
    try {
      response = await fetch(base + path2, {
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.any([signal, AbortSignal.timeout(timeoutMs)]),
        headers: key ? { Authorization: "Bearer " + key } : {}
      });
    } catch (e) {
      if (signal.aborted) throw e;
      throw Error(t("error.connect", { url: host.origin }));
    }
    if (!response.ok)
      throw Error(
        response.status === 401 || response.status === 403 ? t("error.access") : "Magpie HTTP " + response.status
      );
    try {
      return await response.json();
    } catch (e) {
      if (signal.aborted) throw e;
      if (e?.name === "TimeoutError") throw Error(t("error.connect", { url: host.origin }));
      throw Error(t(spec.kind === "usage" ? "error.ledger" : "error.response"));
    }
  }
  if (spec.kind === "usage") {
    const params = new URLSearchParams({
      period: spec.period,
      limit: String(spec.limit || 30)
    });
    if (spec.agent) params.set("agent", spec.agent);
    const usage = await request("usage/requests?" + params);
    if (!Array.isArray(usage?.rows)) throw Error(t("error.ledger"));
    return compactUsage(usage);
  }
  if (spec.kind === "active") {
    const snapshot = await request("route-events/snapshot");
    if (!snapshot || snapshot.routes !== void 0 && !Array.isArray(snapshot.routes))
      throw Error(t("error.response"));
    return (snapshot.routes || []).map((r) => pick(r, "time agent provider model phase"));
  }
  const quotas = mode === "refresh" || mode === "live" ? await request("quotas", 15e3) : await request("quotas?kept=1");
  if (!Array.isArray(quotas?.data)) throw Error(t("error.response"));
  return quotas.data.map((q) => ({
    ...pick(q, "name provider plan balance asOf readAt"),
    failed: Boolean(q.error || q.readError),
    retained: Boolean(q.asOf || q.readError || q.readDeferred),
    accountLabel: q.alias || (q.provider?.endsWith("/~keys") && q.user ? "••••" + q.user.slice(-4) : q.user || ""),
    windows: (q.windows || []).map(
      (w) => pick(w, "name remaining limit resetsAt unlimited display text unit balance")
    )
  }));
}

// src/connections.js
import { createHash } from "node:crypto";
import { isIP } from "node:net";
var defaultPort = 3425;
function connectionUrl(value, dashboard = false) {
  const errorKey = dashboard ? "error.webUrl" : "error.url";
  if (!value) return "";
  let url;
  try {
    url = new URL(value);
  } catch {
    throw Error(t(errorKey));
  }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || !dashboard && (url.search || url.hash)) {
    throw Error(t(errorKey));
  }
  return dashboard ? url.href : url.href.replace(/\/+$/, "");
}
function candidate(environment) {
  const endpoints = environment.endpoints || [];
  const endpoint = endpoints.find((e) => e.id === environment.preferredEndpointId) || endpoints[0];
  if (endpoint?.kind !== "websocket") return "";
  try {
    const url = new URL(endpoint.endpoint);
    const hostname = url.hostname.replace(/^\[|\]$/g, "");
    const isLoopback = /^(localhost\.?$|127\.|0\.0\.0\.0$|::1$|::$)/i.test(hostname);
    if (!["ws:", "wss:"].includes(url.protocol) || isLoopback || url.pathname !== "/" || url.search || url.hash)
      return "";
    if (!isIP(hostname) && hostname.includes(".") && !/\.(local|lan|internal|ts\.net)$/i.test(hostname))
      return "";
    return (url.protocol === "wss:" ? "https://" : "http://") + url.hostname;
  } catch {
    return "";
  }
}
function overrides(raw) {
  let rows;
  try {
    rows = JSON.parse(raw || "[]");
  } catch {
    throw Error(t("error.serverList"));
  }
  if (!Array.isArray(rows)) throw Error(t("error.serverList"));
  const seen = /* @__PURE__ */ new Set();
  return rows.map((row) => {
    if (!row || typeof row.id !== "string" || !row.id || seen.has(row.id))
      throw Error(t("error.serverList"));
    seen.add(row.id);
    return { id: row.id, url: connectionUrl(row.url), web: connectionUrl(row.web, true) };
  });
}
function connections(environments, rows) {
  const sources = [
    { id: "local", name: "Local", base: "http://127.0.0.1" },
    ...environments.map((e) => ({ id: e.id, name: e.name, base: candidate(e) }))
  ];
  const byId = new Map(rows.map((row) => [row.id, row]));
  return sources.map((s) => {
    const row = byId.get(s.id);
    const suggestedUrl = s.base ? s.base + ":" + defaultPort : "";
    return {
      id: s.id,
      name: s.name,
      suggestedUrl,
      origin: row?.url || suggestedUrl,
      web: row?.web || ""
    };
  });
}
function secretName(h) {
  return "gateway." + createHash("sha256").update(JSON.stringify([h.id, h.origin])).digest("hex").slice(0, 40);
}
function editedConnection(current, input) {
  const address = connectionUrl(input.url), web = connectionUrl(input.web, true);
  const url = address === current.suggestedUrl ? "" : address;
  const origin = url || current.suggestedUrl;
  if (!origin) throw Error(t("connection.setupHint"));
  if (typeof input.key !== "string" || /[\r\n]/.test(input.key)) throw Error(t("error.invalidKey"));
  return { ...current, origin, url, web };
}

// src/open-panel.js
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

// orca-plugin.json
var orca_plugin_default = {
  manifestVersion: 2,
  id: "magpie-usage",
  name: "Magpie Usage",
  description: "See the latest request's model, output speed, cache hit rate, and latency in Orca's status bar. Open the sidebar to switch servers for model usage, quotas, and active requests.",
  version: "0.2.32",
  engines: {
    orca: ">=1.4.290"
  },
  execution: "trusted-worker",
  pluginApi: 1,
  main: "runtime/worker.mjs",
  contributes: {
    panels: [
      {
        id: "monitor",
        title: "Magpie",
        icon: "gauge",
        entry: "runtime/panel.html",
        ui: "html"
      }
    ],
    commands: [
      {
        id: "open-monitor",
        title: "Open Magpie Usage",
        when: "workspace"
      }
    ],
    statusBarItems: [
      {
        id: "magpie",
        icon: "gauge",
        text: "Magpie",
        tooltip: "Magpie",
        command: "open-monitor"
      }
    ],
    settings: [
      {
        key: "statusInterval",
        type: "integer",
        title: "Status bar refresh interval",
        default: 10,
        enum: [
          5,
          10,
          20,
          30
        ],
        enumLabels: [
          "5 s",
          "10 s",
          "20 s",
          "30 s"
        ]
      },
      {
        key: "statusShowSpeed",
        type: "boolean",
        title: "Show output speed in status bar",
        default: true
      },
      {
        key: "statusShowLatency",
        type: "boolean",
        title: "Show TTFT / total time in status bar",
        default: true
      },
      {
        key: "statusShowCacheHit",
        type: "boolean",
        title: "Show cache hit rate in status bar",
        default: true
      },
      {
        key: "servers",
        type: "string",
        title: "Server connections",
        multiline: true,
        default: "[]",
        placeholder: "[]",
        description: "Open Connection settings in the Magpie panel to configure a server."
      }
    ]
  },
  capabilities: [
    {
      kind: "settings:own"
    },
    {
      kind: "storage:own"
    },
    {
      kind: "secrets:own"
    }
  ],
  license: "MIT",
  repository: "https://github.com/seigann/orca-magpie-usage",
  author: {
    name: "seigann",
    url: "https://github.com/seigann"
  },
  cover: {
    path: "assets/listing/cover.png",
    alt: "Orca's status bar shows the latest request's model, output speed, and latency. The Magpie sidebar shows model usage and remaining quota."
  },
  screenshots: [
    {
      path: "assets/listing/usage.png",
      alt: "The server picker and usage panel displaying cost, usage trends, and breakdown by model.",
      caption: "Switch servers and time ranges to compare usage by model."
    },
    {
      path: "assets/listing/requests.png",
      alt: "Quota cards show remaining percentage and reset time, followed by recent requests with model, time to first token, total duration, and output speed.",
      caption: "Check remaining quota and reset time above, and recent request latency and speed below."
    }
  ]
};

// src/open-panel.js
import { accessSync, constants, existsSync, realpathSync, statSync } from "node:fs";
import path from "node:path";
var exec = promisify(execFile);
function resolveOrca() {
  const explicit = process.env.ORCA_CLI_COMMAND;
  if (explicit) return { binary: explicit };
  const cli = process.platform === "linux" ? "orca-ide" : "orca";
  const appResources = process.env.ORCA_APP_RESOURCES_PATH?.trim();
  if (appResources && path.isAbsolute(appResources)) {
    const candidate2 = path.join(appResources, "bin", process.platform === "win32" ? "orca.exe" : cli);
    try {
      accessSync(candidate2, constants.X_OK);
      if (statSync(candidate2).isFile()) return { binary: candidate2 };
    } catch {
    }
  }
  const resources = process.resourcesPath || path.resolve(
    path.dirname(process.execPath),
    process.platform === "darwin" ? "../Resources" : "resources"
  );
  const entry = path.join(resources, "app.asar.unpacked", "out", "cli", "index.js");
  return existsSync(entry) ? { binary: process.execPath, entry } : { binary: cli };
}
async function runOrca(args) {
  const { binary, entry } = resolveOrca();
  const { stdout } = await exec(binary, [...entry ? [entry] : [], ...args, "--json"], {
    timeout: 1e4,
    windowsHide: true,
    maxBuffer: 4 * 1024 * 1024,
    env: entry ? { ...process.env, ELECTRON_RUN_AS_NODE: "1" } : process.env
  });
  return JSON.parse(stdout).result;
}
function ownPluginKey(root, plugins) {
  const candidates = plugins.filter((p) => p.pluginKey.endsWith("." + orca_plugin_default.id));
  const directoryKey = path.basename(path.dirname(root));
  const installed = candidates.find((p) => p.pluginKey === directoryKey);
  if (/^[a-f0-9]{64}$/i.test(path.basename(root)) && installed) return installed.pluginKey;
  const development = candidates.find((p) => p.isDev && p.source?.path && existsSync(p.source.path) && realpathSync(p.source.path) === realpathSync(root));
  if (development) return development.pluginKey;
  if (candidates.length === 1) return candidates[0].pluginKey;
  throw new Error(t("error.installation"));
}
async function openPanel() {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const { plugins } = await runOrca(["plugin", "list"]);
  await runOrca(["plugin", "open", ownPluginKey(root, plugins), "--panel", "monitor"]);
}

// src/worker.js
var today = { kind: "usage", period: "today", agent: "" };
var stop;
async function activate(orca) {
  const cache = new RequestCache();
  let publishedToday;
  let hosts = [], selected = "", configError = "", seconds = 10, metrics = statusMetrics(), timer, revision = 0, stopped = false;
  let lastStatus = "";
  let lastTickError = "";
  let lastSavedLocale;
  let sequence = Promise.resolve(), environments = [], discoveryTime = 0, discoveryFailed = false;
  const host = () => hosts.find((h) => h.id === selected);
  const displayName = (host2) => host2.id === "local" ? t("host.local") : host2.name;
  const snapshot = () => ({
    hosts: hosts.map((h) => ({ ...h, name: displayName(h) })),
    selected,
    error: configError,
    seconds,
    revision,
    locale
  });
  const post = (event, payload) => orca.panels.post(event, payload);
  function serialize(task) {
    const done = sequence.then(() => task());
    sequence = done.then(
      () => {
      },
      () => {
      }
    );
    return done;
  }
  async function status(text, tooltip, tone = "neutral") {
    if (stopped) return;
    const args = { id: "magpie", text, tooltip, tone };
    const signature = JSON.stringify(args);
    if (signature === lastStatus) return;
    lastStatus = signature;
    try {
      await orca.host.call("statusBar.update", args);
    } catch {
      if (lastStatus === signature) lastStatus = "";
    }
  }
  async function read(h, spec, ttl, mode = "auto") {
    const turn = revision;
    const snapshot2 = await cache.read(h, spec, { ttl, mode }, async (signal, readMode) => {
      const key = await orca.secrets.get(secretName(h));
      return readResource(h, key, spec, signal, readMode);
    });
    if (!stopped && turn === revision && h.id === selected && spec.kind === "usage" && spec.period === "today" && !spec.agent && publishedToday !== snapshot2) {
      publishedToday = snapshot2;
      lastTickError = "";
      const { text, tooltip } = statusReading(displayName(h), snapshot2.data.rows, metrics);
      void status(text, tooltip);
      post("monitor.today", { id: h.id, revision, updatedAt: snapshot2.updated });
    }
    return snapshot2;
  }
  async function tick(token) {
    const h = host();
    if (!h?.origin || stopped || revision !== token) return;
    try {
      await read(h, today, Math.max(1e3, seconds * 1e3 - 1e3));
    } catch (e) {
      if (!stopped && revision === token) {
        publishedToday = void 0;
        lastTickError = e.message;
        await status(displayName(h) + t("statusBar.disconnected"), e.message, "warning");
      }
    }
    if (!stopped && revision === token) timer = setTimeout(() => void tick(token), seconds * 1e3);
  }
  function refreshStatusBar() {
    const h = host();
    if (!h) return status("Magpie", configError || t("host.configure"), configError ? "warning" : "neutral");
    if (!h.origin)
      return status(displayName(h) + t("statusBar.disconnected"), t("connection.setupHint"), "warning");
    if (publishedToday) {
      const { text, tooltip } = statusReading(displayName(h), publishedToday.data.rows, metrics);
      return status(text, tooltip);
    }
    if (lastTickError) return status(displayName(h) + t("statusBar.disconnected"), lastTickError, "warning");
  }
  function restart() {
    clearTimeout(timer);
    revision++;
    publishedToday = void 0;
    lastTickError = "";
    cache.cancelPending();
    post("monitor.changed", { revision });
    const h = host();
    if (h?.origin) void tick(revision);
    else void refreshStatusBar();
  }
  async function configure(refreshHosts = false) {
    const settings = await orca.settings.get();
    const preferred = await orca.storage.get("selected");
    const interval = Number(settings.statusInterval);
    const previous = JSON.stringify([host(), seconds]);
    const previousList = JSON.stringify([hosts, configError]);
    const previousMetrics = JSON.stringify(metrics);
    seconds = [5, 10, 20, 30].includes(interval) ? interval : 10;
    metrics = statusMetrics(settings);
    const metricsChanged = previousMetrics !== JSON.stringify(metrics);
    if (metricsChanged && revision && previous === JSON.stringify([host(), seconds])) await refreshStatusBar();
    if (refreshHosts || Date.now() - discoveryTime > 3e4) {
      try {
        const result = await runOrca(["environment", "list"]);
        if (!Array.isArray(result?.environments)) throw Error(t("error.hostDiscovery"));
        environments = result.environments;
        discoveryFailed = false;
      } catch {
        discoveryFailed = true;
      }
      discoveryTime = Date.now();
    }
    configError = discoveryFailed ? t("error.hostDiscovery") : "";
    try {
      hosts = connections(environments, overrides(settings.servers));
    } catch (e) {
      hosts = [];
      configError = e.message;
    }
    selected = hosts.find((h) => h.id === preferred)?.id || hosts[0]?.id || "";
    if (!revision || previous !== JSON.stringify([host(), seconds])) restart();
    else {
      if (previousList !== JSON.stringify([hosts, configError])) post("monitor.hosts", { revision });
      if (metricsChanged) await refreshStatusBar();
    }
  }
  async function connectionKey(h, input) {
    if (input.clearKey) return "";
    return input.key || await orca.secrets.get(secretName(h)) || "";
  }
  function target(input) {
    const h = host();
    if (!h || h.id !== input?.id || revision !== input.revision) throw Error(t("error.selectHost"));
    return h;
  }
  orca.commands.register("open-monitor", async () => {
    try {
      await openPanel();
    } catch (e) {
      if (orca.host.has?.("commands.run")) {
        await orca.host.call("commands.run", { action: "sidebar.right.toggle" });
        return;
      }
      throw e;
    }
  });
  orca.panels.handle(
    "monitor.config",
    (input) => serialize(async () => {
      const preferred = input?.locale;
      const changed = preferred && normalizeLocale(preferred) !== locale;
      if (preferred) {
        setLocale(preferred);
        if (lastSavedLocale !== locale) {
          await orca.storage.set("uiLocale", locale);
          lastSavedLocale = locale;
        }
      }
      await configure(input?.refreshHosts === true);
      if (changed) await refreshStatusBar();
      return snapshot();
    })
  );
  orca.panels.handle(
    "monitor.select",
    (input) => serialize(async () => {
      if (!hosts.some((h) => h.id === input?.id)) throw Error(t("error.selectHost"));
      await orca.storage.set("selected", input.id);
      selected = input.id;
      restart();
      return snapshot();
    })
  );
  orca.panels.handle("monitor.test", async (input, ctx) => {
    const current = target(input), h = editedConnection(current, input), key = await connectionKey(h, input);
    await readResource(h, key, { ...today, limit: 1 }, ctx.signal);
    return { ok: true };
  });
  orca.panels.handle(
    "monitor.save",
    (input) => serialize(async () => {
      const current = target(input), h = editedConnection(current, input);
      const rows = overrides((await orca.settings.get()).servers).filter((r) => r.id !== h.id);
      if (h.url || h.web) rows.push({ id: h.id, url: h.url, web: h.web });
      if (input.clearKey) await orca.secrets.delete(secretName(h));
      else if (input.key) await orca.secrets.set(secretName(h), input.key);
      await orca.settings.set("servers", JSON.stringify(rows));
      cache.clear(current.id);
      const prev = revision;
      await configure();
      if (prev === revision) restart();
      return snapshot();
    })
  );
  orca.panels.handle("monitor.read", async (input, ctx) => {
    const h = target(input);
    const { period, agent, parts, mode = "auto" } = input;
    if (!["auto", "live", "refresh", "cached"].includes(mode) || !["today", "7d", "30d"].includes(period) || typeof agent !== "string" || agent.length > 120 || !Array.isArray(parts) || !parts.length || parts.length > 3 || parts.some((k) => !["usage", "quota", "active"].includes(k)))
      throw Error(t("error.filters"));
    const spec = { kind: "usage", period, agent };
    if (mode === "refresh") cache.invalidate(h);
    const jobs = [...new Set(parts)].map(async (kind) => {
      const q = kind === "usage" ? spec : { kind };
      try {
        const ttl = kind === "quota" || kind === "usage" && (period !== "today" || agent) ? 6e4 : 9e3;
        const snapshot2 = mode === "cached" ? cache.peek(h, q) : await read(h, q, ttl, mode);
        return [kind, !snapshot2 || input.since?.[kind] === snapshot2.updated ? null : snapshot2];
      } catch (e) {
        return [kind, { error: e.message || t("error.read") }];
      }
    });
    if (mode === "refresh" && (period !== "today" || agent))
      jobs.push(
        read(h, today, seconds * 1e3, mode).then(
          () => ["status", {}],
          (e) => ["status", { error: e.message }]
        )
      );
    const result = Object.fromEntries(await Promise.all(jobs));
    if (ctx.signal.aborted || revision !== input.revision) throw Error(t("error.requestEnded"));
    return result;
  });
  const onSettings = orca.settings.onDidChange(
    () => void serialize(configure).catch((e) => orca.log(e.message))
  );
  stop = () => {
    stopped = true;
    clearTimeout(timer);
    onSettings.dispose();
    cache.clear();
  };
  lastSavedLocale = await orca.storage.get("uiLocale");
  if (lastSavedLocale === "en" || lastSavedLocale === "zh-CN") setLocale(lastSavedLocale);
  await serialize(configure);
}
function deactivate() {
  stop?.();
}
export {
  deactivate,
  activate as default
};
