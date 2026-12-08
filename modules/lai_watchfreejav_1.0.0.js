// WatchFreeJAV — s29.watchfreejavonline.co（WordPress JAV/Korean 站）
// 播放链：详情 fp-embed 藏 Abyss 嵌页（主机轮换，/?v=slug），Abyss 真实档位走
// dfetch mode=abyss 中转（分片拼接+头 65536 字节解密）；有番号标题另加跨源 F4 线。
var SITE = "https://s29.watchfreejavonline.co";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var ABYSS = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch";
var SESS_URL = "https://f4-sess-acme-a76e1.vercel.app/api/sess";
var F4_WORKER = "https://sextb-hls.li768435813.workers.dev";
var CATS = [
  ["한국", "https://s29.watchfreejavonline.co/category/live-webcam-korean-bj/"],
  ["한국 Korean Amateur", "https://s29.watchfreejavonline.co/category/%ed%95%9c%ea%b5%ad-korean-amateur/"],
  ["Korean BJ", "https://s29.watchfreejavonline.co/category/korean-bj/"],
  ["몰카 Voyeur", "https://s29.watchfreejavonline.co/category/%eb%aa%b0%ec%b9%b4-voyeur/"],
  ["IP캠", "https://s29.watchfreejavonline.co/category/ip%ec%ba%a0/"],
  ["Japanese JAV", "https://s29.watchfreejavonline.co/category/censored/"],
  ["JAV", "https://s29.watchfreejavonline.co/category/jav/"],
  ["Onlyfans", "https://s29.watchfreejavonline.co/category/onlyfans/"],
  ["韓國芸能界の悲慘な事情", "https://s29.watchfreejavonline.co/category/%e9%9f%93%e5%9c%8b%e8%8a%b8%e8%83%bd%e7%95%8c%e3%81%ae%e6%82%b2%e6%85%98%e3%81%aa%e4%ba%8b%e6%83%85/"],
  ["동양 ASIAN OTHERS", "https://s29.watchfreejavonline.co/category/uncategorized/"],
  ["동양 asian others", "https://s29.watchfreejavonline.co/category/%eb%8f%99%ec%96%91-asian-others/"]
];

