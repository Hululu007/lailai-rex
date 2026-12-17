// SupJav for REX (lai_supjav v3.1.1)
// 2026-12-06 重写：supjav.com 被 Cloudflare 硬拦（机房出口全灭），改走官方镜像
// supjav.xxx：/<id>.html 详情 + data-link 播放页 → upload18/playrandom →
// helvid m3u8（照 javmobile 已真机验证的 upload18 路子）。旧 3.0.x 的
// supjav.com + lk1 链全部作废。
// 3.1.1（2026-12-06 同步猫源真机已证修法）：upload18 跟进 playfree iframe 包装帧
// （≤3 跳）、集名去 #/$、helvid 只带 iPhone UA 不带 Referer；新增大屁股分类
// （站方 /category/big-ass），巨乳排到大屁股后面。

WidgetMetadata = {
  id: "lai_supjav",
  title: "SupJav",
  description: "SupJav（supjav.xxx）：最新/热门/无码流出/大屁股/巨乳/有码/无码/英文字幕/国产AV 等 35 个分类，upload18 解析播放",
  author: "lai",
  version: "3.2.3",
  requiredVersion: "0.0.1",
  site: "https://supjav.xxx",
  detailCacheDuration: 180,
  modules: [
    {
      title: "最新",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "latest" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "热门",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "popular" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码流出",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "uncensored-leaked" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "大屁股",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "big-ass" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "巨乳",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "big-breasts" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "英文字幕",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "english-subtitle" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "国产AV",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "chinese-av" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "有码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "censored" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "高清",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "hd" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "个人",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "individual" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "中出",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "creampie" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "独占",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "exclusive" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "uncensored" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "人妻",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "wife" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "熟女",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "mature-woman" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "素人",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "ordinary-person" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "美少女",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "pretty-girl" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码流出·Leak",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "uncensored-leak" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "淫荡",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "slut" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "美乳",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "beautiful-breasts" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "业余",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "amateur" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "薄码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "slim-pixelated" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "群交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "orgy" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "潮吹",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "squirting" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "口交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "oral-sex" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "纤细",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "slim" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "NTR",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "ntr" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "骑乘",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "ride" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "JK",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "high-school-girl" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "乳交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "tit-job" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "自拍",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "selfie" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "制服",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "uniform" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "吹箫",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "blowjob" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "颜射",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "bukkake" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "企划",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "planning" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    }
  ],
  search: {
    title: "搜索",
    functionName: "search",
    params: [
      { name: "keyword", title: "关键词", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

var SITE = "https://supjav.xxx";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var CATS = [["uncensored-leaked", "无码流出"], ["big-ass", "大屁股"], ["big-breasts", "巨乳"], ["english-subtitle", "英文字幕"], ["chinese-av", "国产AV"], ["censored", "有码"], ["hd", "高清"], ["individual", "个人"], ["creampie", "中出"], ["exclusive", "独占"], ["uncensored", "无码"], ["wife", "人妻"], ["mature-woman", "熟女"], ["ordinary-person", "素人"], ["pretty-girl", "美少女"], ["uncensored-leak", "无码流出·Leak"], ["slut", "淫荡"], ["beautiful-breasts", "美乳"], ["amateur", "业余"], ["slim-pixelated", "薄码"], ["orgy", "群交"], ["squirting", "潮吹"], ["oral-sex", "口交"], ["slim", "纤细"], ["ntr", "NTR"], ["ride", "骑乘"], ["high-school-girl", "JK"], ["tit-job", "乳交"], ["selfie", "自拍"], ["uniform", "制服"], ["blowjob", "吹箫"], ["bukkake", "颜射"], ["planning", "企划"]];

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
function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.7",
    "Referer": referer || SITE + "/"
  };
}
async function fetchText(url, referer) {
  var cur = url;
  for (var hop = 0; hop < 4; hop++) {
    var res = await Widget.http.get(cur, { headers: pageHeaders(referer), timeout: 12000 });
    var hdrs = (res && res.headers) || {};
    var loc = hdrs.location || hdrs.Location || "";
    var body = bodyOf(res);
    if (loc && body.length < 1000) {
      if (loc.indexOf("//") === 0) cur = "https:" + loc;
      else if (loc.charAt(0) === "/") cur = cur.replace(/^(https?:\/\/[^/]+).*/, "$1") + loc;
      else cur = loc;
      referer = url;
      continue;
    }
    if (body && body.length > 200) return body;
    throw new Error("空回应");
  }
  throw new Error("跳转过多");
}
// helvid 配方（猫源真机已证）：只带 iPhone UA，不带 Referer
async function fetchUA(url) {
  var res = await Widget.http.get(url, { headers: { "User-Agent": UA, "Accept": "*/*" }, timeout: 12000 });
  var body = bodyOf(res);
  if (body && body.length > 20) return body;
  throw new Error("空回应");
}
function isHelvid(u) { return /^https?:\/\/[^/]*helvid\.com\//i.test(String(u || "")); }

function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<a\s[^>]*href="(https?:\/\/supjav\.xxx\/(\d+)\.html)"[^>]*title="([^"]*)"[^>]*>/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var durl = m[1];
    if (seen[durl]) continue;
    seen[durl] = true;
    var win = html.slice(m.index, m.index + 1600);
    var imgM = win.match(/data-src="([^"]+)"/);
    var dateM = win.match(/(\d{4}\/\d{2}\/\d{2})/);
    var pic = imgM ? imgM[1] : "";
    out.push({
      id: durl,
      type: "url",
      title: clean(m[3]),
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: durl,
      description: dateM ? dateM[1] : "",
      mediaType: "movie"
    });
  }
  return out;
}

