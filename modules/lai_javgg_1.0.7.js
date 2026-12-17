// v1.0.3：AVDB 样式详情（实测修正：只取 rel="tag" 的本片元数据行，侧栏 20+ 明星/分类不再混入；点按直取分类页+parseCards；补 loadList peopleId/genreId 与裸名路由）
// JavGG for REX (lai_javgg v1.0.0)
// v1.0.1（2026-11-09）：playmate 与 vidara 两路都解、各出一集（vidara 1080p、playmate 720p 封顶）；仅同时有两条 embed 时有两档；新增 loadResource（unwrapLink + 直链透传）。
// 移植自 mira-cat 蜘蛛 py_javgg（只读蓝图），后端 https://javgg.net
// （WordPress + DooPlay，无反爬；备用域名 javgg.co，.co 的 /tag/* 坏，分类已避开）。
// 列表: /new-post/、/trending/、/genre/{slug}/，字幕分类走搜索页 /?s=。
// 播放（在 loadDetail 内解析）: 详情页 data-post → dooplayer API 收集 server1~3 embed，
//   playmate 系 POST /api/s 直解、vidara 系 POST /api/stream 直解（竞速取高优先级）；
//   vidhide 系走已部署全链 Worker javgg-vidhide（token 按网络身份签发，必须铸/拉同出口）；
//   f4 系强制 Origin、REX 端内无解，与蜘蛛的嗅探兜底一样不在端内直出（解析不到如实报）。

