// XOJAV for REX（xojav.tv，KVS 模板站，精選亞洲素人成人影片）
// 结构（2026-12-04 实测）：
//   列表卡片 .item.card-video：a[href*="/videos/"] 取 slug；img[data-src] 是封面
//     （320_180.jpg；src 是占位图，勿用）；img[alt] 是标题；figcaption 是时长。
//   详情 /videos/<slug>/：og:title/og:image/og:description、video:actor（女优名）、
//     分类与标签链接、<time> 日期、觀看数；播放地址在 <script> var stream = '<m3u8>'。
//   m3u8 是单档媒体播单（无多分辨率，故不设分辨率选择）；直链须带 Referer
//     （无 Referer 回 403，有 Referer 回 200 真播单）；token 有效期约 2 小时，
//     每次取详情页现铸新 token。loadDetail 直接给真 m3u8（集带 videoUrl），
//     loadResource 只作回落（重走 loadDetail 再铸一次）。
//   翻页是 AJAX（KVS get_block）：
//     <页>?mode=async&function=get_block&block_id=<bid>&sort_by=<sort>&from=<页>
//     第 1 页直接取原地址；第 2 页起走 AJAX。/categories/jav/2、/tags/big-tits/2
//     这类直链路由不存在（404），勿用。
//   分类 14 个（/categories/<slug>/）；另有 最新/热门/近期最佳三个列表页
//     （/latest-updates、/hot、/stars，stars 是按星级排的视频列表，不是女优索引——
//     站方无女优索引页，女优只在详情页 video:actor 给名，点女优走站内搜索）。
//   标签 110 个（/tags/<slug>/），標籤模块列出全部标签卡，点按出该标签全部影片。
//   有番号（slug 即番号，如 ssni-695、FC2PPV4067240），详情带字幕聚合说明；
//   REX 不跑字幕芯（字幕走猫源 play 的 subs 键），此处只给可播地址。
// AVDB 样式详情：peoples（女优，点按走搜索）/ genreItems（分类+标签，点按出
//   该分类/标签全部内容）/ backdropPaths（封面+剧照）/ relatedItems（相关影片），
//   全覆盖派发：loadDetail、loadList（peopleId/genreId）、search（名字）三路
//   都接住并返回该实体的真片单；peoples/genreItems 的 id 与 link 均为完整页 URL。