function catPath(tid) {
  if (tid === "latest") return "/new-releases";
  if (tid === "popular") return "/popular";
  for (var i = 0; i < CATS.length; i++) if (CATS[i][0] === tid) return "/category/" + tid;
  return "/";
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (taxId && /\/actor\/[^/]+/i.test(taxId)) {
    try {
      var ahtml = await fetchText(taxId.split("?")[0] + (page > 1 ? "?page=" + page : ""));
      var alist = parseCards(ahtml);
      return alist.length ? alist : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (e) { return [{ id: "empty", type: "url", title: "没有找到相关影片" }]; }
  }
  if (taxId && /\/category\/[^/]+/i.test(taxId)) {
    try {
      var chtml = await fetchText(taxId.split("?")[0] + (page > 1 ? "?page=" + page : ""));
      var clist = parseCards(chtml);
      return clist.length ? clist : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (e) { return [{ id: "empty", type: "url", title: "没有找到相关影片" }]; }
  }
  var tid = t(params.cat || "latest") || "latest";
  var url = SITE + catPath(tid) + (page > 1 ? "?page=" + page : "");
  try {
    var html = await fetchText(url);
    var list = parseCards(html);
    if (tid === "latest") list.sort(function (a, b) { return String(b.description || "").localeCompare(String(a.description || "")); });
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "载入失败: " + msg.slice(0, 50), description: msg + " | URL: " + url }];
  }
}

function pickKeyword(params) {
  if (params == null) return "";
  if (typeof params === "string" || typeof params === "number") return String(params).trim();
  var keys = ["keyword", "q", "search", "text", "query", "wd", "key"];
  for (var i = 0; i < keys.length; i++) if (params[keys[i]]) return String(params[keys[i]]).trim();
  return "";
}

