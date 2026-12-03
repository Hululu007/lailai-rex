// POPJAV for REX (lai_popjav v1.0.0)
// 站点：https://popjav.in（WordPress 站）。
// 详情页内联 Dean Edwards packer 解出 3 路嵌页
// （vsembed / minochinos / streamtape），详情时把嵌页解析成真地址。
// 2026-11-28 实测：详情 cawb075 解包出
// vsembed.com/rc7iw、minochinos.com/v/70xwh0lvdnof、streamtape.com/e/0Wk3Y9jwK4UDxP；
// streamtape 嵌页 200 含 get_video 直链（IP 绑定、约 28h 有效）；
// minochinos 嵌页解包出 VidHide 系 hls2/hls3（hls2 带 asn 令牌、hls3 无令牌）；
// vsembed 是 SPA（JS bundle 动态取流），静态解析不到，跳过。
// 分类：censored / uncensored / amature / fc2ppv + tags 标签（筛选卡片，
// 含 モザイク除去/無修正流出/javplayer-モザイク破壊 三个 LTX 相关标签）；
// 搜索 /?s=。封面 pics.dmm.co.jp 直链。
// 播放：详情时解析嵌页出真地址（streamtape 直链 mp4、minochinos 按 master
// 档位出 m3u8）；有几档出几档，解析失败的线路直接省略、不留空集。
// 写法：照 lai_javtubs 1.0.5 的 REX 规矩（纯 function + 字符串拼接，
// 不用箭头函数/模板字面量/Buffer/setTimeout；Widget.http.get 取数）。

WidgetMetadata = {
  id: "lai_popjav",
  title: "POPJAV",
  description: "POPJAV（popjav.in）：JAV 在线看，有碼/無碼/素人/FC2 + 31 个标签筛选，详情解析 streamtape 直链与 minochinos 多档 m3u8（有几档出几档）",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  site: "https://popjav.in",
  detailCacheDuration: 180,
  modules: [
    { title: "无码流出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tags/%e7%84%a1%e4%bf%ae%e6%ad%a3%e6%b5%81%e5%87%ba" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "减码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tags/%e3%83%a2%e3%82%b6%e3%82%a4%e3%82%af%e9%99%a4%e5%8e%bb" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "LTX", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tags/javplayer-%e3%83%a2%e3%82%b6%e3%82%a4%e3%82%af%e7%a0%b4%e5%a3%8a" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tags/%e5%b7%a8%e5%b0%bb" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tags/%e5%b7%a8%e4%b9%b3" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "有碼", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "censored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "無碼", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "amature" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "FC2", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "fc2ppv" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "VR", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "vr" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人气", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "popularity" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "趋势", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "trend" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "标签", functionName: "loadTagIndex", cacheDuration: 3600, params: [ { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "制作商", functionName: "loadStudioIndex", cacheDuration: 3600, params: [ { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "演员", functionName: "loadModelIndex", cacheDuration: 3600, params: [ { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "系列", functionName: "loadSeriesIndex", cacheDuration: 3600, params: [ { name: "page", title: "页码", type: "page", value: "1" } ] },
    {
      id: "loadResource",
      title: "POPJAV 播放源",
      description: "播放时实时解析播放地址",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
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

var BASE = "https://popjav.in";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var TAG_DEFAULT = "tags/%e3%83%a2%e3%82%b6%e3%82%a4%e3%82%af%e9%99%a4%e5%8e%bb";

function t(v) {
  return String(v == null ? "" : v).trim();
}

function decodeEntities(s) {
  var out = String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
  out = out.replace(/&#x([0-9a-fA-F]+);/g, function (a, h) {
    try { return String.fromCharCode(parseInt(h, 16)); } catch (e) { return a; }
  });
  out = out.replace(/&#(\d+);/g, function (a, d) {
    try { return String.fromCharCode(parseInt(d, 10)); } catch (e) { return a; }
  });
  return out;
}

function httpStatus(res) {
  if (!res) return 0;
  if (typeof res.statusCode === "number") return res.statusCode;
  if (typeof res.status === "number") return res.status;
  return 0;
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || BASE + "/"
  };
}

function playHeaders() {
  return { "User-Agent": UA, "Referer": BASE + "/" };
}

function locOf(res) {
  try {
    var h = (res && res.headers) || {};
    return h.location || h.Location || "";
  } catch (e) { return ""; }
}
async function fetchText(url, referer, timeoutMs) {
  try {
    var cur = url;
    for (var hop = 0; hop < 4; hop++) {
      var res = await Widget.http.get(cur, { headers: pageHeaders(referer), timeout: timeoutMs || 20000 });
      if (!res) return "";
      var loc = locOf(res);
      var st = httpStatus(res);
      if (loc && (st === 301 || st === 302 || st === 303 || st === 307 || st === 308 || (res.data == null || String(res.data).length < 200))) {
        cur = /^https?:\/\//i.test(loc) ? loc : (function () { var om = String(cur).match(/^(https?:\/\/[^\/]+)/); return om ? om[1] + (loc.charAt(0) === "/" ? loc : "/" + loc) : loc; })();
        continue;
      }
      if (res.data == null) return "";
      return String(res.data);
    }
    return "";
  } catch (e) {
    return "";
  }
}

async function fetchText200(url, referer, timeoutMs) {
  try {
    var res = await Widget.http.get(url, { headers: pageHeaders(referer), timeout: timeoutMs || 20000 });
    if (!res || httpStatus(res) !== 200 || res.data == null) return "";
    return String(res.data);
  } catch (e) {
    return "";
  }
}

function absUrl(u) {
  u = t(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return BASE + u;
  return BASE + "/" + u;
}
// DMM 封面原图 ~190KB/张，整页 24 张在手机上加载慢/失败：走 wp photon 缩到 400 宽（实测 50KB）
function shrinkCover(u) {
  if (!u) return u;
  var m = String(u).match(/^https?:\/\/(pics\.dmm\.co\.jp)\/(.+)$/i);
  if (m) return "https://i0.wp.com/" + m[1] + "/" + m[2] + "?w=400";
  return u;
}

// 列表：<a href="/<分区>/pp-<code>/"> 包着 .post-list-image，
// 封面 pics.dmm.co.jp，标题在 <span>，时长 .post-list-duration。
function parseCards(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<a\b([^>]*)>([\s\S]*?)<\/a>/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var attrs = m[1];
    var blk = m[2];
    var hm = attrs.match(/href="([^"]*\/pp-[^"\/]+\/?)"/);
    if (!hm) continue;
    var link = absUrl(hm[1]);
    if (seen[link]) continue;
    seen[link] = true;
    var title = "";
    var sm = blk.match(/<span[^>]*>([^<]+)<\/span>/);
    if (sm) title = sm[1];
    if (!title) {
      var am = blk.match(/<img[^>]+alt="([^"]*)"/);
      if (am) title = am[1];
    }
    title = decodeEntities(title).trim();
    if (!title) continue;
    var cover = "";
    var im = blk.match(/<img[^>]+src="([^"]+)"/);
    if (im) cover = shrinkCover(absUrl(im[1]));
    var dur = "";
    var dm = blk.match(/post-list-duration[^>]*>([^<]*)</);
    if (dm) dur = decodeEntities(dm[1]).trim();
    var date = "";
    var tm = blk.match(/post-list-time[^>]*>([^<]*)</);
    if (tm) date = decodeEntities(tm[1]).trim();
    var remarks = "";
    if (dur) remarks = dur;
    if (date) remarks = remarks ? remarks + " " + date : date;
    out.push({
      id: link,
      type: "url",
      title: title,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: link,
      description: remarks,
      mediaType: "movie"
    });
  }
  return out;
}

