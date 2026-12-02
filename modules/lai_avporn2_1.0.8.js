// AVPorn for REX (lai_avporn2 v1.0.2) — 详情直交签名地址
// v1.0.3：AVDB 样式详情：peoples/genreItems + 点按路由（演员/分类页出对应全部影片；标签走 tags 数字 id）。
// v1.0.2（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// v1.0.1（2026-11-15）：修真机“解析错误”——1.0.0 详情只给懒解析记号（无 videoUrl），
//   点播时 loadResource 在手机上现取详情页失败就回 []，播放器空播（用户截图坐实：
//   详情卡片写“按需解析”、播放器空白）。改：详情时就把签名 manifest 直接写进
//   episodeItem 的 videoUrl（system），顶层 videoUrl 同设；详情页在 loadDetail 里
//   本来就能取到（标题/简介/封面在手机上都正常渲染），同一地址点播时现取反而失败，
//   所以详情时交地址是最稳的腿。loadResource 只作回落：全程 try/catch 永不抛错，
//   现取失败时回详情时缓存的地址，绝不回 []（除非从未解析出过地址）。
// 站点：Nuxt 3 JSON API 站，入口 https://11.bkskfhqdfas.icu（主域 avporn.co）。
// 列表走 /api/v1/video/list；封面走站内 /_img?u= 代理（直链回 application/octet-stream）。
// 详情页 JSON-LD VideoObject 的 contentUrl 是带签名 manifest，点播时现取现播，不缓存签名地址。
// 短剧走 /api/v1/drama/{id} 取集数，/episodes/{n}/play 现取单集地址。
// 单档，不编造清晰度。卡片编号 mv-/cm-/dr-，点播 token 用 @@play / @@ep-N。