WidgetMetadata = {
  id: "lai_javgg",
  title: "JavGG",
  description: "JavGG：最新/热门/英字幕/中字幕/无码/高清无码/减码/有码/4K/3P，播放优先直解高清线路，vidhide 走 Worker 全链",
  author: "lai",
  version: "1.0.7",
  requiredVersion: "0.0.1",
  site: "https://javgg.co",
  detailCacheDuration: 180,
  modules: [
    {
      title: "搜索",
      functionName: "search",
      cacheDuration: 60,
      params: [
        { name: "keyword", title: "关键词", type: "input", value: "" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "最新",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "latest" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "热门",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "trending" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "英字幕",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "english-subtitle" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "中字幕",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "chinese-subtitle" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "uncensored" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "高清无码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "hd-uncensored" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "减码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "minimal-mosaic" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "有码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "digital-mosaic" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "4K",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "genre-4k" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "3P",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "genre-3p" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    }
  ],
  search: {
    title: "搜索",
    functionName: "search",
    params: [
      { name: "keyword", title: "关键词", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

var SITE = "https://javgg.co";
var BACKUP_SITE = "https://javgg.net";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var REFERER = SITE + "/";
// vidhide 全链代理 Worker（用户已部署，沿用蜘蛛写死地址）
var VIDHIDE_WORKER = "https://javgg-vidhide.li768435813.workers.dev";

// 10 个真实分类（与蜘蛛 CATS 一致，2026-10-20 蜘蛛实测）
// kind: 'path' 普通列表页翻页 /page/N/；'search' 搜索页翻页 &paged=N
var CATS = [
  { type_id: "latest", type_name: "最新", kind: "path", url: "/new-post/" },
  { type_id: "trending", type_name: "热门", kind: "path", url: "/trending/" },
  { type_id: "english-subtitle", type_name: "英字幕", kind: "search", kw: "english subtitle" },
  { type_id: "chinese-subtitle", type_name: "中字幕", kind: "search", kw: "chinese subtitle" },
  { type_id: "uncensored", type_name: "无码", kind: "path", url: "/genre/uncensored/" },
  { type_id: "hd-uncensored", type_name: "高清无码", kind: "path", url: "/genre/hd-uncensored/" },
  { type_id: "minimal-mosaic", type_name: "减码", kind: "path", url: "/genre/minimal-mosaic/" },
  { type_id: "digital-mosaic", type_name: "有码", kind: "path", url: "/genre/digital-mosaic/" },
  { type_id: "genre-4k", type_name: "4K", kind: "path", url: "/genre/4k/" },
  { type_id: "genre-3p", type_name: "3P", kind: "path", url: "/genre/3p/" }
];

function t(v) {
  return String(v == null ? "" : v).trim();
}

function clean(s) {
  return t(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&ndash;/g, "-")
    .replace(/&mdash;/g, "-")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}

function fixUrl(u) {
  u = t(u);
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return SITE + u;
  return u;
}

function hostOf(u) {
  var m = String(u || "").match(/^https?:\/\/([^/]+)/i);
  return m ? m[1].toLowerCase() : "";
}

function originOf(u) {
  var m = String(u || "").match(/^(https?:\/\/[^/]+)/i);
  return m ? m[1] : "";
}

function codeOf(u) {
  var path = String(u || "").split("?")[0].split("#")[0];
  var parts = path.split("/").filter(function (x) { return x !== ""; });
  return parts.length ? parts[parts.length - 1] : "";
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || REFERER
  };
}

// GET 文本：主域名失败自动切备用域名（与蜘蛛 getText 一致；minLen 过短视为失败）
async function fetchText(url, referer, minLen) {
  var need = minLen || 500;
  var bad = function (s) { return /Just a moment|Checking Browser|Checking your browser|Attention Required|cf-challenge|__cf_chl|WordPress \u203a Error/i.test(s || ""); };
  var candidates = [url];
  if (url.indexOf("javgg.co") >= 0) candidates.push(url.replace("javgg.co", "javgg.net"));
  if (url.indexOf("javgg.net") >= 0) candidates.push(url.replace("javgg.net", "javgg.co"));
  for (var i = 0; i < candidates.length; i++) {
    try {
      var res = await Widget.http.get(candidates[i], { headers: pageHeaders(referer) });
      var body = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
      if (body && body.length >= need && !bad(body)) return body;
    } catch (e) { /* 换下一个域名 */ }
  }
  // 直连全灭走 site-fetch 中转（javgg.net/.co 已在白名单，猫源同款）
  try {
    var r2 = await Widget.http.get("https://site-fetch.li768435813.workers.dev/?u=" + encodeURIComponent(url), { headers: pageHeaders(referer) });
    var b2 = r2 && r2.data != null ? (typeof r2.data === "string" ? r2.data : JSON.stringify(r2.data)) : "";
    if (b2 && b2.length >= need && b2 !== "fetch failed" && !bad(b2)) return b2;
  } catch (e2) {}
  return "";
}

// POST：Widget.http.post 带守卫（运行时若无 post 则返回空，直解线自动降级，
// vidhide Worker 线不受影响）。返回原始 res.data（字符串或对象）。
async function httpPostRaw(url, bodyText, headers) {
  try {
    if (typeof Widget.http.post === "function") {
      var res = await Widget.http.post(url, bodyText, { headers: headers });
      if (res && res.data != null) return res.data;
      if (typeof res === "string") return res;
    }
  } catch (e) { /* 降级 */ }
  return null;
}

async function postJson(url, obj, headers) {
  var raw = await httpPostRaw(url, JSON.stringify(obj), {
    "User-Agent": UA,
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Referer": REFERER,
    ...(headers || {})
  });
  if (raw == null) return null;
  if (typeof raw === "object") return raw;
  try { return JSON.parse(String(raw)); } catch (e) { return null; }
}

function settleAll(promises) {
  return Promise.all(promises.map(function (p) {
    return Promise.resolve(p).then(function (v) { return v; }, function () { return null; });
  }));
}

// 列表卡片解析（与蜘蛛 parseCards 完全一致的两种结构）
// 结构1: article.item.movies；结构2: 搜索页 div.result-item
function parseCards(html) {
  var out = [];
  var seen = {};
  function push(durl, pic, name) {
    if (!durl || seen[durl]) return;
    seen[durl] = true;
    var cover = pic || "";
    out.push({
      id: durl,
      type: "url",
      title: name || durl,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: durl,
      description: "",
      mediaType: "movie"
    });
  }
  var m;
  var re1 = /<article[^>]*class="[^"]*item movies[^"]*"[^>]*>([\s\S]*?)<\/article>/g;
  while ((m = re1.exec(html)) !== null) {
    var card = m[1];
    var linkM = card.match(/<a[^>]*href="(https?:\/\/javgg\.(net|co)\/jav\/[^"]+\/)"/);
    if (!linkM) continue;
    var imgM = card.match(/<img[^>]*data-src="([^"]+)"/) || card.match(/<img[^>]*src="([^"]+)"/);
    var titleM = card.match(/<div class="titlecontent">([\s\S]*?)<\/div>/);
    var codeM = card.match(/<h3><a[^>]*>([^<]+)<\/a><\/h3>/);
    push(linkM[1], imgM ? fixUrl(imgM[1]) : "", titleM ? clean(titleM[1]) : (codeM ? clean(codeM[1]) : ""));
  }
  var re2 = /<div class="result-item">([\s\S]*?)<\/article>/g;
  while ((m = re2.exec(html)) !== null) {
    var card2 = m[1];
    var linkM2 = card2.match(/<a[^>]*href="(https?:\/\/javgg\.(net|co)\/jav\/[^"]+\/)"/);
    if (!linkM2) continue;
    var imgM2 = card2.match(/<img[^>]*src="([^"]+)"/);
    var titleM2 = card2.match(/<div class="title">\s*<a[^>]*>([\s\S]*?)<\/a>/);
    push(linkM2[1], imgM2 ? fixUrl(imgM2[1]) : "", titleM2 ? clean(titleM2[1]) : "");
  }
  return out;
}

function catUrl(tid, page) {
  var cat = null;
  for (var i = 0; i < CATS.length; i++) if (CATS[i].type_id === tid) cat = CATS[i];
  if (!cat) cat = CATS[0];
  if (cat.kind === "search") {
    var base = SITE + "/?s=" + encodeURIComponent(cat.kw);
    if (page > 1) base += "&paged=" + page;
    return base;
  }
  var url = SITE + cat.url;
  if (page > 1) url += "page/" + page + "/";
  return url;
}

async function loadList(params) {
  params = params || {};
  var _pid = t(params.peopleId || params.genreId || params.url || "");
  if (_pid && /^https?:\/\//i.test(_pid)) {
    try {
      var _ph = await fetchText(_pid, REFERER, 500);
      var _pl = _ph ? parseCards(_ph) : [];
      return _pl.length ? _pl : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (ePid) { return [{ id: "err", type: "url", title: "载入失败" }]; }
  }
  var page = parseInt(params.page, 10) || 1;
  var tid = t(params.path || params.cat || "latest");
  try {
    var html = await fetchText(catUrl(tid, page), REFERER, 500);
    if (!html) return [{ id: "err", type: "url", title: "载入失败（站点无响应）" }];
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function pickKeyword(params) {
  if (params == null) return "";
  if (typeof params === "string" || typeof params === "number") return String(params).trim();
  var keys = ["keyword", "q", "search", "text", "query", "wd", "key"];
  for (var i = 0; i < keys.length; i++) {
    if (params[keys[i]]) return String(params[keys[i]]).trim();
  }
  return "";
}

async function search(params) {
  params = params || {};
  var wd = pickKeyword(params);
  var page = parseInt(params.page, 10) || 1;
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词搜索" }];
  var url = SITE + "/?s=" + encodeURIComponent(wd);
  if (page > 1) url += "&paged=" + page;
  try {
    var html = await fetchText(url, REFERER, 500);
    if (!html) return [{ id: "err", type: "url", title: "搜索失败（站点无响应）" }];
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

// ---- 播放解码（只有 playmate / vidara 两类在端内直解，与蜘蛛一致） ----

// vidara 系: POST {origin}/api/stream {filecode, device:'ios', codecs:['h265']} → streaming_url
async function tryVidara(embedUrl) {
  try {
    var origin = originOf(embedUrl);
    var code = codeOf(embedUrl);
    if (!origin || !code) return null;
    var resp = await postJson(origin + "/api/stream",
      { filecode: code, device: "ios", codecs: ["h265"] },
      { "Referer": embedUrl, "Origin": origin });
    var src = resp && t(resp.streaming_url || resp.src || resp.url);
    if (!src || !/^https?:\/\//.test(src)) return null;
    return { url: src, headers: { "User-Agent": UA, "Referer": embedUrl } };
  } catch (e) {
    return null;
  }
}

// playmate 系: POST {origin}/api/s {c:filecode, d:'web'} → sx (master)
async function tryPlaymate(embedUrl) {
  try {
    var origin = originOf(embedUrl);
    var code = codeOf(embedUrl);
    if (!origin || !code) return null;
    var resp = await postJson(origin + "/api/s", { c: code, d: "web" }, { "Referer": embedUrl });
    var src = resp && t(resp.sx || resp.src || resp.url);
    if (!src || !/^https?:\/\//.test(src)) return null;
    return { url: src, headers: { "User-Agent": UA, "Referer": embedUrl } };
  } catch (e) {
    return null;
  }
}

// 线路分类（与蜘蛛 classifyEmbed 一致）
function classifyEmbed(embedUrl) {
  var host = hostOf(embedUrl);
  if (!host) return null;
  if (host.indexOf("playmate") >= 0) return { embedUrl: embedUrl, prio: 1, kind: "playmate", decoder: tryPlaymate };
  if (host.indexOf("shadowbyte") >= 0 || host.indexOf("dstyladsg") >= 0 || host.indexOf("vidara") >= 0 || host.indexOf("abjav") >= 0 || host.indexOf("vjobaio") >= 0) return { embedUrl: embedUrl, prio: 2, kind: "vidara", decoder: tryVidara };
  if (host.indexOf("earnvidjavgg") >= 0 || host.indexOf("vidhide") >= 0 || host.indexOf("streamhg") >= 0) return { embedUrl: embedUrl, prio: 3, kind: "vidhide", decoder: null };
  if (host.indexOf("dood") >= 0 || host.indexOf("playmogo") >= 0) return { embedUrl: embedUrl, prio: 90, kind: "other", decoder: null };
  if (host.indexOf("f4jav") >= 0 || host.indexOf("f4scdn") >= 0 || /\/e\/[A-Za-z0-9]+/.test(embedUrl)) return { embedUrl: embedUrl, prio: 4, kind: "f4", decoder: null };
  return { embedUrl: embedUrl, prio: 99, kind: "other", decoder: null };
}

// 并行收集 server1~3 的 embed（dooplayer API 是 GET）
async function collectEmbeds(postId) {
  var jobs = [1, 2, 3].map(function (srv) {
    return (async function () {
      try {
        var txt = await fetchText(SITE + "/wp-json/dooplayer/v2/" + postId + "/movie/" + srv, REFERER, 10);
        if (!txt) return null;
        var json = JSON.parse(txt);
        var embedUrl = t(json.embed_url);
        if (!embedUrl || !/^https?:\/\//.test(embedUrl)) return null;
        return classifyEmbed(embedUrl);
      } catch (e) { return null; }
    })();
  });
  var embeds = (await settleAll(jobs)).filter(function (x) { return !!x; });
  embeds.sort(function (a, b) { return a.prio - b.prio; });
  return embeds;
}


function collectEmbedsFromHtml(html) {
  var out = [], seen = {};
  var re = /<iframe[^>]+src=['"](https?:\/\/[^'"]+)['"]/gi, m;
  while ((m = re.exec(String(html || ""))) !== null) {
    var u = t(m[1]);
    if (!u || seen[u] || u.indexOf("/embed/1.0/") >= 0) continue;
    var c = classifyEmbed(u);
    if (!c) continue;
    seen[u] = true; out.push(c);
  }
  out.sort(function (a, b) { return a.prio - b.prio; });
  return out;
}
async function tryF4(embedUrl, durl) {
  try {
    var html = await fetchText(embedUrl, durl || REFERER, 200);
    if (!html) return null;
    var idM = /data-video-id="([0-9a-f-]{36})"/i.exec(html) || /data-api="\/api\/play\/([0-9a-f-]{36})"/i.exec(html);
    if (!idM) return null;
    var origin = originOf(embedUrl);
    var txt = await fetchText(origin + "/api/play/" + idM[1] + "?ab=0", embedUrl, 10);
    var resp = null;
    try { resp = JSON.parse(txt); } catch (e) {}
    var v = resp && t(resp.src || resp.url || "");
    if (!v) return null;
    var full = v.indexOf("http") === 0 ? v : origin + v;
    return { url: full, headers: { "User-Agent": UA, "Referer": embedUrl, "Origin": origin } };
  } catch (e) { return null; }
}
function parseVariants(masterText, masterUrl) {
  var lines = String(masterText || "").split("\n"), byH = {};
  for (var i = 0; i < lines.length; i++) {
    var m = lines[i].match(/#EXT-X-STREAM-INF:([^\n]*)/);
    if (!m) continue;
    var h = parseInt((m[1].match(/RESOLUTION=(\d+)x(\d+)/) || [])[2] || "0", 10);
    var uri = (lines[i + 1] || "").trim();
    if (!h || !uri || uri.charAt(0) === "#") continue;
    var abs = uri;
    if (!/^https?:\/\//.test(abs)) {
      var base = masterUrl.split("?")[0];
      abs = uri.charAt(0) === "/" ? originOf(masterUrl) + uri : base.slice(0, base.lastIndexOf("/") + 1) + uri;
    }
    if (!byH[h]) byH[h] = { label: h + "p", url: abs };
  }
  return Object.keys(byH).map(function (k) { return byH[k]; }).sort(function (a, b) { return parseInt(b.label, 10) - parseInt(a.label, 10); });
}
async function probePlaylist(url, headers) {
  try {
    var res = await Widget.http.get(url, { headers: headers || pageHeaders(REFERER) });
    var body = res && res.data != null ? (typeof res.data === "string" ? res.data : "") : "";
    return body.indexOf("#EXTM3U") >= 0 ? body : "";
  } catch (e) { return ""; }
}

// 按优先级竞速：高优先级先出结果就用它；高优先级失败才轮到低优先级，
// 不必等全部完成（与蜘蛛 bestWithin 的语义一致，无计时器依赖）
async function raceByPriority(cands) {
  if (!cands.length) return null;
  var results = new Array(cands.length);
  var filled = new Array(cands.length).fill(false);
  return new Promise(function (resolve) {
    var done = false;
    function check() {
      if (done) return;
      for (var i = 0; i < cands.length; i++) {
        if (!filled[i]) return; // 更高优先级还没出结果，继续等
        if (results[i]) { done = true; resolve(results[i]); return; }
      }
      done = true; resolve(null);
    }
    cands.forEach(function (c, i) {
      Promise.resolve()
        .then(function () { return c.decoder(c.embedUrl); })
        .then(function (r) { results[i] = r || null; filled[i] = true; check(); },
              function () { results[i] = null; filled[i] = true; check(); });
    });
  });
}


// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
// 详情页 HTML 里扫演员/分类链接（站内同源），建成 peoples / genreItems；
// 点按后 loadDetail 走分类页分支（loadList 或 search 取该分类的全部影片）。
var TAX_ACTRESS_RE = /\/(actress(?:es)?|actors?|stars?|pornstars?|performers?|models?|idols?)\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|studios?|directors?|codes?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|actress(es)?|actors?|stars?|makers?|all|全部|分类|演员|标签|女优|题材|片商)$/i;
var TAX_AFTER_RE = /\/actress(?:es)?\/|\/actors?\/|\/stars?\/|\/pornstars?\/|\/performers?\/|\/models?\/|\/idols?\/|\/genres?\/|\/tags?\/|\/categor(?:y|ies)\/|\/labels?\/|\/makers?\/|\/studios?\/|\/directors?\/|\/codes?\//i;

function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var baseHost = String(SITE || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(String(html || ""))) !== null) {
    var href = m[1] || "";
    // 实测：只有本片元数据行（jav-info-rows）的链接带 rel="tag"，侧栏明星/分类榜没有；只取 rel="tag"。
    if ((m[0] || "").indexOf('rel="tag"') < 0 && (m[0] || "").indexOf("rel='tag'") < 0) continue;
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    name = name.replace(/\s*\(\d+\)\s*$/, "");
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = fixUrl(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    // 站方双域名：SITE 是 javgg.net，详情页实链是 javgg.co（fetchText 本就双域回落），两域都算同源。
    if (baseHost && host !== baseHost && !(baseHost === "javgg.net" && host === "javgg.co") && !(baseHost === "javgg.co" && host === "javgg.net")) continue;
    var after = abs.split(TAX_AFTER_RE)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (TAX_ACTRESS_RE.test(abs)) {
      if (seenP[name]) continue;
      seenP[name] = 1;
      peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
    } else if (TAX_GENRE_RE.test(abs)) {
      if (seenG[name]) continue;
      seenG[name] = 1;
      genreItems.push({ id: abs, title: name });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}

function taxWire(ret, html) {
  if (!ret || !html) return ret;
  var tax = extractTaxonomyFromHtml(html);
  if (tax.peoples.length) ret.peoples = tax.peoples;
  if (tax.genreItems.length) ret.genreItems = tax.genreItems;
  return ret;
}

function taxAttach(ret, tax) {
  if (!ret || !tax) return ret;
  if (tax.peoples.length) ret.peoples = tax.peoples;
  if (tax.genreItems.length) ret.genreItems = tax.genreItems;
  return ret;
}

function taxPathOf(url) {
  var s = String(url || "").replace(/^https?:\/\/[^/]+/i, "").split("?")[0].split("#")[0].replace(/^\/+|\/+$/g, "");
  return s;
}

function taxNameOf(url) {
  var s = String(url || "").split("?")[0].split("#")[0].replace(/\/+$/, "");
  var parts = s.split("/");
  var last = parts[parts.length - 1] || "";
  try { return decodeURIComponent(last); } catch (e) { return last; }
}

async function loadDetail(link) {
    // 裸名（App 只传名字）：先试 /star/<slug>/，取不到再搜；绝不回 null。
    try {
      var _bare = t(unwrapLink(link));
      if (_bare && _bare.indexOf("actor:") === 0) _bare = _bare.slice(6);
      else if (_bare && _bare.indexOf("tag:") === 0) _bare = _bare.slice(4);
      if (_bare && !/^https?:\/\//i.test(_bare) && (_bare.indexOf(" ") >= 0 || /[^\x00-\x7F]/.test(_bare))) {
        var _slug = _bare.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9\-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
        var _bWorks = [];
        if (_slug) { try { var _bh = await fetchText(SITE + "/star/" + _slug + "/", REFERER, 500); if (_bh) _bWorks = parseCards(_bh); } catch (eB1) {} }
        if (!_bWorks.length) _bWorks = await search({ keyword: _bare, page: 1 });
        if (!Array.isArray(_bWorks)) _bWorks = [];
        var _bReal = _bWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip"; });
        return { id: _bare, type: "detail", mediaType: "movie", title: _bare, link: SITE + "/star/" + _slug + "/", description: "演员 · 共 " + _bReal.length + " 部作品", videoUrl: "", childItems: [], relatedItems: _bReal.length ? _bReal : _bWorks };
      }
    } catch (eBare) {}

    // AVDB 样式：点按演员/分类 → 打开该演员/分类的全部影片。
    try {
      var taxUrl = t(unwrapLink(link));
      if (taxUrl && (TAX_ACTRESS_RE.test(taxUrl) || TAX_GENRE_RE.test(taxUrl))) {
        var taxIsActress = TAX_ACTRESS_RE.test(taxUrl);
        var taxName = taxNameOf(taxUrl);
        var taxWorks = [];
        try { var _th = await fetchText(taxUrl, REFERER, 500); if (_th) taxWorks = parseCards(_th); } catch (eT2) {}
        if (!taxWorks.length) taxWorks = await search({ keyword: taxName, page: 1 });
        if (!Array.isArray(taxWorks)) taxWorks = [];
        var taxReal = taxWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip"; });
        return {
          id: taxUrl,
          type: "detail",
          mediaType: "movie",
          title: taxName || (taxIsActress ? "演员" : "分类"),
          link: taxUrl,
          description: (taxIsActress ? "演员" : "分类") + " · 共 " + taxReal.length + " 部作品",
          videoUrl: "",
          childItems: [],
          relatedItems: taxReal.length ? taxReal : taxWorks
        };
      }
    } catch (eTax) {}

  var durl = t(unwrapLink(link));
  try {
    if (!/^https?:\/\//.test(durl)) durl = SITE + "/jav/" + durl.replace(/^\//, "") + "/";
    var html = await fetchText(durl, REFERER, 500);
    if (!html) {
      return { id: durl, type: "url", title: "载入失败", description: "详情页无响应" };
    }

    var name = "";
    var titleM = html.match(/<title>([^<]+)<\/title>/);
    if (titleM) name = clean(titleM[1]).replace(/\s*[-|]\s*JAVGG.*$/i, "").trim();
    if (!name) {
      var ogM = html.match(/<meta property="og:title" content="([^"]+)"/);
      if (ogM) name = clean(ogM[1]);
    }
    var pic = "";
    var picM = html.match(/<meta property="og:image" content="([^"]+)"/);
    if (picM) pic = fixUrl(picM[1]);
    var desc = "";
    var descM = html.match(/<meta property="og:description" content="([^"]+)"/);
    if (descM) desc = clean(descM[1]);

    var postM = html.match(/data-post=['"](\d+)['"]/);
    var postId = postM ? postM[1] : "";
    // 2026-12-17：dooplayer API 被 CF 拦、REX 旧版只靠 API 收集线路全空；
    // 照猫源八修先从详情 HTML 提 iframe，API 只作补充。现行线路
    // f4jav / vidjavgg / abjav(vidara 同款) / dood。
    var embeds = collectEmbedsFromHtml(html);
    if (embeds.length < 2 && postId) {
      var apiEmbeds = await collectEmbeds(postId);
      var seenE = {};
      embeds.forEach(function (e) { seenE[e.embedUrl] = true; });
      apiEmbeds.forEach(function (e) { if (!seenE[e.embedUrl]) { seenE[e.embedUrl] = true; embeds.push(e); } });
      embeds.sort(function (a, b) { return a.prio - b.prio; });
    }
    // 真实行：playmate/vidara(含 abjav) 全解，master 变体按真实分辨率出集，
    // 单档探通播单才出行、档位不编；F4 现铸 src 带 Origin 头出行；
    // vidhide Worker 探通播单才出行。死线不回。
    var rows = [];
    var cands = embeds.filter(function (e) { return !!e.decoder; });
    if (cands.length) {
      var settled = await settleAll(cands.map(function (c) { return c.decoder(c.embedUrl); }));
      for (var ci = 0; ci < cands.length; ci++) {
        var rr = settled[ci];
        if (!rr || !rr.url) continue;
        var hdrs = rr.headers || { "User-Agent": UA, "Referer": cands[ci].embedUrl };
        var master = await probePlaylist(rr.url, hdrs);
        if (!master) continue;
        var vs = parseVariants(master, rr.url).filter(function (v) { return parseInt(v.label, 10) >= 720; });
        if (vs.length) {
          vs.forEach(function (v) { if (!rows.some(function (x) { return x.name === v.label; })) rows.push({ name: v.label, url: v.url, headers: hdrs }); });
        } else {
          rows.push({ name: cands[ci].kind === "vidara" ? "正片线" : "备用线", url: rr.url, headers: hdrs });
        }
      }
    }
    var f4e = null;
    for (var fi = 0; fi < embeds.length; fi++) if (embeds[fi].kind === "f4" && /f4jav|f4scdn/.test(embeds[fi].embedUrl)) { f4e = embeds[fi]; break; }
    if (f4e) {
      var f4got = await tryF4(f4e.embedUrl, durl);
      if (f4got && f4got.url) {
        var f4master = await probePlaylist(f4got.url, f4got.headers);
        if (f4master) {
          var f4vs = parseVariants(f4master, f4got.url).filter(function (v) { return parseInt(v.label, 10) >= 720; });
          if (f4vs.length) f4vs.forEach(function (v) { if (!rows.some(function (x) { return x.name === v.label; })) rows.push({ name: v.label, url: v.url, headers: f4got.headers }); });
          else rows.push({ name: "F4", url: f4got.url, headers: f4got.headers });
        }
      }
    }
    var vh = null;
    for (var vi = 0; vi < embeds.length; vi++) if (embeds[vi].kind === "vidhide") { vh = embeds[vi]; break; }
    if (vh && !rows.length) {
      var vhUrl = VIDHIDE_WORKER + "/v?u=" + encodeURIComponent(vh.embedUrl) + "&r=" + encodeURIComponent(durl);
      var vhMaster = await probePlaylist(vhUrl, { "User-Agent": UA, "Referer": durl });
      if (vhMaster) rows.push({ name: "正片", url: vhUrl, headers: { "User-Agent": UA, "Referer": durl } });
    }
    if (rows.length) {
      rows.sort(function (a, b) { return (parseInt(b.name, 10) || 0) - (parseInt(a.name, 10) || 0); });
      var eps = [], sEps = [], items = [];
      rows.forEach(function (row, di) {
        eps.push({ name: row.name, id: row.url, link: row.url });
        sEps.push({ title: row.name, videoUrl: row.url, episodeNumber: di + 1 });
        items.push({ id: row.url, type: "url", title: (name || durl) + " " + row.name, name: row.name, mediaType: "movie", seasonNumber: 1, episodeNumber: di + 1, videoUrl: row.url, link: row.url, posterPath: pic, coverUrl: pic, playerType: "app", customHeaders: row.headers });
      });
      return taxWire({
        id: durl, type: "detail", title: name || durl, link: durl,
        posterPath: pic, coverUrl: pic, backdropPath: pic,
        videoUrl: rows[0].url, playerType: "app", customHeaders: rows[0].headers,
        description: desc, episodes: eps,
        seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }],
        episodeItems: items, childItems: items
      }, html);
    }
    return { id: durl, type: "url", title: name || "解析失败", description: "未找到可播放的真实线路" };
  } catch (e) {
    return { id: durl || String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// v1.0.1 新增：unwrapLink（App 把集对象直接传给 loadDetail/loadResource 时摊平）与点集回落入口。
// 集 videoUrl 即已解出的直链（playmate sx / vidara streaming_url / vidhide Worker /v），原样透传。
function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.videoUrl || x.link || x.id || x.url || x.href || "");
  return String(x);
}


// ---- AVDB 回落：从标题/简介提番号（stream 同款），无码优先 ----
function subExtractCode(text) {
  var s = String(text || "").toUpperCase();
  s = s.replace(/[A-Z0-9]{2,}\s*[._-]\s*(?:19|20)\d{2}\s*[._-]\s*\d{1,2}\s*[._-]\s*\d{1,2}/g, " ");
  s = s.replace(/[._]/g, " ").replace(/\s+/g, " ");
  var pats = [
    /\bFC2(?:[- ]?PPV)?[- ]?\d{5,8}\b/,
    /\bCARIB(?:PR)?[- ]?\d{6,8}\b/,
    /\b1PONDO[- ]?\d{6,8}\b/,
    /\bHEYZO[- ]?\d{3,6}\b/,
    /\b[A-Z]{2,10}[- ]\d{2,8}[A-Z]?\b/,
    /\b[A-Z]{2,10}\d{3,8}[A-Z]?\b/
  ];
  for (var i = 0; i < pats.length; i++) {
    var m = s.match(pats[i]);
    if (!m) continue;
    var got = m[0].replace(/\s+/g, "-").replace(/-+/g, "-");
    var ym = got.match(/^([A-Z]{2,10})-(\d{2,8})$/);
    if (ym && /^(19|20)\d{2}$/.test(ym[2])) continue;
    if (ym && ym[1].length > 6 && !/\d/.test(ym[1])) continue;
    return got;
  }
  return "";
}
function avdbTierOf(name) {
  var t = String(name || "").toLowerCase();
  if (/uncensored|leak|流出|破解|无码|去码|减码|rm\b|ltx/.test(t)) return 1;
  return 0;
}
function codeFromParams(params) {
  if (!params || typeof params !== "object") return "";
  var fields = [params.title, params.seriesName, params.description, params.name];
  for (var i = 0; i < fields.length; i++) {
    var c = subExtractCode(fields[i]);
    if (c) return c;
  }
  try {
    var lk = (typeof unwrapLink === "function") ? unwrapLink(params) : "";
    if (lk) {
      var c2 = subExtractCode(lk);
      if (c2) return c2;
    }
  } catch (e) {}
  return "";
}
function avdbRowsFromDetail(dd) {
  var rows = [];
  if (!dd || typeof dd !== "object") return rows;
  var eps = dd.episodeItems || dd.childItems || [];
  for (var i = 0; i < eps.length; i++) {
    var u = eps[i] && (eps[i].videoUrl || eps[i].url || eps[i].link);
    if (u) rows.push({ name: eps[i].name || eps[i].title || "播放", url: u, playerType: eps[i].playerType || "app", customHeaders: eps[i].customHeaders });
  }
  if (!rows.length && dd.videoUrl) rows.push({ name: "播放", url: dd.videoUrl, playerType: dd.playerType || "app", customHeaders: dd.customHeaders });
  return rows;
}
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var h = new URL(String(raw || "")).hostname.toLowerCase();
    var exact = ["javgg-vidhide.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["javgg.net", "javgg.co"];
    for (var j = 0; j < suffix.length; j++) { if (h === suffix[j] || h.endsWith("." + suffix[j])) return true; }
    return false;
  } catch (e) { return false; }
}
function avdbIsBareForeignStream(raw) {
  var u = String(raw || "");
  return /^https?:\/\//i.test(u) && /\.(m3u8|mp4)(\?|#|$)/i.test(u) && u.indexOf("@@") < 0 && !avdbIsOwnStreamHost(u);
}
function avdbRawLinkOf(params) {
  var v = params, depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return v;
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return v.link;
    if (typeof v.videoUrl === "string" && v.videoUrl) return v.videoUrl;
    if (typeof v.id === "string" && v.id) return v.id;
    if (typeof v.url === "string" && v.url) return v.url;
    if (v.item) { v = v.item; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    return "";
  }
  return "";
}
function avdbIsOwnLink(raw) {
  if (avdbIsOwnStreamHost(raw)) return true;
  if (!raw) return true;
  if (raw.indexOf("@@") >= 0) return true;
  if (/\.m3u8(\?|#|$)/i.test(raw) || /\.mp4(\?|#|$)/i.test(raw)) return avdbIsOwnStreamHost(raw);
  if (!/^https?:\/\//i.test(raw)) return true;
  var host = "";
  try {
    if (typeof HOST !== "undefined" && HOST) host = String(HOST);
    else if (typeof BASE !== "undefined" && BASE) host = String(BASE);
    else if (typeof SITE !== "undefined" && SITE) host = String(SITE);
  } catch (e) {}
  if (!host) return true;
  var h = host.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  if (h && raw.toLowerCase().indexOf(h) >= 0) return true;
  // Worker/中转域名也算自家
  return false;
}
async function loadResourceWrap(params) {
  var rawLink = avdbRawLinkOf(params);
  if (avdbIsOwnLink(rawLink)) {
    try {
      var orig = await loadResourceOrig(params);
      if (orig && orig.length) return orig;
    } catch (e) {}
  }
  // AVDB 回落：外站链接（AVDB）不走原逻辑，提番号现搜现解，无码优先。自家入口走原逻辑，不受影响。
  try {
    var code = codeFromParams(params);
    if (!code) return [];
    var hits = await search({ keyword: code, page: 1 });
    var target = "";
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk = String(it.link || it.id || "");
      var tt = String(it.title || "") + " " + lk;
      var cc = subExtractCode(tt).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
      if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
    }
    if (!target) return [];
    var dd = await loadDetail(target);
    var rows = avdbRowsFromDetail(dd);
    rows.sort(function (a, b) { return avdbTierOf(b.name) - avdbTierOf(a.name); });
    return rows;
  } catch (e) {
    return [];
  }
}
async function loadResource(params) {
  var rows = await loadResourceWrap(params);
  if (rows && rows.length) return rows;
  try {
    var rawLink = avdbRawLinkOf(params);
    if (avdbIsBareForeignStream(rawLink)) {
      var o = await loadResourceOrig(params);
      if (o && o.length) return o;
    }
  } catch (e) {}
  return rows || [];
}

async function loadResourceOrig(params) {
  var raw = unwrapLink(params);
  if (!raw && params && typeof params === "object") raw = unwrapLink(params.item);
  if (!raw) return [];
  if (/^https?:\/\//.test(raw)) {
    return [{ name: "播放", url: raw, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": REFERER } }];
  }
  return [];
}
