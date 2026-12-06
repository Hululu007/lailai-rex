// v1.0.8（2026-12-07）：无码流出分类改无码——查实本站无 JAV 无码流出/RM/LTX/减码内容
//   （搜「流出」全是国产标题带「流出」二字、搜「无码流出」仅 1 部 FC2），真无码只有
//   日韩无码类（HEYZO/FC2/Caribbean/1pondo 原生无码）；原「无码流出」搜「流出」内容
//   不对版已废，改指无码类 tid 3 并去重删原日韩无码条目。
// v1.0.2：AVDB 样式详情：详情页没有 /actress/ 或 /category/ 链接，演员在 hr-actor 区、标签在 hr-tags 区、分类在 hr-categories 区（均为搜索/分类页链接）；点按走搜索或分类页（均已对真站页实测：演员搜索 20 条、分类页 24 条）；genreItems 补 link；补 loadList peopleId/genreId 与 loadDetail 裸名派发；详情挂 relatedItems（猜你喜欢）；vod_actor 为空的片 peoples 留空不编造
// v1.0.1：AVDB 样式详情：peoples/genreItems + 点按路由
// KanAV for REX (lai_kanav v1.0.0)
// 移植自 mira-cat 蜘蛛 kanav.js, 后端: https://kanav.ad (AppleCMS 站, 服务端渲染)。
// 列表: /index.php/vod/type/id/{tid}/page/{p}.html, 与蜘蛛同一套选择器解析
//   (.post-list .col-md-3 -> .entry-title a + img[data-original])。
// 详情: 播放页内嵌 var player_aaaa={...}, 其 url 为 base64 后再 URL 转义的串,
//   蜘蛛的解法是 base64 解码 -> UTF-8 -> decodeURIComponent; REX 沙箱无 CryptoJS,
//   本模块内置纯 JS base64 解码实现同一逻辑 (已与 CryptoJS 结果逐字比对一致)。
// 封面为站方图床直链 (img.11yun.xyz), 无防盗链, 直出不走代理。

