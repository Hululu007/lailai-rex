// PODJAV for REX (lai_podjav v1.0.0)
// 站点：https://en.podjav.tv（WordPress 站）。
// 详情页 <video id="podjavPlayer" data-sources> 直接给 master.m3u8
// （play.podjav.tv），播单真 m3u8、分片真 TS。2026-11-28 实测：
// 详情 DLDSS-587 的 master 200（单档 720p）、720p 播单 200、
// 分片 720p_000.ts 200 且首字节 0x47 真 TS。
// 分类：/jav/ 全部 + /genre/<slug>/ 题材（60 个，筛选卡片）；
// 無碼 genre/uncensored 单列（本站无 -RM/LTX 专属分类）。
// 播放：详情取 master.m3u8、按 RESOLUTION 出档位（有几档出几档，
// 不编造）；master 取不到档位时直接回 master 地址本身，播放器自选档。
// 写法：照 lai_javtubs 1.0.5 的 REX 规矩（纯 function + 字符串拼接，
// 不用箭头函数/模板字面量/Buffer/setTimeout；Widget.http.get 取数）。

WidgetMetadata = {
  id: "lai_podjav",
  title: "PODJAV",
  description: "PODJAV（podjav.tv）：JAV 在线看，全部/無碼/60 个题材筛选，详情直交 master m3u8（按 RESOLUTION 出档位，单档 720p 实测）",
  author: "lai",
  version: "1.0.2",
  requiredVersion: "0.0.1",
  site: "https://en.podjav.tv",
  detailCacheDuration: 180,
  modules: [
    { title: "全部", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "jav" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "無碼", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "genre/uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "题材", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "genre" }, { name: "sub", title: "题材", type: "enumeration", value: "genre/big-tits", enumOptions: [
      { title: "虐待", value: "genre/abuse" },
      { title: "绝顶", value: "genre/acme" },
      { title: "出轨", value: "genre/affair" },
      { title: "素人", value: "genre/amateur" },
      { title: "肛交", value: "genre/anal" },
      { title: "阿姨", value: "genre/aunt" },
      { title: "美少女", value: "genre/beautiful-girl" },
      { title: "巨乳", value: "genre/big-tits" },
      { title: "黑人", value: "genre/black-actor" },
      { title: "口交", value: "genre/blow" },
      { title: "印尼", value: "genre/bokep-indo" },
      { title: "日本", value: "genre/bokep-jepang" },
      { title: "美乳", value: "genre/breasts" },
      { title: "新娘", value: "genre/bride" },
      { title: "丰满", value: "genre/busty-fetish" },
      { title: "屁股", value: "genre/butt" },
      { title: "女上位", value: "genre/cowgirl" },
      { title: "中出", value: "genre/creampie" },
      { title: "绿帽", value: "genre/cuckold" },
      { title: "女儿", value: "genre/daughter" },
      { title: "剧情", value: "genre/drama" },
      { title: "药物", value: "genre/drug" },
      { title: "老男", value: "genre/elder-male" },
      { title: "女上司", value: "genre/female-boss" },
      { title: "女教师", value: "genre/female-teacher" },
      { title: "温泉", value: "genre/hot-spring" },
      { title: "巨臀", value: "genre/huge-butt" },
      { title: "巨根", value: "genre/huge-cock" },
      { title: "羞辱", value: "genre/humiliation" },
      { title: "乱伦", value: "genre/incest" },
      { title: "日本AV", value: "genre/japanese-av" },
      { title: "日本色情", value: "genre/japanese-porn" },
      { title: "日本XXX", value: "genre/japanese-xxx" },
      { title: "JAV Guru", value: "genre/jav-guru" },
      { title: "JAV", value: "genre/jav-porn" },
      { title: "接吻", value: "genre/kiss" },
      { title: "人妻", value: "genre/married-woman" },
      { title: "熟女", value: "genre/mature-woman" },
      { title: "按摩", value: "genre/message" },
      { title: "模特", value: "genre/model" },
      { title: "母亲", value: "genre/mother" },
      { title: "淫荡", value: "genre/nasty" },
      { title: "护士", value: "genre/nurse" },
      { title: "姐姐", value: "genre/older-sister" },
      { title: "高潮", value: "genre/orgasm" },
      { title: "免费色情", value: "genre/porno-gratis" },
      { title: "强奸", value: "genre/rape" },
      { title: "校服", value: "genre/schoolgirl" },
      { title: "秘书", value: "genre/secretary" },
      { title: "姐妹", value: "genre/sister" },
      { title: "苗条", value: "genre/slender" },
      { title: "荡妇", value: "genre/slut" },
      { title: "泡泡浴", value: "genre/soapland" },
      { title: "单体", value: "genre/solowork" },
      { title: "继母", value: "genre/step-mother" },
      { title: "汗", value: "genre/sweat" },
      { title: "乳交", value: "genre/titty-fuck" },
      { title: "無碼", value: "genre/uncensored" },
      { title: "XNXX JAV", value: "genre/xnxx-jav" },
      { title: "少妇", value: "genre/young-wife" }
    ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    {
      id: "loadResource",
      title: "PODJAV 播放源",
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

var BASE = "https://en.podjav.tv";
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
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || BASE + "/"
  };
}

function playHeaders() {
  return { "User-Agent": UA, "Referer": BASE + "/" };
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

// 列表：<a class="video-card" href="/jav/<slug>/"> 包着封面与标题。
// 属性顺序不固定，先抓整块 <a ...>...</a> 再在块内取属性。
function parseCards(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<a\b([^>]*)>([\s\S]*?)<\/a>/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var attrs = m[1];
    var blk = m[2];
    if (attrs.indexOf("video-card") < 0) continue;
    var hm = attrs.match(/href="([^"]+)"/);
    if (!hm) continue;
    var href = hm[1];
    if (!/\/jav\/[^/]+\/?$/.test(href)) continue;
    var link = absUrl(href);
    if (seen[link]) continue;
    seen[link] = true;
    var title = "";
    var tm = blk.match(/class="[^"]*card-title[^"]*"[^>]*>([^<]*)</);
    if (tm) title = tm[1];
    if (!title) {
      var dt = attrs.match(/data-title="([^"]*)"/);
      if (dt) title = dt[1];
    }
    if (!title) {
      var tt = attrs.match(/title="([^"]*)"/);
      if (tt) title = tt[1];
    }
    title = decodeEntities(title).trim();
    if (!title) continue;
    var cover = "";
    var im = blk.match(/<img[^>]+src="([^"]+)"/);
    if (im) cover = absUrl(im[1]);
    var rating = "";
    var rm = attrs.match(/data-rating="([^"]*)"/);
    if (rm) rating = rm[1];
    var views = "";
    var vm = attrs.match(/data-views="([^"]*)"/);
    if (vm) views = vm[1];
    var remarks = "";
    if (rating) remarks = rating;
    if (views) remarks = remarks ? remarks + " " + views : views;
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
  var slug = String(path || "jav").replace(/^\/+/, "").replace(/\/+$/, "");
  var base = BASE + "/" + slug + "/";
  if (page > 1) return base + "page/" + page + "/";
  return base;
}

