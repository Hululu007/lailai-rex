// PimpBunny REX 1.1.0（2026-12-13 照猫源定版配方重写）：
// .com 实时站，dfetch/jina 取页，详情全档位（含 1440p），
// 播放全链中转 pbstream（令牌绑中转出口，流式回传），封面中转出图，路径翻页。
WidgetMetadata = {
  id: "lai_pimpbunny",
  title: "PimpBunny",
  version: "1.1.0",
  requiredVersion: "0.0.1",
  description: "PimpBunny 最新/热门/分类/标签，详情全档位中转播放",
  author: "lai",
  site: "https://pimpbunny.com",
  detailCacheDuration: 300,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page" }] },
    { title: "热门", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "popular" }, { name: "page", title: "页码", type: "page" }] },
    { title: "分类", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "cats" }, { name: "sub", title: "分类", type: "enumeration", value: "amateur", enumOptions: [{ title: "Amateur", value: "amateur" }, { title: "Anal", value: "anal" }, { title: "Asian", value: "asian" }, { title: "Big Ass", value: "big-ass" }, { title: "Big Tits", value: "big-tits" }, { title: "Blonde", value: "blonde" }, { title: "Blowjob", value: "blowjob" }, { title: "Creampie", value: "creampie" }, { title: "Ebony", value: "ebony" }, { title: "Gangbang", value: "gangbang" }, { title: "Hardcore", value: "hardcore" }, { title: "Interracial", value: "interracial" }, { title: "Japanese", value: "japanese" }, { title: "Latina", value: "latina" }, { title: "Lesbian", value: "lesbian" }, { title: "Mature", value: "mature" }, { title: "MILF", value: "milf" }, { title: "POV", value: "pov" }, { title: "Public", value: "public" }, { title: "Solo", value: "solo" }, { title: "Step Mom", value: "step-mom" }, { title: "Teen", value: "teen" }, { title: "Threesome", value: "threesome" }] }, { name: "page", title: "页码", type: "page" }] },
    { title: "标签", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "tags" }, { name: "sub", title: "标签", type: "enumeration", value: "4k", enumOptions: [{ title: "4K", value: "4k" }, { title: "Creampie", value: "creampie" }, { title: "Big Ass", value: "big-ass" }, { title: "Big Tits", value: "big-tits" }, { title: "Step Mom", value: "step-mom" }, { title: "Amateur", value: "amateur" }, { title: "Anal", value: "anal" }, { title: "Asian", value: "asian" }, { title: "MILF", value: "milf" }, { title: "POV", value: "pov" }] }, { name: "page", title: "页码", type: "page" }] }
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

var COM = "https://pimpbunny.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1";
var DF = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch";

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
}

async function getPage(url) {
  var legs = [DF + "?u=" + encodeURIComponent(url), "https://r.jina.ai/" + url];
  var best = "";
  var bestN = -1;
  for (var i = 0; i < legs.length; i++) {
    try {
      var r = await Widget.http.get(legs[i], { headers: { "User-Agent": UA, "x-respond-with": "html", Referer: COM + "/" }, timeout: 25000 });
      var s = r && typeof r.data === "string" ? r.data : "";
      if (s.length > 3000 && !/Just a moment|bunny-shield/.test(s.slice(0, 4000))) {
        var n = parseLadder(s).length;
        if (n > bestN) { bestN = n; best = s; }
        if (n >= 3) break;
      }
    } catch (e) {}
  }
  return best;
}

function coverRelay(pic) {
  return DF + "?mode=img&u=" + encodeURIComponent(pic);
}

