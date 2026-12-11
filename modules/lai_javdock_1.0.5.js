// JavDock for REX (lai_javdock v1.0.0)
// 2026-12-07 新增：www.javdock.com/zh（WordPress dock 主题，与 javxxx 同族）。
// 播放链（逆向 cast.js 0.3.1 + 播放器 main.js 坐实）：详情页
// #player-wrapper[data-ts-live][data-ts-id] → fme(tsId, tsLive, true)
// （RC4，密钥 reverse(btoa(tsId+"_0x48107a"))，解后 base64 再 atob）→
// POST /api/play/ {sources, ep, ver:'2'} → data 用 fme(...,false)
// （后缀 'undefined'）得 //video.javdock.com/p/<code> 播放页 →
// data-config 用 configDecrypt（key=btoa(path+search).slice(6,22)，
// RC4 密钥 reverse(btoa(key+"_0x59a0e4"))）得 {src,img,vtt} →
// Streamtape get_video 手动跟 302 到 tapecontent mp4。reserve 为备用播放页。
// 取数：手机直连优先，失败整链走 f4-sess dfetch 中转（javdock 已入白名单
// 且支持 POST 透传；get_video 跟跳同出口）。
// 站内无 LTX 内容（搜索 LTX=0）；无码破解（decensored）为对应档位。
// 分类 v 号动态解析（首页链接），type_id 只用 slug。

