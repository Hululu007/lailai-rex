// v1.0.8：AVDB 样式详情：演员只取 JSON-LD actor 数组 + actress-swiper-link（/actor/list、/keywords/actress、/9gc2w7 导航一律排除）；分类只取 /keywords/movie/<名> 链接（/menu/* 导航排除，TAX_GENRE_RE 去掉 menu）；点按直接取演员/分类页（均已对真站页实测：演员页 20 条、分类页 32 条、搜索页 40 条）；genreItems 补 link；详情挂 data-photo-url 剧照（backdropPaths，上限 8）；补 loadList peopleId/genreId 与 loadDetail 裸名派发（裸名走搜索，演员 uuid 无法从名字构造）
// v1.0.7：AVDB 样式详情：peoples/genreItems + 点按路由
// JavRate for REX (lai_javrate v1.0.6)
// v1.0.6（2026-11-21，试探）：搜索源列表不收录 JavRate，模块侧声明与可见的 YesPorn 逐字相同，
// 原因不明；照 Pornhub/NJAV/JavTubs 的双声明写法补一个顶层 search 键，其余一字未动。
// v1.0.5（2026-11-09，基于 1.0.4；紧急回退修复）：1.0.4 越修越坏——详情不出选单且播不了
// （UMAN-017）。根因：1.0.4 照「link 只带 token、不带 videoUrl」写 seasons/episodeItems，
// 但 App 渲染的正是 my-rex 那套：seasons 里是 episodes（每集带 videoUrl）、episodeItems
// 每项带 videoUrl；REX 的 episodes 数组本身不被渲染。1.0.4 的 seasons 误用 episodeItems
// 键、episodeItems 又无 videoUrl，App 无可渲染、无可播，直接坏掉。
// 修法：照 my-rex（lai_juzi4k 1.0.4）结构——详情现取签名 master 构造三档变体地址，
// seasons[].episodes 与 episodeItems[] 每项都带 videoUrl（hls-relay 中转地址，ctx 带 payload
// 供 token 过期后自愈），REX episodes 数组同步保留作兼容；loadResource（unwrapLink + 变体
// 构造）保留作回落。注意：master 现取现用、token 仅 30 秒，点集宜在打开详情后尽快点。

WidgetMetadata = {
  id: "lai_javrate",
  title: "JavRate",
  description: "JavRate（javrate.com）：日本A片/無碼A片/國產AV + 14 关键词分类，详情出 1080p/720p/自适应三集，点集直接播对应变体",
  author: "lai",
  version: "1.0.11",
  requiredVersion: "0.0.1",
  site: "https://www.javrate.com",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] },
    { title: "最新更新", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "new" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "日本A片", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "menu_censored" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "無碼A片", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "menu_uncensored" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "國產AV", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "menu_chinese" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "無碼破解", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_wumapojie" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_juru" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "美臀", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_meitun" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "巨尻", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_juqiao" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "美乳", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_meiru" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_zhongwen" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "4K", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_4k" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "制服", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_zhifu" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_renqi" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "熟女", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_shunv" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "女教師", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_nvjiaoshi" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "護士", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_hushi" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "空姐", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_kongjie" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "OL", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_ol" }, { name: "page", title: "页码", type: "page", value: "1" }] }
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

var HOST = "https://www.javrate.com";
var RELAY = "https://javrate.li768435813.workers.dev";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";

// 分类表照抄猫源 CATS：3 菜单 + 14 关键词
var CATS = [
  { id: "menu_censored", name: "日本A片", kind: "menu", path: "censored" },
  { id: "menu_uncensored", name: "無碼A片", kind: "menu", path: "uncensored" },
  { id: "menu_chinese", name: "國產AV", kind: "menu", path: "chinese" },
  { id: "kw_wumapojie", name: "無碼破解", kind: "kw", path: "無碼破解" },
  { id: "kw_juru", name: "巨乳", kind: "kw", path: "巨乳" },
  { id: "kw_meitun", name: "美臀", kind: "kw", path: "美臀" },
  { id: "kw_juqiao", name: "巨尻", kind: "kw", path: "巨尻" },
  { id: "kw_meiru", name: "美乳", kind: "kw", path: "美乳" },
  { id: "kw_zhongwen", name: "中文字幕", kind: "kw", path: "中文字幕" },
  { id: "kw_4k", name: "4K", kind: "kw", path: "4k" },
  { id: "kw_zhifu", name: "制服", kind: "kw", path: "制服" },
  { id: "kw_renqi", name: "人妻", kind: "kw", path: "人妻" },
  { id: "kw_shunv", name: "熟女", kind: "kw", path: "熟女" },
  { id: "kw_nvjiaoshi", name: "女教師", kind: "kw", path: "女教師" },
  { id: "kw_hushi", name: "護士", kind: "kw", path: "護士" },
  { id: "kw_kongjie", name: "空姐", kind: "kw", path: "空姐" },
  { id: "kw_ol", name: "OL", kind: "kw", path: "ol" }
];