function parseList(html) {
  var list = [];
  var seen = {};
  var re = /<a[^>]+href="(?:https:\/\/pimpbunny\.com)?(\/videos\/[a-z0-9-]+\/)"[^>]*>([\s\S]{0,1500}?)<\/a>/gi;
  var m;
  while ((m = re.exec(html || "")) !== null) {
    if (seen[m[1]]) continue;
    var img = m[2].match(/<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"/i)
      || m[2].match(/<img[^>]+alt="([^"]*)"[^>]*src="([^"]+)"/i);
    if (!img) continue;
    var pic = img[1].indexOf("http") === 0 ? img[1] : img[2];
    var name = clean(img[1].indexOf("http") === 0 ? img[2] : img[1]);
    if (!name) continue;
    seen[m[1]] = 1;
    var cover = coverRelay(pic.replace(/&amp;/g, "&"));
    list.push({
      id: COM + m[1], type: "url", title: name, name: name, mediaType: "movie",
      link: COM + m[1], posterPath: cover, coverUrl: cover, backdropPath: cover
    });
  }
  return list;
}

function parseLadder(html) {
  html = String(html || "").replace(/&quot;/g, '"').replace(/\\\//g, "/");
  var out = [];
  var seen = {};
  var re = /(https?:\/\/pimpbunny\.com\/get_(?:video|file)\/[^\s"'<>]+?_(\d{3,4})p\.mp4[^\s"'<>]*)/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var h = parseInt(m[2], 10);
    if (seen[h]) continue;
    seen[h] = 1;
    out.push({ h: h, label: h + "p" });
  }
  out.sort(function (a, b) { return b.h - a.h; });
  return out;
}

function pagePath(url, page) {
  if (page <= 1) return url;
  var qi = url.indexOf("?");
  var base = qi >= 0 ? url.slice(0, qi) : url;
  var q = qi >= 0 ? url.slice(qi) : "";
  return base.replace(/\/$/, "") + "/" + page + "/" + q;
}

async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var zone = t(params.zone) || "latest";
  var sub = t(params.sub);
  var url = COM + "/videos/";
  if (zone === "popular") url = COM + "/videos/?sort_by=video_viewed";
  else if (zone === "cats") url = COM + "/categories/" + (sub || "amateur") + "/";
  else if (zone === "tags") url = COM + "/tags/" + (sub || "4k") + "/";
  var list = parseList(await getPage(pagePath(url, page)));
  return list.length ? list : [{ id: "empty", type: "url", title: "暂时无法加载" }];
}

async function search(params) {
  params = params || {};
  var kw = t(params.keyword);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!kw) return [{ id: "empty", type: "url", title: "请输入关键词" }];
  var list = parseList(await getPage(pagePath(COM + "/search/" + encodeURIComponent(kw) + "/", page)));
  return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
}

function unwrapLink(v) {
  if (v && typeof v === "object") return t(v.link || v.id || v.url || "");
  return t(v);
}

async function loadDetail(link) {
  var url = unwrapLink(link);
  if (!url) return null;
  if (url.charAt(0) === "/") url = COM + url;
  var html = await getPage(url);
  var ladder = parseLadder(html);
  var ogT = html.match(/og:title" content="([^"]+)"/);
  var ogI = html.match(/og:image" content="([^"]+)"/);
  var name = ogT ? clean(ogT[1]) : url.replace(/\/$/, "").split("/").pop().replace(/-/g, " ");
  var cover = ogI ? coverRelay(ogI[1].replace(/&amp;/g, "&")) : "";
  if (!ladder.length) ladder = [{ h: 720, label: "720p" }];
  var eps = ladder.map(function (q, i) {
    var playUrl = DF + "?mode=pbstream&q=" + q.h + "&u=" + encodeURIComponent(url);
    return {
      id: playUrl, type: "url", title: name + " " + q.label, name: q.label,
      mediaType: "movie", seasonNumber: 1, episodeNumber: i + 1,
      videoUrl: playUrl, link: playUrl, playerType: "system",
      posterPath: cover, coverUrl: cover
    };
  });
  return {
    id: url, type: "detail", title: name, name: name, mediaType: "movie",
    link: url, posterPath: cover, coverUrl: cover, backdropPath: cover,
    episodeItems: eps,
    seasons: [{ seasonNumber: 1, title: "PimpBunny", episodes: eps }],
    childItems: eps
  };
}

async function loadResource(params) {
  params = params || {};
  var url = unwrapLink(params.videoUrl || params.link || params.url || params.id || "");
  if (!url) return [];
  return [{ name: "PimpBunny", url: url, playerType: "system" }];
}