async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var path = String(params.path || params.cat || "jav");
  // 题材筛选卡片：选中的卡片地址优先，未选默认 genre/big-tits
  var sub = t(params.sub || "");
  if (path === "genre") path = sub && sub.indexOf("genre/") === 0 ? sub : "genre/big-tits";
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
// master.m3u8 解析档位：#EXT-X-STREAM-INF 后的相对地址 + RESOLUTION。
// 返回 [{label, url}]；不是 master（媒体播单）则返回 []。
function labelOf(h) {
  if (h >= 1080) return "1080p";
  if (h >= 720) return "720p";
  if (h >= 480) return "480p";
  if (h > 0) return h + "p";
  return "自适应";
}

function resolveVariantUrl(masterUrl, uri) {
  if (/^https?:\/\//i.test(uri)) return uri;
  var om = String(masterUrl || "").match(/^(https?:\/\/[^\/]+)/);
  if (uri.charAt(0) === "/") return om ? om[1] + uri : uri;
  var dir = String(masterUrl || "").replace(/[^\/]*$/, "");
  return dir + uri;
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

// 从详情页取 master.m3u8：优先 <video data-sources> JSON，兜底 JSON-LD contentUrl。
function extractMaster(html) {
  if (!html) return "";
  var ds = html.match(/data-sources="([^"]+)"/);
  if (ds) {
    var json = ds[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    var m = json.match(/https?:\\?\/\\?\/[^"\\]+\.m3u8/);
    if (m) return m[0].replace(/\\\//g, "/");
  }
  var ld = html.match(/"contentUrl"\s*:\s*"([^"]+\.m3u8[^"]*)"/);
  if (ld) return ld[1];
  var any = html.match(/https?:\/\/[^\s"'<>]+\.m3u8/);
  return any ? any[0] : "";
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

async function resolveDetail(durl) {
  var res = { tiers: [], master: "" };
  try {
    var html = await fetchText(durl);
    if (!html) return res;
    var master = extractMaster(html);
    if (!master) return res;
    res.master = master;
    var mt = await fetchText200(master, durl);
    if (mt && mt.indexOf("#EXTM3U") >= 0) {
      res.tiers = parseMasterVariants(mt, master);
    }
  } catch (e) {}
  return res;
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
      name = tm2 ? decodeEntities(tm2[1]).trim() : durl;
    }
    var picM = html.match(/<meta property="og:image" content="([^"]*)"/);
    var pic = picM ? absUrl(picM[1]) : "";
    if (!pic) {
      var dp = html.match(/data-poster="([^"]+)"/);
      if (dp) pic = absUrl(dp[1]);
    }
    var descM = html.match(/<meta property="og:description" content="([^"]*)"/);
    var desc = descM ? decodeEntities(descM[1]).trim() : "";
    var res = await resolveDetail(durl);
    var sEps = [];
    var items = [];
    if (res.tiers.length) {
      for (var i = 0; i < res.tiers.length; i++) {
        var lab = res.tiers[i].label;
        var u = res.tiers[i].url;
        sEps.push({ title: lab, videoUrl: u, episodeNumber: i + 1 });
        items.push({ id: durl + "@@" + lab, type: "url", title: name + " " + lab, name: lab, mediaType: "movie", seasonNumber: 1, episodeNumber: i + 1, videoUrl: u, link: durl, posterPath: pic, coverUrl: pic, playerType: "system" });
      }
    } else if (res.master) {
      // master 已拿到但播单取不到档位：把 master 本身交给播放器直取，不要丢掉它。
      sEps.push({ title: "正片", videoUrl: res.master, episodeNumber: 1 });
      items.push({ id: durl + "@@auto", type: "url", title: name + " 正片", name: "正片", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, videoUrl: res.master, link: durl, posterPath: pic, coverUrl: pic, playerType: "system" });
    } else {
      // 连 master 都拿不到：站内嗅探回落（videoUrl 为详情页，app 行）。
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
      description: desc,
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
// master 自适应行或站内嗅探行；全程 try/catch，永不抛错、永不回 []。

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
    var suffix = ["podjav.tv"];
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
    var res = await resolveDetail(durl);
    var out = [];
    if (res.tiers.length) {
      for (var i = 0; i < res.tiers.length; i++) {
        if (want && want !== "auto" && res.tiers[i].label !== want) continue;
        out.push({ name: res.tiers[i].label, url: res.tiers[i].url, playerType: "system", customHeaders: playHeaders() });
      }
      if (out.length) return out;
      out.push({ name: res.tiers[0].label, url: res.tiers[0].url, playerType: "system", customHeaders: playHeaders() });
      return out;
    }
    if (res.master) return [{ name: "正片", url: res.master, playerType: "system", customHeaders: playHeaders() }];
    return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
  } catch (e) {
    if (durl) return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
    return [];
  }
}
