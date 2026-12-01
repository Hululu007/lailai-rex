// TinyAV for REX (lai_tinyav v1.0.0)
// 站点：https://tinyavideo.com（Drupal 站）。
// 列表 .video-thumbnail-container 卡片，视频 /video/{id}，
// 详情页 window.m3u8List（多集）或 JSON-LD contentUrl（单集）给直链 m3u8。
// m3u8 为单档位媒体播单（无多清晰度，不编造档位）。
// 分类：8 大内容类 + 中文字幕；每类以“排序”筛选卡片呈现（不平铺）。
// 無碼流出（uncensored-leak）为 LTX 九档中的一档，已列为顶级分类。
// 写法：照 lai_javtubs 1.0.5 的 REX 规矩（纯 function + 字符串拼接，
// 不用箭头函数/模板字面量/Buffer/setTimeout；Widget.http.get 取数）。

WidgetMetadata = {
  id: "lai_tinyav",
  title: "TinyAV",
  description: "TinyAV（tinyavideo.com）：日本/無碼流出/FC2素人/動漫裡番等 9 个分类，每类 7 档排序筛选，详情直交 m3u8（单档，明文 TS）",
  author: "lai",
  version: "1.0.3",
  requiredVersion: "0.0.1",
  site: "https://tinyavideo.com",
  detailCacheDuration: 180,
  modules: [
    { title: "AI短劇", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "ai" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "亞洲國產", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "asian" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "日本", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "japanese" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "無碼流出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "uncensored-leak" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "FC2素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "fc2" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "動漫裡番", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "hentai" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "韓國", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "korean" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "歐美", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "western" }, { name: "sort", title: "排序", type: "enumeration", value: "new", enumOptions: [ { title: "最近更新", value: "new" }, { title: "最新發行", value: "release" }, { title: "今日熱門", value: "today-hot" }, { title: "本週熱門", value: "weekly-hot" }, { title: "本月熱門", value: "monthly-hot" }, { title: "年度熱門", value: "yearly-hot" }, { title: "總觀看數", value: "hot" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "chinese-subtitles" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    {
      id: "loadResource",
      title: "TinyAV 播放源",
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

var BASE = "https://tinyavideo.com";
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
    "Accept": "text/html,*/*",
    "Accept-Language": "zh-Hant,zh;q=0.9",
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

// 列表：.video-thumbnail-container 卡片 + 紧跟的 .videotitle。
// AI 短劇用豎版 .video-thumbnail-container2（照貓源 tinyav，舊選擇器漏它導致 AI 分類 0 條）。
// 广告注入块的 href 指向 whitetrafsa（非 /video/），直接过滤。
function parseCards(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<div class="video-thumbnail-container2?">([\s\S]*?)<div class="videotitle"><a[^>]*>([^<]+)<\/a><\/div>/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var blk = m[1];
    var title = decodeEntities(m[2] || "").trim();
    var hm = blk.match(/<a[^>]+href="(\/video\/[^"]+)"/);
    if (!hm) continue;
    var link = absUrl(hm[1]);
    if (seen[link]) continue;
    seen[link] = true;
    var cover = "";
    var im = blk.match(/<img[^>]+src="([^"]+)"/);
    if (im) cover = absUrl(im[1]);
    if (!title) {
      var am = blk.match(/<img[^>]+alt="([^"]*)"/);
      if (am) title = decodeEntities(am[1]).trim();
    }
    if (!title) continue;
    var views = "";
    var vm = blk.match(/class="count-number">([^<]*)</);
    if (vm) views = decodeEntities(vm[1]).trim();
    out.push({
      id: link,
      type: "url",
      title: title,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: link,
      description: views,
      mediaType: "movie"
    });
  }
  return out;
}

function pageSuffix(page) {
  return page > 1 ? ("?page=" + (page - 1)) : "";
}

function listUrl(path, sort, page) {
  var slug = String(path || "japanese").replace(/^\/+/, "").replace(/\/+$/, "");
  if (slug === "chinese-subtitles") return BASE + "/" + slug + pageSuffix(page);
  var s = t(sort || "new");
  if (!/^(new|release|today-hot|weekly-hot|monthly-hot|yearly-hot|hot)$/.test(s)) s = "new";
  return BASE + "/" + slug + "/" + s + pageSuffix(page);
}

async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var path = String(params.path || params.cat || "japanese");
  var sort = t(params.sort || "new");
  try {
    var html = await fetchText(listUrl(path, sort, page));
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
    var url = BASE + "/search?fulltext=" + q + (page > 1 ? "&page=" + (page - 1) : "");
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg }];
  }
}