function listUrl(path, page) {
  var slug = String(path || "censored").replace(/^\/+/, "").replace(/\/+$/, "");
  var base = BASE + "/" + slug + "/";
  if (page > 1) return base + "page/" + page + "/";
  return base;
}

var pjTaxCache = { ts: 0, tags: null, studios: null, models: null, series: null };
function pjTaxPairs(html, dim) {
  var out = [];
  var seen = {};
  var re = new RegExp('href="[^"]*/' + dim + '/([^"/]+)/"[^>]*>([^<]{1,60})<', "gi");
  var m;
  while ((m = re.exec(html || "")) !== null) {
    var enc = m[1].toLowerCase();
    var name = t(String(m[2]).replace(/<[^>]+>/g, " "));
    if (!enc || !name || seen[enc]) continue;
    seen[enc] = 1;
    out.push({ slug: enc, name: name });
    if (out.length >= 600) break;
  }
  return out;
}
async function pjLoadTaxonomy() {
  if (pjTaxCache.tags && Date.now() - pjTaxCache.ts < 30 * 60 * 1000) return pjTaxCache;
  var dims = ["tags", "studios", "models", "series"];
  for (var i = 0; i < dims.length; i++) {
    try {
      var html = await fetchText(BASE + "/" + dims[i] + "/");
      var pairs = pjTaxPairs(html, dims[i]);
      if (pairs.length) pjTaxCache[dims[i]] = pairs;
    } catch (e) { /* 回落 */ }
  }
  pjTaxCache.ts = Date.now();
  return pjTaxCache;
}
function pjTaxCard(dim, x) {
  var token = dim + ":" + x.slug;
  return { id: token, type: "url", mediaType: "movie", title: x.name, name: x.name, link: token, posterPath: "", coverUrl: "", backdropPath: "", remark: "", description: "" };
}
async function pjIndex(dim, params) {
  var pg = Math.max(1, parseInt(params && params.page, 10) || 1);
  var tax = await pjLoadTaxonomy();
  var arr = tax[dim] || [];
  return arr.slice((pg - 1) * 60, pg * 60).map(function (x) { return pjTaxCard(dim, x); });
}
async function loadTagIndex(p) { return pjIndex("tags", p); }
async function loadStudioIndex(p) { return pjIndex("studios", p); }
async function loadModelIndex(p) { return pjIndex("models", p); }
async function loadSeriesIndex(p) { return pjIndex("series", p); }
async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var token = String(params.peopleId || params.genreId || params.url || params.link || params.id || "");
  var tm = token.match(/^(tags|studios|models|series):(.+)$/);
  if (tm) {
    var tpath = tm[1] + "/" + tm[2];
    try {
      var thtml = await fetchText(BASE + "/" + tpath + "/" + (page > 1 ? "?page=" + page : ""));
      var tlist = parseCards(thtml);
      return tlist.length ? tlist : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
    } catch (e) {
      return [{ id: "err", type: "url", title: "载入失败" }];
    }
  }
  var path = String(params.path || params.cat || "censored");
  // 标签维：选中卡片取卡片地址，未选默认 TAG_DEFAULT
  var tag = t(params.tag || "");
  if (path === "tags") path = tag && tag.indexOf("tags/") === 0 ? tag : TAG_DEFAULT;
  try {
    var html = await fetchText(listUrl(path, page));
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "载入失败: " + msg.slice(0, 50), description: msg }];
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
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  try {
    var q = encodeURIComponent(wd);
    var url = BASE + "/?s=" + q + (page > 1 ? "&page=" + page : "");
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg }];
  }
}