WidgetMetadata = {
  id: "lai_watchfreejav",
  title: "WatchFreeJAV",
  description: "WatchFreeJAV 视频源（Abyss 真实档位 + 跨源 F4）",
  author: "lai",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  modules: [{ title: "最新更新", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page" }] }]
    .concat(CATS.map(function (c, i) {
      return { title: c[0], functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "cat" + i }, { name: "page", title: "页码", type: "page" }] };
    })),
  search: { title: "搜索", functionName: "search", params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] }
};

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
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
  var r = await Widget.http.get(url, { headers: headers, timeout: 25000 });
  return String((r && r.data) || "");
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
  var list = [];
  var seen = {};
  var blocks = html.split(/<article[^>]*>/i).slice(1);
  for (var i = 0; i < blocks.length; i++) {
    var b = blocks[i];
    var um = b.match(/href="(https:\/\/s29\.watchfreejavonline\.co\/[a-z0-9%][^"]*\/)"/i);
    if (!um) continue;
    var id = um[1];
    if (/category|page\/|feed|wp-|tag\/|author/.test(id)) continue;
    if (seen[id]) continue;
    var title = clean((b.match(/<h\d[^>]*>\s*<a[^>]*>([^<]+)</i) || [])[1] || (b.match(/<img[^>]+alt="([^"]+)"/i) || [])[1] || (b.match(/title="([^"]+)"/i) || [])[1] || "");
    if (!title) continue;
    var pic = (b.match(/<img[^>]+src="(https:[^"]+)"/i) || [])[1] || "";
    seen[id] = true;
    list.push({ id: id, type: "url", title: title, posterPath: absUrl(pic), coverUrl: absUrl(pic), backdropPath: absUrl(pic), mediaType: "movie" });
  }
  return list;
}
async function sessEmbedFast(u, line) {
  try {
    var r = await Widget.http.get(SESS_URL + "?u=" + encodeURIComponent(u) + "&line=" + encodeURIComponent(line), {
      headers: { "User-Agent": UA, "Accept": "application/json" }, timeout: 8000
    });
    var j = JSON.parse(String((r && r.data) || ""));
    if (j && j.ok && j.embed) return j.embed;
  } catch (e) { /* 落空 */ }
  return "";
}
function codeVariants(code) {
  var c = String(code || "").toLowerCase();
  if (!c) return [];
  var v = [c];
  if (!/-rm$/.test(c)) v.push(c + "-rm");
  return v;
}
async function crossLines(code, durl) {
  var variants = codeVariants(code);
  if (!variants.length) return [];
  var details = [];
  var vi;
  for (vi = 0; vi < variants.length; vi++) details.push("https://javct.net/v/" + variants[vi]);
  for (vi = 0; vi < variants.length; vi++) details.push("https://javplayer.org/v/" + variants[vi]);
  for (vi = 0; vi < variants.length; vi++) details.push("https://pubjav.com/play/" + variants[vi]);
  var embeds = (await Promise.all(details.map(function (du) { return sessEmbedFast(du, "F4"); }))).filter(Boolean);
  var seenE = {};
  embeds = embeds.filter(function (e) { if (seenE[e]) return false; seenE[e] = true; return true; });
  var lines = [];
  for (var ei = 0; ei < embeds.slice(0, 2).length; ei++) {
    var wu = F4_WORKER + "/f4?u=" + encodeURIComponent(embeds[ei]) + "&r=" + encodeURIComponent(durl);
    try {
      var mt = await fetchOnce(wu, "");
      if (!mt || mt.indexOf("#EXTM3U") < 0) continue;
      var ml = mt.split("\n");
      var vars = [];
      for (var i = 0; i < ml.length; i++) {
        var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
        var nl = t(ml[i + 1] || "");
        if (nl && nl.charAt(0) !== "#") {
          var vu = nl.indexOf("http") === 0 ? nl : wu.slice(0, wu.lastIndexOf("/") + 1) + nl;
          vars.push({ h: mm ? parseInt(mm[2], 10) : 0, url: vu });
        }
      }
      if (vars.length) {
        var hi = vars.filter(function (v) { return v.h >= 720; });
        var use = hi.length ? hi : vars.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
        use.sort(function (a, b) { return b.h - a.h; });
        for (var j = 0; j < use.length; j++) lines.push({ label: use[j].h ? use[j].h + "p" : "HLS", url: use[j].url });
      } else lines.push({ label: "HLS", url: wu });
      if (lines.length) break;
    } catch (e) { /* 下一嵌页 */ }
  }
  return lines;
}
async function abyssLines(playerUrl) {
  try {
    var r = await Widget.http.get(ABYSS + "?mode=abyssinfo&u=" + encodeURIComponent(playerUrl), {
      headers: { "User-Agent": UA, "Accept": "application/json" }, timeout: 20000
    });
    var j = JSON.parse(String((r && r.data) || ""));
    if (!j || !j.ok || !Array.isArray(j.sources) || !j.sources.length) return [];
    var tiers = j.sources.slice().sort(function (a, b) { return (b.res_id || 0) - (a.res_id || 0); });
    var hi = tiers.filter(function (s) { return parseInt(s.label, 10) >= 720; });
    var use = hi.length ? hi : tiers.slice(0, 1);
    return use.map(function (s) {
      return { label: s.label, url: ABYSS + "?mode=abyss&res=" + encodeURIComponent(s.label) + "&u=" + encodeURIComponent(playerUrl) };
    });
  } catch (e) { return []; }
}
function subExtractCode(text) {
  var s = String(text || "").toUpperCase().replace(/[._]/g, " ").replace(/\s+/g, " ");
  var pats = [
    /\bFC2(?:[- ]?PPV)?[- ]?\d{5,8}\b/,
    /\bCARIBBEANCOM[- ]?\d{6}[- ]?\d{3}\b/,
    /\b1PONDO[- ]?\d{6,8}\b/,
    /\bHEYZO[- ]?\d{3,6}\b/,
    /\b[A-Z]{2,10}[- ]\d{2,8}[A-Z]?\b/,
    /\b[A-Z]{2,10}\d{2,8}[A-Z]?\b/
  ];
  for (var i = 0; i < pats.length; i++) {
    var m = s.match(pats[i]);
    if (m) {
      var code = m[0].replace(/\s+/g, "-").replace(/-+/g, "-");
      if (code.indexOf("CARIBBEANCOM-") === 0) code = code.slice("CARIBBEANCOM-".length);
      return code;
    }
  }
  return "";
}
var mintCache = {};
async function resolveDetail(durl) {
  var hit = mintCache[durl];
  if (hit && Date.now() - hit.ts < 120000) return hit.out;
  var html = await fetchParsed(durl, function (h) { return (h.indexOf("og:title") >= 0 || h.indexOf("fp-embed") >= 0) ? h : null; });
  if (!html) return null;
  var title = clean((html.match(/og:title" content="([^"]+)"/i) || [])[1] || (html.match(/<title>([^<]+)/i) || [])[1] || "WatchFreeJAV");
  var pic = absUrl((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var unesc = html.replace(/\\u0022/g, '"').replace(/\\u003c/gi, "<").replace(/\\u003e/gi, ">");
  var embed = (unesc.match(/<iframe[^>]+src="(https:\/\/[^"]+\/\?v=[A-Za-z0-9_-]+)"/i) || [])[1]
    || (unesc.match(/https:\/\/[a-z0-9.-]+\/\?v=[A-Za-z0-9_-]+/i) || [])[0] || "";
  var code = subExtractCode(title) || subExtractCode(decodeURIComponent(durl));
  var both = await Promise.all([
    embed ? abyssLines(embed) : Promise.resolve([]),
    code ? crossLines(code, durl) : Promise.resolve([])
  ]);
  var lines = both[0].slice();
  var used = {};
  lines.forEach(function (l) { used[l.label] = true; });
  both[1].forEach(function (l) { lines.push({ label: used[l.label] ? "跨源" + l.label : l.label, url: l.url }); });
  var genres = [];
  var gseen = {};
  var gre = /href="(https:\/\/s29\.watchfreejavonline\.co\/category\/[^"]+)"[^>]*rel="category[^"]*"[^>]*>([^<]{1,40})</gi;
  var gm;
  while ((gm = gre.exec(html)) !== null) {
    if (gseen[gm[1]]) continue;
    gseen[gm[1]] = true;
    genres.push({ title: clean(gm[2]), link: gm[1] });
  }
  var related = parseCards(html).filter(function (c) { return c.id !== durl; }).slice(0, 12);
  var out = { title: title, pic: pic, lines: lines, genres: genres, related: related };
  mintCache[durl] = { ts: Date.now(), out: out };
  return out;
}
async function loadList(params) {
  var cat = t(params && params.cat) || "latest";
  var page = Math.max(1, parseInt(params && params.page, 10) || 1);
  var base = SITE + "/";
  if (cat.indexOf("cat") === 0) {
    var idx = parseInt(cat.slice(3), 10);
    if (CATS[idx]) base = CATS[idx][1];
  }
  var url = base + (page > 1 ? "page/" + page + "/" : "");
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
async function loadDetail(id) {
  var durl = t(typeof id === "string" ? id : (id && id.id));
  var info = await resolveDetail(durl);
  if (!info) {
    return { id: durl, type: "detail", title: "WatchFreeJAV", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var episodes = info.lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, seasonNumber: 1, customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } };
  });
  return {
    id: durl, type: "detail", title: info.title, name: info.title,
    coverUrl: info.pic, posterPath: info.pic, backdropPath: info.pic,
    description: info.title, link: durl, mediaType: "movie",
    genreItems: info.genres, relatedItems: info.related, episodeItems: episodes
  };
}
async function loadResource(params) {
  var id = t(params && params.id);
  var at = id.lastIndexOf("@@");
  if (at < 0) return [{ name: "播放", url: id, playerType: "app" }];
  var durl = id.slice(0, at), label = id.slice(at + 2);
  var info = await resolveDetail(durl);
  var lines = (info && info.lines) || [];
  var hit = lines.filter(function (l) { return l.label === label; })[0] || lines[0];
  if (!hit) return [];
  return [{ name: hit.label, url: hit.url, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } }];
}
async function search(params) {
  var wd = t(params && params.keyword);
  var page = Math.max(1, parseInt(params && params.page, 10) || 1);
  if (!wd) return [];
  var url = SITE + "/" + (page > 1 ? "page/" + page + "/" : "") + "?s=" + encodeURIComponent(wd);
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