// ---------- 播放链 ----------
// 从详情页取 m3u8：优先 window.m3u8List（多集全量），回落 JSON-LD contentUrl。
function extractM3u8(html) {
  var out = [];
  if (!html) return out;
  var m = html.match(/window\.m3u8List\s*=\s*\[([\s\S]{0,4000}?)\]/);
  if (m) {
    var re = /"([^"]+\.m3u8[^"]*)"/g;
    var u;
    while ((u = re.exec(m[1])) !== null) {
      var url = u[1].trim();
      if (url && out.indexOf(url) < 0) out.push(url);
    }
  }
  if (!out.length) {
    var j = html.match(/"contentUrl"\s*:\s*"([^"]+\.m3u8[^"]*)"/);
    if (j) out.push(j[1].trim());
  }
  if (!out.length) {
    var re2 = /https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*/g;
    var u2;
    while ((u2 = re2.exec(html)) !== null) {
      var url2 = u2[0].trim();
      if (url2 && out.indexOf(url2) < 0) out.push(url2);
    }
  }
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
    var name = "";
    var h1 = html.match(/<h1[^>]*class="[^"]*vdtitle[^"]*"[^>]*>([^<]*)</);
    if (h1) name = decodeEntities(h1[1]).trim();
    if (!name) {
      var tm = html.match(/<title>([^<]*)<\/title>/);
      name = tm ? decodeEntities(tm[1]).trim() : durl;
    }
    var pic = "";
    var jm = html.match(/"thumbnailUrl"\s*:\s*"([^"]+)"/);
    if (jm) pic = jm[1];
    if (!pic) {
      var pm = html.match(/<meta property="og:image" content="([^"]*)"/);
      if (pm) pic = absUrl(pm[1]);
    }
    var desc = "";
    var dm = html.match(/"description"\s*:\s*"([^"]{0,500})"/);
    if (dm) desc = decodeEntities(dm[1]).trim();
    if (!desc) {
      var om = html.match(/<meta property="og:description" content="([^"]*)"/);
      if (om) desc = decodeEntities(om[1]).trim();
    }
    var urls = extractM3u8(html);
    var sEps = [];
    var items = [];
    for (var i = 0; i < urls.length; i++) {
      var lab = urls.length > 1 ? ("第" + (i + 1) + "集") : "正片";
      var u = urls[i];
      sEps.push({ title: lab, videoUrl: u, episodeNumber: i + 1 });
      items.push({ id: durl + "@@" + lab, type: "url", title: name + " " + lab, name: lab, mediaType: "movie", seasonNumber: 1, episodeNumber: i + 1, videoUrl: u, link: durl, posterPath: pic, coverUrl: pic, playerType: "system" });
    }
    if (!items.length) {
      // 连 m3u8 都拿不到：站内嗅探回落（videoUrl 为详情页，app 行），绝不留空集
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
    var suffix = ["tinyavideo.com"];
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
    var html = await fetchText(durl);
    var urls = extractM3u8(html);
    var out = [];
    for (var i = 0; i < urls.length; i++) {
      var lab = urls.length > 1 ? ("第" + (i + 1) + "集") : "正片";
      if (want && lab !== want) continue;
      out.push({ name: lab, url: urls[i], playerType: "system", customHeaders: playHeaders() });
    }
    if (out.length) return out;
    if (urls.length) return [{ name: "正片", url: urls[0], playerType: "system", customHeaders: playHeaders() }];
    return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
  } catch (e) {
    if (durl) return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
    return [];
  }
}
