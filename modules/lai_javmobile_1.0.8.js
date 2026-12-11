// v1.0.2：AVDB 样式详情（实测修正：补 loadList peopleId/genreId 与裸名路由；点按已直走 loadList 分类页）
// JavMobile for REX (lai_javmobile v1.0.0, 移植自 mira-cat 蜘蛛 py_javmobile)
// 后端：https://javmobile.net/（WordPress JAV 站，无反爬），HTML 正则解析。
// 列表：/{分类}/[/page/N/]；搜索：/?s={kw}；详情页内联 var SOURCES 取播放源：
//   Server1 upload18.org 播放页 window.PLAYER_CONFIG.m3u8（helvid.com 直链，
//   必须用手机 UA 取，helvid 的 token 按设备签发 d=apple）；
//   Server2 audinifer.com 解 pack 混淆 JS 取 m3u8（兜底）。
// 与猫源差异：猫源用本地代理改写 helvid 的 m3u8（修正 MEDIA-SEQUENCE 等），
// REX 无服务端，此处直出原始 m3u8 + customHeaders（手机 UA + upload18 Referer）。

WidgetMetadata = {
  id: "lai_javmobile",
  title: "JavMobile",
  description: "JavMobile（javmobile.net）：最新/有码/无码/破解无码/国产/素人/英字/女优，播放为 helvid 直链 m3u8",
  author: "lai",
  version: "1.0.8",
  requiredVersion: "0.0.1",
  site: "https://javmobile.net",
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
        { name: "path", title: "列表", type: "constant", value: "latest" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "分类",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "分类",
          type: "enumeration",
          value: "censored",
          enumOptions: [
            { title: "有码", value: "censored" },
            { title: "无码", value: "uncensored" },
            { title: "破解无码", value: "uncensored-leaked" },
            { title: "国产", value: "chinese-av" },
            { title: "素人", value: "amateur" },
            { title: "英字", value: "english-subtitle" },
            { title: "女优", value: "actresses" },
            { title: "最新", value: "latest" }
          ]
        },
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

var BASE = "https://javmobile.net";
var SITE = BASE;
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var REFERER = BASE + "/";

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
    .replace(/&#8217;/g, "'")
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

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.7",
    "Referer": referer || REFERER
  };
}

async function fetchText(url, referer) {
  var cur = url;
  for (var hop = 0; hop < 4; hop++) {
    var res = await Widget.http.get(cur, { headers: pageHeaders(referer), timeout: 15000 });
    if (!res) return "";
    var hh = res.headers || {};
    var loc = hh.location || hh.Location || "";
    var body = res.data != null ? String(res.data) : "";
    var st = res.status;
    if (loc && (st === 301 || st === 302 || st === 303 || st === 307 || st === 308 || body.length < 200)) {
      cur = /^https?:\/\//i.test(loc) ? loc : (function () { var om = String(cur).match(/^(https?:\/\/[^\/]+)/); return om ? om[1] + (loc.charAt(0) === "/" ? loc : "/" + loc) : loc; })();
      continue;
    }
    if (body && body.length > 200) return body;
    break;
  }
  try {
    var sf = await Widget.http.get("https://site-fetch.li768435813.workers.dev/?u=" + encodeURIComponent(cur), { headers: pageHeaders(referer), timeout: 20000 });
    var sdata = sf && sf.data != null ? String(sf.data) : "";
    if (sdata && sdata.length > 200) return sdata;
  } catch (e) {}
  return "";
}