async function search(params) {
  params = params || {};
  var kw = pickKeyword(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!kw) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  var url = SITE + "/search?s=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "");
  try {
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function cleanTitle(raw) {
  var s = clean(raw).replace(/\s*-\s*SupJav$/i, "");
  var m = s.match(/[A-Z]{2,7}0{2,}\d{2,5}\b/);
  if (m && m.index > 8) s = s.slice(0, m.index).trim();
  return s;
}

// 嵌页/帧页取数（照 njav REX 真机配方）：只带 UA+Referer、按状态码跟跳、
// 直连被拦落 site-fetch 通用中转。extraHeaders 可带 /u18 回的登录 Cookie。
async function getEmbedPage(url, referer, extraHeaders) {
  // 2026-12-17 三修：二修只剩手机直连一条腿，嵌页/签名帧手机侧一拦就全灭
  // （详情无真实行）。改直连+dfetch 中转并行、按内容验收（iframe/
  // PLAYER_CONFIG/m3u8），先出内容者胜。dfetch 白名单已含嵌页族域名，
  // r 参数传上一跳 Referer。沙箱无 setTimeout，靠各腿 http 限时封顶。
  var ref = referer || SITE + "/";
  function accept(data) {
    return data && data.length > 200 && data.indexOf("Just a moment") < 0 &&
      (data.indexOf("<iframe") >= 0 || data.indexOf("PLAYER_CONFIG") >= 0 || data.indexOf(".m3u8") >= 0);
  }
  async function one(u, hdrs) {
    var cur = u;
    for (var hop = 0; hop < 4; hop++) {
      var res = null;
      try { res = await Widget.http.get(cur, { headers: hdrs, timeout: 8000 }); } catch (e) { res = null; }
      var status = (res && res.status) || 0;
      var data = res ? bodyOf(res) : "";
      var hh = (res && res.headers) || {};
      var loc = hh.location || hh.Location || "";
      if (loc && (status === 301 || status === 302 || status === 303 || status === 307 || status === 308 || data.length < 200)) {
        cur = /^https?:\/\//i.test(loc) ? loc : (loc.indexOf("//") === 0 ? "https:" + loc : (String(cur).match(/^(https?:\/\/[^\/]+)/) || [])[1] + (loc.charAt(0) === "/" ? loc : "/" + loc));
        continue;
      }
      if (status && status >= 400) return "";
      return accept(data) ? data : "";
    }
    return "";
  }
  var hdrs = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.7", "Referer": ref };
  if (extraHeaders) { for (var k in extraHeaders) hdrs[k] = extraHeaders[k]; }
  var dfetchUrl = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=" + encodeURIComponent(url) + "&r=" + encodeURIComponent(ref);
  var legs = [one(url, hdrs), one(dfetchUrl, { "User-Agent": UA })];
  return new Promise(function (resolve) {
    var done = false, left = legs.length;
    legs.forEach(function (leg) {
      leg.then(function (data) {
        if (done) return;
        if (data) { done = true; resolve(data); }
        else if (--left <= 0) { done = true; resolve(""); }
      }).catch(function () { if (!done && --left <= 0) { done = true; resolve(""); } });
    });
  });
}

function embedVariants(embedUrl) {
  var out = [embedUrl];
  var m = String(embedUrl || "").match(/\/play\/index\/([^/?#]+)/);
  if (m) {
    var hosts = ["https://upload18.org", "https://playrandom.click", "https://playfree.sbs"];
    for (var i = 0; i < hosts.length; i++) {
      var u = hosts[i] + "/play/index/" + m[1];
      if (out.indexOf(u) < 0) out.push(u);
    }
  }
  return out;
}
async function resolveOneEmbed(variant) {
  var cur = variant;
  var ref = SITE + "/";
  for (var hop = 0; hop < 4; hop++) {
    var html = await getEmbedPage(cur, ref);
    if (!html) break;
    var m = html.match(/window\.PLAYER_CONFIG\s*=\s*(\{.*?\});/s);
    if (m) {
      try {
        var cfg = JSON.parse(m[1]);
        var url = t(cfg.m3u8).replace(/\\\//g, "/");
        if (/^https?:\/\/[^/]*helvid\.com\/m\//.test(url)) return url;
        if (/^https?:\/\//.test(url) && url.indexOf(".m3u8") >= 0) return url;
      } catch (e) { /* ignore */ }
    }
    var gm = html.match(/"m3u8"\s*:\s*"((?:[^"\\]|\\.)*)"/) || html.match(/file\s*:\s*"([^"]+\.m3u8[^"]*)"/) || html.match(/(https?:\\?\/\\?\/[^\s"']+\.m3u8[^\s"']*)/);
    if (gm) {
      var gu = gm[1].replace(/\u0026/gi, "&").replace(/\\\//g, "/").replace(/&amp;/g, "&");
      if (/^https?:\/\//.test(gu)) return gu;
    }
    var im = html.match(/<iframe[^>]+src="([^"]+)"/i);
    if (!im) break;
    var nxt = im[1].replace(/&amp;/g, "&");
    if (nxt.indexOf("//") === 0) nxt = "https:" + nxt;
    else if (nxt.charAt(0) === "/") nxt = cur.replace(/^(https?:\/\/[^/]+).*/, "$1") + nxt;
    ref = cur;
    cur = nxt;
  }
  return "";
}
async function resolveUpload18(embedUrl) {
  // 2026-12-17 二修：主机并行竞速，先出 m3u8 者胜，不串行等被拦主机。
  var variants = embedVariants(embedUrl);
  var legs = variants.map(function (v) { return resolveOneEmbed(v).catch(function () { return ""; }); });
  return new Promise(function (resolve) {
    var done = false, left = legs.length;
    legs.forEach(function (leg) {
      leg.then(function (x) {
        if (done) return;
        if (x) { done = true; resolve(x); }
        else if (--left <= 0) { done = true; resolve(""); }
      }).catch(function () { if (!done && --left <= 0) { done = true; resolve(""); } });
    });
  });
}

function variantsOfMaster(master, baseUrl) {
  var out = [];
  if (!master || master.indexOf("#EXT-X-STREAM-INF") < 0) return out;
  var lines = String(master).split("\n");
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    var h = 0;
    var rm = lines[i].match(/RESOLUTION=(\d+)x(\d+)/);
    if (rm) h = parseInt(rm[2], 10);
    var nm = lines[i].match(/NAME="([^"]+)"/);
    var name = nm ? nm[1] : (h ? h + "p" : "Upload18");
    var url = "";
    for (var j = i + 1; j < lines.length; j++) {
      var t2 = lines[j].replace(/^\s+|\s+$/g, "");
      if (t2) { url = t2; break; }
    }
    if (!url) continue;
    if (!/^https?:\/\//i.test(url)) {
      var bp = String(baseUrl || "").split("?")[0];
      if (url.indexOf("//") === 0) url = "https:" + url;
      else if (url.charAt(0) === "/") url = bp.replace(/^(https?:\/\/[^/]+).*/, "$1") + url;
      else url = bp.slice(0, bp.lastIndexOf("/") + 1) + url;
    }
    out.push({ name: name, h: h, url: url });
  }
  out.sort(function (a, b) { return b.h - a.h; });
  return out;
}

async function rowsOfMaster(masterUrl, referer) {
  var master = "";
  try { master = isHelvid(masterUrl) ? await fetchUA(masterUrl) : await fetchText(masterUrl, referer); } catch (e) { master = ""; }
  var vars = variantsOfMaster(master, masterUrl);
  if (vars.length > 1) {
    var hi = vars.filter(function (v) { return v.h >= 720; });
    var use = hi.length ? hi : vars;
    return use.map(function (v) { return { name: v.name, url: v.url }; });
  }
  if (vars.length === 1) return [{ name: vars[0].name, url: vars[0].url }];
  return [{ name: "Upload18", url: masterUrl }];
}

var SJ_DIAG = { u18: -9, dir: -9 };
async function loadDetail(link) {
  SJ_DIAG = { u18: -9, dir: -9 };
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = SITE + (durl.charAt(0) === "/" ? durl : "/" + durl);
  var html = await fetchText(durl);
  var ogT = html.match(/og:title" content="([^"]+)"/);
  var h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  var name = cleanTitle(ogT ? ogT[1] : (h1 ? h1[1] : ""));
  var ogI = html.match(/og:image" content="([^"]+)"/);
  var pic = ogI ? ogI[1] : "";
  var genreItems = [];
  var gseen = {};
  var catRe = /href="(https?:\/\/supjav\.xxx\/category\/([^"]+))"[^>]*>([^<]+)</g;
  var cm;
  while ((cm = catRe.exec(html)) !== null) {
    if (gseen[cm[2]]) continue;
    gseen[cm[2]] = true;
    var gname = "";
    for (var gi = 0; gi < CATS.length; gi++) if (CATS[gi][0] === cm[2]) { gname = CATS[gi][1]; break; }
    genreItems.push({ id: cm[1], title: gname || clean(cm[3]), link: cm[1] });
  }
  var peoples = [];
  var pseen = {};
  var acRe = /href="(https?:\/\/supjav\.xxx\/actor\/([^"]+))"[^>]*>([^<]+)</g;
  var am;
  while ((am = acRe.exec(html)) !== null) {
    var aname = clean(am[3]);
    if (!aname || pseen[am[1]]) continue;
    pseen[am[1]] = true;
    peoples.push({ id: am[1], title: aname, name: aname, link: am[1], role: "演员" });
  }
  var playPages = [];
  var dlRe = /data-link="(https?:\/\/supjav\.xxx\/play\/[^"]+)"/g;
  var dm;
  var idx = 0;
  while ((dm = dlRe.exec(html)) !== null) {
    idx++;
    var win = html.slice(dm.index, dm.index + 300);
    var labM = win.match(/>([^<]{1,30})</);
    var label = labM && clean(labM[1]) ? clean(labM[1]) : ("线路" + idx);
    // 集名禁用 # 与 $（站方「VIP #1」会被 App 拆成假线路，猫源真机教训）
    label = label.replace(/[#$\r\n]/g, " ").replace(/\s+/g, " ").trim() || ("线路" + idx);
    playPages.push({ link: dm[1], label: label });
  }
  // 2026-12-12 用户令：详情必须出真实分辨率线路（集带 videoUrl），不许按需解析行。
  // 照猫源播放链详情现解析：播放页 -> iframe -> site-fetch /u18 登录 / 手机直取 -> 真实档位。
  var episodes = [];
  for (var ppi = 0; ppi < playPages.length; ppi++) {
    var prows = await resolvePlayPage(playPages[ppi].link);
    if (!prows.length) continue;
    for (var pri = 0; pri < prows.length; pri++) {
      var rname = prows[pri].name; // 只显真实档位，不带 VIP 标签
      episodes.push({
        id: playPages[ppi].link + "@@" + pri,
        type: "url",
        title: rname,
        name: rname,
        link: playPages[ppi].link,
        videoUrl: prows[pri].url,
        posterPath: pic,
        coverUrl: pic,
        playerType: "system",
        customHeaders: prows[pri].customHeaders
      });
    }
    if (episodes.length) break;
  }
  var ret = {
    id: durl,
    type: "detail",
    title: "[SJ5 u18:" + SJ_DIAG.u18 + " dir:" + SJ_DIAG.dir + " tiers:" + episodes.length + "] " + name,
    posterPath: pic,
    coverUrl: pic,
    backdropPath: pic,
    description: name,
    link: durl,
    mediaType: "movie",
    episodeItems: episodes
  };
  if (genreItems.length) ret.genreItems = genreItems;
  if (peoples.length) ret.peoples = peoples;
  return ret;
}

function subExtractCode(text) {
  var tx = String(text || "");
  var m = tx.match(/FC2-?PPV-?(\d{6,7})/i);
  if (m) return "FC2-PPV-" + m[1];
  m = tx.match(/HEYZO-?(\d{4})/i);
  if (m) return "HEYZO-" + m[1];
  m = tx.match(/\b([A-Za-z]{2,5})-?(\d{3,5})\b/);
  if (m) return (m[1] + "-" + m[2]).toUpperCase();
  return "";
}

// 行探活三态：ok / dead（确诊）/ unknown（超时等未知，回行让播放器试）
async function probeRow(row) {
  try {
    var hdrs = row.customHeaders || { "User-Agent": UA };
    var res = await Widget.http.get(row.url, { headers: hdrs, timeout: 6000 });
    var st = (res && res.status) || 0;
    var body = res ? bodyOf(res) : "";
    if (body.indexOf("#EXTM3U") < 0) return st >= 400 ? "dead" : "unknown";
    var seg = "";
    var lines = body.split("\n");
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i].replace(/^\s+|\s+$/g, "");
      if (ln && ln.charAt(0) !== "#") { seg = ln; break; }
    }
    if (!seg) return "unknown";
    if (/\.m3u8(\?|$)/i.test(seg)) return "ok";
    var segUrl = /^https?:\/\//i.test(seg) ? seg : (seg.indexOf("//") === 0 ? "https:" + seg : (seg.charAt(0) === "/" ? (String(row.url).match(/^(https?:\/\/[^\/]+)/) || [])[1] + seg : String(row.url).split("?")[0].replace(/[^\/]*$/, "") + seg));
    var sh = { "Range": "bytes=0-99" };
    for (var k in hdrs) sh[k] = hdrs[k];
    var sr = await Widget.http.get(segUrl, { headers: sh, timeout: 6000 });
    var sst = (sr && sr.status) || 0;
    var sd = sr && sr.data != null ? String(sr.data) : "";
    if ((sst === 200 || sst === 206) && sd.length >= 4 && (sd.charCodeAt(0) & 255) === 0x47) return "ok";
    if (sst >= 400) return "dead";
    return "unknown";
  } catch (e) { return "unknown"; }
}

