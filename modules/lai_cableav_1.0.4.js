// CableAV for REX (lai_cableav v1.0.4)
// v1.0.4：站方改版重写——列表 /t/<分类>?page=N（article.post-item 卡片），
//   详情 /v/<id>，播放器 iframe /player?video=<m3u8 路径>，m3u8 直链（媒体播单）。
//   分类：最近更新/AV大全/中文字幕/无码破解/日本无码/日本有码/探花/国内片商/自拍流出/网红直播/OnlyFans + 女优索引。

WidgetMetadata = {
  id: "lai_cableav",
  title: "CableAV",
  description: "CableAV（cableav.video）：最近更新/AV大全/探花/国内片商/自拍流出/网红直播，m3u8 直链播放",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  site: "https://cableav.video",
  detailCacheDuration: 180,
  modules: [
    { title: "最近更新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "AV大全", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "AV大全" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "AV大全/中文字幕" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码破解", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "AV大全/无码破解" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "日本无码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "AV大全/日本无码" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "日本有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "AV大全/日本有码" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "探花", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "探花" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "国内片商", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "国内片商" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "自拍流出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "自拍流出" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "网红直播", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "网红直播" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "OnlyFans", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "OnlyFans" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女优", functionName: "loadList", cacheDuration: 3600, params: [ { name: "path", title: "分类", type: "constant", value: "actors" }, { name: "page", title: "页码", type: "page", value: "1" } ] }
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

var BASE = "https://cableav.video";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

function t(x) { return String(x == null ? "" : x).trim(); }
function clean(x) { return t(String(x || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ")); }
function stripTags(x) { return clean(String(x || "").replace(/<[^>]+>/g, " ")); }
function fixUrl(u) {
  u = t(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.charAt(0) === "/") return BASE + u;
  return BASE + "/" + u;
}
function encPath(p) { return String(p || "").split("/").map(function (x) { return encodeURIComponent(x); }).join("/"); }

async function fetchText(url, referer) {
  try {
    var res = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer || BASE + "/" }, timeout: 20000 });
    return res && res.data != null ? String(res.data) : "";
  } catch (e) { return ""; }
}

function card(id, title, pic, remarks) {
  var link = BASE + "/v/" + id;
  return {
    id: link,
    type: "url",
    title: title || id,
    posterPath: pic,
    coverUrl: pic,
    backdropPath: pic,
    link: link,
    description: remarks || "",
    mediaType: "movie"
  };
}

function parseCards(html) {
  var out = [];
  var seen = {};
  var blocks = String(html || "").split("post-item");
  for (var i = 1; i < blocks.length; i++) {
    var win = blocks[i].slice(0, 3000);
    var lm = win.match(/href="\/v\/(\d+)"[^>]*title="([^"]*)"/) || win.match(/href="\/v\/(\d+)"/);
    if (!lm) continue;
    var id = lm[1];
    if (seen[id]) continue;
    seen[id] = 1;
    var title = lm[2] ? clean(lm[2]) : "";
    if (!title) {
      var am = win.match(/<img[^>]+alt="([^"]*)"/);
      if (am) title = clean(am[1]);
    }
    var pic = "";
    var pm = win.match(/data-src="([^"]+)"/);
    if (pm) pic = fixUrl(pm[1]);
    var remarks = "";
    var rm = win.match(/category-item[^>]*>([^<]*)</);
    if (rm) remarks = clean(rm[1]);
    out.push(card(id, title || id, pic, remarks));
  }
  return out;
}

async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var direct = t(params.peopleId || params.genreId || "");
  if (direct) {
    var durl = direct.indexOf("http") === 0 ? direct : fixUrl(direct);
    if (/\/actors\//.test(durl)) durl += (page > 1 ? "?page=" + page : "");
    var dh = await fetchText(durl);
    var dl = parseCards(dh);
    return dl.length ? dl : [{ id: "empty", type: "url", title: "没有更多内容" }];
  }
  var path = t(params.path || "latest") || "latest";
  try {
    if (path === "actors") {
      if (page > 1) return [{ id: "empty", type: "url", title: "没有更多内容" }];
      var ah = await fetchText(BASE + "/actors");
      var out = [];
      var seen = {};
      var re = /href="\/actors\/([^"]+)"[^>]*>(?:\s*<[^>]+>)*\s*([^<]{0,30})/g;
      var m;
      while ((m = re.exec(ah)) !== null) {
        var name = "";
        try { name = decodeURIComponent(m[1]); } catch (e) { name = m[1]; }
        if (!name || seen[name]) continue;
        seen[name] = 1;
        var link = BASE + "/actors/" + m[1];
        out.push({ id: link, type: "url", title: name, posterPath: "", coverUrl: "", backdropPath: "", link: link, description: "", mediaType: "movie" });
      }
      return out.length ? out : [{ id: "empty", type: "url", title: "没有更多内容" }];
    }
    var url = BASE + "/t/" + encPath(path) + (page > 1 ? "?page=" + page : "");
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有更多内容" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50), description: String((e && e.message) || e) }];
  }
}

