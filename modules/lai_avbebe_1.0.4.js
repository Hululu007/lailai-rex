// Avbebe for REX (lai_avbebe v1.0.0)
// 站点：https://avbebe.com（H動畫/成人動畫/里番，WordPress JNews）。
// 分类：/archives/category/{slug}/，分页 /page/N/；列表为 JNews 文章块
// （封面 img data-src、标题 h3.jeg_post_title）；详情页 FV Player 的
// "sources":[{"src":"https://52cute.com/acg/{id}/{nn}/video.m3u8"}]，
// 每 nn 一集（多集番按集出线，单集只出一线）；m3u8 为单码率 VOD，
// 须带 Referer（avbebe.com）才回 200，否则 403；分片为相对路径，
// 播放器按 m3u8 地址解析。搜索 /?s=<词>。本站为动画、无番号，不接字幕。
// 写法：照 lai_javtubs 1.0.5 的 REX 规矩（纯 function + 字符串拼接，
// 不用箭头函数/模板字面量/Buffer/setTimeout；Widget.http.get 取数）。
// 馬賽克破解置顶；華語AV/高清素人 的子分类做筛选卡片（不平铺）。

WidgetMetadata = {
  id: "lai_avbebe",
  title: "Avbebe",
  description: "Avbebe（avbebe.com）：H動畫/成人動畫/里番，9 个分类（馬賽克破解置顶）+ 華語AV/高清素人子分类筛选，详情直交 52cute m3u8（多集按集出线）",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  site: "https://avbebe.com",
  detailCacheDuration: 180,
  modules: [
    { title: "馬賽克破解", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "%e9%a6%ac%e8%b3%bd%e5%85%8b%e7%a0%b4%e8%a7%a3" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "新番", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "new" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "動畫卡通", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "h%e5%8b%95%e7%95%ab%e5%bd%b1%e7%89%87" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "3D動畫", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "3d%e5%8b%95%e7%95%ab" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "泡麵番", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "%e6%b3%a1%e9%ba%b5%e7%95%aa" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "華語AV", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "%e8%8f%af%e8%aa%9eav" }, { name: "sub", title: "子分类", type: "enumeration", value: "", enumOptions: [ { title: "全部", value: "" }, { title: "華語AV-片商", value: "%e8%8f%af%e8%aa%9eav/%e8%8f%af%e8%aa%9eav-%e7%89%87%e5%95%86" }, { title: "華語AV-素人", value: "%e8%8f%af%e8%aa%9eav/%e8%8f%af%e8%aa%9eav-%e7%b4%a0%e4%ba%ba" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "高清中字", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "%e9%ab%98%e6%b8%85%e4%b8%ad%e5%ad%97" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "高清素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "%e9%ab%98%e6%b8%85%e7%b4%a0%e4%ba%ba" }, { name: "sub", title: "子分类", type: "enumeration", value: "", enumOptions: [ { title: "全部", value: "" }, { title: "絕美逸品", value: "%e9%ab%98%e6%b8%85%e7%b4%a0%e4%ba%ba/%e7%b5%95%e7%be%8e%e9%80%b8%e5%93%81" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    {
      id: "loadResource",
      title: "Avbebe 播放源",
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

var BASE = "https://avbebe.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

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
    "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.8",
    "Referer": referer || BASE + "/"
  };
}

function playHeaders() {
  return { "User-Agent": UA, "Referer": BASE + "/", "Origin": BASE };
}

async function fetchText(url, referer) {
  try {
    var res = await Widget.http.get(url, { headers: pageHeaders(referer) });
    if (!res || res.data == null) return "";
    return String(res.data);
  } catch (e) {
    return "";
  }
}

async function fetchText200(url, referer) {
  try {
    var res = await Widget.http.get(url, { headers: pageHeaders(referer) });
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

// 列表：JNews 文章块。封面 img 在标题之前（同一文章块内），用正则一次抓
// 封面+链接+标题；data-src 为真图（data:image 占位图跳过）。
function parseCards(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<img[^>]+data-src="(https?:\/\/[^"]+)"[^>]*>[\s\S]{0,3000}?<h3 class="jeg_post_title">\s*<a href="(https:\/\/avbebe\.com\/archives\/\d+)"[^>]*>([^<]+)<\/a>/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var cover = m[1];
    var href = m[2];
    var title = decodeEntities(m[3] || "").trim();
    if (!href || !title || seen[href]) continue;
    if (/^data:image/i.test(cover)) continue;
    seen[href] = true;
    out.push({
      id: href,
      type: "url",
      title: title,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: href,
      description: "",
      mediaType: "movie"
    });
  }
  // 兜底：只有标题无封面的，用标题链接正则补
  if (!out.length) {
    var re2 = /<h3 class="jeg_post_title">\s*<a href="(https:\/\/avbebe\.com\/archives\/\d+)"[^>]*>([^<]+)<\/a>/g;
    var m2;
    while ((m2 = re2.exec(html)) !== null) {
      var href2 = m2[1];
      var title2 = decodeEntities(m2[2] || "").trim();
      if (!href2 || !title2 || seen[href2]) continue;
      seen[href2] = true;
      out.push({
        id: href2,
        type: "url",
        title: title2,
        posterPath: "",
        coverUrl: "",
        backdropPath: "",
        link: href2,
        description: "",
        mediaType: "movie"
      });
    }
  }
  return out;
}

function listUrl(path, page) {
  var slug = String(path || "new").replace(/^\/+/, "").replace(/\/+$/, "");
  var base = BASE + "/archives/category/" + slug + "/";
  if (page > 1) return base + "page/" + page + "/";
  return base;
}

async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var path = String(params.path || params.cat || "new");
  // 子分类筛选卡片：选中的卡片地址优先，未选走顶级分类
  var sub = t(params.sub || "");
  if (sub) path = sub;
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
    var url = page > 1 ? BASE + "/page/" + page + "/?s=" + q : BASE + "/?s=" + q;
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg }];
  }
}