function t(v) {
  return String(v == null ? "" : v).trim();
}

function unescapeHtml(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); })
    .replace(/&#x([0-9A-Fa-f]+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 16)); });
}

function cleanLabel(s) {
  return unescapeHtml(String(s || "").replace(/<[^>]+>/g, ""))
    .replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").replace(/[$#]/g, "").trim();
}

function cleanText(s) {
  return unescapeHtml(String(s || "").replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ").trim();
}

function absUrl(u, host) {
  u = t(u);
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return host + u;
  return u;
}

function normUrl(u) {
  var s = t(u);
  if (!s) return "";
  s = s.replace(/^(https?:)\/([^/])/, "$1//$2");
  return s;
}

// 纯 JS base64url（REX 沙箱无 Buffer/btoa 保证）：先手动 UTF-8 编码再查表
var B64CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function utf8Bytes(s) {
  var bytes = [];
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 128) {
      bytes.push(c);
    } else if (c < 2048) {
      bytes.push(192 | (c >> 6), 128 | (c & 63));
    } else if (c >= 55296 && c < 57344 && i + 1 < s.length) {
      var c2 = s.charCodeAt(i + 1);
      if (c2 >= 56320 && c2 < 57344) {
        var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
        bytes.push(240 | (cp >> 18), 128 | ((cp >> 12) & 63), 128 | ((cp >> 6) & 63), 128 | (cp & 63));
        i++;
      } else {
        bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
      }
    } else {
      bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
  }
  return bytes;
}
function b64url(str) {
  var bytes = utf8Bytes(String(str));
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var b0 = bytes[i];
    var b1 = (i + 1 < bytes.length) ? bytes[i + 1] : 0;
    var b2 = (i + 2 < bytes.length) ? bytes[i + 2] : 0;
    out += B64CHARS.charAt(b0 >> 2);
    out += B64CHARS.charAt(((b0 & 3) << 4) | (b1 >> 4));
    out += (i + 1 < bytes.length) ? B64CHARS.charAt(((b1 & 15) << 2) | (b2 >> 6)) : "=";
    out += (i + 2 < bytes.length) ? B64CHARS.charAt(b2 & 63) : "=";
  }
  return out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function viaWorker(url) {
  return RELAY + "/f/" + b64url(url);
}

// hls-relay 中转（与 818 relay 同构的通用 HLS 中转；须用户部署为 hls-relay.li768435813.workers.dev）。
// 密钥 HLS_RELAY_KEY 须与 Worker 里的常量一致（部署时可改，改完模块同步改）。
// 注意：本文件的 RELAY 是 javrate 取数 Worker（/f/ 拉站方页面），与 hls-relay 是两个 Worker。
var HLS_RELAY = "https://hls-relay.li768435813.workers.dev";
var HLS_RELAY_KEY = "lai-hls-1";
function hlsRelayCtx(o) {
  o = o || {};
  o.k = HLS_RELAY_KEY;
  return b64url(JSON.stringify(o));
}
// ctx：r=Referer，jr=payload（token 过期时 relay 用它重取 player v2 自愈）
function hlsRelayPlaylistUrl(streamUrl, ctxObj) {
  var o = ctxObj || {};
  return "https://javrate.li768435813.workers.dev/m3u8?u=" + b64url(streamUrl) + "&p=" + b64url(o.jr || "") + "&r=" + b64url(o.r || (HOST + "/"));
}

// v1.0.4 unwrapLink：REX 运行时把集对象直接传给 loadResource，String(对象) 得
// "[object Object]"，1.0.1 即因此解析不到地址。递归从对象/字符串/数组里抠出链接字符串。
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return t(v);
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return t(v.link);
    if (typeof v.id === "string" && v.id) return t(v.id);
    if (typeof v.url === "string" && v.url) return t(v.url);
    if (v.item) { v = v.item; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    return "";
  }
  return "";
}

// v1.0.4：从签名 master 构造指定档位变体地址。master 如
// https://cloud-warm-7.avking.xyz/20261025/<guid>/playlist.m3u8?token=…&expires=…，
// 变体为相对路径 1080p/video.m3u8、720p/video.m3u8，继承同一套 token 查询串。
// 自适应（auto）直接回 master 本身。
function variantUrl(master, height) {
  var m = String(master || "");
  if (!m) return "";
  if (height === "auto" || !height) return m;
  var mm = m.match(/^(https:\/\/[^?]+\/)playlist\.m3u8(\?.*)?$/);
  if (!mm) return m;
  return mm[1] + height + "/video.m3u8" + (mm[2] || "");
}