WidgetMetadata = {
  id: "lai_kanav",
  title: "KanAV",
  description: "KanAV（kanav.ad）：中文字幕/日韩有码无码/国产AV/自拍泄密等分类，详情页 player_aaaa 实时解密播放",
  author: "lai",
  version: "1.0.8",
  requiredVersion: "0.0.1",
  site: "https://kanav.ad",
  detailCacheDuration: 180,
  modules: [
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "3" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "wd:大屁股" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "wd:巨乳" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "1" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "日韩有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "2" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "国产AV", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "4" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "自拍泄密", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "30" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "探花约炮", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "31" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "主播录制", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "32" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "动漫番剧", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "20" }, { name: "page", title: "页码", type: "page", value: "1" } ] }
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

var BASE = "https://kanav.ad";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1";

function pageHeaders() {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Referer": BASE + "/"
  };
}

function absUrl(u) {
  var s = String(u || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.charAt(0) === "/" && s.charAt(1) === "/") return "https:" + s;
  return BASE + (s.charAt(0) === "/" ? s : "/" + s);
}

var SITE_FETCH_K = "https://site-fetch.li768435813.workers.dev";
function looksRealK(s) {
  return !!s && s.length > 300 && !/Your request was blocked|Just a moment|Checking your browser|Attention Required|cf-challenge/i.test(s);
}
async function fetchText(url) {
  var legs = [
    (async function () { try { var r = await Widget.http.get(url, { headers: pageHeaders(), timeout: 12000 }); return r && r.data != null ? (typeof r.data === "string" ? r.data : JSON.stringify(r.data)) : ""; } catch (e) { return ""; } })(),
    (async function () { try { var r = await Widget.http.get(SITE_FETCH_K + "/?u=" + encodeURIComponent(url), { headers: pageHeaders(), timeout: 12000 }); return r && r.data != null ? (typeof r.data === "string" ? r.data : JSON.stringify(r.data)) : ""; } catch (e) { return ""; } })(),
    (async function () { try { var r = await Widget.http.get("https://r.jina.ai/" + url, { headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Referer": BASE + "/", "x-respond-with": "html" }, timeout: 12000 }); return r && r.data != null ? (typeof r.data === "string" ? r.data : JSON.stringify(r.data)) : ""; } catch (e) { return ""; } })()
  ];
  var body = await new Promise(function (resolve) {
    var done = false, left = legs.length, best = "";
    function finish(v) { if (!done) { done = true; resolve(v); } }
    legs.forEach(function (p) {
      Promise.resolve(p).then(function (v) {
        v = v || "";
        if (v.length > best.length) best = v;
        if (looksRealK(v)) { finish(v); return; }
        if (--left <= 0) finish(best);
      }).catch(function () { if (--left <= 0) finish(best); });
    });
    if (typeof setTimeout === "function") setTimeout(function () { finish(best); }, 12000);
  });
  if (!body) throw new Error("空回应");
  return body;
}

// 纯 JS base64 解码 (输出 Latin-1 字节串), 行为与 CryptoJS.enc.Base64.parse 对齐:
// 忽略字母表外字符, 正确处理 = 填充。
function b64Decode(input) {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var str = String(input || "").replace(/[^A-Za-z0-9+/=]/g, "");
  var out = "";
  var i = 0;
  while (i < str.length) {
    var c1 = str.charAt(i++);
    var c2 = str.charAt(i++);
    var c3 = str.charAt(i++);
    var c4 = str.charAt(i++);
    var e1 = chars.indexOf(c1);
    var e2 = c2 === "=" ? 0 : chars.indexOf(c2);
    var e3 = c3 === "=" ? 0 : chars.indexOf(c3);
    var e4 = c4 === "=" ? 0 : chars.indexOf(c4);
    if (e1 < 0 || e2 < 0) break;
    out += String.fromCharCode((e1 << 2) | (e2 >> 4));
    if (c3 !== "=" && c3 !== "") out += String.fromCharCode(((e2 & 15) << 4) | (e3 >> 2));
    if (c4 !== "=" && c4 !== "") out += String.fromCharCode(((e3 & 3) << 6) | e4);
    if (c3 === "=" || c4 === "=") break;
  }
  return out;
}

// 解 player_aaaa 的 url: base64 -> decodeURIComponent (与蜘蛛 decryptPlayUrl 等价)
function decodePlayUrl(encoded) {
  var raw = String(encoded || "");
  if (!raw) return "";
  try {
    var dec = b64Decode(raw);
    if (dec) {
      try { return decodeURIComponent(dec); } catch (_) { return dec; }
    }
  } catch (_) {}
  try { return decodeURIComponent(raw); } catch (_) { return raw; }
}

function extractPlayer(html) {
  var src = String(html || "");
  var i = src.indexOf("player_aaaa");
  if (i < 0) return null;
  var j = src.indexOf("{", i);
  if (j < 0) return null;
  var depth = 0, inStr = false, esc = false;
  for (var k = j; k < src.length; k++) {
    var c = src[k];
    if (esc) { esc = false; continue; }
    if (c === "\\") { esc = true; continue; }
    if (c === '"') { inStr = !inStr; continue; }
    if (inStr) continue;
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) { try { return JSON.parse(src.slice(j, k + 1)); } catch (e) { return null; } } }
  }
  return null;
}

function parseCards(html) {
  var out = [];
  var seen = {};
  var blocks = String(html || "").split("col-md-3");
  for (var i = 1; i < blocks.length; i++) {
    var win = blocks[i].slice(0, 3000);
    var lm = win.match(/href="([^"]*\/vod\/play\/id\/(\d+)[^"]*)"/);
    if (!lm) continue;
    var id = lm[2];
    if (seen[id]) continue;
    seen[id] = 1;
    var title = "";
    var tm = win.match(/entry-title[\s\S]{0,200}?<a[^>]*title="([^"]*)"/) || win.match(/<img[^>]+alt="([^"]*)"/);
    if (tm) title = cleanText(tm[1]);
    var pic = "";
    var pm = win.match(/data-original="([^"]+)"/) || win.match(/<img[^>]+src="([^"]+)"/);
    if (pm) pic = absUrl(pm[1]);
    var remark = "";
    var rm = win.match(/model-view-left[^>]*>([^<]*)</);
    if (rm) remark = cleanText(rm[1]);
    var link = absUrl(lm[1]);
    out.push({ id: link, type: "url", title: title || id, posterPath: pic, coverUrl: pic, backdropPath: pic, link: link, description: remark, mediaType: "movie" });
  }
  return out;
}

function cleanText(x) { return String(x || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim(); }

// 1.0.8：分类列表改走类型页 HTML——实测 ajax/data.html 已忽略 tid（各分类回同一最新列表），
// 类型页 /vod/type/id/{tid}/page/{p}.html 按分类正确出条（cat3=HEYZO、cat1=SNOS 实测）。
async function fetchTypeList(tid, page) {
  var url = BASE + "/index.php/vod/type/id/" + tid + "/page/" + page + ".html";
  var html = await fetchText(url);
  return parseCards(html);
}

// 1.0.4：列表走 MacCMS AJAX（/index.php/ajax/data.html）
async function fetchAjaxList(tid, page, wd) {
  var url = BASE + "/index.php/ajax/data.html?mid=1&page=" + page + "&limit=20" + (wd ? "&wd=" + encodeURIComponent(wd) : "&tid=" + encodeURIComponent(tid));
  var txt = await fetchText(url);
  if (!txt) return [];
  var j = null;
  try { j = JSON.parse(txt); } catch (e) { return []; }
  var list = (j && j.list) || [];
  var out = [];
  for (var i = 0; i < list.length; i++) {
    var v = list[i] || {};
    if (!v.vod_id) continue;
    var link = BASE + "/index.php/vod/play/id/" + v.vod_id + "/sid/1/nid/1.html";
    var pic = absUrl(v.vod_pic || "");
    out.push({ id: link, type: "url", title: cleanText(v.vod_name || "") || String(v.vod_id), posterPath: pic, coverUrl: pic, backdropPath: pic, link: link, description: cleanText(v.vod_remarks || ""), mediaType: "movie" });
  }
  return out;
}

async function fetchSearchList(wd, page) {
  var url = BASE + "/index.php/vod/search/by/time_add/page/" + page + "/wd/" + encodeURIComponent(wd) + ".html";
  var html = await fetchText(url);
  return parseCards(html);
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  if (taxId && (TAX_SEARCH_RE.test(taxId) || TAX_TYPE_RE.test(taxId))) {
    try { var td = await taxRoute(taxId, params.peopleId ? true : (params.genreId ? false : null)); return td.relatedItems || []; } catch (e) { return []; }
  }
  var page = parseInt(params.page, 10) || 1;
  var tid = String(params.path || "1");
  var url = BASE + "/index.php/vod/type/id/" + tid + "/page/" + page + ".html";
  try {
    var list;
    if (tid.indexOf("wd:") === 0) list = await fetchSearchList(tid.slice(3), page);
    else list = await fetchTypeList(tid, page);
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
  var url = BASE + "/index.php/vod/search/by/time_add/page/" + page + "/wd/" + encodeURIComponent(wd) + ".html";
  try {
    var list = await fetchSearchList(wd, page);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg + " | URL: " + url }];
  }
}

var TAX_TYPE_RE = /\/vod\/type\/id\/\d+/i;
var TAX_SEARCH_RE = /\/vod\/search\.html\?wd=/i;

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|vod\/type\/id\/\d+)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|stars?|star|performers?|models?|pornstars?|makers?|labels?|studios?|all|全部|分类|演员|标签|女优|题材|片商)$/i;

function taxRealWorks(works) {
  var out = [];
  for (var i = 0; i < works.length; i++) {
    var w = works[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip" && w.id !== "supjav-diag-parse" && String(w.id || "").indexOf("supjav-diag") !== 0) out.push(w);
  }
  return out;
}

// v1.0.2：详情页没有 /actress/ 或 /category/ 链接；演员在 hr-actor 区、标签在 hr-tags 区、
// 分类在 hr-categories 区（均为 /vod/search.html?wd=... 或 /vod/type/id/N.html 链接）。
// vod_actor 为空的片（如国产自拍）peoples 留空，不编造。
function taxSearchUrl(name) {
  return BASE + "/index.php/vod/search.html?wd=" + encodeURIComponent(name) + "&by=time_add";
}
function taxLinksFromDiv(html, cls) {
  var out = [];
  var seen = {};
  var dm = String(html || "").match(new RegExp('<div class="hr-style ' + cls + ' info"></div>([\\s\\S]*?)</div>', "i"));
  if (!dm) return out;
  var sec = dm[1];
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(sec)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40) continue;
    if (href === "#") continue;
    if (/^上映日期/.test(name)) continue;
    var abs = absUrl(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    if (seen[name]) continue;
    seen[name] = 1;
    out.push({ name: name, href: abs });
    if (out.length >= 20) break;
  }
  return out;
}
function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var actors = taxLinksFromDiv(html, "hr-actor");
  for (var i = 0; i < actors.length; i++) {
    var an = actors[i].name;
    if (seenP[an]) continue;
    seenP[an] = 1;
    var aUrl = taxSearchUrl(an);
    peoples.push({ id: aUrl, title: an, name: an, link: aUrl, role: "演员" });
  }
  if (!peoples.length) {
    // hr-actor 为空时退回 vod_actor JSON（部分片只有 JSON 里有演员）
    var am = String(html || "").match(/"vod_actor"\s*:\s*"((?:\\.|[^"\\])*)"/);
    if (am) {
      var decoded = am[1];
      try { decoded = JSON.parse("\"" + am[1] + "\""); } catch (e) {}
      var parts = String(decoded || "").split(/[,，、]/);
      for (var j = 0; j < parts.length; j++) {
        var nm = String(parts[j] || "").replace(/\s+/g, " ").trim();
        if (!nm || nm.length > 40 || seenP[nm]) continue;
        seenP[nm] = 1;
        var u2 = taxSearchUrl(nm);
        peoples.push({ id: u2, title: nm, name: nm, link: u2, role: "演员" });
      }
    }
  }
  var tags = taxLinksFromDiv(html, "hr-tags");
  for (var k = 0; k < tags.length; k++) {
    var tn = tags[k].name;
    if (seenG[tn]) continue;
    seenG[tn] = 1;
    var tUrl = taxSearchUrl(tn);
    genreItems.push({ id: tUrl, title: tn, link: tUrl });
  }
  var cats = taxLinksFromDiv(html, "hr-categories");
  for (var c = 0; c < cats.length; c++) {
    var cn = cats[c].name;
    if (seenG[cn]) continue;
    seenG[cn] = 1;
    genreItems.push({ id: cats[c].href, title: cn, link: cats[c].href });
  }
  return { peoples: peoples, genreItems: genreItems };
}

