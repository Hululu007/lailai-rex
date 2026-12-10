// v1.0.2：AVDB 样式详情：分类小卡片 genreItems + 点按路由（D 组，只做分类）
// Korean BJ for REX (lai_koreanbj v1.0.1)
// v1.0.1（2026-11-09）：分辨率选择——expandMaster/parseMasterText 已产出的“自动”+1080p/720p/480p 分集
//   原样搬进 seasons[0].episodes 与 episodeItems（每集 videoUrl 即现有 link），REX episodes 数组保留；
//   单码流时仍只出“自动”一集；loadResource 加 unwrapLink（对象入参优先取 videoUrl）。
// 移植自 mira-cat 蜘蛛 koreanbj.js（2026-10-29 重写版，替代旧 韩国BJ），后端：https://kbjclub.club（WordPress 站）。
// 列表: loop-video 卡片 /video/slug/，与蜘蛛同一套正则解析；封面为站方 uploads 直链，无防盗链不走代理。
// 播放: 详情页嵌套 player-6w.php 排最前 → JW file: master.txt → expandMaster 拆档位
//   （自动/1080p/720p/480p，按分辨率降序）；无 player-6w 时回落 /e/ 嵌套（VOE 解包）或
//   oct4 嵌套（JW file 为相对地址 /embed/ppc*.php，按嵌套页补全；.php 本身是 HLS 播放
//   列表，需现取现验含 #EXTM3U 才推线）。死链（master 取不到/不含 #EXTM3U）不推死线，
//   改试下一个嵌套；全部嵌套都死才回“未找到播放地址”。详情不再生成原页线与网页播线
//   （REX 无嗅探/WebView 通道，且站方播放器本身撞死链，双重播不了）。
// 速度：详情只解第一条可用线路即停，不再逐条解全部嵌套。
// 清晰度：分集流模式，episodes 每档一条（自动/master + 各变体），由用户播放时自选。
// txt 链全程 Referer 门禁：master、变体、分片无 Referer 一律 404，loadResource 的
//   Referer 绝不可去掉（实测：kbjclub/ww1 任一站域 Referer 均 200）。
// REX 沙箱无 Buffer/atob 保证：base64 用纯 JS 版；不依赖 URL/fetch 等宿主 API。

WidgetMetadata = {
  id: "lai_koreanbj",
  title: "Korean BJ",
  description: "Korean BJ（kbjclub.club）：最新/Korean BJ/PandaTV/Afreeca TV/OnlyFans/Amateur/Kpop Deepfake/Twitch/Premium/Stripchat/Fantrie/Nude/POV/Masturbating/Discord/Big Ass/Big Boobs/Chaturbate/Fansly 共 19 个频道，player-6w/VOE/oct4 解包直出 m3u8，详情出自动/1080p/720p/480p 分集",
  author: "lai",
  version: "1.0.7",
  requiredVersion: "0.0.1",
  site: "https://kbjclub.club",
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "home" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Korean BJ", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "korean-bj" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "PandaTV", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "pandatv" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Afreeca TV", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "afreeca-tv" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "OnlyFans", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "onlyfans" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Amateur", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "amateur" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Kpop Deepfake", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "kpop" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Twitch", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "twitch" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Premium", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "premium" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Stripchat", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "stripchat" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Fantrie", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "fantrie" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Nude", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "nude" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "POV", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "pov" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Masturbating", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "masturbating" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Discord", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "discord" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Big Ass", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "big-ass" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Big Boobs", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "big-boobs" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Chaturbate", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "chaturbate" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Fansly", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "频道", type: "constant", value: "fansly" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { id: "loadResource", title: "播放资源", description: "播放时透传已解出的分集直链", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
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

var BASE = "https://kbjclub.club";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

// 与 mira-cat koreanbj.js CHANNELS 逐一一致（旧 12 路径一字未变 + 新增 7 个）
var CHANNELS = {
  home: { name: "最新", path: "/" },
  "korean-bj": { name: "Korean BJ", path: "/category/korean-bj/" },
  pandatv: { name: "PandaTV", path: "/category/pandatv/" },
  "afreeca-tv": { name: "Afreeca TV", path: "/category/afreeca-tv/" },
  onlyfans: { name: "OnlyFans", path: "/category/onlyfans/" },
  amateur: { name: "Amateur", path: "/category/amateur-porn/" },
  kpop: { name: "Kpop Deepfake", path: "/category/kpop-deepfake/" },
  twitch: { name: "Twitch", path: "/category/twitch/" },
  premium: { name: "Premium", path: "/category/premium/" },
  stripchat: { name: "Stripchat", path: "/category/stripchat/" },
  fantrie: { name: "Fantrie", path: "/category/fantrie/" },
  nude: { name: "Nude", path: "/category/nude/" },
  pov: { name: "POV", path: "/category/pov/" },
  masturbating: { name: "Masturbating", path: "/category/masturbating/" },
  discord: { name: "Discord", path: "/category/discord/" },
  "big-ass": { name: "Big Ass", path: "/category/big-ass/" },
  "big-boobs": { name: "Big Boobs", path: "/category/big-boobs/" },
  chaturbate: { name: "Chaturbate", path: "/category/chaturbate/" },
  fansly: { name: "Fansly", path: "/category/fansly/" }
};

function t(v) {
  return String(v == null ? "" : v).trim();
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Referer": referer || BASE + "/"
  };
}

