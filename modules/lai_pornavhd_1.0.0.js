// PornAVHD for REX (lai_pornavhd v1.0.0)
// 2026-12-08 新增：pornavhd.com（WordPress）。最新/热门/最多观看/最长 + 分类/演员筛选卡；
// 播放走 embedorigin.cc play 接口（中转腿优先，手机直连该接口被拦），HLS 主单按真实档位分集；
// FC2 番号标题在猫源侧挂字幕聚合，REX 侧集为真实可播地址。

var SITE = "https://pornavhd.com";
var PLAYER_ORIGIN = "https://video.playerrecord.cfd";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["Onlyfans", "onlyfans"], ["Twitter", "twitter"], ["FC2 PPV", "fc2"], ["MyFans", "myfans"]];
var ACTORS = ["retsu_dao", "072q", "toaru0509", "tokyosexstory", "dwa8jt", "aiko_ntr", "mura_murako", "2bisirifan", "kento_ntr76", "kazutora_fuku1", "xxxpushers", "yuci33", "yjxn001", "bu_ivv", "tuki_1154", "qiobnxingcai", "nyanoeexx", "cc007111", "lfeng1993", "hamar", "yuumeilyn", "slapetape", "175yq", "momoyih", "avabrooke", "bunny_una"];
var CAT_OPTS = [];
for (var _ci = 0; _ci < CATS.length; _ci++) CAT_OPTS.push({ title: CATS[_ci][0], value: CATS[_ci][1] });
var ACTOR_OPTS = [];
for (var _ai = 0; _ai < ACTORS.length; _ai++) ACTOR_OPTS.push({ title: ACTORS[_ai], value: ACTORS[_ai] });