async function resolvePlayPage(rawLink) {
  try {
      var durlP = rawLink.replace(/\/play\/(\d+)\/.*$/, "/$1.html");
      var playPage = "";
      try { playPage = await fetchText(rawLink, durlP); } catch (e) { playPage = ""; }
      if (!playPage || playPage.indexOf("<iframe") < 0) {
        try { playPage = await getEmbedPage(rawLink, durlP); } catch (e) {}
      }
      if (!playPage || playPage.indexOf("<iframe") < 0) {
        var altLink = rawLink.replace(/supjav\.xxx/, "supjav.com");
        if (altLink !== rawLink) { try { playPage = await getEmbedPage(altLink, durlP.replace(/supjav\.xxx/, "supjav.com")); } catch (e) {} }
      }
      var im = playPage.match(/<iframe[^>]+src="([^"]+)"/i);
      if (im) {
        var embedUrl = im[1].indexOf("//") === 0 ? "https:" + im[1] : im[1];
        // 照猫源 play 两腿并行竞速（串行等 /u18 登录会拖爆详情时限，详情回空集=按需解析）：
        // 腿1 site-fetch /u18 登录 upload18；腿2 照猫源 resolveUpload18 跟进 playfree 帧。
        var legU18 = u18Streams(embedUrl).then(function (st) { SJ_DIAG.u18 = st.length;
          return st.map(function (e) { return { name: String(e.label || "Upload18").toUpperCase(), url: e.url }; });
        }).catch(function () { return []; });
        var legDirect = resolveUpload18(embedUrl).then(function (m3u8) { SJ_DIAG.dir = m3u8 ? 1 : 0;
          return m3u8 ? rowsOfMaster(m3u8, embedUrl) : [];
        }).catch(function () { return []; });
        // 三修：二修先出者全胜，u18 先回死行就扔掉直取真实行。改两腿都等
        // （各腿 http 已限时封顶）合并候选，探活排序后验通在前。
        var both = await Promise.all([legU18, legDirect]);
        var rows = both[0].concat(both[1]);
        var outP = rows.map(function (r) {
          return { name: r.name, url: r.url, playerType: "system", customHeaders: isHelvid(r.url) ? { "User-Agent": UA, "Referer": "https://upload18.org/" } : { "User-Agent": UA, "Referer": embedUrl } };
        });
        // 2026-12-17: 两腿候选合并并行探活（播单+首分片），验通排前、
        // 确诊死丢掉；旧版不探活、u18 腿优先，登录失效回死行整条转圈。
        var cand = [];
        var seenU = {};
        var allRows = both[0].concat(both[1]);
        for (var ci = 0; ci < allRows.length; ci++) {
          if (!allRows[ci].url || seenU[allRows[ci].url]) continue;
          seenU[allRows[ci].url] = 1;
          cand.push({ name: allRows[ci].name, url: allRows[ci].url, playerType: "system", customHeaders: isHelvid(allRows[ci].url) ? { "User-Agent": UA, "Referer": "https://upload18.org/" } : { "User-Agent": UA, "Referer": embedUrl } });
        }
        if (!cand.length) return outP;
        var states = await Promise.all(cand.slice(0, 6).map(function (r) { return probeRow(r).catch(function () { return "unknown"; }); }));
        var okRows = [], unkRows = [];
        for (var si = 0; si < cand.length; si++) {
          var stt = si < states.length ? states[si] : "unknown";
          if (stt === "ok") okRows.push(cand[si]);
          else if (stt !== "dead") unkRows.push(cand[si]);
        }
        var sorted = okRows.concat(unkRows);
        // 三修：全确诊死也留最高档真实行让播放器试（旧版不探活直回有的能播）。
        return sorted.length ? sorted : cand.slice(0, 1);
      }
      return [];
  } catch (e) { return []; }
}