async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || params.title || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词搜索" }];
  try {
    var url = BASE + "/search?q=" + encodeURIComponent(wd) + (page > 1 ? "&page=" + page : "");
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50), description: String((e && e.message) || e) }];
  }
}

function extractCode(text) {
  var m = String(text || "").toUpperCase().match(/\b([A-Z]{2,6})-?(\d{3,5})\b/);
  return m ? m[1] + "-" + m[2] : "";
}

async function resolveVideo(id) {
  var durl = BASE + "/v/" + id;
  var html = await fetchText(durl);
  if (!html) return null;
  var im = html.match(/<iframe[^>]*src="\/player\?video=([^"&]+)/);
  if (!im) return null;
  var path = "";
  try { path = decodeURIComponent(im[1]); } catch (e) { path = im[1]; }
  if (!path) return null;
  return { url: fixUrl(path), html: html };
}

async function loadDetail(link) {
  var url = typeof link === "string" ? link : (link && (link.link || link.id || link.url)) || "";
  var inTitle = (link && typeof link === "object") ? String(link.title || link.name || "") : "";
  var idm = String(url).match(/\/v\/(\d+)/) || String(url).match(/^(\d+)$/);
  if (!idm) {
    // AVDB 回落：按番号/标题搜索
    var code = extractCode(url) || extractCode(inTitle);
    var kw = code || inTitle;
    if (kw) {
      var hits = await search({ keyword: kw, page: 1 });
      var hit = hits.filter(function (h) { return h.id && h.id !== "empty" && h.id !== "err" && h.id !== "tip"; })[0];
      if (hit) return loadDetail(hit.link);
    }
    return { id: url || "err", type: "url", title: inTitle || "链接无效" };
  }
  var id = idm[1];
  var durl = BASE + "/v/" + id;
  try {
    var r = await resolveVideo(id);
    if (!r) return { id: durl, type: "url", title: inTitle || id, description: "未找到播放地址" };
    var html = r.html;
    var title = inTitle;
    var tm = html.match(/<title>([^<]+)/);
    if (tm) title = clean(tm[1]);
    var pic = "";
    var og = html.match(/og:image" content="([^"]+)"/);
    if (og) pic = fixUrl(og[1]);
    var desc = "";
    var dm = html.match(/name="description" content="([^"]*)"/);
    if (dm) desc = clean(dm[1]);
    var related = parseCards(html).filter(function (c) { return c.link !== durl; }).slice(0, 12);
    var ep = { id: durl, type: "url", title: "播放", link: durl, videoUrl: r.url, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": durl } };
    var ret = {
      id: durl,
      type: "detail",
      title: title || id,
      link: durl,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      description: desc,
      videoUrl: r.url,
      playerType: "app",
      customHeaders: { "User-Agent": UA, "Referer": durl },
      episodes: [ep],
      episodeItems: [ep],
      seasons: [{ title: "播放", episodes: [ep] }]
    };
    if (related.length) ret.relatedItems = related;
    return ret;
  } catch (e) {
    return { id: durl, type: "url", title: inTitle || id, description: "请求错误: " + String((e && e.message) || e).slice(0, 60) };
  }
}

async function loadResource(params) {
  params = params || {};
  var link = t(params.link || params.id || params.url || "");
  var videoUrl = t(params.videoUrl || "");
  var title = t(params.title || params.name || "");
  try {
    var idm = link.match(/\/v\/(\d+)/);
    if (idm) {
      var r = await resolveVideo(idm[1]);
      if (r) return [{ name: "CableAV", url: r.url, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": BASE + "/v/" + idm[1] } }];
    }
    if (videoUrl && videoUrl.indexOf("cableav.video") >= 0 && /\.m3u8/.test(videoUrl)) {
      return [{ name: "CableAV", url: videoUrl, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": BASE + "/" } }];
    }
    // AVDB 回落：按番号现搜
    var code = extractCode(link) || extractCode(title);
    if (code) {
      var hits = await search({ keyword: code, page: 1 });
      for (var i = 0; i < hits.length; i++) {
        var h = hits[i];
        if (!h || !h.link || extractCode(h.title) !== code) continue;
        var hm = h.link.match(/\/v\/(\d+)/);
        if (!hm) continue;
        var rr = await resolveVideo(hm[1]);
        if (rr) return [{ name: "CableAV", url: rr.url, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": h.link } }];
      }
    }
    if (videoUrl && /\.m3u8/.test(videoUrl)) return [{ name: "CableAV", url: videoUrl, playerType: "app" }];
    return [];
  } catch (e) { return []; }
}
