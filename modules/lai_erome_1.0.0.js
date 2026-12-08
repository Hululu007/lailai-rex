// Erome for REX (lai_erome v1.0.0)
// 2026-12-08 同步猫源：erome.com 相册站（图片+视频相册）。列表/搜索只取含视频的相册
// （卡片 album-videos 徽章计数为据，纯图片相册打不开已过滤）；详情集为相册内视频，
// 按真实分辨率分集（站方给几档列几档，只留 720p 及以上、无则最高档），mp4 直链带 Referer。
// 取数：直连优先，失败落 jina HTML 渲染，按解析结果验收。

var SITE = "https://www.erome.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

WidgetMetadata = {
  id: "lai_erome",
  title: "Erome",
  description: "Erome：热门/最新视频相册，真实分辨率档位可选",
  author: "lai",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "hot" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "new" },
      { name: "page", title: "页码", type: "page", value: "1" } ] }
  ],
  search: {
    title: "搜索",
    functionName: "search",
    cacheDuration: 180,
    params: [ { name: "keyword", title: "关键词", type: "input", value: "" }, { name: "page", title: "页码", type: "page", value: "1" } ]
  }
};

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}
function bodyOf(res) {
  if (!res || res.data == null) return "";
  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}
async function fetchOnce(url, referer, jinaHtml) {
  var headers = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8", "Accept-Language": "en-US,en;q=0.9" };
  if (referer) headers.Referer = referer;
  if (jinaHtml) headers["x-respond-with"] = "html";
  var res = await Widget.http.get(url, { headers: headers, timeout: 20000 });
  return bodyOf(res);
}
async function fetchParsed(url, parser) {
  var legs = [
    function () { return fetchOnce(url, SITE + "/"); },
    function () { return fetchOnce("https://r.jina.ai/" + url, "", true); }
  ];
  var last = null;
  for (var i = 0; i < legs.length; i++) {
    var html = "";
    try { html = await legs[i](); } catch (e) { html = ""; }
    if (!html) continue;
    var parsed = null;
    try { parsed = parser(html); } catch (e) { parsed = null; }
    last = parsed;
    var ok = Array.isArray(parsed) ? parsed.length > 0 : !!parsed;
    if (ok) return parsed;
  }
  return last;
}
function parseCards(html) {
  var list = [];
  var seen = {};
  var blocks = String(html || "").split(/album-link" href="https:\/\/www\.erome\.com\/a\//i);
  for (var i = 1; i < blocks.length; i++) {
    var b = blocks[i];
    var idM = b.match(/^([A-Za-z0-9]+)"/);
    if (!idM) continue;
    var id = idM[1];
    if (seen[id]) continue;
    seen[id] = 1;
    var imgM = b.match(/<img[^>]+alt="([^"]*)"[^>]+src="([^"]+)"/i) || b.match(/<img[^>]+src="([^"]+)"[^>]+alt="([^"]*)"/i);
    var title = "";
    var pic = "";
    if (imgM) {
      if (/^https?:/i.test(imgM[1])) { pic = imgM[1]; title = imgM[2]; }
      else { title = imgM[1]; pic = imgM[2]; }
    }
    title = clean(title).replace(/\s+#[A-Za-z0-9]+$/, "");
    var vids = (b.match(/album-videos[\s\S]{0,240}?(\d+)\s*</i) || [])[1];
    var imgs = (b.match(/album-images[\s\S]{0,240}?(\d+)\s*</i) || [])[1];
    var vCount = vids ? parseInt(vids, 10) : 0;
    if (imgs && !(vCount > 0)) continue;
    var remarks = [vids ? ("视频" + vids) : "", imgs ? ("图片" + imgs) : ""].filter(Boolean).join(" · ");
    var durl = SITE + "/a/" + id;
    list.push({ id: durl, type: "url", title: title || ("Erome " + id), posterPath: pic.replace(/&amp;/g, "&"),
      coverUrl: pic.replace(/&amp;/g, "&"), backdropPath: pic.replace(/&amp;/g, "&"), description: remarks, link: durl, mediaType: "movie" });
  }
  return list;
}
async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var base = t(params.kind) === "new" ? SITE + "/explore/new" : SITE + "/explore";
  var url = base + (page > 1 ? "?page=" + page : "");
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
async function search(params) {
  params = params || {};
  var kw = t(params.keyword);
  if (!kw) return [];
  var page = parseInt(params.page, 10) || 1;
  var url = SITE + "/search?q=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "");
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
function parseAlbum(html) {
  var groups = [];
  var parts = String(html || "").split(/<div class="media-group"/i);
  for (var i = 1; i < parts.length; i++) {
    var b = parts[i];
    var srcs = [];
    var sre = /<source src="([^"]+\.mp4[^"]*)"[^>]*>/gi;
    var sm;
    while ((sm = sre.exec(b)) !== null) {
      var resM = sm[0].match(/res="(\d+)"/i) || sm[1].match(/_(\d+)p\.mp4/i);
      srcs.push({ res: resM ? parseInt(resM[1], 10) : 0, url: sm[1].replace(/&amp;/g, "&") });
    }
    if (srcs.length) {
      srcs.sort(function (a, b2) { return b2.res - a.res; });
      var poster = ((b.match(/poster="([^"]+)"/i) || [])[1] || "").replace(/&amp;/g, "&");
      var dur = t((b.match(/class="duration"[^>]*>([^<]+)</i) || [])[1] || "");
      groups.push({ type: "video", sources: srcs, poster: poster, dur: dur });
      continue;
    }
    var imgM = b.match(/class="img-front" src="([^"]+)"/i) || b.match(/<img[^>]+src="(https:\/\/s\d+\.erome\.com[^"]+)"/i);
    if (imgM) groups.push({ type: "image", url: imgM[1].replace(/&amp;/g, "&") });
  }
  return groups;
}
async function loadDetail(link) {
  var durl = String(link || "");
  var idM = durl.match(/\/a\/([A-Za-z0-9]+)/);
  var aid = idM ? idM[1] : "";
  var url = aid ? SITE + "/a/" + aid : durl;
  var html = "";
  var groups = await fetchParsed(url, function (h) { html = h; return parseAlbum(h); });
  groups = groups || [];
  var titleM = html.match(/<title>([^<]+)<\/title>/i);
  var name = clean(titleM ? titleM[1] : "").replace(/\s*-\s*Porn Videos & Photos\s*-\s*EroMe.*$/i, "").replace(/\s*-\s*EroMe.*$/i, "") || ("Erome " + aid);
  var userM = html.match(/href="https:\/\/www\.erome\.com\/([A-Za-z0-9_.-]+)\?t=posts"/i);
  var uploader = userM ? userM[1] : "";
  var videos = groups.filter(function (g) { return g.type === "video"; });
  var images = groups.filter(function (g) { return g.type === "image"; });
  var pic = (images[0] && images[0].url) || (videos[0] && videos[0].poster) || "";
  var episodes = [];
  for (var vi = 0; vi < videos.length; vi++) {
    var v = videos[vi];
    var hi = v.sources.filter(function (s) { return s.res >= 720; });
    var use = hi.length ? hi : v.sources.slice(0, 1);
    for (var si = 0; si < use.length; si++) {
      var s = use[si];
      var label = "视频" + (vi + 1) + (s.res ? " " + s.res + "p" : "") + (v.dur ? " " + v.dur : "");
      episodes.push({ id: url + "@@" + label, type: "url", title: label, videoUrl: s.url, playerType: "system",
        customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } });
    }
  }
  var ret = { id: url, type: "detail", title: name, posterPath: pic, coverUrl: pic, backdropPath: pic,
    description: name, link: url, mediaType: "movie", episodeItems: episodes };
  if (pic) ret.backdropPaths = [pic];
  if (uploader) ret.peoples = [{ id: SITE + "/" + uploader, title: uploader, name: uploader, link: SITE + "/" + uploader, role: "上传者" }];
  return ret;
}
async function loadResource(params) {
  var rawLink = String((params && (params.link || params.id || params.url)) || "");
  if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
  var atIdx = rawLink.indexOf("@@");
  if (atIdx > 0) {
    var durl0 = rawLink.slice(0, atIdx);
    var wantLab = rawLink.slice(atIdx + 2);
    var dd0 = await loadDetail(durl0);
    var eps0 = (dd0 && dd0.episodeItems) || [];
    var out0 = [];
    for (var ei = 0; ei < eps0.length; ei++) {
      if (eps0[ei].title === wantLab) out0.push(eps0[ei]);
    }
    return out0.length ? out0 : eps0;
  }
  var dd = await loadDetail(rawLink);
  return (dd && dd.episodeItems) || [];
}
