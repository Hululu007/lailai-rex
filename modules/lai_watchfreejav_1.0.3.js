// WatchFreeJAV — watchfreejavonline.co（WordPress JAV/Korean 站，sN 主机轮换，动态解析现行主机）
// 1.0.1：站方 s29→s30 迁移修复（通用主机解析+动态 base）、直连/中转并行竞速、加标签模块（100 卡）
// 播放链：详情 fp-embed 藏 Abyss 嵌页（主机轮换，/?v=slug），Abyss 真实档位走
// dfetch mode=abyss 中转（分片拼接+头 65536 字节解密）；有番号标题另加跨源 F4 线。
var SITE = "https://s29.watchfreejavonline.co";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var ABYSS = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch";
var SESS_URL = "https://f4-sess-acme-a76e1.vercel.app/api/sess";
var F4_WORKER = "https://sextb-hls.li768435813.workers.dev";
var CATS = [
  ["한국", "/category/live-webcam-korean-bj/"],
  ["한국 Korean Amateur", "/category/%ed%95%9c%ea%b5%ad-korean-amateur/"],
  ["Korean BJ", "/category/korean-bj/"],
  ["몰카 Voyeur", "/category/%eb%aa%b0%ec%b9%b4-voyeur/"],
  ["IP캠", "/category/ip%ec%ba%a0/"],
  ["Japanese JAV", "/category/censored/"],
  ["JAV", "/category/jav/"],
  ["Onlyfans", "/category/onlyfans/"],
  ["韓國芸能界の悲慘な事情", "/category/%e9%9f%93%e5%9c%8b%e8%8a%b8%e8%83%bd%e7%95%8c%e3%81%ae%e6%82%b2%e6%85%98%e3%81%aa%e4%ba%8b%e6%83%85/"],
  ["동양 ASIAN OTHERS", "/category/uncategorized/"],
  ["동양 asian others", "/category/%eb%8f%99%ec%96%91-asian-others/"]
];

var TAGS = [["独演", "solowork"], ["中出", "creampie"], ["巨乳", "big-tits"], ["数码马赛克", "digital-mosaic"], ["人妻", "married-woman"], ["美少女", "beautiful-girl"], ["淫乱", "slut"], ["熟女", "mature-woman"], ["口交", "blow"], ["寝取", "cuckold"], ["苗条", "slender"], ["三人行", "3p-4p"], ["乳交", "titty-fuck"], ["潮吹", "squirting"], ["剧情", "drama"], ["重口味", "nasty-hardcore"], ["4小时+", "4hr"], ["女生", "school-girls"], ["颜射", "facials"], ["姐姐", "older-sister"], ["素人", "amateur"], ["美乳", "breasts"], ["骑乘", "cowgirl"], ["出道作", "debut-production"], ["主观视角", "pov"], ["巨尻", "huge-butt"], ["出轨", "affair"], ["接吻", "kiss"], ["办公室女郎", "ol"], ["纪录片", "documentary"], ["制服", "uniform"], ["Risky Mosaic", "risky-mosaic"], ["Best, Omnibus", "best-omnibus"], ["乱伦", "incest"], ["Dirty Words", "dirty-words"], ["Deep Throating", "deep-throating"], ["Butt", "butt"], ["Sweat", "sweat"], ["Entertainer", "entertainer"], ["Humiliation", "humiliation"], ["Abuse", "abuse"], ["手交", "handjob"], ["Subjectivity", "subjectivity"], ["Prostitutes", "prostitutes"], ["Beauty Shop", "beauty-shop"], ["自慰", "masturbation"], ["Gal", "gal"], ["Hot Spring", "hot-spring"], ["角色扮演", "cosplay"], ["Huge Cock", "huge-cock"], ["姐妹", "sister"], ["Female Teacher", "female-teacher"], ["Female College Student", "female-college-student"], ["Submissive Men", "submissive-men"], ["Restraint", "restraint"], ["Pantyhose", "pantyhose"], ["Image Video", "image-video"], ["Tits", "tits"], ["Shaved", "shaved"], ["偷窥", "voyeur"], ["Other Fetish", "other-fetish"], ["Busty Fetish", "busty-fetish"], ["Promiscuity", "promiscuity"], ["Various Professions", "various-professions"], ["Tanaka Nene", "tanaka-nene"], ["肛交", "anal"], ["Toy", "toy"], ["Urination", "urination"], ["Tall", "tall"], ["按摩", "massage"], ["Lotion", "lotion"], ["Planning", "planning"], ["Fukada Eimi", "fukada-eimi"], ["BBW", "bbw"], ["Bukkake", "bukkake"], ["Nampa", "nampa"], ["Virgin Man", "virgin-man"], ["Hanazawa Himari", "hanazawa-himari"], ["内衣", "lingerie"], ["Girl", "girl"], ["Tsujii Honoka", "tsujii-honoka"], ["Bride, Young Wife", "bride-young-wife"], ["Outdoors", "outdoors"], ["女同", "lesbian"], ["SM", "sm"], ["Underwear", "underwear"], ["Shinoda Yuu", "shinoda-yuu"], ["Restraints", "restraints"], ["Cunnilingus", "cunnilingus"], ["Electric Massager", "electric-massager"], ["Mitani Akari", "mitani-akari"], ["Fan Appreciation", "fan-appreciation"], ["Yamamoto Shuri", "yamamoto-shuri"], ["Hoshina Ai", "hoshina-ai"], ["School Swimsuit", "school-swimsuit"], ["Leg Fetish", "leg-fetish"], ["Original Collaboration", "original-collaboration"], ["Aimi Rika", "aimi-rika"], ["护士", "nurse"], ["School Uniform", "school-uniform"]];

