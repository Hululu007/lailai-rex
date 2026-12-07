// v1.0.8（2026-12-07）：JavTiful 播放接口改版跟进（照 JavLust 1.0.9 新链）：playback 对象内分开抽
//   endpoint/ticket（ticket 可选），POST 取 sources，renewTicket 续票一次；每源探活（手动跟 302、Range 探首字节），
//   探不过走 WAF 重试（failedMedia 换 retrySrc）；集 id 带详情地址+档位，loadResource 点播现铸；令牌地址直交播放器。
// v1.0.4：AVDB 样式详情：genreItems 补 link；补 loadList peopleId/genreId 与 loadDetail 裸名派发（女优页/分类页均已对真站页实测干净，各 23 条 0 重叠）
// v1.0.3：AVDB 样式详情：peoples/genreItems + 点按路由
// Javtiful for REX (lai_javtiful v1.0.2)
// v1.0.2（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// v1.0.1（2026-11-09）：分辨率选择——POST playback 的 sources 全量出集（档位名取自 src 路径 /(\d+)p/，无则用 size），
//   seasons[].episodes 与 episodeItems[] 每集带 videoUrl，REX episodes 数组同步保留；fallbackSrc 仅作单档兜底。
// 移植自 mira-cat 蜘蛛 py_javtiful.js（只读蓝图），后端 https://javtiful.com。
// 列表：卡片 <a href="/video/{id}/{slug}">，封面取懒加载真图（data-front-lazy-src / data-src，跳过占位图）。
// 详情：页内内联 JSON "playback"（endpoint + ticket，票据时效约 30 分钟，播放时现取现投）；
//   POST 该 endpoint（ticket 表单体，头 X-Requested-With + Referer embed 页）取 sources；
//   有几档清晰度按 size 取最高一档直链；2026-11-01 后站方 sources 改相对地址 MP4（如 /media/video/{id}/720p?…，
//   无 .mp4 后缀），相对地址一律补成 javtiful.com 绝对地址；无 fallbackSrc 时不硬凑 MP4 线。
// 字幕：猫源本身无字幕线，本模块不接。

WidgetMetadata = {
  id: "lai_javtiful",
  title: "Javtiful",
  description: "Javtiful（javtiful.com）：无码破解/最新/无码/有码等 25 个分类，详情按 sources 全档位出集、点集播对应档位直链",
  author: "lai",
  version: "1.0.8",
  requiredVersion: "0.0.1",
  site: "https://javtiful.com",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [ { name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" } ] },
    { title: "无码破解", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/reducing-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/videos" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/censored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "丰满", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/bbw/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/big-tits/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "偷情", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/affair/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/amateur/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "美少女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/beautiful-girl/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "国产", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/chinese-av/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "角色扮演", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/cosplay/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "剧情", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/drama/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女上司", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/female-boss/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女侦探", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/female-investigator/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女学生", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/female-student/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女教师", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/female-teacher/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "家政妇", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/housekeeper/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "催眠", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/hypnosis/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/married-woman/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "熟女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/mature-woman/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "熟妇", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/milf/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "护士", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/nurse/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "OL", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/office-lady/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "校园", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/school-girls/" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "嫂子", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/sister-in-law/" }, { name: "page", title: "页码", type: "page", value: "1" } ] }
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

var HOST = "https://javtiful.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1";

function t(v) {
  return String(v == null ? "" : v).trim();
}

function cleanText(s) {
  return t(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); })
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

function firstMatch(text, re, idx) {
  var m = String(text || "").match(re);
  return m ? t(m[idx || 1] || "") : "";
}

function absUrl(url) {
  url = t(url);
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  if (url.charAt(0) === "/") return HOST + url;
  return HOST + "/" + url;
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || HOST + "/"
  };
}

async function getText(url, referer) {
  var res = await Widget.http.get(url, { headers: pageHeaders(referer) });
  var body = res && res.data != null ? String(res.data) : "";
  if (!body) throw new Error("空回应");
  return body;
}

function imgOf(block) {
  var clean = block.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  var tagRe = /<img[^>]*>/gi;
  var tagM;
  while ((tagM = tagRe.exec(clean))) {
    var tag = tagM[0];
    var dm = tag.match(/data-[a-z0-9\-]*lazy-src\s*=\s*"([^"]+)"/i)
      || tag.match(/data-src\s*=\s*"([^"]+)"/i)
      || tag.match(/data-original\s*=\s*"([^"]+)"/i);
    if (dm && dm[1] && !/placeholder/i.test(dm[1]) && dm[1].indexOf("data:image") !== 0) {
      return dm[1].charAt(0) === "/" ? HOST + dm[1] : dm[1];
    }
    var sm = tag.match(/src\s*=\s*"([^"]+)"/i);
    if (sm && sm[1] && !/placeholder/i.test(sm[1]) && sm[1].indexOf("data:image") !== 0) {
      return sm[1].charAt(0) === "/" ? HOST + sm[1] : sm[1];
    }
  }
  return "";
}