WidgetMetadata = {
  id: "lai_xojav",
  title: "XOJAV",
  description: "XOJAV（xojav.tv）：最新、热门、近期最佳、14 分类与 110 标签，详情带女优/分类/标签点按，单档 HLS 直播",
  author: "lai",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  site: "https://xojav.tv",
  detailCacheDuration: 120,
  modules: [
    {
      title: "搜寻",
      functionName: "search",
      cacheDuration: 60,
      params: [
        { name: "keyword", title: "关键词/番号", type: "input", value: "" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "最新",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "latest" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "热门",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "hot" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "近期最佳",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "stars" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "中文字幕",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "chinese-subtitle" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "無碼解放",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "uncensored" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "台灣AV",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "taiwan-av" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "日本AV",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "jav" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "制服誘惑",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "uniform" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "角色劇情",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "roleplay" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "絲襪",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "pantyhose" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "直接開啪",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "sex-only" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "主奴調教",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "bdsm" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "多P群交",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "groupsex" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "進犯",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "intrusion" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "男友視角",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "pov" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "流出",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "hixxen-cam" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "女同歡愉",
      functionName: "loadList",
      cacheDuration: 120,
      params: [
        { name: "path", title: "列表", type: "constant", value: "lesbian" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "標籤",
      functionName: "loadTagIndex",
      cacheDuration: 300,
      params: [
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    }
  ]
};

var BASE = "https://xojav.tv";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

// 分类路由：path + AJAX block_id + sort
var CAT_ROUTE = {
  latest: { path: "/latest-updates", bid: "list_videos_latest_videos_list", sort: "release_at" },
  hot: { path: "/hot", bid: "list_videos_common_videos_list", sort: "views" },
  stars: { path: "/stars", bid: "list_videos_common_videos_list", sort: "stars" }
};
var CAT_SLUGS = ["chinese-subtitle", "uncensored", "taiwan-av", "jav", "uniform", "roleplay", "pantyhose", "sex-only", "bdsm", "groupsex", "intrusion", "pov", "hixxen-cam", "lesbian"];
for (var ci = 0; ci < CAT_SLUGS.length; ci++) {
  CAT_ROUTE[CAT_SLUGS[ci]] = { path: "/categories/" + CAT_SLUGS[ci], bid: "list_videos_common_videos_list", sort: "release_at" };
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Referer": referer || BASE + "/",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9"
  };
}

function stripTags(s) {
  return String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

function isChallenge(body) {
  var b = String(body || "");
  return /Attention Required|Just a moment|cf-challenge|cf-browser-verification/i.test(b) && b.length < 20000;
}

async function fetchText(url) {
  var res = await Widget.http.get(url, { headers: pageHeaders(BASE + "/") });
  var body = res && res.data != null ? String(res.data) : "";
  if (!body) throw new Error("空回应");
  if (isChallenge(body)) throw new Error("被 Cloudflare 拦截，请稍后重试");
  return body;
}

function absLink(href) {
  var s = String(href || "").split("#")[0];
  if (/^https?:\/\//i.test(s)) return s;
  if (s.charAt(0) === "/") return BASE + s;
  return BASE + "/" + s;
}

function tailOf(href) {
  var s = String(href || "").split("#")[0].split("?")[0].replace(/\/+$/, "");
  var parts = s.split("/");
  return parts[parts.length - 1] || "";
}

// 入参摊平：App 可能把集对象直接传给 loadDetail/loadResource，先取其
// link/id/url/videoUrl 字符串再解析。
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return v;
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return v.link;
    if (typeof v.videoUrl === "string" && v.videoUrl) return v.videoUrl;
    if (typeof v.id === "string" && v.id) return v.id;
    if (typeof v.url === "string" && v.url) return v.url;
    if (v.item) { v = v.item; depth++; continue; }
    return "";
  }
  return "";
}

// 列表卡片解析（.item.card-video）
function parseList(html) {
  var out = [];
  var seen = {};
  var $ = Widget.html.load(html || "");
  $(".item.card-video").each(function () {
    var $el = $(this);
    var $a = $el.find('a[href*="/videos/"]').first();
    var href = $a.attr("href") || "";
    var m = href.match(/\/videos\/([A-Za-z0-9\-]+)/);
    var slug = m ? m[1] : "";
    if (!slug || seen[slug]) return;
    seen[slug] = 1;
    var $img = $el.find("img").first();
    var cover = $img.attr("data-src") || "";
    if (!cover || /video-placeholder\.png/i.test(cover)) cover = $img.attr("src") || "";
    if (/video-placeholder\.png/i.test(cover)) cover = "";
    var title = stripTags($img.attr("alt")) || stripTags($el.find("a").last().text());
    var dur = stripTags($el.find("figcaption.card-video__duration").text());
    var link = BASE + "/videos/" + slug;
    out.push({
      id: link,
      type: "url",
      title: title || slug,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      link: link,
      description: dur ? ("时长 " + dur) : "",
      mediaType: "movie"
    });
  });
  return out;
}

function listUrlFor(route, page) {
  var url = BASE + route.path;
  if (page > 1) {
    url += "?mode=async&function=get_block&block_id=" + route.bid + "&sort_by=" + route.sort + "&from=" + page;
  }
  return url;
}

async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  // 点按演员：peopleId 是女优名，走搜索
  if (params.peopleId) {
    return search({ keyword: String(params.peopleId), page: page });
  }
  // 点按分类/标签：genreId 是完整页 URL 或 slug
  if (params.genreId) {
    var g = String(params.genreId);
    if (/^https?:\/\//i.test(g)) return loadDetail(g);
    if (g.indexOf("/tags/") === 0 || /^[a-z0-9\-]+$/.test(g)) {
      var gp = g.indexOf("/tags/") === 0 ? g : (CAT_ROUTE[g] ? CAT_ROUTE[g].path : "/tags/" + g);
      var gr = { path: gp, bid: "list_videos_common_videos_list", sort: "release_at" };
      try {
        var gh = await fetchText(listUrlFor(gr, page));
        var gl = parseList(gh);
        if (!gl.length) return [{ id: "empty", type: "url", title: "没有更多内容" }];
        return gl;
      } catch (e) {
        return [{ id: "err", type: "url", title: "载入失败", description: String((e && e.message) || e) }];
      }
    }
  }
  var path = String(params.path || "latest").replace(/^\/+/, "");
  var route = CAT_ROUTE[path];
  if (!route) route = CAT_ROUTE.latest;
  try {
    var html = await fetchText(listUrlFor(route, page));
    var list = parseList(html);
    if (!list.length) return [{ id: "empty", type: "url", title: "没有更多内容" }];
    return list;
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败", description: String((e && e.message) || e) }];
  }
}

// 標籤索引：/tags 列出全部 110 个标签卡（分页 slice 60/页）
var tagCache = null;
async function loadTagIndex(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  if (!tagCache) {
    try {
      var html = await fetchText(BASE + "/tags");
      var $ = Widget.html.load(html);
      var arr = [];
      var seen = {};
      $('a[href*="/tags/"]').each(function () {
        var href = $(this).attr("href") || "";
        var m = href.match(/\/tags\/([a-z0-9\-]+)/);
        var slug = m ? m[1] : "";
        var name = stripTags($(this).text());
        if (!slug || !name || seen[slug]) return;
        seen[slug] = 1;
        arr.push({ slug: slug, name: name });
      });
      if (arr.length >= 20) tagCache = arr;
    } catch (e) { tagCache = null; }
  }
  if (!tagCache || !tagCache.length) {
    return [{ id: "err", type: "url", title: "标签列表载入失败" }];
  }
  var per = 60;
  var start = (page - 1) * per;
  var slice = tagCache.slice(start, start + per);
  var out = [];
  for (var i = 0; i < slice.length; i++) {
    var t = slice[i];
    var link = BASE + "/tags/" + t.slug + "/";
    out.push({
      id: "tag:" + t.slug,
      type: "url",
      title: t.name,
      posterPath: "",
      coverUrl: "",
      backdropPath: "",
      link: link,
      description: "標籤 · " + t.name,
      mediaType: "movie"
    });
  }
  if (!out.length) return [{ id: "empty", type: "url", title: "没有更多内容" }];
  return out;
}

function metaOf(html, prop) {
  var m = String(html || "").match(new RegExp('property="' + prop + '"[^>]*content="([^"]*)"', "i")) ||
    String(html || "").match(new RegExp('content="([^"]*)"[^>]*property="' + prop + '"', "i"));
  return m ? stripTags(m[1]) : "";
}

// 详情页 HTML 里扫演员/分类/标签链接，建成 peoples / genreItems
function extractTaxonomy(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var actor = metaOf(html, "video:actor");
  if (actor) {
    var searchLink = BASE + "/search/" + encodeURIComponent(actor) + "/";
    peoples.push({ id: actor, title: actor, name: actor, link: searchLink, role: "演员" });
    seenP[actor] = 1;
  }
  var $ = Widget.html.load(html || "");
  $('a[href*="/categories/"]').each(function () {
    var href = $(this).attr("href") || "";
    var m = href.match(/\/categories\/([a-z0-9\-]+)/);
    var name = stripTags($(this).text());
    if (!m || !name || seenG[m[1]]) return;
    seenG[m[1]] = 1;
    var abs = absLink(href);
    genreItems.push({ id: abs, title: name, link: abs });
  });
  $('a[href*="/tags/"]').each(function () {
    var href = $(this).attr("href") || "";
    var m = href.match(/\/tags\/([a-z0-9\-]+)/);
    var name = stripTags($(this).text());
    if (!m || !name || seenG["tag:" + m[1]]) return;
    seenG["tag:" + m[1]] = 1;
    var abs = absLink(href);
    genreItems.push({ id: abs, title: name, link: abs });
  });
  return { peoples: peoples, genreItems: genreItems };
}

function extractStream(html) {
  var m = String(html || "").match(/var\s+stream\s*=\s*'([^']+\.m3u8[^']*)'/);
  return m ? m[1] : "";
}

async function loadDetail(link) {
  try {
    var url = unwrapLink(link);
    if (!url) return { id: "err", type: "url", title: "链接为空" };
    url = absLink(url);
    // AVDB 样式：点按分类/标签/搜索 → 打开该实体的全部影片（relatedItems）。
    if (/\/categories\/[a-z0-9\-]+\/?$/i.test(url) || /\/tags\/[a-z0-9\-]+\/?$/i.test(url) || /\/search\/[^\/]+\/?$/i.test(url)) {
      var works = [];
      var title = tailOf(url) || "分类";
      try {
        if (/\/search\//i.test(url)) {
          var kw = decodeURIComponent(tailOf(url));
          works = await search({ keyword: kw, page: 1 });
        } else {
          var isTag = /\/tags\//i.test(url);
          var slug = tailOf(url);
          var route = isTag
            ? { path: "/tags/" + slug, bid: "list_videos_common_videos_list", sort: "release_at" }
            : CAT_ROUTE[slug] || { path: "/categories/" + slug, bid: "list_videos_common_videos_list", sort: "release_at" };
          var wh = await fetchText(listUrlFor(route, 1));
          works = parseList(wh);
        }
      } catch (e) { works = []; }
      var realWorks = [];
      for (var wi = 0; wi < works.length; wi++) {
        if (works[wi] && works[wi].id !== "err" && works[wi].id !== "err_cf" && works[wi].id !== "empty") realWorks.push(works[wi]);
      }
      return {
        id: url,
        type: "detail",
        mediaType: "movie",
        title: title,
        link: url,
        description: "共 " + realWorks.length + " 部作品",
        videoUrl: "",
        childItems: [],
        relatedItems: realWorks.length ? realWorks : works
      };
    }
    // 影片详情
    var html = await fetchText(url);
    var title = metaOf(html, "og:title") || metaOf(html, "og:description");
    if (!title) {
      var tm = html.match(/<title[^>]*>([^<]+)/i);
      title = tm ? stripTags(tm[1]).replace(/\s*[|—–-].*$/, "").trim() : "XOJAV";
    }
    var cover = metaOf(html, "og:image");
    var content = metaOf(html, "og:description");
    var actor = metaOf(html, "video:actor");
    var stream = extractStream(html);
    if (!stream) {
      return { id: url, type: "url", title: title || "解析失败", description: "未找到播放地址" };
    }
    // 相关影片：详情页内其他 /videos/ 链接
    var related = [];
    var rseen = {};
    var rre = /href="(https?:\/\/[^"']*\/videos\/[A-Za-z0-9\-]+[^"']*)"/g;
    var rm;
    while ((rm = rre.exec(html)) !== null) {
      var rlink = rm[1].split("?")[0].split("#")[0];
      var rslug = tailOf(rlink);
      if (!rslug || rlink === url || rseen[rslug]) continue;
      rseen[rslug] = 1;
      related.push({ id: rlink, type: "url", title: rslug, link: rlink, mediaType: "movie" });
      if (related.length >= 24) break;
    }
    var ep = {
      id: stream,
      type: "url",
      title: "正片",
      name: "正片",
      mediaType: "movie",
      seasonNumber: 1,
      episodeNumber: 1,
      videoUrl: stream,
      link: url,
      posterPath: cover,
      coverUrl: cover,
      playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": BASE + "/" }
    };
    var ret = {
      id: url,
      type: "detail",
      title: title,
      link: url,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      backdropPaths: cover ? [cover] : [],
      videoUrl: stream,
      playerType: "system",
      description: content || "",
      episodes: [{ name: "正片", link: stream }],
      seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: [{ title: "正片", videoUrl: stream, episodeNumber: 1 }] }],
      episodeItems: [ep],
      childItems: [ep],
      relatedItems: related,
      customHeaders: { "User-Agent": UA, "Referer": BASE + "/" }
    };
    if (actor) ret.actor = actor;
    var tax = extractTaxonomy(html);
    if (tax.peoples.length) ret.peoples = tax.peoples;
    if (tax.genreItems.length) ret.genreItems = tax.genreItems;
    return ret;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// 播放：集对象（videoUrl 即 m3u8 直链）直接播；详情链接则重走 loadDetail 再铸一次。
async function loadResource(params) {
  try {
    var raw = unwrapLink(params);
    if (!raw) return { url: "", parse: 0 };
    if (/\.m3u8(\?|$)/i.test(raw)) {
      return { url: raw, parse: 0, headers: { "User-Agent": UA, "Referer": BASE + "/" } };
    }
    var d = await loadDetail(raw);
    if (d && d.videoUrl) {
      return { url: d.videoUrl, parse: 0, headers: { "User-Agent": UA, "Referer": BASE + "/" } };
    }
    if (d && d.episodeItems && d.episodeItems.length && d.episodeItems[0].videoUrl) {
      return { url: d.episodeItems[0].videoUrl, parse: 0, headers: { "User-Agent": UA, "Referer": BASE + "/" } };
    }
    return { url: "", parse: 0 };
  } catch (e) {
    return { url: "", parse: 0 };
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
  var keyword = pickKeyword(params);
  var page = parseInt(params.page, 10) || 1;
  if (!keyword) {
    return [{ id: "tip", type: "url", title: "输入关键词或番号后搜寻，例如 SSNI-695" }];
  }
  var url = BASE + "/search/" + encodeURIComponent(keyword) + "/";
  if (page > 1) {
    url += "?mode=async&function=get_block&block_id=list_videos_common_videos_list&sort_by=release_at&from=" + page;
  }
  try {
    var html = await fetchText(url);
    var list = parseList(html);
    if (!list.length) return [{ id: "empty", type: "url", title: "没有更多内容" }];
    return list;
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败", description: String((e && e.message) || e) }];
  }
}
