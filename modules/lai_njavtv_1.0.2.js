// NJAVTV for REX（njavtv.com 中文站）
// 结构（2026-12-05 用户发来的列表/详情源码 + 手机浏览器实测）：
//   列表卡 .thumbnail.group，标题链接 /(dm\d+/)?cn/<slug>，封面 d.surrit.com/<slug>/cover-t.jpg，
//   每页 12 条，?page=N 翻页；搜索 /cn/search/<关键词>；类型 /cn/genres/<类型名>
//   （大屁股/巨乳实测存在）；女优 /cn/actresses/<名>；发行商 /cn/makers/<名>。
//   播放地址在详情页 Dean Edwards 打包 eval 里：source=playlist.m3u8、
//   source842=720p/video.m3u8、source1280=1080p/video.m3u8（c.surrit.com/<uuid>/）。
//   纯字符串解包（不 eval），详情集直接带真 videoUrl：1080p / 720p / 正片。
// AVDB 样式详情：peoples（女优）/ genreItems（类型+发行商+导演+标籤）点按出全部内容，
//   backdropPaths（cover-n + seek 剧照），relatedItems（详情页相关影片）。

var GENRE_NAMES = ["大屁股", "巨尻", "高清", "独家", "中出", "单体作品", "巨乳", "人妻", "熟女", "素人", "美少女", "口交", "多人运动", "骑乘", "薄格", "痴女", "4小时以上", "女高中生", "潮吹", "苗条", "自拍", "乳交", "合集", "美乳", "NTR", "恋物癖", "企划", "乱伦", "4K", "淫乱", "颜射", "搭讪", "偷拍", "剧情", "自慰", "手淫", "姐姐", "纪录片"];
var GENRE_OPTS = [];
for (var gi = 0; gi < GENRE_NAMES.length; gi++) {
  GENRE_OPTS.push({ title: GENRE_NAMES[gi], value: GENRE_NAMES[gi] });
}

WidgetMetadata = {
  id: "lai_njavtv",
  title: "NJAVTV",
  description: "NJAVTV（njavtv.com）：最近更新、新作上市、无码流出、大屁股、巨乳、中文字幕、热门、类型筛选与各厂牌，详情带女优/类型点按，1080p/720p 可选",
  author: "lai",
  version: "1.0.2",
  requiredVersion: "0.0.1",
  site: "https://njavtv.com",
  detailCacheDuration: 120,
  modules: [
    { title: "搜寻", functionName: "search", cacheDuration: 60, params: [ { name: "keyword", title: "关键词/番号", type: "input", value: "" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "最近更新", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "new" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "新作上市", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "release" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码流出", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "uncensored-leak" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "bigass" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "bigboobs" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "chinese-subtitle" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "今日热门", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "today-hot" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "本周热门", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "weekly-hot" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "本月热门", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "monthly-hot" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "类型", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "genres" }, { name: "genre", title: "类型筛选", type: "enumeration", value: "巨乳", enumOptions: GENRE_OPTS }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "VR", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "vr" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "SIRO", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "siro" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "LUXU", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "luxu" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "GANA", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "gana" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "PRESTIGE PREMIUM", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "maan" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "S-CUTE", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "scute" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "ARA", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "ara" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "FC2", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "fc2" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "HEYZO", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "heyzo" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "东京热", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "tokyohot" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "一本道", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "1pondo" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Caribbeancom", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "caribbeancom" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Caribbeancompr", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "caribbeancompr" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "10musume", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "10musume" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "pacopacomama", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "pacopacomama" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Gachinco", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "gachinco" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "XXX-AV", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "xxxav" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻斩", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "marriedslash" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "顽皮4610", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "naughty4610" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "顽皮0930", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "naughty0930" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "麻豆传媒", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "madou" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "TWAV", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "twav" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Furuke", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "furuke" }, { name: "page", title: "页码", type: "page", value: "1" } ] }
  ]
};

