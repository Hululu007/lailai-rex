// v1.0.6：AVDB 样式详情修正（真站页实测）：详情页有 /actor/amateur（演员栏）与 /tag/、/category/、
// /studios/<slug>；演员页与标签页各 25 条均含本片，点按已走 loadList 直取对应页。补 loadList
// peopleId/genreId 派发与 loadDetail 裸名兜底（先试 /actor/<slug>，再 /tag/<slug>，最后搜索）。
// JavCC for REX (lai_javcc v1.0.2)
// v1.0.4（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// v1.0.3（2026-11-09）：详情现解 Worker /v master、按变体出集（seasons/episodeItems 每集带 videoUrl），点集直接播对应档位；loadResource 增加直链透传。
//
// 移植自 mira-cat 蜘蛛 py_javcc.js（只读蓝图，未改动猫源），后端 https://javcc.me（WordPress retrotube 站）。
//
// 列表/分类/搜索：站方 HTML <article> 卡片；详情：只取详情页（标题/封面/embed 地址），
// v1.0.2：修 loadDetail 入参摊平（与丝瓜 1.0.4 同因：REX 运行时会把卡片对象直接传给
//   loadDetail，旧版 String(对象) 得 "[object Object]"、详情页取不到、App 报解析不到地址；
//   24jav 1.1.1 / chaturbate 2.0.3 同款 unwrapLink，VM 复现旧版对象入参请求错误）。
//   loadResource 本已兼容对象入参（params.link / params.item），未动。其余与 1.0.1 一字不改。
// 点集时 stream 模块 loadResource 按清晰度现解。
//
// 播放（2026-11-07 实测坐实，7 部片）：站方现分两条后端——/ved/ 线分片是 tiktokcdn 的
// .image 伪装地址（70 字节 PNG 头 + 真 TS，播放器按 image/png 拒收）；/o/ 线
// （dual.streamhx.win）部分视频 master 稳定 502（站方后端按视频死掉，无他腿可换）。
// 故播放一律走自家 javcc-hls Worker（/v 现解、/p 改写清单、/s 剥 PNG 头并强制
// video/MP2T），本模块不再本地解密、不再串行跟 embed/master。1.0.0 的慢就是
// 串行跟链：详情 3~19 秒 + 嵌页 3~15 秒 + master 2~7 秒；1.0.1 的 loadDetail
// 只取一次详情页（3~19 秒，站方本身慢、改不了），点集时再取一次 Worker /v。
// 清晰度按 Worker 回的 master 实测档位出（1080p/720p/480p），单档只出一行，绝不编造。
//
// 字幕：猫源有字幕聚合，但 REX 详情单 videoUrl 无字幕槽、且聚合芯依赖沙箱禁用的定时器，故本模块不接字幕。

WidgetMetadata = {
  id: "lai_javcc",
  title: "JavCC",
  description: "JavCC（javcc.me）：最新/无码流出/减码/巨乳/大屁股/人妻/制服/无码/中出/素人/美少女/有码/英字，点集按清晰度出流（1080p/720p/480p），播放走 javcc-hls Worker（去 PNG 伪装分片）",
  author: "lai",
  version: "1.0.9",
  requiredVersion: "0.0.1",
  site: "https://javcc.me",
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码流出", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/uncensored-leaked" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "减码", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "category/reducing-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/big-tits" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/huge-butt" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/married-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "制服", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/school-uniform" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中出", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/creampie" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/amateur" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "美少女", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "tag/beautiful-girl" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "category/censored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "英字", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "category/english-subtitle" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "搜索", functionName: "search", params: [ { name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" } ] },
    {
      id: "loadResource",
      title: "JavCC播放源",
      description: "点播所选清晰度：按清晰度出流（1080p/720p/480p），全灭时交网页嗅探兜底",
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

var KEY = 'py_javcc';
var NAME = 'JavCC';
var HOST = 'https://javcc.me';
var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

// 自家 javcc-hls Worker（2026-11-07 首版，须用户部署到自己的 Cloudflare 账号；
// 根路径应回 v1 (png-strip)）。播放只走 Worker，不再直连 videplay/tiktokcdn。
var WORKER = "https://javcc-hls.li768435813.workers.dev";

// ---------- 纯 JS 字节/编解码（替代蓝图里的运行环境编解码调用，REX 沙箱可用） ----------
var B64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var B64_REV = {};
for (var bi = 0; bi < B64_ALPHABET.length; bi++) B64_REV[B64_ALPHABET.charAt(bi)] = bi;
function utf8DecodeBytes(bytes) {
  var s = ""; var i = 0;
  while (i < bytes.length) {
    var b = bytes[i++];
    if (b < 0x80) s += String.fromCharCode(b);
    else if (b < 0xe0) s += String.fromCharCode(((b & 31) << 6) | (bytes[i++] & 63));
    else if (b < 0xf0) s += String.fromCharCode(((b & 15) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63));
    else {
      var cp = ((b & 7) << 18) | ((bytes[i++] & 63) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
      cp -= 0x10000;
      s += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 1023));
    }
  }
  return s;
}
function b64DecodeBytes(s) {
  var clean = String(s || "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/=]/g, "");
  while (clean.length % 4) clean += "=";
  var out = [];
  for (var i = 0; i + 3 < clean.length; i += 4) {
    if (clean.charAt(i + 2) === "=") { var n1 = (B64_REV[clean.charAt(i)] << 18) | (B64_REV[clean.charAt(i + 1)] << 12); out.push((n1 >> 16) & 255); break; }
    if (clean.charAt(i + 3) === "=") { var n2 = (B64_REV[clean.charAt(i)] << 18) | (B64_REV[clean.charAt(i + 1)] << 12) | (B64_REV[clean.charAt(i + 2)] << 6); out.push((n2 >> 16) & 255, (n2 >> 8) & 255); break; }
    var n = (B64_REV[clean.charAt(i)] << 18) | (B64_REV[clean.charAt(i + 1)] << 12) | (B64_REV[clean.charAt(i + 2)] << 6) | B64_REV[clean.charAt(i + 3)];
    out.push((n >> 16) & 255, (n >> 8) & 255, n & 255);
  }
  return out;
}
async function getText(url, referer, timeoutMs) {
  try {
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, Referer: referer || HOST + "/" } });
    if (r.status && (r.status < 200 || r.status >= 300)) return "";
    return typeof r.data === "string" ? r.data : "";
  } catch (e) { return ""; }
}

function stripTags(s) {
  return String(s || '').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); })
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

