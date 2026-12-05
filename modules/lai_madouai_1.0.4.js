// v1.0.2：AVDB 样式详情：分类小卡片 genreItems + 点按路由（D 组，只做分类）
// 麻豆AI for REX (lai_madouai v1.0.1)
// v1.0.1（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// 移植自 mira-cat 蜘蛛 madouai.js（只读蓝图），站 https://madouai.xyz/（备用 https://2048ai.xyz）。
// Vue SPA + JSON API：列表 /api/v1/videos、搜索 /api/v1/videos/search、详情 /api/v1/videos/{id}。
// 播放：.m3u8 相对路径走站方 m3u8 代理 /api/v1/m3u8/proxy?path=，.mp4 直接用原地址。
// 单档（清单无多码率变体），不编造清晰度。spg/ 前缀视频站方片源已死（分片全 403），
// 列表与详情一律过滤，不出播放按钮。封面一律加 size=medium（800x450 JPEG；
// 默认原图 PNG 2-5MB、GIF 9-16MB，手机上常超时空白）。

WidgetMetadata = {
  id: "lai_madouai",
  title: "麻豆AI",
  description: "麻豆AI：最近更新 + 23 子分类，JSON API，单档 m3u8/mp4（死片探活过滤）",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  site: "https://madouai.xyz",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] },
    { title: "最近更新", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "国产自拍", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:1" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "AV - 中文字幕", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:2" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "AV - 无码流出", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:8" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "反差母狗", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:21" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "每日更新", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:27" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "探花大神", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:4" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "91大神", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:7" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "麻豆x性吧联合原创", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:10" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "清纯少女", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:13" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "麻豆原创AI", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:6" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "破解偷拍", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:20" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "重口调教", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:14" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "黑料吃瓜", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:19" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "世界杯专栏", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:28" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "直播大秀", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:15" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "白虎嫩妹", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:22" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "麻豆传媒", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:9" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "网红主播", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:16" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "家庭乱伦", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:23" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "媚黑母狗", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:17" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "熟女偷情", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:24" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "白虎少女", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:18" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "网黄原创", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分区", type: "constant", value: "cat:25" }, { name: "page", title: "页码", type: "page", value: "1" }] }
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

var HOST = "https://madouai.xyz";
var HOST2 = "https://2048ai.xyz";
var API = "https://mdaiapi.2346dv1m.work";
var IMG_RELAY = "https://sese-worker.li768435813.workers.dev/img?u=";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

function t(v) {
  return String(v == null ? "" : v).trim();
}

function headers() {
  return {
    "User-Agent": UA,
    "Accept": "application/json, text/plain, */*",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Referer": HOST + "/media/"
  };
}

// JSON 取数：主域 -> 备用域（REX 的 res.data 可能是已解析对象，先守卫再解析）
async function apiGet(path) {
  var hosts = [API, HOST, HOST2];
  for (var i = 0; i < hosts.length; i++) {
    try {
      var res = await Widget.http.get(hosts[i] + path, { headers: headers() });
      if (!res || res.data == null) continue;
      if (typeof res.data === "object") return res.data;
      try { return JSON.parse(res.data); } catch (e) { continue; }
    } catch (e) { /* try next host */ }
  }
  return null;
}

// 封面地址：一律加 size=medium（800x450 JPEG；默认原图 PNG 2-5MB、GIF 9-16MB，手机常超时空白）
function coverUrl(u) {
  u = t(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) {
    if (/ymkizv84\.work/i.test(u)) return IMG_RELAY + encodeURIComponent(u);
    return u;
  }
  var url;
  if (u.indexOf("/api/v1/image/proxy") === 0) url = HOST + u;
  else if (u.charAt(0) === "/") url = HOST + "/api/v1/image/proxy?path=" + encodeURIComponent(u.slice(1));
  else url = HOST + "/api/v1/image/proxy?path=" + encodeURIComponent(u);
  if (url.indexOf("size=") === -1) url += "&size=medium";
  return url;
}

// 站方存储丢了一批旧片：代理清单 502 与资源池分片 403 一一对应（2026-12-06 抽样全对上），
// 死片站方自己也播不了。探活：代理清单 Range 探针回 #EXT = 可播（结果缓存 10 分钟）。
var DECODE = "https://gwbe.jw5cqzrc.work/api/resource-pool/m3u8/decode/by/path";
var probeCache = {};
function m3u8Path(videoUrl) {
  return t(videoUrl).replace(/^https?:\/\/[^/]+\//i, "").replace(/^\/+/, "");
}
async function probePlayable(videoUrl) {
  var vu = t(videoUrl);
  if (!vu) return false;
  if (!/\.m3u8(\?|$)/i.test(vu)) return true; // mp4 等直链不探
  var hit = probeCache[vu];
  if (hit && Date.now() - hit.at < 600000) return hit.ok;
  var p = m3u8Path(vu).split("?")[0];
  var ok = false;
  try {
    var hdrs = headers();
    hdrs["Range"] = "bytes=0-2047";
    var res = await Widget.http.get(API + "/api/v1/m3u8/proxy?path=" + encodeURIComponent(p), { headers: hdrs, timeout: 8000 });
    var body = res && typeof res.data === "string" ? res.data : "";
    ok = body.indexOf("#EXT") >= 0;
  } catch (e) { ok = false; }
  probeCache[vu] = { ok: ok, at: Date.now() };
  return ok;
}
async function probeBatch(items) {
  var out = [];
  for (var i = 0; i < items.length; i++) out.push(false);
  for (var b = 0; b < items.length; b += 8) {
    var slice = items.slice(b, b + 8);
    var res = await Promise.all(slice.map(function (it) { return probePlayable(it && it.videoUrl).catch(function () { return false; }); }));
    for (var j = 0; j < res.length; j++) out[b + j] = res[j];
  }
  return out;
}

// 播放地址（照站方前端 videoPlayback.js）：jpd/jpg 及相对路径走资源池解码；
// short-drama-preview 走 mdaiapi 代理；其余绝对地址走 mdaiapi 代理；.mp4 用原地址
function playUrl(videoUrl) {
  videoUrl = t(videoUrl);
  if (!videoUrl) return "";
  if (/\.m3u8(\?|$)/i.test(videoUrl)) {
    var p = m3u8Path(videoUrl);
    var bare = p.split("?")[0];
    if (bare.indexOf("short-drama-preview/") === 0) return API + "/api/v1/m3u8/proxy?path=" + encodeURIComponent(p);
    if (/^(jpd|jpg)\//i.test(bare) || !/^https?:\/\//i.test(videoUrl)) return DECODE + "?path=" + encodeURIComponent(bare);
    return API + "/api/v1/m3u8/proxy?path=" + encodeURIComponent(p);
  }
  if (/^https?:\/\//i.test(videoUrl)) return videoUrl;
  if (videoUrl.charAt(0) === "/") return HOST + videoUrl;
  return HOST + "/" + videoUrl;
}

function fmtDur(sec) {
  sec = parseInt(sec, 10);
  if (!sec || sec <= 0) return "";
  var h = Math.floor(sec / 3600);
  var m = Math.floor((sec % 3600) / 60);
  var s = sec % 60;
  var ss = s < 10 ? "0" + s : String(s);
  if (h > 0) return h + ":" + (m < 10 ? "0" + m : m) + ":" + ss;
  return m + ":" + ss;
}

function toCard(it) {
  if (!it || it.id == null) return null;
  var dur = fmtDur(it.durationSec);
  var remarks = [dur, it.categoryName].filter(Boolean).join(" · ");
  return {
    id: String(it.id),
    type: "url",
    title: t(it.title) || ("视频 " + it.id),
    posterPath: coverUrl(it.coverUrl),
    coverUrl: coverUrl(it.coverUrl),
    backdropPath: coverUrl(it.coverUrl),
    link: String(it.id),
    description: remarks,
    mediaType: "movie"
  };
}

function parseListData(json) {
  if (!json) return { items: [], total: 0, totalPages: 1 };
  var data = json.data || json;
  var items = Array.isArray(data.items) ? data.items : (Array.isArray(data) ? data : []);
  var total = parseInt(data.total, 10) || items.length;
  var totalPages = parseInt(data.totalPages, 10) || 1;
  return { items: items, total: total, totalPages: totalPages };
}

function emptyItem(msg) {
  return [{ id: "empty", type: "url", title: msg || "没有找到相关内容" }];
}

async function loadList(params) {
  params = params || {};
  var zone = t(params.zone || params.path || params.cat || "latest");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var size = 30;
  var path;
  if (zone === "latest" || zone === "" || zone === "home") {
    path = "/api/v1/videos?page=" + page + "&size=" + size;
  } else if (zone.indexOf("cat:") === 0) {
    path = "/api/v1/videos?categoryId=" + encodeURIComponent(zone.slice(4)) + "&page=" + page + "&size=" + size;
  } else {
    path = "/api/v1/videos?categoryId=" + encodeURIComponent(zone) + "&page=" + page + "&size=" + size;
  }
  try {
    var json = await apiGet(path);
    var res = parseListData(json);
    var okFlags = await probeBatch(res.items);
    var list = [];
    for (var i = 0; i < res.items.length; i++) {
      if (!okFlags[i]) continue; // 站方死片不进列表
      var v = toCard(res.items[i]);
      if (v) list.push(v);
    }
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return emptyItem("请输入关键词");
  try {
    var json = await apiGet("/api/v1/videos/search?q=" + encodeURIComponent(wd) + "&page=" + page + "&size=30");
    var res = parseListData(json);
    var okFlags = await probeBatch(res.items);
    var list = [];
    for (var i = 0; i < res.items.length; i++) {
      if (!okFlags[i]) continue; // 站方死片不进列表
      var v = toCard(res.items[i]);
      if (v) list.push(v);
    }
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || "");
  return String(x);
}

// 分类名 → 分类 id（与本文件 WidgetMetadata 里的分区表一致）。
var MADOUAI_CAT_BY_NAME = { "国产自拍": "1", "AV - 中文字幕": "2", "AV - 无码流出": "8", "反差母狗": "21", "每日更新": "27", "探花大神": "4", "91大神": "7", "麻豆x性吧联合原创": "10", "清纯少女": "13", "麻豆原创AI": "6", "破解偷拍": "20", "重口调教": "14", "黑料吃瓜": "19", "世界杯专栏": "28", "直播大秀": "15", "白虎嫩妹": "22", "麻豆传媒": "9", "网红主播": "16", "家庭乱伦": "23", "媚黑母狗": "17", "熟女偷情": "24", "白虎少女": "18", "网黄原创": "25" };
function madouaiGenreItems(it) {
  var out = [];
  if (!it) return out;
  var cid = it.categoryId != null ? String(it.categoryId) : "";
  var cname = t(it.categoryName || "");
  if (cid) {
    out.push({ id: "cat:" + cid, title: cname || ("分类 " + cid) });
    return out;
  }
  if (cname && MADOUAI_CAT_BY_NAME[cname]) {
    out.push({ id: "cat:" + MADOUAI_CAT_BY_NAME[cname], title: cname });
    return out;
  }
  if (cname) out.push({ id: "tag:" + cname, title: cname });
  return out;
}

async function loadDetail(link) {
  try {
    var raw = unwrapLink(link);
    // AVDB 样式：点按分类小卡片 → 该分类的全部影片（cat:<id> 走 loadList，tag:<名> 走搜索）。
    if (raw && raw.indexOf("cat:") === 0) {
      var catWorks = [];
      try { catWorks = await loadList({ zone: raw, page: 1 }); } catch (e) { catWorks = []; }
      if (!Array.isArray(catWorks)) catWorks = [];
      var catReal = catWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty"; });
      return {
        id: raw,
        type: "detail",
        mediaType: "movie",
        title: raw.slice(4),
        link: raw,
        description: "分类 · 共 " + catReal.length + " 部作品",
        videoUrl: "",
        childItems: [],
        relatedItems: catReal.length ? catReal : catWorks
      };
    }
    if (raw && raw.indexOf("tag:") === 0) {
      var tagName = raw.slice(4);
      var tagWorks = [];
      try { tagWorks = await search({ keyword: tagName, page: 1 }); } catch (e) { tagWorks = []; }
      if (!Array.isArray(tagWorks)) tagWorks = [];
      var tagReal = tagWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty"; });
      return {
        id: raw,
        type: "detail",
        mediaType: "movie",
        title: tagName,
        link: raw,
        description: "分类 · 共 " + tagReal.length + " 部作品",
        videoUrl: "",
        childItems: [],
        relatedItems: tagReal.length ? tagReal : tagWorks
      };
    }
    var m = String(raw || "").match(/(\d+)/);
    var vid = m ? m[1] : "";
    if (!vid) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    var json = await apiGet("/api/v1/videos/" + vid);
    var it = json ? (json.data || json) : null;
    if (!it || it.id == null) return { id: vid, type: "url", title: "详情获取失败", description: "无此内容" };
    var title = t(it.title) || ("视频 " + it.id);
    var pic = coverUrl(it.coverUrl);
    var remarks = [fmtDur(it.durationSec), it.categoryName].filter(Boolean).join(" · ");
    // 站方死片（探活不过）：不给播放地址，避免点开无限转圈；备注明示
    if (!(await probePlayable(it.videoUrl))) {
      var earlyRet = {
        id: String(it.id),
        type: "detail",
        title: title,
        name: title,
        description: t(it.description) || "片源失效",
        mediaType: "movie",
        link: String(it.id),
        coverUrl: pic,
        posterPath: pic,
        backdropPath: pic,
        playerType: "app"
      };
      var earlyGenres = madouaiGenreItems(it);
      if (earlyGenres.length) earlyRet.genreItems = earlyGenres;
      return earlyRet;
    }
    var url = playUrl(it.videoUrl);
    var result = {
      id: String(it.id),
      type: "detail",
      title: title,
      name: title,
      description: t(it.description) || remarks,
      mediaType: "movie",
      link: String(it.id),
      coverUrl: pic,
      posterPath: pic,
      backdropPath: pic,
      playerType: "app"
    };
    if (url) {
      var ep = { name: "播放", link: String(it.id) };
      result.episodes = [ep];
      result.seasons = [{ seasonNumber: 1, title: "播放", name: "播放", episodes: [{ title: "播放", videoUrl: url, episodeNumber: 1 }] }];
      result.episodeItems = [{
        id: String(it.id),
        type: "url",
        title: "播放",
        mediaType: "movie",
        posterPath: pic,
        videoUrl: url,
        link: String(it.id),
        episode: 1,
        episodeNumber: 1,
        seasonIndex: 1,
        seasonNumber: 1,
        playerType: "system",
        customHeaders: { "User-Agent": UA, "Referer": HOST + "/media/" }
      }];
      result.childItems = result.episodeItems;
      result.videoUrl = url;
    }
    var mainGenres = madouaiGenreItems(it);
    if (mainGenres.length) result.genreItems = mainGenres;
    return result;
  } catch (e) {
    return { id: unwrapLink(link) || "err", type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

async function loadResource(params) {
  if (typeof params === "string") params = { link: params };
  params = params || {};
  var raw = t(params.link || params.url || params.id || "");
  if (!raw && params.item) raw = t(params.item.link || params.item.id || "");
  if (!raw) return [];
  // 直链 m3u8/mp4
  if (/^https?:\/\//i.test(raw) && (/\.(m3u8|mp4)(\?|#|$)/i.test(raw))) {
    return [{ name: "播放", url: raw, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/media/" } }];
  }
  // 数字 id -> 详情取首集
  try {
    var det = await loadDetail(raw);
    var eps = det && det.episodeItems;
    if (eps && eps.length && eps[0].videoUrl) {
      return [{ name: "播放", url: eps[0].videoUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/media/" } }];
    }
  } catch (e) { /* fall through */ }
  return [];
}