async function loadResource(params) {
  try {
    var rawLink = String((params && (params.link || params.id || params.url)) || "");
    if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
    if (/supjav\.(xxx|com)\/play\//.test(rawLink)) {
      return await resolvePlayPage(rawLink);
    }
    var atIdx = rawLink.indexOf("@@");
    if (atIdx > 0) {
      var durl0 = rawLink.slice(0, atIdx);
      var wantLab = rawLink.slice(atIdx + 2);
      var dd0 = await loadDetail(durl0);
      var eps0 = (dd0 && dd0.episodeItems) || [];
      var out0 = [];
      for (var ei = 0; ei < eps0.length; ei++) {
        var ep0 = eps0[ei] || {};
        if (wantLab && ep0.title !== wantLab && (ep0.title + " · 正片") !== wantLab) continue;
        if (ep0.videoUrl) out0.push({ name: ep0.title || "播放", url: ep0.videoUrl, playerType: ep0.playerType || "system", customHeaders: ep0.customHeaders });
        else if (ep0.link) {
          var sub = await loadResource({ link: ep0.link });
          for (var si = 0; si < sub.length; si++) out0.push(sub[si]);
        }
      }
      if (out0.length) return out0;
    }
    var fields = [params && params.title, params && params.seriesName, params && params.description, params && params.name, rawLink];
    var code = "";
    for (var fi = 0; fi < fields.length; fi++) { code = subExtractCode(String(fields[fi] || "")); if (code) break; }
    if (!code) return [];
    var hits = await search({ keyword: code, page: 1 });
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    var target = "";
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk = String(it.link || it.id || "");
      if (!lk) continue;
      var cc = subExtractCode(String(it.title || "")).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
    }
    if (!target) return [];
    var dd = await loadDetail(target);
    var rows = [];
    var eps = (dd && dd.episodeItems) || [];
    for (var i = 0; i < eps.length; i++) {
      var e = eps[i] || {};
      if (e.videoUrl) rows.push({ name: String(e.title || "播放"), url: e.videoUrl, playerType: e.playerType || "system", customHeaders: e.customHeaders });
      else if (e.link) {
        var sub2 = await loadResource({ link: e.link });
        for (var sj = 0; sj < sub2.length; sj++) rows.push({ name: String(e.title || "播放") + " · " + sub2[sj].name, url: sub2[sj].url, playerType: sub2[sj].playerType || "system", customHeaders: sub2[sj].customHeaders });
      }
    }
    return rows;
  } catch (e) { return []; }
}