function b64Decode(s) {
  try { return utf8DecodeBytes(b64DecodeBytes(s)); } catch (e) { return ''; }
}

// 首页/分类/标签/搜索卡片：<article> 块（标题在 a 的 title 属性，封面在 img data-src）
function parseCards(html) {
  var items = [];
  var seen = {};
  var re = /<article[^>]*>([\s\S]*?)<\/article>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var blk = m[1];
    var lm = blk.match(/<a[^>]+href="https:\/\/javcc\.me\/([^"\/\?#]+)\/?"[^>]*title="([^"]*)"/i)
      || blk.match(/<a[^>]+href="https:\/\/javcc\.me\/([^"\/\?#]+)\/?"[^>]*>/i);
    if (!lm) continue;
    var slug = lm[1];
    if (seen[slug]) continue;
    seen[slug] = 1;
    var title = lm[2] ? stripTags(lm[2]) : '';
    if (!title) {
      var hm = blk.match(/<header[^>]*>([\s\S]{0,400}?)<\/header>/i);
      if (hm) title = stripTags(hm[1]);
    }
    if (!title || title.length < 2) continue;
    var pic = '';
    var im = blk.match(/<img[^>]+>/i);
    if (im) {
      var sm = im[0].match(/(?:data-src|data-original|src)\s*=\s*"([^"]+)"/i);
      if (sm && /^https?:\/\//i.test(sm[1]) && !/data:image/i.test(sm[1])) pic = sm[1];
    }
    var remarks = '';
    var dm = blk.match(/duration">[\s\S]{0,120}?(\d+:\d+(?::\d+)?)/i);
    if (dm) remarks = dm[1];
    items.push({ vod_id: slug, vod_name: title, vod_pic: pic, vod_remarks: remarks });
    if (items.length >= 60) break;
  }
  return items;
}

// 分类：前列为用户钦定的关键词类（全部对应站方原生标签页，真实可验证）；
// 短剧在本站无对应内容，不设。末尾为站方原生 3 分类 + 最新。
var CATS = [
  { type_id: 'latest', type_name: '最新' },
  { type_id: 'tag/uncensored-leaked', type_name: '无码流出' },
  { type_id: 'category/reducing-mosaic', type_name: '减码' },
  { type_id: 'tag/big-tits', type_name: '巨乳' },
  { type_id: 'tag/huge-butt', type_name: '大屁股' },
  { type_id: 'tag/married-woman', type_name: '人妻' },
  { type_id: 'tag/school-uniform', type_name: '制服' },
  { type_id: 'tag/uncensored', type_name: '无码' },
  { type_id: 'tag/creampie', type_name: '中出' },
  { type_id: 'tag/amateur', type_name: '素人' },
  { type_id: 'tag/beautiful-girl', type_name: '美少女' },
  { type_id: 'category/censored', type_name: '有码' },
  { type_id: 'category/english-subtitle', type_name: '英字' },
];

// ---------- 详情 / 播放 ----------

// 详情页播放脚本：Rocket Lazy Load 包的 base64 内联脚本，解出 defaultUrl
function extractEmbedUrl(html) {
  var bm = String(html || '').match(/data-rocketlazyloadscript='data:text\/javascript;base64,([^']+)'/);
  if (bm) {
    var js = b64Decode(bm[1]);
    var um = js.match(/defaultUrl\s*=\s*"([^"]+)"/);
    if (um && /^https?:\/\//i.test(um[1])) return um[1];
  }
  var vm = String(html || '').match(/https:\/\/[a-z0-9.\-]*videplay\.us\/v\/[A-Za-z0-9]+/i);
  if (vm) return vm[0];
  var fm = String(html || '').match(/<iframe[^>]+src="([^"]+)"/i);
  if (fm && /^https?:\/\//i.test(fm[1])) return fm[1];
  return '';
}

// master 清单按 RESOLUTION 分档；单档只出一线，多档各出一线（绝不编造）
function parseMasterVariants(text) {
  var out = [];
  var seen = {};
  var re = /#EXT-X-STREAM-INF:[^\n]*RESOLUTION=(\d+)x(\d+)[^\n]*\n([^\n#][^\n]*)/g;
  var m;
  while ((m = re.exec(text)) !== null) {
    var h = parseInt(m[2], 10);
    var url = m[3].trim();
    if (!url || seen[url]) continue;
    seen[url] = 1;
    var q = h >= 1080 ? '1080p' : h >= 720 ? '720p' : h >= 480 ? '480p' : h >= 360 ? '360p' : (h + 'p');
    out.push({ name: q, url });
  }
  out.sort(function (a, b) { return parseInt(b.name, 10) - parseInt(a.name, 10); });
  return out;
}

// 变体地址绝对化：Worker 已把变体改写为 /p/... 绝对路径时直接拼 Worker 根；
// http(s) 直链原样返回；其余相对路径拼 Worker 根。
function absVariantUrl(u, vurl) {
  var s = String(u || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.charAt(0) === "/") return WORKER + s;
  return WORKER + "/" + s;
}

// ---------- REX 入口 ----------
function toCard(item) {
  var url = HOST + "/" + item.vod_id;
  var cover = item.vod_pic || "";
  return { id: url, type: "url", title: item.vod_name || item.vod_id, posterPath: cover, coverUrl: cover, backdropPath: cover, link: url, description: item.vod_remarks || "", mediaType: "movie" };
}
function toCards(list) {
  var out = [];
  for (var i = 0; i < (list || []).length; i++) { var c = toCard(list[i]); if (c.title) out.push(c); }
  return out;
}
function slugifyName(nm) {
  return String(nm || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function taxPathFromInput(v) {
  var s = String(v || "");
  if (!s) return "";
  var m = s.match(/\/(actor|actress|tag|category|studios?)\/([^/?#]+)/i);
  if (m) return m[1].toLowerCase() + "/" + m[2];
  if (s.indexOf("actor:") === 0) return "actor/" + slugifyName(s.slice(6));
  if (s.indexOf("tag:") === 0) return "tag/" + slugifyName(s.slice(4));
  return "";
}

async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var tid = String(params.cat || params.path || params.tid || "latest");
  if (!params.cat && !params.path && !params.tid) {
    var taxIn = params.peopleId || params.genreId || params.url || params.link || params.id || params.title || params.name || "";
    var tp = taxPathFromInput(taxIn);
    if (tp) tid = tp;
    else if (taxIn && String(taxIn).indexOf("/") < 0) return search({ keyword: String(taxIn), page: page });
  }
  try {
    var base = tid === "latest" ? HOST : HOST + "/" + tid.replace(/^\/+/, "").replace(/\/+$/, "");
    var url = page === 1 ? (base + "/") : (base + "/page/" + page + "/");
    var html = await getText(url, HOST + "/");
    var list = parseCards(html);
    if (page > 1 && !list.length) {
      var alt = tid === "latest" ? HOST + "/?paged=" + page : base + "/?paged=" + page;
      html = await getText(alt, HOST + "/");
      list = parseCards(html);
    }
    var cards = toCards(list);
    return cards.length ? cards : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 60), description: String((e && e.message) || e) }];
  }
}
function pickKeyword(params) {
  if (params == null) return "";
  if (typeof params === "string" || typeof params === "number") return String(params).trim();
  var keys = ["keyword", "q", "search", "text", "query", "wd", "key"];
  for (var i = 0; i < keys.length; i++) if (params[keys[i]]) return String(params[keys[i]]).trim();
  return "";
}
async function search(params) {
  params = params || {};
  var wd = pickKeyword(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  try {
    var url = page === 1 ? HOST + "/?s=" + encodeURIComponent(wd) : HOST + "/page/" + page + "/?s=" + encodeURIComponent(wd);
    var html = await getText(url, HOST + "/");
    var cards = toCards(parseCards(html));
    return cards.length ? cards : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 60), description: String((e && e.message) || e) }];
  }
}
// ---------- 详情 / 点播 ----------