function parseCards(html) {
  var items = [];
  var seen = {};
  var re = /<a[^>]*href="(\/video\/\d+\/[^"]+)"[^>]*>([\s\S]{0,1200}?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var href = m[1];
    if (seen[href]) continue;
    seen[href] = 1;
    var inner = m[2];
    var title = "";
    var am = inner.match(/<img[^>]*alt="([^"]+)"/i);
    if (am) title = cleanText(am[1]).replace(/^Thumbnail for\s+/i, "");
    if (!title) title = cleanText(inner);
    if (!title || title.length < 2) continue;
    var url = absUrl(href);
    var cover = imgOf(inner);
    items.push({
      id: url,
      type: "url",
      title: title,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: url,
      description: "",
      mediaType: "movie"
    });
    if (items.length >= 60) break;
  }
  return items;
}

function listOrMsg(html, url) {
  if (!html) return [{ id: "empty", type: "url", title: "空页面" }];
  var list = parseCards(html);
  return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容", description: "URL: " + url }];
}

function listUrl(cat, page) {
  page = Math.max(1, parseInt(page, 10) || 1);
  cat = t(cat) || "/category/amateur/";
  var base = HOST + "/" + cat.replace(/^\/+/, "").replace(/\/+$/, "");
  return page === 1 ? base + "/" : base + "/?page=" + page;
}

async function loadList(params) {
  params = params || {};
  var taxId = t(params.peopleId || params.genreId || params.url || params.link || "");
  if (taxId && (TAX_ACTRESS_RE.test(taxId) || TAX_GENRE_RE.test(taxId))) {
    try { var td = await taxRoute(taxId); return td.relatedItems || []; } catch (e) { return []; }
  }
  var page = parseInt(params.page, 10) || 1;
  var cat = String(params.path || params.cat || "/category/amateur/");
  var url = listUrl(cat, page);
  try {
    var html = await getText(url, HOST + "/");
    return listOrMsg(html, url);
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
  var url = HOST + "/search?q=" + encodeURIComponent(wd) + (page > 1 ? "&page=" + page : "");
  try {
    var html = await getText(url, HOST + "/");
    return listOrMsg(html, url);
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg + " | URL: " + url }];
  }
}

// POST（带守卫）：运行时无 post 方法时返回空，调用方按失败降级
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

// POST 全量版：回 {status, data}（续票判定要用 status；取不到 status 时按 data.renewTicket 判定）
async function httpPostFull(url, bodyText, headers) {
  try {
    if (typeof Widget.http.post === "function") {
      var res = await Widget.http.post(url, bodyText, { headers: headers });
      if (res && typeof res === "object") return { status: res.status || 0, data: res.data != null ? res.data : "" };
      if (typeof res === "string") return { status: 0, data: res };
    }
  } catch (e) { /* 降级 */ }
  return { status: 0, data: null };
}