WidgetMetadata = {
  id: "lai_avporn2",
  title: "AVPorn",
  description: "AVPorn：JSON API 列表（首页最新/热门/日本AV/国产精选/标签），AV解说与短剧，详情签名 manifest 现取现播，短剧按集现取单集地址",
  author: "lai",
  version: "1.0.8",
  requiredVersion: "0.0.1",
  site: "https://11.bkskfhqdfas.icu",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] },
    { title: "首页最新", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "热门", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "popular" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "日本AV", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "jp" }, { name: "sub", title: "分类", type: "enumeration", value: "1", enumOptions: [{"title": "全部", "value": "1"}, {"title": "无码影片", "value": "3"}, {"title": "中文字幕", "value": "4"}, {"title": "素人", "value": "5"}, {"title": "剧情", "value": "6"}, {"title": "人妻熟女", "value": "7"}, {"title": "制服", "value": "8"}, {"title": "职场OL", "value": "9"}, {"title": "角色扮演", "value": "10"}, {"title": "调教SM", "value": "11"}, {"title": "成人综艺", "value": "12"}, {"title": "魔镜号", "value": "13"}, {"title": "家庭乱伦", "value": "14"}, {"title": "NTR", "value": "31"}, {"title": "多人运动", "value": "42"}] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "国产精选", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cn" }, { name: "sub", title: "分类", type: "enumeration", value: "2", enumOptions: [{"title": "全部", "value": "2"}, {"title": "素人原创", "value": "38"}, {"title": "国产自拍", "value": "35"}, {"title": "探花系列", "value": "40"}, {"title": "麻豆传媒", "value": "46"}, {"title": "糖心vlog", "value": "48"}, {"title": "情侣自拍", "value": "36"}, {"title": "网红主播", "value": "37"}, {"title": "剧情", "value": "39"}, {"title": "偷拍", "value": "41"}, {"title": "蜜桃传媒", "value": "49"}, {"title": "星空传媒", "value": "50"}, {"title": "天美传媒", "value": "51"}, {"title": "香蕉视频", "value": "52"}, {"title": "果冻传媒", "value": "53"}, {"title": "杏吧原版", "value": "54"}, {"title": "精东影业", "value": "55"}] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "AV解说", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "commentary" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "短剧", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "drama" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "标签", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "tags" }, { name: "sub", title: "标签", type: "enumeration", value: "1", enumOptions: [{"title": "巨乳", "value": "1"}, {"title": "酒店", "value": "116"}, {"title": "中文字幕", "value": "159"}, {"title": "素人", "value": "166"}, {"title": "黑丝", "value": "184"}, {"title": "河北彩花", "value": "263"}, {"title": "口交", "value": "342"}, {"title": "熟女", "value": "22"}, {"title": "苗条", "value": "23"}, {"title": "童颜", "value": "20"}, {"title": "清纯", "value": "348"}, {"title": "御姐", "value": "21"}, {"title": "丰满", "value": "34"}, {"title": "美腿", "value": "29"}, {"title": "性感", "value": "349"}, {"title": "素颜", "value": "350"}, {"title": "人妻", "value": "50"}, {"title": "女教师", "value": "46"}, {"title": "女上司", "value": "72"}, {"title": "护士", "value": "56"}, {"title": "邻居太太", "value": "71"}, {"title": "职场OL", "value": "351"}, {"title": "女仆", "value": "57"}, {"title": "寡妇", "value": "76"}, {"title": "空姐", "value": "58"}, {"title": "深喉", "value": "107"}, {"title": "足交", "value": "109"}, {"title": "骑乘位", "value": "112"}, {"title": "捆绑", "value": "119"}, {"title": "后入", "value": "111"}, {"title": "乳交", "value": "108"}, {"title": "颜射", "value": "104"}, {"title": "内射", "value": "103"}, {"title": "SM调教", "value": "352"}, {"title": "无码", "value": "156"}, {"title": "4K超清", "value": "353"}, {"title": "VR", "value": "163"}, {"title": "经典作品", "value": "354"}, {"title": "新人出道", "value": "355"}, {"title": "剧情长片", "value": "356"}, {"title": "完整版", "value": "181"}, {"title": "独家作品", "value": "357"}, {"title": "破解版", "value": "183"}, {"title": "JK制服", "value": "54"}, {"title": "瑜伽裤", "value": "358"}, {"title": "制服", "value": "53"}, {"title": "和服", "value": "195"}, {"title": "泳装", "value": "197"}, {"title": "旗袍", "value": "359"}, {"title": "高跟鞋", "value": "188"}, {"title": "丝袜", "value": "185"}, {"title": "职业装", "value": "360"}, {"title": "三上悠亚", "value": "262"}, {"title": "石川澪", "value": "271"}, {"title": "枫可怜", "value": "365"}, {"title": "八木奈奈", "value": "366"}, {"title": "葵司", "value": "295"}, {"title": "桃乃木香奈", "value": "272"}, {"title": "天使萌", "value": "274"}, {"title": "相泽南", "value": "276"}, {"title": "明里紬", "value": "267"}, {"title": "办公室", "value": "48"}, {"title": "居家", "value": "361"}, {"title": "温泉", "value": "261"}, {"title": "浴室", "value": "362"}, {"title": "厨房", "value": "240"}, {"title": "户外", "value": "363"}, {"title": "电车", "value": "125"}, {"title": "摄影棚", "value": "364"}, {"title": "学校", "value": "301"}] }, { name: "page", title: "页码", type: "page", value: "1" }] }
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

var SITE = "https://avporn.co";
var SITE_MIRROR = "https://11.bkskfhqdfas.icu";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// 详情时解析出的签名地址缓存（loadResource 现取失败时的回落行；只存内存，不落盘）。
var MANIFEST_CACHE = {};
function cacheManifest(id, url) {
  try { if (id && url) MANIFEST_CACHE[id] = { url: url, ts: Date.now() }; } catch (e) {}
}
function cachedManifest(id) {
  try {
    var e = MANIFEST_CACHE[id];
    return e ? e.url : "";
  } catch (e2) { return ""; }
}

function txt(v) {
  return String(v == null ? "" : v).trim();
}

function unescape(s) {
  var out = txt(s);
  out = out.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
  out = out.replace(/&#(\d+);/g, function (all, num) { return String.fromCharCode(parseInt(num, 10)); });
  out = out.replace(/&#x([0-9a-fA-F]+);/g, function (all, num) { return String.fromCharCode(parseInt(num, 16)); });
  return out;
}

function fullUrl(u) {
  u = txt(u);
  if (!u) return "";
  if (u.indexOf("http://") === 0 || u.indexOf("https://") === 0) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return SITE + u;
  return SITE + "/" + u;
}

// 封面为 AES-128-CBC 加密存储（media.xnmedias.com），站内 /_img 代理已失效，
// 改走自有解密代理 avporn-img（现取站方 key/iv 解密）。非加密封面直连。
var IMG_PROXY = "https://avporn-img.li768435813.workers.dev/?u=";
function imgProxy(u) {
  var cur = fullUrl(u);
  if (!cur) return "";
  var guard = 0;
  while (guard < 3) {
    var pos = cur.indexOf("/_img?u=");
    if (pos < 0) break;
    var inner = cur.slice(pos + 8);
    var amp = inner.indexOf("&");
    if (amp >= 0) inner = inner.slice(0, amp);
    try { inner = decodeURIComponent(inner); } catch (e) { break; }
    if (inner === cur) break;
    cur = inner;
    guard++;
  }
  if (/xnmedias\.com/i.test(cur)) return IMG_PROXY + encodeURIComponent(cur);
  return cur;
}

async function fetchJson(url) {
  var j = await fetchJsonOnce(url);
  if (j && j.success) return j;
  if (url.indexOf(SITE) === 0) {
    var j2 = await fetchJsonOnce(SITE_MIRROR + url.slice(SITE.length));
    if (j2 && j2.success) return j2;
  }
  return j;
}
function fetchJsonOnce(url) {
  return Widget.http.get(url, { headers: { "User-Agent": UA, "Accept": "application/json, text/plain, */*", "Referer": SITE + "/" }, timeout: 20000 }).then(function (res) {
    var d = res && res.data;
    if (typeof d === "string") {
      if (!d) return null;
      try { return JSON.parse(d); } catch (e) { return null; }
    }
    return d || null;
  }).catch(function () { return null; });
}

async function fetchPage(url) {
  var t = await fetchPageOnce(url);
  if (t && t.length > 500) return t;
  if (url.indexOf(SITE) === 0) {
    var t2 = await fetchPageOnce(SITE_MIRROR + url.slice(SITE.length));
    if (t2 && t2.length > 500) return t2;
  }
  return t;
}
function fetchPageOnce(url) {
  return Widget.http.get(url, { headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8", "Referer": SITE + "/" }, timeout: 20000 }).then(function (res) {
    var d = res && res.data;
    if (d == null) return "";
    return typeof d === "string" ? d : JSON.stringify(d);
  }).catch(function () { return ""; });
}

function durText(sec) {
  var total = parseInt(sec, 10) || 0;
  if (total <= 0) return "";
  var h = Math.floor(total / 3600);
  var m = Math.floor((total % 3600) / 60);
  var s = total % 60;
  var mm = m < 10 ? "0" + m : "" + m;
  var ss = s < 10 ? "0" + s : "" + s;
  if (h > 0) return h + ":" + mm + ":" + ss;
  return m + ":" + ss;
}

function videoCard(v) {
  if (!v || v.id == null) return null;
  var id = String(v.id);
  var cover = imgProxy(v.coverUrl || v.cover || "");
  return {
    id: "mv-" + id,
    type: "url",
    title: unescape(v.title) || ("视频 " + id),
    posterPath: cover,
    coverUrl: cover,
    backdropPath: cover,
    link: "mv-" + id,
    description: durText(v.durationSeconds),
    mediaType: "movie"
  };
}

function videoApi(zone, sub, page) {
  page = Math.max(1, parseInt(page, 10) || 1);
  var sort = zone === "popular" ? "popular" : "latest";
  var url = SITE + "/api/v1/video/list?sort=" + sort + "&page=" + page + "&size=20";
  if (zone === "jp" || zone === "cn") {
    var cid = txt(sub).replace(/[^0-9]/g, "");
    if (cid) url += "&categoryIds=" + cid;
  } else if (zone === "tags") {
    var tid = txt(sub).replace(/[^0-9]/g, "");
    if (tid) url += "&tagIds=" + tid;
  } else if (zone === "actress") {
    var aid = txt(sub).replace(/[^0-9]/g, "");
    if (aid) url += "&actressIds=" + aid;
  }
  return fetchJson(url).then(function (d) {
    var videos = (d && d.data && d.data.videos) || {};
    var items = videos.items || [];
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var card = videoCard(items[i]);
      if (card) out.push(card);
    }
    return out;
  });
}

// 搜索页：锚点 href="/videos/<id>/" 的块；标题取 h3 或 alt；封面取 noscript 里的 img src；时长取含冒号的 span。
function scanSearch(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<a[^>]*href="\/videos\/(\d+)\/"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var vid = m[1];
    var body = m[2];
    var key = "mv-" + vid;
    if (seen[key]) continue;
    seen[key] = 1;
    var tm = body.match(/<h3[^>]*>([^<]{2,300})<\/h3>/i) || body.match(/alt="([^"]{2,300})"/i);
    var title = tm ? unescape(tm[1]) : key;
    var im = body.match(/<noscript><img[^>]+src="([^"]+)"/i) || body.match(/<img[^>]+src="([^"]+)"/i);
    var cover = im ? imgProxy(im[1]) : "";
    var dm = body.match(/<span[^>]*>([^<]*\d{1,2}:\d{2}(?::\d{2})?[^<]*)<\/span>/i);
    out.push({
      id: key,
      type: "url",
      title: title || key,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: key,
      description: dm ? txt(dm[1]) : "",
      mediaType: "movie"
    });
  }
  return out;
}

