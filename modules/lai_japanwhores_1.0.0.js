// Japan-Whores for REX（japan-whores.com，KVS 模板站）
// 结构（2026-12-05 实测）：列表卡 .item.thumb，视频 /videos/<id>/<slug>/，
// 封面 img[data-original]，每页 50 条，翻页 /<section>/<page>/；
// 分类 /c/<slug>/ 共 53 个做枚举筛选；搜索 /search/<关键词>/<page>/。
// 详情 flashvars video_url 为 MP4 直链，集直接带真 videoUrl。
// AVDB 样式详情：genreItems（详情 a.pignr 分类）点按出全部内容，
// relatedItems（详情页相关影片），backdropPaths（og:image）。

var CAT_OPTS = [
  { title: "sex on the table", value: "sex-on-the-table" },
  { title: "kimono", value: "kimono" },
  { title: "shemale", value: "shemale" },
  { title: "boob fuck", value: "boob-fuck" },
  { title: "cum swallow", value: "cum-swallow" },
  { title: "sperm load", value: "sperm-load" },
  { title: "puffy nipples", value: "puffy-nipples" },
  { title: "cum on boobs", value: "cum-on-boobs" },
  { title: "red pantie", value: "red-pantie" },
  { title: "foot sucking", value: "foot-sucking" },
  { title: "hot mature", value: "hot-mature" },
  { title: "anal penetration", value: "anal-penetration" },
  { title: "blonde", value: "blonde" },
  { title: "nipple pinching", value: "nipple-pinching" },
  { title: "defloration", value: "defloration" },
  { title: "transparent lingerie", value: "transparent-lingerie" },
  { title: "face sitting", value: "face-sitting" },
  { title: "dildo riding", value: "dildo-riding" },
  { title: "school uniform 18+", value: "school-girl" },
  { title: "micro", value: "micro" },
  { title: "reporter", value: "reporter" },
  { title: "forest", value: "forest" },
  { title: "naked", value: "naked" },
  { title: "creampie eating", value: "creampie-eating" },
  { title: "mmmf", value: "mmmf" },
  { title: "group sex", value: "group-sex" },
  { title: "striptease", value: "striptease" },
  { title: "tit kissing", value: "tit-kissing" },
  { title: "licking", value: "licking" },
  { title: "cum on pussy", value: "cum-on-pussy" },
  { title: "street meeting", value: "street-meeting" },
  { title: "miniskirt", value: "miniskirt" },
  { title: "speculum", value: "speculum" },
  { title: "anal creampie", value: "anal-creampie" },
  { title: "dildo licking", value: "dildo-licking" },
  { title: "train", value: "train" },
  { title: "wet body", value: "wet-body" },
  { title: "big ass", value: "big-ass" },
  { title: "sexy dress", value: "sexy-dress" },
  { title: "wild orgy", value: "wild-orgy" },
  { title: "mfff", value: "mfff" },
  { title: "dildo sucking", value: "dildo-sucking" },
  { title: "facesitting", value: "facesitting" },
  { title: "sexy legs", value: "sexy-legs" },
  { title: "seduction", value: "seduction" },
  { title: "shop", value: "shop" },
  { title: "milking tits", value: "milking-tits" },
  { title: "dildo in pussy", value: "dildo-in-pussy" },
  { title: "pink stockings", value: "pink-stockings" },
  { title: "Office Ladies", value: "office-ladies" },
  { title: "Webcam", value: "webcam" },
  { title: "mff", value: "mff" },
  { title: "office lady", value: "office-lady" }
];

