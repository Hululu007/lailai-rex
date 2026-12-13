// v1.2.1：修点按不对内容——根因是 loadDetail 没有 unwrapLink，App 传卡片对象进来会变 "[object Object]"，分类页分支走不到；补全覆盖派发（loadList 接 peopleId/genreId、loadDetail 接裸名），genreItems 补 link。分类页解析本身已验真（演员页 64 条与 JSON-LD ItemList 全对上）。
// Rex 模块：Perverzija Tube（tube.perverzija.com）
// 列表 / 分类 / 搜索 / 详情 / 播放。
// 播放链路：详情页 iframe -> xtremestream 播放器页取 vt -> proto_api castsign 取 ct
//          -> op=castmaster 生成标准 HLS（EXT-X-KEY + castseg 分片，原生播放器可直接解密播放）
var SITE = "https://tube.perverzija.com";
var XS = "https://perv.xtremestream.xyz";
var UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

WidgetMetadata = {
  id: "lai_perverzija",
  title: "Perverzija Tube",
  description: "tube.perverzija.com 列表、片商、标签、搜索与 XtremeStream 播放源",
  author: "Tiamo",
  version: "1.2.8",
  requiredVersion: "0.0.1",
  detailCacheDuration: 30,
  search: {
    title: "Perverzija 搜索",
    functionName: "searchVideos",
    params: [
      { name: "keyword", title: "关键词 / 演员 / 片商", type: "input" },
      { name: "page", title: "页码", type: "page" },
    ],
  },
  modules: [
    {
      id: "loadResource",
      title: "Perverzija 画质线路",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: [],
    },
    {
      id: "user.perverzija.search",
      title: "搜索",
      description: "关键词 / 演员 / 片商搜索",
      requiresWebView: false,
      cacheDuration: 60,
      functionName: "searchVideos",
      params: [
        { name: "keyword", title: "关键词 / 演员 / 片商", type: "input", value: "" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.latest",
      title: "最新",
      description: "按发布时间排序",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/?orderby=date" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.popular",
      title: "最多播放",
      description: "按播放量排序",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/?orderby=view" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.like",
      title: "最多点赞",
      description: "按点赞排序",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/?orderby=like" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.actor",
      title: "演员作品",
      description: "填入演员名，列出本站她的全部作品",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadActorList",
      params: [
        { name: "actor", title: "演员名（如 abella danger）", type: "input", value: "" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.featured",
      title: "精选场景",
      description: "Featured scenes",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/featured-scenes/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.fullmovie",
      title: "完整影片",
      description: "Full movie",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/full-movie/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.vr",
      title: "VR",
      description: "VR 专区",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/vr/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.brazzers",
      title: "Brazzers",
      description: "片商 Brazzers",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/studio/brazzers/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.realitykings",
      title: "RealityKings",
      description: "片商 RealityKings",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/studio/realitykings/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.bangbros",
      title: "BangBros",
      description: "片商 BangBros",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/studio/bangbros/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.teamskeet",
      title: "TeamSkeet",
      description: "片商 TeamSkeet",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/studio/teamskeet/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.naughty",
      title: "NaughtyAmerica",
      description: "片商 NaughtyAmerica",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/studio/naughtyamerica/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
    {
      id: "user.perverzija.tags",
      title: "标签热门",
      description: "Anal / MILF / Teen 等",
      requiresWebView: false,
      cacheDuration: 120,
      functionName: "loadList",
      params: [
        { name: "path", title: "分类", type: "constant", value: "/tag/anal/" },
        { name: "page", title: "页码", type: "page" },
      ],
    },
  ],
};

function headers(referer) {
  var h = {
    "User-Agent": UA,
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
  };
  if (referer) h.Referer = referer;
  return h;
}

async function getText(url, referer) {
  var resp = await Widget.http.get(url, { headers: headers(referer) });
  var d = resp && resp.data;
  return typeof d === "string" ? d : JSON.stringify(d || "");
}

// proto_api 的 castmaster / castmedia 需要 X-XS-P 头
async function getTextHdr(url, referer, extra) {
  var h = headers(referer);
  if (extra) for (var k in extra) if (extra.hasOwnProperty(k)) h[k] = extra[k];
  var resp = await Widget.http.get(url, { headers: h });
  var d = resp && resp.data;
  return typeof d === "string" ? d : JSON.stringify(d || "");
}

var NAMED = {
  rsquo: "'",
  lsquo: "'",
  ldquo: '"',
  rdquo: '"',
  ndash: "–",
  mdash: "—",
  middot: "·",
  apos: "'",
  amp: "&",
  quot: '"',
  nbsp: " ",
  hellip: "…",
  lt: "<",
  gt: ">",
};

function decodeEntities(s) {
  return String(s == null ? "" : s)
    .replace(/&([a-zA-Z]+);/g, function (m, name) {
      var v = NAMED[name.toLowerCase()];
      return v == null ? m : v;
    })
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8216;|&#8217;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&#(\d+);/g, function (m, n) {
      return String.fromCharCode(parseInt(n, 10));
    });
}

function clean(s) {
  return decodeEntities(String(s || "").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

// 只取列表主容器，避开侧栏、轮播与相关推荐
function listingHtml(html) {
  var h = String(html || "");
  var start = h.search(/class="(?:video|search)-listing-content/);
  if (start < 0) start = 0;
  var end = h.length;
  var marks = [
    "wp-pagenavi",
    'class="pagination',
    "<nav class=\"navigation",
    'id="footer',
    'class="tm_related',
    'related-section',
  ];
  for (var i = 0; i < marks.length; i++) {
    var j = h.indexOf(marks[i], start);
    if (j > 0 && j < end) end = j;
  }
  return h.slice(start, end);
}

function parseCards(html) {
  var h = listingHtml(html);
  var out = [];
  var seen = {};
  var re = /<div[^>]+class="[^"]*\bvideo-item\b[^"]*"[^>]*>/g;
  var starts = [];
  var m;
  while ((m = re.exec(h))) starts.push(m.index);
  for (var i = 0; i < starts.length; i++) {
    var seg = h.slice(starts[i], i + 1 < starts.length ? starts[i + 1] : Math.min(starts[i] + 6000, h.length));
    var a = seg.match(/<a\s+href="(https:\/\/tube\.perverzija\.com\/[^"\/]+\/)"(?:\s+title="([^"]*)")?/);
    if (!a) continue;
    var url = a[1];
    if (seen[url]) continue;
    var img = seg.match(/<img[^>]+src="([^"]+)"/);
    var h3 = seg.match(/<h3[^>]*>[\s\S]{0,200}?<a[^>]*>([\s\S]{1,300}?)<\/a>/);
    var alt = seg.match(/<img[^>]+alt="([^"]*)"/);
    var title = clean(a[2] || (h3 && h3[1]) || (alt && alt[1]) || "");
    if (!title) {
      title = url.replace(/\/$/, "").split("/").pop().replace(/-/g, " ");
    }
    var p = seg.match(/<p[^>]*>([\s\S]{20,600}?)<\/p>/);
    var meta = seg.match(/class="item-head"[\s\S]{0,600}?<span>([\s\S]{0,400}?)<\/span>/);
    var desc = clean(p ? p[1] : meta ? meta[1] : "");
    if (!desc || desc.length < 20 || /^[\d\s]+$/.test(desc)) {
      desc = clean(meta ? meta[1] : "");
    }
    if (/^[\d\s]+$/.test(desc)) desc = "";
    seen[url] = 1;
    out.push({
      url: url,
      title: title,
      img: img ? img[1] : (alt ? "" : ""),
      desc: desc.slice(0, 240),
    });
  }
  return out;
}

function pageUrl(path, page) {
  var p = parseInt(page || 1, 10);
  if (isNaN(p) || p < 1) p = 1;
  var base = String(path || "/");
  if (base.charAt(0) !== "/") base = "/" + base;
  var query = "";
  var qi = base.indexOf("?");
  if (qi >= 0) {
    query = base.slice(qi);
    base = base.slice(0, qi);
  }
  if (!/\/$/.test(base)) base += "/";
  if (p <= 1) return SITE + base + query;
  return SITE + base + "page/" + p + "/" + query;
}

// Rex 不同界面（全局搜索 / 列表 / 详情）读的封面字段不一样，这里把所有别名一次填满
function withImages(item, url) {
  if (!url) return item;
  item.coverUrl = url;
  item.posterUrl = url;
  item.posterURL = url;
  item.posterurl = url;
  item.poster_url = url;
  item.posterPath = url;
  item.backdropPath = url;
  item.backdropPaths = [url];
  item.thumbnailUrl = url;
  item.imageUrl = url;
  item.detailPoster = url;
  item.detailPosterUrl = url;
  item.detailPosterURL = url;
  item.detail_poster = url;
  item.poster_path = url;
  item.detail_poster_path = url;
  return item;
}

function toItems(cards) {
  return cards.map(function (c) {
    return withImages(
      {
        id: c.url,
        type: "detail",
        mediaType: "movie",
        title: c.title,
        link: c.url,
        description: c.desc || "",
      },
      c.img || ""
    );
  });
}


// HTML 翻页失效（?page=N 回同页），第 2 页起走 WP REST 真翻页（猫源同法）
var PERV_TAX = { "featured-scenes": 10530, "full-movie": 18894, "vr": 40509, "brazzers": 1886, "realitykings": 8528, "bangbros": 8540, "teamskeet": 8672, "naughtyamerica": 8624, "anal": 5964 };
async function restCards(path, page) {
  var p = parseInt(page || 1, 10);
  if (isNaN(p) || p < 2) return [];
  var slug = String(path || "").replace(/^\//, "").replace(/\/$/, "").split("/").pop().split("?")[0];
  var q = "per_page=36&page=" + p + "&_fields=link,title,featured_media";
  if (PERV_TAX[slug]) q += "&categories=" + PERV_TAX[slug];
  var txt = await getText(SITE + "/wp-json/wp/v2/posts?" + q, SITE + "/");
  var arr = null;
  try { arr = JSON.parse(txt); } catch (e) { return []; }
  if (!Array.isArray(arr) || !arr.length) return [];
  var mediaIds = [];
  arr.forEach(function (x) { if (x.featured_media) mediaIds.push(x.featured_media); });
  var covers = {};
  if (mediaIds.length) {
    var mt = await getText(SITE + "/wp-json/wp/v2/media?include=" + mediaIds.join(",") + "&per_page=100&_fields=id,source_url", SITE + "/");
    try { JSON.parse(mt).forEach(function (mm) { covers[mm.id] = mm.source_url; }); } catch (e) {}
  }
  return arr.map(function (x) {
    return { url: x.link, title: decodeEntities((x.title && x.title.rendered) || ""), img: covers[x.featured_media] || "", desc: "" };
  });
}

async function loadList(params) {
  params = params || {};
  // 全覆盖派发：App 点 peoples/genreItems 可能调 loadList 传 peopleId/genreId
  // （完整 URL、/stars/<slug>/、/tag/<slug>/ 或裸名），直接走分类页取该实体作品。
  var pid = String(params.peopleId || params.people || params.actor || params.actorId || "").trim();
  var gid = String(params.genreId || params.genre || params.category || "").trim();
  var rawL = String(params.url || params.link || params.href || params.value || params.id || "").trim();
  var keyL = pid || gid || rawL;
  if (keyL) {
    var tax = taxonomyKind(keyL);
    if (tax) {
      var works = await loadTaxonomyList(tax.path, params.page || 1);
      if (Array.isArray(works) && works.length) return works;
      return [{ id: "empty", type: "url", title: "该分类暂无作品" }];
    }
    // 裸名：先按演员页取，再按标签页取。
    if (keyL.indexOf("/") < 0 && !/^https?:\/\//i.test(keyL)) {
      var slugL = slugifyActor(keyL);
      if (slugL) {
        var wA = await loadTaxonomyList("/stars/" + slugL + "/", params.page || 1);
        if (Array.isArray(wA) && wA.length) return wA;
        var wT = await loadTaxonomyList("/tag/" + slugL + "/", params.page || 1);
        if (Array.isArray(wT) && wT.length) return wT;
      }
      return [{ id: "empty", type: "url", title: "未找到相关内容" }];
    }
  }
  if (parseInt(params.page || 1, 10) >= 2) {
    var rc = await restCards(params.path || "/", params.page);
    if (rc.length) return toItems(rc);
  }
  var url = pageUrl(params.path || "/?orderby=date", params.page);
  var html = await getText(url, SITE + "/");
  var cards = parseCards(html);
  if (!cards.length) {
    // 兜底：去掉排序参数再试
    var u2 = pageUrl("/", params.page);
    cards = parseCards(await getText(u2, SITE + "/"));
  }
  return toItems(cards);
}

async function searchVideos(params) {
  params = params || {};
  var kw = String(params.keyword || params.query || "").trim();
  if (!kw) return [];
  var p = parseInt(params.page || 1, 10);
  if (isNaN(p) || p < 1) p = 1;
  var url = SITE + "/?s=" + encodeURIComponent(kw) + (p > 1 ? "&paged=" + p : "");
  var html = await getText(url, SITE + "/");
  var cards = parseCards(html);
  if (cards.length) return toItems(cards);

  // 关键词不像番号（含空格且无数字）时，按演员名再试一次演员页
  if (/\s/.test(kw) && !/\d/.test(kw)) {
    var slug = slugifyActor(kw);
    if (slug) {
      var actorItems = await loadTaxonomyList("/stars/" + slug + "/", p);
      if (actorItems.length) return actorItems;
    }
  }
  return toItems(cards);
}

function isoDurationToSeconds(v) {
  var m = String(v || "").match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/i);
  if (!m) return 0;
  return (parseInt(m[1] || 0, 10) * 3600) + (parseInt(m[2] || 0, 10) * 60) + parseInt(m[3] || 0, 10);
}

function prettyDuration(sec) {
  sec = parseInt(sec || 0, 10);
  if (!sec) return "";
  var h = Math.floor(sec / 3600);
  var m = Math.floor((sec % 3600) / 60);
  var s = sec % 60;
  return (h ? h + ":" : "") + (h && m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
}

// 详情页 -> { videoId, title, cover, desc, duration, studio, stars, tags }
async function parseDetail(url) {
  var html = await getText(url, SITE + "/");
  var titleM =
    html.match(/<h1[^>]*class="[^"]*entry-title[^"]*"[^>]*>([\s\S]{1,400}?)<\/h1>/) ||
    html.match(/<title>([\s\S]{1,300}?)<\/title>/);
  var title = clean(titleM ? titleM[1] : "").replace(/\s*\|\s*Perverzija\.com\s*$/i, "");
  var coverM =
    html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/) ||
    html.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:image"/);
  var descM =
    html.match(/<meta[^>]+property="og:description"[^>]+content="([^"]*)"/) ||
    html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/);
  var durM = html.match(/"duration"\s*:\s*"(PT[^"]+)"/);
  var iframeM =
    html.match(/<iframe[^>]+src="([^"]*xtremestream[^"]*)"/) ||
    html.match(/<iframe[^>]+src="([^"]*\/player\/index\.php\?data=([0-9a-f]{32}))[^"]*"/);
  var videoId = "";
  var embed = "";
  if (iframeM) {
    var src = String(iframeM[1]);
    var idM = src.match(/[?&]data=([0-9a-fA-F]{32})/);
    if (idM) videoId = idM[1].toLowerCase();
    var hostM = src.match(/^(https?:\/\/[^\/]+)/);
    if (hostM) embed = hostM[1];
  }
  if (!videoId) {
    var anyId = html.match(/(?:embedUrl|iframe)[^\n]{0,200}?[?&]data=([0-9a-fA-F]{32})/);
    if (anyId) videoId = anyId[1].toLowerCase();
  }
  var studioM = html.match(/<strong>\s*(?:Studio|Site)s?\s*:?\s*<\/strong>([\s\S]{1,600}?)<\/div>/i);
  var starsM = html.match(/<strong>\s*Stars?\s*:?\s*<\/strong>([\s\S]{1,1200}?)<\/div>/i);
  var tagsM = html.match(/<strong>\s*Tags?\s*:?\s*<\/strong>([\s\S]{1,8000}?)<\/div>/i);
  return {
    videoId: videoId,
    embed: embed,
    title: title,
    cover: coverM ? coverM[1] : "",
    desc: clean(descM ? descM[1] : ""),
    seconds: durM ? isoDurationToSeconds(durM[1]) : 0,
    studio: studioM ? clean(studioM[1]) : "",
    stars: starsM ? clean(starsM[1]) : "",
    tags: tagsM ? clean(tagsM[1]) : "",
    starsList: starsM ? parseLinkList(starsM[1]) : [],
    tagsList: tagsM ? parseLinkList(tagsM[1]) : [],
  };
}