// AV解说页：锚点 href="/short-video/<id>/" 的块。
function scanShorts(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<a[^>]*href="\/short-video\/(\d+)\/"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var vid = m[1];
    var body = m[2];
    var key = "cm-" + vid;
    if (seen[key]) continue;
    seen[key] = 1;
    var tm = body.match(/shorts-card__title[^>]*>([^<]{2,300})</i) || body.match(/alt="([^"]{2,300})"/i);
    var title = tm ? unescape(tm[1]) : key;
    var im = body.match(/<noscript><img[^>]+src="([^"]+)"/i) || body.match(/<img[^>]+src="([^"]+)"/i);
    var cover = im ? imgProxy(im[1]) : "";
    var dm = body.match(/shorts-card__dur[^>]*>([^<]+)</i);
    out.push({
      id: key,
      type: "url",
      title: title || key,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: key,
      description: dm ? txt(dm[1]) : "",
      mediaType: "movie"
    });
  }
  return out;
}

// 短剧页：每部一个 article 块，取短剧 id、标题、封面、集数与评分。
function scanDrama(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<article[^>]*>([\s\S]*?)<\/article>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var body = m[1];
    var lm = body.match(/href="\/short-drama\/(\d+)\//i);
    if (!lm) continue;
    var key = "dr-" + lm[1];
    if (seen[key]) continue;
    seen[key] = 1;
    var tm = body.match(/sd-card__title[^>]*>([^<]{2,300})</i) || body.match(/alt="([^"]{2,300})"/i);
    var title = tm ? unescape(tm[1]) : key;
    var im = body.match(/<noscript><img[^>]+src="([^"]+)"/i) || body.match(/<img[^>]+src="([^"]+)"/i);
    var cover = im ? imgProxy(im[1]) : "";
    var em = body.match(/sd-card__episodes[^>]*>([^<]+)</i);
    var sm = body.match(/sd-card__score[^>]*>([^<]+)</i);
    var desc = em ? txt(em[1]) : "";
    if (sm) desc += (desc ? " " : "") + txt(sm[1]);
    out.push({
      id: key,
      type: "url",
      title: title || key,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: key,
      description: desc,
      mediaType: "movie"
    });
  }
  return out;
}