WidgetMetadata = {
  id: "lai_pornavhd",
  title: "PornAVHD",
  description: "PornAVHD：最新/热门/最多观看/最长 + 分类/演员筛选，HLS 真实档位可选",
  author: "lai",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "latest" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "popular" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "最多观看", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "mostviewed" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "最长", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "longest" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "分类", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cats" },
      { name: "cat", title: "分类", type: "enumeration", value: CATS[0][1], enumOptions: CAT_OPTS },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "演员", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "actors" },
      { name: "actor", title: "演员", type: "enumeration", value: ACTORS[0], enumOptions: ACTOR_OPTS },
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
  var re = /<a[^>]+href="(https:\/\/pornavhd\.com\/\d{4}\/\d{2}\/\d{2}\/[^"]+)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var durl = m[1];
    if (seen[durl]) continue;
    var win = html.slice(m.index, m.index + 2600);
    var title = clean((m[0].match(/title="([^"]+)"/i) || [])[1] || (win.match(/<img[^>]+alt="([^"]+)"/i) || [])[1] || (win.match(/class="[^"]*title[^"]*"[^>]*>([^<]+)</i) || [])[1] || "");
    if (!title) continue;
    var pic = (win.match(/data-main-thumb="([^"]+)"/i) || win.match(/data-(?:original|src|lazy)="([^"]+)"/i) || win.match(/<img[^>]+src="(https:[^"]+)"/i) || [])[1] || "";
    seen[durl] = true;
    out.push({ id: durl, type: "url", title: title, posterPath: absUrl(pic), coverUrl: absUrl(pic), backdropPath: absUrl(pic), link: durl, description: "", mediaType: "movie" });
  }
  return out;
}
function listUrl(kind, page, params) {
  var p = page > 1 ? "page/" + page + "/" : "";
  if (kind === "cats") return SITE + "/category/" + t(params.cat) + "/" + p;
  if (kind === "actors") return SITE + "/actors/" + t(params.actor) + "/" + p;
  var f = kind === "popular" ? "popular" : kind === "mostviewed" ? "most-viewed" : kind === "longest" ? "longest" : "latest";
  return SITE + "/" + p + "?filter=" + f;
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var list = await fetchParsed(listUrl(t(params.kind || "latest"), page, params), parseCards);
  return list || [];
}
async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var url = SITE + "/" + (page > 1 ? "page/" + page + "/" : "") + "?s=" + encodeURIComponent(wd);
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
function spsHeight(buf) {
  try {
    var b = new Uint8Array(buf);
    var txt = "";
    for (var i = 0; i < Math.min(b.length, 4096); i++) txt += String.fromCharCode(b[i]);
    var idx = txt.indexOf("avcC");
    if (idx < 0) return 0;
    var spsLen = (b[idx + 11] << 8) | b[idx + 12];
    var sps = b.slice(idx + 13, idx + 13 + spsLen);
    var bits = [];
    var pos = 0;
    function bit() { var v = (sps[pos >> 3] >> (7 - (pos & 7))) & 1; pos++; return v; }
    function ue() { var z = 0; while (!bit()) z++; var v = 1; for (var i = 0; i < z; i++) v = (v << 1) | bit(); return v - 1; }
    function se() { var v = ue(); return (v & 1) ? (v + 1) / 2 : -v / 2; }
    pos = 8;
    ue(); ue(); ue();
    var profile = sps[1];
    if (profile === 100 || profile === 110 || profile === 122 || profile === 244 || profile === 44 || profile === 83 || profile === 86 || profile === 118 || profile === 128 || profile === 138 || profile === 139 || profile === 134 || profile === 135) {
      var chroma = ue();
      if (chroma === 3) bit();
      ue(); ue(); bit();
      if (bit()) { var n = chroma !== 3 ? 8 : 12; for (var i2 = 0; i2 < n; i2++) { if (bit()) { var size = i2 < 6 ? 16 : 64; var last = 8, next = 8; for (var j = 0; j < size; j++) { if (next) { var d = se(); next = (last + d + 256) % 256; } last = next || last; } } } }
    }
    ue(); ue();
    if (bit()) ue();
    ue();
    var orderType = ue();
    if (orderType === 0) ue(); else if (orderType === 1) { bit(); se(); se(); var cyc = ue(); for (var i3 = 0; i3 < cyc; i3++) se(); }
    ue(); bit();
    var wMb = ue() + 1;
    var hMb = ue() + 1;
    var frameMbs = bit();
    if (!frameMbs) bit();
    bit();
    var cropL = 0, cropR = 0, cropT = 0, cropB = 0;
    if (bit()) { cropL = ue(); cropR = ue(); cropT = ue(); cropB = ue(); }
    var w = wMb * 16 - (cropL + cropR) * 2;
    var h = (2 - frameMbs) * hMb * 16 - (cropT + cropB) * 2;
    return h > 0 && h < 5000 ? h : 0;
  } catch (e) { return 0; }
}
async function probeSegHeight(variantUrl) {
  try {
    var vt = "";
    var vurls = [DFETCH + encodeURIComponent(variantUrl), variantUrl];
    for (var vi = 0; vi < vurls.length; vi++) {
      try {
        var vr = await Widget.http.get(vurls[vi], { headers: { "User-Agent": UA, Referer: PLAYER_ORIGIN + "/" }, timeout: 10000 });
        var tx = bodyOf(vr);
        if (tx.indexOf("#EXTM3U") >= 0) { vt = tx; break; }
      } catch (e) { /* 下一腿 */ }
    }
    if (!vt) return 0;
    var seg = (vt.match(/^[^#\n][^\n]*/m) || [])[0];
    if (!seg) return 0;
    var segUrl = new URL(seg.trim(), variantUrl).href;
    var sr = await Widget.http.get(segUrl, { headers: { "User-Agent": UA, Referer: PLAYER_ORIGIN + "/", Range: "bytes=0-65535" }, timeout: 12000 });
    var buf = sr && sr.data;
    if (typeof buf === "string") {
      var arr = new Uint8Array(buf.length);
      for (var i = 0; i < buf.length; i++) arr[i] = buf.charCodeAt(i) & 255;
      buf = arr.buffer;
    }
    return spsHeight(buf);
  } catch (e) { return 0; }
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return h.indexOf("playerrecord") >= 0 || h.indexOf("og:title") >= 0 ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "PornAVHD", link: durl, mediaType: "movie",
      episodeItems: [{ id: durl + "@@原页", type: "url", title: "原页", videoUrl: durl, playerType: "app" }] };
  }
  var name = clean((html.match(/og:title" content="([^"]+)"/i) || [])[1] || (html.match(/<title>([^<]+)/i) || [])[1] || "PornAVHD");
  var pic = absUrl((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var code = (html.match(/video\.playerrecord\.cfd\/e\/([a-z0-9]+)/i) || [])[1] || "";
  var lines = [];
  if (code) {
    var playUrl = "https://embedorigin.cc/app/v1/play/" + code + "?embed=1&ref=" + encodeURIComponent(PLAYER_ORIGIN + "/e/" + code);
    var info = null;
    var apiUrls = [DFETCH + encodeURIComponent(playUrl), playUrl];
    for (var ai = 0; ai < apiUrls.length; ai++) {
      try {
        var r = await Widget.http.get(apiUrls[ai], { headers: { "User-Agent": UA, Referer: PLAYER_ORIGIN + "/", Origin: PLAYER_ORIGIN }, timeout: 20000 });
        var parsed = JSON.parse(bodyOf(r));
        if (parsed && (parsed.hls || parsed.mp4)) { info = parsed; break; }
      } catch (e) { /* 下一腿 */ }
    }
    if (info && info.hls) {
      var master = info.hls;
      var mt = "";
      var murls = [DFETCH + encodeURIComponent(master), master];
      for (var mi = 0; mi < murls.length; mi++) {
        try {
          var mr = await Widget.http.get(murls[mi], { headers: { "User-Agent": UA, Referer: PLAYER_ORIGIN + "/" }, timeout: 10000 });
          var tx = bodyOf(mr);
          if (tx.indexOf("#EXTM3U") >= 0) { mt = tx; break; }
        } catch (e) { /* 下一腿 */ }
      }
      if (mt) {
        var ml = mt.split("\n");
        var vars = [];
        for (var i = 0; i < ml.length; i++) {
          var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
          var nl = (ml[i + 1] || "").trim();
          if (nl && nl.charAt(0) !== "#") vars.push({ h: mm ? parseInt(mm[2], 10) : 0, url: new URL(nl, master).href });
        }
        if (vars.length) {
          for (var vi = 0; vi < vars.length; vi++) {
            if (!vars[vi].h) vars[vi].h = await probeSegHeight(vars[vi].url);
          }
          var hi = vars.filter(function (v) { return v.h >= 720; });
          var use = hi.length ? hi : vars.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
          use.sort(function (a, b) { return b.h - a.h; });
          lines = use.map(function (v) { return { label: v.h ? v.h + "p" : "HLS", url: master }; });
        } else lines.push({ label: "HLS", url: master });
      }
    }
    if (!lines.length && info && info.mp4) lines.push({ label: "MP4", url: info.mp4 });
  }
  var episodes = lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": PLAYER_ORIGIN + "/" } };
  });
  if (!episodes.length) episodes.push({ id: durl + "@@原页", type: "url", title: "原页", videoUrl: durl, playerType: "app" });
  var genreItems = [];
  var gseen = {};
  var gre = /href="https:\/\/pornavhd\.com\/category\/([a-z0-9-]+)\/"[^>]*>([^<]{1,30})</gi;
  var gm;
  while ((gm = gre.exec(html)) !== null) {
    if (gseen[gm[1]]) continue;
    gseen[gm[1]] = true;
    genreItems.push({ id: gm[1], title: clean(gm[2]), link: SITE + "/category/" + gm[1] + "/" });
  }
  var peoples = [];
  var pre = /actors-([a-z0-9._-]+)/gi;
  var pm;
  var pseen = {};
  while ((pm = pre.exec(html)) !== null) {
    if (pseen[pm[1]]) continue;
    pseen[pm[1]] = true;
    peoples.push({ id: pm[1], title: pm[1], name: pm[1], link: SITE + "/actors/" + pm[1] + "/", role: "演员" });
  }
  var ret = { id: durl, type: "detail", title: name, posterPath: pic, coverUrl: pic, backdropPath: pic,
    description: name, link: durl, mediaType: "movie", episodeItems: episodes };
  if (genreItems.length) ret.genreItems = genreItems;
  if (peoples.length) ret.peoples = peoples;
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