// 探活：手动跟 302（真机 Widget.http 不自动跟跳），Range 探首字节判真媒体。
// 回 {ok, finalUrl}；探活只作选路依据，探不过不丢弃地址（播放器栈可能过 WAF）。
async function probeMedia(url, referer) {
  var cur = t(url);
  for (var hop = 0; hop < 4; hop++) {
    var res = null;
    try {
      res = await Widget.http.get(cur, { headers: { "User-Agent": UA, "Referer": referer || HOST + "/", "Range": "bytes=0-2047", "Accept": "*/*" } });
    } catch (e) { return { ok: false, finalUrl: cur }; }
    if (!res) return { ok: false, finalUrl: cur };
    var status = res.status || 0;
    var hdrs = res.headers || {};
    var loc = hdrs.location || hdrs.Location || "";
    if (status >= 300 && status < 400 && loc) { cur = absUrl(loc); continue; }
    var data = res.data != null ? String(res.data) : "";
    var ct = String(hdrs["content-type"] || hdrs["Content-Type"] || "").toLowerCase();
    var magic = data.slice(4, 8) === "ftyp" || data.indexOf("#EXTM3U") === 0 || data.charCodeAt(0) === 0x47;
    var okStatus = status === 200 || status === 206 || status === 0;
    var okType = /video|mpegurl|octet-stream/.test(ct) || magic;
    if (okStatus && okType && data.length > 16) return { ok: true, finalUrl: cur };
    return { ok: false, finalUrl: cur };
  }
  return { ok: false, finalUrl: cur };
}

// 详情页内联 playback -> POST 取 sources（现取现投）；返回 { quals, fbUrl, embedUrl }
// 2026-12-07 新链：playback 对象 endpoint=/playback/token=<hex>（ticket 可选）；
// renewTicket 续票一次；每源探活，探不过走 WAF 重试（failedMedia 换 retrySrc，120 秒有效故点播现铸）。
async function resolveSourcesJtf(durl, html) {
  var out = { quals: [], fbUrl: "", embedUrl: "" };
  try {
    var pb = String(html || "").match(/"playback"\s*:\s*\{([^}]*)\}/i);
    var scope = pb ? pb[1] : String(html || "");
    var epM = scope.match(/"endpoint"\s*:\s*"([^"]+)"/i);
    if (!epM) return out;
    var endpoint = absUrl(epM[1]);
    var tkM = scope.match(/"ticket"\s*:\s*"([^"]+)"/i);
    var ticket = tkM ? tkM[1] : "";
    var em = String(html || "").match(/"embedUrl"\s*:\s*"([^"]+)"/i);
    var referer = em ? em[1] : durl;
    out.embedUrl = referer;
    var postHeaders = {
      "User-Agent": UA,
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      "Accept": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      "Referer": referer
    };
    var postSources = async function (ep, tk, failedToken) {
      var body = tk ? "ticket=" + encodeURIComponent(tk) : "";
      if (failedToken) body += (body ? "&" : "") + "failedMedia=" + encodeURIComponent(failedToken);
      var r = await httpPostFull(ep, body, postHeaders);
      var j = null;
      try { j = typeof r.data === "string" ? JSON.parse(r.data) : r.data; } catch (e) { j = null; }
      return { status: r.status, j: j };
    };
    var first = await postSources(endpoint, ticket, "");
    var j = first.j;
    if (j && j.renewTicket) {
      if (ticket) ticket = String(j.renewTicket);
      else endpoint = HOST + "/playback/token=" + encodeURIComponent(String(j.renewTicket));
      var second = await postSources(endpoint, ticket, "");
      j = second.j;
    }
    if (!j || !j.success || !j.sources || !j.sources.length) return out;
    var seenSrc = {};
    for (var i = 0; i < j.sources.length; i++) {
      var s = j.sources[i];
      if (!s) continue;
      if (s.fallbackSrc && !out.fbUrl) out.fbUrl = absUrl(s.fallbackSrc);
      if (!s.src) continue;
      var cand = absUrl(s.src);
      if (seenSrc[cand]) continue;
      seenSrc[cand] = 1;
      var h = parseInt(s.size, 10) || 0;
      if (!h) { var lm = String(s.src).match(/\/(\d+)p\//); h = lm ? parseInt(lm[1], 10) : 0; }
      var label = h ? (h + "p") : (t(s.label) || "正片");
      var url = cand;
      var pr = await probeMedia(cand, referer);
      if (pr.ok) url = pr.finalUrl;
      else if (s.wafAliasRetry || s.retryCdnOrigin) {
        var tokM = cand.match(/\/playback\/token=([0-9a-f]+)/i);
        if (tokM) {
          var rr = await postSources(endpoint, ticket, tokM[1]);
          if (rr.j && rr.j.success && rr.j.retrySrc) {
            var retryUrl = absUrl(rr.j.retrySrc);
            var pr2 = await probeMedia(retryUrl, referer);
            url = pr2.ok ? pr2.finalUrl : retryUrl;
          }
        }
      }
      out.quals.push({ name: label, h: h, url: url });
    }
    out.quals.sort(function (a, b) { return b.h - a.h; });
  } catch (e) { /* 降级：quals 为空 */ }
  return out;
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|category)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|stars?|star|performers?|models?|pornstars?|makers?|labels?|studios?|all|全部|分类|演员|标签|女优|题材|片商)$/i;