var BASE = "https://njavtv.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
var ROUTES = {
  "new": "/cn/new", "release": "/cn/release", "uncensored-leak": "/cn/uncensored-leak",
  "bigass": "/cn/genres/" + encodeURIComponent("大屁股"),
  "bigboobs": "/cn/genres/" + encodeURIComponent("巨乳"),
  "chinese-subtitle": "/cn/chinese-subtitle", "today-hot": "/cn/today-hot",
  "weekly-hot": "/cn/weekly-hot", "monthly-hot": "/cn/monthly-hot",
  "vr": "/cn/genres/VR", "siro": "/cn/siro", "luxu": "/cn/luxu", "gana": "/cn/gana",
  "maan": "/cn/maan", "scute": "/cn/scute", "ara": "/cn/ara", "fc2": "/cn/fc2",
  "heyzo": "/cn/heyzo", "tokyohot": "/cn/tokyohot", "1pondo": "/cn/1pondo",
  "caribbeancom": "/cn/caribbeancom", "caribbeancompr": "/cn/caribbeancompr",
  "10musume": "/cn/10musume", "pacopacomama": "/cn/pacopacomama",
  "gachinco": "/cn/gachinco", "xxxav": "/cn/xxxav", "marriedslash": "/cn/marriedslash",
  "naughty4610": "/cn/naughty4610", "naughty0930": "/cn/naughty0930",
  "madou": "/cn/madou", "twav": "/cn/twav", "furuke": "/cn/furuke"
};

function stripTags(s) {
  return String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}
