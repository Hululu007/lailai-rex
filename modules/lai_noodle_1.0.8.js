// v1.0.3：AVDB 样式详情核实（真站页）：详情页无演员/分类数据——/video/<词> 只是全站热门搜索云（站头通用块，非本片标签），故 peoples/genreItems 诚实留空、不编造；补全覆盖派发（loadList peopleId/genreId、loadDetail 裸名走搜索）
// NoodleMagazine for REX (lai_noodle v1.0.1)
// v1.0.1（2026-11-09）：分辨率选择——详情页 window.playlist 全部 "file"/"label" 对按 label 高→低出集
//   （集名 label + "p"，videoUrl 为对应 file），/videofile/ 单 mp4 回退时仍只出“正片”单集；
//   seasons[].episodes 与 episodeItems[] 每集带 videoUrl，REX episodes 数组同步保留；新增 loadResource（unwrapLink）。
// 移植自 mira-cat 蜘蛛 noodle.js, 后端: https://noodlemagazine.com/ (视频搜索聚合站)。
// 列表: <div class="item" data-video-title-base> 内 <a href="/watch/{owner}_{id}">,
//   封面 <img data-src="...preview_320.jpg">, 与蜘蛛 parseList 同口径 (属性实体须解码,
//   否则带 query 参数的图片 URL 会被 &amp; 拆散而 403)。
// 分类: 蜘蛛实测的 7 档 (最新/今日热门/本周热门/新收录/探索/实时/趋势榜);
//   站方无传统分类, 不猜标签分类。range=month 与 home 返回相同内容, 故不设本月档。
// 翻页: 站方"加载更多"是 POST 到当前页, body 带原查询参数 + p=页码(从 0 起) +
//   csrfmiddlewaretoken (取自首页隐藏 input), 且 POST 须带 GET 时种下的 csrftoken
//   cookie, 否则 nginx 直接 403。REX 侧 Widget.http 若不透传 Set-Cookie,
//   第 2 页起可能 403, 此时自动回落 GET 首屏 (不抛错)。
// 直连优先、解析为空才走已部署中转 Worker (蜘蛛写死地址, 原样沿用):
//   https://html-relay.li768435813.workers.dev/ (?url= 参数)。
// 搜索: /video/{kw}。详情: window.playlist 四档按数字降序取最高档,
//   空时回退 /videofile/{owner}_{id}.mp4 单线 (301 跳 CDN, 带时效 token, 现取现用)。

