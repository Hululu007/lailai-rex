// ssis1 for REX (lai_ssis1 v1.0.1)
// 2026-12-09 新增：ssis1.cc（整页 XOR 加密，密钥在页面内，纯 JS 解密）。
// 最新 + 站方导航 8 个真专题 + 分类（全部 36 个专题筛选卡快照，按视频数降序）；
// 详情 data-video-url 直出 m3u8，master 拆档、SPS 实测标线（只留 720p 及以上、无则最高档）；
// 取数直连优先，失败落 dfetch 中转、再落 jina HTML，按解析结果验收。

var SITE = "https://ssis1.cc";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var TOPICS = [
  ["中文字幕", 14], ["亚洲无码", 18], ["亚洲有码", 11], ["日本精品", 6],
  ["女优系列", 5], ["巨乳美乳", 7], ["制服丝袜", 40], ["欧美精品", 15]
];
var CATS = [
  ["网曝门", "/topic?id=22"], ["亚洲无码", "/topic?id=18"], ["精品推荐", "/topic?id=43"],
  ["主播直播", "/topic?id=24"], ["女优系列", "/topic?id=5"], ["口交颜射", "/topic?id=9"],
  ["Cosplay", "/topic?id=30"], ["自拍偷拍", "/topic?id=38"], ["网红流出", "/topic?id=37"],
  ["素人自拍", "/topic?id=36"], ["恋腿狂魔", "/topic?id=8"], ["欺辱凌辱", "/topic?id=10"],
  ["风情旗袍", "/topic?id=12"], ["剧情介绍", "/topic?id=25"], ["东南亚AV", "/topic?id=3"],
  ["多人多P", "/topic?id=29"], ["闷骚护士", "/topic?id=41"], ["伦理三级", "/topic?id=20"],
  ["唯美港姐", "/topic?id=26"], ["台湾辣妹", "/topic?id=21"], ["可爱学生", "/topic?id=31"],
  ["女同性恋", "/topic?id=34"], ["韩国御姐", "/topic?id=13"], ["野外露出", "/topic?id=28"],
  ["瑜伽裤", "/topic?id=32"], ["古装扮演", "/topic?id=27"], ["兽耳系列", "/topic?id=33"],
  ["传媒出品", "/topic?id=19"], ["男同性恋", "/topic?id=17"], ["过膝袜", "/topic?id=47"],
  ["中文字幕", "/topic?id=14"], ["亚洲有码", "/topic?id=11"], ["制服丝袜", "/topic?id=40"],
  ["日本精品", "/topic?id=6"], ["巨乳美乳", "/topic?id=7"], ["欧美精品", "/topic?id=15"]
];
var CAT_OPTS = CATS.map(function (c) { return { title: c[0], value: c[1] }; });