function workerVUrl(embedUrl, durl) {
  return WORKER + "/v?u=" + encodeURIComponent(embedUrl) + "&r=" + encodeURIComponent(durl);
}

// 嗅探兜底行：交播放器 WebView 嗅探详情页（与蜘蛛 parse:1 兜底同义）
function sniffRow(durl) {
  return [{
    name: "网页嗅探",
    url: durl,
    playerType: "app",
    customHeaders: { "User-Agent": UA, "Referer": HOST + "/" },
    description: "Worker 未解出，交播放器 WebView 嗅探详情页。"
  }];
}

// 入参摊平：运行时可能把卡片/子项对象传给 loadDetail，先取其 link/id/url（24jav 1.1.1 /
// chaturbate 2.0.3 同款；旧版无此处理，对象入参会被 String 成 "[object Object]"）。
function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || "");
  return String(x);
}

function utf8EncodeBytes(str) {
  var out = [];
  for (var i = 0; i < str.length; i++) {
    var c = str.charCodeAt(i);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
      var c2 = str.charCodeAt(i + 1);
      var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
      i++;
      out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
    } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}

function utf8DecodeBytes(bytes) {
  var s = ""; var i = 0;
  while (i < bytes.length) {
    var b = bytes[i++];
    if (b < 0x80) s += String.fromCharCode(b);
    else if (b < 0xe0) s += String.fromCharCode(((b & 31) << 6) | (bytes[i++] & 63));
    else if (b < 0xf0) s += String.fromCharCode(((b & 15) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63));
    else {
      var cp = ((b & 7) << 18) | ((bytes[i++] & 63) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
      cp -= 0x10000;
      s += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 1023));
    }
  }
  return s;
}

var B64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var B64_REV = {};
for (var bi = 0; bi < B64_ALPHABET.length; bi++) B64_REV[B64_ALPHABET.charAt(bi)] = bi;