// 相对地址补全（不依赖 URL 构造器）：绝对地址原样；// 补 https；
// / 开头取 base 的 origin；其余取 base 所在目录拼接（覆盖 oct4 的 /embed/ppc*.php）
var IMG_PROXY = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=img&u=";
function proxyPic(u) {
  var s = t(u);
  if (/(^|\/\/)([^/]*\.)?(kbjclub\.club|koreanbj\.club)\//i.test(s) && /\/wp-content\/uploads\//.test(s)) return IMG_PROXY + encodeURIComponent(s);
  return s;
}
async function probeHeightRelay(variantUrl) {
  try {
    var r = await Widget.http.get("https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=kbjheight&u=" + encodeURIComponent(variantUrl), { headers: { "User-Agent": UA }, timeout: 15000 });
    var j = JSON.parse(String((r && r.data) || ""));
    return j && j.ok ? (parseInt(j.h, 10) || 0) : 0;
  } catch (e) { return 0; }
}
function absUrl(u, base) {
  var raw = t(u).replace(/\\\//g, "/").replace(/&amp;/g, "&");
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.indexOf("//") === 0) return "https:" + raw;
  var b = base || BASE + "/";
  var om = b.match(/^(https?:\/\/[^\/]+)/i);
  var origin = om ? om[1] : BASE;
  if (raw.charAt(0) === "/") return origin + raw;
  var dir = b.replace(/[#?].*$/, "").replace(/\/[^\/]*$/, "/");
  return dir + raw;
}

var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
// 2026-12-08 同步猫源修复：手机直连 kbjclub 可能被拦，三腿按校验结果验收
async function fetchText(url, referer, validator) {
  var valid = validator || function (s) { return s && s.length > 500 && !/Just a moment|Attention Required|challenges\.cloudflare/i.test(s); };
  // 2026-12-10：直连与 dfetch 并行取（此前串行，直连挂起 20 秒才切 dfetch，
  // 详情实测 17–19 秒致手机超时）。直连有效优先，否则用 dfetch；两腿皆无效再串行 jina。
  var runLeg = async function (leg) {
    try {
      var res = await leg();
      return res && res.data != null ? String(res.data) : "";
    } catch (e) { return ""; }
  };
  var settled = await Promise.all([
    runLeg(function () { return Widget.http.get(url, { headers: pageHeaders(referer), timeout: 12000 }); }),
    runLeg(function () { return Widget.http.get(DFETCH + encodeURIComponent(url), { headers: { "User-Agent": UA }, timeout: 15000 }); })
  ]);
  var last = "";
  for (var i = 0; i < settled.length; i++) {
    var s = settled[i];
    if (!s) continue;
    last = s;
    var ok = false;
    try { ok = !!valid(s); } catch (e) { ok = false; }
    if (ok) return s;
  }
  try {
    var res = await Widget.http.get("https://r.jina.ai/" + url, { headers: { "User-Agent": UA, "x-respond-with": "html" }, timeout: 20000 });
    var s2 = res && res.data != null ? String(res.data) : "";
    if (s2) {
      var ok2 = false;
      try { ok2 = !!valid(s2); } catch (e) { ok2 = false; }
      if (ok2) return s2;
      last = s2;
    }
  } catch (e) { /* ignore */ }
  return last;
}

// 解析列表卡片（与蜘蛛 parseList 同一套正则：loop-video 块内取 /video/ 链接、标题与图片）
function parseCards(html) {
  var videos = [];
  if (!html) return videos;
  var seen = {};
  var blocks = html.match(/(?:<article[^>]*)?class="[^"]*loop-video[^"]*"[\s\S]{0,1200}/gi) || [];
  for (var bi = 0; bi < blocks.length; bi++) {
    var block = blocks[bi];
    var lm = block.match(/href="(https?:\/\/[^"]+\/video\/[^"]+|\/video\/[^"]+)"[^>]*(?:title="([^"]*)")?/i);
    if (!lm) continue;
    var vodId = absUrl(lm[1].split("?")[0]);
    if (!vodId || seen[vodId]) continue;
    seen[vodId] = true;
    var name = t(lm[2]);
    if (!name) {
      var tm = block.match(/title="([^"]+)"/);
      name = tm ? t(tm[1]) : vodId.replace(/\/$/, "").split("/").pop();
    }
    name = name.replace(/\s*[–\-]\s*KoreanBJ.*$/i, "").replace(/&#8211;/g, "-").replace(/&amp;/g, "&").trim();
    var pic = "";
    var imgRe = /(?:data-src|src)="([^"]+)"/gi;
    var pm;
    while ((pm = imgRe.exec(block)) !== null) {
      var p = pm[1];
      if (/placeholder/i.test(p)) continue;
      if (/\.(jpg|jpeg|png|webp)/i.test(p) || /upload/i.test(p)) {
        pic = absUrl(p);
        break;
      }
    }
    videos.push({
      id: vodId,
      type: "url",
      title: name.replace(/\s+/g, " ").slice(0, 120) || "Korean BJ",
      posterPath: proxyPic(pic),
      coverUrl: proxyPic(pic),
      backdropPath: proxyPic(pic),
      link: vodId,
      description: "Korean BJ",
      mediaType: "movie"
    });
  }
  if (videos.length) return videos;
  var are = /<a[^>]+href="((?:https?:\/\/[^"]+)?\/video\/[^"]+)"[^>]*>([\s\S]{0,400}?)<\/a>/gi;
  var am;
  while ((am = are.exec(html)) !== null) {
    var vid2 = absUrl(am[1].split("?")[0]);
    if (!vid2 || seen[vid2]) continue;
    var inner = am[2] || "";
    var picM = inner.match(/(?:data-src|src)="([^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"/i);
    if (!picM) continue;
    seen[vid2] = true;
    var titleM = inner.match(/alt="([^"]+)"/i) || inner.match(/title="([^"]+)"/i);
    var nm2 = (titleM ? t(titleM[1]) : vid2.replace(/\/$/, "").split("/").pop()).replace(/\s*[–\-]\s*KoreanBJ.*$/i, "").replace(/&amp;/g, "&");
    var pic2 = absUrl(picM[1]);
    videos.push({ id: vid2, type: "url", title: nm2.replace(/\s+/g, " ").slice(0, 120) || "Korean BJ", posterPath: proxyPic(pic2), coverUrl: proxyPic(pic2), backdropPath: proxyPic(pic2), link: vid2, description: "Korean BJ", mediaType: "movie" });
  }
  return videos;
}