// ---------- 播放链 ----------
// VidHide embed 页内 packed JS 解包（Dean Edwards packer，纯字符串替换，
// 不用 eval；解包失败回 ""，调用方走 embed 回落）。
// 注意：payload 内含单引号串（如 '28',），直接找第一个 "'," 会截断；
// 须逐个候选校验其后是 "<数字>,<数字>,'" 的参数形才算真正的 payload 尾。
// （javtubs 1.0.5 同款，已证实能解 VidHide/minochinos 嵌页；
// 本站详情页的 packer 是变体，会出词汤——详情嵌页改走 k 表直取，不用它。）
function unpackPacked(html) {
  var s = String(html || "");
  var i = s.indexOf("eval(function(p,a,c,k,e,d){");
  if (i < 0) return "";
  var j = s.indexOf("}('", i);
  if (j < 0) return "";
  var pStart = j + 3;
  var k1 = -1;
  var a = 0;
  var c0 = 0;
  var kStr = "";
  var pos = pStart;
  while (true) {
    var q = s.indexOf("',", pos);
    if (q < 0) return "";
    var rest = s.slice(q + 2);
    var m = rest.match(/^(\d+),(\d+),'/);
    if (m) {
      k1 = q;
      a = parseInt(m[1], 10);
      c0 = parseInt(m[2], 10);
      kStr = rest.slice(m[0].length);
      break;
    }
    pos = q + 2;
  }
  var p = s.slice(pStart, k1);
  var kEnd = kStr.indexOf("'.split('|')");
  if (kEnd < 0) return "";
  var k = kStr.slice(0, kEnd).split("|");
  var out = p;
  var c = c0;
  while (c--) {
    if (k[c]) out = out.replace(new RegExp("\\b" + c.toString(a) + "\\b", "g"), k[c]);
  }
  if (out.indexOf("hls2") < 0 && out.indexOf("jwplayer") < 0) return "";
  return out;
}

// master 地址提取（容忍写法）：hls2（冒号前后可有空白）→ jwplayer file
// （含 master.m3u8）。解包文本里 hls2 可能是相对地址；反斜杠转义要还原；
// 相对地址按嵌页 origin 补全。必须是播单地址（含 .m3u8）才认。
function masterFromUnpacked(up, embed) {
  var u = "";
  var m = up.match(/"hls2"\s*:\s*"([^"]+)"/);
  if (m) u = m[1];
  if (!u) {
    m = up.match(/"file"\s*:\s*"([^"]*master\.m3u8[^"]*)"/);
    if (m) u = m[1];
  }
  if (!u) return "";
  u = u.replace(/\\\//g, "/").replace(/\\u0026/g, "&").replace(/\\"/g, '"');
  var out = "";
  if (/^https?:\/\//i.test(u)) out = u;
  else if (u.charAt(0) === "/") {
    var om = String(embed || "").match(/^(https?:\/\/[^\/]+)/);
    out = om ? om[1] + u : "";
  } else out = u;
  if (!out || out.indexOf(".m3u8") < 0) return "";
  return out;
}

// 从详情页解出嵌页地址：嵌页 id 藏在 Dean Edwards packer 的词表（k 表）里，
// 形态为 |id|hostname|（2026-11-29 两部实测：sqte737 与 cawb075 均验通，
// cawb075 的三组 id 与猫源 11-28 记录完全一致）。
// 词表顺序固定为 [streamtape_id, streamtape, minochinos_id, minochinos,
// vsembed_id, vsembed]，即每个 hostname 前一个词就是它的 id。
// 嵌页 URL：streamtape.com/e/{id}、minochinos.com/v/{id}、vsembed.com/{id}。
// 注意：本站 packer 是变体，标准解包会出词汤，不要用 unpack 找 iframe。
function extractEmbeds(html) {
  var out = [];
  if (!html) return out;
  var seen = {};
  var hosts = [
    { host: "streamtape", prefix: "https://streamtape.com/e/" },
    { host: "minochinos", prefix: "https://minochinos.com/v/" },
    { host: "vsembed", prefix: "https://vsembed.com/" }
  ];
  for (var i = 0; i < hosts.length; i++) {
    var h = hosts[i];
    var re = new RegExp("\\|([A-Za-z0-9]+)\\|" + h.host + "\\|");
    var m = String(html).match(re);
    if (m && m[1]) {
      var u = h.prefix + m[1];
      if (!seen[u]) { seen[u] = true; out.push(u); }
    }
  }
  // 兜底：详情页里直接出现的嵌页 iframe（若站方改回直嵌形态）
  if (!out.length) {
    var up = unpackPacked(html);
    var src = up || html;
    var re2 = /<iframe[^>]+src="(https?:\/\/[^"]+)"/g;
    var m2;
    while ((m2 = re2.exec(src)) !== null) {
      var u2 = m2[1];
      if (/whitetrafsa|ad-nex|googletagmanager/i.test(u2)) continue;
      if (seen[u2]) continue;
      seen[u2] = true;
      out.push(u2);
    }
  }
  return out;
}