function taxRealWorks(works) {
  var out = [];
  for (var i = 0; i < works.length; i++) {
    var w = works[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip" && w.id !== "supjav-diag-parse" && String(w.id || "").indexOf("supjav-diag") !== 0) out.push(w);
  }
  return out;
}

function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var baseHost = String(HOST || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = absUrl(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var after = abs.split(/\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\/|\/genres?\/|\/tags?\/|\/categor(?:y|ies)\/|\/category\/|\/labels?\/|\/makers?\/|\/studios?\//i)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (TAX_ACTRESS_RE.test(abs)) {
      if (seenP[name]) continue;
      seenP[name] = 1;
      if (peoples.length < 20) peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
    } else if (TAX_GENRE_RE.test(abs)) {
      if (seenG[name]) continue;
      seenG[name] = 1;
      if (genreItems.length < 20) genreItems.push({ id: abs, title: name, link: abs });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}

// v1.0.4：slug 转可读名（shiromine-miu -> shiromine miu）；裸名先试女优页、再试分类页、最后搜索。
function taxPretty(slug) {
  var s = String(slug || "");
  try { s = decodeURIComponent(s); } catch (e) {}
  return s.replace(/-/g, " ").replace(/_/g, " ").trim();
}
async function taxBareName(name) {
  var slug = String(name || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  var tries = [];
  if (slug) { tries.push("/actress/" + slug); tries.push("/category/" + slug); }
  for (var i = 0; i < tries.length; i++) {
    try {
      var w = await loadList({ path: tries[i], page: 1 });
      if (Array.isArray(w)) {
        var real = taxRealWorks(w);
        if (real.length) {
          return { id: HOST + tries[i] + "/", type: "detail", mediaType: "movie", title: name, link: HOST + tries[i] + "/", description: "演员/分类 · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real };
        }
      }
    } catch (e) {}
  }
  var sw = [];
  try { sw = await search({ keyword: name, page: 1 }); } catch (e2) { sw = []; }
  if (!Array.isArray(sw)) sw = [];
  var sreal = taxRealWorks(sw);
  return { id: "search:" + name, type: "detail", mediaType: "movie", title: name, link: "search:" + name, description: "搜索 · 共 " + sreal.length + " 部作品", videoUrl: "", childItems: [], relatedItems: sreal.length ? sreal : sw };
}
async function taxRoute(url) {
  var isActress = TAX_ACTRESS_RE.test(url);
  var slug = "";
  try { slug = decodeURIComponent((String(url).split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { slug = ""; }
  var taxPath = String(url).replace(/^https?:\/\/[^/]+\//, "");
  var works = [];
  try {
    works = await loadList({ path: "/" + taxPath, page: 1 });
  } catch (_) { works = []; }
  if (!Array.isArray(works)) works = [];
  var realWorks = taxRealWorks(works);
  if (!realWorks.length && slug) {
    try {
      var sw = await search({ keyword: slug.replace(/-/g, " ") });
      if (Array.isArray(sw)) { works = sw; realWorks = taxRealWorks(sw); }
    } catch (_) {}
  }
  return {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: taxPretty(slug) || (isActress ? "演员" : "分类"),
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}

async function loadDetail(link) {
  try {
    var rawIn = unwrapLink(link) || String(link || "");
    if (rawIn && rawIn.indexOf("http") !== 0 && rawIn.indexOf("/") < 0 && rawIn.indexOf(":") < 0) {
      return await taxBareName(rawIn);
    }
    var url = rawIn;
    if (!/^https?:\/\//i.test(url)) url = absUrl(url);
    if (TAX_ACTRESS_RE.test(url) || TAX_GENRE_RE.test(url)) {
      return await taxRoute(url);
    }
    if (!url) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    var html = await getText(url, HOST + "/");
    var title = firstMatch(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
      || cleanText(firstMatch(html, /<h1[^>]*>([\s\S]{0,300}?)<\/h1>/i))
      || "Javtiful";
    var cover = firstMatch(html, /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    var rs = await resolveSourcesJtf(url, html);
    var quals = rs.quals;
    var fbUrl = rs.fbUrl;
    var referer = rs.embedUrl || url;
    var videoUrl = "";
    if (quals.length) videoUrl = quals[0].url;
    else if (fbUrl) { videoUrl = fbUrl; quals.push({ name: "正片", h: 0, url: fbUrl }); }
    if (!videoUrl) {
      return { id: url, type: "url", title: title, description: "未找到播放地址" };
    }
    var eps = [];
    var sEps = [];
    var items = [];
    for (var qi = 0; qi < quals.length; qi++) {
      var epId = url + "|q" + (quals[qi].h || 0);
      eps.push({ name: quals[qi].name, link: epId });
      sEps.push({ title: quals[qi].name, videoUrl: quals[qi].url, episodeNumber: qi + 1 });
      items.push({ id: epId, type: "url", title: title + " " + quals[qi].name, name: quals[qi].name, mediaType: "movie", seasonNumber: 1, episodeNumber: qi + 1, videoUrl: quals[qi].url, link: epId, posterPath: cover, coverUrl: cover, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": referer } });
    }
    var ret = {
      id: url,
      type: "detail",
      title: title,
      link: url,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      videoUrl: videoUrl,
      playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": referer },
      episodes: eps,
      seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }],
      episodeItems: items,
      childItems: items
    };
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) ret.peoples = tax.peoples;
    if (tax.genreItems.length) ret.genreItems = tax.genreItems;
    return ret;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// ---- AVDB 回落：从标题/简介提番号（stream 同款）----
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
  var lk = unwrapLink(params);
  if (lk) {
    var c2 = subExtractCode(lk);
    if (c2) return c2;
  }
  return "";
}
// unwrapLink：App 可能把集对象直接传给 loadResource，String(对象) 得 "[object Object]"，
// 递归从对象/字符串/数组里抠出链接字符串，优先 videoUrl（集对象自带可播地址）。
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return t(v);
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.videoUrl === "string" && v.videoUrl) return t(v.videoUrl);
    if (typeof v.link === "string" && v.link) return t(v.link);
    if (typeof v.url === "string" && v.url) return t(v.url);
    if (typeof v.id === "string" && v.id) return t(v.id);
    if (v.item) { v = v.item; depth++; continue; }
    if (v.videoUrl) { v = v.videoUrl; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    return "";
  }
  return "";
}

// 自家流判定：JavTiful 剧集直链在 javtiful.com/media。AVDB 自带 m3u8/mp4 不是自家流，
// 直出会绕过无码优先、还可能因 Referer 不对播不了，落到下面 AVDB 回落现搜现解。
function isOwnStreamJtf(u) {
  try {
    var pu = new URL(String(u || ""));
    var h = pu.hostname.toLowerCase();
    if ((h === "javtiful.com" || h.endsWith(".javtiful.com")) && pu.pathname.indexOf("/media/") >= 0) return true;
    // 2026-12-07 新链：令牌地址在 cdn.jav.si（/playback/token=… 或 /v/token=…），也是自家流
    if ((h === "jav.si" || h.endsWith(".jav.si")) && /token=/.test(pu.pathname + pu.search)) return true;
    return false;
  } catch (e) { return false; }
}

// 点播现铸：集 id 带 |q 档位标记时按详情地址重新现铸新鲜地址（WAF 重试地址 120 秒有效）；
// 直链先探活选路。AVDB 回落（下方）不变。
async function loadResource(params) {
  var rawId = "";
  if (params && typeof params === "object") {
    var candIds = [params.id, params.link, params.url];
    for (var ci = 0; ci < candIds.length; ci++) {
      if (typeof candIds[ci] === "string" && candIds[ci].indexOf("|q") > 0) { rawId = candIds[ci]; break; }
    }
  }
  var raw = rawId || unwrapLink(params);
  var wantQ = 0;
  var qm = raw.match(/\|q(\d+)$/);
  if (qm) { wantQ = parseInt(qm[1], 10) || 0; raw = raw.slice(0, raw.length - qm[0].length); }
  if (raw && /javtiful\.com\/video\//i.test(raw)) {
    try {
      var dhtml = await getText(raw, HOST + "/");
      var rs = await resolveSourcesJtf(raw, dhtml);
      var qs = (rs.quals || []).slice();
      if (wantQ) qs.sort(function (a, b) { return (b.h === wantQ ? 1 : 0) - (a.h === wantQ ? 1 : 0) || b.h - a.h; });
      var rows = [];
      for (var qi = 0; qi < qs.length; qi++) {
        rows.push({ name: qs[qi].name, url: qs[qi].url, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": rs.embedUrl || raw } });
      }
      if (!rows.length && rs.fbUrl) rows.push({ name: "正片", url: rs.fbUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": rs.embedUrl || raw } });
      if (rows.length) return rows;
    } catch (e) { /* 落到下面原逻辑 */ }
  }
  if (raw && isOwnStreamJtf(raw)) {
    var pr = await probeMedia(raw, HOST + "/");
    return [{ name: "播放", url: pr.ok ? pr.finalUrl : raw, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } }];
  }
  if (raw && /^https?:\/\//i.test(raw) && !/\.m3u8/i.test(raw) && !/\.mp4/i.test(raw)) {
    try {
      var d0 = await loadDetail(raw);
      var eps0 = (d0 && d0.episodeItems) || [];
      var out0 = [];
      for (var k = 0; k < eps0.length; k++) {
        if (eps0[k].videoUrl) out0.push({ name: eps0[k].name || eps0[k].title || "播放", url: eps0[k].videoUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } });
      }
      if (out0.length) return out0;
      if (d0 && d0.videoUrl) return [{ name: "播放", url: d0.videoUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } }];
    } catch (e) {}
  }
  // AVDB 回落（1.0.5）：链接不是自家详情页时，提番号现搜现解，无码优先。
  // 自家入口（自家链接）走上面原逻辑，不受影响。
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
    var eps = (dd && dd.episodeItems) || [];
    var rows = [];
    for (var j = 0; j < eps.length; j++) {
      if (eps[j].videoUrl) rows.push({ name: eps[j].name || eps[j].title || "播放", url: eps[j].videoUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } });
    }
    if (!rows.length && dd && dd.videoUrl) rows.push({ name: "播放", url: dd.videoUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } });
    rows.sort(function (a, b) { return avdbTierOf(b.name) - avdbTierOf(a.name); });
    return rows;
  } catch (e) {
    return [];
  }
}