WidgetMetadata = {
  id: "lai_javdock",
  title: "JavDock",
  description: "JavDock（javdock.com/zh）：无码流出/无码破解/无码/中文字幕/巨尻/大屁股/巨乳/有码/素人/标签/片商/女优，子分类筛选卡片，Streamtape 解析播放",
  author: "lai",
  version: "1.0.5",
  requiredVersion: "0.0.1",
  site: "https://www.javdock.com/zh/",
  detailCacheDuration: 180,
  modules: [
    { title: "无码流出", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "uncensored-leaked" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码破解", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "decensored" },
      { name: "sub", title: "子分类", type: "enumeration", value: "", enumOptions: [{"title":"全部","value":""},{"title":"无码流出","value":"uncensored-leaked"}] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "uncensored" },
      { name: "sub", title: "子分类", type: "enumeration", value: "", enumOptions: [{"title":"全部","value":""},{"title":"FC2 PPV","value":"fc2-ppv"},{"title":"東京熱","value":"tokyo-hot"}] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "chinese-subtitle" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨尻", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "tag-big-asses" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "tag-huge-butt" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "tag-big-breasts" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "censored" },
      { name: "sub", title: "子分类", type: "enumeration", value: "", enumOptions: [{"title":"全部","value":""},{"title":"中文字幕","value":"chinese-subtitle"},{"title":"英文字幕","value":"english-subtitle"},{"title":"印尼字幕","value":"subtitle-indonesia"}] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "amateur" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "标签", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "tags" },
      { name: "tag", title: "标签", type: "enumeration", value: "creampie", enumOptions: [{"title":"中出","value":"creampie"},{"title":"單體作品","value":"solowork"},{"title":"數位馬賽克","value":"digital-mosaic"},{"title":"潮吹","value":"squirting"},{"title":"第一人稱攝影","value":"pov"},{"title":"乳交","value":"titty-fuck"},{"title":"戲劇","value":"drama"},{"title":"多P","value":"threesome-foursome"},{"title":"口交","value":"blowjob"},{"title":"纪录片","value":"documentary"},{"title":"角色扮演","value":"cosplay"},{"title":"顏射","value":"facial"},{"title":"女生","value":"gal"},{"title":"無碼","value":"uncensored"},{"title":"合集","value":"compilation"},{"title":"近親相姦","value":"incest"},{"title":"花癡","value":"nymphomaniac"},{"title":"連褲襪","value":"pantyhose"},{"title":"凌辱","value":"abuse"},{"title":"調教","value":"training"},{"title":"女教師","value":"female-teacher"},{"title":"巨大屁股","value":"huge-butt"},{"title":"美尻","value":"nice-butt"},{"title":"屁股","value":"butt"},{"title":"巨尻","value":"big-asses"},{"title":"爆乳","value":"big-breasts"},{"title":"眼鏡","value":"glasses"},{"title":"超乳","value":"ultra-huge-tits"},{"title":"美少女","value":"beautiful-girl"},{"title":"乳房","value":"beautiful-tits"}] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "片商", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "studios" },
      { name: "studio", title: "片商", type: "enumeration", value: "s1-no-1-style", enumOptions: [{"title":"MOODYZ","value":"moodyz"},{"title":"S1 NO.1 Style","value":"s1-no-1-style"},{"title":"Attackers","value":"attackers"},{"title":"Center Village","value":"center-village"},{"title":"VENUS","value":"venus"},{"title":"Wanz Factory","value":"wanz-factory"},{"title":"Hunter","value":"hunter"},{"title":"h.m.p","value":"h-m-p"},{"title":"PREMIUM","value":"premium"},{"title":"Alice JAPAN","value":"alice-japan"},{"title":"Das","value":"das"},{"title":"kawaii","value":"kawaii"},{"title":"Natural High","value":"natural-high"},{"title":"STAR PARADISE","value":"star-paradise"},{"title":"FALENO","value":"faleno"},{"title":"Planet Plus","value":"planet-plus"},{"title":"OPPAI","value":"oppai"},{"title":"MAXING","value":"maxing"},{"title":"Takara Eizou","value":"takara-eizou"}] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女优", functionName: "loadList", cacheDuration: 180, params: [
      { name: "cat", title: "分类", type: "constant", value: "actress" },
      { name: "star", title: "女优", type: "enumeration", value: "aoi-tsukasa", enumOptions: [{"title":"風間ゆみ","value":"yumi-kazama"},{"title":"浜崎なお","value":"mao-hamasaki"},{"title":"つぼみ","value":"tsubomi"},{"title":"小早川怜子","value":"reiko-kobayakawa"},{"title":"JULIA","value":"julia"},{"title":"愛香","value":"aika"},{"title":"蓮実クレア","value":"kurea-hasumi"},{"title":"吉沢明歩","value":"akiho-yoshizawa"},{"title":"大槻ひびき","value":"hibiki-ootsuki"},{"title":"水野朝陽","value":"asahi-mizuno"},{"title":"松本いちか","value":"ichika-matsumoto"},{"title":"美園和花","value":"waka-misono"},{"title":"弥生みづき","value":"mizuki-yayoi"},{"title":"北川エリカ","value":"erika-kitagawa"},{"title":"美谷朱里","value":"akari-mitani"},{"title":"葵つかさ","value":"aoi-tsukasa"}] },
      { name: "page", title: "页码", type: "page", value: "1" } ] }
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

var HOST = "https://www.javdock.com";
var ZH = HOST + "/zh";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var SUB_PARENT = {
  "uncensored-leaked": "decensored",
  "fc2-ppv": "uncensored",
  "tokyo-hot": "uncensored",
  "chinese-subtitle": "censored",
  "english-subtitle": "censored",
  "subtitle-indonesia": ""
};
var V_DEFAULT = {
  "censored": "v10", "uncensored": "", "amateur": "v21", "decensored": "v11",
  "chinese-subtitle": "v13", "fc2-ppv": "v9", "english-subtitle": "v9",
  "subtitle-indonesia": "v1", "uncensored-leaked": "", "tokyo-hot": ""
};
var vMapCache = null;

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}
function resolveUrlRex(rel, base) {
  rel = String(rel || "").trim();
  if (!rel) return "";
  if (/^https?:\/\//i.test(rel)) return rel;
  var bm = String(base || "").match(/^(https?:\/\/[^/]+)(\/[^?#]*)?/i);
  if (!bm) return rel;
  if (rel.indexOf("//") === 0) return bm[1].split(":")[0] + ":" + rel;
  if (rel.charAt(0) === "/") return bm[1] + rel;
  var dir = (bm[2] || "/").replace(/[^/]*$/, "");
  return bm[1] + dir + rel;
}
function hostOfRex(u) {
  var m = String(u || "").match(/^https?:\/\/([^/:?#]+)/i);
  return m ? m[1].toLowerCase() : "";
}
function bodyOf(res) {
  if (!res || res.data == null) return "";
  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}
function absUrl(u, base) {
  u = t(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  var b = base || HOST;
  return b + (u.charAt(0) === "/" ? u : "/" + u);
}
function isRealHtml(x) {
  if (!x || typeof x !== "string") return false;
  if (/Just a moment|Attention Required/i.test(x)) return false;
  return x.length >= 800;
}

// ---------- base64 / RC4 ----------
function b64ToBytes(b64) {
  var bin = atob(String(b64 || "").replace(/-/g, "+").replace(/_/g, "/"));
  var out = [];
  for (var i = 0; i < bin.length; i++) out.push(bin.charCodeAt(i) & 0xff);
  return out;
}
function bytesToB64(bytes) {
  var s = "";
  for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}
function strToBytes(s) {
  var out = [];
  for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i) & 0xff);
  return out;
}
function bytesToStr(bytes) {
  var s = "";
  for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return s;
}
function rc4(keyBytes, dataBytes) {
  var S = [];
  for (var i = 0; i < 256; i++) S[i] = i;
  var j = 0;
  for (var a = 0; a < 256; a++) {
    j = (j + S[a] + keyBytes[a % keyBytes.length]) & 0xff;
    var tmp = S[a]; S[a] = S[j]; S[j] = tmp;
  }
  var x = 0; j = 0;
  var out = [];
  for (var n = 0; n < dataBytes.length; n++) {
    x = (x + 1) & 0xff;
    j = (j + S[x]) & 0xff;
    var tmp2 = S[x]; S[x] = S[j]; S[j] = tmp2;
    out.push(dataBytes[n] ^ S[(S[x] + S[j]) & 0xff]);
  }
  return out;
}
function fme(tsId, encB64, isFirst) {
  try {
    var suffix = isFirst ? "_0x48107a" : "undefined";
    var keyB64 = bytesToB64(strToBytes("" + tsId + suffix));
    var keyBytes = strToBytes(keyB64.split("").reverse().join(""));
    var plain = b64ToBytes(bytesToStr(rc4(keyBytes, b64ToBytes(encB64))));
    return bytesToStr(plain);
  } catch (e) { return ""; }
}
function configDecrypt(blob, playerAbs) {
  try {
    var m = String(playerAbs || "").match(/^https?:\/\/[^/]+([^?#]*)(\?[^#]*)?/);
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

// ---------- 取页 ----------
async function fetchText(url, referer) {
  var cur = url;
  for (var hop = 0; hop < 4; hop++) {
    var res = await Widget.http.get(cur, {
      headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9", "Referer": referer || ZH + "/" },
      timeout: 25000
    });
    var hdrs = (res && res.headers) || {};
    var loc = hdrs.location || hdrs.Location || "";
    var body = bodyOf(res);
    if (loc && body.length < 1000) {
      if (loc.indexOf("//") === 0) cur = "https:" + loc;
      else if (loc.charAt(0) === "/") cur = cur.replace(/^(https?:\/\/[^/]+).*/, "$1") + loc;
      else cur = loc;
      continue;
    }
    if (body && body.length > 200) return body;
    throw new Error("空回应");
  }
  throw new Error("跳转过多");
}
async function dfetchText(url) {
  var rr = await Widget.http.get(DFETCH + encodeURIComponent(url), { headers: { "User-Agent": UA }, timeout: 25000 });
  return bodyOf(rr);
}
async function getText(url, referer) {
  var html = "";
  try { html = await fetchText(url, referer); } catch (e) { html = ""; }
  if (!isRealHtml(html)) {
    try {
      var rb = await dfetchText(url);
      if (isRealHtml(rb)) html = rb;
    } catch (e) {}
  }
  return html || "";
}

// ---------- v 号 ----------
function parseVMap(html) {
  var m = {};
  var re = /\/zh\/(v\d+)\/(?:category|tag)\/([a-z0-9\-]+)\//gi;
  var mm;
  while ((mm = re.exec(html || "")) !== null) {
    var slug = mm[2].toLowerCase();
    if (!m[slug]) m[slug] = mm[1];
  }
  return m;
}
async function getVMap() {
  if (vMapCache) return vMapCache;
  var html = await getText(ZH + "/");
  var m = parseVMap(html);
  if (Object.keys(m).length) vMapCache = m;
  return vMapCache || {};
}
function vFor(slug, vmap) {
  var s = String(slug || "").toLowerCase();
  if (vmap && vmap[s]) return vmap[s];
  return V_DEFAULT[s] || "";
}
function catUrl(slug, page, vmap) {
  var parent = SUB_PARENT[slug];
  var v = vFor(slug, vmap);
  var path = parent
    ? "/zh/" + (v ? v + "/" : "") + "category/" + parent + "/" + slug + "/"
    : "/zh/" + (v ? v + "/" : "") + "category/" + slug + "/";
  return HOST + path + (page > 1 ? "page/" + page + "/" : "");
}
function tagUrl(slug, page, vmap) {
  var v = vFor(slug, vmap);
  return HOST + "/zh/" + (v ? v + "/" : "") + "tag/" + slug + "/" + (page > 1 ? "page/" + page + "/" : "");
}

// ---------- 列表 ----------
function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<a[^>]+href="(https?:\/\/www\.javdock\.com\/zh\/video\/([^"/]+)\/)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var slug = m[2];
    if (seen[slug]) continue;
    var inner = m[3];
    var imgM = inner.match(/<img[^>]+(?:src|data-src|data-lazy-src)="([^"]+)"/i);
    var altM = inner.match(/<img[^>]+alt="([^"]*)"/i);
    var titleM = inner.match(/title="([^"]+)"/i);
    var name = clean(altM ? altM[1] : (titleM ? titleM[1] : ""));
    if (!name) name = clean(inner).length > 3 ? clean(inner) : slug.toUpperCase();
    var pic = imgM ? absUrl(imgM[1]) : "";
    if (!pic && name === slug.toUpperCase()) continue;
    seen[slug] = true;
    var durl = HOST + "/zh/video/" + slug + "/";
    out.push({
      id: durl,
      type: "url",
      title: name,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: durl,
      description: "",
      mediaType: "movie"
    });
  }
  return out;
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (taxId && (/\/pornstar\//i.test(taxId) || /\/studio\//i.test(taxId) || /\/tag\//i.test(taxId) || /\/category\//i.test(taxId))) {
    try {
      var u0 = taxId.split("?")[0];
      if (u0.charAt(u0.length - 1) !== "/") u0 += "/";
      if (page > 1) u0 += "page/" + page + "/";
      var h0 = await getText(u0);
      var l0 = parseCards(h0);
      return l0.length ? l0 : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (e) { return [{ id: "empty", type: "url", title: "没有找到相关影片" }]; }
  }
  var catId = t(params.cat || "uncensored-leaked") || "uncensored-leaked";
  var vmap = await getVMap();
  var url = "";
  if (catId === "tags") url = tagUrl(t(params.tag) || "creampie", page, vmap);
  else if (catId === "studios") url = ZH + "/studio/" + (t(params.studio) || "s1-no-1-style") + "/" + (page > 1 ? "page/" + page + "/" : "");
  else if (catId === "actress") url = ZH + "/pornstar/" + (t(params.star) || "aoi-tsukasa") + "/" + (page > 1 ? "page/" + page + "/" : "");
  else if (catId.indexOf("tag-") === 0) url = tagUrl(catId.slice(4), page, vmap);
  else url = catUrl(t(params.sub) || catId, page, vmap);
  try {
    var html = await getText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "载入失败: " + msg.slice(0, 50), description: msg + " | URL: " + url }];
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
  var kw = pickKeyword(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!kw) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  var url = ZH + "/search/" + encodeURIComponent(kw) + "/" + (page > 1 ? "page/" + page + "/" : "");
  try {
    var html = await getText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

// ---------- 播放链 ----------
async function postPlay(sources, ep, via) {
  var body = "sources=" + encodeURIComponent(sources) + "&ep=" + ep + "&ver=2";
  var headers = {
    "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "Accept": "application/json, text/javascript, */*; q=0.01",
    "X-Requested-With": "XMLHttpRequest", "Origin": HOST, "Referer": ZH + "/"
  };
  try {
    var url = via === "dfetch" ? (DFETCH + encodeURIComponent(HOST + "/api/play/")) : (HOST + "/api/play/");
    var res = await Widget.http.post(url, body, { headers: headers, timeout: 25000 });
    var txt = bodyOf(res);
    return JSON.parse(txt);
  } catch (e) { return null; }
}
async function resolveStreamtape(file, via) {
  if (!/streamtape\.com\/get_video/i.test(file)) return file;
  if (via === "dfetch") {
    try {
      var rr = await Widget.http.get(DFETCH + encodeURIComponent(file), { headers: { "User-Agent": UA }, timeout: 25000 });
      var hdrs = (rr && rr.headers) || {};
      var fin = hdrs["x-final-url"] || hdrs["X-Final-Url"] || "";
      if (fin && /tapecontent\.net/i.test(fin)) return fin;
    } catch (e) {}
  }
  var cur = file;
  for (var hop = 0; hop < 4; hop++) {
    try {
      var res = await Widget.http.get(cur, { headers: { "User-Agent": UA, "Referer": "https://streamtape.com/" }, timeout: 15000 });
      if (!res) break;
      var hh = res.headers || {};
      var loc = hh.location || hh.Location || "";
      var status = res.status != null ? res.status : (res.statusCode || 0);
      if (loc && status >= 300 && status < 400) {
        cur = resolveUrlRex(loc, cur); if (!cur) break;
        continue;
      }
      break;
    } catch (e) { break; }
  }
  return cur;
}
// ---------- 播放探活与跨源兜底（2026-12-09）----------
// vdcdn HLS 令牌绑出口：主单能取不等于能播，必须深探到分片 TS 同步+密钥。
// 深探不过按番号跨源现解（F4 同族站 / MissAV），探活通才回行。
var JDPLAY = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?x=1";
var SESS_URL = "https://f4-sess-acme-a76e1.vercel.app/api/sess";
var F4_WORKER = "https://sextb-hls.li768435813.workers.dev";
var MISSAV_FETCH = "https://missav-fetch.li768435813.workers.dev";
var MISSAV_HLS = "https://missav-hls.li768435813.workers.dev";
var VERCEL_HLS = "https://missav-cover-vercel-acme-a76e1.vercel.app";
function _tsOk(d) {
  if (!d || !d.length) return false;
  if ((d.charCodeAt(0) & 255) === 0x47) return true;
  for (var off = 0; off + 376 < d.length; off++) {
    if ((d.charCodeAt(off) & 255) === 0x47 && (d.charCodeAt(off + 188) & 255) === 0x47) return true;
  }
  return false;
}
async function _getBin(u, headers) {
  try {
    var r = await Widget.http.get(u, { headers: headers || { "User-Agent": UA }, timeout: 12000 });
    return { status: (r && (r.status != null ? r.status : r.statusCode)) || 0, data: bodyOf(r) };
  } catch (e) { return { status: 0, data: "" }; }
}
async function probeVariantSegRex(variantUrl, referer) {
  var hdrs = { "User-Agent": UA, "Referer": referer || "" };
  var r = await _getBin(variantUrl, hdrs);
  if (r.status !== 200 || r.data.indexOf("#EXTM3U") < 0) return false;
  var segLine = r.data.split("\n").map(function (x) { return x.trim(); }).filter(function (x) { return x && x.charAt(0) !== "#"; })[0];
  if (!segLine) return false;
  var sr = await _getBin(resolveUrlRex(segLine, variantUrl), { "User-Agent": UA, "Referer": referer || "", "Range": "bytes=0-1023" });
  if ((sr.status !== 200 && sr.status !== 206) || !_tsOk(sr.data)) return false;
  var keyM = r.data.match(/URI="([^"]+)"/);
  if (keyM) {
    var kr = await _getBin(resolveUrlRex(keyM[1], variantUrl), hdrs);
    if (kr.status !== 200) return false;
  }
  return true;
}
async function hlsLinesProbed(masterUrl, playerUrl) {
  var hdrs = { "User-Agent": UA, "Referer": playerUrl, "Origin": "https://video.javdock.com" };
  var r = await _getBin(masterUrl, hdrs);
  if (r.status !== 200 || r.data.indexOf("#EXTM3U") < 0) return [];
  var vars = [];
  var lines = r.data.split("\n");
  for (var i = 0; i < lines.length; i++) {
    var mm = lines[i].match(/RESOLUTION=(\d+)x(\d+)/i);
    var nl = (lines[i + 1] || "").trim();
    if (nl && nl.charAt(0) !== "#") vars.push({ h: mm ? parseInt(mm[2], 10) : 0, url: resolveUrlRex(nl, masterUrl) });
  }
  if (!vars.length) vars = [{ h: 0, url: masterUrl }];
  vars.sort(function (a, b) { return b.h - a.h; });
  var out = [];
  for (var vi = 0; vi < vars.length; vi++) {
    if (await probeVariantSegRex(vars[vi].url, playerUrl)) out.push({ name: vars[vi].h ? vars[vi].h + "p" : "HLS", url: vars[vi].url, headers: hdrs });
  }
  return out;
}
async function sessEmbedFastRex(u) {
  try {
    var r = await Widget.http.get(SESS_URL + "?u=" + encodeURIComponent(u) + "&line=F4", { headers: { "User-Agent": UA, "Accept": "application/json" }, timeout: 4000 });
    var j = JSON.parse(bodyOf(r) || "{}");
    if (j && j.ok && j.embed) return j.embed;
  } catch (e) {}
  return "";
}
async function crossF4LinesRex(code) {
  var c = String(code || "").toLowerCase();
  if (!c) return [];
  var variants = [c];
  if (!/-rm$/.test(c)) variants.push(c + "-rm");
  var details = [];
  var i, v;
  for (i = 0; i < variants.length; i++) details.push("https://javct.net/v/" + variants[i]);
  for (i = 0; i < variants.length; i++) details.push("https://javplayer.org/v/" + variants[i]);
  for (i = 0; i < variants.length; i++) details.push("https://pubjav.com/play/" + variants[i]);
  var embeds = (await Promise.all(details.map(function (du) { return sessEmbedFastRex(du); }))).filter(Boolean);
  var seen = {};
  embeds = embeds.filter(function (e) { if (seen[e]) return false; seen[e] = 1; return true; });
  for (var ei = 0; ei < Math.min(2, embeds.length); ei++) {
    var wu = F4_WORKER + "/f4?u=" + encodeURIComponent(embeds[ei]) + "&r=" + encodeURIComponent(HOST + "/zh/video/" + c + "/");
    var r = await _getBin(wu, { "User-Agent": UA });
    if (r.status !== 200 || r.data.indexOf("#EXTM3U") < 0) continue;
    var ml = r.data.split("\n");
    var vars = [];
    for (var li = 0; li < ml.length; li++) {
      var mm = ml[li].match(/RESOLUTION=(\d+)x(\d+)/i);
      var nl = (ml[li + 1] || "").trim();
      if (nl && nl.charAt(0) !== "#") vars.push({ h: mm ? parseInt(mm[2], 10) : 0, url: resolveUrlRex(nl, wu) });
    }
    if (!vars.length) continue;
    vars.sort(function (a, b) { return b.h - a.h; });
    var out = [];
    for (var vi = 0; vi < vars.length; vi++) {
      if (await probeVariantSegRex(vars[vi].url, wu)) out.push({ name: vars[vi].h ? vars[vi].h + "p" : "HLS", url: vars[vi].url, headers: { "User-Agent": UA } });
    }
    if (out.length) return out;
  }
  return [];
}
function unpackPackedRex(src) {
  var m = String(src || "").match(/eval\s*\(\s*function\s*\(\s*p\s*,\s*a\s*,\s*c\s*,\s*k\s*,\s*e\s*,\s*d\s*\)[\s\S]+?\}\s*\(\s*'([\s\S]+?)'\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*'([\s\S]+?)'[\s\S]+?\)/);
  if (!m) return "";
  var p = m[1];
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = m[4].split("|");
  var enc = function (n) { return (n < a ? "" : enc(Math.floor(n / a))) + ((n = n % a) > 35 ? String.fromCharCode(n + 29) : n.toString(36)); };
  for (var i = c - 1; i >= 0; i--) {
    var key = enc(i);
    if (k[i] !== undefined && k[i] !== "") p = p.split(new RegExp("\\b" + key + "\\b", "g")).join(k[i]);
  }
  return p;
}
function missavPlayUrlForRex(url) {
  var u = String(url || "");
  var host = "";
  host = hostOfRex(u);
  if (host === "c.surrit.com" || host.endsWith(".c.surrit.com")) return VERCEL_HLS + "/api/m3u8?u=" + encodeURIComponent(u) + "&r=" + encodeURIComponent("https://missav.live/");
  if (host === "c-surrit.mrstcdn.store" || host.endsWith(".c-surrit.mrstcdn.store")) return VERCEL_HLS + "/api/m3u8?u=" + encodeURIComponent(u) + "&r=" + encodeURIComponent("https://missav.fans/");
  return MISSAV_HLS + "/m3u8?u=" + encodeURIComponent(u);
}
async function missavTracksRex(code) {
  var c = String(code || "").toLowerCase();
  if (!/^[a-z]{2,6}-\d{2,5}$/.test(c)) return [];
  var paths = ["/cn/" + c + "-uncensored-leak", "/cn/" + c];
  var sizeMap = { "1920x1080": 1080, "1280x720": 720, "842x480": 480, "640x360": 360, "3840x2160": 2160, "1080p": 1080, "720p": 720, "480p": 480, "360p": 360, "2160p": 2160 };
  for (var pi = 0; pi < paths.length; pi++) {
    var html = "";
    var legs = [MISSAV_FETCH + "/?u=" + encodeURIComponent("https://missav.fans" + paths[pi]), "https://missav.fans" + paths[pi]];
    for (var li = 0; li < legs.length; li++) {
      var r = await _getBin(legs[li], { "User-Agent": UA, "Referer": "https://missav.fans/" });
      if (r.data && r.data.indexOf("p,a,c,k,e,d") >= 0) { html = r.data; break; }
    }
    if (!html) continue;
    var up = unpackPackedRex(html);
    if (!up) continue;
    var urls = up.match(/https?:\/\/[^\s'"<>]+\.m3u8/g) || [];
    var tracks = [];
    var seen = {};
    for (var ui = 0; ui < urls.length; ui++) {
      var m = urls[ui].match(/\/(1080p|720p|480p|360p|2160p|1920x1080|1280x720|842x480|640x360|3840x2160)\/video\.m3u8$/);
      if (!m) continue;
      var h = sizeMap[m[1]] || 0;
      if (seen[h]) continue;
      seen[h] = true;
      tracks.push({ h: h, url: missavPlayUrlForRex(urls[ui]) });
    }
    if (!tracks.length) continue;
    tracks.sort(function (a, b) { return b.h - a.h; });
    return tracks;
  }
  return [];
}
async function crossMissavLinesRex(code) {
  var tracks = await missavTracksRex(code);
  if (!tracks.length) return [];
  var out = [];
  for (var ti = 0; ti < tracks.length; ti++) {
    if (await probeVariantSegRex(tracks[ti].url, "https://missav.fans/")) out.push({ name: tracks[ti].h + "p", url: tracks[ti].url, headers: { "User-Agent": UA } });
  }
  return out;
}
// 2026-12-11：详情直给线用浅探（播单 200 + #EXTM3U）并行，不再逐档深探分片+密钥——
// 深探是详情慢的主因（点播转圈的根源在播放时现铸，详情只给已探活的直链）。
async function playlistOkRex(url) {
  try {
    var r = await _getBin(url, { "User-Agent": UA, "Referer": "https://missav.fans/" });
    return r.status === 200 && r.data.indexOf("#EXTM3U") >= 0;
  } catch (e) { return false; }
}
async function crossAllMissavTracksRex(code) {
  var tracks = await missavTracksRex(code);
  if (!tracks.length) return [];
  var kept = await Promise.all(tracks.map(function (t) {
    return playlistOkRex(t.url).then(function (ok) { return ok ? { name: t.h + "p", url: t.url, headers: { "User-Agent": UA } } : null; }).catch(function () { return null; });
  }));
  return kept.filter(function (x) { return !!x; });
}
async function mp4RelayLineRex(slug) {
  try {
    var relayUrl = JDPLAY + "&mode=jdplay&slug=" + encodeURIComponent(slug) + "&ep=1";
    var rr = await _getBin(relayUrl, { "User-Agent": UA, "Range": "bytes=0-1023" });
    if ((rr.status === 200 || rr.status === 206) && rr.data.slice(4, 8) === "ftyp") {
      return { name: "MP4", url: relayUrl, headers: { "User-Agent": UA } };
    }
  } catch (e) {}
  return null;
}
async function crossLinesRex(code) {
  // 2026-12-10：MissAV 先行（已深验通的腿），通即回，不等 F4 六路现铸；
  // F4 只作后备。旧版 Promise.all 等最慢腿，冷启动 40–60 秒致详情超时。
  var mv = await crossMissavLinesRex(code).catch(function () { return []; });
  if (mv && mv.length) return mv;
  return crossF4LinesRex(code).catch(function () { return []; });
}
// reserve 展开：站方 reserve 已从单个 fme 密文改成 JSON 数组
// [{data, lo:"mp"|"de"|"nl"|...}]（多镜像播放页）；旧版当单个密文解全灭。
function reserveCandidatesRex(resp) {
  var out = [];
  if (resp && resp.data) out.push(resp.data);
  var rv = resp && resp.reserve;
  if (!rv) return out;
  var s = String(rv).trim();
  if (s.charAt(0) === "[") {
    try { var arr = JSON.parse(s); for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].data) out.push(arr[i].data); return out; } catch (e) {}
  }
  out.push(rv);
  return out;
}
async function linesFromPlayer(playerUrl, via, slug, ep) {
  var html = "";
  try { html = via === "dfetch" ? await dfetchText(playerUrl) : await fetchText(playerUrl); } catch (e) { html = ""; }
  var blob = ((html || "").match(/data-config="([^"]+)"/) || [])[1] || "";
  if (!blob) return [];
  var cfg = configDecrypt(blob, playerUrl);
  if (!cfg || !cfg.src) return [];
  var sources = [];
  try { sources = JSON.parse(bytesToStr(b64ToBytes(String(cfg.src)))); } catch (e) { return []; }
  var lines = [];
  for (var i = 0; i < sources.length; i++) {
    var file = String(sources[i].file || "").replace(/\\\//g, "/");
    if (!file) continue;
    var label = t(sources[i].label);
    var h = (label.match(/(\d{3,4})p/i) || [])[1];
    if (/\.m3u8(\?|$)/i.test(file)) {
      // HLS：展开主单逐档深探（分片+密钥），探通才回行；全灭跨源现解
      var hl = await hlsLinesProbed(file, playerUrl);
      if (hl.length) { for (var hi = 0; hi < hl.length; hi++) lines.push(hl[hi]); }
      else if (slug) {
        var cl = await crossLinesRex(slug);
        for (var ci = 0; ci < cl.length; ci++) lines.push(cl[ci]);
      }
      continue;
    }
    file = await resolveStreamtape(file, via);
    // MP4：探 ftyp，探不过落 jdplay 中转（中转探 ftyp 通才回）
    var pr = await _getBin(file, { "User-Agent": UA, "Referer": "https://streamtape.com/", "Range": "bytes=0-1023" });
    var ftypOk = (pr.status === 200 || pr.status === 206) && pr.data.slice(4, 8) === "ftyp";
    if (ftypOk) {
      lines.push({ name: h ? (h + "p") : (label && label !== "auto" ? label : "MP4"), url: file, headers: { "User-Agent": UA, "Referer": "https://streamtape.com/" } });
    } else if (slug) {
      var relayUrl = JDPLAY + "&mode=jdplay&slug=" + encodeURIComponent(slug) + "&ep=" + (ep || 1);
      var rr = await _getBin(relayUrl, { "User-Agent": UA, "Range": "bytes=0-1023" });
      if ((rr.status === 200 || rr.status === 206) && rr.data.slice(4, 8) === "ftyp") {
        lines.push({ name: h ? (h + "p") : (label && label !== "auto" ? label : "MP4"), url: relayUrl, headers: { "User-Agent": UA } });
      }
    }
  }
  return lines;
}
// jdpost 中转铸造（同调用带 cookie 铸；手机直 POST 被 CF 拦、dfetch 通用 POST 无 cookie 恒失败，
// 猫源已验通分工：POST 中转铸、播放页与流手机直连，令牌绑播放页取数出口=手机）
var _jdpostCache = {};
async function jdpostMint(slug, ep) {
  var key = slug + "|" + ep;
  var hit = _jdpostCache[key];
  if (hit && Date.now() - hit.ts < 240000) return hit.j;
  try {
    var r = await Widget.http.get(JDPLAY + "&mode=jdpost&slug=" + encodeURIComponent(slug) + "&ep=" + ep, { headers: { "User-Agent": UA }, timeout: 20000 });
    var j = JSON.parse(bodyOf(r) || "{}");
    if (j && j.ok && j.tsId) { _jdpostCache[key] = { ts: Date.now(), j: j }; return j; }
  } catch (e) {}
  return null;
}
async function resolveChain(tsLive, tsId, ep, via, slug) {
  // 路 A：jdpost 中转铸 → 播放页手机直连（取不到再 dfetch 取播放页）
  if (slug) {
    var jp = await jdpostMint(slug, ep);
    if (jp) {
      var cands = reserveCandidatesRex(jp);
      for (var ci = 0; ci < cands.length; ci++) {
        var purl0 = fme(jp.tsId, cands[ci], false);
        if (!purl0) continue;
        var abs0 = absUrl(purl0);
        if (!/video\d*\.javdock\.com/i.test(abs0)) continue;
        var lines0 = await linesFromPlayer(abs0, "direct", slug, ep);
        if (!lines0.length) lines0 = await linesFromPlayer(abs0, "dfetch", slug, ep);
        if (lines0.length) return lines0;
      }
    }
  }
  // 路 B：手机直铸（详情 ts + 直连 POST）
  var sources = fme(tsId, tsLive, true);
  if (!sources) return [];
  var resp = await postPlay(sources, ep, "direct");
  if (!resp || !resp.status) return [];
  var candidates = reserveCandidatesRex(resp);
  for (var i = 0; i < candidates.length; i++) {
    var purl = fme(tsId, candidates[i], false);
    if (!purl) continue;
    var abs = absUrl(purl);
    if (!/video\d*\.javdock\.com/i.test(abs)) continue;
    var lines = await linesFromPlayer(abs, "direct", slug, ep);
    if (lines.length) return lines;
  }
  return [];
}
async function resolveEpisodes(tsLive, tsId, epCount, durl, slug) {
  var vias = ["direct"];
  for (var v = 0; v < vias.length; v++) {
    var eps = [];
    var ok = true;
    for (var ep = 1; ep <= epCount; ep++) {
      var lines = await resolveChain(tsLive, tsId, ep, vias[v], slug);
      if (!lines.length) { ok = false; continue; }
      for (var li = 0; li < lines.length; li++) {
        var title = epCount > 1 ? ("第" + ep + "集" + (lines.length > 1 ? " · " + lines[li].name : "")) : lines[li].name;
        title = title.replace(/[#$\r\n]/g, " ").replace(/\s+/g, " ").trim() || "正片";
        eps.push({
          id: durl + "@@" + title,
          type: "url",
          title: title,
          videoUrl: lines[li].url,
          playerType: "system",
          customHeaders: lines[li].headers || { "User-Agent": UA, "Referer": "https://streamtape.com/" }
        });
      }
    }
    if (eps.length) return eps;
  }
  return [];
}

async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = HOST + (durl.charAt(0) === "/" ? durl : "/zh/video/" + durl + "/");
  var html = await getText(durl);
  var slug = (durl.match(/\/video\/([^/]+)\//) || [])[1] || "";
  var name = clean(((html || "").match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || slug.toUpperCase());
  var pic = absUrl(((html || "").match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var code = clean(((html || "").match(/Code:<\/span>\s*<span[^>]*>([^<]+)<\/span>/i) || [])[1] || "");
  var genreItems = [];
  var gseen = {};
  var tgRe = /href="(https?:\/\/www\.javdock\.com\/zh\/(?:v\d+\/)?(?:tag|category)\/[a-z0-9\-\/]+\/)"[^>]*title="([^"]+)"/gi;
  var tm;
  while ((tm = tgRe.exec(html || "")) !== null) {
    var gn = clean(tm[2]);
    if (!gn || gseen[tm[1]]) continue;
    gseen[tm[1]] = true;
    genreItems.push({ id: tm[1], title: gn, link: tm[1] });
    if (genreItems.length >= 24) break;
  }
  var peoples = [];
  var pseen = {};
  var acRe = /href="(https?:\/\/www\.javdock\.com\/zh\/pornstar\/[a-z0-9\-]+\/)"[^>]*>([^<]+)</gi;
  var am;
  while ((am = acRe.exec(html || "")) !== null) {
    var an = clean(am[2]);
    if (!an || pseen[am[1]]) continue;
    pseen[am[1]] = true;
    peoples.push({ id: am[1], title: an, name: an, link: am[1], role: "演员" });
  }
  var studioM = (html || "").match(/href="(https?:\/\/www\.javdock\.com\/zh\/studio\/[a-z0-9\-]+\/)"[^>]*>([^<]+)</i);
  if (studioM) {
    var sn = clean(studioM[2]);
    if (sn) peoples.push({ id: studioM[1], title: sn, name: sn, link: studioM[1], role: "片商" });
  }
  var tsLive = ((html || "").match(/data-ts-live="([^"]+)"/) || [])[1] || "";
  var tsId = ((html || "").match(/data-ts-id="([^"]+)"/) || [])[1] || "";
  var episodes = [];
  if (slug) {
    // 2026-12-12 照猫源详情：jdinfo 判型/档位/集数（GET 不铸令牌）+ 跨源全档并行；
    // 单集给直链（跨源档位 + MP4 中转），无直链出懒集（jd:slug@@ep@@h@@kind），点播 loadResource 现解。
    var crossCode = String(code || slug || "").toLowerCase();
    var crossP = crossAllMissavTracksRex(crossCode).catch(function () { return []; });
    var epCount = 1;
    var kind = "";
    var vars = [];
    for (var attempt = 0; attempt < 2 && !kind; attempt++) {
      try {
        var ir = await Widget.http.get(JDPLAY + "&mode=jdinfo&slug=" + encodeURIComponent(slug) + "&ep=1", { headers: { "User-Agent": UA }, timeout: 20000 });
        var info = JSON.parse(bodyOf(ir) || "{}");
        if (info && info.ok) {
          epCount = Math.min(12, Math.max(1, parseInt(info.eps, 10) || 1));
          kind = info.kind || "";
          vars = Array.isArray(info.vars) ? info.vars : [];
        }
      } catch (e) {}
    }
    if (kind && epCount > 1) {
      for (var epV = 2; epV <= epCount; epV++) {
        var okEp = false;
        try {
          var er = await Widget.http.get(JDPLAY + "&mode=jdinfo&slug=" + encodeURIComponent(slug) + "&ep=" + epV, { headers: { "User-Agent": UA }, timeout: 15000 });
          var einfo = JSON.parse(bodyOf(er) || "{}");
          okEp = !!(einfo && einfo.ok);
        } catch (e) { okEp = false; }
        if (!okEp) { epCount = epV - 1; break; }
      }
    }
    var directLines = [];
    if (epCount === 1) {
      var crossTracks = await crossP.catch(function () { return []; });
      (crossTracks || []).forEach(function (ct) { if (ct && ct.url) directLines.push({ name: ct.name || "HLS", url: ct.url, headers: ct.headers }); });
      if (kind === "mp4") {
        var mp4Line = await mp4RelayLineRex(slug).catch(function () { return null; });
        if (mp4Line) directLines.unshift(mp4Line);
      }
    }
    if (directLines.length) {
      directLines.forEach(function (l) {
        episodes.push({ id: durl + "@@" + l.name, type: "url", title: l.name, videoUrl: l.url, playerType: "system", customHeaders: l.headers || { "User-Agent": UA } });
      });
    } else {
      var lineDefs = [];
      if (kind === "hls") {
        var hs = vars.map(function (v) { return parseInt(v.h, 10) || 0; }).filter(function (h) { return h > 0; }).sort(function (a, b) { return b - a; });
        var keep = hs.filter(function (h) { return h >= 720; });
        if (keep.length) keep.forEach(function (h) { lineDefs.push({ name: h + "p", h: h }); });
        else lineDefs.push({ name: "HLS", h: 0 });
      } else if (kind === "mp4") lineDefs.push({ name: "MP4", h: 0 });
      else lineDefs.push({ name: "播放", h: 0 });
      var kindTag = kind === "hls" ? "h" : kind === "mp4" ? "m" : "";
      for (var epL = 1; epL <= epCount; epL++) {
        lineDefs.forEach(function (ld) {
          var tL = epCount > 1 ? ("第" + epL + "集" + (lineDefs.length > 1 ? " · " + ld.name : "")) : ld.name;
          episodes.push({ id: "jd:" + slug + "@@" + epL + "@@" + ld.h + (kindTag ? "@@" + kindTag : ""), type: "url", title: tL, link: "jd:" + slug + "@@" + epL + "@@" + ld.h + (kindTag ? "@@" + kindTag : "") });
        });
      }
    }
  }
  var ret = {
    id: durl,
    type: "detail",
    title: name,
    posterPath: pic,
    coverUrl: pic,
    backdropPath: pic,
    description: code ? (code + " · " + name) : name,
    link: durl,
    mediaType: "movie",
    // 2026-12-10：无一腿探活时不给空串 videoUrl（App 直接丢弃）——集只记详情地址
    // （id 带 @@正片），点播必走 loadResource 重新现铸。
    episodeItems: episodes.length ? episodes : [{ id: durl + "@@正片", type: "url", title: "正片", link: durl, playerType: "system" }]
  };
  if (genreItems.length) ret.genreItems = genreItems;
  if (peoples.length) ret.peoples = peoples;
  return ret;
}

function subExtractCode(text) {
  var tx = String(text || "");
  var m = tx.match(/FC2-?PPV-?(\d{6,7})/i);
  if (m) return "FC2-PPV-" + m[1];
  m = tx.match(/HEYZO-?(\d{4})/i);
  if (m) return "HEYZO-" + m[1];
  m = tx.match(/\b([A-Za-z]{2,5})-?(\d{3,5})\b/);
  if (m) return (m[1] + "-" + m[2]).toUpperCase();
  return "";
}

async function probeRelayHlsRex(relayUrl) {
  try {
    var r = await _getBin(relayUrl, { "User-Agent": UA });
    var txt = r.data || "";
    if (r.status !== 200 || txt.indexOf("#EXTM3U") < 0) return false;
    var vurl = relayUrl, vtext = txt;
    if (txt.indexOf("#EXT-X-STREAM-INF") >= 0) {
      var vline = txt.split("\n").map(function (x) { return x.trim(); }).filter(function (x) { return x && x.charAt(0) !== "#"; })[0];
      if (!vline) return false;
      vurl = resolveUrlRex(vline, relayUrl);
      var vr = await _getBin(vurl, { "User-Agent": UA });
      vtext = vr.data || "";
      if (vr.status !== 200 || vtext.indexOf("#EXTM3U") < 0) return false;
    }
    var segLine = vtext.split("\n").map(function (x) { return x.trim(); }).filter(function (x) { return x && x.charAt(0) !== "#"; })[0];
    if (!segLine) return false;
    var sr = await _getBin(resolveUrlRex(segLine, vurl), { "User-Agent": UA, "Range": "bytes=0-1023" });
    if (sr.status !== 200 && sr.status !== 206) return false;
    var sd = sr.data || "";
    var tsOk = sd.charCodeAt(0) === 0x47;
    if (!tsOk) { for (var off = 0; off + 376 < sd.length; off++) { if (sd.charCodeAt(off) === 0x47 && sd.charCodeAt(off + 188) === 0x47) { tsOk = true; break; } } }
    if (!tsOk) return false;
    var keyM = vtext.match(/URI="([^"]+)"/);
    if (keyM) {
      var kr = await _getBin(resolveUrlRex(keyM[1], vurl), { "User-Agent": UA });
      if (kr.status !== 200) return false;
    }
    return true;
  } catch (e) { return false; }
}
async function loadResource(params) {
  try {
    var rawLink = String((params && (params.link || params.id || params.url)) || "");
    if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
    var jdM = rawLink.match(/^jd:([A-Za-z0-9._-]+)@@(\d+)(?:@@(\d+))?(?:@@([hm]))?$/);
    if (jdM) {
      var slugJ = jdM[1];
      var epJ = parseInt(jdM[2], 10) || 1;
      var wantH = parseInt(jdM[3] || "0", 10) || 0;
      var kindJ = jdM[4] === "h" ? "hls" : jdM[4] === "m" ? "mp4" : "";
      if (!kindJ) {
        try {
          var irJ = await Widget.http.get(JDPLAY + "&mode=jdinfo&slug=" + encodeURIComponent(slugJ) + "&ep=" + epJ, { headers: { "User-Agent": UA }, timeout: 15000 });
          var infoJ = JSON.parse(bodyOf(irJ) || "{}");
          if (infoJ && infoJ.ok) kindJ = infoJ.kind || "";
        } catch (e) {}
      }
      var relayUrlJ = JDPLAY + "&mode=jdplay&slug=" + encodeURIComponent(slugJ) + "&ep=" + epJ + (wantH ? "&h=" + wantH : "");
      if (kindJ === "hls") {
        var crossJ = await crossLinesRex(slugJ).catch(function () { return []; });
        if (crossJ && crossJ.length) {
          var pickJ = crossJ.filter(function (c) { return !wantH || (parseInt(c.name, 10) || 0) === wantH; });
          var useJ = pickJ.length ? pickJ : crossJ;
          return useJ.map(function (c) { return { name: c.name || "HLS", url: c.url, playerType: "system", customHeaders: c.headers || { "User-Agent": UA } }; });
        }
        if (await probeRelayHlsRex(relayUrlJ)) return [{ name: wantH ? wantH + "p" : "HLS", url: relayUrlJ, playerType: "system", customHeaders: { "User-Agent": UA } }];
      } else if (kindJ) {
        var mp4J = await mp4RelayLineRex(slugJ).catch(function () { return null; });
        if (mp4J) return [{ name: "MP4", url: relayUrlJ, playerType: "system", customHeaders: { "User-Agent": UA } }];
      }
      // 本站现铸兜底：重取详情 ts 走 resolveChain
      var durlJ = HOST + "/zh/video/" + slugJ + "/";
      var htmlJ = await getText(durlJ);
      var tsLiveJ = ((htmlJ || "").match(/data-ts-live="([^"]+)"/) || [])[1] || "";
      var tsIdJ = ((htmlJ || "").match(/data-ts-id="([^"]+)"/) || [])[1] || "";
      if (tsLiveJ && tsIdJ) {
        var linesJ = await resolveChain(tsLiveJ, tsIdJ, epJ, "direct", slugJ);
        if (linesJ && linesJ.length) return linesJ.map(function (l) { return { name: l.name || "播放", url: l.url, playerType: "system", customHeaders: l.headers || { "User-Agent": UA } }; });
      }
      return [];
    }
    var atIdx = rawLink.indexOf("@@");
    if (atIdx > 0) {
      var durl0 = rawLink.slice(0, atIdx);
      var wantLab = rawLink.slice(atIdx + 2);
      var dd0 = await loadDetail(durl0);
      var eps0 = (dd0 && dd0.episodeItems) || [];
      var out0 = [];
      var any0 = [];
      for (var ei = 0; ei < eps0.length; ei++) {
        var ep0 = eps0[ei] || {};
        if (ep0.videoUrl) any0.push({ name: ep0.title || "播放", url: ep0.videoUrl, playerType: "system", customHeaders: ep0.customHeaders });
        if (wantLab && ep0.title !== wantLab) continue;
        if (ep0.videoUrl) out0.push({ name: ep0.title || "播放", url: ep0.videoUrl, playerType: "system", customHeaders: ep0.customHeaders });
      }
      // 2026-12-10：懒集（id @@正片）点播时详情集名是档位名（1080p/720p），
      // 标题对不上也回全部已探活行，别空手落搜索重跑。
      if (out0.length) return out0;
      if (any0.length) return any0;
    }
    var fields = [params && params.title, params && params.seriesName, params && params.description, params && params.name, rawLink];
    var code = "";
    for (var fi = 0; fi < fields.length; fi++) { code = subExtractCode(String(fields[fi] || "")); if (code) break; }
    if (!code) return [];
    var hits = await search({ keyword: code, page: 1 });
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    var target = "";
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk = String(it.link || it.id || "");
      if (!lk) continue;
      var cc = subExtractCode(String(it.title || "")).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
    }
    if (!target) return [];
    var dd = await loadDetail(target);
    var rows = [];
    var eps = (dd && dd.episodeItems) || [];
    for (var i = 0; i < eps.length; i++) {
      var e = eps[i] || {};
      if (e.videoUrl) rows.push({ name: String(e.title || "播放"), url: e.videoUrl, playerType: "system", customHeaders: e.customHeaders });
    }
    return rows;
  } catch (e) { return []; }
}
