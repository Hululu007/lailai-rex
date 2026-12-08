// KankuX for REX (lai_kankux v1.0.0)
// 2026-12-08 新增：kankux.com（MacCMS 系）。最新 + 无码破解（第二位，站内搜索 126 条真内容）+ 分类筛选卡；
// 详情 og:video 为 m3u8 主单，按真实档位分集。

var SITE = "https://kankux.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["国产厂牌", "1"], ["SM调教", "2"], ["强奸迷奸", "3"], ["乱伦", "4"], ["丝袜制服", "5"], ["网曝黑料", "6"], ["主播网红", "7"], ["自拍偷拍", "8"], ["素人特摄", "9"], ["无码高清", "10"], ["经典有码", "11"], ["性感网红", "12"], ["激情H漫", "13"], ["学生萝莉", "14"], ["伦理三级", "15"], ["日韩精选", "16"], ["国产精选", "17"], ["欧美精选", "18"], ["VR专区", "19"], ["中文字幕", "20"]];
var CAT_OPTS = [];
for (var _ci = 0; _ci < CATS.length; _ci++) CAT_OPTS.push({ title: CATS[_ci][0], value: CATS[_ci][1] });

WidgetMetadata = {
  id: "lai_kankux",
  title: "KankuX",
  description: "KankuX：最新 + 无码破解 + 分类筛选，HLS 真实档位可选",
  author: "lai",
  version: "1.0.2",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "latest" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码破解", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "wmpj" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "分类", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cats" },
      { name: "cat", title: "分类", type: "enumeration", value: CATS[0][1], enumOptions: CAT_OPTS },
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
function absUrl(u) {
  u = t(u).replace(/\\\//g, "/");
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (/^https?:\/\//i.test(u)) return u;
  if (u.charAt(0) === "/") return SITE + u;
  return SITE + "/" + u;
}
async function fetchOnce(url, referer, jinaHtml) {
  var headers = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" };
  if (referer) headers.Referer = referer;
  if (jinaHtml) headers["x-respond-with"] = "html";
  var res = await Widget.http.get(url, { headers: headers, timeout: 25000 });
  return bodyOf(res);
}
async function fetchParsed(url, parser) {
  var legs = [
    function () { return fetchOnce(url, SITE + "/"); },
    function () { return fetchOnce(DFETCH + encodeURIComponent(url), ""); },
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
  var out = [];
  var seen = {};
  var re = /<a[^>]+href="(\/video\/\d+\.html)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var durl = SITE + m[1];
    if (seen[durl]) continue;
    var win = html.slice(Math.max(0, m.index - 300), m.index + 1200);
    var title = clean((m[0].match(/title="([^"]+)"/i) || [])[1] || (win.match(/<img[^>]+alt="([^"]+)"/i) || [])[1] || (win.match(/<h3[^>]*>[\s\S]{0,80}?>([^<]+)</i) || [])[1] || "");
    if (!title) continue;
    var pic = (win.match(/data-(?:original|src|lazy)="([^"]+)"/i) || win.match(/<img[^>]+src="(https:[^"]+)"/i) || [])[1] || "";
    seen[durl] = true;
    out.push({ id: durl, type: "url", title: title, posterPath: absUrl(pic), coverUrl: absUrl(pic), backdropPath: absUrl(pic), link: durl, description: "", mediaType: "movie" });
  }
  return out;
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var kind = t(params.kind || "latest");
  var url;
  if (kind === "wmpj") url = SITE + "/search/" + encodeURIComponent("无码破解") + ".html?page=" + page;
  else if (kind === "cats") url = SITE + "/list/" + t(params.cat) + ".html?sort=new&page=" + page;
  else url = SITE + "/?sort=new&page=" + page;
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var url = SITE + "/search/" + encodeURIComponent(wd) + ".html?page=" + page;
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return h.indexOf("og:video") >= 0 || h.indexOf(".m3u8") >= 0 ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "KankuX", link: durl, mediaType: "movie",
      episodeItems: [{ id: durl + "@@原页", type: "url", title: "原页", videoUrl: durl, playerType: "app" }] };
  }
  var name = clean((html.match(/og:title" content="([^"]+)"/i) || [])[1] || (html.match(/<title>([^<]+)/i) || [])[1] || "KankuX");
  var pic = absUrl((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var master = (html.match(/og:video" content="([^"]+\.m3u8[^"]*)"/i) || [])[1] || (html.match(/https?:[^"' ]+\.m3u8[^"' ]*/i) || [])[0] || "";
  var lines = [];
  if (master) {
    try {
      var mr = await Widget.http.get(master, { headers: { "User-Agent": UA, Referer: SITE + "/" }, timeout: 10000 });
      var mt = bodyOf(mr);
      if (mt.indexOf("#EXTM3U") >= 0) {
        var ml = mt.split("\n");
        var vars = [];
        for (var i = 0; i < ml.length; i++) {
          var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
          var nl = (ml[i + 1] || "").trim();
          if (nl && nl.charAt(0) !== "#") vars.push({ w: mm ? parseInt(mm[1], 10) : 0, h: mm ? parseInt(mm[2], 10) : 0, url: new URL(nl, master).href });
        }
        if (vars.length) {
          var hi = vars.filter(function (v) { return v.h >= 720; });
          var use = hi.length ? hi : vars.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
          use.sort(function (a, b) { return b.h - a.h; });
          lines = use.map(function (v) { return { label: v.w && v.h && v.w < v.h ? v.w + "x" + v.h + "竖屏" : (v.h ? v.h + "p" : "HLS"), url: v.url }; });
        } else lines.push({ label: "HLS", url: master });
      }
    } catch (e) { /* 主单探活失败 */ }
    if (!lines.length) lines.push({ label: "HLS", url: master });
  }
  var episodes = lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } };
  });
  if (!episodes.length) episodes.push({ id: durl + "@@原页", type: "url", title: "原页", videoUrl: durl, playerType: "app" });
  var ret = { id: durl, type: "detail", title: name, posterPath: pic, coverUrl: pic, backdropPath: pic,
    description: name, link: durl, mediaType: "movie", episodeItems: episodes };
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