WidgetMetadata = {
  id: "lai_ssis1",
  title: "ssis1",
  description: "ssis1：最新/专题/全站分类，真实档位可选",
  author: "lai",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "latest" },
      { name: "page", title: "页码", type: "page", value: "1" } ] }
  ].concat(TOPICS.map(function (tp) {
    return { title: tp[0], functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "topic" },
      { name: "topic", title: "专题", type: "constant", value: String(tp[1]) },
      { name: "page", title: "页码", type: "page", value: "1" } ] };
  })).concat([
    { title: "分类", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cats" },
      { name: "cat", title: "分类", type: "enumeration", value: CATS[0][1], enumOptions: CAT_OPTS },
      { name: "page", title: "页码", type: "page", value: "1" } ] }
  ]),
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
function absUrl(u) {
  u = t(u).replace(/\\\//g, "/");
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (/^https?:\/\//i.test(u)) return u;
  if (u.charAt(0) === "/") return SITE + u;
  return SITE + "/" + u;
}
function bodyOf(res) {
  if (!res || res.data == null) return "";
  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}
var B64CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64decodeBytes(s) {
  var bytes = [];
  var buf = 0, bits = 0;
  for (var i = 0; i < s.length; i++) {
    var ch = s.charAt(i);
    if (ch === "=") break;
    var v = B64CH.indexOf(ch);
    if (v < 0) continue;
    buf = (buf << 6) | v; bits += 6;
    if (bits >= 8) { bits -= 8; bytes.push((buf >> bits) & 255); }
  }
  return bytes;
}
function bytesToUtf8(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length;) {
    var b = bytes[i];
    if (b < 128) { out += String.fromCharCode(b); i++; }
    else if (b >= 194 && b < 224 && i + 1 < bytes.length) { out += String.fromCharCode(((b & 31) << 6) | (bytes[i + 1] & 63)); i += 2; }
    else if (b >= 224 && b < 240 && i + 2 < bytes.length) { out += String.fromCharCode(((b & 15) << 12) | ((bytes[i + 1] & 63) << 6) | (bytes[i + 2] & 63)); i += 3; }
    else if (b >= 240 && i + 3 < bytes.length) {
      var cp = ((b & 7) << 18) | ((bytes[i + 1] & 63) << 12) | ((bytes[i + 2] & 63) << 6) | (bytes[i + 3] & 63);
      cp -= 65536;
      out += String.fromCharCode(55296 + (cp >> 10), 56320 + (cp & 1023));
      i += 4;
    } else i++;
  }
  return out;
}
function decryptPage(html) {
  var km = html.match(/CRYPT_KEY\s*=\s*"([^"]+)"/);
  var bm = html.match(/h\s*=\s*decrypt\('([A-Za-z0-9+/=]+)'\)/);
  if (!km || !bm) return html;
  var key = km[1];
  var raw = b64decodeBytes(bm[1]);
  var bytes = [];
  for (var i = 0; i < raw.length; i++) bytes.push(raw[i] ^ (key.charCodeAt(i % key.length) & 255));
  return bytesToUtf8(bytes);
}
async function fetchOnce(url, referer, jinaHtml) {
  var headers = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" };
  if (referer) headers.Referer = referer;
  if (jinaHtml) headers["x-respond-with"] = "html";
  var res = await Widget.http.get(url, { headers: headers, timeout: 20000 });
  return decryptPage(bodyOf(res));
}
async function fetchParsed(url, parser) {
  // 2026-12-18: parallel legs, first parse-ok wins (serial could exceed app limit).
  var legs = [
    function () { return fetchOnce(url, SITE + "/"); },
    function () { return fetchOnce(DFETCH + encodeURIComponent(url), ""); },
    function () { return fetchOnce("https://r.jina.ai/" + url, "", true); }
  ];
  return await new Promise(function (resolve) {
    var pending = legs.length, done = false, lastParsed = null;
    function finish() { if (!done) { done = true; resolve(lastParsed); } }
    legs.forEach(function (leg) {
      Promise.resolve().then(leg).then(function (html) {
        if (done) return;
        if (html) {
          var parsed = null;
          try { parsed = parser(html); } catch (e) { parsed = null; }
          if (lastParsed == null) lastParsed = parsed;
          var ok = Array.isArray(parsed) ? parsed.length > 0 : !!parsed;
          if (ok) { done = true; resolve(parsed); return; }
        }
        if (--pending <= 0) finish();
      }).catch(function () { if (--pending <= 0) finish(); });
    });
  });
}
function parseCards(html) {
  var list = [];
  var seen = {};
  var re = /<a[^>]+href="(\/watch\?id=\d+)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var id = SITE + m[1];
    if (seen[id]) continue;
    var win = html.slice(Math.max(0, m.index - 200), m.index + 1400);
    var title = clean((m[0].match(/title="([^"]+)"/i) || [])[1] || (win.match(/<img[^>]+alt="([^"]+)"/i) || [])[1] || (win.match(/class="[^"]*title[^"]*"[^>]*>([^<]+)</i) || [])[1] || "");
    if (!title) continue;
    var pic = (win.match(/<img[^>]+src="(https:[^"]+)"/i) || [])[1] || "";
    seen[id] = true;
    list.push({ id: id, type: "url", title: title, posterPath: absUrl(pic), coverUrl: absUrl(pic), backdropPath: absUrl(pic), link: id, mediaType: "movie" });
  }
  return list;
}
var seenPages = {};
function dedupePages(key, page, items) {
  if (page === 1) seenPages[key] = {};
  var seen = seenPages[key] || {};
  var out = [];
  (items || []).forEach(function (it) { if (it && !seen[it.id]) { seen[it.id] = true; out.push(it); } });
  seenPages[key] = seen;
  return out;
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var kind = t(params.kind || "latest");
  var url;
  if (kind === "topic") url = SITE + "/topic?id=" + t(params.topic) + "&page=" + page;
  else if (kind === "cats") url = SITE + (t(params.cat) || CATS[0][1]) + "&page=" + page;
  else url = SITE + "/home?page=" + page;
  var list = await fetchParsed(url, parseCards);
  return dedupePages(kind + "|" + t(params.topic) + "|" + t(params.cat), page, list || []);
}
async function search(params) {
  params = params || {};
  var kw = t(params.keyword);
  if (!kw) return [];
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var url = SITE + "/search?q=" + encodeURIComponent(kw) + "&page=" + page;
  var list = await fetchParsed(url, parseCards);
  return dedupePages("search|" + kw, page, list || []);
}
function BitReader(bytes) { this.b = bytes; this.pos = 0; }
BitReader.prototype.bit = function () { var byte = this.b[this.pos >> 3] || 0; var v = (byte >> (7 - (this.pos & 7))) & 1; this.pos++; return v; };
BitReader.prototype.u = function (n) { var v = 0; for (var i = 0; i < n; i++) v = (v << 1) | this.bit(); return v; };
BitReader.prototype.ue = function () { var z = 0; while (z < 32 && this.bit() === 0) z++; return (1 << z) - 1 + this.u(z); };
BitReader.prototype.se = function () { var v = this.ue(); return (v & 1) ? (v + 1) >> 1 : -(v >> 1); };
function parseSps(rbsp) {
  try {
    if (!rbsp || rbsp.length < 4) return null;
    var br = new BitReader(rbsp);
    var profile = br.u(8); if (!profile) return null;
    br.u(8); br.u(8); br.ue();
    var chroma = 1; var separate = 0;
    if ([100, 110, 122, 244, 44, 83, 86, 118, 128, 138, 139, 134, 135].indexOf(profile) >= 0) {
      chroma = br.ue(); if (chroma === 3) separate = br.bit();
      br.ue(); br.ue(); br.bit();
      if (br.bit()) {
        var count = chroma !== 3 ? 8 : 12;
        for (var i = 0; i < count; i++) if (br.bit()) { var size = i < 6 ? 16 : 64; var last = 8; var next = 8; for (var j = 0; j < size; j++) { if (next) { var d = br.se(); next = (last + d + 256) % 256; } last = next || last; } }
      }
    }
    br.ue();
    var pocType = br.ue();
    if (pocType === 0) br.ue(); else if (pocType === 1) { br.bit(); br.se(); br.se(); var n = br.ue(); for (var i2 = 0; i2 < n; i2++) br.se(); }
    br.ue(); br.bit();
    var wMbs = br.ue() + 1; var hMap = br.ue() + 1;
    var frameOnly = br.bit();
    if (!frameOnly) br.bit();
    br.bit();
    var cl = 0; var cr = 0; var ct = 0; var cb = 0;
    if (br.bit()) { cl = br.ue(); cr = br.ue(); ct = br.ue(); cb = br.ue(); }
    var subW = 1; var subH = 1;
    if (chroma === 1) { subW = 2; subH = 2; } else if (chroma === 2) { subW = 2; subH = 1; }
    if (separate) { subW = 1; subH = 1; }
    var cropX = chroma === 0 ? 1 : subW;
    var cropY = chroma === 0 ? (2 - frameOnly) : subH * (2 - frameOnly);
    var w = wMbs * 16 - cropX * (cl + cr);
    var h = (2 - frameOnly) * hMap * 16 - cropY * (ct + cb);
    return w > 0 && h > 0 ? { w: w, h: h } : null;
  } catch (e) { return null; }
}
function rbspFromNal(bytes, start, end) {
  var out = [];
  for (var i = start; i < end; i++) {
    if (i + 2 < end && bytes[i] === 0 && bytes[i + 1] === 0 && bytes[i + 2] === 3) { out.push(0, 0); i += 2; } else out.push(bytes[i]);
  }
  return out;
}
function findSpsDims(bytes) {
  if (!bytes || !bytes.length) return null;
  var starts = [];
  for (var i = 0; i + 3 < bytes.length; i++) {
    if (i + 4 < bytes.length && bytes[i] === 0 && bytes[i + 1] === 0 && bytes[i + 2] === 0 && bytes[i + 3] === 1) { starts.push({ p: i + 4, code: i }); i += 3; }
    else if (bytes[i] === 0 && bytes[i + 1] === 0 && bytes[i + 2] === 1) { starts.push({ p: i + 3, code: i }); i += 2; }
  }
  for (var s = 0; s < starts.length; s++) {
    var p = starts[s].p; if (p >= bytes.length) continue;
    if ((bytes[p] & 31) !== 7) continue;
    var end = s + 1 < starts.length ? starts[s + 1].code : bytes.length;
    var dims = parseSps(rbspFromNal(bytes, p + 1, end));
    if (dims) return dims;
  }
  return null;
}
function spsHeightOf(str) {
  var bytes = [];
  var s = String(str || "");
  for (var i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i) & 255);
  var dims = findSpsDims(bytes);
  return dims ? dims.h : 0;
}
async function probeVariantHeight(url) {
  try {
    var mt = await fetchOnce(url, SITE + "/");
    if (!mt || mt.indexOf("#EXTM3U") < 0) return 0;
    var seg = (mt.match(/^https?:[^\n]+/m) || [])[0];
    if (!seg) return 0;
    var res = await Widget.http.get(seg.trim(), { headers: { "User-Agent": UA, "Referer": SITE + "/", "Range": "bytes=0-262143" }, timeout: 15000 });
    return spsHeightOf(bodyOf(res));
  } catch (e) { return 0; }
}
async function expandMaster(master) {
  try {
    var mt = await fetchOnce(master, SITE + "/");
    if (!mt || mt.indexOf("#EXTM3U") < 0) return [{ label: "HLS", url: master }];
    var vars = [];
    var ml = mt.split("\n");
    for (var i = 0; i < ml.length; i++) {
      if (ml[i].indexOf("#EXT-X-STREAM-INF") === 0) {
        var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
        var nl = t(ml[i + 1] || "");
        if (nl && nl.charAt(0) !== "#") vars.push({ h: mm ? parseInt(mm[2], 10) : 0, url: nl.indexOf("http") === 0 ? nl : master.slice(0, master.lastIndexOf("/") + 1) + nl });
      }
    }
    if (!vars.length) {
      var h = await probeVariantHeight(master);
      return [{ label: h ? h + "p" : "HLS", url: master }];
    }
    var probed = await Promise.all(vars.slice(0, 6).map(async function (v) {
      var ph = await probeVariantHeight(v.url);
      return { h: ph || v.h, url: v.url };
    }));
    var byH = {};
    probed.forEach(function (v) { if (!byH[v.h]) byH[v.h] = v; });
    var pool = Object.keys(byH).map(function (k) { return byH[k]; }).sort(function (a, b) { return b.h - a.h; });
    if (pool.some(function (v) { return v.h >= 720; })) pool = pool.filter(function (v) { return v.h >= 720; });
    else if (pool.length && pool[0].h > 0) pool = pool.slice(0, 1);
    return pool.map(function (v) { return { label: v.h ? v.h + "p" : "HLS", url: v.url }; });
  } catch (e) { return [{ label: "HLS", url: master }]; }
}
var mintCache = {};
async function resolveDetail(durl) {
  var hit = mintCache[durl];
  if (hit && Date.now() - hit.ts < 120000) return hit.out;
  var html = await fetchParsed(durl, function (h) { return h.indexOf("data-video-url") >= 0 ? h : null; });
  if (!html) return null;
  var title = clean((html.match(/<img[^>]+alt="([^"]+)"/i) || [])[1] || (html.match(/og:title" content="([^"]+)"/i) || [])[1] || "ssis1");
  var pic = absUrl((html.match(/<img[^>]+src="(https:[^"]+)"/i) || [])[1] || "");
  var master = (html.match(/data-video-url="([^"]+)"/) || [])[1] || "";
  var lines = [];
  if (master) lines = await expandMaster(master);
  var related = parseCards(html).filter(function (it) { return it.id !== durl; }).slice(0, 12);
  var out = { title: title, pic: pic, lines: lines, related: related };
  mintCache[durl] = { ts: Date.now(), out: out };
  return out;
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var info = await resolveDetail(durl);
  if (!info) {
    return { id: durl, type: "detail", title: "ssis1", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var episodes = info.lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } };
  });
  var ret = { id: durl, type: "detail", title: info.title, posterPath: info.pic, coverUrl: info.pic, backdropPath: info.pic,
    description: info.title, link: durl, mediaType: "movie", episodeItems: episodes };
  if (info.pic) ret.backdropPaths = [info.pic];
  if (info.related.length) ret.relatedItems = info.related;
  return ret;
}
function subExtractCode(text) {
  var s = String(text || "");
  var m = s.match(/\b([A-Za-z]{2,6})[-_ ]?(\d{2,5})\b/);
  return m ? (m[1] + "-" + m[2]) : "";
}
async function loadResource(params) {
  try {
    var rawLink = String((params && (params.link || params.id || params.url)) || "");
    if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
    var atIdx = rawLink.indexOf("@@");
    if (atIdx > 0) {
      var durl0 = rawLink.slice(0, atIdx);
      var wantLab = rawLink.slice(atIdx + 2);
      delete mintCache[durl0];
      var dd0 = await loadDetail(durl0);
      var eps0 = (dd0 && dd0.episodeItems) || [];
      var out0 = [];
      for (var ei = 0; ei < eps0.length; ei++) {
        if (eps0[ei].title === wantLab) out0.push(eps0[ei]);
      }
      return out0.length ? out0 : eps0;
    }
    var fields = [params && params.title, params && params.seriesName, params && params.description, params && params.name, rawLink];
    var code = "";
    for (var fi = 0; fi < fields.length; fi++) { code = subExtractCode(String(fields[fi] || "")); if (code) break; }
    if (!code) {
      var dd = await loadDetail(rawLink);
      return (dd && dd.episodeItems) || [];
    }
    var hits = await search({ keyword: code, page: 1 });
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    var target = "";
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      var lk = String(it.link || it.id || "");
      if (!lk) continue;
      var cc = subExtractCode(String(it.title || "")).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
    }
    if (!target) return [];
    var dd2 = await loadDetail(target);
    var rows = [];
    var eps = (dd2 && dd2.episodeItems) || [];
    for (var i = 0; i < eps.length; i++) {
      var e = eps[i] || {};
      if (e.videoUrl) rows.push({ name: String(e.title || "播放"), url: e.videoUrl, playerType: e.playerType || "system", customHeaders: e.customHeaders });
    }
    return rows;
  } catch (e) { return []; }
}