function b64DecodeBytes(s) {
  var clean = String(s || "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/=]/g, "");
  while (clean.length % 4) clean += "=";
  var out = [];
  for (var i = 0; i + 3 < clean.length; i += 4) {
    if (clean.charAt(i + 2) === "=") { var n1 = (B64_REV[clean.charAt(i)] << 18) | (B64_REV[clean.charAt(i + 1)] << 12); out.push((n1 >> 16) & 255); break; }
    if (clean.charAt(i + 3) === "=") { var n2 = (B64_REV[clean.charAt(i)] << 18) | (B64_REV[clean.charAt(i + 1)] << 12) | (B64_REV[clean.charAt(i + 2)] << 6); out.push((n2 >> 16) & 255, (n2 >> 8) & 255); break; }
    var n = (B64_REV[clean.charAt(i)] << 18) | (B64_REV[clean.charAt(i + 1)] << 12) | (B64_REV[clean.charAt(i + 2)] << 6) | B64_REV[clean.charAt(i + 3)];
    out.push((n >> 16) & 255, (n >> 8) & 255, n & 255);
  }
  return out;
}

function hexDecodeBytes(hex) {
  var out = [];
  var h = String(hex || "");
  for (var i = 0; i + 1 < h.length; i += 2) out.push(parseInt(h.slice(i, i + 2), 16));
  return out;
}

// ---------- 纯字符串 Dean Edwards packer 解包（Worker 禁 eval/new Function） ----------
function jsUnescapeSingle(s) {
  return s.replace(/\\(.)/g, function (m, c) {
    if (c === 'n') return '\n';
    if (c === 'r') return '\r';
    if (c === 't') return '\t';
    return c;
  });
}

function unpackDeanEdwards(html) {
  var m = String(html || '').match(/eval\(function\(p,a,c,k,e,d\)[\s\S]*?\}\s*\(\s*'((?:[^'\\]|\\.)*)'\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*'((?:[^'\\]|\\.)*)'\.split\('\|'\)/);
  if (!m) return '';
  var p = jsUnescapeSingle(m[1]);
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = jsUnescapeSingle(m[4]).split('|');
  function enc(n) { return (n < a ? '' : enc(Math.floor(n / a))) + ((n % a) > 35 ? String.fromCharCode((n % a) + 29) : (n % a).toString(36)); }
  var i = c;
  while (i--) {
    if (k[i]) {
      var word = k[i];
      p = p.replace(new RegExp('\\b' + enc(i) + '\\b', 'g'), function () { return word; });
    }
  }
  return p;
}

// ---------- videplay 模板 B：pox/dp AES 解密（纯 JS，与蜘蛛 py_javcc.js 同算法） ----------
// 嵌页 setup 用 file:ply(pox,dp) 运行时组装地址；ply 等价逻辑：
//   pass = pox.split('+')[1].slice(1)
//   dp 经 base64 解码得 JSON {ct(base64), iv(hex), s(hex 盐)}
//   EVP_BytesToKey(MD5, pass, salt, 48 字节) -> key=前 32(AES-256) + iv=后 16
//   AES-256-CBC 解密 ct、去 PKCS7 填充 -> 真实 master 清单地址
function md5Bytes(input) {
  var msg = Array.prototype.slice.call(input || []);
  var len = msg.length;
  var bitLen = len * 8;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  var lo = bitLen >>> 0; var hi = Math.floor(bitLen / 4294967296) >>> 0;
  msg.push(lo & 255, (lo >>> 8) & 255, (lo >>> 16) & 255, (lo >>> 24) & 255);
  msg.push(hi & 255, (hi >>> 8) & 255, (hi >>> 16) & 255, (hi >>> 24) & 255);
  var a0 = 0x67452301; var b0 = 0xefcdab89; var c0 = 0x98badcfe; var d0 = 0x10325476;
  var S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  var K = [];
  for (var i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
  for (var off = 0; off < msg.length; off += 64) {
    var M = [];
    for (var j = 0; j < 16; j++) M[j] = msg[off + j * 4] | (msg[off + j * 4 + 1] << 8) | (msg[off + j * 4 + 2] << 16) | (msg[off + j * 4 + 3] << 24);
    var A = a0; var B = b0; var C = c0; var D = d0;
    for (var r = 0; r < 64; r++) {
      var F; var g;
      if (r < 16) { F = (B & C) | (~B & D); g = r; }
      else if (r < 32) { F = (D & B) | (~D & C); g = (5 * r + 1) % 16; }
      else if (r < 48) { F = B ^ C ^ D; g = (3 * r + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * r) % 16; }
      var tmp = D; D = C; C = B;
      var sum = (A + F + K[r] + M[g]) | 0;
      B = (B + ((sum << S[r]) | (sum >>> (32 - S[r])))) | 0;
      A = tmp;
    }
    a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0;
  }
  var out = [];
  var xs = [a0, b0, c0, d0];
  for (var xi = 0; xi < 4; xi++) { var x = xs[xi]; for (var bi2 = 0; bi2 < 4; bi2++) out.push((x >>> (bi2 * 8)) & 255); }
  return out;
}

var AES256 = (function () {
  function xt(a) { return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff; }
  function mul(a, b) { var r = 0; while (b) { if (b & 1) r ^= a; a = xt(a); b >>= 1; } return r & 0xff; }
  var SBOX = []; var INV = [];
  for (var a = 0; a < 256; a++) {
    var inv = 0;
    if (a) { for (var b = 1; b < 256; b++) { if (mul(a, b) === 1) { inv = b; break; } } }
    var x = inv;
    var s = x ^ ((x << 1 | x >> 7) & 255) ^ ((x << 2 | x >> 6) & 255) ^ ((x << 3 | x >> 5) & 255) ^ ((x << 4 | x >> 4) & 255) ^ 0x63;
    SBOX[a] = s & 0xff;
  }
  for (var i = 0; i < 256; i++) INV[SBOX[i]] = i;
  function expandKey256(key) {
    var Nk = 8; var Nr = 14;
    var w = [];
    for (var i = 0; i < Nk; i++) w[i] = (key[i * 4] << 24) | (key[i * 4 + 1] << 16) | (key[i * 4 + 2] << 8) | key[i * 4 + 3];
    var rcon = 1;
    for (var ii = Nk; ii < 4 * (Nr + 1); ii++) {
      var tt = w[ii - 1];
      if (ii % Nk === 0) {
        tt = ((tt << 8) | (tt >>> 24)) >>> 0;
        tt = ((SBOX[(tt >>> 24) & 255] << 24) | (SBOX[(tt >>> 16) & 255] << 16) | (SBOX[(tt >>> 8) & 255] << 8) | SBOX[tt & 255]) >>> 0;
        tt = (tt ^ (rcon << 24)) >>> 0;
        rcon = xt(rcon);
      } else if (ii % Nk === 4) {
        tt = ((SBOX[(tt >>> 24) & 255] << 24) | (SBOX[(tt >>> 16) & 255] << 16) | (SBOX[(tt >>> 8) & 255] << 8) | SBOX[tt & 255]) >>> 0;
      }
      w[ii] = (w[ii - Nk] ^ tt) >>> 0;
    }
    return w;
  }
  function invShift(st) {
    var cols = [];
    for (var c = 0; c < 4; c++) cols[c] = [(st[c] >>> 24) & 255, (st[c] >>> 16) & 255, (st[c] >>> 8) & 255, st[c] & 255];
    var rows = [[], [], [], []];
    for (var cc = 0; cc < 4; cc++) for (var rr = 0; rr < 4; rr++) rows[rr][cc] = cols[cc][rr];
    for (var r2 = 0; r2 < 4; r2++) { var t2 = rows[r2].slice(); for (var c2 = 0; c2 < 4; c2++) rows[r2][(c2 + r2) % 4] = t2[c2]; }
    for (var c3 = 0; c3 < 4; c3++) for (var r3 = 0; r3 < 4; r3++) cols[c3][r3] = rows[r3][c3];
    var out = [];
    for (var c4 = 0; c4 < 4; c4++) out[c4] = ((cols[c4][0] << 24) | (cols[c4][1] << 16) | (cols[c4][2] << 8) | cols[c4][3]) >>> 0;
    return out;
  }
  function invSub(st) {
    var out = [];
    for (var c = 0; c < 4; c++) out[c] = ((INV[(st[c] >>> 24) & 255] << 24) | (INV[(st[c] >>> 16) & 255] << 16) | (INV[(st[c] >>> 8) & 255] << 8) | INV[st[c] & 255]) >>> 0;
    return out;
  }
  function invMix(st) {
    var out = [];
    for (var c = 0; c < 4; c++) {
      var b0 = (st[c] >>> 24) & 255; var b1 = (st[c] >>> 16) & 255; var b2 = (st[c] >>> 8) & 255; var b3 = st[c] & 255;
      out[c] = ((mul(b0, 14) ^ mul(b1, 11) ^ mul(b2, 13) ^ mul(b3, 9)) << 24 |
        (mul(b0, 9) ^ mul(b1, 14) ^ mul(b2, 11) ^ mul(b3, 13)) << 16 |
        (mul(b0, 13) ^ mul(b1, 9) ^ mul(b2, 14) ^ mul(b3, 11)) << 8 |
        (mul(b0, 11) ^ mul(b1, 13) ^ mul(b2, 9) ^ mul(b3, 14))) >>> 0;
    }
    return out;
  }
  function decBlock(w, s, Nr) {
    var st = [];
    for (var i = 0; i < 4; i++) st[i] = s[i] >>> 0;
    for (var round = Nr; round >= 1; round--) {
      for (var k = 0; k < 4; k++) st[k] = (st[k] ^ w[round * 4 + k]) >>> 0;
      if (round !== Nr) st = invMix(st);
      st = invShift(st);
      st = invSub(st);
    }
    for (var k2 = 0; k2 < 4; k2++) st[k2] = (st[k2] ^ w[k2]) >>> 0;
    return st;
  }
  function cbcDecrypt(keyBytes, ivBytes, dataBytes) {
    var w = expandKey256(keyBytes);
    var iv = [];
    for (var i = 0; i < 4; i++) iv[i] = ((ivBytes[i * 4] << 24) | (ivBytes[i * 4 + 1] << 16) | (ivBytes[i * 4 + 2] << 8) | ivBytes[i * 4 + 3]) >>> 0;
    var out = []; var prev = iv;
    for (var off = 0; off < dataBytes.length; off += 16) {
      var blk = [];
      for (var j = 0; j < 4; j++) blk[j] = ((dataBytes[off + j * 4] << 24) | (dataBytes[off + j * 4 + 1] << 16) | (dataBytes[off + j * 4 + 2] << 8) | dataBytes[off + j * 4 + 3]) >>> 0;
      var res = decBlock(w, blk, 14);
      res = [(res[0] ^ prev[0]) >>> 0, (res[1] ^ prev[1]) >>> 0, (res[2] ^ prev[2]) >>> 0, (res[3] ^ prev[3]) >>> 0];
      for (var j2 = 0; j2 < 4; j2++) out.push((res[j2] >>> 24) & 255, (res[j2] >>> 16) & 255, (res[j2] >>> 8) & 255, res[j2] & 255);
      prev = blk;
    }
    return out;
  }
  return { cbcDecrypt: cbcDecrypt };
})();

function evpBytesToKey(password, salt, total) {
  var pw = utf8EncodeBytes(String(password || ''));
  var sl = Array.prototype.slice.call(salt || []);
  var out = []; var prev = [];
  while (out.length < total) {
    prev = md5Bytes(prev.concat(pw, sl));
    out = out.concat(prev);
  }
  return out.slice(0, total);
}

// ply 等价：pox/dp -> 真实 master 清单地址；失败返回 ''（绝不输出半截地址）
function decryptVideplayDp(pox, dp) {
  try {
    var parts = String(pox || '').split('+');
    if (parts.length < 3) return '';
    var pass = parts[1].slice(1);
    if (!pass) return '';
    var json = JSON.parse(utf8DecodeBytes(b64DecodeBytes(String(dp || ''))));
    if (!json || !json.ct || !json.s) return '';
    var ct = b64DecodeBytes(json.ct);
    var salt = hexDecodeBytes(json.s);
    if (!ct.length || ct.length % 16 !== 0 || salt.length !== 8) return '';
    var dk = evpBytesToKey(pass, salt, 48);
    var plain = AES256.cbcDecrypt(dk.slice(0, 32), dk.slice(32, 48), ct);
    var pad = plain[plain.length - 1];
    var cut = (pad >= 1 && pad <= 16) ? plain.slice(0, plain.length - pad) : plain;
    var text = utf8DecodeBytes(cut);
    var url = text;
    if (text.charAt(0) === '"') {
      try { url = JSON.parse(text); } catch (e) { url = text.replace(/^"|"$/g, '').replace(/\\\//g, '/'); }
    } else url = text.replace(/\\\//g, '/');
    if (!/^https?:\/\/[^"'\\\s<>]+\/v-master\.m3u8\/[A-Za-z0-9_\-\.%=]+/i.test(url)) return '';
    return url;
  } catch (e) { return ''; }
}

// 解包文本里直接给出的带 token master（/o/ 或 /ved/，含 dual 宿主）；没有返回 ''
function masterFromUnpacked(text) {
  var m = String(text || '').match(/https:\/\/(?:api\.videplay\.us\/(?:o|ved)|dual\.streamhx\.win\/o)\/v-master\.m3u8\/[A-Za-z0-9_\-\.%=]+/i);
  return m ? m[0] : '';
}

function looksLikePlaylist(text) {
  return typeof text === 'string' && text.indexOf('#EXTM3U') >= 0;
}

async function fetchText(url, headers, timeoutMs) {
  var ctl = new AbortController();
  var timer = setTimeout(function () { ctl.abort(); }, timeoutMs || 10000);
  try {
    var r = await fetch(url, { headers: headers, signal: ctl.signal, redirect: 'follow' });
    var text = await r.text();
    return { status: r.status, text: text, finalUrl: r.url || url };
  } finally {
    clearTimeout(timer);
  }
}

// ---------- 播放列表改写 ----------
// 伪装分片判定：上游路径以图片/无类型扩展名结尾（tiktokcdn 的 .image、
// streamwish 的无扩展名 seg-1-f2-v1 之类），内容实为 TS。密钥（.key）与
// 初始化段不在此列（走 URI="..." 分支，保持原 /s?u= 形态）。
function isDisguisedSegment(abs) {
  try {
    var path = new URL(abs).pathname;
    return /\.(png|jpe?g|gif|webp|bmp|bin|image)$/i.test(path);
  } catch (e) {
    return false;
  }
}

// 伪装分片的回指文件名：去掉原扩展名、换成 .ts（…-origin.image → …-origin.ts；
// 无扩展名直接加 .ts）
function tsFileName(abs) {
  try {
    var path = new URL(abs).pathname;
    var base = path.split('/').pop() || 'seg';
    try { base = decodeURIComponent(base); } catch (e) { /* 保持原样 */ }
    base = base.replace(/[^A-Za-z0-9._-]+/g, '_');
    if (!base) base = 'seg';
    return base.replace(/\.[^.]*$/, '') + '.ts';
  } catch (e) {
    return 'seg.ts';
  }
}

function isPlaylistUrl(abs, prevIsStreamInf) {
  if (prevIsStreamInf) return true;
  try {
    var path = new URL(abs).pathname;
    return /\.m3u8(\/|$)/i.test(path) || /\.txt$/i.test(path);
  } catch (e) {
    return false;
  }
}

function rewritePlaylist(text, playlistUrl, embedUrl, selfOrigin) {
  var enc = encodeURIComponent;
  function wrap(abs, prevIsStreamInf) {
    if (isPlaylistUrl(abs, prevIsStreamInf)) {
      return selfOrigin + '/p?u=' + enc(abs) + '&e=' + enc(embedUrl);
    }
    // 其余一律走 /s/<名>.ts：伪装分片（.image/.png）与无扩展名分片都在此列；
    // Content-Type 与 PNG 头剥离由 handleS 按实测字节决定。
    return selfOrigin + '/s/' + enc(tsFileName(abs)) + '?u=' + enc(abs) + '&e=' + enc(embedUrl);
  }
  function resolve(uri) {
    try { return new URL(uri, playlistUrl).href; } catch (e) { return null; }
  }
  var lines = text.split('\n');
  var out = [];
  var prevStreamInf = false;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    var t = line.trim();
    if (!t) { out.push(line); prevStreamInf = false; continue; }
    if (t.charAt(0) === '#') {
      out.push(line.replace(/URI="([^"]+)"/g, function (m0, uri) {
        var abs = resolve(uri);
        if (!abs) return m0;
        return 'URI="' + selfOrigin + '/s?u=' + enc(abs) + '&e=' + enc(embedUrl) + '"';
      }));
      prevStreamInf = t.indexOf('#EXT-X-STREAM-INF') === 0;
      continue;
    }
    var abs2 = resolve(t);
    out.push(abs2 ? wrap(abs2, prevStreamInf) : line);
    prevStreamInf = false;
  }
  return out.join('\n');
}

function playlistResponse(text, playlistUrl, embedUrl, selfOrigin) {
  return new Response(rewritePlaylist(text, playlistUrl, embedUrl, selfOrigin), {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.apple.mpegurl',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

function errText(msg, status) {
  return new Response(msg, { status: status || 502, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Access-Control-Allow-Origin': '*' } });
}


// 设备侧现解 videplay：嵌页与 master 同手机 IP 取数（token 绑 IP，Worker/VM 跨 IP 取 master 404）
async function resolveVideplayLocal(embedUrl, durl) {
  try {
    var page = await getText(embedUrl, durl);
    if (!page) return [];
    var master = "";
    var px = page.match(/(?:let|var)\s+pox\s*=\s*'([^']+)'/);
    var dp = page.match(/(?:let|var)\s+dp\s*=\s*'([^']+)'/);
    if (px && dp) master = decryptVideplayDp(px[1], dp[1]);
    if (!master) master = masterFromUnpacked(page);
    if (!master) return [];
    var pl = await getText(master, embedUrl);
    if (!pl || pl.indexOf("#EXTM3U") < 0) return [];
    var variants = parseMasterVariants(pl);
    var rows = [];
    for (var i = 0; i < variants.length; i++) {
      var abs = absVariantUrl(variants[i].url, master);
      if (abs) rows.push({ name: variants[i].name, url: abs });
    }
    if (!rows.length && pl.indexOf("#EXTINF") >= 0) rows.push({ name: "正片", url: master });
    return rows;
  } catch (e) { return []; }
}

// loadDetail 只取详情页、不逐线解析：取标题/封面/embed 地址，出一集“正片”
// 与一集嗅探兜底；点集时 stream 模块 loadResource 按清晰度现解。详情页本身
// 站方就慢（实测 3~19 秒），只取一次、不再串行跟 embed/master。
// 集 token 形如 <embed>@@<durl>（embed 地址不含 "@@"，可安全切分）。

function taxAbs(u) {
  var s = String(u || "").split("#")[0];
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.charAt(0) === "/") return HOST + s;
  return HOST + "/" + s;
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
  var baseHost = String(HOST || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(String(html || ""))) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    if (/^more videos with/i.test(name)) continue;
    var abs = taxAbs(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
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
    // AVDB 样式：点按演员/分类 → 打开该演员/分类的全部影片。
    try {
      var taxUrl = unwrapLink(link);
      if (taxUrl && (TAX_ACTRESS_RE.test(taxUrl) || TAX_GENRE_RE.test(taxUrl))) {
        var taxIsActress = TAX_ACTRESS_RE.test(taxUrl);
        var taxName = taxNameOf(taxUrl);
        var taxWorks = await loadList({ path: taxPathOf(taxUrl), page: 1 });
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

  var rawBare = unwrapLink(link);
  if (rawBare && rawBare.indexOf("/") < 0 && rawBare.indexOf(":") < 0 && !/-\d/.test(rawBare)) {
    var bSlug = slugifyName(rawBare);
    var bWorks = [];
    if (bSlug) bWorks = await loadList({ path: "actor/" + bSlug, page: 1 });
    if (!Array.isArray(bWorks) || !bWorks.length || bWorks[0].id === "empty") {
      if (bSlug) bWorks = await loadList({ path: "tag/" + bSlug, page: 1 });
    }
    if (!Array.isArray(bWorks) || !bWorks.length || bWorks[0].id === "empty") bWorks = await search({ keyword: rawBare, page: 1 });
    return {
      id: rawBare, type: "detail", mediaType: "movie", title: rawBare, link: rawBare,
      description: "演员 · 共 " + bWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "empty"; }).length + " 部作品",
      videoUrl: "", childItems: [], relatedItems: bWorks
    };
  }

  var raw = unwrapLink(link);
  try {
    var durl = /^https?:\/\//i.test(raw) ? raw : HOST + "/" + raw.replace(/^\/+/, "");
    var slug = durl.replace(/^https:\/\/javcc\.me\//, "").replace(/\/+$/, "");
    var html = await getText(durl, HOST + "/");
    if (!html) return { id: raw, type: "url", title: "请求错误", description: "详情页取不到" };
    var title = "";
    var ogt = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
    if (ogt) title = stripTags(ogt[1]);
    if (!title) { var tm = html.match(/<title>([\s\S]{0,400}?)<\/title>/i); if (tm) title = stripTags(tm[1]).replace(/\s*-\s*JAVCC\.ME\s*$/i, ""); }
    if (!title) title = slug;
    var pic = "";
    var ogi = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (ogi) pic = ogi[1];
    var embedUrl = extractEmbedUrl(html);
    if (!embedUrl) return { id: raw, type: "url", title: title, description: "未找到播放地址" };
    var token = embedUrl + "@@" + durl;
    // v1.0.3：详情现解 Worker /v 回的 master（与 loadResource 同一套 parseMasterVariants），
    // 按实测变体出集，每集 videoUrl 为变体绝对地址；单档 master（只有 EXTINF）出一集正片，
    // videoUrl 即 Worker /v 地址本身；Worker 未解出时只留 REX episodes 的正片 + 嗅探 token，
    // 不造 seasons（无可播地址不假装有集）。
    var vurl = workerVUrl(embedUrl, durl);
    var localRows = await resolveVideplayLocal(embedUrl, durl);
    var pl = "";
    var variants = [];
    if (localRows.length) {
      variants = localRows.map(function (r) { return { name: r.name, url: r.url }; });
    } else {
      pl = await getText(vurl, embedUrl);
      variants = (pl && pl.indexOf("#EXTM3U") >= 0) ? parseMasterVariants(pl) : [];
    }
    var eps = [];
    var sEps = [];
    var items = [];
    var i;
    for (i = 0; i < variants.length; i++) {
      var vName = variants[i].name;
      var vAbs = absVariantUrl(variants[i].url, vurl);
      if (!vAbs) continue;
      eps.push({ name: vName, id: token + "@@" + vName, link: token + "@@" + vName });
      sEps.push({ title: vName, videoUrl: vAbs, episodeNumber: sEps.length + 1 });
      items.push({ id: vAbs, type: "url", title: title + " " + vName, name: vName, mediaType: "movie", seasonNumber: 1, episodeNumber: sEps.length, videoUrl: vAbs, link: vAbs, posterPath: pic, coverUrl: pic });
    }
    if (!sEps.length && pl && pl.indexOf("#EXTINF") >= 0) {
      eps.push({ name: "正片", id: token, link: token });
      sEps.push({ title: "正片", videoUrl: vurl, episodeNumber: 1 });
      items.push({ id: vurl, type: "url", title: title + " 正片", name: "正片", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, videoUrl: vurl, link: vurl, posterPath: pic, coverUrl: pic });
    }
    var result = {
      id: raw, type: "detail", title: title, link: durl,
      posterPath: pic, coverUrl: pic, backdropPath: pic, description: title,
      videoUrl: sEps.length ? sEps[0].videoUrl : "", playerType: "app"
    };
    if (sEps.length) {
      result.episodes = eps;
      result.seasons = [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }];
      result.episodeItems = items;
      result.childItems = items;
    } else {
      result.episodes = [
        { name: "正片", id: token, link: token },
        { name: "网页嗅探·兜底", id: "sniff:" + durl, link: "sniff:" + durl }
      ];
    }
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) result.peoples = tax.peoples;
    if (tax.genreItems.length) result.genreItems = tax.genreItems;
    return result;
  } catch (e) {
    return { id: raw || "err", type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// stream 模块入口：点集时现解。取 Worker /v 回的 master，按实测 RESOLUTION
// 分档出流（1080p/720p/480p 由高到低，单档只出一行，绝不编造）；Worker
// /v 已把变体改写为 /p、把分片改写为 /s/<名>.ts（剥 PNG 头），这里直接用
// 其地址，不再二次包装。Worker 未解出（dual 502 死后端等）时交嗅探兜底。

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
    var exact = ["javcc-hls.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["javcc.me"];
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
  if (typeof params === "string") params = { link: params };
  params = params || {};
  var raw = params.link || params.url || params.id || "";
  if (!raw && params.item) raw = params.item.link || params.item.id || params.item.url || "";
  raw = String(raw || "").trim();
  if (!raw) return [];
  if (/^https?:\/\//.test(raw) && (raw.indexOf(".m3u8") >= 0 || raw.indexOf(WORKER) === 0)) {
    return [{ name: "播放", url: raw, playerType: "app", customHeaders: { "User-Agent": UA } }];
  }
  if (raw.indexOf("sniff:") === 0) {
    var sd = raw.slice(6);
    return sd ? sniffRow(sd) : [];
  }
  var embed = "";
  var durl = "";
  var at = raw.indexOf("@@");
  if (at > 0) { embed = raw.slice(0, at); durl = raw.slice(at + 2); }
  if (!embed || !/^https?:\/\//.test(embed)) {
    // 旧 token 或只有详情地址：重抓详情页取 embed
    durl = /^https?:\/\//.test(raw) ? raw : HOST + "/" + raw.replace(/^\/+/, "");
    var html = await getText(durl, HOST + "/");
    if (!html) return sniffRow(durl);
    embed = extractEmbedUrl(html);
    if (!embed) return sniffRow(durl);
  }
  if (!durl) durl = HOST + "/";
  var local = await resolveVideplayLocal(embed, durl);
  if (local.length) {
    var lrows = [];
    for (var li = 0; li < local.length; li++) {
      lrows.push({ name: local[li].name, url: local[li].url, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": embed } });
    }
    lrows.push({ name: "代理·兜底", url: workerVUrl(embed, durl), playerType: "system", customHeaders: { "User-Agent": UA, "Referer": embed } });
    return lrows;
  }
  var vurl = workerVUrl(embed, durl);
  var pl = await getText(vurl, embed);
  if (!pl || pl.indexOf("#EXTM3U") < 0) return sniffRow(durl);
  var variants = parseMasterVariants(pl);
  if (variants.length) {
    var rows = [];
    for (var i = 0; i < variants.length; i++) {
      rows.push({ name: variants[i].name, url: variants[i].url, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": embed } });
    }
    return rows;
  }
  if (pl.indexOf("#EXTINF") >= 0) {
    return [{ name: "正片", url: vurl, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": embed } }];
  }
  return sniffRow(durl);
}
