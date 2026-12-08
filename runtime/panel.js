(() => {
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

  // src/panel/language.js
  function bindPanelLanguage(document2) {
    const labels = [];
    for (const attribute of ["textContent", "title", "aria-label", "placeholder"]) {
      const marker = attribute === "textContent" ? "data-i18n" : "data-i18n-" + attribute;
      for (const element of document2.querySelectorAll("[" + marker + "]")) {
        labels.push({ element, attribute, key: element.getAttribute(marker) });
      }
    }
    let rendered;
    return (hostLocale) => {
      if (rendered === normalizeLocale(hostLocale)) return false;
      setLocale(hostLocale);
      rendered = locale;
      document2.documentElement.lang = locale;
      for (const { element, attribute, key } of labels) {
        if (attribute === "textContent") element.textContent = t(key);
        else element.setAttribute(attribute, t(key));
      }
      document2.querySelector(".sync-group").dataset.widthLabel = t("refresh.updated", { time: "00:00:00" });
      return true;
    };
  }

  // src/panel/dom.js
  var $ = (id) => document.getElementById(id);
  var periodNames = { today: "period.today", "7d": "period.week", "30d": "period.month" };
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  var short = (n) => Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
  var money = (n) => "$" + Number(n).toFixed(2);
  function empty(box, text) {
    box.replaceChildren(el("div", "empty", text));
  }
  var agentNames = /* @__PURE__ */ new Map([
    ["agy", "Antigravity CLI"],
    ["agy-cli", "Antigravity CLI"],
    ["codex", "Codex"],
    ["claude", "Claude Code"],
    ["opencode", "OpenCode"],
    ["gemini", "Gemini CLI"]
  ]);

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
  function durationTone(ms) {
    if (!Number.isFinite(ms) || ms <= 0) return "missing";
    if (ms <= 1e4) return "fast";
    if (ms <= 3e4) return "slow";
    return "long";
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
  function cacheHitTone(pct) {
    if (!Number.isFinite(pct)) return "missing";
    if (pct >= 95) return "high";
    if (pct >= 85) return "medium";
    return "low";
  }

  // src/quota-helpers.js
  var LOW_QUOTA_THRESHOLD = 25;
  function isQuotaPercent(w) {
    return Boolean(w) && !w.unlimited && !w.text && w.balance == null && Number.isFinite(w.remaining);
  }
  function clampPercent(value) {
    return Math.max(0, Math.min(100, value));
  }
  function accountNameOf(account) {
    return account?.accountLabel || account?.name || account?.provider || t("quota.account");
  }
  function periodLabelOf(w) {
    return {
      "7 days": t("window.sevenDays"),
      Month: t("window.month"),
      Weekly: t("window.week"),
      "5 hours": t("window.fiveHours")
    }[w?.name] || w?.name || "";
  }
  function prioritizeQuotaAccounts(items) {
    return items.map((item, index) => ({ item, index })).sort((a, b) => {
      const aLow = a.item.minRemaining <= LOW_QUOTA_THRESHOLD;
      const bLow = b.item.minRemaining <= LOW_QUOTA_THRESHOLD;
      if (aLow !== bLow) return aLow ? -1 : 1;
      if (aLow && a.item.minRemaining !== b.item.minRemaining) {
        return a.item.minRemaining - b.item.minRemaining;
      }
      return a.index - b.index;
    }).map((entry) => entry.item);
  }
  function prioritizeQuotaGroups(groups) {
    return groups.map((group, index) => ({ group, index })).sort((a, b) => {
      const aLow = a.group.minRemaining <= LOW_QUOTA_THRESHOLD;
      const bLow = b.group.minRemaining <= LOW_QUOTA_THRESHOLD;
      if (aLow !== bLow) return aLow ? -1 : 1;
      if (aLow && a.group.minRemaining !== b.group.minRemaining) {
        return a.group.minRemaining - b.group.minRemaining;
      }
      return a.index - b.index;
    }).map((entry) => entry.group);
  }
  function selectCollapsedWindows(windows, limit = 3) {
    if (windows.length <= limit) return windows;
    const prioritized = windows.map((entry, index) => ({ entry, index })).sort((a, b) => {
      const aLow = a.entry.remaining <= LOW_QUOTA_THRESHOLD;
      const bLow = b.entry.remaining <= LOW_QUOTA_THRESHOLD;
      if (aLow !== bLow) return aLow ? -1 : 1;
      if (aLow && a.entry.remaining !== b.entry.remaining) {
        return a.entry.remaining - b.entry.remaining;
      }
      return a.index - b.index;
    });
    return prioritized.slice(0, limit).map((item) => item.entry);
  }

  // src/panel/quotas.js
  function createQuotaView() {
    const defaultQuotaCount = 3;
    let showAllQuotas = false;
    let selected2, quota;
    const resetClock = new Intl.DateTimeFormat(locale, {
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
      timeZoneName: "shortOffset"
    });
    function resetDate(at) {
      const parts = Object.fromEntries(resetClock.formatToParts(at).map((p) => [p.type, p.value]));
      return parts.year + "-" + parts.month + "-" + parts.day + " " + parts.hour + ":" + parts.minute + ":" + parts.second + " " + parts.timeZoneName;
    }
    function resetCountdown(remainingMs) {
      if (remainingMs <= 0) return t("reset.due");
      const hours = Math.floor(remainingMs / 36e5);
      if (remainingMs < 6e4) return t("reset.underMinute");
      if (hours < 1) return t("reset.minutes", { n: Math.floor(remainingMs / 6e4) });
      if (hours < 24) return t("reset.hours", { n: hours });
      const days = Math.floor(hours / 24), extraHours = hours % 24;
      return extraHours ? t("reset.daysHours", { days, hours: extraHours }) : t("reset.days", { days });
    }
    function quotaReset(w) {
      const at = Date.parse(w.resetsAt);
      if (!Number.isFinite(at)) return null;
      const date = new Date(at);
      const formatted = resetDate(at);
      const time = el("time", "quota-reset", t("reset.at", { time: formatted.slice(0, 16) }));
      const countdown = el(
        "span",
        "quota-countdown",
        t("reset.countdown", { remaining: resetCountdown(at - Date.now()) })
      );
      countdown.dataset.resetsAt = String(at);
      time.append(countdown);
      time.dateTime = date.toISOString();
      time.title = formatted;
      return time;
    }
    function quotaWindow(name, w) {
      const row = el("div", "quota-window");
      const period2 = periodLabelOf(w) || t("quota.window");
      const header = el("div", "quota-window-heading");
      header.append(el("span", "quota-period", period2));
      row.append(header);
      let remaining = Infinity;
      if (isQuotaPercent(w)) {
        const pct = clampPercent(w.remaining);
        remaining = pct;
        const label = t("quota.percent", { pct: Number(pct.toFixed(1)) });
        row.dataset.level = pct <= 10 ? "critical" : pct <= 25 ? "low" : "normal";
        header.append(el("b", "quota-percent", label));
        const meter = el("meter", "quota-meter");
        meter.min = 0;
        meter.max = 100;
        meter.value = pct;
        meter.setAttribute("aria-label", t("quota.meterLabel", { name, period: period2 }));
        meter.setAttribute("aria-valuetext", label);
        row.append(meter);
      } else {
        const value = w.unlimited ? t("quota.unlimited") : w.balance != null ? [w.balance, w.unit].filter((v) => v != null).join(" ") : w.display;
        if (value != null && String(value).trim() !== "" && String(value).trim().toLowerCase() !== "unknown")
          header.append(el("b", "quota-value", value));
        else if (!w.resetsAt && !Number.isFinite(w.limit)) return null;
      }
      const detail = el("div", "quota-window-detail");
      if (Number.isFinite(w.limit)) {
        detail.append(
          el(
            "span",
            "",
            t("quota.limit", { value: [w.limit, w.unit].filter((v) => v != null).join(" ") })
          )
        );
      }
      const reset = quotaReset(w);
      if (reset) detail.append(reset);
      if (detail.childElementCount) row.append(detail);
      return { node: row, remaining };
    }
    function quotaCard(account, windows) {
      const name = accountNameOf(account);
      const card = el("div", "quota-card");
      const label = el("strong", "quota-account", name);
      label.title = name;
      const shown = (showAllQuotas ? windows : selectCollapsedWindows(windows, 3)).map((item) => item.node);
      const firstWindow = shown[0];
      const header = firstWindow?.querySelector(".quota-window-heading") || el("div", "quota-window-heading");
      header.prepend(label);
      if (!firstWindow) card.append(header);
      card.append(...shown);
      if (account.balance != null && account.balance !== "") {
        const wallet = el("span", "quota-wallet", t("quota.balance", { value: account.balance }));
        const detail = firstWindow?.querySelector(".quota-window-detail");
        (detail || header).append(wallet);
      }
      const hasReading = windows.length > 0 || account.balance != null && account.balance !== "";
      if (!hasReading) {
        card.append(el("small", "quota-note", account.failed ? t("error.read") : t("quota.noReading")));
      } else if (account.retained || account.failed || quota.error) {
        card.append(el("small", "quota-note", t("quota.previousReading")));
      }
      const readAt = account.asOf || account.readAt;
      if (readAt) {
        const parsed = Date.parse(readAt);
        label.title += t("quota.lastReading") + (Number.isFinite(parsed) ? resetDate(parsed) : readAt);
      }
      return card;
    }
    function drawQuotas() {
      const accounts = quota?.data || [];
      const groups = /* @__PURE__ */ new Map();
      for (const account of accounts) {
        const key = JSON.stringify([account.provider, account.name]);
        if (!groups.has(key)) groups.set(key, []);
        const name = accountNameOf(account);
        const windows = (account.windows || []).map((w) => quotaWindow(name, w)).filter(Boolean);
        const minRemaining = windows.reduce((low, w) => Math.min(low, w.remaining), Infinity);
        groups.get(key).push({ account, windows, minRemaining });
      }
      const toggle = $("quota-toggle");
      const hasDetails = groups.size > defaultQuotaCount || [...groups.values()].some((group) => group.some((item) => item.windows.length > 3));
      if (!hasDetails) showAllQuotas = false;
      toggle.hidden = !hasDetails;
      toggle.textContent = showAllQuotas ? t("action.collapse") : t("action.details");
      toggle.setAttribute("aria-expanded", String(showAllQuotas));
      if (!accounts.length) {
        empty(
          $("quotas"),
          quota?.error || (!selected2 ? t("host.addFirst") : quota?.data ? t("quota.empty") : t("common.loading"))
        );
        return;
      }
      const orderedGroups = prioritizeQuotaGroups(
        [...groups.values()].map((items) => {
          const sortedItems = prioritizeQuotaAccounts(items);
          const minRemaining = sortedItems.reduce((low, item) => Math.min(low, item.minRemaining), Infinity);
          return { items: sortedItems, minRemaining };
        })
      );
      const sections = [];
      for (const { items: group } of orderedGroups) {
        if (!showAllQuotas && sections.length === defaultQuotaCount) break;
        const first = group[0].account;
        const box = el("div", "quota-group"), head = el("div", "quota-group-heading");
        const provider = first.name || first.provider || t("quota.account");
        head.append(
          el("strong", "", first.provider?.endsWith("/~keys") ? t("quota.gateway") + provider : provider)
        );
        if (group.length > 1 || first.plan)
          head.append(
            el("small", "", group.length > 1 ? t("quota.accounts", { n: group.length }) : first.plan)
          );
        box.append(head, ...group.map((item) => quotaCard(item.account, item.windows)));
        sections.push(box);
      }
      $("quotas").replaceChildren(...sections);
    }
    $("quota-toggle").onclick = () => {
      showAllQuotas = !showAllQuotas;
      drawQuotas();
    };
    function tickCountdowns() {
      for (const node of $("quotas").querySelectorAll(".quota-countdown[data-resets-at]")) {
        const at = Number(node.dataset.resetsAt);
        if (Number.isFinite(at)) {
          node.textContent = t("reset.countdown", { remaining: resetCountdown(at - Date.now()) });
        }
      }
    }
    const render2 = (next, host) => {
      if (selected2 !== host) showAllQuotas = false;
      quota = next;
      selected2 = host;
      drawQuotas();
    };
    render2.tickCountdowns = tickCountdowns;
    return render2;
  }

  // src/panel/usage-chart.js
  function bucketClock(point, bucket) {
    const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}):\d{2}(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/.exec(point.time);
    if (!match) return { axis: point.label || "—", detail: point.label || "—" };
    const [, date, time, offset] = match;
    return {
      axis: bucket === "hour" ? time : date.slice(5),
      detail: date + " " + time + " UTC" + (offset === "Z" ? "" : offset)
    };
  }
  var otherModels = /* @__PURE__ */ Symbol("other models");
  function chartBands(models, points, metric) {
    const totals = /* @__PURE__ */ new Map();
    const remainders = [];
    for (const point of points) {
      let identified = 0;
      for (const [id, part] of Object.entries(point.by?.model || {})) {
        const amount = part[metric] || 0;
        totals.set(id, (totals.get(id) || 0) + amount);
        identified += amount;
      }
      const total = point[metric] || 0;
      const difference = total - identified;
      remainders.push(difference > Math.abs(total) * Number.EPSILON * 32 ? difference : 0);
    }
    const names = new Map(models.map((model) => [model.id, model.name || model.id]));
    const bands = Array.from(totals, ([id, value]) => ({ id, name: names.get(id) || id, value }));
    const remainder = remainders.reduce((sum, value) => sum + value, 0);
    if (remainder) bands.push({ id: otherModels, name: t("chart.other"), value: remainder });
    bands.sort((a, b) => b.value - a.value);
    return { bands, remainders };
  }
  function chartScale(peak, metric) {
    if (!(peak > 0)) return 4;
    if (metric === "cost") {
      const target2 = Math.max(peak, 4e-3);
      const power2 = 10 ** Math.floor(Math.log10(target2 / 4));
      return 4 * power2 * ([1, 2, 2.5, 5, 10].find((m) => 4 * m * power2 >= target2) || 10);
    }
    const target = Math.max(peak, 4);
    const power = 10 ** Math.floor(Math.log10(target / 4));
    const steps = power === 1 ? [1, 2, 3, 5, 10] : [1, 2, 2.5, 5, 10];
    return 4 * power * (steps.find((m) => 4 * m * power >= target) || 10);
  }
  function barTitle(detail, name, value, metric, costFormatter = money) {
    const reading = metric === "cost" ? costFormatter(value) : metric === "calls" ? t("requests.count", { n: short(value) }) : short(value) + " " + t("metric.tokens");
    return detail + " · " + name + " · " + reading;
  }
  function createUsageChart() {
    let usage, shownPeriod2 = "today", problem = "";
    let metric = "tokens";
    let showAllModels = false;
    const metricNames = { tokens: "metric.tokens", cost: "metric.cost", calls: "metric.requests" };
    $("metrics").onclick = (event) => {
      const button = event.target.closest("[data-metric]");
      if (!button) return;
      metric = button.dataset.metric;
      drawChart();
    };
    function drawChart() {
      const points = usage?.series || [];
      const models = usage?.groups.model || [];
      const colors = [
        "#aab6ff",
        "#79d2ec",
        "#85dfb2",
        "#f4cd74",
        "#f3a9cf",
        "#c8b0ef",
        "#90b5cb",
        "#d69d86"
      ];
      const colorById = new Map(models.map((m, i) => [m.id, colors[i % colors.length]]));
      const { bands, remainders } = chartBands(models, points, metric);
      for (const band of bands) {
        if (!colorById.has(band.id)) colorById.set(band.id, colors[colorById.size % colors.length]);
      }
      colorById.set(otherModels, "#9a9da7");
      const format = metric === "cost" ? money : short;
      for (const button of $("metrics").children) {
        button.setAttribute("aria-pressed", String(button.dataset.metric === metric));
      }
      const ranking = [...models].sort((a, b) => (b[metric] || 0) - (a[metric] || 0));
      const defaultLegendSize = 2;
      const legend = (showAllModels ? ranking : ranking.slice(0, defaultLegendSize)).map((band) => {
        const entry = el("div", "legend-item");
        entry.style.setProperty("--series-color", colorById.get(band.id));
        entry.append(
          el("span", "rank-name", band.name || band.id),
          el("b", "", format(band[metric] || 0))
        );
        return entry;
      });
      if (ranking.length > defaultLegendSize) {
        const toggle = el(
          "button",
          "model-more",
          showAllModels ? t("action.collapse") : t("chart.moreModels", { n: ranking.length - defaultLegendSize })
        );
        toggle.type = "button";
        toggle.setAttribute("aria-expanded", String(showAllModels));
        toggle.onclick = () => {
          showAllModels = !showAllModels;
          drawChart();
          $("ranking").querySelector("button")?.focus({ preventScroll: true });
        };
        legend.push(toggle);
      }
      const other = bands.find((band) => band.id === otherModels);
      if (other) {
        const key = el("small", "chart-other", t("chart.grouped", { value: format(other.value) }));
        key.style.setProperty("--series-color", colorById.get(otherModels));
        legend.unshift(key);
      }
      $("ranking").replaceChildren(...legend);
      if (!points?.length) {
        empty($("plot"), problem || (usage ? t("chart.empty") : t("common.loading")));
        return;
      }
      const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
      const width = 390, left = 41, right = 5, top = 10, bottom = 95, step = (width - left - right) / points.length;
      svg.setAttribute("viewBox", "0 0 390 115");
      svg.setAttribute("role", "img");
      svg.setAttribute(
        "aria-label",
        t("chart.accessibleName", {
          period: t(periodNames[shownPeriod2]),
          metric: t(metricNames[metric])
        })
      );
      const peak = Math.max(0, ...points.map((p) => p[metric] || 0));
      const scale = chartScale(peak, metric);
      function shape(tag, attrs, text, parent = svg) {
        const e = document.createElementNS(ns, tag);
        for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
        if (text !== void 0) e.textContent = text;
        parent.append(e);
        return e;
      }
      const costFormatter = scale / 4 < 0.01 ? (v) => "$" + Number(v).toFixed(3) : money;
      const label = metric === "cost" ? costFormatter : short;
      for (let i = 0; i <= 4; i++) {
        const y = bottom - (bottom - top) * i / 4;
        shape("line", { x1: left, x2: width - right, y1: y, y2: y });
        shape("text", { x: left - 6, y: y + 3, "text-anchor": "end" }, label(scale * i / 4));
      }
      points.forEach((p, i) => {
        const x = left + step * (i + 0.5);
        const stamp = bucketClock(p, usage.bucket);
        if (i % Math.ceil(points.length / 6) === 0)
          shape("text", { x, y: 109, "text-anchor": "middle" }, stamp.axis);
        let y = bottom;
        for (const band of bands) {
          const value = band.id === otherModels ? remainders[i] : p.by?.model?.[band.id]?.[metric] || 0;
          if (!value) continue;
          const height = (bottom - top) * value / scale;
          y -= height;
          const bar = shape("rect", {
            x: x - step * 0.34,
            width: step * 0.68,
            y,
            height,
            fill: colorById.get(band.id)
          });
          shape("title", {}, barTitle(stamp.detail, band.name, value, metric, costFormatter), bar);
        }
      });
      $("plot").replaceChildren(svg);
    }
    return (data, period2, error, resetLegend) => {
      if (resetLegend) showAllModels = false;
      usage = data;
      shownPeriod2 = period2;
      problem = error;
      drawChart();
    };
  }

  // src/panel/view.js
  var PHASE_KEYS = {
    connect: "phase.connecting",
    connecting: "phase.connecting",
    dial: "phase.connecting",
    dialing: "phase.connecting",
    upstream: "phase.connecting",
    queue: "phase.queued",
    queued: "phase.queued",
    pending: "phase.queued",
    wait: "phase.waiting",
    waiting: "phase.waiting",
    ttft: "phase.waiting",
    request: "phase.waiting",
    sending: "phase.waiting",
    sent: "phase.waiting",
    first_token: "phase.waiting",
    think: "phase.thinking",
    thinking: "phase.thinking",
    reasoning: "phase.thinking",
    stream: "phase.streaming",
    streaming: "phase.streaming",
    response: "phase.streaming",
    responding: "phase.streaming",
    body: "phase.streaming",
    output: "phase.streaming",
    text: "phase.streaming",
    retry: "phase.retrying",
    retrying: "phase.retrying",
    fallback: "phase.retrying"
  };
  function phaseLabel(phase) {
    const raw = typeof phase === "string" ? phase.trim() : "";
    if (!raw) return t("requests.activePhase");
    const key = PHASE_KEYS[raw.toLowerCase()];
    return key ? t(key) : raw;
  }
  function tokenBreakdown(u) {
    if (!u) return { ioText: "", cacheText: "", title: "" };
    const input = u.input || 0, output = u.output || 0, cacheRead = u.cacheRead || 0, cacheWrite = u.cacheWrite || 0;
    if (input + output + cacheRead + cacheWrite <= 0) return { ioText: "", cacheText: "", title: "" };
    const promptTotal = input + cacheRead + cacheWrite;
    const cachePct = promptTotal > 0 && cacheRead > 0 ? Number((cacheRead / promptTotal * 100).toFixed(1)) : null;
    const ioText = t("usage.ioBreakdown", { in: short(input), out: short(output) });
    const cacheText = cachePct != null ? t("usage.cacheHit", { pct: cachePct }) : "";
    const cacheDetail = cacheRead > 0 || cacheWrite > 0 ? t("usage.cacheDetail", { read: short(cacheRead), write: short(cacheWrite) }) : "";
    const title = [ioText, cacheText, cacheDetail].filter(Boolean).join(" · ");
    return { ioText, cacheText, title };
  }
  function speedSummary(u) {
    if (!u) return { speed: null, ttftText: "", ttftTitle: "", timedText: "" };
    const speed = u.decodeMs > 0 && u.decodeOut > 0 ? Math.round(u.decodeOut / (u.decodeMs / 1e3)) : null;
    const avgTtftMs = u.timed > 0 && u.ttftMs > 0 ? u.ttftMs / u.timed : null;
    const ttftFormatted = avgTtftMs != null ? duration(avgTtftMs) : "";
    return {
      speed,
      ttftText: ttftFormatted ? t("speed.avgFirst", { time: ttftFormatted }) : "",
      ttftTitle: ttftFormatted ? t("speed.avgFirstTitle", { time: ttftFormatted, n: short(u.timed) }) : "",
      timedText: speed != null && u.decodeN > 0 ? t("speed.timedCount", { n: short(u.decodeN) }) : ""
    };
  }
  function styleReadings(row, speed, cacheHit, first, total, rate, cacheEl) {
    const estimated = row?.source === "log" ? t("latency.estimated") : "";
    first.dataset.tone = row?.ttft_ms > 0 ? "normal" : "missing";
    first.title = row?.ttft_ms > 0 ? t("latency.first") + duration(row.ttft_ms) + estimated : t("latency.noFirst");
    total.dataset.tone = durationTone(row?.ms);
    total.title = total.dataset.tone === "missing" ? t("latency.noTotal") : t("latency.total") + duration(row.ms) + estimated + t("latency.bands");
    rate.dataset.tone = speed ? "normal" : "missing";
    rate.title = speed ? (speed.startsWith("≥") ? t("speed.minimum") : t("speed.measured")) + " " + speed + t("unit.tokenRate") : t("speed.missing");
    cacheEl.dataset.tone = cacheHitTone(cacheHit);
    const hasPrompt = promptTokens(row) > 0;
    const cacheDetail = row?.cache_read > 0 || row?.cache_write > 0 ? t("usage.cacheDetail", { read: short(row.cache_read || 0), write: short(row.cache_write || 0) }) : "";
    const cacheHead = cacheHit != null ? t("statusBar.cacheHitRate") + cacheHit + "%" : hasPrompt ? t("statusBar.noCacheHit") : t("statusBar.cacheHitRate") + t("statusBar.noReading");
    cacheEl.title = [cacheHead, cacheDetail].filter(Boolean).join(" · ");
  }
  function duration(ms, approximate = false) {
    if (!(ms > 0)) return "—";
    return (approximate ? "≈" : "") + (ms < 1e3 ? Math.round(ms) + t("unit.milliseconds") : Number((ms / 1e3).toFixed(1)) + t("unit.seconds"));
  }
  function compactDuration(ms, approximate = false) {
    if (!(ms > 0)) return "-";
    return (approximate ? "≈" : "") + (ms < 1e3 ? Math.round(ms) + "ms" : Number((ms / 1e3).toFixed(1)) + "s");
  }
  function elapsedLabel(startedAt) {
    if (!Number.isFinite(startedAt)) return "-";
    const elapsed = Math.max(0, Date.now() - startedAt);
    return elapsed < 1e3 ? "0" + t("unit.seconds") : Number((elapsed / 1e3).toFixed(1)) + t("unit.seconds");
  }
  function createMonitorView() {
    let state2, selected2, shownPeriod2 = "today", shownAgent2 = "", expandedRequest = "";
    const renderQuotas = createQuotaView();
    const renderChart = createUsageChart();
    function requestMetaRow({ marker, model, modelTitle, time, showDate = false }) {
      const validTime = time && Number.isFinite(+time);
      const timeNode = el(
        "time",
        "req-time",
        validTime ? time.toLocaleTimeString(locale, { timeStyle: "medium", hourCycle: "h23" }) : "-"
      );
      if (validTime) {
        timeNode.title = time.toLocaleString(locale);
        if (showDate) {
          const date = time.toLocaleDateString(locale, { month: "numeric", day: "numeric" });
          timeNode.prepend(el("small", "req-date", date));
        }
      }
      const modelNode = el("span", "req-model", model);
      modelNode.title = modelTitle;
      const metaLeft = el("span", "req-meta-left");
      metaLeft.append(marker, modelNode);
      const meta = el("div", "req-meta");
      meta.append(metaLeft, timeNode);
      return meta;
    }
    function activeRequestRow(row) {
      const item = el("details", "request-row request-active"), main = el("summary", "req-summary");
      const startedAt = Date.parse(row.time);
      const time = Number.isFinite(startedAt) ? new Date(startedAt) : null;
      const model = row.model || "—";
      const agent2 = agentNames.get(row.agent) || row.agent || "";
      const phase = phaseLabel(row.phase);
      const key = JSON.stringify(["active", row.time, row.agent, row.provider, row.model]);
      item.open = expandedRequest === key;
      main.onclick = () => {
        expandedRequest = item.open ? "" : key;
      };
      item.dataset.key = key;
      item.dataset.status = "active";
      const marker = el("span", "req-state");
      marker.setAttribute("aria-label", phase);
      marker.setAttribute("role", "img");
      marker.title = phase;
      const meta = requestMetaRow({
        marker,
        model,
        modelTitle: [model, agent2, row.provider, phase].filter(Boolean).join(" · "),
        time
      });
      const phaseNode = el("span", "req-phase", phase);
      phaseNode.title = t("requests.phase") + " " + phase;
      const activeLead = el("span", "req-active-lead");
      activeLead.append(phaseNode);
      if (row.provider) {
        const sourceNode = el("span", "req-source", row.provider);
        sourceNode.title = row.provider;
        activeLead.append(sourceNode);
      }
      const elapsedNode = el("span", "req-elapsed", elapsedLabel(startedAt));
      if (Number.isFinite(startedAt)) elapsedNode.dataset.startedAt = String(startedAt);
      elapsedNode.title = t("requests.elapsed") + " " + elapsedNode.textContent;
      const primary = el("div", "req-primary");
      primary.append(activeLead, elapsedNode);
      main.append(meta, primary);
      const info = el("dl", "req-details");
      const fields = [
        [t("requests.model"), model],
        ["Agent", agent2],
        [t("requests.source"), row.provider],
        [t("requests.phase"), phase],
        [t("requests.time"), time ? time.toLocaleString(locale) : ""]
      ];
      for (const [name, value] of fields) {
        if (value) info.append(el("dt", "", name), el("dd", "", value));
      }
      item.name = "recent-request";
      item.append(main, info);
      return item;
    }
    function requestRow(row) {
      const item = el("details", "request-row"), main = el("summary", "req-summary");
      const local = row.source === "log", time = new Date(row.t);
      const status = row.canceled ? t("status.canceled") : ledFailed_(row) ? t("status.failed") : t("status.succeeded");
      const key = JSON.stringify([row.t, row.agent, row.model, row.out]);
      item.open = expandedRequest === key;
      main.onclick = () => {
        expandedRequest = item.open ? "" : key;
      };
      item.dataset.key = key;
      const model = row.served || row.model || "—";
      const agent2 = row.agentName || agentNames.get(row.agent) || row.agent || "";
      const marker = el("span", "req-state");
      marker.setAttribute("aria-label", status);
      marker.setAttribute("role", "img");
      marker.title = status;
      const meta = requestMetaRow({
        marker,
        model,
        modelTitle: [model, agent2, status].filter(Boolean).join(" · "),
        time,
        showDate: shownPeriod2 !== "today"
      });
      const speed = speedLabel(row);
      const cacheHit = cacheHitRate(row);
      const first = el("span", "req-ttft", compactDuration(row.ttft_ms, local));
      const total = el("span", "", compactDuration(row.ms, local));
      const latency = el("span", "req-latency");
      latency.append(first, el("span", "req-sep", " / "), total);
      const rate = el("span", "request-speed");
      if (speed) rate.append(speed, el("span", "req-speed-unit", t("unit.tokenRate")));
      else rate.textContent = "-";
      const cacheEl = el("span", "req-cache", cacheHit != null ? cacheHit + "%" : "-");
      styleReadings(row, speed, cacheHit, first, total, rate, cacheEl);
      const primary = el("div", "req-primary");
      primary.append(latency, rate, cacheEl);
      main.append(meta, primary);
      const info = el("dl", "req-details");
      const fields = [
        [t("requests.model"), model],
        ["Agent", agent2],
        [t("requests.source"), local ? t("requests.localSession") : row.providerName],
        [t("requests.status"), status],
        [t("requests.io"), short(row.in || 0) + " / " + short(row.out || 0)],
        [t("requests.cache"), short(row.cache_read || 0) + " / " + short(row.cache_write || 0)]
      ];
      if (row.priced) fields.push([t("metric.cost"), "$" + Number(row.cost || 0).toFixed(3)]);
      for (const [name, value] of fields) {
        if (value) info.append(el("dt", "", name), el("dd", "", value));
      }
      item.dataset.status = row.canceled ? "canceled" : ledFailed_(row) ? "failed" : "success";
      item.name = "recent-request";
      item.append(main, info);
      return item;
    }
    let listSignature;
    function draw(resetLegend) {
      const u = state2?.usage?.data;
      const usageError = state2?.usage?.error || "";
      $("token-total").textContent = u ? short(u.tokens) : "—";
      const breakdown = tokenBreakdown(u);
      const breakdownEl = $("token-breakdown");
      breakdownEl.textContent = breakdown.ioText;
      breakdownEl.title = breakdown.title;
      breakdownEl.hidden = !breakdown.ioText;
      const cacheEl = $("cache-hit");
      cacheEl.textContent = breakdown.cacheText;
      cacheEl.title = breakdown.title;
      cacheEl.hidden = !breakdown.cacheText;
      const reqCountEl = $("request-count");
      if (u) {
        const countText = t("requests.count", { n: short(u.calls || 0) });
        if (u.errors > 0) {
          const failText = t("requests.failedCount", { n: short(u.errors) });
          const compactCount = t("requests.shortCount", { n: short(u.calls || 0) });
          const compactFail = t("requests.shortFailed", { n: short(u.errors) });
          reqCountEl.replaceChildren(compactCount + " · ", el("span", "summary-errors", compactFail));
          reqCountEl.title = countText + " · " + failText;
        } else {
          reqCountEl.textContent = countText;
          reqCountEl.title = "";
        }
      } else {
        reqCountEl.textContent = usageError ? "" : t("common.loading");
        reqCountEl.title = "";
      }
      $("cost-total").textContent = u ? money(u.cost || 0) : "—";
      $("price-note").textContent = u ? u.unpriced ? t("usage.unpriced", { n: u.unpriced }) : u.calls > 0 ? t("usage.priced") : "" : "";
      const speedInfo = speedSummary(u);
      const speedEl = $("speed-avg");
      if (speedInfo.speed != null) {
        speedEl.replaceChildren(String(speedInfo.speed), el("span", "speed-unit", "tok/s"));
        speedEl.title = speedInfo.speed + t("unit.tokenRate");
      } else {
        speedEl.textContent = "—";
        speedEl.title = "";
      }
      const ttftEl = $("ttft-avg");
      ttftEl.textContent = speedInfo.ttftText;
      ttftEl.title = speedInfo.ttftTitle;
      ttftEl.hidden = !speedInfo.ttftText;
      const timedEl = $("speed-timed");
      timedEl.textContent = speedInfo.timedText;
      timedEl.hidden = !speedInfo.timedText;
      renderChart(u, shownPeriod2, usageError, resetLegend);
      renderQuotas(state2?.quota, selected2);
      const stamp = (value) => {
        const ms = Date.parse(value);
        return Number.isFinite(ms) ? ms : -Infinity;
      };
      const live = (state2?.active?.data || []).filter((r) => !shownAgent2 || r.agent === shownAgent2).sort((a, b) => stamp(b.time) - stamp(a.time));
      $("active").textContent = live.length ? t("requests.inProgress", { n: live.length }) : "";
      const recent = [...u?.rows || []].sort((a, b) => stamp(b.t) - stamp(a.t));
      $("recent-count").textContent = recent.length ? t("requests.rowCount", { n: recent.length }) : "";
      const emptyText = u ? t("requests.empty") : usageError ? "—" : t("common.loading");
      const hasRows = live.length > 0 || recent.length > 0;
      const signature = JSON.stringify([
        selected2,
        locale,
        shownPeriod2,
        shownAgent2,
        live,
        recent,
        hasRows ? "" : emptyText
      ]);
      if (signature !== listSignature) {
        listSignature = signature;
        const list = $("requests");
        const focusedKey = document.activeElement?.closest(".request-row")?.dataset.key;
        if (hasRows) list.replaceChildren(...live.map(activeRequestRow), ...recent.map(requestRow));
        else empty(list, emptyText);
        if (focusedKey) {
          [...list.children].find((row) => row.dataset.key === focusedKey)?.querySelector("summary")?.focus({ preventScroll: true });
        }
      }
    }
    const render2 = (next, host, period2, agent2) => {
      const scopeChanged = selected2 !== host || period2 !== shownPeriod2 || agent2 !== shownAgent2;
      if (scopeChanged) expandedRequest = "";
      state2 = next;
      selected2 = host;
      shownPeriod2 = period2;
      shownAgent2 = agent2;
      draw(scopeChanged);
    };
    render2.tickCountdowns = () => {
      renderQuotas.tickCountdowns();
      for (const node of $("requests").querySelectorAll(".req-elapsed[data-started-at]")) {
        const startedAt = Number(node.dataset.startedAt);
        if (Number.isFinite(startedAt)) {
          const text = elapsedLabel(startedAt);
          node.textContent = text;
          node.title = t("requests.elapsed") + " " + text;
        }
      }
    };
    return render2;
  }

  // src/panel/picker.js
  function createPicker(id, onSelect, onOpen) {
    const button = $(id), menu = $(id + "-menu"), root = button.parentElement;
    let value;
    function close(restoreFocus = false) {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
      if (restoreFocus) button.focus();
    }
    function open() {
      menu.hidden = false;
      button.setAttribute("aria-expanded", "true");
      menu.querySelector('[aria-checked="true"]')?.focus();
      onOpen?.();
    }
    function update(items, selected2) {
      value = selected2;
      const label = items.find(([key]) => key === selected2)?.[1] || selected2;
      button.firstElementChild.textContent = label;
      button.setAttribute("aria-label", button.title + t("picker.separator") + label);
      const focused = menu.contains(document.activeElement) ? document.activeElement.value : null;
      const signature = JSON.stringify([items, selected2]);
      if (signature === menu.dataset.signature) return;
      menu.dataset.signature = signature;
      menu.replaceChildren(
        ...items.map(([key, name]) => {
          const option = el("button", "filter-option", name);
          option.type = "button";
          option.value = key;
          option.tabIndex = -1;
          option.setAttribute("role", "menuitemradio");
          option.setAttribute("aria-checked", String(key === selected2));
          return option;
        })
      );
      if (focused !== null)
        ([...menu.children].find((o) => o.value === focused) || menu.firstElementChild)?.focus();
    }
    button.onclick = () => menu.hidden ? open() : close(true);
    menu.onclick = (event) => {
      const option = event.target.closest(".filter-option");
      if (!option) return;
      const next = option.value;
      close(true);
      if (value !== next) onSelect(next);
    };
    root.onkeydown = (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        event.preventDefault();
        event.stopPropagation();
        close(true);
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      if (menu.hidden) {
        open();
        return;
      }
      const options = [...menu.children], i = options.indexOf(document.activeElement);
      if (!options.length) return;
      const index = {
        ArrowDown: (i + 1) % options.length,
        ArrowUp: i <= 0 ? options.length - 1 : i - 1,
        Home: 0,
        End: options.length - 1
      }[event.key];
      options[index]?.focus();
    };
    root.onfocusout = (event) => {
      if (event.relatedTarget && !root.contains(event.relatedTarget)) close();
    };
    document.addEventListener("pointerdown", (event) => {
      if (!menu.hidden && !root.contains(event.target)) close();
    });
    return { update, close };
  }

  // src/panel/errors.js
  var primaryKinds = ["usage", "quota", "active"];
  var allKinds = ["usage", "quota", "active", "status"];
  function resourceLabel(kind) {
    return {
      usage: t("usage.heading"),
      quota: t("resource.quota"),
      active: t("resource.active"),
      status: t("resource.status")
    }[kind] || kind;
  }
  function formatResourceErrors(entries) {
    const active = entries.filter(([, message]) => message);
    if (!active.length) return "";
    const grouped = /* @__PURE__ */ new Map();
    for (const [kind, message] of active) {
      if (!grouped.has(message)) grouped.set(message, []);
      grouped.get(message).push(kind);
    }
    const hasAllPrimary = primaryKinds.every((kind) => active.some(([k]) => k === kind));
    if (grouped.size === 1 && hasAllPrimary) return active[0][1];
    const sep = t("error.separator");
    return Array.from(
      grouped,
      ([error, kinds]) => t("error.resource", { resource: kinds.map(resourceLabel).join(sep), error })
    ).join(" · ");
  }
  function panelErrorLayout({ host, configError = "", topError = "", state: state2 = {} }) {
    if (!host) {
      return {
        emptyState: {
          message: configError || t("host.addFirst"),
          canRetry: false,
          canConfigure: false
        },
        banner: ""
      };
    }
    if (!host.origin) {
      return {
        emptyState: {
          message: t("connection.setupHint"),
          canRetry: false,
          canConfigure: true
        },
        banner: configError
      };
    }
    const hasUsage = state2.usage?.data !== void 0;
    const hasQuota = state2.quota?.data !== void 0;
    const hasData = hasUsage || hasQuota;
    const allEntries = allKinds.filter((k) => state2[k]?.error).map((k) => [k, state2[k].error]);
    const allFailed = Boolean(state2.usage?.error && state2.quota?.error);
    if (!hasData && (topError || allFailed)) {
      const message = topError || formatResourceErrors(allEntries);
      return {
        emptyState: {
          message,
          canRetry: true,
          canConfigure: true
        },
        banner: configError
      };
    }
    const bannerEntries = allEntries.filter(([kind]) => {
      if (kind === "usage") return hasUsage;
      if (kind === "quota") return hasQuota;
      return true;
    });
    const resourceBanner = formatResourceErrors(bannerEntries);
    const banner = [topError, resourceBanner, configError].filter(Boolean).join(" · ");
    return { emptyState: null, banner };
  }

  // src/panel/index.js
  var bridge = window.orca.plugin;
  var request = (name, input) => bridge.request("monitor." + name, input, { timeoutMs: 55e3 });
  var applyLanguage = bindPanelLanguage(document);
  var frameLocale = () => window.orca.locale || navigator.language;
  applyLanguage(frameLocale());
  var render = createMonitorView();
  var config = { hosts: [], selected: "", revision: 0 };
  var state = {};
  var period = "today";
  var agent = "";
  var shownPeriod = "today";
  var shownAgent = "";
  var stamps = {};
  var liveQuotaIntervalMs = 6e4;
  var generation = 0;
  var configGeneration = 0;
  var timer;
  var quotaTimer;
  var activeTimer;
  var lastLiveQuotaAt = 0;
  var liveQuotaBusy = false;
  var busy = false;
  var dirty = false;
  var updated = 0;
  var selected = () => config.hosts.find((h) => h.id === config.selected);
  var hostPicker = createPicker(
    "host-filter",
    async (id) => {
      try {
        const next = await request("select", { id });
        if (next.revision !== config.revision || next.selected !== config.selected) applyConfig(next);
      } catch (e) {
        paint(e.message);
      }
    },
    () => configure(true).catch((e) => paint(e.message))
  );
  var agents = createPicker("agent-filter", (value) => filter(period, value));
  function syncAgents() {
    const options = (state.usage?.data?.agents || []).map((a) => [
      a.id,
      a.name || agentNames.get(a.id) || a.id
    ]);
    if (agent && !options.some(([key]) => key === agent))
      options.push([agent, agentNames.get(agent) || agent]);
    agents.update([["", t("agent.all")], ...options], agent);
  }
  syncAgents();
  function filter(p, a) {
    if (p === period && a === agent) return;
    period = p;
    agent = a;
    restart();
  }
  $("periods").onclick = (e) => {
    const b = e.target.closest("[data-period]");
    if (b) filter(b.dataset.period, agent);
  };
  function syncActiveTimer(active) {
    if (active && !document.hidden) {
      if (!activeTimer) activeTimer = setInterval(() => render.tickCountdowns(), 1e3);
    } else if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = void 0;
    }
  }
  function paint(error = "") {
    const h = selected();
    const { emptyState, banner } = panelErrorLayout({
      host: h,
      configError: config.error,
      topError: error,
      state
    });
    const refreshing = $("refresh").classList.contains("refreshing");
    $("empty-state").hidden = !emptyState;
    $("summary").hidden = Boolean(emptyState);
    if (emptyState) {
      $("empty-state-message").textContent = emptyState.message;
      $("empty-retry").hidden = !emptyState.canRetry;
      $("empty-retry").disabled = refreshing;
      $("empty-settings").hidden = !emptyState.canConfigure;
      $("empty-state-actions").hidden = !emptyState.canRetry && !emptyState.canConfigure;
      syncActiveTimer(false);
    } else {
      render(state, h?.id, shownPeriod, shownAgent);
      const hasActive = (state.active?.data || []).some((r) => !shownAgent || r.agent === shownAgent);
      syncActiveTimer(hasActive);
    }
    for (const b of $("periods").children) {
      b.setAttribute(
        "aria-pressed",
        String(b.dataset.period === (state.usage?.data ? shownPeriod : period))
      );
      b.classList.toggle("pending", b.dataset.period === period && period !== shownPeriod);
    }
    $("refresh").disabled = !h?.origin;
    const pending = state.usage?.data && (shownPeriod !== period || shownAgent !== agent);
    $("config-hint").textContent = banner;
    $("config-hint").hidden = !banner;
    $("sync").textContent = pending ? t("usage.showing", { period: t(periodNames[shownPeriod]) }) : updated ? t("refresh.updated", { time: new Date(updated).toLocaleTimeString(locale, { hourCycle: "h23" }) }) : "";
    $("sync").title = banner || emptyState?.message || "";
  }
  async function load(parts, mode = "auto") {
    const stamp = generation, h = selected();
    if (!h?.origin || document.hidden) return;
    const sameRange = shownPeriod === period && shownAgent === agent;
    const input = {
      id: h.id,
      revision: config.revision,
      period,
      agent,
      parts,
      mode,
      since: { ...stamps, usage: sameRange ? stamps.usage || 0 : 0 }
    };
    const next = await request("read", input);
    if (stamp !== generation || document.hidden) return;
    let changed = false;
    for (const [kind, row] of Object.entries(next)) {
      if (!row) continue;
      changed = true;
      if (row.error) {
        delete stamps[kind];
        state[kind] = { ...state[kind], error: row.error };
        continue;
      }
      if (kind === "status") {
        delete state.status;
      } else {
        state[kind] = { data: row.data };
        stamps[kind] = row.updated;
      }
      if (kind === "usage") {
        shownPeriod = period;
        shownAgent = agent;
        updated = row.updated;
        syncAgents();
      }
    }
    if (changed || mode === "refresh") paint();
  }
  function clearQuotaTimer() {
    clearTimeout(quotaTimer);
    quotaTimer = void 0;
  }
  function scheduleLiveQuota(stamp) {
    clearQuotaTimer();
    if (stamp !== generation || !selected()?.origin || document.hidden || liveQuotaBusy) return;
    const delay = Math.max(0, liveQuotaIntervalMs - (Date.now() - lastLiveQuotaAt));
    quotaTimer = setTimeout(() => {
      quotaTimer = void 0;
      void pollLiveQuota(stamp);
    }, delay);
  }
  async function pollLiveQuota(stamp) {
    if (stamp !== generation || !selected()?.origin || document.hidden || liveQuotaBusy) return;
    liveQuotaBusy = true;
    lastLiveQuotaAt = Date.now();
    try {
      await load(["quota"], "live");
    } catch {
    } finally {
      if (stamp === generation) {
        liveQuotaBusy = false;
        scheduleLiveQuota(stamp);
      }
    }
  }
  async function poll(stamp, mode = "auto") {
    if (stamp !== generation || !selected()?.origin || document.hidden) return;
    if (applyLanguage(frameLocale())) {
      syncAgents();
      return configure();
    }
    busy = true;
    const parts = mode === "auto" && liveQuotaBusy ? ["usage", "active"] : ["usage", "quota", "active"];
    try {
      await load(parts, mode);
    } catch (e) {
      if (stamp === generation) paint(e.message);
    } finally {
      if (stamp === generation) {
        busy = false;
        $("refresh").classList.remove("refreshing");
        $("empty-retry").disabled = false;
        render.tickCountdowns();
        if (dirty) {
          dirty = false;
          void syncToday();
        }
        timer = setTimeout(() => void poll(stamp), 1e4);
        if (quotaTimer === void 0 && !liveQuotaBusy) scheduleLiveQuota(stamp);
      }
    }
  }
  async function syncToday() {
    if (document.hidden || period !== "today" || agent) return;
    if (busy) {
      dirty = true;
      return;
    }
    try {
      await load(["usage"], "cached");
    } catch {
    }
  }
  function restart(mode = "auto") {
    generation++;
    clearTimeout(timer);
    clearQuotaTimer();
    liveQuotaBusy = false;
    if (mode === "refresh") lastLiveQuotaAt = Date.now();
    busy = false;
    dirty = false;
    $("refresh").classList.toggle("refreshing", mode === "refresh");
    paint();
    void poll(generation, mode);
  }
  function applyConfig(next, listOnly = false) {
    if (next.revision < config.revision) return;
    configGeneration++;
    const languageChanged = next.locale !== config.locale;
    const changed = next.revision !== config.revision || next.selected !== config.selected;
    config = next;
    if (languageChanged) {
      for (const part of Object.keys(stamps)) delete stamps[part];
      $("key-result").textContent = "";
    }
    const h = selected();
    $("host-tools").hidden = !h;
    if (!h || changed) {
      if ($("credentials").open) $("credentials").close();
      fillForm(h);
      for (const key of Object.keys(stamps)) delete stamps[key];
      state = {};
      agent = "";
      shownPeriod = period;
      shownAgent = "";
      updated = 0;
      lastLiveQuotaAt = 0;
      liveQuotaBusy = false;
      clearQuotaTimer();
    }
    if (!h || changed || languageChanged) syncAgents();
    hostPicker.update(
      config.hosts.map((x) => [x.id, x.name]),
      h?.id || ""
    );
    if (listOnly && !changed && !languageChanged) paint();
    else restart();
  }
  async function configure(refreshHosts = false, listOnly = refreshHosts) {
    const turn = ++configGeneration;
    if (applyLanguage(frameLocale())) syncAgents();
    const next = await request("config", { locale, refreshHosts });
    if (turn !== configGeneration) return;
    if (applyLanguage(frameLocale())) {
      syncAgents();
      return configure();
    }
    applyConfig(next, listOnly);
  }
  $("refresh").onclick = () => {
    if (!$("refresh").classList.contains("refreshing")) restart("refresh");
  };
  $("empty-retry").onclick = () => $("refresh").click();
  $("empty-settings").onclick = () => $("connection-open").click();
  $("external").onclick = () => {
    const url = selected()?.web;
    if (url) void window.orca.shell.openExternal(url);
    else {
      $("connection-open").click();
      $("connection-advanced").open = true;
      $("web-url").focus();
    }
  };
  function updateHttpWarning() {
    let url;
    try {
      url = new URL($("service-url").value.trim());
    } catch {
      $("connection-http-warning").hidden = true;
      return;
    }
    const loopback = ["localhost", "localhost.", "[::1]"].includes(url.hostname) || /^127(?:\.\d{1,3}){3}$/.test(url.hostname);
    $("connection-http-warning").hidden = url.protocol !== "http:" || loopback;
  }
  $("service-url").addEventListener("input", updateHttpWarning);
  function fillForm(h) {
    $("connection-host").textContent = h?.name || "";
    $("service-url").value = h?.origin || "";
    updateHttpWarning();
    $("web-url").value = h?.web || "";
    $("connection-advanced").open = false;
    $("key").value = "";
    $("clear-key").checked = false;
    $("key-result").textContent = "";
  }
  $("connection-open").onclick = () => {
    fillForm(selected());
    $("credentials").showModal();
  };
  $("connection-close").onclick = () => $("credentials").close();
  $("credentials").onclose = () => {
    $("key").value = "";
  };
  async function submitConnection(action) {
    const form = $("credentials-form"), h = selected();
    if (!h || !form.reportValidity() || $("test-connection").disabled) return;
    const data = {
      id: h.id,
      revision: config.revision,
      url: $("service-url").value.trim(),
      web: $("web-url").value.trim(),
      key: $("key").value.trim(),
      clearKey: $("clear-key").checked
    };
    const buttons = form.querySelectorAll(".form-actions button");
    const result = $("key-result");
    buttons.forEach((b) => b.disabled = true);
    result.textContent = action === "test" ? t("connection.testing") : t("connection.saving");
    try {
      const next = await request(action, data);
      if (action === "save") {
        $("key").value = "";
        if (next.revision !== config.revision || next.selected !== config.selected) applyConfig(next);
        if ($("credentials").open) $("credentials").close();
      } else if (config.selected === h.id && config.revision === data.revision)
        result.textContent = t("connection.testSuccess");
    } catch (e) {
      if (config.selected === h.id) result.textContent = e.message;
    } finally {
      buttons.forEach((b) => b.disabled = false);
    }
  }
  $("clear-key").onchange = () => {
    if ($("clear-key").checked) $("key").value = "";
  };
  $("key").oninput = () => {
    if ($("key").value) $("clear-key").checked = false;
  };
  $("test-connection").onclick = () => void submitConnection("test");
  $("credentials-form").onsubmit = (e) => {
    e.preventDefault();
    void submitConnection("save");
  };
  var onConfig = () => void configure().catch((e) => paint(e.message));
  var events = [
    bridge.on("monitor.changed", (e) => {
      if (e?.revision !== config.revision) onConfig();
    }),
    bridge.on("monitor.hosts", () => configure(false, true).catch((e) => paint(e.message))),
    bridge.on("monitor.today", (e) => {
      if (e.id === config.selected && e.revision === config.revision && e.updatedAt !== updated)
        void syncToday();
    })
  ];
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      generation++;
      clearTimeout(timer);
      clearQuotaTimer();
      syncActiveTimer(false);
      liveQuotaBusy = false;
    } else onConfig();
  });
  window.addEventListener(
    "pagehide",
    () => {
      generation++;
      clearTimeout(timer);
      clearQuotaTimer();
      syncActiveTimer(false);
      liveQuotaBusy = false;
      for (const event of events) event.dispose();
    },
    { once: true }
  );
  onConfig();
})();