WidgetMetadata = {
  id: "lai_watchfreejav",
  title: "WatchFreeJAV",
  description: "WatchFreeJAV 视频源（Abyss 真实档位 + 跨源 F4 + 标签筛选）",
  author: "lai",
  version: "1.0.3",
  requiredVersion: "0.0.1",
  modules: [{ title: "最新更新", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page" }] }]
    .concat(CATS.map(function (c, i) {
      return { title: c[0], functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "cat" + i }, { name: "page", title: "页码", type: "page" }] };
    }))
    .concat([{ title: "标签", functionName: "loadList", type: "list", params: [
      { name: "cat", title: "分类", type: "constant", value: "tags" },
      { name: "tag", title: "标签", type: "enumeration", value: "big-tits", enumOptions: TAGS.map(function (tg) { return { title: tg[0], value: tg[1] }; }) },
      { name: "page", title: "页码", type: "page" }
    ] }]),
  search: { title: "搜索", functionName: "search", params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] }
};

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, function (m, n) { try { return String.fromCodePoint(parseInt(n, 10)); } catch (e) { return " "; } })
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, n) { try { return String.fromCodePoint(parseInt(n, 16)); } catch (e) { return " "; } })
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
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
  async function tryLeg(fn) {
    var html = "";
    try { html = await fn(); } catch (e) { html = ""; }
    if (!html) return null;
    try { return parser(html); } catch (e) { return null; }
  }
  function okOf(p) { return Array.isArray(p) ? p.length > 0 : !!p; }
  var p1 = tryLeg(function () { return fetchOnce(url, SITE + "/"); });
  var p2 = tryLeg(function () { return fetchOnce(DFETCH + encodeURIComponent(url), ""); });
  var first = await Promise.race([p1, p2]);
  if (okOf(first)) return first;
  var both = await Promise.all([p1, p2]);
  var second = both.find(okOf) || both[0] || both[1];
  if (okOf(second)) return second;
  var third = await tryLeg(function () { return fetchOnce("https://r.jina.ai/" + url, "", true); });
  return okOf(third) ? third : (second || third);
}
var baseCache = null;
async function resolveBase() {
  if (baseCache && Date.now() - baseCache.ts < 600000) return baseCache.base;
  var base = await fetchParsed(SITE + "/", function (h) {
    var m = h.match(/href="(https:\/\/[a-z0-9]+\.watchfreejavonline\.co)\//i);
    return m ? m[1] : null;
  });
  baseCache = { ts: Date.now(), base: base || SITE };
  return baseCache.base;
}
function parseCards(html) {
  var list = [];
  var seen = {};
  var blocks = html.split(/<article[^>]*>/i).slice(1);
  for (var i = 0; i < blocks.length; i++) {
    var b = blocks[i];
    var um = b.match(/href="(https:\/\/[a-z0-9]+\.watchfreejavonline\.co\/[a-z0-9%][^"]*\/)"/i);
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

function unpackPacker(html) {
  var m = html.match(/eval\(function\(p,a,c,k,e,d\)\{[\s\S]*?\}\('([\s\S]*?)',(\d+),(\d+),'([^']*)'\.split\('\|'\)/);
  if (!m) return "";
  var p = m[1]; var a = parseInt(m[2], 10); var c = parseInt(m[3], 10); var k = m[4].split("|");
  var e = function (n) { return (n < a ? "" : e(parseInt(n / a, 10))) + ((n % a) > 35 ? String.fromCharCode((n % a) + 29) : (n % a).toString(36)); };
  for (var i = c - 1; i >= 0; i--) { if (k[i]) p = p.replace(new RegExp("\\b" + e(i) + "\\b", "g"), k[i]); }
  return p;
}
async function hlsTierLines(master, referer) {
  var mt = "";
  try { mt = await fetchOnce(master, referer); } catch (e) { mt = ""; }
  if (!mt || mt.indexOf("#EXTM3U") < 0) {
    try { mt = await fetchOnce(DFETCH + encodeURIComponent(master), ""); } catch (e) { mt = ""; }
  }
  if (!mt || mt.indexOf("#EXTM3U") < 0) return [];
  var ml = mt.split("\n");
  var vars = [];
  for (var i = 0; i < ml.length; i++) {
    var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
    var nl = (ml[i + 1] || "").trim();
    if (nl && nl.charAt(0) !== "#") vars.push({ w: mm ? parseInt(mm[1], 10) : 0, h: mm ? parseInt(mm[2], 10) : 0, url: new URL(nl, master).href });
  }
  if (!vars.length) return [{ label: "HLS", url: master }];
  vars.sort(function (a, b) { return b.h - a.h; });
  var hi = vars.filter(function (v) { return v.h >= 720; });
  var use = hi.length ? hi : vars.slice(0, 1);
  return use.map(function (v) { return { label: v.w && v.w < v.h ? v.w + "x" + v.h + "竖屏" : v.h + "p", url: v.url }; });
}
async function genericEmbedLines(embedUrl) {
  var origin = (embedUrl.match(/^(https?:\/\/[^/]+)/) || [])[1] || SITE;
  var html = await fetchParsed(embedUrl, function (h) { return (h.indexOf(".m3u8") >= 0 || h.indexOf("eval(function(p,a,c,k,e,d)") >= 0 || h.indexOf(".mp4") >= 0) ? h : null; });
  if (!html) return [];
  var master = (html.match(/file\s*:\s*["'](https?:\/\/[^"']+\.m3u8[^"']*)["']/) || [])[1] || "";
  if (!master) {
    var un = unpackPacker(html);
    if (un) master = (un.match(/file\s*:\s*["'](https?:\/\/[^"']+\.m3u8[^"']*)["']/) || un.match(/(https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*)/) || [])[1] || "";
  }
  if (!master) master = (html.match(/(https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*)/) || [])[1] || "";
  if (master) return hlsTierLines(master, origin + "/");
  var mp4 = (html.match(/file\s*:\s*["'](https?:\/\/[^"']+\.mp4[^"']*)["']/) || html.match(/(https?:\/\/[^\s"'<>\\]+\.mp4[^\s"'<>\\]*)/) || [])[1] || "";
  if (mp4) return [{ label: "MP4", url: mp4 }];
  return [];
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
  var fpM = unesc.match(/class="fp-embed">([\s\S]*?)<\/script>/i);
  var embed = "";
  if (fpM) {
    var fm = fpM[1].match(/src="(https?:\/\/[^"]+)"/i);
    if (fm) embed = fm[1];
  }
  if (!embed) embed = (unesc.match(/<iframe[^>]+src="(https:\/\/[^"]+\/\?v=[A-Za-z0-9_-]+)"/i) || [])[1]
    || (unesc.match(/https:\/\/[a-z0-9.-]+\/\?v=[A-Za-z0-9_-]+/i) || [])[0] || "";
  var isAbyss = /[?&]v=[A-Za-z0-9_-]+/.test(embed);
  var code = subExtractCode(title) || subExtractCode(decodeURIComponent(durl));
  var both = await Promise.all([
    embed ? (isAbyss ? abyssLines(embed) : genericEmbedLines(embed)) : Promise.resolve([]),
    code ? crossLines(code, durl) : Promise.resolve([])
  ]);
  var lines = both[0].slice();
  var used = {};
  lines.forEach(function (l) { used[l.label] = true; });
  both[1].forEach(function (l) { lines.push({ label: used[l.label] ? "跨源" + l.label : l.label, url: l.url }); });
  var genres = [];
  var gseen = {};
  var gre = /href="(https:\/\/[a-z0-9]+\.watchfreejavonline\.co\/category\/[^"]+)"[^>]*rel="category[^"]*"[^>]*>([^<]{1,40})</gi;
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
  var host = await resolveBase();
  var base = host + "/";
  if (cat === "tags") {
    var slug = t(params && params.tag) || "big-tits";
    base = host + "/tag/" + slug + "/";
  } else if (cat.indexOf("cat") === 0) {
    var idx = parseInt(cat.slice(3), 10);
    if (CATS[idx]) base = host + CATS[idx][1];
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
  var host = await resolveBase();
  var url = host + "/" + (page > 1 ? "page/" + page + "/" : "") + "?s=" + encodeURIComponent(wd);
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