async function u18Streams(embedUrl) {
  try {
    var rr = await Widget.http.get("https://site-fetch.li768435813.workers.dev/u18?u=" + encodeURIComponent(embedUrl), { headers: { "User-Agent": UA }, timeout: 10000 });
    var uj = null;
    try { uj = JSON.parse(bodyOf(rr)); } catch (e) { uj = null; }
    if (!uj || !uj.ok) return [];
    var st = uj.streams || [];
    if (st.length) return st;
    if (uj.frame) {
      var variants = [uj.frame, uj.frame.replace(/\.playfree\.(sbs|cyou)\//, ".playrandom.click/"), uj.frame.replace(/\.playrandom\.click\//, ".playfree.sbs/")];
      var ck = uj.cookie ? { "Cookie": uj.cookie } : null;
      var vlegs = variants.map(function (fv) {
        return (async function () {
          var html = await getEmbedPage(fv, "https://upload18.org/", ck);
          if (!html) html = await getEmbedPage(fv, embedUrl, ck);
          var m = html.match(/"m3u8"\s*:\s*"((?:[^"\\]|\\.)*)"/) || html.match(/(https?:\\?\/\\?\/[^\s"'<>]+\.m3u8[^\s"'<>]*)/);
          if (!m) return [];
          var master = m[1].replace(/\\u0026/gi, "&").replace(/\\\//g, "/").replace(/&amp;/g, "&");
          var rows = await rowsOfMaster(master, fv);
          return rows.map(function (r) { return { label: r.name, url: r.url }; });
        })().catch(function () { return []; });
      });
      var vall = await Promise.all(vlegs);
      for (var vi = 0; vi < vall.length; vi++) if (vall[vi].length) return vall[vi];
    }
  } catch (e) {}
  return [];
}
