WidgetMetadata = {
  id: "pinksnake",
  title: "PinkSnake",
  version: "1.0.3",
  requiredVersion: "0.0.1",
  description: "粉蛇短视频：中文成人短视频，HLS 直链，多集短剧",
  author: "rewrite",
  url: "https://raw.githubusercontent.com/lailai0001/lailai-rex/main/rex/pinksnake_rex_1.0.1.js",
  site: "https://pinksnake.cc",
  detailCacheDuration: 1800,
  modules: [
    {
      id: "latest",
      title: "最新视频",
      functionName: "loadList",
      cacheDuration: 600,
      params: [
        { name: "zone", title: "分区", type: "constant", value: "latest" },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "hot",
      title: "热门视频",
      functionName: "loadList",
      cacheDuration: 600,
      params: [
        { name: "zone", title: "分区", type: "constant", value: "hot" },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "cats",
      title: "分类",
      functionName: "loadList",
      cacheDuration: 600,
      params: [
        {
          name: "category",
          title: "分类",
          type: "enumeration",
          value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:39",
          enumOptions: [
            { title: "AI短剧", value: "20e0194a-ecf3-4a17-9511-4c2e7495047a:134" },
            { title: "AI漫剧", value: "20e0194a-ecf3-4a17-9511-4c2e7495047a:133" },
            { title: "AI短剧", value: "77aed18c-7c2f-42aa-aaf9-323bf41e6fb2:57" },
            { title: "AI剧情", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:44" },
            { title: "主播直播", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:33" },
            { title: "传媒剧情", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:39" },
            { title: "AV解说", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:17" },
            { title: "韩国主播", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:25" },
            { title: "福利姬", value: "20123ef2-1fb1-486d-a11a-32f3e744c5b3:15" },
            { title: "网友自拍", value: "20123ef2-1fb1-486d-a11a-32f3e744c5b3:9" },
            { title: "网红主播", value: "3f02f990-cd93-4078-8fac-d7c89c4686aa:31" },
            { title: "国产自拍", value: "77aed18c-7c2f-42aa-aaf9-323bf41e6fb2:20" },
            { title: "SM调教", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:92" },
            { title: "酒店探花", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:81" },
            { title: "撸管必看", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:96" },
            { title: "小众调教", value: "bb787a7a-0cd2-4f2f-8e30-fd3b2693c1cc:12" },
            { title: "国产主播", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:55" },
            { title: "直播裸聊", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:82" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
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

var BASE = "https://pinksnake.cc";
var API = BASE + "/api/videos";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var HEADERS = { "User-Agent": UA, "Referer": BASE + "/watch.html", "Accept": "application/json" };
// 封面代理 Worker（2026-11-29）：站方 /api/poster 正常也要 ~2s/张；
// 网友自拍（hahacdnp 源）的 poster 端点恒 502/挂起（站方后端缺陷）。
// Worker 代理 + 缓存成功图、6s 超时快失败 + 重试 1 次；502 照实回。
var COVER_PROXY = "https://pinksnake-cover.li768435813.workers.dev/?u=";
function coverUrl(poster) {
  var u = absUrl(poster || "");
  if (!u) return "";
  return COVER_PROXY + encodeURIComponent(u);
}

function cleanText(s) {
  s = String(s == null ? "" : s);
  s = s.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return s.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}

function absUrl(u) {
  var s = String(u || "");
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.charAt(0) === "/") return BASE + s;
  return BASE + "/" + s;
}

function ok(resp) {
  if (!resp) return false;
  if (resp.ok !== undefined) return !!resp.ok;
  var code = resp.statusCode !== undefined ? resp.statusCode : resp.status;
  return typeof code === "number" ? (code >= 200 && code < 300) : !!resp.data;
}

async function apiGet(params) {
  var qs = Object.keys(params).map(function(k) {
    return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]);
  }).join("&");
  // 站方 API 对连续请求会断连接，失败重试 3 次（JSC 沙箱无 setTimeout，立即重试）
  var attempt;
  for (attempt = 0; attempt < 3; attempt++) {
    try {
      var resp = await Widget.http.get(API + "?" + qs, { headers: HEADERS, timeout: 20000 });
      if (ok(resp)) {
        var d = resp.data;
        if (typeof d === "string") {
          try { return JSON.parse(d); } catch (e) { /* 截断的响应，重试 */ }
        } else if (d) {
          return d;
        }
      }
    } catch (e) { /* 网络错/断连接，重试 */ }
  }
  return null;
}

// App 可能把参数包在 item/data/detail/params 里，先解包（AVDB 1.2.3 教训）
function unwrapParams(p) {
  p = p || {};
  var depth = 0;
  while (depth < 5) {
    var inner = p.item || p.data || p.detail || p.params;
    if (inner && typeof inner === "object") { p = inner; depth++; continue; }
    break;
  }
  return p;
}

function toItems(list) {
  var items = [];
  (list || []).forEach(function(v) {
    if (!v || !v.id) return;
    var title = cleanText(v.title || "");
    if (!title) return;
    var link = "pinksnake://detail/" + v.id;
    var poster = coverUrl(v.poster || "");
    items.push({
      id: link,
      type: "url",
      mediaType: "movie",
      title: title,
      posterUrl: poster,
      posterPath: poster,
      backdropPath: poster,
      remark: cleanText(v.category || ""),
      description: cleanText(v.description || ""),
      link: link
    });
  });
  return items;
}

// 随机推荐翻页：p1 直接取；p>1 须先取 p1 拿 shuffle 再取目标页（否则 409）
async function fetchHotPage(page) {
  if (page <= 1) {
    return apiGet({ page: "1", random: "1", shuffle: "", category: "", q: "", start: "" });
  }
  var first = await apiGet({ page: "1", random: "1", shuffle: "", category: "", q: "", start: "" });
  var shuf = (first && first.shuffle) ? String(first.shuffle) : "";
  if (!shuf) return null;
  return apiGet({ page: String(page), random: "1", shuffle: shuf, category: "", q: "", start: "" });
}

function isCatId(s) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}:\d+$/.test(String(s || ""));
}

async function loadList(params) {
  params = unwrapParams(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var peopleId = String(params.peopleId || "");
  var genreId = String(params.genreId || "");
  // 本站无演员数据：peopleId 恒返回空（不编演员）
  if (peopleId) return [];
  var cat = "";
  if (genreId && isCatId(genreId)) cat = genreId;
  else if (params.category && isCatId(params.category)) cat = String(params.category);
  else if (params.category && String(params.category).indexOf("cat:") === 0 && isCatId(String(params.category).slice(4))) cat = String(params.category).slice(4);
  else if (params.zone && isCatId(params.zone)) cat = String(params.zone);
  else if (params.path && isCatId(params.path)) cat = String(params.path);
  else if (params.cat && isCatId(params.cat)) cat = String(params.cat);
  var zone = String(params.zone || params.path || params.cat || params.order || "");
  var d = null;
  if (cat) {
    d = await apiGet({ page: String(page), random: "0", shuffle: "", category: cat, q: "", start: "" });
  } else if (zone === "hot") {
    d = await fetchHotPage(page);
  } else {
    // latest 或默认：按时间倒序
    d = await apiGet({ page: String(page), random: "0", shuffle: "", category: "", q: "", start: "" });
  }
  if (!d || !d.items) return [];
  return toItems(d.items);
}

async function search(params) {
  params = unwrapParams(params);
  var kw = cleanText(params.keyword || params.wd || "");
  if (!kw) return [];
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var d = await apiGet({ page: String(page), random: "0", shuffle: "", category: "", q: kw, start: "" });
  if (!d || !d.items) return [];
  return toItems(d.items);
}

function vidFromLink(link) {
  var s = String(link || "");
  s = s.replace(/^pinksnake:\/\/detail\//, "");
  s = s.replace(/^https?:\/\/[^\/]+/, "");
  return s;
}

async function fetchItem(vodId) {
  if (!vodId) return null;
  var d = await apiGet({ page: "1", random: "0", shuffle: "", category: "", q: "", start: vodId });
  if (!d || !d.items || !d.items.length) return null;
  var i;
  for (i = 0; i < d.items.length; i++) {
    if (String(d.items[i].id) === String(vodId)) return d.items[i];
  }
  return d.items[0];
}

function episodesOf(item) {
  var eps = [];
  var arr = (item && Array.isArray(item.episodes)) ? item.episodes : [];
  var i;
  for (i = 0; i < arr.length; i++) {
    var src = String((arr[i] && arr[i].src) || "");
    if (!/^https?:\/\//i.test(src)) continue;
    var title = cleanText((arr[i] && arr[i].title) || "") || "HD";
    eps.push({ title: title, src: src });
  }
  if (!eps.length && item && /^https?:\/\//i.test(String(item.src || ""))) {
    eps.push({ title: "HD", src: String(item.src) });
  }
  return eps;
}

async function loadDetail(link) {
  try {
    var vodId = vidFromLink(link);
    if (!vodId) return { id: String(link || "err"), type: "url", title: "参数错误" };
    var item = await fetchItem(vodId);
    if (!item) return { id: String(link || "err"), type: "url", title: "未找到影片" };
    var title = cleanText(item.title || "");
    var poster = coverUrl(item.poster || "");
    var desc = cleanText(item.description || "");
    var eps = episodesOf(item);
    var videoUrl = eps.length ? eps[0].src : "";
    var out = {
      id: String(link),
      type: "url",
      mediaType: "movie",
      title: title,
      link: String(link),
      posterUrl: poster,
      posterPath: poster,
      backdropPath: poster,
      description: desc,
      videoUrl: videoUrl,
      playerType: "system"
    };
    // 分类小卡片：本站每片只有一个分类，点开进该分类列表（loadList 的 genreId 分支）
    if (item.categoryId && item.category) {
      out.genreItems = [{ id: String(item.categoryId), title: cleanText(item.category) }];
    }
    // 本站无演员、无剧照、无相似作品：peoples / backdropPaths / relatedItems 一律省略，不编
    return out;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "加载失败", description: String((e && e.message) || e) };
  }
}


// ---- AVDB 回落（欧美标题匹配版，由 wrap_western.py 加入）----
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var h = new URL(String(raw || "")).hostname.toLowerCase();
    var exact = ["pinksnake-cover.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["pinksnake.cc"];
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
  var u = String(raw || "");
  if (avdbIsOwnStreamHost(u)) return true;
  if (!u) return true;
  if (u.indexOf("@@") >= 0) return true;
  if (/\.m3u8(\?|$)/i.test(u) || /\.mp4(\?|$)/i.test(u)) return avdbIsOwnStreamHost(u);
  if (!/^https?:\/\//i.test(u)) return true;
  var hosts = [];
  try {
    var names = ["HOST", "BASE", "SITE", "JN_HOST", "HOST_URL", "BASE_URL", "SITE_URL", "DOMAIN", "ORIGIN", "SITE_HOST", "MAIN_URL", "WEB_HOST", "API_HOST", "HOSTNAME"];
    for (var i = 0; i < names.length; i++) {
      try { var v = eval(names[i]); if (typeof v === "string" && v.indexOf("http") === 0) hosts.push(v); } catch (e0) {}
    }
  } catch (e1) {}
  for (var j = 0; j < hosts.length; j++) {
    try {
      var h = String(hosts[j]).replace(/^https?:\/\//, "").split("/")[0].toLowerCase();
      if (h && u.toLowerCase().indexOf(h) >= 0) return true;
    } catch (e2) {}
  }
  if (!hosts.length && /avdb/i.test(u)) return false;
  return false;
}
function avdbTitleTokens(params) {
  var parts = [];
  function grab(v, depth) {
    if (v == null || depth > 4) return;
    if (typeof v === "string") { parts.push(v); return; }
    if (typeof v !== "object") return;
    if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) grab(v[i], depth + 1); return; }
    var keys = ["title", "seriesName", "description", "name"];
    for (var k = 0; k < keys.length; k++) { if (v[keys[k]] !== undefined) grab(v[keys[k]], depth + 1); }
  }
  grab(params, 0);
  var s2 = parts.join(" ");
  s2 = s2.replace(/^[A-Za-z0-9]+[\.\s]\d{2,4}[\.\s]\d{1,2}[\.\s]\d{1,2}\s+/, " ");
  var toks = String(s2).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  var stop = { the: 1, a: 1, an: 1, and: 1, of: 1, in: 1, on: 1, for: 1, with: 1, to: 1 };
  var out = [];
  var seen = {};
  for (var i = 0; i < toks.length; i++) {
    var w = toks[i];
    if (w.length >= 3 && !stop[w] && !/^\d+$/.test(w) && !seen[w]) { seen[w] = 1; out.push(w); }
  }
  return out;
}
function avdbQualityOf(name) {
  var n = String(name || "");
  var mm = n.match(/(\d{3,4})\s*p\b/i);
  if (mm) return parseInt(mm[1], 10);
  if (/FHD/i.test(n) || /原画/.test(n)) return 1080;
  return -1;
}
function avdbRowsFromDetail(dd) {
  var rows = [];
  if (!dd || typeof dd !== "object") return rows;
  var eps = dd.episodeItems || dd.childItems || [];
  for (var i = 0; i < eps.length; i++) {
    var e = eps[i] || {};
    var u = String(e.videoUrl || e.url || e.link || "");
    if (!u) continue;
    rows.push({ name: String(e.title || e.name || "播放"), videoUrl: u });
  }
  if (!rows.length && dd.videoUrl) {
    rows.push({ name: String(dd.title || "播放"), videoUrl: String(dd.videoUrl) });
  }
  return rows;
}
function avdbLinkOf(params) {
  var p = params || {};
  var v = p.link || p.url || p.videoUrl || p.id || "";
  if (typeof v === "object") v = v.link || v.url || v.id || "";
  return String(v || "");
}
async function loadResourceWrap(params) {
  var rawLink = avdbLinkOf(params);
  if (avdbIsOwnLink(rawLink)) {
    try {
      var r0 = await loadResourceOrig(params);
      if (r0 && r0.length) return r0;
    } catch (e0) {}
    if (!rawLink) return [];
  }
  try {
    var toks = avdbTitleTokens(params);
    if (toks.length < 2) return [];
    var q = toks.join(" ");
    var hits = await search({ keyword: q, page: 1 });
    var best = null;
    var bestScore = 0;
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk = String(it.link || it.id || "");
      var tt = String(it.title || "").toLowerCase();
      if (!lk || !tt) continue;
      if (lk.indexOf("/empty") >= 0 || tt.indexOf("not found") >= 0 || tt.indexOf("没有找到") >= 0) continue;
      var sc = 0;
      for (var t = 0; t < toks.length; t++) { if (tt.indexOf(toks[t]) >= 0) sc++; }
      if (sc >= 2 && sc > bestScore) { bestScore = sc; best = lk; }
    }
    if (!best) return [];
    var rows = [];
    try {
      var rr = await loadResourceOrig({ link: best });
      if (rr && rr.length) rows = rr;
    } catch (e2) {}
    if (!rows.length) {
      try {
        var dd = await loadDetail(best);
        rows = avdbRowsFromDetail(dd);
      } catch (e3) {}
    }
    rows.sort(function (a, b) { return avdbQualityOf(b.name) - avdbQualityOf(a.name); });
    return rows;
  } catch (e) { return []; }
}

async function loadResource(params) {
  var rows = await loadResourceWrap(params);
  if (rows && rows.length) return rows;
  try {
    var rawLink = avdbLinkOf(params);
    if (avdbIsBareForeignStream(rawLink)) {
      var o = await loadResourceOrig(params);
      if (o && o.length) return o;
    }
  } catch (e) {}
  return rows || [];
}

async function loadResourceOrig(params) {
  params = unwrapParams(params);
  try {
    var link = params.link || params.url || params.id || "";
    var vodId = vidFromLink(link);
    if (!vodId) return [];
    var item = await fetchItem(vodId);
    if (!item) return [];
    var eps = episodesOf(item);
    var out = [];
    var i;
    for (i = 0; i < eps.length; i++) {
      out.push({
        name: eps[i].title,
        url: eps[i].src,
        playerType: "system",
        customHeaders: { "User-Agent": UA, "Referer": BASE + "/watch.html" }
      });
    }
    return out;
  } catch (e) {
    return [];
  }
}