// 从 <strong>Stars:</strong> 后面的 HTML 里抽出 {name, url}
function parseLinkList(blockHtml) {
  var out = [];
  var seen = {};
  var re = /<a[^>]+href="([^"]+)"[^>]*>([\s\S]{1,160}?)<\/a>/g;
  var m;
  while ((m = re.exec(String(blockHtml || "")))) {
    var name = clean(m[2]);
    var url = String(m[1] || "");
    if (!name || !/^https?:\/\//.test(url) || seen[url]) continue;
    seen[url] = 1;
    out.push({ name: name, url: url });
  }
  return out;
}

// 演员列表：优先用链接，退化为「逗号分隔的名字」
function starsOf(detail) {
  var list = (detail && detail.starsList) || [];
  if (list.length) return list;
  return String((detail && detail.stars) || "")
    .split(/[,，]/)
    .map(function (v) {
      var name = clean(v);
      return name ? { name: name, url: "" } : null;
    })
    .filter(Boolean);
}

function slugifyActor(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function actorPageUrl(actor) {
  var value = String(actor || "").trim();
  if (!value) return "";
  if (/^https?:\/\//.test(value)) return value;
  var slug = value.replace(/^\/+/, "").replace(/\/+$/, "");
  if (slug.indexOf("/") >= 0) {
    if (/^(stars|tag|studio)\//.test(slug)) return SITE + "/" + slug + "/";
    slug = slug.split("/").pop();
  }
  slug = slugifyActor(slug);
  return slug ? SITE + "/stars/" + slug + "/" : "";
}

// 演员 / 标签 / 片商页 -> 作品列表（详情页点击演员走这里）
function taxonomyKind(url) {
  var m = String(url || "").match(/\/(stars|tag|studio)\/([^\/?#]+)/i);
  if (!m) return null;
  return { kind: m[1].toLowerCase(), slug: m[2], path: "/" + m[1].toLowerCase() + "/" + m[2] + "/" };
}

async function loadTaxonomyList(path, page) {
  var p = parseInt(page || 1, 10);
  if (isNaN(p) || p < 1) p = 1;
  var base = String(path || "/");
  if (base.charAt(0) !== "/") base = "/" + base;
  if (!/\/$/.test(base)) base += "/";
  var url = p <= 1 ? SITE + base : SITE + base + "page/" + p + "/";
  var cards = parseCards(await getText(url, SITE + "/"));
  if (!cards.length && p > 1) cards = parseCards(await getText(SITE + base, SITE + "/"));
  return toItems(cards);
}

function titleCase(text) {
  return String(text || "").replace(/(^|\s|[-_])([a-z])/g, function (m, pre, ch) {
    return pre + ch.toUpperCase();
  });
}

function actorDisplayName(actor) {
  var value = String(actor || "").trim();
  if (!value) return "";
  if (/^https?:\/\//.test(value)) {
    var slug = value.replace(/\/+$/, "").split("/").pop() || "";
    return titleCase(decodeURIComponentSafe(slug).replace(/-/g, " "));
  }
  return titleCase(decodeURIComponentSafe(value).replace(/-/g, " "));
}

function decodeURIComponentSafe(value) {
  try {
    return decodeURIComponent(String(value || ""));
  } catch (_) {
    return String(value || "");
  }
}

// 演员作品模块 / 全局搜索用
async function loadActorList(params) {
  params = params || {};
  var actor = String(params.actor || params.star || params.keyword || "").trim();
  if (!actor) return [];
  var url = actorPageUrl(actor);
  var taxonomy = taxonomyKind(url);
  var path = taxonomy ? taxonomy.path : "";
  if (!path) return [];

  var items = await loadTaxonomyList(path, params.page);
  if (items.length) return items;

  // 演员页不存在时退回站内搜索
  return toItems(parseCards(await getText(SITE + "/?s=" + encodeURIComponent(actorDisplayName(actor)), SITE + "/")));
}

// 线路缓存：详情页与播放资源共用，避免重复探测
var STREAM_CACHE = {};
var STREAM_TTL = 10 * 60 * 1000;

// proto_api 对 m3u8 也返回 application/octet-stream，桥接层可能给 base64，这里统一还原成文本
var B64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function base64Decode(text) {
  var compact = String(text || "").replace(/[^A-Za-z0-9+/=]/g, "");
  var out = "";
  var buffer = 0;
  var bits = 0;
  for (var i = 0; i < compact.length; i++) {
    var ch = compact.charAt(i);
    if (ch === "=") break;
    var val = B64_ALPHABET.indexOf(ch);
    if (val < 0) continue;
    buffer = (buffer << 6) | val;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out += String.fromCharCode((buffer >> bits) & 0xff);
    }
  }
  return out;
}

function utf8FromBinary(bin) {
  var out = "";
  for (var i = 0; i < bin.length; i++) {
    var c = bin.charCodeAt(i);
    if (c < 0x80) out += String.fromCharCode(c);
    else if (c < 0xe0) {
      out += String.fromCharCode(((c & 0x1f) << 6) | (bin.charCodeAt(++i) & 0x3f));
    } else if (c < 0xf0) {
      out += String.fromCharCode(((c & 0x0f) << 12) | ((bin.charCodeAt(++i) & 0x3f) << 6) | (bin.charCodeAt(++i) & 0x3f));
    } else {
      var cp = ((c & 0x07) << 18) | ((bin.charCodeAt(++i) & 0x3f) << 12) | ((bin.charCodeAt(++i) & 0x3f) << 6) | (bin.charCodeAt(++i) & 0x3f);
      cp -= 0x10000;
      out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
    }
  }
  return out;
}

// proto_api 对 m3u8 返回 application/octet-stream，桥接层可能给 base64，这里统一还原成文本
function binaryToText(body) {
  var text = String(body == null ? "" : body);
  if (text.indexOf("#EXT") >= 0) return text;
  if (text.length < 24) return text;
  var compact = text.replace(/\s+/g, "");
  if (!/^[A-Za-z0-9+/=]+$/.test(compact)) return text;
  var bin = base64Decode(compact);
  if (bin.indexOf("#EXT") >= 0) return utf8FromBinary(bin);
  return text;
}

// 部分影片只上传了低画质，master 里却仍列出 1080/720（返回 404 nf），需实测筛掉
async function playlistAlive(playlistUrl, referer, extra) {
  try {
    var raw = extra ? await getTextHdr(playlistUrl, referer, extra) : await getText(playlistUrl, referer);
    return binaryToText(raw).indexOf("#EXTM3U") >= 0;
  } catch (e) {
    return false;
  }
}

// 播放器页取 vt，castsign 取 ct，产出 castmaster / castmedia 线路
async function resolveStream(url, detailUrl, preset) {
  var d = preset || (await parseDetail(url));
  if (!d.videoId) throw new Error("未找到播放器 id，可能影片无源");
  var cached = STREAM_CACHE[d.videoId];
  if (cached && Date.now() - cached.t < STREAM_TTL) return { detail: d, lines: cached.lines };
  var playerReferer = detailUrl || url;
  // 2026-12-10：播放器已换代——新腿 xs1.php 优先。播放器页内 m3u8_loader_url
  // 就是 https://<host>/player/xs1.php?data=<id>，直接回 480/720/1080 三档主单，
  // 无需 vt/castsign。旧 proto_api 的 castsign 现回 403 forbidden-vt，已死，仅作回落。
  // 2026-12-10 晚实测：pervl5（详情 iframe 所在 host）xs1 恒 403（CF 拦）；
  // pervm1 回三档主单（480/720/1080）、perv 回 1080 单档，变体单 200 真播单。
  // 故 host 顺序改为 pervm1、perv 在前，pervl5/pervm2 垫底；xs1 亦带 X-XS-P: 1。
  var xsHosts = [];
  function pushXs(b) {
    if (b && xsHosts.indexOf(b) < 0) xsHosts.push(b);
  }
  pushXs(d.embed);
  pushXs("https://pervl11.xtremestream.xyz");
  pushXs("https://pervl10.xtremestream.xyz");
  pushXs("https://pervm1.xtremestream.xyz");
  pushXs(XS);
  pushXs("https://pervl5.xtremestream.xyz");
  pushXs("https://pervm2.xtremestream.xyz");
  // 2026-12-11：xs1 各 host 逐个串行试会互相拖死，改并行竞速，先拿到探活档位线的 host 胜出。
  // （REX 沙箱无 setTimeout 竞速，用 Widget.http 自身超时 + Promise.all。）
  function cacheLines(ls) {
    if (Object.keys(STREAM_CACHE).length > 100) delete STREAM_CACHE[Object.keys(STREAM_CACHE)[0]];
    STREAM_CACHE[d.videoId] = { t: Date.now(), lines: ls };
    return { detail: d, lines: ls };
  }
  // 2026-12-12 照猫源 12-11 版：xs1 直取被 CF 硬拦，改走 perv-xs1 Worker /m 取主单、/v 出变体。
  var WORKER = "https://perv-xs1.li768435813.workers.dev";
  var masterUrlW = (d.embed || "https://pervl11.xtremestream.xyz") + "/player/xs1.php?data=" + d.videoId;
  var workerMasterUrl = WORKER + "/m?u=" + encodeURIComponent(masterUrlW);
  function toWorkerV(u) { return WORKER + "/v?u=" + encodeURIComponent(u); }
  async function tryMaster(u) {
    try {
      var txt = binaryToText(await getTextHdr(u, playerReferer, { Accept: "*/*", "X-XS-P": "1" }));
      if (txt && txt.indexOf("#EXTM3U") >= 0) return txt;
    } catch (e) {}
    return "";
  }
  function parseMasterW(master, b) {
    var quals = [];
    var re = /#EXT-X-STREAM-INF:[^\n]*RESOLUTION=(\d+)x(\d+)[^\n]*\n(\S+)/g;
    var mm;
    while ((mm = re.exec(master))) {
      var lineUrl = String(mm[3]).trim();
      var abs = /^https?:\/\//i.test(lineUrl) ? lineUrl : b + lineUrl;
      quals.push({ q: mm[2], label: mm[2] + "p", url: abs });
    }
    quals.sort(function (a, b2) { return parseInt(b2.q, 10) - parseInt(a.q, 10); });
    return quals;
  }
  var masterText = "";
  for (var wi = 0; wi < 3 && !masterText; wi++) masterText = await tryMaster(workerMasterUrl);
  var fromWorker = !!masterText;
  if (!masterText) {
    for (var hi2 = 0; hi2 < xsHosts.length; hi2++) {
      masterText = await tryMaster(xsHosts[hi2] + "/player/xs1.php?data=" + d.videoId);
      if (masterText) { fromWorker = false; break; }
    }
  }
  if (masterText) {
    var wquals = parseMasterW(masterText, WORKER);
    if (wquals.length) {
      var wlines = wquals.map(function (q) {
        var u = q.url;
        if (!fromWorker && u.indexOf(WORKER + "/v?u=") !== 0) u = toWorkerV(u);
        return { name: q.label, description: q.label, url: u };
      });
      return cacheLines(wlines);
    }
  }
  // 回落：旧 proto_api（castsign 403 已死，大概率仍失败，仅保底；全程包住，失败不抛）
  // 站点会随机分配 xtremestream 子域，部分子域（如 j2.*）用旧版 xs1 接口且被 Cloudflare 拦原生播放器。
  // 视频 id 全局通用，因此任一 ftk 播放器子域都能签发 vt/ct，逐个尝试直到拿到令牌。
  try {
  var bases = [];
  function pushBase(b) {
    if (b && bases.indexOf(b) < 0) bases.push(b);
  }
  pushBase(d.embed);
  pushBase(XS);
  pushBase("https://pervm1.xtremestream.xyz");
  pushBase("https://pervl5.xtremestream.xyz");
  pushBase("https://pervm2.xtremestream.xyz");
  var base = "";
  var vt = "";
  var playerUrl = "";
  var lastErr = "";
  for (var bi = 0; bi < bases.length; bi++) {
    var tryUrl = bases[bi] + "/player/index.php?data=" + d.videoId;
    var page = "";
    try {
      page = await getText(tryUrl, playerReferer);
    } catch (e) {
      lastErr = String(e && e.message ? e.message : e);
      continue;
    }
    var vtM = page.match(/boot\(\s*["']?[0-9a-fA-F]{32}["']?\s*,\s*["']([^"']+)["']/);
    if (vtM) {
      base = bases[bi];
      vt = String(vtM[1]).replace(/\s+/g, "");
      playerUrl = tryUrl;
      break;
    }
    lastErr = "该子域无 ftk 令牌";
  }
  if (!vt) throw new Error("播放器页未返回 vt 令牌" + (lastErr ? "：" + lastErr : ""));
  var apiBase = base + "/player/proto_api.php?data=" + d.videoId;
  var vtParam = "&vt=" + encodeURIComponent(vt);
  var signResp = await Widget.http.get(apiBase + "&op=castsign" + vtParam, {
    headers: {
      "User-Agent": UA,
      "X-XS-P": "1",
      Referer: playerUrl,
      Accept: "*/*",
    },
  });
  var ct = String((signResp && signResp.data) || "").replace(/\s+/g, "");
  if (!ct || ct.indexOf("forbidden") === 0) throw new Error("castsign 签名失败");
  // master 与 castmedia 都必须带 vt；castmaster 返回的变体地址自带完整签名（含新 ct）
  var cm = apiBase + vtParam + "&ct=" + encodeURIComponent(ct) + "&op=castmaster";
  var master = "";
  try {
    master = binaryToText(await getTextHdr(cm, playerUrl, { "X-XS-P": "1", Accept: "*/*" }));
  } catch (e) {}
  var quals = [];
  var re = /#EXT-X-STREAM-INF:[^\n]*RESOLUTION=(\d+)x(\d+)[^\n]*\n(\S+)/g;
  var mm;
  while ((mm = re.exec(master))) {
    var lineUrl = String(mm[3]).trim();
    var qm = lineUrl.match(/[?&]q=(\d+)/);
    if (!qm) continue;
    quals.push({
      q: qm[1],
      label: qm[1] + "p",
      w: parseInt(mm[1], 10),
      h: parseInt(mm[2], 10),
      url: lineUrl,
    });
  }
  // 2026-12-10：castmaster 若直接回媒体单（无 STREAM-INF 变体），它本身就是
  // 可播的单档 HLS，探活后当一条“自适应”线回；绝不再回未探活的“自动”线
  //（旧版 autoLine 从不探活，手机上只会一直转圈）。
  if (!quals.length && master.indexOf("#EXTM3U") >= 0 && master.indexOf("#EXTINF") >= 0) {
    if (await playlistAlive(cm, playerUrl, { "X-XS-P": "1" })) {
      var lines0 = [{ name: "自适应", description: "HLS · 自适应码率", url: cm }];
      STREAM_CACHE[d.videoId] = { t: Date.now(), lines: lines0 };
      return { detail: d, lines: lines0 };
    }
  }
  var parsed = quals.length > 0;
  if (!parsed) {
    var fallbackQ = ["1080", "720", "480"];
    for (var qi = 0; qi < fallbackQ.length; qi++) {
      var fl = fallbackQ[qi];
      quals.push({
        q: fl,
        label: fl + "p",
        w: fl === "1080" ? 1920 : fl === "720" ? 1280 : 854,
        h: parseInt(fl, 10),
        url: apiBase + vtParam + "&ct=" + encodeURIComponent(ct) + "&op=castmedia&q=" + fl,
      });
    }
  }
  quals.sort(function (a, b) {
    return parseInt(b.q, 10) - parseInt(a.q, 10);
  });
  var lines = [];
  for (var i = 0; i < quals.length; i++) {
    if (!(await playlistAlive(quals[i].url, playerUrl))) continue;
    lines.push({
      name: quals[i].label,
      description:
        "HLS · " + quals[i].label + (quals[i].h ? " · " + quals[i].w + "x" + quals[i].h : "") + " · XtremeStream",
      url: quals[i].url,
    });
  }
  if (lines.length) return cacheLines(lines);
  } catch (e) { /* 落入终兜底 */ }
  // 终兜底照猫源：Worker /m 自适应线在前 + 前 3 host 直取线；兜底不写缓存，下次点开重取。
  var masterLines = [{ name: "自适应", description: "HLS · 自适应码率", url: workerMasterUrl }];
  for (var mi = 0; mi < Math.min(3, xsHosts.length); mi++) {
    masterLines.push({ name: "自适应", description: "HLS · 自适应码率", url: xsHosts[mi] + "/player/xs1.php?data=" + d.videoId });
  }
  return { detail: d, lines: masterLines };
}

// App 点 peoples/genreItems 时传的是卡片对象本身，String(对象) 得 "[object Object]"，
// 必须先拆出 link/id/url，否则分类页分支走不到、点按出不对的内容。
function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string" || typeof x === "number") return String(x);
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || x.value || "");
  return String(x);
}

async function loadDetail(link) {
  var url = unwrapLink(link);
  // App 可能只传一个只有 title/name、没有 link/id 的对象——unwrapLink 会得空串，
  // 这里用对象的 title/name 当裸名兜底。
  if (!url && link && typeof link === "object") url = String(link.title || link.name || "").trim();
  // 裸名兜底：App 点演员/分类可能只传名字（如 "Alexis Crystal"、"Blowjob"），不带 URL。
  // 先按演员页取，取到即回演员详情；没有再按标签页取。
  if (url && !/^https?:\/\//i.test(url) && url.indexOf("/") < 0) {
    var bareSlug = slugifyActor(url);
    if (bareSlug) {
      var bareWorks = await loadTaxonomyList("/stars/" + bareSlug + "/", 1);
      if (Array.isArray(bareWorks) && bareWorks.length) {
        return { id: url, type: "detail", mediaType: "movie", title: actorDisplayName(url), link: url, description: "演员 · 共 " + bareWorks.length + " 部作品", videoUrl: "", childItems: [], relatedItems: bareWorks };
      }
      var bareWorksT = await loadTaxonomyList("/tag/" + bareSlug + "/", 1);
      if (Array.isArray(bareWorksT) && bareWorksT.length) {
        return { id: url, type: "detail", mediaType: "movie", title: actorDisplayName(url), link: url, description: "标签 · 共 " + bareWorksT.length + " 部作品", videoUrl: "", childItems: [], relatedItems: bareWorksT };
      }
    }
  }
  url = String(url || "").split("#")[0];
  if (!/^https?:\/\//.test(url)) url = SITE + "/" + url.replace(/^\//, "");
  if (!/\/$/.test(url)) url += "/";

  // 演员 / 标签 / 片商页：返回作品网格，供「点演员看全部作品」
  var taxonomy = taxonomyKind(url);
  if (taxonomy) {
    var works = await loadTaxonomyList(taxonomy.path, 1);
    var kindTitle = taxonomy.kind === "stars" ? "演员" : taxonomy.kind === "tag" ? "标签" : "片商";
    return {
      id: url,
      type: "detail",
      mediaType: "movie",
      title: actorDisplayName(taxonomy.slug),
      link: url,
      description: kindTitle + " · 共 " + works.length + " 部作品",
      videoUrl: "",
      childItems: [],
      relatedItems: works,
    };
  }

  var d = await parseDetail(url);
  var item = {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: d.title || "未命名",
    link: url,
    description: [d.studio, d.stars, d.tags].filter(Boolean).join(" · ").slice(0, 300) || d.desc,
    duration: d.seconds || 0,
    durationText: prettyDuration(d.seconds),
  };
  withImages(item, d.cover || "");

  // 演员列表：Rex 详情页的 cast 区，条目带 link 可直接请求演员页
  var starList = starsOf(d);
  if (starList.length) {
    item.peoples = starList.map(function (star) {
      var personUrl = star.url || actorPageUrl(star.name);
      return {
        id: personUrl || star.name,
        title: star.name,
        name: star.name,
        link: personUrl || "",
        role: "演员",
      };
    });
  }
  var tagList = d.tagsList || [];
  if (tagList.length) {
    item.genreTitle = "标签";
    item.genreItems = tagList.map(function (tag) {
      return { id: tag.url, title: tag.name, link: tag.url };
    });
  }

  try {
    var r = await resolveStream(url, url, d);
    item.videoUrl = r.lines[0].url;
    item.childItems = r.lines.map(function (l) {
      return {
        id: l.url,
        type: "url",
        mediaType: "movie",
        title: l.name,
        link: url,
        videoUrl: l.url,
        description: l.description,
      };
    });
  } catch (e) {
    item.videoUrl = "";
    item.childItems = [];
    item.description = (item.description ? item.description + " · " : "") + "无可用播放源：" + String(e && e.message ? e.message : e);
  }
  return item;
}


// ---- AVDB 回落（欧美标题匹配版，由 wrap_western.py 加入）----
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var h = hostOfManual(raw);
    var exact = [];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["perverzija.com"];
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
    var hits = await searchVideos({ keyword: q, page: 1 });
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
  params = params || {};
  var link = String(params.link || params.id || params.url || "");
  if (!/^https?:\/\//.test(link)) link = SITE + "/" + link.replace(/^\//, "");
  var r = await resolveStream(link, link);
  if (!r.lines.length) throw new Error("没有可用线路");
  return r.lines;
}