function isChallenge(b) {
  var s = String(b || "");
  return /Attention Required|Just a moment|cf-challenge/i.test(s) && s.length < 20000;
}
function pageHeaders() {
  return { "User-Agent": UA, "Referer": BASE + "/", "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" };
}
async function fetchText(url) {
  try {
    var res = await Widget.http.get(url, { headers: pageHeaders() });
    var body = res && res.data != null ? String(res.data) : "";
    if (body && body.length > 2000 && !isChallenge(body)) return body;
  } catch (e) {}
  try {
    var resJ = await Widget.http.get("https://r.jina.ai/" + url, { headers: { "User-Agent": UA, "x-return-format": "html" } });
    var bodyJ = resJ && resJ.data != null ? String(resJ.data) : "";
    if (bodyJ && bodyJ.length > 2000 && !isChallenge(bodyJ)) return bodyJ;
  } catch (e) {}
  var relay = "https://site-fetch.li768435813.workers.dev/?u=" + encodeURIComponent(url);
  var res2 = await Widget.http.get(relay, { headers: pageHeaders() });
  var body2 = res2 && res2.data != null ? String(res2.data) : "";
  if (!body2 || isChallenge(body2)) throw new Error("被 Cloudflare 拦截，请稍后重试");
  return body2;
}
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return v;
    if (typeof v !== "object") return "";
    if (Object.prototype.toString.call(v) === "[object Array]") { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return v.link;
    if (typeof v.videoUrl === "string" && v.videoUrl) return v.videoUrl;
    if (typeof v.id === "string" && v.id) return v.id;
    if (typeof v.url === "string" && v.url) return v.url;
    if (v.item) { v = v.item; depth++; continue; }
    return "";
  }
  return "";
}
function absLink(href) {
  var s = String(href || "").split("#")[0];
  if (/^https?:\/\//i.test(s)) return s;
  if (s.charAt(0) === "/") return BASE + s;
  return BASE + "/" + s;
}
function slugOf(url) {
  var m = String(url || "").match(/\/(?:dm\d+\/)?cn\/([a-z0-9][a-z0-9-]*)/i);
  return m ? m[1].toLowerCase() : "";
}
function parseList(html) {
  var out = [];
  var seen = {};
  var $ = Widget.html.load(html || "");
  $(".thumbnail.group").each(function () {
    var $el = $(this);
    var slug = "";
    var title = "";
    $el.find("a[href]").each(function () {
      var href = $(this).attr("href") || "";
      var m = href.match(/\/(?:dm\d+\/)?cn\/([a-z0-9][a-z0-9-]*)(?:[?#]|$)/i);
      if (!m) return;
      if (!slug) slug = m[1].toLowerCase();
      var txt = stripTags($(this).text());
      if (txt && txt.length > title.length && !/^\d+\s*:\s*\d+/.test(txt) && txt !== "中文字幕" && txt !== "英文字幕" && txt !== "无码影片") title = txt;
    });
    if (!slug || seen[slug]) return;
    if (/^(new|release|uncensored-leak|chinese-subtitle|today-hot|weekly-hot|monthly-hot|actresses|genres|makers|search|saved|playlists|history|klive|clive)$/.test(slug)) return;
    seen[slug] = 1;
    var cover = "";
    $el.find("img").each(function () {
      var ds = $(this).attr("data-src") || "";
      if (!cover && /surrit\.com/.test(ds)) cover = ds;
    });
    if (!cover) cover = "https://d.surrit.com/" + slug + "/cover-t.jpg";
    var dur = "";
    $el.find("span").each(function () {
      var txt = stripTags($(this).text());
      if (!dur && /^\d+\s*:\s*\d{2}(\s*:\s*\d{2})?$/.test(txt)) dur = txt.replace(/\s+/g, "");
    });
    var link = BASE + "/cn/" + slug;
    out.push({ id: link, type: "url", title: title || slug.toUpperCase(), posterPath: cover, coverUrl: cover, backdropPath: cover, link: link, description: dur ? ("时长 " + dur) : "", mediaType: "movie" });
  });
  return out;
}
async function loadListPage(url, page) {
  var u = url + (page > 1 ? ((url.indexOf("?") >= 0 ? "&" : "?") + "page=" + page) : "");
  var html = await fetchText(u);
  var list = parseList(html);
  if (!list.length) return [{ id: "empty", type: "url", title: "没有更多内容" }];
  return list;
}
async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  try {
    if (params.peopleId) {
      var p = unwrapLink(params.peopleId) || String(params.peopleId);
      if (/^https?:\/\//i.test(p)) return await loadListPage(p, page);
      return await search({ keyword: p, page: page });
    }
    if (params.genreId) {
      var g = unwrapLink(params.genreId) || String(params.genreId);
      if (/^https?:\/\//i.test(g)) return await loadListPage(g, page);
      return await loadListPage(BASE + "/cn/genres/" + encodeURIComponent(g), page);
    }
    var path = String(params.path || "new");
    var route;
    if (path === "genres") {
      var genre = String(params.genre || "巨乳");
      route = "/cn/genres/" + encodeURIComponent(genre);
    } else {
      route = ROUTES[path] || ROUTES["new"];
    }
    return await loadListPage(BASE + route, page);
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败", description: String((e && e.message) || e) }];
  }
}
function unpackPacked(html) {
  var m = /eval\(function\(p,a,c,k,e,d\)\{[\s\S]*?\}\('((?:[^'\\]|\\.)*)',(\d+),(\d+),'((?:[^'\\]|\\.)*)'\.split\('\|'\)/.exec(html || "");
  if (!m) return "";
  var p = m[1].replace(/\\'/g, "'").replace(/\\\\/g, "\\");
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = m[4].split("|");
  var dict = {};
  while (c--) { dict[c.toString(a)] = k[c] || c.toString(a); }
  return p.replace(/\b\w+\b/g, function (w) { return dict[w] !== undefined ? dict[w] : w; });
}
function b64url(str) {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  for (var i = 0; i < str.length; i += 3) {
    var a = str.charCodeAt(i), b = i + 1 < str.length ? str.charCodeAt(i + 1) : 0, c = i + 2 < str.length ? str.charCodeAt(i + 2) : 0;
    out += chars.charAt(a >> 2) + chars.charAt(((a & 3) << 4) | (b >> 4));
    out += i + 1 < str.length ? chars.charAt(((b & 15) << 2) | (c >> 6)) : "=";
    out += i + 2 < str.length ? chars.charAt(c & 63) : "=";
  }
  return out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function relayUrl(u) { return "https://missav-cover-vercel-acme-a76e1.vercel.app/api/m3u8?u=" + encodeURIComponent(u) + "&r=" + encodeURIComponent("https://njavtv.com/"); }
function parseStreams(html) {
  var out = [];
  var unpacked = unpackPacked(html);
  function grab(re) { var m = re.exec(unpacked); return m ? m[1] : ""; }
  var u1080 = grab(/source1280\s*=\s*'([^']+)'/);
  var u720 = grab(/source842\s*=\s*'([^']+)'/);
  var master = grab(/(?:^|;)\s*source\s*=\s*'([^']+)'/);
  if (u1080) out.push({ label: "1080p", url: u1080 });
  if (u720) out.push({ label: "720p", url: u720 });
  if (master) out.push({ label: "正片", url: master });
  if (!out.length) {
    var um = /c\.surrit\.com\/([0-9a-f-]{36})\//i.exec(String(html || "").replace(/\\\//g, "/"));
    if (um) {
      out.push({ label: "1080p", url: "https://c.surrit.com/" + um[1] + "/1080p/video.m3u8" });
      out.push({ label: "720p", url: "https://c.surrit.com/" + um[1] + "/720p/video.m3u8" });
      out.push({ label: "正片", url: "https://c.surrit.com/" + um[1] + "/playlist.m3u8" });
    }
  }
  for (var ri = 0; ri < out.length; ri++) out[ri].url = relayUrl(out[ri].url);
  return out;
}
function extractTaxonomy(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var $ = Widget.html.load(html || "");
  function scan(selector, kind) {
    $(selector).each(function () {
      var href = $(this).attr("href") || "";
      var name = stripTags($(this).text());
      if (!href || !name) return;
      var abs = absLink(href);
      if (kind === "people") {
        if (seenP[abs]) return;
        seenP[abs] = 1;
        peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
      } else {
        if (seenG[abs] || seenG["name:" + name]) return;
        seenG[abs] = 1;
        seenG["name:" + name] = 1;
        genreItems.push({ id: abs, title: name, link: abs });
      }
    });
  }
  scan('a[href*="/cn/actresses/"]', "people");
  peoples = peoples.filter(function (x) { return x.link.indexOf("/actresses/ranking") < 0; });
  scan('a[href$="/cn/uncensored-leak"]', "genre");
  scan('a[href*="/cn/genres/"]', "genre");
  scan('a[href*="/cn/makers/"]', "genre");
  scan('a[href*="/cn/directors/"]', "genre");
  scan('a[href*="/cn/labels/"]', "genre");
  return { peoples: peoples, genreItems: genreItems };
}
async function loadDetail(link) {
  try {
    var url = unwrapLink(link);
    if (!url) return { id: "err", type: "url", title: "链接为空" };
    url = absLink(url);
    if (/\/cn\/(genres|actresses|makers|directors|labels)\//i.test(url) || /\/cn\/search\//i.test(url)) {
      var works = await loadListPage(url, 1);
      var real = [];
      for (var wi = 0; wi < works.length; wi++) {
        if (works[wi] && works[wi].id !== "err" && works[wi].id !== "empty") real.push(works[wi]);
      }
      var tail = url.split("?")[0].replace(/\/+$/, "").split("/").pop() || "分类";
      try { tail = decodeURIComponent(tail); } catch (e) {}
      return { id: url, type: "detail", mediaType: "movie", title: tail, link: url, description: "共 " + real.length + " 部作品", childItems: [], relatedItems: real.length ? real : works };
    }
    var slug = slugOf(url);
    if (!slug) return { id: url, type: "url", title: "链接无法解析" };
    var detailUrl = BASE + "/cn/" + slug;
    var html = await fetchText(detailUrl);
    var tm = html.match(/<title[^>]*>([^<]+)/i);
    var title = tm ? stripTags(tm[1]).replace(/\s*-\s*nJAV.*$/i, "") : slug.toUpperCase();
    var cover = "https://d.surrit.com/" + slug + "/cover-n.jpg";
    var streams = parseStreams(html);
    if (!streams.length) return { id: detailUrl, type: "url", title: title, description: "未找到播放地址" };
    var tax = extractTaxonomy(html);
    var relatedAll = parseList(html);
    var related = [];
    for (var ri = 0; ri < relatedAll.length && related.length < 24; ri++) {
      if (relatedAll[ri].link !== detailUrl) related.push(relatedAll[ri]);
    }
    var backdrops = [cover];
    var um = /c\.surrit\.com\/([0-9a-f-]{36})\//i.exec(String(html).replace(/\\\//g, "/"));
    if (um) {
      for (var bi = 0; bi < 8; bi++) backdrops.push("https://c.surrit.com/" + um[1] + "/seek/_" + (bi * 12) + ".jpg");
    }
    var eps = [];
    for (var ei = 0; ei < streams.length; ei++) {
      eps.push({
        id: streams[ei].url, type: "url", title: streams[ei].label, name: streams[ei].label,
        mediaType: "movie", seasonNumber: 1, episodeNumber: ei + 1,
        videoUrl: streams[ei].url, link: detailUrl, posterPath: cover, coverUrl: cover,
        playerType: "system", customHeaders: { "User-Agent": UA, "Referer": detailUrl }
      });
    }
    var ret = {
      id: detailUrl, type: "detail", title: title, link: detailUrl,
      posterPath: cover, coverUrl: cover, backdropPath: cover, backdropPaths: backdrops,
      description: "", episodes: eps, seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: eps }],
      episodeItems: eps, childItems: eps, relatedItems: related,
      customHeaders: { "User-Agent": UA, "Referer": detailUrl }
    };
    if (tax.peoples.length) ret.peoples = tax.peoples;
    if (tax.genreItems.length) ret.genreItems = tax.genreItems;
    return ret;
  } catch (e) {
    return { id: String(unwrapLink(link) || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}
async function loadResource(params) {
  try {
    var raw = unwrapLink(params);
    if (!raw) return { url: "", parse: 0 };
    if (/\.m3u8(\?|$)/i.test(raw)) return { url: raw, parse: 0, headers: { "User-Agent": UA, "Referer": BASE + "/" } };
    var d = await loadDetail(raw);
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
  if (!keyword) return [{ id: "tip", type: "url", title: "输入关键词或番号后搜寻，例如 MIAA-395" }];
  try {
    return await loadListPage(BASE + "/cn/search/" + encodeURIComponent(keyword), page);
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败", description: String((e && e.message) || e) }];
  }
}