// streamtape 嵌页 -> 直链 mp4：嵌页含 get_video?id=&expires=&ip=&token=。
// token 后紧跟 </div> 等 HTML，取值时要排除 < >。
async function resolveStreamtape(embedUrl) {
  try {
    var html = await fetchText(embedUrl, undefined, 5000);
    if (!html) return "";
    var m = html.match(/get_video\?id=[^"'&<>\s]+&expires=\d+&ip=[^"'&<>\s]+&token=[^"'&<>\s]+/);
    if (!m) return "";
    return "https://streamtape.com/" + m[0];
  } catch (e) {
    return "";
  }
}

// minochinos（VidHide 系）嵌页 -> m3u8：解包取 links.hls2（真 m3u8，
// asn 令牌绑取页 IP——模块在设备上取页，与播放器同 IP）优先，hls3 兜底。
function absCand(u, embedUrl) {
  u = String(u || "").replace(/\\\//g, "/").replace(/\\u0026/g, "&").replace(/\\"/g, '"');
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  var idm = String(embedUrl || "").match(/\/v\/([A-Za-z0-9]+)/);
  var finalEmbed = idm ? "https://callistanise.com/v/" + idm[1] : embedUrl;
  if (u.charAt(0) === "/") return "https://callistanise.com" + u;
  var om = String(finalEmbed || "").match(/^(https?:\/\/[^\/]+)/);
  return om ? om[1] + "/" + u : u;
}
async function resolveMinochinos(embedUrl) {
  try {
    var idm0 = String(embedUrl || "").match(/\/v\/([A-Za-z0-9]+)/);
    var html = idm0 ? await fetchText("https://callistanise.com/v/" + idm0[1], undefined, 5000) : "";
    if (!html) html = await fetchText(embedUrl, undefined, 5000);
    if (!html) return null;
    var up = unpackPacked(html);
    if (!up) return null;
    var idm = String(embedUrl || "").match(/\/v\/([A-Za-z0-9]+)/);
    var finalEmbed = idm ? "https://callistanise.com/v/" + idm[1] : embedUrl;
    var cands = [];
    function add(u) { var a = absCand(u, embedUrl); if (a && cands.indexOf(a) < 0) cands.push(a); }
    var m3 = up.match(/"hls3"\s*:\s*"([^"]+)"/);
    if (m3) add(m3[1]);
    var m4 = up.match(/"hls4"\s*:\s*"([^"]+)"/);
    if (m4) add(m4[1]);
    var m2 = up.match(/"hls2"\s*:\s*"([^"]+)"/);
    if (m2) add(m2[1]);
    if (!cands.length) {
      var mf = up.match(/"file"\s*:\s*"([^"]*(?:master\.m3u8|master\.txt)[^"]*)"/);
      if (mf) add(mf[1]);
    }
    if (!cands.length) {
      var anyM = up.match(/https?:\/\/[^\s"']+(?:master\.m3u8|master\.txt)[^\s"']*/);
      if (anyM) add(anyM[0]);
    }
    if (!cands.length) return null;
    return { cands: cands, finalEmbed: finalEmbed };
  } catch (e) {
    return null;
  }
}