// v1.0.2：演员/标签点按是 /vod/search.html?wd=<名>（站内搜索即该名全部作品，
// 已实测演员搜索页 20 条）；分类点按是 /vod/type/id/N.html（已实测 24 条）。
async function taxBareName(name) {
  var works = [];
  try { works = await search({ keyword: name, page: 1 }); } catch (e) { works = []; }
  if (!Array.isArray(works)) works = [];
  var real = taxRealWorks(works);
  return { id: "search:" + name, type: "detail", mediaType: "movie", title: name, link: "search:" + name, description: "搜索 · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real.length ? real : works };
}
async function taxRoute(url, isActressHint) {
  var isType = TAX_TYPE_RE.test(url);
  var isActress = isType ? false : (isActressHint != null ? isActressHint : true);
  var wd = "";
  var wm = String(url).match(/[?&]wd=([^&]+)/);
  if (wm) { try { wd = decodeURIComponent(wm[1]); } catch (e) { wd = wm[1]; } }
  var works = [];
  var title = wd || "";
  if (isType) {
    try {
      var html = await fetchText(url);
      if (html) {
        works = parseCards(html);
        var tm = html.match(/<title>([\s\S]*?)<\/title>/i);
        if (tm) {
          var tn = tm[1].split("/")[0].replace(/\s*-.*$/, "").trim();
          if (tn) title = tn;
        }
      }
    } catch (e) {}
  } else if (wd) {
    try { works = await search({ keyword: wd, page: 1 }); } catch (e) { works = []; }
  }
  if (!Array.isArray(works)) works = [];
  var realWorks = taxRealWorks(works);
  return {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: title || (isActress ? "演员" : "分类"),
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}


function subExtractCode(text) {
  var t = String(text || "");
  var m = t.match(/FC2-?PPV-?(\d{6,7})/i);
  if (m) return "FC2-PPV-" + m[1];
  m = t.match(/HEYZO-?(\d{4})/i);
  if (m) return "HEYZO-" + m[1];
  m = t.match(/CARIBBEANCOM-?(\d{6})-?(\d{3})/i);
  if (m) return "CARIBBEANCOM-" + m[1] + "-" + m[2];
  m = t.match(/1PONDO-?(\d{6})-?(\d{3})/i);
  if (m) return "1PONDO-" + m[1] + "-" + m[2];
  m = t.match(/\b([A-Za-z]{2,5})-?(\d{3,5})\b/);
  if (m) return (m[1] + "-" + m[2]).toUpperCase();
  return "";
}

// ---- AVDB 回落（loadResource 由 add_lr.py 加入）----
function avdbTierOf(name) {
  var t = String(name || "");
  if (/无码|流出|破解|去码|减码| uncensored|leak|RM|LTX/i.test(t)) return 1;
  return 0;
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
function codeFromParams(params) {
  var p = params || {};
  var fields = [p.title, p.seriesName, p.description, p.name, p.link, p.url, p.id];
  for (var i = 0; i < fields.length; i++) {
    var c = subExtractCode(String(fields[i] || ""));
    if (c) return c;
  }
  return "";
}
async function loadResource(params) {
  try {
    var code = codeFromParams(params);
    if (!code) return [];
    var hits = await search({ keyword: code, page: 1 });
    var target = "";
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk0 = String(it.link || it.id || "");
      var tt0 = String(it.title || "");
      if (lk0.indexOf("/empty") >= 0 || tt0.indexOf("没有找到") >= 0 || tt0.indexOf("没有相关") >= 0 || tt0.toLowerCase().indexOf("not found") >= 0) continue;
      var lk = String(it.link || it.id || "");
      if (!lk) continue;
      var tt = tt0 + " " + lk;
      var cc = subExtractCode(tt).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
      if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
    }
    if (!target) return [];
    var dd = await loadDetail(target);
    var rows = avdbRowsFromDetail(dd);
    rows.sort(function (a, b) { return avdbTierOf(b.name) - avdbTierOf(a.name); });
    return rows;
  } catch (e) { return []; }
}

async function loadDetail(link) {
  try {
    var inObj = (link && typeof link === "object") ? link : null;
    var rawLink = link;
    if (rawLink && typeof rawLink === "object") rawLink = rawLink.link || rawLink.id || rawLink.url || rawLink.videoUrl || "";
    var rawStr = String(rawLink || "");
    if (rawStr && rawStr.indexOf("http") !== 0 && rawStr.indexOf("/") < 0 && rawStr.indexOf(":") < 0) {
      return await taxBareName(rawStr);
    }
    var url = absUrl(rawStr);
    if (TAX_ACTRESS_RE.test(url) || TAX_GENRE_RE.test(url) || TAX_TYPE_RE.test(url) || TAX_SEARCH_RE.test(url)) {
      var hint = inObj ? (inObj.role === "演员") : null;
      return await taxRoute(url, hint);
    }
    if (!url) return { id: String(link || "err"), type: "url", title: "解析失败", description: "链接为空" };
    var html = await fetchText(url);

    var name = "";
    var tm = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (tm) {
      name = tm[1].replace(/^在线播放\s*-\s*/i, "").replace(/\s*-\s*KanAV[\s\S]*$/i, "").trim();
    }
    var pic = "";
    var pm = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (pm) pic = absUrl(pm[1]);

    var player = extractPlayer(html);
    var playUrl = "";
    if (player && player.url) {
      playUrl = decodePlayUrl(player.url);
      if (!/^https?:\/\//i.test(playUrl)) {
        var alt = String(player.url);
        if (/^https?:\/\//i.test(alt)) playUrl = alt;
      }
    }
    if (!playUrl) {
      return { id: url, type: "url", title: name || "解析失败", description: "未找到播放地址" };
    }

    var ret = {
      id: url,
      type: "detail",
      title: name || "KanAV",
      link: url,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      videoUrl: playUrl,
      playerType: "app",
      customHeaders: {
        "User-Agent": UA,
        "Referer": BASE + "/"
      }
    };
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) ret.peoples = tax.peoples;
    if (tax.genreItems.length) ret.genreItems = tax.genreItems;
    var relAll = parseCards(html);
    var rel = [];
    for (var ri = 0; ri < relAll.length; ri++) {
      if (relAll[ri].id !== url && relAll[ri].link !== url) rel.push(relAll[ri]);
      if (rel.length >= 12) break;
    }
    if (rel.length) ret.relatedItems = rel;
    return ret;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}