function isChallengeHtml(html) {
  if (!html) return false;
  return /Just a moment|Attention Required|challenges\.cloudflare\.com|cf-ray|cf-challenge/i.test(html);
}

// 取数：直连先行（REX 客户端常能过蜘蛛过不了的验证），直连失败/挑战页时走 Worker /f/ 腿兜底
async function getHtml(path) {
  var url = t(path);
  if (url.indexOf("//") === 0) url = "https:" + url;
  else if (url.charAt(0) === "/") url = HOST + url;
  var headers = {
    "User-Agent": UA,
    "Referer": HOST + "/",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
  };
  var legDefs = [
    { u: url, h: headers },
    { u: viaWorker(url), h: headers },
    { u: "https://r.jina.ai/" + url, h: { "User-Agent": UA, "x-respond-with": "html" } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/jfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } }
  ];
  function tryLeg(d) {
    return (async function () {
      try {
        var res = await Widget.http.get(d.u, { headers: d.h, timeout: 25000 });
        var body = res && res.data != null ? String(res.data) : "";
        if (res && res.status != null && res.status !== 200) return "";
        return body && body.length > 500 && !isChallengeHtml(body) ? body : "";
      } catch (e) { return ""; }
    })();
  }
  function scoreBody(b) {
    if (!b) return -1;
    var sc = b.length;
    if (/payload|player\/v2|avking/.test(b)) sc += 1000000;
    return sc;
  }
  for (var round = 0; round < 2; round++) {
    var settled = await Promise.all(legDefs.map(function (d) { return Promise.resolve(tryLeg(d)).then(function (v) { return v; }).catch(function () { return ""; }); }));
    var best = "";
    for (var i = 0; i < settled.length; i++) if (scoreBody(settled[i]) > scoreBody(best)) best = settled[i];
    if (best && scoreBody(best) >= 1000000) return best;
    if (best && round === 1) return best;
    if (round === 0) await new Promise(function (r) { setTimeout(r, 1500); });
  }
  return "";
}

// 本站卡片是“图链 + 文链”多个 <a> 共用同一 /movie/detail/<uuid>.html，按 URL 合并图与标题（照抄猫源）
function extractPic(inner) {
  var attrs = ["data-original", "data-src", "src"];
  for (var ai = 0; ai < attrs.length; ai++) {
    var re = new RegExp(attrs[ai] + "=['\"]([^'\"]+)['\"]", "i");
    var m = inner.match(re);
    if (m) {
      var cand = t(m[1]);
      if (cand) {
        var low = cand.toLowerCase();
        if (low.indexOf("loading.jpg") >= 0 || low.indexOf("loading.png") >= 0 ||
            low.indexOf("placeholder") >= 0 || low.indexOf("default") >= 0) continue;
        return cand;
      }
    }
  }
  return "";
}

function parseCards(html, host) {
  var body = String(html || "");
  // v1.0.3 翻页修：带主列表的页（菜单/关键词/搜索）除 mgn-grid 外还有推荐栏（<div class="right">），
  // 栏内约 9-12 条每页都出现，致跨页重复；只解析 mgn-grid（无 mgn-grid 的页如 /movie/new 保持原样全页解析）。
  var gi = body.indexOf('<div class="mgn-grid');
  if (gi >= 0) {
    var ge = body.indexOf('<div class="right">', gi);
    if (ge < 0) ge = body.indexOf("pagination-wrapper", gi);
    if (ge > gi) body = body.slice(gi, ge);
  }
  var byUrl = {};
  var order = [];
  var re = /<a[^>]+href=["'](\/movie\/detail\/[^"']+\.html)["'][^>]*>([\s\S]*?)<\/a>/g;
  var m;
  while ((m = re.exec(body))) {
    var vUrl = t(m[1]);
    var inner = m[2];
    var it = byUrl[vUrl];
    if (!it) {
      it = { id: vUrl, type: "url", title: "", posterPath: "", coverUrl: "", backdropPath: "", link: vUrl, description: "", mediaType: "movie" };
      byUrl[vUrl] = it;
      order.push(vUrl);
    }
    var pic = extractPic(inner);
    if (pic && !it.posterPath) {
      var full = normUrl(pic.indexOf("http") === 0 ? pic : absUrl(pic, host));
      it.posterPath = full;
      it.coverUrl = full;
      it.backdropPath = full;
    }
    var txt = cleanLabel(inner);
    if (txt && txt.length > 2 && txt.length > it.title.length) it.title = txt;
    if (!it.title || it.title.length < 3) {
      var altM = inner.match(/alt=["']([^"']+)["']/i);
      if (altM) {
        var altTxt = cleanLabel(altM[1]).replace(/\s*封面\s*$/, "");
        if (altTxt && altTxt.length > it.title.length) it.title = altTxt;
      }
    }
    var durM = inner.match(/(\d{1,2}:\d{2}(?::\d{2})?)/);
    if (durM && !it.description) it.description = durM[1];
  }
  var out = [];
  for (var i = 0; i < order.length; i++) {
    var item = byUrl[order[i]];
    if (item.posterPath || item.title) {
      if (!item.title) item.title = "精彩视频";
      out.push(item);
    }
  }
  return out;
}