// ---------- 播放链 ----------
// 详情页结构（2026-11-29 实测，站方已改）：不再是 FV Player sources JSON，
// 而是 <iframe src="https://play.52cute.com/e/{id}"> 嵌页；
// 取嵌页，里面 <source src="https://pb.52cute.com/v/{id}/.../index.m3u8">。
// 多集番有多个 52cute 嵌页，按集出线；单集只出一线。
// 注意：pb.52cute.com 的 m3u8 在 VM 上回 403（换 Referer 也 403，
// 疑似拦机房 IP，同 mostplayer；手机住宅 IP 待真机定性）。
// 旧格式 52cute.com/acg/{id}/{nn}/video.m3u8 与 /acg/watch/{id}/playlist.m3u8
// 已 404，不再使用。
function extractEmbeds(html) {
  var out = [];
  var seen = {};
  var re = /<iframe[^>]+src="(https?:\/\/play\.52cute\.com\/e\/[^"]+)"/g;
  var m;
  while ((m = re.exec(String(html || ""))) !== null) {
    var u = m[1];
    if (seen[u]) continue;
    seen[u] = true;
    out.push(u);
  }
  return out;
}

// 嵌页 -> <source src="...index.m3u8">；取不到返回 ""。
async function resolveEmbed(embedUrl) {
  try {
    var html = await fetchText(embedUrl);
    if (!html) return "";
    var m = html.match(/<source[^>]+src="([^"]+\.m3u8[^"]*)"/);
    if (m) return m[1];
    var m2 = html.match(/https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*/);
    if (m2) return m2[0];
    return "";
  } catch (e) {
    return "";
  }
}

// 详情页 -> [{label, url, embed}]；解析失败的嵌页直接省略。
async function resolveSources(durl) {
  var out = [];
  try {
    var html = await fetchText(durl);
    if (!html) return out;
    var embeds = extractEmbeds(html);
    for (var i = 0; i < embeds.length; i++) {
      var u = await resolveEmbed(embeds[i]);
      if (!u) continue;
      var lab = embeds.length > 1 ? ("第" + (i + 1) + "集") : "正片";
      out.push({ label: lab, url: u, embed: embeds[i] });
    }
  } catch (e) {}
  return out;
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
    var html = await fetchText(durl);
    if (!html) {
      return { id: durl, type: "url", title: "加载失败", description: "详情页拉取失败", link: durl };
    }
    var titleM = html.match(/<meta property="og:title" content="([^"]*)"/);
    var name = titleM ? decodeEntities(titleM[1]).trim() : "";
    if (!name) {
      var tm2 = html.match(/<title>([^<]*)<\/title>/);
      name = tm2 ? decodeEntities(tm2[1]).replace(/\s*[–-]\s*Avbebe.*$/i, "").trim() : durl;
    }
    var picM = html.match(/<meta property="og:image" content="([^"]*)"/);
    var pic = picM ? picM[1] : "";
    var srcs = await resolveSources(durl);
    var sEps = [];
    var items = [];
    for (var i = 0; i < srcs.length; i++) {
      var lab = srcs[i].label;
      var u = srcs[i].url;
      sEps.push({ title: lab, videoUrl: u, episodeNumber: i + 1 });
      items.push({ id: durl + "@@" + lab, type: "url", title: name + " " + lab, name: lab, mediaType: "movie", seasonNumber: 1, episodeNumber: i + 1, videoUrl: u, link: durl, posterPath: pic, coverUrl: pic, playerType: "system" });
    }
    if (!items.length) {
      // 详情无 FV sources：只给站内嗅探行（videoUrl 为详情页，app 行），绝不留空集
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
      description: "",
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
    var suffix = ["avbebe.com"];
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
    var srcs = await resolveSources(durl);
    var out = [];
    for (var i = 0; i < srcs.length; i++) {
      var lab = srcs[i].label;
      if (want && lab !== want) continue;
      // 浏览器里 video 元素的 Referer 是嵌页地址，按嵌页地址回 Referer
      out.push({ name: lab, url: srcs[i].url, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": srcs[i].embed } });
    }
    if (out.length) return out;
    if (srcs.length) return [{ name: "正片", url: srcs[0].url, playerType: "system", customHeaders: playHeaders() }];
    return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
  } catch (e) {
    if (durl) return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
    return [];
  }
}