// 解析列表卡片: article.loop-post > a[href] > h2.entry-title + img[src]
function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<article\s[^>]*class="[^"]*loop-post[^"]*"[^>]*>([\s\S]*?)<\/article>/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var card = m[1];
    var am = card.match(/<a\s[^>]*href="(https?:\/\/javmobile\.net\/[^"]+\/)"/);
    if (!am) continue;
    var durl = am[1];
    if (seen[durl]) continue;
    seen[durl] = true;
    var title = "";
    var tm = card.match(/<h2[^>]*class="entry-title"[^>]*>([\s\S]*?)<\/h2>/);
    if (tm) title = clean(tm[1]);
    var pic = "";
    var im = card.match(/<img[^>]+src="([^"]+)"/);
    if (im) pic = fixUrl(im[1]);
    if (!title) {
      var parts = durl.split("/").filter(Boolean);
      title = parts[parts.length - 1] || durl;
    }
    out.push({
      id: durl,
      type: "url",
      title: title,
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

function catUrl(tid, page) {
  var base;
  if (tid === "latest" || !tid) base = SITE + "/";
  else base = SITE + "/" + tid + "/";
  if (page > 1) base += "page/" + page + "/";
  return base;
}

async function loadList(params) {
  params = params || {};
  var _pid = String(params.peopleId || params.genreId || params.url || "");
  if (_pid && /^https?:\/\//i.test(_pid)) {
    try { return await loadList({ path: taxPathOf(_pid), page: Math.max(1, parseInt(params.page, 10) || 1) }); } catch (ePid) {}
  }
  var page = parseInt(params.page, 10) || 1;
  var tid = String(params.path || params.cat || "latest");
  var url = catUrl(tid, page);
  try {
    var html = await fetchText(url);
    if (!html) return [{ id: "err", type: "url", title: "载入失败: 空回应", description: url }];
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片", description: url }];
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
  if (!wd) {
    return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  }
  var url;
  if (page > 1) url = SITE + "/page/" + page + "/?s=" + encodeURIComponent(wd);
  else url = SITE + "/?s=" + encodeURIComponent(wd);
  try {
    var html = await fetchText(url);
    if (!html) return [{ id: "err", type: "url", title: "搜索失败: 空回应", description: url }];
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片", description: url }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg + " | URL: " + url }];
  }
}

// 从详情页提取 SOURCES 数组
function extractSources(html) {
  var m = html.match(/var\s+SOURCES\s*=\s*\[(.*?)\];/s);
  if (!m) return [];
  var urls = [];
  var re = /"(https?:\\?\/\\?\/[^"]+)"/g;
  var x;
  while ((x = re.exec(m[1])) !== null) {
    urls.push(x[1].replace(/\\\//g, "/"));
  }
  return urls;
}

// Server1: upload18 播放页 -> window.PLAYER_CONFIG.m3u8 (带1次重试, 站方偶发 chunked 截断)
// 必须用手机 UA 请求，helvid 按 UA 签发 token (d=apple)
// 2026-12-10：playrandom.click 嵌页现为 wrapper iframe（指向轮换 playfree.cyou 子域），
// PLAYER_CONFIG 在 iframe 页里，不再在 wrapper 页——必须跟 iframe 再取，否则永远取不到 m3u8。
// token 绑铸造 IP/d=apple，须手机本机现铸，不可走 dfetch 代铸（会绑错出口 IP）。
async function resolveUpload18(embedUrl) {
  var _st = await u18LoginStreams(embedUrl); if (_st.length) return _st[0].url;
  for (var attempt = 0; attempt < 2; attempt++) {
    var html = "";
    try { html = await fetchText(embedUrl, REFERER); } catch (e) { /* 重试 */ }
    if (!html) continue;
    var ifr = html.match(/<iframe[^>]+src="([^"]*playfree[^"]*)"/i) || html.match(/<iframe[^>]+src="([^"]+)"/i);
    var pageHtml = html;
    if (ifr) {
      var ifrRaw = ifr[1];
      var ifrUrl = ifrRaw;
      if (ifrRaw.indexOf("//") === 0) ifrUrl = "https:" + ifrRaw;
      else if (ifrRaw.charAt(0) === "/") {
        var om = String(embedUrl).match(/^(https?:\/\/[^\/]+)/);
        ifrUrl = om ? om[1] + ifrRaw : ifrRaw;
      } else if (ifrRaw.indexOf("http") !== 0) {
        ifrUrl = String(embedUrl).replace(/\/[^\/]*$/, "") + "/" + ifrRaw;
      }
      try {
        var ih = await fetchText(ifrUrl, embedUrl);
        if (ih) pageHtml = ih;
      } catch (e) { /* 用 wrapper 页继续 */ }
    }
    var m = pageHtml.match(/window\.PLAYER_CONFIG\s*=\s*(\{.*?\});/s);
    if (m) {
      try {
        var cfg = JSON.parse(m[1]);
        var url = t(cfg.m3u8).replace(/\\\//g, "/");
        if (/^https?:\/\/[^/]*helvid\.com\/m\//.test(url)) return url;
        if (/^https?:\/\//.test(url) && url.indexOf(".m3u8") >= 0) return url;
      } catch (e) { /* ignore */ }
    }
    var gm = pageHtml.match(/"m3u8"\s*:\s*"([^"]+)"/) || pageHtml.match(/file\s*:\s*"([^"]+\.m3u8[^"]*)"/) || pageHtml.match(/(https?:\\?\/\\?\/[^\s"']+\.m3u8[^\s"']*)/);
    if (gm) {
      var gu = gm[1].replace(/\\\//g, "/");
      if (/^https?:\/\//.test(gu)) return gu;
    }
  }
  return "";
}

// Server2: audinifer embed 页 -> 解 pack 混淆 JS 取 m3u8
// 站方 packer 用单引号包裹 payload: }('PAYLOAD',36,497,'SYMTAB'.split('|')))
function unpackAudinifer(html) {
  var m = html.match(/eval\(function\(p,a,c,k,e,d\)\{[\s\S]*?\}\('((?:[^'\\]|\\.)*)',(\d+),(\d+),'((?:[^'\\]|\\.)*)'\.split\('\|'\)\)/);
  if (!m) return "";
  var p = m[1].replace(/\\'/g, "'").replace(/\\\\/g, "\\");
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = m[4].split("|");
  var chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function tok(n) {
    var s = "";
    while (n > 0) { s = chars[n % a] + s; n = Math.floor(n / a); }
    return s || "0";
  }
  for (var i = c - 1; i >= 0; i--) {
    if (k[i]) {
      var re = new RegExp("\\b" + tok(i) + "\\b", "g");
      p = p.replace(re, k[i]);
    }
  }
  var um = p.match(/https?:\/\/[^\s"']+\.m3u8[^\s"']*/);
  return um ? um[0] : "";
}

function unpackAllJm(html) {
  var out = "";
  var m = String(html || "").match(/eval\(function\(p,a,c,k,e,d\)\{[\s\S]*?\}\('((?:[^'\\]|\\.)*)',(\d+),(\d+),'((?:[^'\\]|\\.)*)'\.split\('\|'\)\)/);
  if (!m) return out;
  var p = m[1].replace(/\\'/g, "'").replace(/\\\\/g, "\\");
  var a = parseInt(m[2], 10), c = parseInt(m[3], 10), k = m[4].split("|");
  var chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function tok(n) { var s = ""; while (n > 0) { s = chars[n % a] + s; n = Math.floor(n / a); } return s || "0"; }
  for (var i = c - 1; i >= 0; i--) { if (k[i]) { var re = new RegExp("\\b" + tok(i) + "\\b", "g"); p = p.replace(re, k[i]); } }
  return p;
}
async function resolveAudinifer(embedUrl) {
  var html = "";
  try { html = await fetchText(embedUrl, REFERER); } catch (e) { /* ignore */ }
  if (!html) return "";
  var un = unpackAllJm(html);
  var cand = [];
  var re = /https?:\/\/[^\s"'\\]+\.(?:m3u8|txt)[^\s"'\\]*/g, mm;
  while ((mm = re.exec(un))) cand.push(mm[0].replace(/\\\//g, "/"));
  var h3 = cand.filter(function (u) { return /hls3/i.test(u); });
  var h2 = cand.filter(function (u) { return /hls2/i.test(u); });
  var ordered = h3.concat(h2).concat(cand.filter(function (u) { return h3.indexOf(u) < 0 && h2.indexOf(u) < 0; }));
  var origin = "";
  try { origin = embedUrl.replace(/^(https?:\/\/[^/]+).*/, "$1"); } catch (e) {}
  for (var i = 0; i < ordered.length; i++) {
    var txt = "";
    try {
      var res = await Widget.http.get(ordered[i], { headers: { "User-Agent": UA, "Referer": embedUrl, "Origin": origin }, timeout: 15000 });
      txt = res && res.data != null ? String(res.data) : "";
    } catch (e) { txt = ""; }
    if (txt && txt.indexOf("#EXTM3U") >= 0) return ordered[i];
  }
  return ordered[0] || unpackAudinifer(html);
}

// 解析播放地址 (实时解析, token 时效约 30 分钟)
// 返回 { url, referer }: helvid 会 403 掉 Referer 为 javmobile.net 的请求,
// 必须用取源的 embed 页 (upload18.org) 作 Referer
function variantsOfMasterJm(master, baseUrl) {
  var out = [];
  if (!master || master.indexOf("#EXT-X-STREAM-INF") < 0) return out;
  var lines = String(master).split("\n");
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    var h = 0;
    var rm = lines[i].match(/RESOLUTION=(\d+)x(\d+)/);
    if (rm) h = parseInt(rm[2], 10);
    var nm = lines[i].match(/NAME="([^"]+)"/);
    var name = nm ? nm[1] : (h ? h + "p" : "");
    var url = "";
    for (var j = i + 1; j < lines.length; j++) {
      var t = lines[j].replace(/^\s+|\s+$/g, "");
      if (t) { url = t; break; }
    }
    if (!url) continue;
    if (url.indexOf("http") !== 0) {
      var bp = String(baseUrl || "").split("?")[0];
      if (url.indexOf("//") === 0) url = "https:" + url;
      else if (url.charAt(0) === "/") url = bp.replace(/^(https?:\/\/[^/]+).*/, "$1") + url;
      else url = bp.slice(0, bp.lastIndexOf("/") + 1) + url;
    }
    out.push({ name: name || (h ? h + "p" : "正片"), h: h, url: url });
  }
  out.sort(function (a, b) { return b.h - a.h; });
  return out;
}
async function rowsOfMasterJm(masterUrl, referer, label) {
  var master = "";
  try { master = await fetchText(masterUrl, referer); } catch (e) { master = ""; }
  var vars = variantsOfMasterJm(master, masterUrl);
  var headers = { "User-Agent": UA, "Referer": referer || REFERER };
  if (vars.length > 1) {
    var hi = vars.filter(function (v) { return v.h >= 720; });
    var use = hi.length ? hi : vars;
    return use.map(function (v) { return { name: label + " · " + v.name, url: v.url, headers: headers }; });
  }
  if (vars.length === 1) return [{ name: label + " · " + vars[0].name, url: vars[0].url, headers: headers }];
  return [{ name: label, url: masterUrl, headers: headers }];
}
async function resolvePlay(durl, htmlIn) {
  var html = htmlIn || await fetchText(durl);
  if (!html) return { url: "", referer: "" };
  var sources = extractSources(html);
  var i, s;
  var rows = [];
  // Server1 (upload18/playrandom, helvid m3u8 → 变体行)
  for (i = 0; i < sources.length; i++) {
    s = sources[i];
    if (/upload18\.(org|click|to)|playrandom\.click/i.test(s)) {
      var m3u8 = await resolveUpload18(s);
      if (m3u8) rows = rows.concat(await rowsOfMasterJm(m3u8, s, "正片"));
    }
  }
  // Server2 (audinifer, 解混淆 → 变体行)
  for (i = 0; i < sources.length; i++) {
    s = sources[i];
    if (/audinifer\.com/i.test(s)) {
      var m2 = await resolveAudinifer(s);
      if (m2) rows = rows.concat(await rowsOfMasterJm(m2, s, "Server2"));
    }
  }
  if (rows.length) return { url: rows[0].url, referer: rows[0].headers.Referer, rows: rows };
  return { url: "", referer: "", rows: [] };
}

function detailUrl(link) {
  var id = String(link || "");
  if (/^https?:\/\//.test(id)) return id.replace(/^https?:\/\/[^/]+/, SITE);
  return SITE + "/" + id.replace(/^\/+|\/+$/g, "") + "/";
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
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = fixUrl(href);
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
    var rawLink = String((params && (params.link || params.id || params.url)) || "");
    if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
    var atIdx = rawLink.indexOf("@@");
    if (atIdx > 0) {
      var durl0 = rawLink.slice(0, atIdx);
      var wantLab = rawLink.slice(atIdx + 2);
      var dd0 = await loadDetail(durl0);
      var eps0 = (dd0 && (dd0.episodeItems || dd0.childItems)) || [];
      var out0 = [];
      for (var ei = 0; ei < eps0.length; ei++) {
        var ep0 = eps0[ei] || {};
        if (wantLab && ep0.title !== wantLab) continue;
        if (ep0.videoUrl) out0.push({ name: ep0.title || "播放", url: ep0.videoUrl, playerType: ep0.playerType || "system", customHeaders: ep0.customHeaders });
      }
      if (out0.length) return out0;
    }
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
    // 裸名（App 只传名字）：先试 /star/<slug>/，取不到再搜；绝不回 null。
    try {
      var _bare = (link && typeof link === "object") ? String(link.link || link.id || link.url || "") : String(link || "");
      if (_bare && _bare.indexOf("actor:") === 0) _bare = _bare.slice(6);
      else if (_bare && _bare.indexOf("tag:") === 0) _bare = _bare.slice(4);
      if (_bare && !/^https?:\/\//i.test(_bare) && (_bare.indexOf(" ") >= 0 || /[^\x00-\x7F]/.test(_bare))) {
        var _slug = _bare.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9\-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
        var _bw = [];
        if (_slug) { try { _bw = await loadList({ path: "star/" + _slug, page: 1 }); } catch (eB1) {} }
        if (!_bw.length || (_bw[0] && (_bw[0].id === "empty" || _bw[0].id === "err"))) _bw = await search({ keyword: _bare, page: 1 });
        if (!Array.isArray(_bw)) _bw = [];
        var _br = _bw.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip"; });
        return { id: _bare, type: "detail", mediaType: "movie", title: _bare, link: SITE + "/star/" + _slug + "/", description: "演员 · 共 " + _br.length + " 部作品", videoUrl: "", childItems: [], relatedItems: _br.length ? _br : _bw };
      }
    } catch (eBare) {}

    // AVDB 样式：点按演员/分类 → 打开该演员/分类的全部影片。
    try {
      var taxUrl = detailUrl(link);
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

  var durl = detailUrl(link);
  try {
    var html = await fetchText(durl);
    if (!html) {
      return { id: durl, type: "url", title: "载入失败", description: "详情页空回应" };
    }
    var name = "";
    var tm = html.match(/<h1 class="title">([\s\S]*?)<\/h1>/);
    if (tm) name = clean(tm[1]);
    if (!name) {
      var om = html.match(/<meta property="og:title" content="([^"]+)"/);
      if (om) name = clean(om[1]);
    }
    var parts = durl.split("/").filter(Boolean);
    if (!name) name = parts[parts.length - 1] || "JavMobile";

    var pic = "";
    var pm = html.match(/<meta property="og:image" content="([^"]+)"/);
    if (pm) pic = fixUrl(pm[1]);
    // 兜底: 海报 URL 可由 slug 推导 (upload18.cc/v/{大写SLUG}/poster.jpg, 与列表卡片一致)
    if (!pic || pic.indexOf("cropped-javmobile") >= 0) {
      var slug = parts[parts.length - 1] || "";
      pic = slug ? "https://upload18.cc/v/" + slug.toUpperCase() + "/poster.jpg" : "";
    }

    var desc = "";
    var dm = html.match(/<meta name="description" content="([^"]+)"/);
    if (dm) desc = clean(dm[1]);

    var r = await resolvePlay(durl, html);
    if (!r || !r.url) {
      return {
        id: durl,
        type: "url",
        title: name,
        link: durl,
        posterPath: pic,
        coverUrl: pic,
        backdropPath: pic,
        description: "未找到播放地址"
      };
    }

    var epsJm = (r.rows || []).map(function (row, idx) {
      return {
        id: durl + "@@" + row.name,
        type: "url",
        title: row.name,
        link: durl + "@@" + row.name,
        videoUrl: row.url,
        playerType: "system",
        seasonNumber: 1,
        episodeNumber: idx + 1,
        customHeaders: row.headers
      };
    });
    return taxWire({
      id: durl,
      type: "detail",
      title: name,
      link: durl,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      description: desc || name,
      videoUrl: r.url,
      playerType: "app",
      customHeaders: {
        "User-Agent": UA,
        "Referer": r.referer || REFERER
      },
      episodeItems: epsJm
    }, html);
  } catch (e) {
    return { id: durl, type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

async function u18LoginStreams(embedUrl) {
  try {
    var rr = await Widget.http.get("https://site-fetch.li768435813.workers.dev/u18?u=" + encodeURIComponent(embedUrl), { headers: { "User-Agent": UA }, timeout: 60000 });
    var uj = null;
    try { uj = JSON.parse(rr && rr.data != null ? (typeof rr.data === "string" ? rr.data : JSON.stringify(rr.data)) : ""); } catch (e) { uj = null; }
    if (!uj || !uj.ok) return [];
    if (uj.streams && uj.streams.length) return uj.streams;
    if (uj.master) return [{ label: "1080P", url: uj.master }];
    if (uj.frame) {
      var variants = [uj.frame, uj.frame.replace(/\.playfree\.(sbs|cyou)\//, ".playrandom.click/"), uj.frame.replace(/\.playrandom\.click\//, ".playfree.sbs/")];
      for (var vi = 0; vi < variants.length; vi++) {
        var html = "";
        try { var fr = await Widget.http.get(variants[vi], { headers: { "User-Agent": UA, "Referer": "https://upload18.org/" }, timeout: 20000 }); html = fr && fr.data != null ? String(fr.data) : ""; } catch (e) { html = ""; }
        var m = html.match(/"m3u8"\s*:\s*"([^"]+)"/) || html.match(/(https?:\\?\/\\?\/[^\s"'<>]+\.m3u8[^\s"'<>]*)/);
        if (m) return [{ label: "1080P", url: m[1].replace(/\\\//g, "/").replace(/&amp;/g, "&") }];
      }
    }
  } catch (e) {}
  return [];
}