function hostOf(u) {
  var m = String(u || "").match(/^https?:\/\/([^\/:?#]+)/i);
  return m ? m[1].toLowerCase() : "";
}

function labelOf(h) {
  if (h >= 1080) return "1080p";
  if (h >= 720) return "720p";
  if (h >= 480) return "480p";
  if (h > 0) return h + "p";
  return "自适应";
}

function originOfP(url) {
  var m = String(url || "").match(/^(https?:\/\/[^\/]+)/i);
  return m ? m[1] : "";
}

function parseMasterVariants(mt, masterUrl) {
  var vars = [];
  if (!mt || mt.indexOf("#EXTM3U") < 0) return vars;
  var lines = String(mt).split("\n");
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (line.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    var rm = line.match(/RESOLUTION=(\d+)x(\d+)/);
    var h = rm ? parseInt(rm[2], 10) || 0 : 0;
    var uri = "";
    for (var j = i + 1; j < lines.length; j++) {
      var u2 = lines[j].trim();
      if (!u2) continue;
      if (u2.charAt(0) === "#") continue;
      uri = u2;
      break;
    }
    if (!uri) continue;
    vars.push({ label: labelOf(h), url: resolveVariantUrl(masterUrl, uri), h: h });
  }
  vars.sort(function (a, b) { return b.h - a.h; });
  var seen = {};
  var dedup = [];
  for (var k = 0; k < vars.length; k++) {
    if (seen[vars[k].label]) continue;
    seen[vars[k].label] = true;
    dedup.push(vars[k]);
  }
  return dedup;
}

function resolveVariantUrl(masterUrl, uri) {
  if (/^https?:\/\//i.test(uri)) return uri;
  var om = String(masterUrl || "").match(/^(https?:\/\/[^\/]+)/);
  if (uri.charAt(0) === "/") return om ? om[1] + uri : uri;
  var dir = String(masterUrl || "").replace(/[^\/]*$/, "");
  return dir + uri;
}


// vsembed 嵌页 -> 直链 mp4：/api/download/tiers?s={id} 列档位，
// /api/download/get?s={id}&t={tier} 回签名 mp4 地址（IP 绑定，设备侧现铸）。

// VS 现铸：get 签名地址 -> 手动跟跳（cookie jar）到最终地址 -> Range 探活
async function vsHop(url, cookie, range) {
  var hd = { "User-Agent": UA, "Referer": "https://vsembed.com/", "Accept": "*/*" };
  if (cookie) hd["Cookie"] = cookie;
  if (range) hd["Range"] = range;
  var res = await Widget.http.get(url, { headers: hd, timeout: 15000 });
  if (!res) return { status: 0, data: "", location: "", cookie: cookie || "" };
  var rh = res.headers || {};
  var sc = rh["set-cookie"] || rh["Set-Cookie"] || "";
  var ck = (Array.isArray(sc) ? sc : [sc]).map(function (x) { return String(x).split(";")[0]; }).filter(Boolean).join("; ");
  return { status: res.status || 0, data: res.data != null ? String(res.data) : "", location: rh.location || rh.Location || "", cookie: ck || cookie || "", ctype: rh["content-type"] || rh["Content-Type"] || "" };
}
var VS_STAGE = "";
function vsIsMp4(data, ctype) {
  var d = String(data || "");
  if (d.length >= 12 && d.substring(4, 8) === "ftyp") return true;
  if (/video\//i.test(String(ctype || "")) && d.charAt(0) !== "<") return true;
  return false;
}
async function vsFollowMp4(url, cookie) {
  var cur = url;
  var ck = cookie || "";
  for (var hop = 0; hop < 6; hop++) {
    var r = await vsHop(cur, ck, "bytes=0-1023");
    ck = r.cookie;
    if (r.status >= 300 && r.status < 400 && r.location) {
      try { cur = new URL(r.location, cur).href; } catch (e) { return ""; }
      continue;
    }
    if ((r.status === 200 || r.status === 206) && vsIsMp4(r.data, r.ctype)) return cur;
    var txt = String(r.data || "");
    if (txt.charAt(0) === "<") {
      var cand = txt.match(/(?:href|src)="([^"]+(?:\.mp4[^"]*|\/download\/[^"]*|token=[^"]*))"/i) || txt.match(/content="0;url=([^"]+)"/i);
      if (cand) {
        try { cur = new URL(cand[1].replace(/&amp;/g, "&"), cur).href; } catch (e) { return ""; }
        continue;
      }
    }
    return "";
  }
  return "";
}
async function vsMintFinal(code, tier, embedUrl) {
  var embed = embedUrl || ("https://vsembed.com/" + code);
  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var cookie = "";
      try { var w1 = await vsHop(embed, "", ""); cookie = w1.cookie; } catch (e) { /* 继续 */ }
      try { var w2 = await vsHop("https://vsembed.com/api/stream?s=" + code + "&ld=1", cookie, ""); cookie = w2.cookie; } catch (e) { /* 继续 */ }
      var g = await vsHop("https://vsembed.com/api/download/get?s=" + code + "&t=" + encodeURIComponent(tier), cookie, "");
      cookie = g.cookie;
      if (g.status === 403) VS_STAGE = "GET_403";
      var hm = g.data && g.data.match(/href="([^"]+)"/);
      if (!hm) { if (!VS_STAGE) VS_STAGE = "GET_NOHREF"; continue; }
      var fin = await vsFollowMp4(hm[1].replace(/&amp;/g, "&"), cookie);
      if (fin) { VS_STAGE = "OK"; return fin; }
      VS_STAGE = "FOLLOW_FAIL";
    } catch (e) { /* 重铸一轮 */ }
  }
  return "";
}
async function resolveVsembed(embedUrl) {
  try {
    var m = String(embedUrl).match(/vsembed\.com\/([A-Za-z0-9]+)/i);
    if (!m) return [];
    var code = m[1];
    var tiers = ["1080p", "720p"];
    try {
      var tj = await fetchText("https://vsembed.com/api/download/tiers?s=" + code, embedUrl, 4000);
      var j = JSON.parse(tj);
      var arr = (j && j.data && j.data.tiers) || [];
      if (arr.length) {
        tiers = [];
        for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].file) tiers.push(String(arr[i].file));
      }
    } catch (e) {}
    // 只留 1080/720（用户令删 540）；铸后手动跟跳到最终 CDN 地址并探活
    tiers = tiers.filter(function (x) { return x === "1080p" || x === "720p"; });
    if (!tiers.length) tiers = ["1080p", "720p"];
    var got = [];
    for (var ji = 0; ji < tiers.length; ji++) {
      var fin = await vsMintFinal(code, tiers[ji], embedUrl);
      if (fin) got.push({ label: "VS " + tiers[ji].replace("p", "P"), url: fin, headers: { "User-Agent": UA, "Referer": embedUrl, "Origin": "https://vsembed.com" } });
    }
    if (!got.length) {
      // 铸造失败兜底：站内播放行（App 内置浏览器打开嵌页播）
      got.push({ label: "VS·站内播放", url: embedUrl, playerType: "app", headers: { "User-Agent": UA, "Referer": "https://popjav.in/" } });
    }
    return got;
  } catch (e) { return []; }
}

