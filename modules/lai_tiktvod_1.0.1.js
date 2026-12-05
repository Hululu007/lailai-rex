// tiktok成人版 for REX（tiktvod01.xyz，MacCMS 风格）
// 结构（2026-12-05 实测）：4 分类 /vodtype/<slug>/，翻页 /vodtype/<slug>/page/<n>/；
// 列表卡 .thumbnail.group，链接 /vodplay/<slug>，封面 img[data-src]，标题 .truncate a；
// 播放页 player_aaaa JSON 含转义 m3u8 url 与 vod_data（vod_name/actor/class）。
// 集直接带真 videoUrl。AVDB 样式详情：genreItems（vod_class 点按回分类列表），
// relatedItems（详情页相关卡），backdropPaths（og:image）。搜索真路由 /vodsearch/?wd=<kw>&page=N（2026-12-06 实测）。关键词分类走搜索路由。

WidgetMetadata = {
  id: "lai_tiktvod",
  title: "tiktok成人版",
  description: "tiktok成人版（tiktvod01.xyz）：国产传媒、日本AV、无码视频、中文字幕，详情带分类点按与相关作品",
  author: "lai",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  site: "https://tiktvod01.xyz",
  detailCacheDuration: 120,
  modules: [
    { title: "搜寻", functionName: "search", cacheDuration: 60, params: [ { name: "keyword", title: "关键词", type: "input", value: "" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码破解", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:无码破解" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码流出", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:无码流出" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:大屁股" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:巨乳" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "国产传媒", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "domestic-media" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "日本AV", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "japanese-av" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码视频", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "uncensored-video" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "chinese-subtitles" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:人妻" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "熟女", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:熟女" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:素人" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中出", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:中出" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "制服", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "kw:制服" }, { name: "page", title: "页码", type: "page", value: "1" } ] }
  ]
};

var HOST = "https://tiktvod01.xyz";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
var CLASS_MAP = { "国产传媒": "domestic-media", "日本AV": "japanese-av", "无码视频": "uncensored-video", "中文字幕": "chinese-subtitles" };

function unwrapLink(link) {
  if (!link) return "";
  if (typeof link === "string") return link;
  return link.link || link.id || link.url || "";
}
function clean(s) {
  return String(s || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
async function getText(url) {
  try {
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": HOST + "/" } });
    var t = r && r.data ? String(r.data) : "";
    if (t.length > 2000) return t;
  } catch (e) {}
  return "";
}
function parseCards(html) {
  var out = [];
  var seen = {};
  var chunks = String(html || "").split("thumbnail group");
  for (var i = 1; i < chunks.length; i++) {
    var seg = chunks[i].slice(0, 2600);
    var m = /\/vodplay\/([A-Za-z0-9-]+)/.exec(seg);
    if (!m || seen[m[1]]) continue;
    seen[m[1]] = 1;
    var coverM = /data-src="([^"]+\.(?:jpg|png|webp)[^"]*)"/.exec(seg);
    var titleM = /class="text-secondary[^"]*"[^>]*>([^<]+)</.exec(seg) || /truncate">\s*<a[^>]*>([^<]+)</.exec(seg);
    var link = HOST + "/vodplay/" + m[1];
    out.push({
      id: link, type: "url", link: link,
      title: clean(titleM ? titleM[1] : m[1]),
      description: "",
      posterPath: coverM ? coverM[1] : "",
      coverUrl: coverM ? coverM[1] : "",
      backdropPath: coverM ? coverM[1] : ""
    });
    if (out.length >= 40) break;
  }
  return out;
}
function pageOf(params) {
  var p = parseInt((params && params.page) || "1", 10);
  return p > 0 ? p : 1;
}
async function loadList(params) {
  params = params || {};
  var pg = pageOf(params);
  var slug = params.genreId || params.path || "domestic-media";
  if (CLASS_MAP[slug]) slug = CLASS_MAP[slug];
  if (slug.indexOf("kw:") === 0) {
    var kwHtml = await getText(HOST + "/vodsearch/?wd=" + encodeURIComponent(slug.slice(3)) + "&page=" + pg);
    return parseCards(kwHtml);
  }
  var html = await getText(HOST + "/vodtype/" + slug + "/" + (pg > 1 ? "page/" + pg + "/" : ""));
  return parseCards(html);
}
async function search(params) {
  params = params || {};
  var kw = String(params.keyword || params.wd || "").replace(/^\s+|\s+$/g, "");
  if (!kw) return [];
  var html = await getText(HOST + "/vodsearch/?wd=" + encodeURIComponent(kw) + "&page=" + pageOf(params));
  return parseCards(html);
}
function slugOf(link) {
  var m = /\/vodplay\/([A-Za-z0-9-]+)/.exec(String(link || ""));
  return m ? m[1] : "";
}
function playerJson(html) {
  var m = /player_aaaa\s*=\s*(\{[\s\S]*?\})\s*;?\s*<\/script>/.exec(html || "");
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch (e) { return null; }
}
async function loadDetail(link) {
  var slug = slugOf(unwrapLink(link));
  if (!slug) return null;
  var detailUrl = HOST + "/vodplay/" + slug;
  var html = await getText(detailUrl);
  var pj = playerJson(html);
  var data = (pj && (pj.vod_data || pj.data)) || {};
  var coverM = /property="og:image" content="([^"]+)"/.exec(html);
  var descM = /name="description" content="([^"]*)"/.exec(html);
  var titleM = /<title>([^<]+)<\/title>/.exec(html);
  var genreItems = [];
  var classes = String(data.vod_class || "").split(/[,，]/);
  for (var i = 0; i < classes.length; i++) {
    var cn = clean(classes[i]);
    if (cn && CLASS_MAP[cn]) genreItems.push({ id: CLASS_MAP[cn], title: cn, type: "genre" });
  }
  var related = parseCards(html).filter(function (it) { return it.link !== detailUrl; }).slice(0, 16);
  var ep = { id: detailUrl, title: "正片", link: detailUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": detailUrl } };
  if (pj && pj.url) ep.videoUrl = String(pj.url);
  return {
    id: detailUrl, type: "url", link: detailUrl,
    title: clean(data.vod_name) || clean(titleM ? titleM[1].replace(/\s*\|.*$/, "") : slug),
    description: clean(descM ? descM[1] : ""),
    posterPath: coverM ? coverM[1] : "",
    coverUrl: coverM ? coverM[1] : "",
    backdropPath: coverM ? coverM[1] : "",
    backdropPaths: coverM ? [coverM[1]] : [],
    peoples: data.vod_actor ? [{ id: clean(data.vod_actor), title: clean(data.vod_actor), type: "people" }] : [],
    genreItems: genreItems,
    relatedItems: related,
    seasons: [ { title: "正片", episodes: [ep] } ],
    episodeItems: [ep]
  };
}
async function loadResource(link) {
  try {
    var raw = unwrapLink(link);
    if (/\.m3u8(\?|#|$)/i.test(raw)) return { videoUrl: raw, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } };
    var slug = slugOf(raw);
    if (!slug) return null;
    var detailUrl = HOST + "/vodplay/" + slug;
    var pj = playerJson(await getText(detailUrl));
    if (!pj || !pj.url) return null;
    return { videoUrl: String(pj.url), playerType: "system", customHeaders: { "User-Agent": UA, "Referer": detailUrl } };
  } catch (e) { return null; }
}
