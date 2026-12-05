// 禁片天堂 REX（jptt.tv）
var ACTORS = [["波多野結衣", "174"], ["風間由美", "627"], ["森澤佳奈（飯岡加奈子）", "113"], ["大槻響", "66"], ["松本一香", "143"], ["篠田優", "226"], ["美園和花", "169"], ["JULIA", "227"], ["翔田千里", "685"], ["森日向子", "700"], ["濱崎真緒", "29"], ["深田詠美", "594"], ["佐山愛", "200"], ["AIKA", "176"], ["北條麻妃", "1162"], ["小早川怜子", "1013"], ["北野未奈", "193"], ["新村晶", "553"], ["川上優", "1524"], ["吉根柚莉愛", "236"], ["彌生美月", "344"], ["倉本蓳", "888"], ["乙愛麗絲", "334"], ["藤森里穂", "242"]];
var ACTOR_OPTS = [{ title: "全部", value: "" }];
for (var _i = 0; _i < ACTORS.length; _i++) ACTOR_OPTS.push({ title: ACTORS[_i][0], value: String(ACTORS[_i][1]) });
WidgetMetadata = {
  id: "lai_jptt", title: "禁片天堂",
  description: "禁片天堂（jptt.tv）：最新发行/马赛克破坏版/巨尻/爱美臀/无码片/巨乳/中文等分类，演员筛选小卡片",
  author: "lai", version: "1.0.1", requiredVersion: "0.0.1", site: "https://jptt.tv", detailCacheDuration: 120,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input", value: "" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "最新发行", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "马赛克破坏版", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "633" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "巨尻", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "87" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "爱美臀", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "111" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "淫语", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "151" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "无码片", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "212" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "15" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "中文", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "278" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "人妻", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "16" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "熟女", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "95" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "素人", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "9" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "中出", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "2" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "口交", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "34" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "演员", functionName: "loadList", cacheDuration: 120, params: [{ name: "tid", title: "分类", type: "constant", value: "actors" }, { name: "actor", title: "演员", type: "enumeration", value: "", enumOptions: ACTOR_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] }
  ],
  search: { title: "搜索", functionName: "search", params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] }
};
var HOST = "https://jptt.tv";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
function t(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
function abs(u) { var s = t(u); if (!s) return ""; if (s.indexOf("//") === 0) return "https:" + s; if (s.indexOf("http") === 0) return s; return HOST + (s.charAt(0) === "/" ? s : "/" + s); }
async function getText(url) {
  try {
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": HOST + "/" } });
    var d = r && (r.data !== undefined ? r.data : r);
    return typeof d === "string" ? d : "";
  } catch (e) { return ""; }
}
function parseCards(html) {
  var out = []; var seen = {};
  var re = /<a[^>]+href="[^"]*\/video\/([A-Za-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/g; var m;
  while ((m = re.exec(html || "")) !== null) {
    var slug = m[1]; if (seen[slug]) continue;
    var inner = m[2];
    var img = inner.match(/<img[^>]+src="([^"]+)"/);
    var alt = inner.match(/alt="([^"]*)"/);
    if (!img && !alt) continue;
    seen[slug] = 1;
    var pic = abs(img ? img[1] : "");
    out.push({ id: HOST + "/video/" + slug, type: "url", title: t(alt ? alt[1] : slug) || slug, posterPath: pic, coverUrl: pic, backdropPath: pic, link: HOST + "/video/" + slug, mediaType: "movie" });
  }
  return out;
}
function unwrap(link) {
  if (typeof link === "string") return link;
  if (link && typeof link === "object") return link.link || link.url || link.id || "";
  return "";
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var tid = t(params.tid || "latest");
  var url;
  if (tid === "actors") url = HOST + "/actor?id=" + encodeURIComponent(t(params.actor || "174")) + (page > 1 ? "&page=" + page : "");
  else if (tid === "latest") url = HOST + "/list" + (page > 1 ? "?page=" + page : "");
  else url = HOST + "/tag_list?tid=" + encodeURIComponent(tid) + (page > 1 ? "&page=" + page : "");
  var list = parseCards(await getText(url));
  return list.length ? list : [{ id: "empty", type: "url", title: "暂无内容" }];
}
async function search(params) {
  params = params || {};
  var kw = t(params.keyword || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!kw) return [];
  var list = parseCards(await getText(HOST + "/search?keyword=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "")));
  return list.length ? list : [{ id: "empty", type: "url", title: "暂无内容" }];
}
async function loadDetail(link) {
  var url = unwrap(link);
  var m = String(url).match(/\/video\/([A-Za-z0-9-]+)/);
  if (!m) return null;
  var slug = m[1];
  var durl = HOST + "/video/" + slug;
  var html = await getText(durl);
  var titleM = String(html).match(/<title>([^<]+)/);
  var picM = String(html).match(/property="og:image"[^>]+content="([^"]+)"/);
  var playM = String(html).match(/data-src="([^"]+\.m3u8[^"]*)"/);
  var videoUrl = playM ? abs(playM[1]) : "";
  var pic = abs(picM ? picM[1] : "");
  var ep = { id: durl, type: "url", title: "正片", playerType: "system", seasonNumber: 1, episodeNumber: 1, customHeaders: { "User-Agent": UA, "Referer": durl } };
  if (videoUrl) ep.videoUrl = videoUrl;
  return {
    id: durl, type: "url", title: t(titleM ? titleM[1].replace(/\s*[-|].*$/, "") : slug),
    posterPath: pic, coverUrl: pic, backdropPath: pic, link: durl, mediaType: "movie",
    seasons: [{ seasonNumber: 1, episodes: [ep] }], episodeItems: [ep]
  };
}
async function loadResource(link) {
  try {
    var d = await loadDetail(link);
    return d && d.episodeItems ? d.episodeItems : [];
  } catch (e) { return []; }
}