async function resolveEmbed(embedUrl) {
  var host = hostOf(embedUrl);
  try {
    if (/streamtape\.com/i.test(host)) return []; // Streamtape 线已按用户令删除
    if (/vsembed\.com/i.test(host)) {
      return await resolveVsembed(embedUrl);
    }
    if (/minochinos\.com/i.test(host)) {
      var got = await resolveMinochinos(embedUrl);
      if (!got) return [];
      var hdrs = { "User-Agent": UA, "Referer": got.finalEmbed || embedUrl, "Origin": originOfP(got.finalEmbed || embedUrl) };
      var cands = got.cands || [];
      var candTexts = cands.length ? [await fetchText(cands[0], got.finalEmbed || embedUrl, 5000)] : [];
      for (var ci = 0; ci < candTexts.length; ci++) {
        var mu = cands[ci];
        var text = candTexts[ci];
        if (text && text.indexOf("#EXTM3U") >= 0) {
          var variants = parseMasterVariants(text, mu);
          if (variants.length) {
            var out = [];
            for (var i = 0; i < variants.length; i++) {
              out.push({ label: "Minochinos " + variants[i].label.replace("p", "P"), url: variants[i].url, headers: hdrs });
            }
            return out;
          }
          return [{ label: "Minochinos", url: mu, headers: hdrs }];
        }
      }
      return [{ label: "Minochinos", url: cands[0], headers: hdrs }];
    }
  } catch (e) {}
  return [];
}