WidgetMetadata = {
  id: "lai_noodle",
  title: "NoodleMagazine",
  description: "NoodleMagazine（noodlemagazine.com）：视频搜索聚合站，7 档范围分类，详情按 playlist 全档位出集、点集播对应档位",
  author: "lai",
  version: "1.0.8",
  requiredVersion: "0.0.1",
  site: "https://noodlemagazine.com/",
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "home" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "今日热门", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "home?range=day" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "本周热门", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "home?range=week" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "新收录", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "home?range=recent" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "探索", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "home?range=explore" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "实时", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "now" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "趋势榜", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "popular/trending" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "搜索", functionName: "search", cacheDuration: 180, params: [ { name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" } ] }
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

var BASE = "https://noodlemagazine.com";
var HOST = "https://noodlemagazine.com/";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1";
var RELAY = "https://html-relay.li768435813.workers.dev/";

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || HOST
  };
}

function t(v) {
  return String(v == null ? "" : v).trim();
}

function stripTags(s) {
  return String(s || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
}

function decodeEntities(s) {
  return String(s || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

function absUrl(url) {
  url = t(url);
  if (!url) return "";
  if (/^\/\//.test(url)) return "https:" + url;
  if (/^https?:\/\//i.test(url)) return url;
  if (url.charAt(0) === "/") return BASE + url;
  return BASE + "/" + url;
}

function firstMatch(text, re, idx) {
  var m = String(text || "").match(re);
  return m ? decodeEntities(m[idx || 1] || "") : "";
}

// 2026-12-06：站方上了 Cloudflare 验证，直连回验证页/挂超时，中转实测通。
// 改中转优先、直连兜底（直连超时压到 8s，不吃 App 预算）。
var DIAG = "";
async function getText(url, referer) {
  var t0 = Date.now();
  try {
    var res = await Widget.http.get(url, { headers: pageHeaders(referer), timeout: 8000 });
    var txt = res && res.data != null ? String(res.data) : "";
    DIAG += "直连:" + (res && res.status) + "/" + txt.length + "字/" + parseList(txt).length + "卡/" + (Date.now() - t0) + "ms ";
    return txt;
  } catch (e) {
    DIAG += "直连:异常" + String((e && e.message) || e).slice(0, 30) + "/" + (Date.now() - t0) + "ms ";
    throw e;
  }
}

// 2026-12-06 二修：真机诊断卡显示 html-relay 中转回 403——CF 按 Worker 出口 colo 拦，
// VM 所在 colo 通、手机所在 colo 被拦。改走 Vercel 出口中转（f4-sess /api/dfetch，
// 出口固定，实测 GET 24 条 + POST 翻页全通）为第一腿，html-relay 第二腿，直连兜底。
var VRELAY = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
async function getViaVercel(url, referer) {
  var t0 = Date.now();
  try {
    var res = await Widget.http.get(VRELAY + encodeURIComponent(url), { headers: pageHeaders(referer), timeout: 15000 });
    var txt = res && res.data != null ? String(res.data) : "";
    DIAG += "V中转:" + (res && res.status) + "/" + txt.length + "字/" + parseList(txt).length + "卡/" + (Date.now() - t0) + "ms ";
    return txt;
  } catch (e) {
    DIAG += "V中转:异常" + String((e && e.message) || e).slice(0, 30) + "/" + (Date.now() - t0) + "ms ";
    throw e;
  }
}

async function getViaRelay(url, referer) {
  var t0 = Date.now();
  try {
    var res = await Widget.http.get(RELAY + "?url=" + encodeURIComponent(url), { headers: pageHeaders(referer), timeout: 15000 });
    var txt = res && res.data != null ? String(res.data) : "";
    DIAG += "中转:" + (res && res.status) + "/" + txt.length + "字/" + parseList(txt).length + "卡/" + (Date.now() - t0) + "ms ";
    return txt;
  } catch (e) {
    DIAG += "中转:异常" + String((e && e.message) || e).slice(0, 30) + "/" + (Date.now() - t0) + "ms ";
    throw e;
  }
}

function parseList(html) {
  var items = [];
  var seen = {};
  var chunks = String(html || "").split('<div class="item"');
  for (var i = 1; i < chunks.length; i++) {
    var blk = chunks[i].slice(0, 4000);
    var am = blk.match(/<a href="(\/watch\/[^"]+)"[^>]*>/i);
    if (!am) continue;
    var url = BASE + am[1];
    if (seen[url]) continue;
    var tm = blk.match(/data-video-title-base="([^"]+)"/i);
    var title = tm ? stripTags(tm[1]) : "";
    if (!title || title.length < 2) continue;
    var pm = blk.match(/data-src="(https?:[^"]+preview_320\.jpg[^"]*)"/i) || blk.match(/data-src="(https?:[^"]+)"/i);
    seen[url] = 1;
    var cover = pm ? decodeEntities(pm[1]) : "";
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
    if (items.length >= 24) break;
  }
  return items;
}

async function listSmart(url, referer) {
  var vh = "";
  try { vh = await getViaVercel(url, referer); } catch (e) { vh = ""; }
  var list = parseList(vh);
  if (!list.length) {
    try { vh = await getViaVercel(url, referer); } catch (e) { vh = ""; }
    list = parseList(vh);
  }
  if (list.length) return { list: list, html: vh };
  var rh = "";
  try { rh = await getViaRelay(url, referer); } catch (e) { rh = ""; }
  list = parseList(rh);
  if (!list.length) {
    try { rh = await getViaRelay(url, referer); } catch (e) { rh = ""; }
    list = parseList(rh);
  }
  if (list.length) return { list: list, html: rh };
  var html = "";
  try { html = await getText(url, referer); } catch (e) { html = ""; }
  return { list: parseList(html), html: html };
}

function parseCsrf(html) {
  var m = String(html || "").match(/name="csrfmiddlewaretoken"[^>]*value="([^"]+)"/i)
    || String(html || "").match(/value="([^"]+)"[^>]*name="csrfmiddlewaretoken"/i);
  return m ? m[1] : "";
}

function parseSetCookie(res) {
  try {
    var headers = (res && res.headers) || {};
    var raw = headers["set-cookie"] || headers["Set-Cookie"] || headers["x-set-cookie"] || headers["X-Set-Cookie"];
    var arr = [];
    if (Array.isArray(raw)) arr = raw;
    else if (raw) arr = [raw];
    var pairs = [];
    for (var i = 0; i < arr.length; i++) {
      var parts = String(arr[i]).split(";;");
      for (var j = 0; j < parts.length; j++) {
        var nv = parts[j].split(";")[0].trim();
        if (nv && nv.indexOf("=") >= 0 && pairs.indexOf(nv) < 0) pairs.push(nv);
      }
    }
    return pairs.join("; ");
  } catch (e) { return ""; }
}

function pageForm(tid, page, token) {
  var q = (String(tid).split("?")[1] || "");
  var parts = q.split("&").filter(function (s) { return s && !/^p=/i.test(s) && !/^csrfmiddlewaretoken=/i.test(s); });
  parts.push("p=" + (page - 1));
  if (token) parts.push("csrfmiddlewaretoken=" + encodeURIComponent(token));
  return parts.join("&");
}

async function postForm(url, form, cookie, mode) {
  if (!Widget.http || typeof Widget.http.post !== "function") return "";
  var target = mode === "v" ? (VRELAY + encodeURIComponent(url)) : (mode === "relay" ? (RELAY + "?url=" + encodeURIComponent(url)) : url);
  var headers = pageHeaders(HOST);
  headers["Content-Type"] = "application/x-www-form-urlencoded; charset=UTF-8";
  if (cookie) { headers["Cookie"] = cookie; if (mode) headers["X-Cookie"] = cookie; }
  var res = await Widget.http.post(target, form, { headers: headers });
  return res && res.data != null ? String(res.data) : "";
}

async function loadList(params) {
  params = params || {};
  // 全覆盖派发：本站无演员/分类页，peopleId/genreId 一律按名字走站内搜索（/video/<词>）。
  var _pid = t(params.peopleId || params.genreId || "");
  if (_pid) {
    var _kw = _pid.replace(/^(actor:|genre:|tag:|category\|)/, "");
    return await search({ keyword: _kw, page: params.page || 1 });
  }
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var tid = t(params.path || params.cat) || "home";
  var url = BASE + "/" + tid.replace(/^\/+/, "");
  try {
    if (page <= 1) {
      DIAG = "";
      var first = await listSmart(url, HOST);
      if (first.list.length) return first.list;
      return [{ id: "diag", type: "url", title: "诊断（截图发我）", description: DIAG + "| URL: " + url }];
    }
    var baseHtml = "";
    var baseCookie = "";
    try {
      var vr = await Widget.http.get(VRELAY + encodeURIComponent(url), { headers: pageHeaders(HOST), timeout: 15000 });
      baseHtml = vr && vr.data != null ? String(vr.data) : "";
      baseCookie = parseSetCookie(vr);
    } catch (e) {}
    if (!parseList(baseHtml).length) {
      try {
        var rr = await Widget.http.get(RELAY + "?url=" + encodeURIComponent(url), { headers: pageHeaders(HOST), timeout: 15000 });
        var rh2 = rr && rr.data != null ? String(rr.data) : "";
        if (parseList(rh2).length) { baseHtml = rh2; baseCookie = parseSetCookie(rr); }
      } catch (e) {}
    }
    if (!parseList(baseHtml).length) {
      try {
        var gr = await Widget.http.get(url, { headers: pageHeaders(HOST), timeout: 8000 });
        var gh = gr && gr.data != null ? String(gr.data) : "";
        if (parseList(gh).length) { baseHtml = gh; baseCookie = parseSetCookie(gr); }
      } catch (e) {}
    }
    var token = parseCsrf(baseHtml);
    var form = pageForm(tid, page, token);
    var list = [];
    try { list = parseList(await postForm(url, form, baseCookie, "v")); } catch (e) { list = []; }
    if (!list.length) {
      try { list = parseList(await postForm(url, form, baseCookie, "relay")); } catch (e) { list = []; }
    }
    if (!list.length) {
      try { list = parseList(await postForm(url, form, baseCookie, "")); } catch (e) { list = []; }
    }
    if (list.length) return list;
    var fb = await listSmart(url, HOST);
    if (fb.list.length) return fb.list;
    return [{ id: "empty", type: "url", title: "没有找到相关内容", description: "URL: " + url }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败", description: String((e && e.message) || e) + " | URL: " + url }];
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
  var url = BASE + "/video/" + encodeURIComponent(wd);
  try {
    var r = await listSmart(url, HOST);
    if (r.list.length) return r.list;
    return [{ id: "empty", type: "url", title: "没有找到相关内容", description: "URL: " + url }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败", description: String((e && e.message) || e) + " | URL: " + url }];
  }
}

function detailPlayList(html) {
  var pl = [];
  var seenPl = {};
  var plRe = /"file"\s*:\s*"([^"]+)"\s*,\s*"label"\s*:\s*"([^"]+)"/gi;
  var pm;
  while ((pm = plRe.exec(html)) !== null) {
    var f = pm[1].replace(/\\u0026/g, "&").replace(/\\\//g, "/").replace(/&amp;/g, "&");
    var lab = t(pm[2]);
    if (!/^https?:\/\//i.test(f) || seenPl[f]) continue;
    seenPl[f] = 1;
    pl.push({ label: lab, file: f });
  }
  pl.sort(function (a, b) { return (parseInt(b.label, 10) || 0) - (parseInt(a.label, 10) || 0); });
  if (pl.length) return pl;
  var vm = String(html || "").match(/\/videofile\/[^"'\s<>]+\.mp4/i);
  if (vm) return [{ label: "正片", file: BASE + vm[0], single: true }];
  return [];
}

function detailPlayUrl(html, raw) {
  var pl = detailPlayList(html);
  return pl.length ? pl[0].file : "";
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
  var baseHost = String(BASE || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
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
      if (genreItems.length < 20) genreItems.push({ id: abs, title: name });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}

async function taxRoute(url) {
  var isActress = TAX_ACTRESS_RE.test(url);
  var slug = "";
  try { slug = decodeURIComponent((String(url).split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { slug = ""; }
  var taxPath = String(url).replace(/^https?:\/\/[^/]+\//, "");
  var works = [];
  try {
    works = await loadList({ path: taxPath, page: 1 });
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
    title: slug || (isActress ? "演员" : "分类"),
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}

async function loadDetail(link) {
  try {
    var url = unwrapLink(link) || String(link || "");
    if (!/^https?:\/\//i.test(url)) {
      var _bare = t(url);
      if (_bare && _bare.indexOf("/") < 0 && _bare.indexOf(".") < 0) {
        // 裸名：纯数字下划线形是 /watch/<id> 的简写，其余当关键词走搜索详情
        if (/^[-0-9_]+$/.test(_bare)) { url = BASE + "/watch/" + _bare; }
        else {
          var _sw = await search({ keyword: _bare });
          var _rw = taxRealWorks(_sw || []);
          return { id: "search:" + _bare, type: "detail", mediaType: "movie", title: _bare, link: "search:" + _bare, description: "搜索 · 共 " + _rw.length + " 部作品", videoUrl: "", childItems: [], relatedItems: _rw.length ? _rw : (_sw || []) };
        }
      } else url = absUrl(url);
    }
    if (TAX_ACTRESS_RE.test(url) || TAX_GENRE_RE.test(url)) {
      return await taxRoute(url);
    }
    if (!url) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    var html = "";
    try { html = await getViaVercel(url, HOST); } catch (e) { html = ""; }
    var playList = detailPlayList(html);
    if (!playList.length) {
      try {
        var rh3 = await getViaRelay(url, HOST);
        var plR = detailPlayList(rh3);
        if (plR.length) { html = rh3; playList = plR; }
      } catch (e) {}
    }
    if (!playList.length) {
      try {
        var dh = await getText(url, HOST);
        var pl2 = detailPlayList(dh);
        if (pl2.length) { html = dh; playList = pl2; }
      } catch (e) {}
    }
    var videoUrl = playList.length ? playList[0].file : "";
    var title = firstMatch(html, /data-video-title-base="([^"]+)"/i) || "NoodleMagazine";
    var coverRaw = firstMatch(html, /og:image[^>]*content="([^"]+)"/i);
    var name = stripTags(title) || url;
    if (!videoUrl) {
      return { id: url, type: "url", title: name, description: "未找到播放地址" };
    }
    var eps = [];
    var sEps = [];
    var items = [];
    for (var pi = 0; pi < playList.length; pi++) {
      var epName = playList[pi].single ? "正片" : (playList[pi].label + "p");
      eps.push({ name: epName, link: playList[pi].file });
      sEps.push({ title: epName, videoUrl: playList[pi].file, episodeNumber: pi + 1 });
      items.push({ id: playList[pi].file, type: "url", title: name + " " + epName, name: epName, mediaType: "movie", seasonNumber: 1, episodeNumber: pi + 1, videoUrl: playList[pi].file, link: playList[pi].file, posterPath: coverRaw, coverUrl: coverRaw });
    }
    var ret = {
      id: url,
      type: "detail",
      title: name,
      link: url,
      posterPath: coverRaw,
      coverUrl: coverRaw,
      backdropPath: coverRaw,
      videoUrl: videoUrl,
      playerType: "app",
      customHeaders: {
        "User-Agent": UA,
        "Referer": HOST
      },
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

// 分集直链原样透传（playlist file 直链已是可播地址，不二次解析）

// ---- AVDB 回落（欧美标题匹配版，由 wrap_western.py 加入）----
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var h = new URL(String(raw || "")).hostname.toLowerCase();
    var exact = ["html-relay.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["noodlemagazine.com"];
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
  var raw = unwrapLink(params);
  if (!raw) return [];
  return [{ name: "播放", url: raw, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": HOST } }];
}