WidgetMetadata = {
  id: "lai_japanwhores",
  title: "Japan-Whores",
  description: "Japan-Whores（japan-whores.com）：最新、热门、高分与 53 个分类筛选，详情带分类点按与相关作品",
  author: "lai",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  site: "https://japan-whores.com",
  detailCacheDuration: 120,
  modules: [
    { title: "搜寻", functionName: "search", cacheDuration: 60, params: [ { name: "keyword", title: "关键词", type: "input", value: "" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "最新", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "latest-updates" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "热门", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "most-popular" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "高分", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "top-rated" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "分类", functionName: "loadList", cacheDuration: 120, params: [ { name: "path", title: "列表", type: "constant", value: "categories" }, { name: "cat", title: "分类筛选", type: "enumeration", value: "big-ass", enumOptions: CAT_OPTS }, { name: "page", title: "页码", type: "page", value: "1" } ] }
  ]
};

var HOST = "https://japan-whores.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";

function unwrapLink(link) {
  if (!link) return "";
  if (typeof link === "string") return link;
  return link.link || link.id || link.url || "";
}
function clean(s) {
  return String(s || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
function abs(u) {
  u = String(u || "");
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return HOST + u;
  return u;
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
  var re = /\/videos\/(\d+)\/([a-z0-9-]+)\//g;
  var m;
  while ((m = re.exec(html || "")) !== null) {
    if (seen[m[1]]) continue;
    var seg = html.slice(Math.max(0, m.index - 900), m.index + 900);
    if (seg.indexOf("item thumb") < 0 && seg.indexOf("thumb") < 0) continue;
    seen[m[1]] = 1;
    var coverM = /data-original="([^"]+)"/.exec(seg) || /<img[^>]+src="([^"]+)"/.exec(seg);
    var titleM = /title="([^"]+)"/.exec(seg) || /alt="([^"]+)"/.exec(seg);
    var durM = /class="time"[^>]*>([^<]+)</.exec(seg);
    var link = HOST + "/videos/" + m[1] + "/" + m[2] + "/";
    out.push({
      id: link, type: "url", link: link,
      title: clean(titleM ? titleM[1] : m[2].replace(/-/g, " ")),
      description: clean(durM ? durM[1] : ""),
      posterPath: abs(coverM ? coverM[1] : ""),
      coverUrl: abs(coverM ? coverM[1] : ""),
      backdropPath: abs(coverM ? coverM[1] : "")
    });
    if (out.length >= 50) break;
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
  var path;
  if (params.genreId) path = "/c/" + params.genreId + "/";
  else if (params.path === "categories") path = "/c/" + (params.cat || "big-ass") + "/";
  else path = "/" + (params.path || "latest-updates") + "/";
  var html = await getText(HOST + path + (pg > 1 ? pg + "/" : ""));
  return parseCards(html);
}
async function search(params) {
  params = params || {};
  var kw = String(params.keyword || params.wd || "").replace(/^\s+|\s+$/g, "");
  if (!kw) return [];
  var pg = pageOf(params);
  var html = await getText(HOST + "/search/" + encodeURIComponent(kw) + "/" + (pg > 1 ? pg + "/" : ""));
  return parseCards(html);
}
function videoOf(link) {
  var m = /\/videos\/(\d+)\/([a-z0-9-]+)/.exec(String(link || ""));
  return m ? { id: m[1], slug: m[2] } : null;
}
async function loadDetail(link) {
  var raw = unwrapLink(link);
  var v = videoOf(raw);
  if (!v) return null;
  var detailUrl = HOST + "/videos/" + v.id + "/" + v.slug + "/";
  var html = await getText(detailUrl);
  var titleM = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html);
  var coverM = /property="og:image" content="([^"]+)"/.exec(html);
  var descM = /name="description" content="([^"]*)"/.exec(html);
  var mp4M = /video_url:\s*'([^']+)'/.exec(html) || /video_url:\s*"([^"]+)"/.exec(html);
  var videoUrl = mp4M ? abs(mp4M[1].replace(/\\\//g, "/")) : "";
  var genreItems = [];
  var gSeen = {};
  var gRe = /class="pignr" href="[^"]*\/c\/([a-z0-9-]+)\/"[^>]*>([^<]+)</g;
  var gm;
  while ((gm = gRe.exec(html)) !== null) {
    if (gSeen[gm[1]] || genreItems.length >= 12) continue;
    gSeen[gm[1]] = 1;
    genreItems.push({ id: gm[1], title: clean(gm[2]), type: "genre" });
  }
  var related = parseCards(html).filter(function (it) { return it.link !== detailUrl; }).slice(0, 16);
  var ep = { id: detailUrl, title: "正片", link: detailUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": detailUrl } };
  if (videoUrl) ep.videoUrl = videoUrl;
  return {
    id: detailUrl, type: "url", link: detailUrl,
    title: clean(titleM ? titleM[1] : v.slug.replace(/-/g, " ")),
    description: clean(descM ? descM[1] : ""),
    posterPath: abs(coverM ? coverM[1] : ""),
    coverUrl: abs(coverM ? coverM[1] : ""),
    backdropPath: abs(coverM ? coverM[1] : ""),
    backdropPaths: coverM ? [abs(coverM[1])] : [],
    peoples: [],
    genreItems: genreItems,
    relatedItems: related,
    seasons: [ { title: "正片", episodes: [ep] } ],
    episodeItems: [ep]
  };
}
async function loadResource(link) {
  try {
    var raw = unwrapLink(link);
    if (/\.mp4(\?|#|$)/i.test(raw)) return { videoUrl: raw, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } };
    var v = videoOf(raw);
    if (!v) return null;
    var detailUrl = HOST + "/videos/" + v.id + "/" + v.slug + "/";
    var html = await getText(detailUrl);
    var mp4M = /video_url:\s*'([^']+)'/.exec(html) || /video_url:\s*"([^"]+)"/.exec(html);
    if (!mp4M) return null;
    return { videoUrl: abs(mp4M[1].replace(/\\\//g, "/")), playerType: "system", customHeaders: { "User-Agent": UA, "Referer": detailUrl } };
  } catch (e) { return null; }
}