// 线路排序：能播的 Minochinos 档位线在前（1080p 优先），Streamtape 在后；不删任何线路。
function sortLines(lines) {
  function rank(l) {
    var lab = String((l && l.label) || "");
    if (/^Minochinos/i.test(lab)) {
      var m = lab.match(/(\d+)\s*P/i);
      return m ? -parseInt(m[1], 10) : -10000;
    }
    if (/^VS /i.test(lab)) { var vm = lab.match(/(\d+)\s*P/i); return 5000 - (vm ? parseInt(vm[1], 10) : 0); }
    if (/^Streamtape/i.test(lab)) return 10000;
    return 20000;
  }
  lines.sort(function (a, b) { return rank(a) - rank(b); });
  return lines;
}

// 详情页 -> [{label, url}]；解析失败的线路直接省略。

// 并发限流：嵌页全并行会瞬间开出大量连接，手机 VPN 易被打爆掉线；限 3 路。
async function poolMap(items, limit, fn) {
  var out = new Array(items.length);
  var i = 0;
  async function worker() {
    while (i < items.length) {
      var k = i++;
      try { out[k] = await fn(items[k]); } catch (e) { out[k] = []; }
    }
  }
  var n = Math.max(1, Math.min(limit, items.length));
  var ws = [];
  for (var w = 0; w < n; w++) ws.push(worker());
  await Promise.all(ws);
  return out;
}
var POPJAV_RELAY = "https://f4-sess-acme-a76e1.vercel.app/api/popjav";
async function relayJson(url, timeoutMs) {
  try {
    var res = await Widget.http.get(url, { headers: { "User-Agent": UA, "Accept": "application/json" }, timeout: timeoutMs || 8000 });
    var raw = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
// 嵌页解析走中转（手机只发 1-2 个串行请求，不再直连 vsembed/callistanise/streamtape，
// 避免详情打开瞬间多连接打挂用户 VPN）；中转失败才回落设备侧直解。
async function resolveEmbedRelay(embedUrl) {
  var host = hostOf(embedUrl);
  try {
    if (/vsembed\.com/i.test(host)) {
      // vsembed 下载接口拦机房出口：VS 腿留手机侧串行铸造（见 resolveVsembed）
      return null;
    }
    if (/minochinos\.com/i.test(host)) {
      var m2 = String(embedUrl).match(/\/v\/([A-Za-z0-9]+)/);
      if (!m2) return null;
      var j2 = await relayJson(POPJAV_RELAY + "?mode=mino&v=" + m2[1], 10000);
      if (!j2 || !j2.ok || !j2.lines || !j2.lines.length) return null;
      return j2.lines.map(function (ln) {
        return { label: ln.label, url: ln.url, headers: ln.headers || { "User-Agent": UA, "Referer": embedUrl } };
      });
    }
    if (/streamtape\.com/i.test(host)) return [];
  } catch (e) { return null; }
  return null;
}
async function resolveDetail(durl, htmlOpt) {
  var lines = [];
  try {
    var html = htmlOpt || await fetchText(durl, undefined, 8000);
    if (!html) return lines;
    var embeds = extractEmbeds(html);
    for (var i = 0; i < embeds.length && i < 8; i++) {
      var rows = await resolveEmbedRelay(embeds[i]);
      if (!rows || !rows.length) rows = await resolveEmbed(embeds[i]).catch(function () { return []; });
      for (var j = 0; j < (rows || []).length; j++) lines.push(rows[j]);
    }
  } catch (e) {}
  return sortLines(lines);
}

function unwrapLink(arg) {
  if (arg == null) return "";
  if (typeof arg === "string") return arg;
  if (typeof arg === "object") {
    return arg.link || arg.url || arg.id || "";
  }
  return String(arg);
}

function durlOf(link) {
  var s = t(unwrapLink(link));
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.charAt(0) === "/") return BASE + s;
  return BASE + "/" + s;
}

async function loadDetail(link) {
  try {
    var durl = durlOf(link);
    var at0 = durl.indexOf("@@");
    if (at0 > 0) durl = durl.slice(0, at0);
    var html = await fetchText(durl, undefined, 8000);
    if (!html) {
      return { id: durl, type: "url", title: "加载失败", description: "详情页拉取失败", link: durl };
    }
    var name = "";
    var h1 = html.match(/<h1[^>]*>([^<]*)</);
    if (h1) name = decodeEntities(h1[1]).trim();
    if (!name) {
      var tm = html.match(/<title>([^<]*)<\/title>/);
      name = tm ? decodeEntities(tm[1]).trim() : durl;
    }
    var pic = "";
    var pm = html.match(/<meta property="og:image" content="([^"]*)"/);
    if (pm) pic = absUrl(pm[1]);
    var desc = "";
    var cm = html.match(/id="post-content"[^>]*>([\s\S]{0,2000}?)<\/div>/);
    if (cm) desc = decodeEntities(cm[1].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")).trim().slice(0, 300);
    var lines = await resolveDetail(durl, html);
    var sEps = [];
    var items = [];
    for (var i = 0; i < lines.length; i++) {
      var lab = lines[i].label;
      var u = lines[i].url;
      sEps.push({ title: lab, videoUrl: u, episodeNumber: i + 1 });
      items.push({ id: durl + "@@" + lab, type: "url", title: name + " " + lab, name: lab, mediaType: "movie", seasonNumber: 1, episodeNumber: i + 1, videoUrl: u, link: durl, posterPath: pic, coverUrl: pic, playerType: "system", customHeaders: lines[i].headers || playHeaders() });
    }
    if (!items.length) {
      // 嵌页全解析失败：站内嗅探回落（videoUrl 为详情页，app 行），绝不留空集
      sEps.push({ title: "站内播放", videoUrl: durl, episodeNumber: 1 });
      items.push({ id: durl, type: "url", title: name + " 站内播放", name: "站内播放", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, videoUrl: durl, link: durl, posterPath: pic, coverUrl: pic, playerType: "app" });
    }
    return {
      id: durl,
      type: "detail",
      title: name,
      link: durl,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      description: (VS_STAGE ? ("VS诊断:" + VS_STAGE + "\n") : "") + desc,
      customHeaders: playHeaders(),
      episodes: [{ name: "播放", id: durl, link: durl }],
      seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }],
      episodeItems: items
    };
  } catch (e) {
    return { id: String(unwrapLink(link) || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// 播放源解析（stream 模块，回落用）：点播时新鲜重解，取不到档位时给
// 站内嗅探行；全程 try/catch，永不抛错、永不回 []。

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
    var exact = [];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["popjav.in"];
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
    var _hn = ["HOST", "BASE", "SITE", "JN_HOST", "HOST_URL", "BASE_URL", "SITE_URL", "DOMAIN", "ORIGIN", "SITE_HOST", "MAIN_URL", "WEB_HOST", "API_HOST", "HOSTNAME"];
    for (var _hi = 0; _hi < _hn.length; _hi++) {
      try {
        var _hv = eval("typeof " + _hn[_hi] + ' !== "undefined" ? ' + _hn[_hi] + " : ''");
        if (_hv && String(_hv).indexOf("http") === 0) { host = String(_hv); break; }
      } catch (e2) {}
    }
  } catch (e) {}
  if (!host) {
    // 认不出自家域名时：AVDB/API 链接一律当外站
    if (/avdb/i.test(raw)) return false;
    return true;
  }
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
      var _lk0 = String(it.link || it.id || "");
      var _tt0 = String(it.title || "");
      if (_lk0.indexOf("/empty") >= 0 || _tt0.indexOf("没有找到") >= 0 || _tt0.indexOf("没有相关") >= 0 || _tt0.toLowerCase().indexOf("not found") >= 0) continue;
      var lk = String(it.link || it.id || "");
      var tt = String(it.title || "") + " " + lk;
      var cc = subExtractCode(tt).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
      if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
    }
    if (!target) return [];
    var rows = [];
    try {
      var rr = await loadResourceOrig({ link: target });
      if (rr && rr.length) rows = rr;
    } catch (e2) {}
    if (!rows.length) {
      try {
        var dd = await loadDetail(target);
        rows = avdbRowsFromDetail(dd);
      } catch (e3) {}
    }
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
  params = params || {};
  var durl = "";
  try {
    var raw = "";
    if (params && typeof params.id === "string" && params.id.indexOf("@@") >= 0) {
      raw = params.id;
    } else {
      raw = unwrapLink(params);
    }
    var want = "";
    durl = durlOf(raw);
    var at = durl.indexOf("@@");
    if (at > 0) { want = durl.slice(at + 2); durl = durl.slice(0, at); }
    var lines = await resolveDetail(durl);
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      if (want && lines[i].label !== want) continue;
      out.push({ name: lines[i].label, url: lines[i].url, playerType: "system", customHeaders: lines[i].headers || playHeaders() });
    }
    if (out.length) return out;
    if (lines.length) return [{ name: lines[0].label, url: lines[0].url, playerType: "system", customHeaders: lines[0].headers || playHeaders() }];
    return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
  } catch (e) {
    if (durl) return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
    return [];
  }
}