function emptyItem(msg) {
  return [{ id: "empty", type: "url", title: msg || "没有找到相关内容" }];
}

function findCat(catId) {
  for (var i = 0; i < CATS.length; i++) {
    if (CATS[i].id === catId) return CATS[i];
  }
  return null;
}

function catUrl(cat, page) {
  if (cat.kind === "menu") {
    return page <= 1 ? ("/menu/" + cat.path) : ("/menu/" + cat.path + "/5-2-" + page);
  }
  var base = "/keywords/movie/" + encodeURIComponent(cat.path);
  return page <= 1 ? base : (base + "?page=" + page + "&moviesort=5");
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  if (taxId && (/\/actor\/detail\//i.test(taxId) || /\/keywords\/movie\//i.test(taxId))) {
    try { var td = await taxRoute(taxId); return td.relatedItems || []; } catch (e) { return []; }
  }
  var catId = t(params.cat || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  try {
    var path = "";
    if (!catId || catId === "new") {
      // v1.0.3 翻页修：原代码漏带 page 参数，第 2 页总回同样 60 条；站方 /movie/new?page=2 回 40 条新内容。
      path = page <= 1 ? "/movie/new" : ("/movie/new?page=" + page);
    } else {
      var cat = findCat(catId);
      if (!cat) return emptyItem();
      path = catUrl(cat, page);
    }
    var html = await getHtml(path);
    // v1.0.3 翻页修：页内 totalPages 是站方总页数，超页不再返重复内容（如中文字幕 totalPages=1，第 2 页应为空）。
    var tpM = String(html || "").match(/totalPages:\s*(\d+)/);
    if (tpM && page > parseInt(tpM[1], 10)) return emptyItem();
    var list = parseCards(html, HOST);
    return list.length ? list : emptyItem();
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
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  try {
    var html = await getHtml("/search/" + encodeURIComponent(wd));
    var list = parseCards(html, HOST);
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function extractPayload(html) {
  var m = String(html || "").match(/\/player\/v2\?payload=([^"'&]+)/);
  return m ? m[1] : "";
}

function extractLd(html, key) {
  var m = String(html || "").match(new RegExp('"' + key + '":\\s*"([^"]+)"'));
  return m ? unescapeHtml(m[1]) : "";
}

function detailPath(link) {
  var s = t(link);
  if (!s) return "";
  var m = s.match(/\/movie\/detail\/[^"'?#]+\.html/);
  if (m) return m[0];
  return s;
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|keywords\/movie)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|stars?|star|performers?|models?|pornstars?|makers?|labels?|studios?|all|全部|分类|演员|标签|女优|题材|片商)$/i;

function taxRealWorks(works) {
  var out = [];
  for (var i = 0; i < works.length; i++) {
    var w = works[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip" && w.id !== "supjav-diag-parse" && String(w.id || "").indexOf("supjav-diag") !== 0) out.push(w);
  }
  return out;
}

// v1.0.8：演员只取 JSON-LD actor 数组（权威）+ actress-swiper-link 锚点；
// 分类只取 /keywords/movie/<名> 链接（# 标签与普通关键词同形）；
// /menu/*、/actor/list/*、/keywords/actress/*、/9gc2w7/* 全是导航，一律排除。
function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var ld = String(html || "").match(/"actor"\s*:\s*\[([\s\S]*?)\]/);
  if (ld) {
    var reLd = /"name"\s*:\s*"([^"]+)"[^}]*"url"\s*:\s*"([^"]+)"/g;
    var mLd;
    while ((mLd = reLd.exec(ld[1])) !== null) {
      var nm = mLd[1];
      var uLd = mLd[2];
      if (!nm || seenP[uLd]) continue;
      seenP[uLd] = 1;
      peoples.push({ id: uLd, title: nm, name: nm, link: uLd, role: "演员" });
    }
  }
  var reSw = /<a[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/gi;
  var mSw;
  while ((mSw = reSw.exec(html)) !== null) {
    var tagSw = mSw[0];
    if (tagSw.indexOf("actress-swiper-link") < 0) continue;
    var hrefSw = mSw[1] || "";
    var absSw = absUrl(hrefSw, HOST);
    if (!/^https?:\/\//i.test(absSw) || seenP[absSw]) continue;
    var nmM = tagSw.match(/data-actress-name\s*=\s*["']([^"']+)["']/);
    var nmSw = nmM ? nmM[1] : (peoples.length ? peoples[0].title : "");
    if (!nmSw) continue;
    seenP[absSw] = 1;
    peoples.push({ id: absSw, title: nmSw, name: nmSw, link: absSw, role: "演员" });
  }
  var reKw = /<a[^>]*href\s*=\s*["'](\/keywords\/movie\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var mKw;
  while ((mKw = reKw.exec(html)) !== null) {
    var gname = cleanLabel(mKw[2]).replace(/^#/, "").trim();
    if (!gname || gname.length > 40 || seenG[gname]) continue;
    var gabs = absUrl(mKw[1], HOST);
    seenG[gname] = 1;
    if (genreItems.length < 20) genreItems.push({ id: gabs, title: gname, link: gabs });
  }
  return { peoples: peoples, genreItems: genreItems };
}

// v1.0.8：点按直接取演员/分类页（getHtml + parseCards，已实测演员页 20 条、分类页 32 条）；
// CATS 只有 17 个条目（如顏控不在表里），只作回落；最后才走搜索。
// 演员页 URL 是 uuid，标题取点按对象传来的 hintTitle，没有时取页 <title> 首段。
async function taxBareName(name) {
  var works = [];
  try { works = await search({ keyword: name }); } catch (e) { works = []; }
  if (!Array.isArray(works)) works = [];
  var real = taxRealWorks(works);
  return { id: "search:" + name, type: "detail", mediaType: "movie", title: name, link: "search:" + name, description: "搜索 · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real.length ? real : works };
}
async function taxRoute(url, hintTitle) {
  var isActress = /\/actor\/detail\//i.test(url);
  var slug = "";
  try { slug = decodeURIComponent((String(url).split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { slug = ""; }
  var works = [];
  var pageTitle = "";
  try {
    var html = await getHtml(url);
    if (html) {
      works = parseCards(html, HOST);
      var tm = html.match(/<title>([\s\S]*?)<\/title>/i);
      if (tm) pageTitle = cleanLabel(tm[1]).split("|")[0].split("/")[0].trim();
    }
  } catch (_) { works = []; }
  if (!Array.isArray(works)) works = [];
  var realWorks = taxRealWorks(works);
  if (!realWorks.length) {
    try {
      var catId = "";
      var mm = url.match(/\/menu\/([^/?#]+)/);
      var km = url.match(/\/keywords\/movie\/([^/?#]+)/);
      var want = "";
      if (mm) want = mm[1];
      if (km) { try { want = decodeURIComponent(km[1]); } catch (_) { want = km[1]; } }
      for (var ci = 0; ci < CATS.length; ci++) { if (CATS[ci].path === want) { catId = CATS[ci].id; break; } }
      if (catId) {
        var lw = await loadList({ cat: catId, page: 1 });
        if (Array.isArray(lw)) { works = lw; realWorks = taxRealWorks(lw); }
      }
    } catch (_) {}
  }
  if (!realWorks.length && slug) {
    try {
      var sw = await search({ keyword: slug.replace(/-/g, " ") });
      if (Array.isArray(sw)) { works = sw; realWorks = taxRealWorks(sw); }
    } catch (_) {}
  }
  var title = hintTitle || (isActress ? pageTitle : slug) || slug || (isActress ? "演员" : "分类");
  return {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: title,
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}

async function loadDetail(link) {
  try {
    var inObj = (link && typeof link === "object") ? link : null;
    var rawLink = unwrapLink(link);
    if (!rawLink) rawLink = t(link);
    if (rawLink && rawLink.indexOf("http") !== 0 && rawLink.indexOf("/") < 0 && rawLink.indexOf(":") < 0) {
      return await taxBareName(rawLink);
    }
    if (TAX_ACTRESS_RE.test(rawLink) || TAX_GENRE_RE.test(rawLink)) {
      return await taxRoute(rawLink, inObj ? inObj.title : null);
    }
    var path = detailPath(link);
    if (!path) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    var durl = path.indexOf("http") === 0 ? path : HOST + path;
    var html = await getHtml(path);
    if (!html) return { id: durl, type: "url", title: "详情获取失败", description: "页面无返回" };
    var mainTitle = extractLd(html, "name");
    if (!mainTitle) {
      var tM = html.match(/<title>(.*?)<\/title>/i);
      if (tM) mainTitle = cleanLabel(tM[1]).replace(/\s*\|\s*Javrate\s*$/i, "").trim();
    }
    if (!mainTitle) mainTitle = "精彩视频";
    // 封面：详情页 _m.webp 大图优先，退回 JSON-LD thumbnailUrl，均为 picture.avking.xyz 直链
    var posterPic = "";
    var mPosters = html.match(/https:\/\/picture\.avking\.xyz[^"' \s<>]+?_m\.webp/g);
    if (mPosters && mPosters.length) posterPic = mPosters[0];
    if (!posterPic) posterPic = extractLd(html, "thumbnailUrl");
    if (!posterPic) {
      var ogM = html.match(/property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
      if (ogM) posterPic = normUrl(t(ogM[1]));
    }
    var desc = extractLd(html, "description");
    var code = extractLd(html, "value");
    var payload = extractPayload(html);
    var result = {
      id: durl,
      type: "detail",
      title: mainTitle,
      name: mainTitle,
      description: desc || "JavRate",
      mediaType: "movie",
      link: durl,
      coverUrl: posterPic,
      posterPath: posterPic,
      backdropPath: posterPic,
      playerType: "app"
    };
    if (code) result.description = (code ? code : "") + (desc ? "\n" + desc : "");
    if (payload) {
      // v1.0.5（照 my-rex 结构）：详情现取签名 master 构造三档变体地址，seasons[].episodes
      // 与 episodeItems[] 每项都带 videoUrl（hls-relay 中转地址，ctx 带 payload 供自愈），
      // REX episodes 数组同步保留作兼容。App 渲染的正是 seasons/episodes + episodeItems
      // 这套；REX episodes 数组本身不被渲染。master 现取现用、token 仅 30 秒。
      var epBase = durl + "@@" + payload;
      var master = "";
      try { master = await resolveSignedMaster(durl, payload); } catch (e) { master = ""; }
      if (master) {
        var resNames = ["1080p", "720p"];
        var resKeys = ["1080p", "720p"];
        var eps = [];
        var sEps = [];
        var items = [];
        var playHdrs = { "User-Agent": UA, "Referer": HOST + "/" };
        for (var ri = 0; ri < resNames.length; ri++) {
          var epLink = epBase + "@@" + resKeys[ri];
          // 集里直接带真实播放地址（签名变体直出），App 拿来即播；loadResource 仍会现铸刷新。
          var vUrl = variantUrl(master, resKeys[ri]);
          var directOk = false;
          try {
            var vres = await Widget.http.get(vUrl, { headers: playHdrs, timeout: 12000 });
            var vtxt = vres && vres.data != null ? (typeof vres.data === "string" ? vres.data : JSON.stringify(vres.data)) : "";
            if (vtxt && vtxt.indexOf("#EXTM3U") >= 0) directOk = true;
          } catch (e) {}
          var rowUrl = directOk ? vUrl : hlsRelayPlaylistUrl(vUrl, { r: HOST + "/", jr: payload });
          eps.push({ name: resNames[ri], link: epLink, videoUrl: rowUrl });
          sEps.push({ title: resNames[ri], link: epLink, videoUrl: rowUrl, episodeNumber: ri + 1 });
          items.push({ id: epLink, type: "url", title: mainTitle + " " + resNames[ri], name: resNames[ri], mediaType: "movie", seasonNumber: 1, episodeNumber: ri + 1, link: epLink, videoUrl: rowUrl, posterPath: posterPic, coverUrl: posterPic, backdropPath: posterPic, playerType: directOk ? "system" : "app", customHeaders: playHdrs });
        }
        result.episodes = eps;
        result.seasons = [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }];
        result.episodeItems = items;
        result.childItems = items;
      } else {
        var epLink = epBase;
        result.episodes = [{ name: "正片", link: epLink }];
        result.episodeItems = [{ id: epLink, title: mainTitle + " 正片", name: "正片", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, link: epLink }];
        result.childItems = result.episodeItems;
      }
    }
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) result.peoples = tax.peoples;
    if (tax.genreItems.length) result.genreItems = tax.genreItems;
    var stills = [];
    var reSt = /data-photo-url="([^"]+_l\.webp)"/g;
    var mSt;
    while ((mSt = reSt.exec(html)) !== null) {
      if (stills.indexOf(mSt[1]) < 0) stills.push(mSt[1]);
      if (stills.length >= 8) break;
    }
    if (stills.length) result.backdropPaths = stills;
    return result;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// 播放：现取 player v2 抽签名 master（cloud-*.avking.xyz…playlist.m3u8…token=…）
// 播放页取数：直连腿单独先行（token 绑铸造出口 IP，只有手机直连铸的 token 手机能播；
// 竞速让中转腿抢赢会铸出绑中转 IP 的死 token）。直连失败才依次走中转腿。
async function getPlayerHtml(payload) {
  var url = HOST + "/player/v2?payload=" + encodeURIComponent(payload);
  var headers = {
    "User-Agent": UA,
    "Referer": HOST + "/",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
  };
  var legs = [
    { u: url, h: headers },
    { u: viaWorker(url), h: headers },
    { u: "https://r.jina.ai/" + url, h: { "User-Agent": UA, "x-respond-with": "html" } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/jfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } }
  ];
  for (var i = 0; i < legs.length; i++) {
    try {
      var res = await Widget.http.get(legs[i].u, { headers: legs[i].h, timeout: 20000 });
      var body = res && res.data != null ? String(res.data) : "";
      if (res && res.status != null && res.status !== 200) continue;
      if (body && body.length > 500 && !isChallengeHtml(body) && /avking\.xyz/.test(body)) return body;
    } catch (e) {}
  }
  return "";
}


// ---- 纯 JS SHA-256 + HMAC（REX 沙箱无 crypto；/api/token/generate 签名用）----
function jrSha256(bytes) {
  var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var msg = bytes.slice();
  var bitLen = msg.length * 8;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  msg.push(0, 0, 0, 0, (bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255);
  function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
  for (var off = 0; off < msg.length; off += 64) {
    var w = new Array(64);
    for (var i = 0; i < 16; i++) w[i] = (msg[off + i * 4] << 24) | (msg[off + i * 4 + 1] << 16) | (msg[off + i * 4 + 2] << 8) | msg[off + i * 4 + 3];
    for (var i2 = 16; i2 < 64; i2++) {
      var s0 = rr(w[i2 - 15], 7) ^ rr(w[i2 - 15], 18) ^ (w[i2 - 15] >>> 3);
      var s1 = rr(w[i2 - 2], 17) ^ rr(w[i2 - 2], 19) ^ (w[i2 - 2] >>> 10);
      w[i2] = (w[i2 - 16] + s0 + w[i2 - 7] + s1) | 0;
    }
    var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (var t = 0; t < 64; t++) {
      var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + K[t] + w[t]) | 0;
      var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  var out = [];
  for (var j = 0; j < 8; j++) out.push((H[j] >>> 24) & 255, (H[j] >>> 16) & 255, (H[j] >>> 8) & 255, H[j] & 255);
  return out;
}
function jrStrBytes(s) {
  var out = [];
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 128) out.push(c);
    else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
    else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
  }
  return out;
}
function jrB64(bytes) {
  var T = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var a = bytes[i], b = i + 1 < bytes.length ? bytes[i + 1] : 0, c = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += T[a >> 2] + T[((a & 3) << 4) | (b >> 4)] + (i + 1 < bytes.length ? T[((b & 15) << 2) | (c >> 6)] : "=") + (i + 2 < bytes.length ? T[c & 63] : "=");
  }
  return out;
}
function jrHmacB64(keyStr, msgStr) {
  var key = jrStrBytes(keyStr);
  if (key.length > 64) key = jrSha256(key);
  while (key.length < 64) key.push(0);
  var ipad = key.map(function (b) { return b ^ 0x36; });
  var opad = key.map(function (b) { return b ^ 0x5c; });
  return jrB64(jrSha256(opad.concat(jrSha256(ipad.concat(jrStrBytes(msgStr))))));
}
function extractPlayerCfg(html) {
  function get(k) {
    var m = html.match(new RegExp(k + ":\\s*'([^']+)'")) || html.match(new RegExp(k + ":\\s*(\\d+)"));
    return m ? m[1] : "";
  }
  var cfg = {
    sessionId: get("sessionId"), movieId: get("movieId"), guidId: get("guidId"),
    apiSecret: get("apiSecret"), apiSecretIssuedAt: get("apiSecretIssuedAt"),
    initialSignedUrl: get("initialSignedUrl")
  };
  return (cfg.sessionId && cfg.movieId && cfg.guidId && cfg.apiSecret) ? cfg : null;
}
async function mintTokenApi(cfg, playerUrl) {
  var ts = Math.floor(Date.now() / 1000);
  var signature = jrHmacB64(cfg.apiSecret, cfg.movieId + "|" + ts + "|" + cfg.sessionId);
  var body = JSON.stringify({
    sessionId: cfg.sessionId, movieId: cfg.movieId, guidId: cfg.guidId,
    apiSecretIssuedAt: parseInt(cfg.apiSecretIssuedAt, 10) || ts,
    timestamp: ts, url: playerUrl, signature: signature
  });
  function parseTok(res) {
    if (!res) return null;
    var raw = res.data != null ? String(res.data) : "";
    var j = null;
    try { j = JSON.parse(raw); } catch (e) { j = null; }
    var d = j && j.data;
    return (d && d.token) ? { token: String(d.token), expires: parseInt(d.expires, 10) || (ts + 30) } : null;
  }
  try {
    var r = await Widget.http.post(HOST + "/api/token/generate", body, {
      headers: { "User-Agent": UA, "Referer": playerUrl, "Origin": HOST, "Content-Type": "application/json", "Accept": "application/json" },
      timeout: 15000
    });
    var tok = parseTok(r);
    if (tok) return tok;
  } catch (e) {}
  try {
    var r2 = await Widget.http.post("https://f4-sess-acme-a76e1.vercel.app/api/jpost?u=" + encodeURIComponent(HOST + "/api/token/generate"), body, {
      headers: { "User-Agent": UA, "Content-Type": "application/json", "x-json": "1", "x-ref": playerUrl },
      timeout: 15000
    });
    var tok2 = parseTok(r2);
    if (tok2) return tok2;
  } catch (e) {}
  return null;
}

async function resolveSignedMaster(durl, payload) {
  var playerHtml = await getPlayerHtml(payload);
  if (!playerHtml) return "";
  var found = [];
  var re = /https:\/\/cloud-[a-z0-9-]+\.avking\.xyz[^"' \s<>]+?playlist\.m3u8[^"' \s<>]*/g;
  var m;
  while ((m = re.exec(playerHtml)) !== null) {
    var u = unescapeHtml(m[0]);
    if (u.indexOf("token=") >= 0 && found.indexOf(u) < 0) found.push(u);
  }
  if (!found.length) return "";
  // 页面 token 绑取页出口 IP: 用 config apiSecret 在手机侧现铸新 token 替换
  // (2026-12-03 /api/token/generate 实测协议; 中转腿取页时不现铸分片必 403)。
  var cfg = extractPlayerCfg(playerHtml);
  if (cfg) {
    var playerUrl = HOST + "/player/v2?payload=" + encodeURIComponent(payload);
    var tok = await mintTokenApi(cfg, playerUrl);
    if (tok) {
      var base = (cfg.initialSignedUrl && cfg.initialSignedUrl.indexOf("playlist.m3u8") >= 0)
        ? unescapeHtml(cfg.initialSignedUrl) : found[0];
      return base.split("?")[0] + "?token=" + encodeURIComponent(tok.token) + "&expires=" + tok.expires;
    }
  }
  return found[0];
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
    var exact = ["javrate.li768435813.workers.dev", "hls-relay.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["javrate.com"];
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
  // v1.0.4：先 unwrapLink（App 可能把集对象直接传参），再按 @@ 切段。
  // 集链接形态：<详情地址>@@<payload>@@<1080p|720p|auto>；兼容旧单集 <详情地址>@@<payload>（默认自适应）。
  var raw = unwrapLink(params);
  if (!raw && params && typeof params === "object") {
    raw = unwrapLink(params.link) || unwrapLink(params.url) || unwrapLink(params.id) || unwrapLink(params.item);
  }
  if (!raw) return [];
  var parts = raw.split("@@");
  var durl = parts[0] || "";
  var payload = parts[1] || "";
  var want = parts[2] || "auto";
  if (!payload) {
    // 兼容直接传 payload
    payload = durl;
    durl = "";
    want = "auto";
  }
  if (!payload) return [];
  var target = "";
  try { target = await resolveSignedMaster(durl, payload); } catch (e) { target = ""; }
  if (!target) {
    try {
      var html2 = await getHtml(durl || HOST + "/");
      var p2 = html2 ? extractPayload(html2) : "";
      if (p2 && p2 !== payload) target = await resolveSignedMaster(durl, p2);
    } catch (e) {}
  }
  // 拿不到签名 master 就返回空，让 App 明确显示无播放地址（已知裸 contentUrl 直接取 403，返回它只会让播放器空转）。
  if (!target) return [];
  // 1.0.14：签名 token 与取 player 页的出口 IP 绑定，Worker 中转出口不一致必 502；
  // 改直出签名变体地址（设备取页与播放同 IP），先设备侧验播单，验不过再回落中转行。
  if (want === "auto") want = "1080p";
  var streamUrl = variantUrl(target, want);
  var playHdrs = { "User-Agent": UA, "Referer": HOST + "/" };
  try {
    var vres = await Widget.http.get(streamUrl, { headers: playHdrs, timeout: 12000 });
    var vtxt = vres && vres.data != null ? (typeof vres.data === "string" ? vres.data : JSON.stringify(vres.data)) : "";
    if (vtxt && vtxt.indexOf("#EXTM3U") >= 0) {
      return [{ name: want, url: streamUrl, playerType: "system", customHeaders: playHdrs }];
    }
  } catch (e) {}
  return [{ name: want, url: hlsRelayPlaylistUrl(streamUrl, { r: HOST + "/", jr: payload }), playerType: "app" }];
}