function channelUrl(tid, pg) {
  var info = CHANNELS[tid] || CHANNELS.home;
  var path = info.path;
  if (path === "/") {
    return pg === 1 ? BASE + "/" : BASE + "/page/" + pg + "/";
  }
  var url = BASE + path;
  if (pg > 1) url = url.replace(/\/$/, "") + "/page/" + pg + "/";
  return url;
}

async function loadList(params) {
  params = params || {};
  var tid = String(params.path || params.cat || "home");
  var pg = parseInt(params.page, 10) || 1;
  try {
    var url = channelUrl(tid, pg);
    var html = await fetchText(url);
    if (!html) html = await fetchText(url);
    var list = parseCards(html);
    return list;
  } catch (e) {
    return [];
  }
}

function pickKeyword(params) {
  if (params == null) return "";
  if (typeof params === "string" || typeof params === "number") return String(params).trim();
  var keys = ["keyword", "q", "search", "text", "query", "wd", "key"];
  for (var i = 0; i < keys.length; i++) {
    if (params[keys[i]]) return String(params[keys[i]]).trim();
  }
  return "";
}

async function search(params) {
  params = params || {};
  var wd = pickKeyword(params);
  var pg = parseInt(params.page, 10) || 1;
  if (!wd) return [];
  try {
    var kw = encodeURIComponent(wd);
    var url = pg === 1 ? BASE + "/?s=" + kw : BASE + "/page/" + pg + "/?s=" + kw;
    var html = await fetchText(url);
    var list = parseCards(html);
    return list;
  } catch (e) {
    return [];
  }
}

