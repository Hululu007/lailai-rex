// JavXXX REX 版（2026-12-03 依猫源 py_javxxx 新鲜写）
// 站：javxxx.me（WordPress + spacex）。播放链：详情 #player-wrapper 的
// data-ts-live 经 fme（RC4，后缀 _0x48107a）得 sources token ->
// POST /api/play/ {sources, ep, ver=2} -> data 经 fme（后缀 'undefined'）
// 得 video.javxxx.me iframe -> #jwplayer data-config 解密（RC4，
// key=reverse(btoa(btoa(path+search).substring(6,22)+'_0x59a0e4'))）
// -> src base64 JSON [{file,type,label}]。MP4（streamtape）跟跳到最终
// tapecontent 直链；HLS 经 jxrelay 中转（2026-12-06：jxrelay var 自指/密钥
// 404/MP4 Range 三 bug 已修，猫源同款中转先行已真机定版；旧直链在中转不通时回落）。
// 大屁股三 tag 合并（big-ass FC2 + big-asses 番号 + huge-butt 番号）；
// 巨臀两 tag 合并（nice-butt 番号 + beautiful-buttocks FC2）；巨尻单 tag huge-butt。
// 分类 v 号动态解析（首页 /v<n>/category/<slug>/），默认值回落。
// 1.1.2（2026-12-05）：① resolveEpOnce 解 reserve 备 embed、优先 HLS——
//   主 embed 几乎全是 streamtape MP4，HLS 藏在备 embed 里，旧版超 9 成片只出 MP4 线
//   播不了；② 封面改 src 小缩略图（pics.pornfhd.com 约 16KB），原 data-wpsrc 原图
//   约 300KB、一页 7-11MB 拖断 VPN 且封面全灰；③ loadResource 用行缓存（90 秒），
//   不再每次重解详情；④ 手机直铸令牌时 HLS 直出直链、不走 Worker（Worker /h 每跳
//   2-9 秒、首帧 12-17 秒必转圈），Vercel 铸的才走 Worker。
// 1.1.3（2026-12-05）：① 1.1.2 的直出判断只认 postPlayApi 的出口（jxMintVia），
//   但 m3u8 的 token 绑的是取嵌页那次请求的出口——POST 直连、嵌页走 Vercel 时
//   token 绑 Vercel IP，手机直取必 403，上一版却直接回直链，全部转圈，只有
//   主嵌页本身直连的 JUFE-526 能播。修法：线路自带 via，两边都直连才算手机
//   绑定、直出直链，否则走 Worker /resolve2；② 其余同 1.1.2。
// 1.1.5（2026-12-06，同步猫源定版）：① loadResource 中转先行——点播先花 ≤10 秒验
//   jxrelay master/片头，通则直接回中转，不通才走旧路重解详情（猫源真机已证：中转排
//   最后就等不到它；jxrelay var 自指/密钥 404/MP4 Range 502 三 bug 已修，mmkz-168、
//   gvh-456 整链验通）；② 中转按点中的集选源（MP4 集 idx=1，HLS 集 idx=0）；③ 删 1.1.4
//   loadResource 里只算不用、恒直出直链的 phoneBound 死代码。
// 1.1.6（2026-12-06）：详情不再手机侧 POST 现铸——旧版 loadDetail 先 POST /api/play/
//   解行（令牌绑 Vercel 出口、集带必 403 的直链），点播 loadResource 再验中转，详情 POST
//   与中转现铸撞站方 60 秒限流，中转验不过就落串行旧路超时，App 显示按需解析播不了
//   （猫源 12-05 已证此撞车、详情只 GET、点播才铸）。改照猫源：详情只 GET 取元数据与
//   场景，集直接带 jxrelay 真地址（详情时并行探 master 出真实档位集 var= 变体直达、
//   探 MP4 出 MP4 集），点播 loadResource 直接回集地址（中转服务端现铸+240 秒缓存+
//   403 自动重铸），不再探活、不再重解详情。探不到才回落旧解行路。
WidgetMetadata = {
  id: "lai_javxxx",
  title: "JavXXX",
  version: "1.1.7",
  requiredVersion: "0.0.1",
  description: "JavXXX：无码流出、LTX、巨尻、巨臀、大屁股、巨乳、演员及全站分类/标签/片商",
  author: "lai",
  site: "https://www.javxxx.me",
  detailCacheDuration: 600,
  modules: [
    { id: "leak", title: "无码流出", functionName: "loadLeak", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "ltx", title: "LTX", functionName: "loadLtx", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "hugebutt", title: "巨尻", functionName: "loadHugeButt", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "nicebutt", title: "巨臀", functionName: "loadNiceButt", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "bigass", title: "大屁股", functionName: "loadBigAss", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "bigtits", title: "巨乳", functionName: "loadBigTits", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "censored", title: "Censored", functionName: "loadCensored", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "uncensored", title: "Uncensored", functionName: "loadUncensored", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "amateur", title: "Amateur", functionName: "loadAmateur", cacheDuration: 600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "tags", title: "标签", functionName: "loadTagIndex", cacheDuration: 3600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "studios", title: "片商", functionName: "loadStudioIndex", cacheDuration: 3600, params: [{ name: "page", title: "页码", type: "page" }] },
    { id: "actress", title: "演员", functionName: "loadActressIndex", cacheDuration: 3600, params: [{ name: "page", title: "页码", type: "page" }] }
  ],
  search: {
    title: "搜索",
    functionName: "searchVideos",
    params: [
      { name: "keyword", title: "关键词", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

var HOST = "https://www.javxxx.me";
var JINA = "https://r.jina.ai/";
var JX_FETCH = "https://javxxx-fetch.li768435813.workers.dev"; // javxxx-fetch Worker v6.13（maxstream 已放行）：HLS 服务端现铸现取，令牌绑 Worker 出口
var JX_RELAY = "https://f4-sess-acme-a76e1.vercel.app/api/jxrelay"; // jxrelay（Vercel）：同出口铸造+取流，var/密钥/MP4 Range 已修，猫源定版同款中转
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var V_DEFAULT = {
  "censored": "v38", "uncensored": "v9", "amateur": "v35",
  "english-subtitle": "v18", "chinese-subtitle": "v23", "subtitle-indonesia": "v9",
  "fc2-ppv": "v36", "decensored": "v19", "uncensored-leaked": "v12"
};
var vMapCache = null;
var taxCache = { ts: 0, tags: null, studios: null };
// 最近一次 /api/play/ 铸令牌的出口（按 slug 存，不用全局——连开两部片会互相覆盖）：
// 'direct'（手机直连，令牌绑手机 IP，直链可播）或 'vercel'（Vercel 中转铸的，
// 令牌绑 Vercel IP，直链必 403、须走 Worker）。loadResource 据此决定直出还是走 Worker。
var jxMintVia = {};
// 详情解析行缓存（slug -> {rows, ts}，90 秒）：loadDetail 已解过的行，
// loadResource 不再重 POST、重取 iframe（旧版每次点播都重解 3-8 秒，首点必转圈）。
var jxRowsCache = {};

function t(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
function stripTags(s) { return t(String(s || "").replace(/<[^>]+>/g, " ")); }
function absUrl(u, base) {
  u = String(u || "").trim();
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  var b = base || HOST;
  return b + (u.charAt(0) === "/" ? u : "/" + u);
}
function hostOf(u) {
  var m = String(u || "").match(/^https?:\/\/([^\/]+)/i);
  return m ? m[1].toLowerCase() : "";
}
function isCfBlock(s) { return /Just a moment|Attention Required|challenges\.cloudflare/i.test(s || ""); }
function isRealHtml(s) {
  if (!s || typeof s !== "string") return false;
  if (isCfBlock(s)) return false;
  if (s.length < 1000) return false;
  return true;
}
function hostOfManual(u) { var m = String(u || "").match(/^https?:\/\/([^/:?#]+)/i); return m ? m[1].toLowerCase() : ""; }
function originOfManual(u) { var m = String(u || "").match(/^(https?:\/\/[^/]+)/i); return m ? m[1] : ""; }
function bodyOf(res) {
  if (!res || res.data == null) return "";
  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}

async function httpGet(url, headers, timeoutMs) {
  try {
    var res = await Widget.http.get(url, { headers: headers || { "User-Agent": UA }, timeout: timeoutMs || 20000 });
    return bodyOf(res);
  } catch (e) { return ""; }
}
// 取页：直连优先，失败走 jina HTML（回完整 HTML 含 data-ts-live）
async function getText(url, referer) {
  var direct = await httpGet(url, {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || HOST + "/"
  }, 15000);
  if (isRealHtml(direct)) return direct;
  var jh = await httpGet(JINA + url, { "User-Agent": UA, "x-respond-with": "html" }, 30000);
  if (jh && jh.length > 1000 && !isCfBlock(jh) && /thumb-block|player-wrapper|video-img/.test(jh)) return jh;
  var jf = await httpGet("https://f4-sess-acme-a76e1.vercel.app/api/jfetch?u=" + encodeURIComponent(url), { "User-Agent": UA }, 30000);
  if (jf && jf.length > 1000 && !isCfBlock(jf) && /thumb-block|player-wrapper|video-img/.test(jf)) return jf;
  return direct && direct.length > 1000 ? direct : "";
}

// ---------- base64 / RC4（纯 JS）----------
var B64A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64ToBytes(b64) {
  var clean = String(b64 || "").replace(/[^A-Za-z0-9+\/=]/g, "");
  var out = [];
  for (var i = 0; i + 4 <= clean.length; i += 4) {
    var c0 = B64A.indexOf(clean[i]), c1 = B64A.indexOf(clean[i + 1]);
    var c2 = clean[i + 2] === "=" ? 0 : B64A.indexOf(clean[i + 2]);
    var c3 = clean[i + 3] === "=" ? 0 : B64A.indexOf(clean[i + 3]);
    if (c0 < 0 || c1 < 0 || c2 < 0 || c3 < 0) return [];
    out.push((c0 << 2) | (c1 >> 4));
    if (clean[i + 2] !== "=") out.push(((c1 & 15) << 4) | (c2 >> 2));
    if (clean[i + 3] !== "=") out.push(((c2 & 3) << 6) | c3);
  }
  return out;
}
function bytesToB64(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var b0 = bytes[i], b1 = i + 1 < bytes.length ? bytes[i + 1] : 0, b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += B64A[b0 >> 2] + B64A[((b0 & 3) << 4) | (b1 >> 4)] +
      (i + 1 < bytes.length ? B64A[((b1 & 15) << 2) | (b2 >> 6)] : "=") +
      (i + 2 < bytes.length ? B64A[b2 & 63] : "=");
  }
  return out;
}
function strToBytes(s) {
  var out = [];
  for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i) & 0xff);
  return out;
}
function bytesToStr(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i]);
  return out;
}
function rc4(keyBytes, dataBytes) {
  var S = [];
  var i, j;
  for (i = 0; i < 256; i++) S[i] = i;
  j = 0;
  for (i = 0; i < 256; i++) {
    j = (j + S[i] + keyBytes[i % keyBytes.length]) & 0xff;
    var tmp = S[i]; S[i] = S[j]; S[j] = tmp;
  }
  var out = [];
  i = 0; j = 0;
  for (var n = 0; n < dataBytes.length; n++) {
    i = (i + 1) & 0xff;
    j = (j + S[i]) & 0xff;
    var tmp2 = S[i]; S[i] = S[j]; S[j] = tmp2;
    out.push(dataBytes[n] ^ S[(S[i] + S[j]) & 0xff]);
  }
  return out;
}
function fme(tsId, encB64, isFirst) {
  var suffix = isFirst ? "_0x48107a" : "undefined";
  var keyB64 = bytesToB64(strToBytes(String(tsId) + suffix));
  var keyStr = keyB64.split("").reverse().join("");
  var keyBytes = strToBytes(keyStr);
  var cipher = b64ToBytes(encB64);
  if (!cipher.length || !keyBytes.length) return "";
  var mid = rc4(keyBytes, cipher);
  var plain = b64ToBytes(bytesToStr(mid));
  if (!plain.length) return "";
  return bytesToStr(plain);
}
function configDecrypt(blob, iframeAbs) {
  try {
    var m = String(iframeAbs || "").match(/^https?:\/\/[^\/]+([^?#]*)(\?[^#]*)?/);
    var pathSearch = (m ? m[1] : "") + (m && m[2] ? m[2] : "");
    var keyStr = bytesToB64(strToBytes(pathSearch)).substring(6, 22);
    var keyB64 = bytesToB64(strToBytes(keyStr + "_0x59a0e4"));
    var keyBytes = strToBytes(keyB64.split("").reverse().join(""));
    var cipher = b64ToBytes(blob);
    if (!cipher.length || !keyBytes.length) return null;
    var plain = b64ToBytes(bytesToStr(rc4(keyBytes, cipher)));
    if (!plain.length) return null;
    return JSON.parse(bytesToStr(plain));
  } catch (e) { return null; }
}

// ---------- 分类 v 号 ----------
function parseVMap(html) {
  var m = {};
  var re = /\/(v\d+)\/category\/([a-z0-9\-]+)\//gi;
  var mm;
  while ((mm = re.exec(html || "")) !== null) {
    var slug = mm[2].toLowerCase();
    if (!m[slug]) m[slug] = mm[1];
  }
  return m;
}
async function getVMap(force) {
  if (vMapCache && !force) return vMapCache;
  var html = await getText(HOST + "/", HOST + "/");
  vMapCache = parseVMap(html);
  return vMapCache;
}
function vFor(slug, vmap) {
  var s = String(slug || "").toLowerCase();
  if (vmap && vmap[s]) return vmap[s];
  return V_DEFAULT[s] || "";
}

// ---------- 列表解析 ----------
function parseCards(html) {
  var items = [];
  if (!html) return items;
  var seen = {};
  var blocks = String(html).split(/thumb-block/);
  for (var i = 1; i < blocks.length; i++) {
    var b = blocks[i];
    var hm = b.match(/href="(?:https?:\/\/[^"]*)?\/video\/([a-z0-9\-]+)\/?"/i);
    if (!hm) continue;
    var slug = hm[1].toLowerCase();
    if (seen[slug]) continue;
    seen[slug] = 1;
    var cover = "";
    // 2026-12-05 封面修：站方 src 是 pics.pornfhd.com 小缩略图（约 16KB），
    // data-wpsrc 是 i*.wp.com 原图（约 300KB）；一页 24-37 张原图共 7-11MB，
    // 手机经 VPN 并发拉取必超时、封面全灰、还拖断 VPN。改 src（小图）优先，
    // src 是占位（data:/svg/404）时再回落 data-wpsrc。
    var srcM = b.match(/<img[^>]*?\ssrc="([^"]+)"/i);
    var srcV = srcM ? srcM[1] : "";
    if (srcV && srcV.indexOf("data:") !== 0 && !/\/404\.png$/i.test(srcV) && !/\.svg(\?|#|$)/i.test(srcV)) cover = srcV;
    if (!cover) {
      // 注意：不用 /<img[^>]+src=/ 兜底——贪婪匹配会吃到 data-notsrc 的 404.png
      // （实测坐实：/j/list 因此回空封面）。src 已在上面用非贪婪 \ssrc= 取过。
      var cm = b.match(/data-wpsrc="([^"]+)"/i) || b.match(/data-lazy-src="([^"]+)"/i) || b.match(/data-src="([^"]+)"/i) || b.match(/srcset="([^"\s,]+)/i);
      if (cm) cover = cm[1];
    }
    if (/^blob:|\.svg($|\?)/i.test(cover)) cover = "";
    cover = absUrl(cover.replace(/&amp;/g, "&"), HOST);
    var title = "";
    var tm = b.match(/<a[^>]+title="([^"]+)"/i) || b.match(/<h3[^>]*>\s*<a[^>]*>([^<]+)<\/a>/i);
    if (tm) title = stripTags(tm[1]);
    var dur = "";
    var dm = b.match(/video-duration[^>]*>([^<]+)</i);
    if (dm) dur = t(dm[1]);
    var link = HOST + "/video/" + slug + "/";
    items.push({
      id: "jx_" + slug,
      type: "url",
      mediaType: "movie",
      title: title || slug.toUpperCase(),
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      remark: dur,
      description: "",
      link: link
    });
  }
  return items;
}
function errItem(msg) {
  return [{ id: "err", type: "url", mediaType: "movie", title: msg || "加载失败，请稍后重试", posterPath: "", coverUrl: "", backdropPath: "", remark: "", description: "", link: "" }];
}
async function listFromUrl(url) {
  var html = await getText(url, HOST + "/");
  var items = parseCards(html);
  return items.length ? items : errItem("暂时无法加载");
}
async function loadCategory(slug, page) {
  var pg = Math.max(1, parseInt(page, 10) || 1);
  var v = vFor(slug, null);
  var url = HOST + "/" + v + "/category/" + slug + "/" + (pg > 1 ? "page/" + pg + "/" : "");
  var html = await getText(url, HOST + "/");
  var items = parseCards(html);
  if (!items.length && pg === 1) {
    var vmap2 = await getVMap(true);
    var v2 = vFor(slug, vmap2);
    if (v2 && v2 !== v) {
      html = await getText(HOST + "/" + v2 + "/category/" + slug + "/", HOST + "/");
      items = parseCards(html);
    }
  }
  return items.length ? items : errItem("暂时无法加载");
}
async function loadLeak(p) { return loadCategory("uncensored-leaked", p && p.page); }
async function loadLtx(p) { return loadCategory("decensored", p && p.page); }
async function loadCensored(p) { return loadCategory("censored", p && p.page); }
async function loadUncensored(p) { return loadCategory("uncensored", p && p.page); }
async function loadAmateur(p) { return loadCategory("amateur", p && p.page); }
// 归一化番号（去重用）：去连字符/下划线、去 -decensored 后缀、数字段去前导零
function jxNormCode(slug) {
  var s = String(slug || "").toLowerCase().replace(/[-_]/g, "");
  s = s.replace(/decensored$/, "");
  var m = s.match(/^(.*?)(\d+)$/);
  if (m) {
    var num = m[2].replace(/^0+/, "") || "0";
    return m[1] + num;
  }
  return s;
}
function jxDedupeByCode(list) {
  var seen = {};
  var out = [];
  for (var i = 0; i < (list || []).length; i++) {
    var it = list[i];
    var id = String(it.link || it.id || "");
    var parts = id.split("/").filter(function (x) { return !!x; });
    var slug = parts.length ? parts[parts.length - 1] : "";
    var key = jxNormCode(slug);
    if (!key || seen[key]) continue;
    seen[key] = 1;
    out.push(it);
  }
  return out;
}
// 合并多个 tag 页（大屁股/巨臀），交错去重；返回 { list, pagecount }
async function jxMergeTags(tagSlugs, pg) {
  var fetched = [];
  for (var i = 0; i < tagSlugs.length; i++) {
    var ts = tagSlugs[i];
    var url = HOST + "/tag/" + ts + "/" + (pg > 1 ? "page/" + pg + "/" : "");
    try {
      var items = await listFromUrl(url);
      fetched.push(items);
    } catch (e) { fetched.push([]); }
  }
  var merged = [];
  var idx = 0;
  var added = true;
  while (added) {
    added = false;
    for (var j = 0; j < fetched.length; j++) {
      if (idx < fetched[j].length) { merged.push(fetched[j][idx]); added = true; }
    }
    idx++;
  }
  return jxDedupeByCode(merged);
}
var TAG_MERGE = {
  "big-ass": ["big-ass", "big-asses", "huge-butt"],
  "nice-butt": ["nice-butt", "beautiful-buttocks"]
};
async function loadHugeButt(p) {
  var pg = Math.max(1, parseInt(p && p.page, 10) || 1);
  return listFromUrl(HOST + "/tag/huge-butt/" + (pg > 1 ? "page/" + pg + "/" : ""));
}
async function loadNiceButt(p) {
  var pg = Math.max(1, parseInt(p && p.page, 10) || 1);
  return jxMergeTags(TAG_MERGE["nice-butt"], pg);
}
async function loadBigAss(p) {
  var pg = Math.max(1, parseInt(p && p.page, 10) || 1);
  return jxMergeTags(TAG_MERGE["big-ass"], pg);
}
async function loadBigTits(p) {
  var pg = Math.max(1, parseInt(p && p.page, 10) || 1);
  return listFromUrl(HOST + "/tag/big-tits/" + (pg > 1 ? "page/" + pg + "/" : ""));
}
async function searchVideos(params) {
  params = params || {};
  var kw = t(params.keyword || params.wd || "");
  if (!kw) return [];
  var pg = Math.max(1, parseInt(params.page, 10) || 1);
  return listFromUrl(HOST + "/?s=" + encodeURIComponent(kw) + (pg > 1 ? "&paged=" + pg : ""));
}

// ---------- 标签/片商索引（筛选小卡片）----------
function taxCard(token, name) {
  return { id: token, type: "url", mediaType: "movie", title: name, name: name, link: token, posterPath: "", coverUrl: "", backdropPath: "", remark: "", description: "" };
}
function taxPairs(html, re) {
  var out = [];
  var seen = {};
  var m;
  while ((m = re.exec(html || "")) !== null) {
    var slug = m[1].toLowerCase();
    var name = stripTags(m[2]);
    if (!slug || !name || seen[slug]) continue;
    seen[slug] = 1;
    out.push({ slug: slug, name: name });
    if (out.length >= 400) break;
  }
  return out;
}
async function loadTaxonomy() {
  if (taxCache.tags && Date.now() - taxCache.ts < 30 * 60 * 1000) return taxCache;
  try {
    var th = await getText(HOST + "/tags/", HOST + "/");
    var tags = taxPairs(th, /href="[^"]*\/tag\/([a-z0-9\-]+)\/"[^>]*>([^<]{1,40})</gi);
    if (tags.length) taxCache.tags = tags;
  } catch (e) { /* 回落 */ }
  try {
    var sh = await getText(HOST + "/studios/", HOST + "/");
    var studios = taxPairs(sh, /href="[^"]*(\/v\d+\/studio\/[a-z0-9\-]+\/)"[^>]*>([^<]{1,40})</gi);
    if (studios.length) taxCache.studios = studios;
  } catch (e) { /* 回落 */ }
  try {
    var ah = await getText(HOST + "/pornstars/", HOST + "/");
    var actresses = [];
    var seenA = {};
    var reA = /href="[^"]*\/pornstar\/([a-z0-9\-]+)\/"[^>]*>([^<]{1,40})</gi;
    var mA;
    while ((mA = reA.exec(ah || "")) !== null) {
      var aslug = mA[1].toLowerCase();
      var aname = stripTags(mA[2]);
      if (!aslug || !aname || seenA[aslug]) continue;
      seenA[aslug] = 1;
      actresses.push({ slug: aslug, name: aname });
      if (actresses.length >= 800) break;
    }
    if (actresses.length) taxCache.actresses = actresses;
  } catch (e) { /* 回落 */ }
  taxCache.ts = Date.now();
  return taxCache;
}
async function loadTagIndex(params) {
  var pg = Math.max(1, parseInt(params && params.page, 10) || 1);
  var tax = await loadTaxonomy();
  var arr = tax.tags || [{ slug: "big-tits", name: "Big Tits" }, { slug: "big-ass", name: "Big Ass" }, { slug: "creampie", name: "Creampie" }];
  return arr.slice((pg - 1) * 60, pg * 60).map(function (x) { return taxCard("tag:" + x.slug, x.name); });
}
async function loadStudioIndex(params) {
  var pg = Math.max(1, parseInt(params && params.page, 10) || 1);
  var tax = await loadTaxonomy();
  var arr = tax.studios || [{ slug: "/v38/studio/s1-no-1-style/", name: "S1 NO.1 Style" }, { slug: "/v38/studio/moodyz/", name: "MOODYZ" }];
  return arr.slice((pg - 1) * 60, pg * 60).map(function (x) { return taxCard("studio:" + x.slug, x.name); });
}
async function loadActressIndex(params) {
  var pg = Math.max(1, parseInt(params && params.page, 10) || 1);
  var tax = await loadTaxonomy();
  var arr = tax.actresses || [{ slug: "ai-sayama", name: "Ai Sayama" }, { slug: "ai-uehara", name: "Ai Uehara" }, { slug: "yua-mikami", name: "Yua Mikami" }];
  return arr.slice((pg - 1) * 60, pg * 60).map(function (x) { return taxCard("actor:" + x.slug, x.name); });
}
async function taxWorksFor(token, page) {
  var tk = String(token || "");
  var pg = Math.max(1, parseInt(page, 10) || 1);
  if (tk.indexOf("tag:") === 0) return listFromUrl(HOST + "/tag/" + tk.slice(4) + "/" + (pg > 1 ? "page/" + pg + "/" : ""));
  if (tk.indexOf("studio:") === 0) {
    var sp = tk.slice(7);
    if (sp.charAt(0) !== "/") sp = "/v38/studio/" + sp + "/";
    return listFromUrl(HOST + sp + (pg > 1 ? "page/" + pg + "/" : ""));
  }
  if (tk.indexOf("cat:") === 0) return loadCategory(tk.slice(4), pg);
  if (tk.indexOf("actor:") === 0) return listFromUrl(HOST + "/pornstar/" + tk.slice(6).toLowerCase() + "/" + (pg > 1 ? "page/" + pg + "/" : ""));
  return searchVideos({ keyword: tk, page: pg });
}
async function loadList(params) {
  params = params || {};
  var token = params.peopleId || params.genreId || params.url || params.link || params.id || "";
  token = String(token || "");
  if (!token) return loadCategory("censored", params.page);
  if (token.indexOf("tag:") === 0 || token.indexOf("studio:") === 0 || token.indexOf("cat:") === 0 || token.indexOf("actor:") === 0) {
    return taxWorksFor(token, params.page);
  }
  return loadCategory("censored", params.page);
}

// ---------- 播放解析 ----------
async function postPlayApi(detailUrl, body) {
  var apiUrl = HOST + "/api/play/";
  var slugM = String(detailUrl || "").match(/\/video\/([a-z0-9\-]+)/i);
  var slug = slugM ? slugM[1].toLowerCase() : "";
  try {
    var res = await Widget.http.post(apiUrl, body, {
      headers: {
        "User-Agent": UA,
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "Referer": detailUrl,
        "Origin": HOST,
        "X-Requested-With": "XMLHttpRequest"
      },
      timeout: 30000
    });
    var raw = bodyOf(res);
    var j = raw ? JSON.parse(raw) : null;
    if (j && j.status === true && j.data) { if (slug) jxMintVia[slug] = "direct"; return j; }
  } catch (e) { /* 落中转 POST */ }
  try {
    var res2 = await Widget.http.post("https://f4-sess-acme-a76e1.vercel.app/api/jpost?u=" + encodeURIComponent(apiUrl), body, {
      headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "x-ref": detailUrl },
      timeout: 30000
    });
    var raw2 = bodyOf(res2);
    var j2 = raw2 ? JSON.parse(raw2) : null;
    if (j2 && j2.status === true && j2.data) { if (slug) jxMintVia[slug] = "vercel"; return j2; }
  } catch (e) { /* 无中转 */ }
  return null;
}
async function fetchIframeHtml(iframeAbs, detailUrl) {
  var h1 = await httpGet(iframeAbs, { "User-Agent": UA, "Referer": detailUrl, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8" }, 30000);
  if (h1 && h1.indexOf("data-config") >= 0) return { html: h1, via: "direct" };
  var h2 = await httpGet("https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=" + encodeURIComponent(iframeAbs), { "User-Agent": UA }, 30000);
  if (h2 && h2.indexOf("data-config") >= 0) return { html: h2, via: "vercel" };
  return { html: "", via: "" };
}
// Streamtape get_video 跟跳到最终 tapecontent（手动跟跳）
async function resolveStreamtape(file) {
  if (!/streamtape\.com\/get_video/i.test(file)) return file;
  var cur = file;
  for (var hop = 0; hop < 4; hop++) {
    try {
      var res = await Widget.http.get(cur, { headers: { "User-Agent": UA, "Referer": "https://streamtape.com/" }, timeout: 15000 });
      if (!res) break;
      var hh = res.headers || {};
      var loc = hh.location || hh.Location || "";
      var status = res.status != null ? res.status : (res.statusCode || 0);
      if (loc && status >= 300 && status < 400) {
        cur = (function (rel, base) { rel = String(rel || "").trim(); if (/^https?:\/\//i.test(rel)) return rel; var bm = String(base || "").match(/^(https?:\/\/[^/]+)(\/[^?#]*)?/i); if (!bm) return rel; if (rel.indexOf("//") === 0) return bm[1].split(":")[0] + ":" + rel; if (rel.charAt(0) === "/") return bm[1] + rel; return bm[1] + (bm[2] || "/").replace(/[^/]*$/, "") + rel; })(loc, cur); if (!cur) break;
        continue;
      }
      break;
    } catch (e) { break; }
  }
  return cur;
}
// 单个 embed 页 -> 线路（带 type：'hls' | 'mp4'）。
async function linesFromEmbed(detailUrl, iframeAbs) {
  if (/\.(m3u8|mp4)(\?[^"'<>\s]*)?$/i.test(iframeAbs)) {
    return [{ name: /\.m3u8/i.test(iframeAbs) ? "HLS" : "MP4", url: iframeAbs, type: /\.m3u8/i.test(iframeAbs) ? "hls" : "mp4" }];
  }
  var got = await fetchIframeHtml(iframeAbs, detailUrl);
  var iframeHtml = got.html || "";
  var via = got.via || "";
  var bm = iframeHtml.match(/data-config="([^"]+)"/);
  var blob = bm ? bm[1] : "";
  if (blob) {
    var cfg = configDecrypt(blob, iframeAbs);
    if (cfg && cfg.src) {
      try {
        var sources = JSON.parse(bytesToStr(b64ToBytes(String(cfg.src))));
        var lines = [];
        for (var i = 0; i < (sources || []).length; i++) {
          var it = sources[i];
          if (!it || !it.file) continue;
          var file = String(it.file).replace(/\\\//g, "/");
          var type = t(it.type || "").toLowerCase();
          var isMp4 = type === "mp4" || /\.mp4(\?|$)/i.test(file) || /streamtape\.com\/get_video/i.test(file);
          if (isMp4) file = await resolveStreamtape(file);
          var label = t(it.label || "");
          lines.push({ name: label && label !== "auto" ? label : (isMp4 ? "MP4" : "HLS"), url: file, type: isMp4 ? "mp4" : "hls", via: via });
        }
        if (lines.length) return lines;
      } catch (e) { /* 落空 */ }
    }
  }
  return [];
}
// 2026-12-05 根因修（与猫源同款）：/api/play/ 只解主 embed（resp.data）是错的——
// 主 embed 几乎全是 streamtape MP4，HLS 藏在备 embed（resp.reserve，6-7 条）里。
// 实测 9 部片全有 HLS，旧版超 9 成片只出 MP4 线播不了。修法：主 + 备全解，
// 串行逐个试（控 VPN 并发）、遇 HLS 即停；无 HLS 才回 MP4。上限 4 个 embed。
async function resolveEpOnce(detailUrl, tsId, token, ep) {
  var body = "sources=" + encodeURIComponent(token) + "&ep=" + ep + "&ver=2";
  var resp = await postPlayApi(detailUrl, body);
  if (!resp) return [];
  var embeds = [];
  var main = fme(tsId, String(resp.data), false);
  if (main) embeds.push(main);
  if (resp.reserve) {
    try {
      var rj = fme(tsId, String(resp.reserve), false);
      var arr = JSON.parse(rj);
      if (arr && arr.length) {
        for (var k = 0; k < arr.length; k++) {
          if (arr[k] && arr[k].data) {
            var e = fme(tsId, String(arr[k].data), false);
            if (e && embeds.indexOf(e) < 0) embeds.push(e);
          }
        }
      }
    } catch (e2) { /* reserve 解不出就只用主 embed */ }
  }
  if (!embeds.length) return [];
  var mp4Fallback = null;
  for (var i = 0; i < Math.min(embeds.length, 4); i++) {
    var iframeAbs = absUrl(embeds[i], HOST);
    var lines = [];
    try { lines = await linesFromEmbed(detailUrl, iframeAbs); } catch (e3) { lines = []; }
    if (!lines.length) continue;
    var hls = [];
    for (var j = 0; j < lines.length; j++) if (lines[j].type === "hls") hls.push(lines[j]);
    if (hls.length) return hls;
    if (!mp4Fallback) mp4Fallback = lines;
  }
  return mp4Fallback || [];
}
// 解析失败多是手机侧一次性网络抖动：POST 或 iframe 取数失败即无集。
// 这里先完整重来一次（重新 POST 取新 iframe 再解 config），两次都拿不到源才认无集。
async function resolveEp(detailUrl, tsId, token, ep) {
  var first = await resolveEpOnce(detailUrl, tsId, token, ep);
  if (first.length) return first;
  var second = await resolveEpOnce(detailUrl, tsId, token, ep);
  return second.length ? second : first;
}
function parseScenes(html) {
  var scenes = [];
  var re = /<a[^>]+index="(\d+)"[^>]*>([^<]*)<\/a>/gi;
  var m;
  var seg = String(html || "");
  var si = seg.indexOf('id="scenes"');
  if (si < 0) si = seg.indexOf("id='scenes'");
  if (si >= 0) seg = seg.slice(si, si + 8000);
  while ((m = re.exec(seg)) !== null) {
    var idx = parseInt(m[1], 10);
    if (idx >= 1) scenes.push({ ep: idx, name: stripTags(m[2]) });
  }
  return scenes;
}
async function resolvePlay(detailUrl, html) {
  var idm = String(html || "").match(/data-ts-id="([^"]+)"/);
  var lvm = String(html || "").match(/data-ts-live="([^"]+)"/);
  var tsId = idm ? idm[1] : "";
  var tsLive = lvm ? lvm[1] : "";
  if (!tsId || !tsLive) return [];
  var slugM = String(detailUrl || "").match(/\/video\/([a-z0-9\-]+)/i);
  var slug = slugM ? slugM[1].toLowerCase() : "";
  // 行缓存（90 秒）：loadDetail 已解过的行，loadResource 不再重 POST、重取 iframe。
  if (slug) {
    var hit = jxRowsCache[slug];
    if (hit && hit.rows && hit.rows.length && Date.now() - hit.ts < 90000) return hit.rows;
  }
  var token = fme(tsId, tsLive, true);
  if (!token) return [];
  var scenes = parseScenes(html);
  var rows = [];
  if (scenes.length > 1) {
    var picked = scenes.slice(0, 6);
    for (var i = 0; i < picked.length; i++) {
      var lines = await resolveEp(detailUrl, tsId, token, picked[i].ep);
      for (var j = 0; j < lines.length; j++) {
        rows.push({ name: (picked[i].name || ("场景" + picked[i].ep)) + "·" + lines[j].name, url: lines[j].url, type: lines[j].type, via: lines[j].via || "", ep: picked[i].ep, idx: rows.length });
      }
    }
    if (rows.length && slug) jxRowsCache[slug] = { rows: rows, ts: Date.now() };
    return rows;
  }
  var lines1 = await resolveEp(detailUrl, tsId, token, 1);
  for (var k = 0; k < lines1.length; k++) {
    rows.push({ name: lines1[k].name, url: lines1[k].url, type: lines1[k].type, via: lines1[k].via || "", ep: 1, idx: k });
  }
  if (rows.length && slug) jxRowsCache[slug] = { rows: rows, ts: Date.now() };
  return rows;
}
// Worker /resolve2：带 live/tid（详情页 data-ts-live/data-ts-id），Worker 跳过取详情页、
// 只做 POST + 嵌页，快得多。/resolve（Worker 自己取详情页，常 12-30 秒）配 8 秒超时恒失败，
// HLS 恒回直链 403。回 {ok, url}，url 即 Worker /h 播单地址（服务端现铸令牌、同出口取流）。
async function workerHlsUrl(detailUrl, live, tid) {
  try {
    var path = (live && tid)
      ? "/resolve2?u=" + encodeURIComponent(detailUrl) + "&live=" + encodeURIComponent(live) + "&tid=" + encodeURIComponent(tid)
      : "/resolve?u=" + encodeURIComponent(detailUrl);
    var t = await httpGet(JX_FETCH + path, { "User-Agent": UA }, 15000);
    var d = t ? JSON.parse(t) : null;
    if (d && d.ok && d.url) return d.url;
  } catch (e) { /* 回落直链 */ }
  return "";
}
function relayUrl(slug, ep, idx) {
  // 兜底集仍用旧 relay 地址占位；loadResource/loadDetail 会在有 HLS 时优先用 workerHlsUrl 替换
  return JX_FETCH + "/resolve?u=" + encodeURIComponent(HOST + "/video/" + slug + "/");
}
function rowsToEpisodes(rows, slug) {
  // 同步建集、不调 Worker（调 Worker 会堵住 MP4 的详情/点播）。HLS 集先给直链，
  // 用户真点 HLS 时 loadResource 再用 workerHlsUrl 换 Worker 地址。
  var eps = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    var isHls = r.type === "hls" || /\.m3u8(\?|$)/i.test(r.url);
    eps.push({
      id: "jx:" + slug + "@" + (r.ep || 1) + "@" + (r.idx || 0),
      type: "url",
      title: r.name || (isHls ? "HLS" : "MP4"),
      videoUrl: r.url,
      playerType: "system",
      seasonNumber: 1,
      episodeNumber: i + 1,
      customHeaders: { "User-Agent": UA, "Referer": isHls ? HOST + "/" : "https://streamtape.com/" }
    });
  }
  if (!eps.length && slug) {
    eps.push({
      id: "jx:" + slug + "@1@0",
      type: "url",
      title: "正片",
      videoUrl: relayUrl(slug, 1, 0),
      playerType: "system",
      seasonNumber: 1,
      episodeNumber: 1,
      customHeaders: { "User-Agent": UA, "Referer": HOST + "/" }
    });
  }
  return eps;
}

// ---------- jxrelay 真地址集（1.1.6）----------
function jxRelayUrl(slug, ep, idx, varName) {
  var u = JX_RELAY + "?slug=" + encodeURIComponent(slug) + "&ep=" + (ep || 1) + "&idx=" + (idx || 0);
  if (varName) u += "&var=" + encodeURIComponent(varName);
  return u;
}
function jxEp(slug, ep, idx, title, url, epNo) {
  return {
    id: "jx:" + slug + "@" + ep + "@" + idx,
    type: "url",
    title: title,
    videoUrl: url,
    playerType: "system",
    seasonNumber: 1,
    episodeNumber: epNo,
    customHeaders: { "User-Agent": UA, "Referer": HOST + "/" }
  };
}
// 探 master：回 [{h, varName}] 真实档位（降序）；媒体播单（无变体）回 [{h:0,varName:""}]；失败回 []
async function relayTiers(slug, ep) {
  for (var attempt = 0; attempt < 2; attempt++) {
    var tiers = await relayTiersOnce(slug, ep);
    if (tiers.length) return tiers;
  }
  return [];
}
async function relayTiersOnce(slug, ep) {
  try {
    var r = await Widget.http.get(jxRelayUrl(slug, ep, 0), { headers: { "User-Agent": UA, "Range": "bytes=0-8191" }, timeout: 15000 });
    var body = bodyOf(r);
    if (!body || body.indexOf("#EXTM3U") < 0) return [];
    if (body.indexOf("#EXT-X-STREAM-INF") < 0) return [{ h: 0, varName: "" }];
    var tiers = [];
    var lines = body.split("\n");
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
      var rm = lines[i].match(/RESOLUTION=\d+x(\d+)/);
      var h = rm ? parseInt(rm[1], 10) : 0;
      var varName = "";
      for (var j = i + 1; j < lines.length; j++) {
        var s = lines[j].trim();
        if (!s) continue;
        if (s.charAt(0) === "#") continue;
        var vm = s.match(/[?&]var=([^&]+)/);
        if (vm) varName = decodeURIComponent(vm[1]);
        break;
      }
      if (h > 0) tiers.push({ h: h, varName: varName });
    }
    tiers.sort(function (a, b) { return b.h - a.h; });
    var seen = {};
    return tiers.filter(function (x) { if (seen[x.h]) return false; seen[x.h] = 1; return true; });
  } catch (e) { return []; }
}
async function relayMp4Ok(slug, ep) {
  try {
    var r = await Widget.http.get(jxRelayUrl(slug, ep, 1), { headers: { "User-Agent": UA, "Range": "bytes=0-1023" }, timeout: 20000 });
    var st = r ? (r.status != null ? r.status : (r.statusCode || 0)) : 0;
    var pct = "";
    if (r && r.headers) pct = String(r.headers["content-type"] || r.headers["Content-Type"] || "");
    var body = bodyOf(r);
    if ((st === 200 || st === 206) && body && body.indexOf("#EXTM3U") < 0 && (/video\//i.test(pct) || st === 206)) return true;
    return false;
  } catch (e) { return false; }
}
async function buildRelayEpisodes(slug, html) {
  var scenes = parseScenes(html);
  var eps = [];
  var epNo = 0;
  if (scenes.length > 1) {
    var picked = scenes.slice(0, 6);
    var perScene = await Promise.all(picked.map(async function (sc) {
      var tiers = await relayTiers(slug, sc.ep);
      var mp4 = await relayMp4Ok(slug, sc.ep);
      return { sc: sc, tiers: tiers, mp4: mp4 };
    }));
    perScene.forEach(function (x) {
      var name = x.sc.name || ("场景" + x.sc.ep);
      x.tiers.forEach(function (tr) {
        epNo++;
        eps.push(jxEp(slug, x.sc.ep, tr.h || 0, name + "·" + (tr.h ? tr.h + "p" : "HLS"), jxRelayUrl(slug, x.sc.ep, 0, tr.varName), epNo));
      });
      if (x.mp4) { epNo++; eps.push(jxEp(slug, x.sc.ep, 1, name + "·MP4", jxRelayUrl(slug, x.sc.ep, 1), epNo)); }
      // 2026-12-12 照猫源：中转探活冷启动超时不等于无源，探不到也出中转集（点播时中转现铸）
      if (!x.tiers.length && !x.mp4) {
        epNo++; eps.push(jxEp(slug, x.sc.ep, 0, name + "·HLS", jxRelayUrl(slug, x.sc.ep, 0), epNo));
        epNo++; eps.push(jxEp(slug, x.sc.ep, 1, name + "·MP4", jxRelayUrl(slug, x.sc.ep, 1), epNo));
      }
    });
    return eps;
  }
  var tiers1 = await relayTiers(slug, 1);
  var mp41 = await relayMp4Ok(slug, 1);
  tiers1.forEach(function (tr) {
    epNo++;
    eps.push(jxEp(slug, 1, tr.h || 0, tr.h ? tr.h + "p" : "HLS", jxRelayUrl(slug, 1, 0, tr.varName), epNo));
  });
  if (mp41) { epNo++; eps.push(jxEp(slug, 1, 1, "MP4", jxRelayUrl(slug, 1, 1), epNo)); }
  if (!tiers1.length && !mp41) {
    epNo++; eps.push(jxEp(slug, 1, 0, "HLS", jxRelayUrl(slug, 1, 0), epNo));
    epNo++; eps.push(jxEp(slug, 1, 1, "MP4", jxRelayUrl(slug, 1, 1), epNo));
  }
  return eps;
}

// ---------- 详情 ----------
function metaOf(html, prop) {
  var m = String(html || "").match(new RegExp('property="' + prop + '"[^>]*content="([^"]*)"', "i")) ||
    String(html || "").match(new RegExp('content="([^"]*)"[^>]*property="' + prop + '"', "i"));
  return m ? stripTags(m[1]) : "";
}
function taxLinks(html, kind) {
  var out = [];
  var seen = {};
  var re = new RegExp('href="[^"]*/' + kind + '/([a-z0-9\\-]+)/"[^>]*>([^<]{1,40})<', "gi");
  var m;
  while ((m = re.exec(html || "")) !== null) {
    var slug = m[1].toLowerCase();
    var name = stripTags(m[2]);
    if (!slug || !name || seen[slug]) continue;
    if (/^ALL /i.test(name)) continue;
    seen[slug] = 1;
    out.push({ slug: slug, name: name });
  }
  return out;
}
async function loadDetail(link) {
  var url = "";
  if (typeof link === "string") url = link;
  else if (link && typeof link === "object") url = link.link || link.url || link.id || "";
  url = String(url || "");
  // AVDB 回落：外来链接按番号现搜现解，无精确匹配回空
  if (url && url.indexOf("javxxx.me") < 0 && url.indexOf("jx:") !== 0) {
    var code = extractCode(url);
    if (!code) return null;
    var found = await searchByCode(code);
    if (!found) return null;
    url = found;
  }
  var slugM = url.match(/\/video\/([a-z0-9\-]+)/i) || url.match(/^jx:([a-z0-9\-]+)/i);
  var slug = slugM ? slugM[1].toLowerCase() : "";
  if (!slug) {
    var code2 = extractCode(url);
    if (code2) {
      var f2 = await searchByCode(code2);
      if (f2) { url = f2; slug = (f2.match(/\/video\/([a-z0-9\-]+)/i) || [])[1] || ""; }
    }
  }
  if (!slug) return null;
  var detailUrl = HOST + "/video/" + slug + "/";
  var html = await getText(detailUrl, HOST + "/");
  if (!html) return null;
  var title = metaOf(html, "og:title") || stripTags((html.match(/<h1[^>]*>([\s\S]{0,200}?)<\/h1>/i) || [])[1] || "") || slug.toUpperCase();
  var cover = absUrl(metaOf(html, "og:image"), HOST);
  var desc = metaOf(html, "og:description");
  var dtext = stripTags((html.match(/movie-description[\s\S]{0,3000}/) || [""])[0] || "");
  var codeM = dtext.match(/Code:\s*([A-Za-z0-9\-]+)/i);
  var dateM = dtext.match(/Date:\s*([0-9\-]+)/i);
  var starM = dtext.match(/Pornstars:\s*(.+?)(?=\s(?:Tags|Studio|Code|Date|Time|Category|Categories|Director):|$)/i);
  var stars = [];
  if (starM) {
    stars = starM[1].split(/[,、]/).map(function (x) { return t(x); }).filter(Boolean).slice(0, 8);
  }
  var cats = taxLinks(html, "category");
  var tags = taxLinks(html, "tag");
  var studios = taxLinks(html, "studio");
  var genreItems = [];
  cats.forEach(function (x) { genreItems.push({ id: "cat:" + x.slug, title: x.name, link: "cat:" + x.slug }); });
  studios.forEach(function (x) { genreItems.push({ id: "studio:" + x.slug, title: x.name, link: "studio:" + x.slug }); });
  tags.slice(0, 20).forEach(function (x) { genreItems.push({ id: "tag:" + x.slug, title: x.name, link: "tag:" + x.slug }); });
  var peoples = stars.map(function (nm) { return { id: "actor:" + nm, title: nm, name: nm, link: "actor:" + nm, role: "演员" }; });
  // 1.1.6：集带 jxrelay 真地址优先（详情探 master 出真实档位，不 POST 现铸、
  // 不与点播现铸撞限流）；探不到才回落旧解行集。
  var eps = await buildRelayEpisodes(slug, html);
  if (!eps.length) {
    var rows = await resolvePlay(detailUrl, html);
    eps = rowsToEpisodes(rows, slug);
  }
  var related = parseCards(html).filter(function (x) { return x.id !== "jx_" + slug; }).slice(0, 12);
  var metaLines = [];
  if (codeM) metaLines.push("番号：" + codeM[1].toUpperCase());
  if (dateM) metaLines.push("发行：" + dateM[1]);
  if (stars.length) metaLines.push("演员：" + stars.join("、"));
  if (studios.length) metaLines.push("片商：" + studios.map(function (x) { return x.name; }).join("、"));
  return {
    id: detailUrl,
    type: "detail",
    mediaType: "movie",
    title: title,
    link: detailUrl,
    posterPath: cover,
    coverUrl: cover,
    backdropPath: cover,
    description: (metaLines.join("\n") + (desc ? "\n" + desc : "")).trim(),
    releaseDate: dateM ? dateM[1] : "",
    genres: genreItems,
    peoples: peoples,
    episodes: eps,
    episodeItems: eps,
    childItems: eps,
    seasons: [{ seasonNumber: 1, title: "线路", name: "线路", episodes: eps }],
    relatedItems: related
  };
}
function extractCode(s) {
  var str = String(s || "").toUpperCase();
  var m = str.match(/FC2(?:-?PPV)?-?(\d{5,8})/);
  if (m) return "FC2-PPV-" + m[1];
  m = str.match(/\b([A-Z]{2,10})-(\d{2,8}[A-Z]?)\b/);
  if (m) return m[1] + "-" + m[2];
  m = str.match(/\/([A-Z]{2,10})(\d{3,5})\b/);
  if (m) return m[1] + "-" + m[2];
  return "";
}
async function searchByCode(code) {
  var items = await searchVideos({ keyword: code, page: 1 });
  var want = code.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (var i = 0; i < items.length; i++) {
    var sl = (items[i].link.match(/\/video\/([a-z0-9\-]+)/i) || [])[1] || "";
    if (sl.replace(/[^a-z0-9]/g, "") === want) return items[i].link;
  }
  return "";
}

// ---------- 播放（点播现铸）----------
async function loadResource(link) {
  var id = "";
  if (typeof link === "string") id = link;
  else if (link && typeof link === "object") id = link.id || link.link || link.url || "";
  id = String(id || "");
  var m = id.match(/jx:([a-z0-9\-]+)@(\d+)@(\d+)/i);
  if (!m) {
    // 外来链接：按番号回落
    var code = extractCode(id);
    if (!code) return [];
    var found = await searchByCode(code);
    if (!found) return [];
    var d = await loadDetail(found);
    return d ? d.episodes : [];
  }
  var slug = m[1].toLowerCase();
  var wantEp = parseInt(m[2], 10) || 1;
  var wantIdx = parseInt(m[3], 10) || 0;
  // 1.1.6：集已带 jxrelay 真地址——直接回集地址，播放器取流时中转服务端现铸
  // （240 秒缓存、403 自动重铸），不再探活、不再重解详情，避免与详情现铸撞限流。
  var tappedUrl = (link && typeof link === "object") ? (link.videoUrl || "") : "";
  var tappedTitle = (link && typeof link === "object") ? (link.title || "") : "";
  var tappedEpNo = (link && typeof link === "object") ? (link.episodeNumber || 0) : 0;
  if (tappedUrl && tappedUrl.indexOf(JX_RELAY) === 0) {
    return [{
      id: id, type: "url",
      title: tappedTitle || (wantIdx === 1 ? "MP4" : (wantIdx > 0 ? wantIdx + "p" : "HLS")),
      videoUrl: tappedUrl, playerType: "system",
      seasonNumber: 1, episodeNumber: tappedEpNo || wantEp,
      customHeaders: { "User-Agent": UA, "Referer": HOST + "/" }
    }];
  }
  // 裸 jx: 集（聚合/AVDB 回落）：按 idx 拼中转地址；档位集探 master 取变体直达。
  var url = "";
  var title = tappedTitle;
  if (wantIdx === 1) {
    url = jxRelayUrl(slug, wantEp, 1);
    if (!title) title = "MP4";
  } else if (wantIdx > 0) {
    var tiers = await relayTiers(slug, wantEp);
    var pick = null;
    for (var i = 0; i < tiers.length; i++) { if (tiers[i].h === wantIdx) { pick = tiers[i]; break; } }
    if (!pick) { for (var j = 0; j < tiers.length; j++) { if (tiers[j].h < wantIdx) { pick = tiers[j]; break; } } }
    if (!pick && tiers.length) pick = tiers[tiers.length - 1];
    url = pick ? jxRelayUrl(slug, wantEp, 0, pick.varName) : jxRelayUrl(slug, wantEp, 0);
    if (!title) title = (pick && pick.h ? pick.h + "p" : "HLS");
  } else {
    url = jxRelayUrl(slug, wantEp, 0);
    if (!title) title = "HLS";
  }
  return [{
    id: id, type: "url",
    title: title,
    videoUrl: url, playerType: "system",
    seasonNumber: 1, episodeNumber: tappedEpNo || wantEp,
    customHeaders: { "User-Agent": UA, "Referer": HOST + "/" }
  }];
}