function noData(msg) {
  return [{ id: "empty", type: "url", title: msg || "没有找到相关内容" }];
}

function taxPickStr(x) {
  if (x == null) return "";
  if (typeof x === "object") return txt(x.link || x.id || x.url || x.title || x.name || "");
  return txt(x);
}
async function loadList(params) {
  params = params || {};
  // App 点按派发：peopleId/genreId/url/link（数字 id 走专用接口）。
  var dRaw = taxPickStr(params.peopleId || params.genreId || params.url || params.link);
  if (dRaw) {
    var dNum = dRaw.replace(/[^0-9]/g, "");
    if (params.peopleId || /\/actress\//i.test(dRaw) || dRaw.indexOf("actor:") === 0) {
      if (dNum) return await loadList({ zone: "actress", sub: dNum, page: params.page });
      return await search({ keyword: dRaw, page: params.page });
    }
    if (/\/tag\//i.test(dRaw) || dRaw.indexOf("tagid:") === 0) {
      if (dNum) return await loadList({ zone: "tags", sub: dNum, page: params.page });
    }
    if (dRaw.indexOf("tag:") === 0) return await search({ keyword: dRaw.slice(4), page: params.page });
    if (params.genreId && dNum) return await loadList({ zone: "tags", sub: dNum, page: params.page });
  }
  var zone = txt(params.zone || "latest");
  var sub = txt(params.sub || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  try {
    var list = [];
    if (zone === "commentary") {
      var svUrl = SITE + "/short-video/" + (page > 1 ? "?page=" + page : "");
      list = scanShorts(await fetchPage(svUrl));
    } else if (zone === "drama") {
      list = scanDrama(await fetchPage(SITE + "/short-drama/"));
    } else {
      list = await videoApi(zone, sub, page);
    }
    if (list.length) return list;
    return noData();
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

async function search(params) {
  params = params || {};
  var wd = txt(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return noData("请输入关键词");
  try {
    var url = SITE + "/search/?q=" + encodeURIComponent(wd);
    if (page > 1) url += "&page=" + page;
    var list = scanSearch(await fetchPage(url));
    if (list.length) return list;
    return noData();
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function pickLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || "");
  return String(x);
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
// 本站是 API 站：标签是数字 id（loadList zone="tags" + sub=<id>），女优也
// 混在标签里（如 三上悠亚=262）。v1.0.4（实测）：详情另取 API /api/v1/video/<id>，
// 其 detail.actresses/tags 带数字 id（演员 55、标签 23 等）——peoples/genreItems
// 改走数字 id 记号 actor:<id>/tagid:<id>，点按走专用接口 actressIds=/tagIds=；
// relatedItems 取 sameActressVideos + sameTagVideos（去重、上限 20）。
// 详情页 HTML（pageInfo 已取）里扫标签链接、ld+json 的 actor/keywords 也一并取；
// 取不到的字段留空、不编造。
// peoples/genreItems 的 link 用真实标签页 URL；只有名字时用 actor:/tag: 记号，
// loadDetail 路由里再按记号走 search，tagid: 记号走 loadList tags。
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/stars?\/|\/performers?\/|\/models?\/|\/pornstars?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|actress(?:es)?|actors?|stars?|makers?|all|全部|分类|演员|标签|女优|题材|片商|更多)$/i;

function taxAbs(href) {
  var u = String(href || "").split("#")[0];
  if (/^https?:\/\//i.test(u)) return u;
  return fullUrl(u);
}

function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var baseHost = String(SITE || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = taxAbs(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var after = abs.split(/\/actress(?:es)?\/|\/actors?\/|\/stars?\/|\/performers?\/|\/models?\/|\/pornstars?\/|\/genres?\/|\/tags?\/|\/categor(?:y|ies)\/|\/labels?\/|\/makers?\//i)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (TAX_ACTRESS_RE.test(abs)) {
      if (seenP[name]) continue;
      seenP[name] = 1;
      peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
    } else if (TAX_GENRE_RE.test(abs)) {
      if (seenG[name]) continue;
      seenG[name] = 1;
      genreItems.push({ id: abs, title: name, name: name, link: abs });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}

function taxonomyDetail(url, kind, name, works) {
  if (!Array.isArray(works)) works = [];
  var real = works.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty"; });
  return {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: name || kind,
    link: url,
    description: kind + " · 共 " + real.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: real.length ? real : works
  };
}

// 从 ld+json 的 actor/keywords 或 API 对象里取名字（字符串/对象/数组都认）。
function namesFromValue(v) {
  var out = [];
  if (typeof v === "string") {
    var parts = v.split(",");
    for (var i = 0; i < parts.length; i++) {
      var nm = txt(parts[i]);
      if (nm) out.push({ name: nm, id: "" });
    }
  } else if (Array.isArray(v)) {
    for (var j = 0; j < v.length; j++) {
      var it = v[j];
      if (typeof it === "string") { if (txt(it)) out.push({ name: txt(it), id: "" }); }
      else if (it && typeof it === "object") {
        var nm2 = txt(it.name || it.title || "");
        var id2 = (it.id != null) ? String(it.id) : "";
        if (nm2) out.push({ name: nm2, id: id2 });
      }
    }
  } else if (v && typeof v === "object") {
    var nm3 = txt(v.name || v.title || "");
    if (nm3) out.push({ name: nm3, id: (v.id != null) ? String(v.id) : "" });
  }
  return out;
}

// API 对象里的标签/演员字段（有才用，没有留空）。
function apiTaxFromInfo(info) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var actorKeys = ["actors", "actresses", "actress", "stars", "performers", "performer"];
  var tagKeys = ["tags", "tagNames", "tagList", "categories", "categoryNames", "genres", "labels"];
  var k, arr, q;
  for (k = 0; k < actorKeys.length; k++) {
    if (!info || info[actorKeys[k]] == null) continue;
    arr = namesFromValue(info[actorKeys[k]]);
    for (q = 0; q < arr.length; q++) {
      if (seenP[arr[q].name]) continue;
      seenP[arr[q].name] = 1;
      var aId = arr[q].id && /^[0-9]+$/.test(arr[q].id) ? arr[q].id : "";
      peoples.push({ id: aId ? ("actor:" + aId) : ("actor:" + arr[q].name), title: arr[q].name, name: arr[q].name, link: aId ? (SITE + "/actress/" + aId) : ("actor:" + arr[q].name), role: "演员" });
    }
  }
  for (k = 0; k < tagKeys.length; k++) {
    if (!info || info[tagKeys[k]] == null) continue;
    arr = namesFromValue(info[tagKeys[k]]);
    for (q = 0; q < arr.length; q++) {
      if (seenG[arr[q].name]) continue;
      seenG[arr[q].name] = 1;
      var gid = arr[q].id ? ("tagid:" + arr[q].id) : ("tag:" + arr[q].name);
      var gLink = arr[q].id ? (SITE + "/tag/" + arr[q].id + "/") : (SITE + "/search/?q=" + encodeURIComponent(arr[q].name));
      genreItems.push({ id: gid, title: arr[q].name, name: arr[q].name, link: gLink });
    }
  }
  return { peoples: peoples, genreItems: genreItems };
}

// API 详情 /api/v1/video/<id> 的 detail：actresses/tags 带数字 id，
// sameActressVideos/sameTagVideos/relatedVideos 与列表同形（videoCard 可用）。
function apiDetailTax(det) {
  var peoples = [];
  var genreItems = [];
  var related = [];
  var seenR = {};
  if (!det) return { peoples: peoples, genreItems: genreItems, relatedItems: related };
  var acts = det.actresses || [];
  for (var i = 0; i < acts.length; i++) {
    var a = acts[i] || {};
    var an = txt(a.nameZh || a.name || "");
    if (!an) continue;
    var aid = (a.id != null) ? String(a.id) : "";
    peoples.push({ id: aid ? ("actor:" + aid) : ("actor:" + an), title: an, name: an, link: aid ? (SITE + "/actress/" + aid) : ("actor:" + an), role: "演员" });
  }
  var tags = det.tags || [];
  for (var j = 0; j < tags.length; j++) {
    var tg = tags[j] || {};
    var tn = txt(tg.name || "");
    if (!tn) continue;
    var tid = (tg.id != null) ? String(tg.id) : "";
    genreItems.push({ id: tid ? ("tagid:" + tid) : ("tag:" + tn), title: tn, name: tn, link: tid ? (SITE + "/tag/" + tid + "/") : (SITE + "/search/?q=" + encodeURIComponent(tn)) });
  }
  var lists = [det.sameActressVideos, det.sameTagVideos, det.relatedVideos];
  for (var k = 0; k < lists.length; k++) {
    var arr = lists[k] || [];
    for (var q = 0; q < arr.length; q++) {
      var card = videoCard(arr[q]);
      if (card && !seenR[card.id]) { seenR[card.id] = 1; related.push(card); }
    }
    if (related.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems, relatedItems: related.slice(0, 20) };
}

// 收集页内全部 ld+json 块（BreadcrumbList 在前、VideoObject 在后，都要扫）。
function collectLd(html) {
  var found = [];
  if (!html) return found;
  var re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var raw = txt(m[1]);
    if (!raw) continue;
    try {
      var obj = JSON.parse(raw);
      if (Array.isArray(obj)) {
        for (var i = 0; i < obj.length; i++) { if (obj[i]) found.push(obj[i]); }
      } else if (obj) {
        found.push(obj);
      }
    } catch (e) { /* 跳过坏块 */ }
  }
  return found;
}

// 详情页一次取全：标题、封面、简介、签名 manifest。
function pageInfo(url) {
  return fetchPage(url).then(function (html) {
    var info = { title: "", cover: "", desc: "", manifest: "", peoples: [], genreItems: [] };
    if (!html) return info;
    var blocks = collectLd(html);
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.contentUrl && !info.manifest) info.manifest = fullUrl(b.contentUrl);
      if (b.name && !info.title) info.title = unescape(b.name);
      if (b.thumbnailUrl && !info.cover) info.cover = imgProxy(b.thumbnailUrl);
      if (b.description && !info.desc) info.desc = unescape(b.description);
    }
    // AVDB 样式：ld+json 的 actor/keywords + 页内标签链接，一并建成 peoples/genreItems。
    var seenP = {};
    var seenG = {};
    var ai, arr, q;
    for (var j = 0; j < blocks.length; j++) {
      var bb = blocks[j];
      if (bb.actor != null) {
        arr = namesFromValue(bb.actor);
        for (q = 0; q < arr.length; q++) {
          if (seenP[arr[q].name]) continue;
          seenP[arr[q].name] = 1;
          var aId2 = arr[q].id && /^[0-9]+$/.test(arr[q].id) ? arr[q].id : "";
          info.peoples.push({ id: aId2 ? ("actor:" + aId2) : ("actor:" + arr[q].name), title: arr[q].name, name: arr[q].name, link: aId2 ? (SITE + "/actress/" + aId2) : ("actor:" + arr[q].name), role: "演员" });
        }
      }
      if (bb.keywords != null) {
        arr = namesFromValue(bb.keywords);
        for (q = 0; q < arr.length; q++) {
          if (seenG[arr[q].name]) continue;
          seenG[arr[q].name] = 1;
          info.genreItems.push({ id: "tag:" + arr[q].name, title: arr[q].name, name: arr[q].name, link: SITE + "/search/?q=" + encodeURIComponent(arr[q].name) });
        }
      }
    }
    var taxH = extractTaxonomyFromHtml(html);
    for (ai = 0; ai < taxH.peoples.length; ai++) {
      if (seenP[taxH.peoples[ai].name]) continue;
      seenP[taxH.peoples[ai].name] = 1;
      info.peoples.push(taxH.peoples[ai]);
    }
    for (ai = 0; ai < taxH.genreItems.length; ai++) {
      if (seenG[taxH.genreItems[ai].title]) continue;
      seenG[taxH.genreItems[ai].title] = 1;
      info.genreItems.push(taxH.genreItems[ai]);
    }
    if (!info.title) {
      var tm = html.match(/<title>([^<]+)<\/title>/i);
      if (tm) info.title = unescape(tm[1]).replace(/\s*[-|].*$/, "").trim();
    }
    return info;
  });
}

async function loadDetail(link) {
  try {
    var rawObj = link;
    var raw = pickLink(link);
    if (!raw) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    var dispName = (rawObj && typeof rawObj === "object") ? txt(rawObj.title || rawObj.name || "") : "";
    // AVDB 样式：点按演员/分类 → 打开该演员/分类的全部影片。
    if (raw.indexOf("actor:") === 0 || raw.indexOf("tag:") === 0) {
      var tName = raw.slice(raw.indexOf(":") + 1);
      if (raw.indexOf("actor:") === 0 && /^[0-9]+$/.test(tName)) {
        var aWorks0 = await loadList({ zone: "actress", sub: tName, page: 1 });
        return taxonomyDetail(raw, "演员", dispName || tName, aWorks0);
      }
      var tWorks = await search({ keyword: tName, page: 1 });
      return taxonomyDetail(raw, raw.indexOf("actor:") === 0 ? "演员" : "分类", dispName || tName, tWorks);
    }
    if (raw.indexOf("tagid:") === 0) {
      var tId = raw.slice(6);
      var idWorks = await loadList({ zone: "tags", sub: tId, page: 1 });
      return taxonomyDetail(raw, "分类", dispName || tId, idWorks);
    }
    if (TAX_ACTRESS_RE.test(raw) || TAX_GENRE_RE.test(raw)) {
      var taxSlug = "";
      try { taxSlug = decodeURIComponent((raw.split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { taxSlug = (raw.split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || ""); }
      var numId = taxSlug.replace(/[^0-9]/g, "");
      if (TAX_GENRE_RE.test(raw) && !TAX_ACTRESS_RE.test(raw) && numId) {
        var gWorks = await loadList({ zone: "tags", sub: numId, page: 1 });
        return taxonomyDetail(raw, "分类", dispName || taxSlug, gWorks);
      }
      if (TAX_ACTRESS_RE.test(raw) && numId) {
        var aWorks2 = await loadList({ zone: "actress", sub: numId, page: 1 });
        return taxonomyDetail(raw, "演员", dispName || taxSlug, aWorks2);
      }
      var aWorks = await search({ keyword: taxSlug, page: 1 });
      return taxonomyDetail(raw, TAX_ACTRESS_RE.test(raw) ? "演员" : "分类", dispName || taxSlug, aWorks);
    }
    // 裸名点按：先按演员/标签搜（数字 id 不会走到这里）。
    if (raw.indexOf("/") < 0 && raw.indexOf("http") !== 0 && raw.indexOf("mv-") !== 0 && raw.indexOf("cm-") !== 0 && raw.indexOf("dr-") !== 0) {
      var bnWorks = await search({ keyword: raw, page: 1 });
      return taxonomyDetail(raw, "演员", raw, bnWorks);
    }
    var m;
    // 短剧：/api/v1/drama/{id} 取集数，集用懒解析 token（不存签名地址）。
    if ((m = raw.match(/^dr-(\d+)/))) {
      var did = m[1];
      var d = await fetchJson(SITE + "/api/v1/drama/" + did);
      var info = (d && d.data) || {};
      var title = unescape(info.title) || ("短剧 " + did);
      var cover = imgProxy(info.coverUrl || info.cover || "");
      var total = parseInt(info.totalEpisodes, 10) || 0;
      var epsArr = info.episodes || [];
      var count = total || epsArr.length;
      if (!count) return { id: raw, type: "url", title: title, description: "暂无剧集" };
      var eps = [];
      var epItems = [];
      var seasonEps = [];
      for (var i = 0; i < count; i++) {
        var n = i + 1;
        var ep = epsArr[i];
        var epTitle = (ep && ep.title) ? unescape(ep.title) : ("第" + n + "集");
        var token = raw + "@@ep-" + n;
        eps.push({ name: epTitle, link: token });
        seasonEps.push({ title: epTitle, episodeNumber: n });
        epItems.push({
          id: token,
          type: "url",
          title: epTitle,
          mediaType: "movie",
          posterPath: cover,
          link: token,
          episode: n,
          episodeNumber: n,
          seasonIndex: 1,
          seasonNumber: 1,
          playerType: "system"
        });
      }
      var drRet = {
        id: raw,
        type: "detail",
        title: title,
        name: title,
        description: unescape(info.description) || unescape(info.blurb) || "",
        mediaType: "movie",
        link: raw,
        coverUrl: cover,
        posterPath: cover,
        backdropPath: cover,
        playerType: "app",
        episodes: eps,
        seasons: [{ seasonNumber: 1, title: "短剧", name: "短剧", episodes: seasonEps }],
        episodeItems: epItems,
        childItems: epItems
      };
      // AVDB 样式：短剧 API 里有标签/演员字段就挂上（没有留空、不编造）。
      var drTax = apiTaxFromInfo(info);
      if (drTax.peoples.length) drRet.peoples = drTax.peoples;
      if (drTax.genreItems.length) drRet.genreItems = drTax.genreItems;
      return drRet;
    }
    // AV解说：详情页 JSON-LD 给标题与封面，播单由 loadResource 现取。
    if ((m = raw.match(/^cm-(\d+)/))) {
      var svid = m[1];
      var sv = await pageInfo(SITE + "/short-video/" + svid + "/");
      var svTitle = sv.title || ("AV解说 " + svid);
      if (sv.manifest) cacheManifest(raw, sv.manifest);
      var svEp = {
        id: raw + "@@play",
        type: "url",
        title: "播放",
        mediaType: "movie",
        posterPath: sv.cover,
        link: raw + "@@play",
        episode: 1,
        episodeNumber: 1,
        seasonIndex: 1,
        seasonNumber: 1,
        playerType: "system"
      };
      if (sv.manifest) svEp.videoUrl = sv.manifest;
      var svResult = {
        id: raw,
        type: "detail",
        title: svTitle,
        name: svTitle,
        description: sv.desc,
        mediaType: "movie",
        link: raw,
        coverUrl: sv.cover,
        posterPath: sv.cover,
        backdropPath: sv.cover,
        playerType: sv.manifest ? "system" : "app",
        episodes: [{ name: "播放", link: raw + "@@play" }],
        seasons: [{ seasonNumber: 1, title: "播放", name: "播放", episodes: [{ title: "播放", episodeNumber: 1 }] }],
        episodeItems: [svEp]
      };
      if (sv.manifest) svResult.videoUrl = sv.manifest;
      svResult.childItems = svResult.episodeItems;
      if (sv.peoples && sv.peoples.length) svResult.peoples = sv.peoples;
      if (sv.genreItems && sv.genreItems.length) svResult.genreItems = sv.genreItems;
      return svResult;
    }
    // 普通视频：详情只出一条“播放”懒解析线，播单由 loadResource 现取。
    if ((m = raw.match(/^mv-(\d+)/))) {
      var vid = m[1];
      var v = await pageInfo(SITE + "/videos/" + vid + "/");
      var vTitle = v.title || ("视频 " + vid);
      if (v.manifest) cacheManifest(raw, v.manifest);
      // 权威分类：API 详情的数字 id 演员/标签优先，HTML 扫到的同名项不再重复挂。
      var vPeoples = v.peoples || [];
      var vGenreItems = v.genreItems || [];
      var vRelated = [];
      try {
        var dj = await fetchJson(SITE + "/api/v1/video/" + vid);
        var ddet = (dj && dj.data && dj.data.detail) || (dj && dj.detail) || null;
        if (ddet && (ddet.actresses || ddet.tags)) {
          var at = apiDetailTax(ddet);
          if (at.peoples.length || at.genreItems.length) {
            // API 详情是权威分类（带数字 id）；HTML 全页扫会混入相关视频卡片的
            // vcard-tags（别的片的标签）与“更多”展开链接，故 API 有数据时只用 API 的。
            vPeoples = at.peoples;
            vGenreItems = at.genreItems;
            vRelated = at.relatedItems || [];
          }
        }
      } catch (e2) {}
      var vEp = {
        id: raw + "@@play",
        type: "url",
        title: "播放",
        mediaType: "movie",
        posterPath: v.cover,
        link: raw + "@@play",
        episode: 1,
        episodeNumber: 1,
        seasonIndex: 1,
        seasonNumber: 1,
        playerType: "system"
      };
      if (v.manifest) vEp.videoUrl = v.manifest;
      var vResult = {
        id: raw,
        type: "detail",
        title: vTitle,
        name: vTitle,
        description: v.desc,
        mediaType: "movie",
        link: raw,
        coverUrl: v.cover,
        posterPath: v.cover,
        backdropPath: v.cover,
        playerType: v.manifest ? "system" : "app",
        episodes: [{ name: "播放", link: raw + "@@play" }],
        seasons: [{ seasonNumber: 1, title: "播放", name: "播放", episodes: [{ title: "播放", episodeNumber: 1 }] }],
        episodeItems: [vEp]
      };
      if (v.manifest) vResult.videoUrl = v.manifest;
      vResult.childItems = vResult.episodeItems;
      // AVDB 样式：详情页演员/分类建成 peoples / genreItems；相似作品挂 relatedItems。
      if (vPeoples.length) vResult.peoples = vPeoples;
      if (vGenreItems.length) vResult.genreItems = vGenreItems;
      if (vRelated.length) vResult.relatedItems = vRelated;
      return vResult;
    }
    return { id: raw, type: "url", title: "未知链接", description: raw };
  } catch (e) {
    return { id: pickLink(link) || "err", type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}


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
    var suffix = ["bkskfhqdfas.icu"];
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
  var raw = "";
  try {
    if (typeof params === "string") params = { link: params };
    params = params || {};
    // 集内已带直链地址时直接回（详情直交的行点播即此路，不再现取）。
    if (params.item && params.item.videoUrl) {
      return [{ name: params.item.title || "播放", url: String(params.item.videoUrl), playerType: "system" }];
    }
    raw = txt(params.link || params.url || params.id || "");
    if (!raw && params.item) raw = txt(params.item.link || params.item.id || "");
    if (!raw) return [];
    var m;
    // 短剧集：现取 /api/v1/drama/{id}/episodes/{n}/play 的签名单集地址。
    if ((m = raw.match(/^dr-(\d+)@@ep-(\d+)/))) {
      var d = await fetchJson(SITE + "/api/v1/drama/" + m[1] + "/episodes/" + m[2] + "/play");
      var pd = (d && d.data) || d || {};
      var url = pd.playUrl || pd.url || pd.manifestUrl || "";
      if (url) {
        url = fullUrl(url);
        cacheManifest(raw, url);
        return [{ name: "第" + m[2] + "集", url: url, playerType: "system" }];
      }
      var cold = cachedManifest(raw);
      if (cold) return [{ name: "第" + m[2] + "集", url: cold, playerType: "system" }];
      return [];
    }
    // 视频 / AV解说：现取详情页 JSON-LD 的签名 manifest。
    if ((m = raw.match(/^(mv|cm)-(\d+)@@play/))) {
      var kind = m[1];
      var id = m[2];
      var pageUrl = kind === "cm" ? SITE + "/short-video/" + id + "/" : SITE + "/videos/" + id + "/";
      var info = await pageInfo(pageUrl);
      if (info.manifest) {
        cacheManifest(raw, info.manifest);
        return [{ name: "播放", url: info.manifest, playerType: "system" }];
      }
      var cm = cachedManifest(raw);
      if (cm) return [{ name: "播放", url: cm, playerType: "system" }];
      return [];
    }
    // 直链 manifest。
    if (/\.m3u8(\?|#|$)/i.test(raw)) {
      return [{ name: "播放", url: raw, playerType: "system" }];
    }
    return [];
  } catch (e) {
    // 永不抛错：异常时仍回详情时缓存的地址（若有），否则空。
    var cb = cachedManifest(raw);
    if (cb) return [{ name: "播放", url: cb, playerType: "system" }];
    return [];
  }
}