// ---------- VOE 解包（对齐蜘蛛；base64 为纯 JS 实现，等价 Buffer 路径） ----------
function rot13(s) {
  return s.replace(/[a-zA-Z]/g, function (c) {
    var base = c <= "Z" ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}

var B64TAB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

// base64 → UTF-8 字符串（纯 JS；与 Buffer.from(x,'base64').toString('utf-8') 等价）
function b64d(x) {
  try {
    var s = String(x).replace(/[^A-Za-z0-9+/=]/g, "");
    while (s.length % 4) s += "=";
    var bytes = [];
    for (var i = 0; i < s.length; i += 4) {
      var a = B64TAB.indexOf(s.charAt(i));
      var b = B64TAB.indexOf(s.charAt(i + 1));
      var c = s.charAt(i + 2) === "=" ? 0 : B64TAB.indexOf(s.charAt(i + 2));
      var d = s.charAt(i + 3) === "=" ? 0 : B64TAB.indexOf(s.charAt(i + 3));
      if (a < 0 || b < 0) break;
      var n = (a << 18) | (b << 12) | (c << 6) | d;
      bytes.push((n >> 16) & 255);
      if (s.charAt(i + 2) !== "=") bytes.push((n >> 8) & 255);
      if (s.charAt(i + 3) !== "=") bytes.push(n & 255);
    }
    // UTF-8 解码
    var out = "";
    for (var j = 0; j < bytes.length;) {
      var b0 = bytes[j];
      if (b0 < 128) { out += String.fromCharCode(b0); j += 1; }
      else if (b0 >= 194 && b0 < 224 && j + 1 < bytes.length) {
        out += String.fromCharCode(((b0 & 31) << 6) | (bytes[j + 1] & 63)); j += 2;
      } else if (b0 >= 224 && b0 < 240 && j + 2 < bytes.length) {
        out += String.fromCharCode(((b0 & 15) << 12) | ((bytes[j + 1] & 63) << 6) | (bytes[j + 2] & 63)); j += 3;
      } else if (b0 >= 240 && j + 3 < bytes.length) {
        var cp = ((b0 & 7) << 18) | ((bytes[j + 1] & 63) << 12) | ((bytes[j + 2] & 63) << 6) | (bytes[j + 3] & 63);
        cp -= 0x10000;
        out += String.fromCharCode(0xD800 + (cp >> 10), 0xDC00 + (cp & 1023)); j += 4;
      } else { out += String.fromCharCode(b0); j += 1; }
    }
    return out;
  } catch (e) {
    return "";
  }
}

function voeDecode(html) {
  try {
    var m = String(html || "").match(/<script[^>]*type=["']application\/json["'][^>]*>(.*?)<\/script>/s);
    if (!m) return {};
    var blk = t(m[1]);
    var raw = blk;
    try {
      var j = JSON.parse(blk);
      raw = (Object.prototype.toString.call(j) === "[object Array]" && j.length) ? String(j[0]) : blk;
    } catch (e2) {
      raw = blk;
    }
    var s = String(raw);
    var keys = ["@$", "^^", "~@", "%?", "*~", "!!", "#&"];
    for (var ki = 0; ki < keys.length; ki++) {
      s = s.split(keys[ki]).join("_");
    }
    s = s.split("_").join("");
    // 六层：rot13 → b64 → 每字符-3 → b64(反转)
    var tt = b64d(rot13(s));
    var shifted = "";
    for (var ci = 0; ci < tt.length; ci++) {
      shifted += String.fromCharCode(tt.charCodeAt(ci) - 3);
    }
    tt = b64d(shifted.split("").reverse().join(""));
    var cfg = JSON.parse(tt);
    return cfg && typeof cfg === "object" ? cfg : {};
  } catch (e) {
    return {};
  }
}

// 详情页嵌套地址提取；player-6w.php 排最前（主链路），其余嵌套作回落。
function extractEmbedUrls(html, pageUrl) {
  var urls = [];
  var seen = {};
  function add(u) {
    u = absUrl(u, pageUrl);
    if (!u || seen[u] || u.indexOf("http") !== 0) return;
    if (/koreanbj\.club/i.test(u) && /\/video\//i.test(u) && u.indexOf("/e/") < 0) return;
    if (/googletag|\/ads\/|placeholder|\/trailers\/|test-videos/i.test(u)) return;
    if (/\.webm$/i.test(u)) return;
    seen[u] = true;
    urls.push(u);
  }
  var h = String(html || "");
  var m;
  var re1 = /"contentURL"\s*:\s*"([^"]+)"/g;
  while ((m = re1.exec(h)) !== null) add(m[1].replace(/\\\//g, "/"));
  var re2 = /iframe\.setAttribute\(\s*['"]src['"]\s*,\s*['"]([^'"]+)['"]/g;
  while ((m = re2.exec(h)) !== null) add(m[1]);
  var re3 = /<iframe[^>]+(?:src|data-src)=["']([^"']+)/gi;
  while ((m = re3.exec(h)) !== null) add(m[1]);
  var re4 = /https?:\/\/(?:[a-z0-9\-]+\.)?(?:voe|io\d+storege|streamtape|filemoon)[^"'\s<>]+/gi;
  while ((m = re4.exec(h)) !== null) add(m[0]);
  urls.sort(function (a, b) {
    var sa = a.indexOf("player-6w") >= 0 ? 0 : 1;
    var sb = b.indexOf("player-6w") >= 0 ? 0 : 1;
    return sa - sb;
  });
  return urls;
}

async function resolveVoe(embedUrl, referer) {
  // 2026-12-10：kbj.php 嵌页的 MP4 直链就在 url= 参数里，先解参数、不取页——
  // 嵌页取数失败（31cek.xyz 不在 dfetch 白名单、直连亦可能被拦）时不再白白回空。
  var qm0 = String(embedUrl || "").match(/[?&]url=(https?%3A%2F%2F[^&]+)/i)
    || String(embedUrl || "").match(/[?&]url=(https?:\/\/[^&]+\.mp4[^&]*)/i);
  if (qm0) {
    var u0 = qm0[1];
    try { u0 = decodeURIComponent(u0); } catch (e) {}
    u0 = u0.replace(/\\\//g, "/").replace(/&amp;/g, "&");
    if (/^https?:\/\/[^\s"'<>]+\.mp4(\?|$)/i.test(u0) && !/test-videos|bigbuckbunny|big_buck_bunny/i.test(u0)) {
      return { m3u8: "", direct: u0 };
    }
  }
  var html = await fetchText(embedUrl, referer || BASE + "/");
  if (!html) return { m3u8: "", direct: "" };
  var hits = html.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/g) || [];
  if (hits.length && !/test-videos/i.test(hits[0])) return { m3u8: hits[0], direct: "" };
  var jw = html.match(/jwplayer\([^)]*\)\.setup\(\{\s*file:\s*"([^"]+)"/i);
  if (jw) {
    // JW file 可能是相对地址（如 oct4 的 /embed/ppc*.php），须按嵌套页补全；
    // 扩展名不限（.php 也可能是 HLS 播放列表），由调用方现取现验。
    var u = absUrl(jw[1], embedUrl);
    if (/^https?:\/\//i.test(u)) return { m3u8: u, direct: "" };
  }
  // file: 循环（加宽）：命中 master.txt/.m3u8//hls 即回
  var fms = [];
  var fmRe = /file:\s*"([^"]+)"/gi;
  var fm;
  while ((fm = fmRe.exec(html)) !== null) fms.push(fm[1].replace(/\\\//g, "/"));
  for (var fi = 0; fi < fms.length; fi++) {
    var f = fms[fi];
    if (f.indexOf("//") === 0) f = "https:" + f;
    if (/^https?:\/\//i.test(f) && /(master\.txt|\.m3u8|\/hls\d*\/?)/i.test(f) && !/\.vtt$/i.test(f)) {
      return { m3u8: f, direct: "" };
    }
  }
  var vsM = html.match(/var\s+src\s*=\s*"([^"]+\.m3u8[^"]*)"/i);
  if (vsM) {
    var vu = absUrl(vsM[1].replace(/&amp;/g, "&"), embedUrl);
    if (/^https?:\/\//i.test(vu)) return { m3u8: vu, direct: "" };
  }
  var cfg = voeDecode(html);
  var src = t(cfg.source);
  if (/\.m3u8/i.test(src)) return { m3u8: src, direct: "" };
  var dau = t(cfg.direct_access_url);
  if (/^https?:\/\//i.test(dau)) return { m3u8: "", direct: dau };
  if (/^https?:\/\//i.test(src)) return { m3u8: "", direct: src };
  // wkwk.php Plyr 直链（2026-12-08 补：站方新嵌页为 /embed/wkwk.php?token=，
  // <source src> 直链 mp4；须在 voeDecode 之后且防 test-videos 误劫，照猫源）
  var sm2 = html.match(/<(?:source|video)[^>]+src="([^"]+\.mp4[^"]*)"/i);
  if (sm2 && !/test-videos|BigBuckBunny/i.test(sm2[1])) {
    var du = absUrl(sm2[1].replace(/&amp;/g, "&"), embedUrl);
    if (/^https?:\/\//i.test(du)) return { m3u8: "", direct: du };
  }
  return { m3u8: "", direct: "" };
}

// 变体相对地址按 master 地址补全（不依赖 URL 构造器）
function resolveVariant(rel, baseUrl) {
  if (/^https?:\/\//i.test(rel)) return rel;
  if (rel.indexOf("//") === 0) return "https:" + rel;
  var om = String(baseUrl || "").match(/^(https?:\/\/[^\/]+)/i);
  var origin = om ? om[1] : BASE;
  if (rel.charAt(0) === "/") return origin + rel;
  var dir = String(baseUrl || "").replace(/[#?].*$/, "").replace(/\/[^\/]*$/, "/");
  return dir + rel;
}

// master 文本解析（清晰度自选）：变体 → 各档位（降序）；无变体返回 []。
function parseMasterText(txt, baseUrl) {
  var out = [];
  var re = /#EXT-X-STREAM-INF:([^\n]*)\n([^\n#][^\n]*)/g;
  var m;
  while ((m = re.exec(txt)) !== null) {
    var attrs = m[1];
    var rel = m[2].trim();
    var rm = attrs.match(/RESOLUTION=(\d+)x(\d+)/i);
    var bm = attrs.match(/BANDWIDTH=(\d+)/i);
    var label = "";
    var hh = 0;
    if (rm) {
      hh = parseInt(rm[2], 10);
      label = hh + "p";
    } else if (!bm) {
      continue;
    }
    out.push([label, resolveVariant(rel, baseUrl)]);
  }
  var order = { "1080p": 0, "720p": 1, "480p": 2 };
  out.sort(function (a, b) {
    var oa = order[a[0]] !== undefined ? order[a[0]] : 9;
    var ob = order[b[0]] !== undefined ? order[b[0]] : 9;
    return oa - ob;
  });
  return out;
}

// master 档位展开：取不到（死链，如随机快闪域名已死/被墙）返回 live:false，
// 调用方不得推死线；取到但无变体返回 live:true, vars:[]（单码流，已验可达）。
async function expandMaster(masterUrl, referer) {
  try {
    var txt = await fetchText(masterUrl, referer, function (s) { return s && s.indexOf("#EXTM3U") >= 0; });
    if (!txt || txt.indexOf("#EXTM3U") < 0) return { live: false, vars: [] };
    return { live: true, vars: parseMasterText(txt, masterUrl) };
  } catch (e) {
    return { live: false, vars: [] };
  }
}

// 播放请求头（对齐蜘蛛 play()：cloudwindow-route/ugc-cdn 线用固定 Referer，其余用站域）
function playHeadersFor(videoUrl) {
  var ref = BASE + "/";
  if (/cloudwindow-route|ugc-cdn/i.test(videoUrl)) {
    ref = "https://jeremyparticipantanything.com/";
  }
  return { "User-Agent": UA, "Referer": ref };
}

// ---- AVDB 样式详情：分类小卡片（点按出该分类的全部内容）----
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|labels?|makers?|all|全部|分类|标签|题材|片商)$/i;
function extractGenreItemsFromHtml(html) {
  var out = [];
  var seen = {};
  var baseHost = String(BASE || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  html = String(html || "");
  while ((m = re.exec(html)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = absUrl(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    if (!TAX_GENRE_RE.test(abs)) continue;
    var after = abs.split(/\/(?:genres?|tags?|categor(?:y|ies)|labels?|makers?)\//i)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (seen[abs]) continue;
    seen[abs] = 1;
    out.push({ id: abs, title: name });
    if (out.length >= 20) break;
  }
  return out;
}

async function loadDetail(link) {
  try {
    var url = t(link);
    if (!/^https?:\/\//i.test(url)) url = absUrl(url);
    // AVDB 样式：点按分类（/category/<slug>/）→ 该分类的全部影片。
    var catM = url.match(/\/category\/([^/?#]+)\/?(?:\?|#|$)/i);
    if (catM) {
      var catSlug = "";
      try { catSlug = decodeURIComponent(catM[1]); } catch (_) { catSlug = catM[1]; }
      var catKey = "";
      var catNames = Object.keys(CHANNELS);
      for (var ci = 0; ci < catNames.length; ci++) {
        var cinfo = CHANNELS[catNames[ci]];
        if (cinfo && cinfo.path === "/category/" + catM[1] + "/") { catKey = catNames[ci]; break; }
      }
      var catWorks = [];
      try {
        if (catKey) catWorks = await loadList({ path: catKey, page: 1 });
        else catWorks = await search({ keyword: catSlug, page: 1 });
      } catch (e) { catWorks = []; }
      if (!Array.isArray(catWorks)) catWorks = [];
      var catReal = catWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty"; });
      return {
        id: url,
        type: "detail",
        mediaType: "movie",
        title: catSlug,
        link: url,
        description: "分类 · 共 " + catReal.length + " 部作品",
        videoUrl: "",
        childItems: [],
        relatedItems: catReal.length ? catReal : catWorks
      };
    }
    var html = await fetchText(url);
    if (!html) {
      return { id: url, type: "url", title: "Korean BJ", link: url, description: "未找到播放地址" };
    }
    var name = "";
    var tm = html.match(/<title>([^<]+)/i);
    if (tm) {
      name = t(tm[1]).replace(/\s*[|\\\-–].*$/, "").replace(/&#8211;/g, "-");
    }
    var pic = "";
    var om = html.match(/property=["']og:image["'][^>]*content=["']([^"']+)/i);
    if (om) pic = absUrl(om[1], url);
    var taxGenres = extractGenreItemsFromHtml(html);

    var embeds = extractEmbedUrls(html, url);
    var episodes = [];
    for (var ei = 0; ei < embeds.length; ei++) {
      var emb = embeds[ei];
      var r = await resolveVoe(emb, url);
      if (r.m3u8) {
        if (/\.(m3u8|txt)(\?|$)/i.test(r.m3u8)) {
          var ex = await expandMaster(r.m3u8, emb);
          if (ex.live && ex.vars.length) {
            if (/(^|\/\/)([^/]*\.)?(kbjclub\.club|koreanbj\.club)\//i.test(r.m3u8)) {
              var hname = "";
              for (var vj = 0; vj < ex.vars.length; vj++) { if (ex.vars[vj][2]) { hname = ex.vars[vj][0]; break; } }
              if (!hname) { var ph1 = await probeHeightRelay(ex.vars[0][1]); hname = ph1 ? ph1 + "p" : "HLS"; }
              episodes.push({ name: hname, link: "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=kbjm3u8&u=" + encodeURIComponent(r.m3u8) });
              break;
            }
            for (var vi = 0; vi < ex.vars.length; vi++) {
              var vname = ex.vars[vi][0];
              if (!ex.vars[vi][2]) { var ph2 = await probeHeightRelay(ex.vars[vi][1]); vname = ph2 ? ph2 + "p" : "HLS"; }
              episodes.push({ name: vname, link: ex.vars[vi][1] });
            }
            break;
          }
          if (ex.live) { var ph3 = await probeHeightRelay(r.m3u8); episodes.push({ name: ph3 ? ph3 + "p" : "HLS", link: r.m3u8 }); break; }
          continue; // 死链：不推死线，试下一个嵌套
        }
        if (/\.mp4(\?|$)/i.test(r.m3u8)) { episodes.push({ name: "MP4", link: r.m3u8 }); break; }
        // 其它形式（如 oct4 的 .php 播放列表）：现取现验，确为 m3u8 才推。
        var ptxt = await fetchText(r.m3u8, emb, function (s) { return s && s.indexOf("#EXTM3U") >= 0; });
        if (ptxt && ptxt.indexOf("#EXTM3U") >= 0) {
          var pvars = parseMasterText(ptxt, r.m3u8);
          if (pvars.length) {
            for (var pi = 0; pi < pvars.length; pi++) {
              var pname = pvars[pi][0];
              if (!pvars[pi][2]) { var ph4 = await probeHeightRelay(pvars[pi][1]); pname = ph4 ? ph4 + "p" : "HLS"; }
              episodes.push({ name: pname, link: pvars[pi][1] });
            }
          } else {
            var ph5 = await probeHeightRelay(r.m3u8);
            episodes.push({ name: ph5 ? ph5 + "p" : "HLS", link: r.m3u8 });
          }
          break;
        }
        continue; // 验不出播放列表，试下一个嵌套
      }
      if (r.direct) {
        episodes.push({ name: "MP4", link: r.direct });
        break;
      }
      // 未解出：继续试下一个嵌套
    }
    // 分集去重（同一直链只留首个档位名）
    var seenEp = {};
    var uniqEp = [];
    for (var ui = 0; ui < episodes.length; ui++) {
      if (seenEp[episodes[ui].link]) continue;
      seenEp[episodes[ui].link] = true;
      uniqEp.push(episodes[ui]);
    }
    episodes = uniqEp;
    if (!episodes.length) {
      var earlyRet = {
        id: url,
        type: "url",
        title: name || "Korean BJ",
        link: url,
        posterPath: proxyPic(pic),
        coverUrl: proxyPic(pic),
        backdropPath: proxyPic(pic),
        description: "未找到播放地址"
      };
      if (taxGenres.length) earlyRet.genreItems = taxGenres;
      return earlyRet;
    }
    var sEps = [];
    var items = [];
    for (var si = 0; si < episodes.length; si++) {
      sEps.push({ title: episodes[si].name, videoUrl: episodes[si].link, episodeNumber: si + 1 });
      items.push({ id: episodes[si].link, type: "url", title: (name || "Korean BJ") + " " + episodes[si].name, name: episodes[si].name, mediaType: "movie", seasonNumber: 1, episodeNumber: si + 1, videoUrl: episodes[si].link, link: episodes[si].link, posterPath: proxyPic(pic), coverUrl: pic });
    }
    var ret = {
      id: url,
      type: "url",
      title: name || "Korean BJ",
      link: url,
      posterPath: proxyPic(pic),
      coverUrl: proxyPic(pic),
      backdropPath: proxyPic(pic),
      videoUrl: episodes[0].link,
      episodes: episodes,
      seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }],
      episodeItems: items,
      childItems: items
    };
    if (taxGenres.length) ret.genreItems = taxGenres;
    return ret;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// unwrapLink：App 可能把集对象直接传给 loadResource，String(对象) 得 "[object Object]"，
// 递归从对象/字符串/数组里抠出链接字符串，优先 videoUrl（集对象自带可播地址）。
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return t(v);
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.videoUrl === "string" && v.videoUrl) return t(v.videoUrl);
    if (typeof v.link === "string" && v.link) return t(v.link);
    if (typeof v.url === "string" && v.url) return t(v.url);
    if (typeof v.id === "string" && v.id) return t(v.id);
    if (v.item) { v = v.item; depth++; continue; }
    if (v.videoUrl) { v = v.videoUrl; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    return "";
  }
  return "";
}

// 分集直链原样透传（不二次解析；.php 线亦直接当 HLS 流出，不可再当嵌套页解析）

// ---- AVDB 回落（欧美标题匹配版，由 wrap_western.py 加入）----
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var h = new URL(String(raw || "")).hostname.toLowerCase();
    var exact = [];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["kbjclub.club"];
    for (var j = 0; j < suffix.length; j++) { if (h === suffix[j] || h.endsWith("." + suffix[j])) return true; }
    return false;
  } catch (e) { return false; }
}
function avdbIsBareForeignStream(raw) {
  var u = String(raw || "");
  return /^https?:\/\//i.test(u) && /\.(m3u8|mp4)(\?|#|$)/i.test(u) && u.indexOf("@@") < 0 && !avdbIsOwnStreamHost(u);
}
function avdbRawLinkOf(params) {
  var v = params, depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return v;
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return v.link;
    if (typeof v.videoUrl === "string" && v.videoUrl) return v.videoUrl;
    if (typeof v.id === "string" && v.id) return v.id;
    if (typeof v.url === "string" && v.url) return v.url;
    if (v.item) { v = v.item; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    return "";
  }
  return "";
}
function avdbIsOwnLink(raw) {
  var u = String(raw || "");
  if (avdbIsOwnStreamHost(u)) return true;
  if (!u) return true;
  if (u.indexOf("@@") >= 0) return true;
  if (/\.m3u8(\?|$)/i.test(u) || /\.mp4(\?|$)/i.test(u)) return avdbIsOwnStreamHost(u);
  if (!/^https?:\/\//i.test(u)) return true;
  var hosts = [];
  try {
    var names = ["HOST", "BASE", "SITE", "JN_HOST", "HOST_URL", "BASE_URL", "SITE_URL", "DOMAIN", "ORIGIN", "SITE_HOST", "MAIN_URL", "WEB_HOST", "API_HOST", "HOSTNAME"];
    for (var i = 0; i < names.length; i++) {
      try { var v = eval(names[i]); if (typeof v === "string" && v.indexOf("http") === 0) hosts.push(v); } catch (e0) {}
    }
  } catch (e1) {}
  for (var j = 0; j < hosts.length; j++) {
    try {
      var h = String(hosts[j]).replace(/^https?:\/\//, "").split("/")[0].toLowerCase();
      if (h && u.toLowerCase().indexOf(h) >= 0) return true;
    } catch (e2) {}
  }
  if (!hosts.length && /avdb/i.test(u)) return false;
  return false;
}
function avdbTitleTokens(params) {
  var parts = [];
  function grab(v, depth) {
    if (v == null || depth > 4) return;
    if (typeof v === "string") { parts.push(v); return; }
    if (typeof v !== "object") return;
    if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) grab(v[i], depth + 1); return; }
    var keys = ["title", "seriesName", "description", "name"];
    for (var k = 0; k < keys.length; k++) { if (v[keys[k]] !== undefined) grab(v[keys[k]], depth + 1); }
  }
  grab(params, 0);
  var s2 = parts.join(" ");
  s2 = s2.replace(/^[A-Za-z0-9]+[\.\s]\d{2,4}[\.\s]\d{1,2}[\.\s]\d{1,2}\s+/, " ");
  var toks = String(s2).toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
  var stop = { the: 1, a: 1, an: 1, and: 1, of: 1, in: 1, on: 1, for: 1, with: 1, to: 1 };
  var out = [];
  var seen = {};
  for (var i = 0; i < toks.length; i++) {
    var w = toks[i];
    if (w.length >= 3 && !stop[w] && !/^\d+$/.test(w) && !seen[w]) { seen[w] = 1; out.push(w); }
  }
  return out;
}
function avdbQualityOf(name) {
  var n = String(name || "");
  var mm = n.match(/(\d{3,4})\s*p\b/i);
  if (mm) return parseInt(mm[1], 10);
  if (/FHD/i.test(n) || /原画/.test(n)) return 1080;
  return -1;
}
function avdbRowsFromDetail(dd) {
  var rows = [];
  if (!dd || typeof dd !== "object") return rows;
  var eps = dd.episodeItems || dd.childItems || [];
  for (var i = 0; i < eps.length; i++) {
    var e = eps[i] || {};
    var u = String(e.videoUrl || e.url || e.link || "");
    if (!u) continue;
    rows.push({ name: String(e.title || e.name || "播放"), videoUrl: u });
  }
  if (!rows.length && dd.videoUrl) {
    rows.push({ name: String(dd.title || "播放"), videoUrl: String(dd.videoUrl) });
  }
  return rows;
}
function avdbLinkOf(params) {
  var p = params || {};
  var v = p.link || p.url || p.videoUrl || p.id || "";
  if (typeof v === "object") v = v.link || v.url || v.id || "";
  return String(v || "");
}
async function loadResourceWrap(params) {
  var rawLink = avdbLinkOf(params);
  if (avdbIsOwnLink(rawLink)) {
    try {
      var r0 = await loadResourceOrig(params);
      if (r0 && r0.length) return r0;
    } catch (e0) {}
    if (!rawLink) return [];
  }
  try {
    var toks = avdbTitleTokens(params);
    if (toks.length < 2) return [];
    var q = toks.join(" ");
    var hits = await search({ keyword: q, page: 1 });
    var best = null;
    var bestScore = 0;
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk = String(it.link || it.id || "");
      var tt = String(it.title || "").toLowerCase();
      if (!lk || !tt) continue;
      if (lk.indexOf("/empty") >= 0 || tt.indexOf("not found") >= 0 || tt.indexOf("没有找到") >= 0) continue;
      var sc = 0;
      for (var t = 0; t < toks.length; t++) { if (tt.indexOf(toks[t]) >= 0) sc++; }
      if (sc >= 2 && sc > bestScore) { bestScore = sc; best = lk; }
    }
    if (!best) return [];
    var rows = [];
    try {
      var rr = await loadResourceOrig({ link: best });
      if (rr && rr.length) rows = rr;
    } catch (e2) {}
    if (!rows.length) {
      try {
        var dd = await loadDetail(best);
        rows = avdbRowsFromDetail(dd);
      } catch (e3) {}
    }
    rows.sort(function (a, b) { return avdbQualityOf(b.name) - avdbQualityOf(a.name); });
    return rows;
  } catch (e) { return []; }
}

async function loadResource(params) {
  var rows = await loadResourceWrap(params);
  if (rows && rows.length) return rows;
  try {
    var rawLink = avdbLinkOf(params);
    if (avdbIsBareForeignStream(rawLink)) {
      var o = await loadResourceOrig(params);
      if (o && o.length) return o;
    }
  } catch (e) {}
  return rows || [];
}

async function loadResourceOrig(params) {
  var raw = unwrapLink(params);
  if (!raw) return [];
  return [{ name: "播放", url: raw, playerType: "app", customHeaders: playHeadersFor(raw) }];
}
