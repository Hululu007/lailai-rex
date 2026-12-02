// v1.0.5：AVDB 样式详情核实（真站页）：详情页含全站女优前 20/类型 16/厂商 20/厂牌 15 的全局筛选列表，整页扫会把 Yui Hatano 等非本片女优算进 peoples；改只取 mvic-desc 本片信息块（Studio/Label/Actor(s)/Genre(s) 四行：本片仅 Nanami Mai + 6 个自有类型）；genreItems 补 link；补全覆盖派发（loadList peopleId/genreId、loadDetail 裸名先女优后类型再搜索）
// PubJav for REX (lai_pubjav v1.0.3)
// v1.0.3（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// v1.0.2（2026-11-21）：修真机“详情显示按需解析、点播转圈”——根因不在模块 POST，
//   而在 F4 上游已死：f4scdn.com / f4splay.vip 的 embed 源站回 502 Bad Gateway，
//   新鲜现铸的 embed（Worker /resolve 当场铸出）取 embed 页也 502，/f4 路由因此
//   全灭（"f4 embed status 502"），详情现解拿不到 master → 只剩无 videoUrl 的 F4 懒行
//   → App 显示按需解析；点播现解同样死在 /f4 → 回 [] → 转圈。sextb 同款 /f4 亦受累。
//   修法：① 加 SW 第二线（站内真实按钮，data-id 与 F4 同页）：同款 POST 取 embed，
//   走 sextb-hls Worker /v（hglink.to 系 embed）取 master 出线；F4 保留首位，
//   f4scdn 恢复即能播。② 修两处真缺陷：懒行 videoUrl 空串（App 当无内容，改整个省略
//   该键；顶层 videoUrl 无 master 时也不设）；POST 补同会话 Cookie 回显（javdo 同款
//   cookieFromHeaders，运行侧回传响应头时显式取 Set-Cookie 发 Cookie 头，不回传时靠
//   App 共享 jar）+ Origin 头（浏览器 POST 自带，站方可能校验）。③ SW 线注意：
//   sextb 侧 SW 实测 /v 回的播单分片全是 PNG 广告图（诱饵播单），SW 能否真播须真机定性，
//   若 SW 亦播不了则 PubJav 暂无可播线、只等 f4scdn 恢复。
// v1.0.1（2026-11-14）：修真机“BEB-073 出 720p 行、点播空白”——根因是点播全靠 loadResource 二次解析，
//   二次 ajax 的 __pt 疑似一次性、详情页一旦被缓存就复用过期 pt，resolveF4 在点播时失败回 []，
//   播放区空白。修法按 sextb 1.0.3 / javhey / 24jav 同款交接：详情现解的变体地址直接进集内 videoUrl
//   （点播即播，不再等二次解析）；link/id 仍留懒解析 @@F4 token 作回落；loadResource 保留新鲜现解，
//   现解失败时用详情时缓存的 embed 地址回 /f4 主播单兜底；已是 Worker /f4|/p 地址的入参直接出流。
// 移植自 mira-cat 蜘蛛 pubjav.js（只读蓝图），站 https://pubjav.com/。
// 分类：4 个顶级（首页最新 / 有码 / 无码 / 素人）+ 4 组筛选卡片：
//   类型 16（站内全量）/ 女优前 20 / 厂商前 20 / 厂牌前 15（均按站内人气取前 N）。
// 列表：/movies、/movies?genre=X、/genre/<slug>、/actor/<slug>、/studio/<slug>、/label/<slug>；
//   翻页 /movies/pg-N、/movies?genre=X&pg=N、其余 /pg-N 后缀。
// 卡片：<a href="/play/<slug>" title="...">，番号 mli-code、时长 mli-runtimes、
//   封面取 <img data-original>（src 是占位图）。
// 播放链（VM 全链实测通）：详情页 filmId/__pt/__pk + F4 按钮 data-id
//   -> POST /ajax/player（pt 必填）-> player_enc 用 __pk 做 base64+XOR 解密
//   -> iframe f4scdn.com/e/<code> -> sextb-hls v4 Worker /f4 取 master
//   -> 解析 #EXT-X-STREAM-INF 变体出线。F4 实测单档 720p，有几档出几档，绝不编造。
//   master 与分片强制 Origin: https://f4scdn.com，直链播单必死，故只出 Worker /f4 地址。
//   签名 300 秒有效：详情只存档位名，loadResource 点播现取新鲜地址。
// REX 不接猫源字幕芯（REX 侧字幕走 lai_subtitleagg 聚合模块）。

WidgetMetadata = {
  id: "lai_pubjav",
  title: "PubJav",
  description: "PubJav：JAV 站，4 顶级 + 类型/女优/厂商/厂牌筛选，F4/SW 双线走 sextb-hls Worker /f4 与 /v，单档 720p，点播现解",
  author: "lai",
  version: "1.0.8",
  requiredVersion: "0.0.1",
  site: "https://pubjav.com",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] },
    { title: "首页最新", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "home" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "censored" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "uncensored" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "amateur" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "类型", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "genre" }, { name: "sub", title: "类型", type: "enumeration", value: "/genre/reducing-mosaic", enumOptions: [{"title": "Reducing Mosaic", "value": "/genre/reducing-mosaic"}, {"title": "Uncensored Leaked", "value": "/genre/uncensored-leaked"}, {"title": "Amateur", "value": "/genre/amateur"}, {"title": "Anal", "value": "/genre/anal"}, {"title": "AV Idol", "value": "/genre/av-idol"}, {"title": "Beautiful Girl", "value": "/genre/beautiful-girl"}, {"title": "Beautiful Pussy", "value": "/genre/beautiful-pussy"}, {"title": "Big Asses", "value": "/genre/big-asses"}, {"title": "Big Tits", "value": "/genre/big-tits"}, {"title": "Blowjob", "value": "/genre/blowjob"}, {"title": "Bondage", "value": "/genre/bondage"}, {"title": "Bukkake", "value": "/genre/bukkake"}, {"title": "Cheating Wife", "value": "/genre/cheating-wife"}, {"title": "Cosplay", "value": "/genre/cosplay"}, {"title": "Creampie", "value": "/genre/creampie"}, {"title": "Cumshot", "value": "/genre/cumshot"}] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "女优", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "actor" }, { name: "sub", title: "女优", type: "enumeration", value: "/actor/yui-hatano", enumOptions: [{"title": "Yui Hatano", "value": "/actor/yui-hatano"}, {"title": "Yu Shinoda", "value": "/actor/yu-shinoda"}, {"title": "Hibiki Otsuki", "value": "/actor/hibiki-otsuki"}, {"title": "Mao Hamasaki", "value": "/actor/mao-hamasaki"}, {"title": "Kanako Iioka", "value": "/actor/kanako-iioka"}, {"title": "Ichika Matsumoto", "value": "/actor/ichika-matsumoto"}, {"title": "Julia", "value": "/actor/julia"}, {"title": "Asahi Mizuno", "value": "/actor/asahi-mizuno"}, {"title": "Akari Niimura", "value": "/actor/akari-niimura"}, {"title": "Mizuki Yayoi", "value": "/actor/mizuki-yayoi"}, {"title": "Aika", "value": "/actor/aika"}, {"title": "Kanako Ioka", "value": "/actor/kanako-ioka"}, {"title": "Waka Misono", "value": "/actor/waka-misono"}, {"title": "Reiko Kobayakawa", "value": "/actor/reiko-kobayakawa"}, {"title": "Kurea Hasumi", "value": "/actor/kurea-hasumi"}, {"title": "Himari Hanazawa", "value": "/actor/himari-hanazawa"}, {"title": "Yui Tenma", "value": "/actor/yui-tenma"}, {"title": "Mitsuki Nagisa", "value": "/actor/mitsuki-nagisa"}, {"title": "Yumi Kazama", "value": "/actor/yumi-kazama"}, {"title": "Rena Aoi", "value": "/actor/rena-aoi"}] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "厂商", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "studio" }, { name: "sub", title: "厂商", type: "enumeration", value: "/studio/fc2ppv", enumOptions: [{"title": "FC2PPV", "value": "/studio/fc2ppv"}, {"title": "MADONNA", "value": "/studio/madonna"}, {"title": "MOODYZ", "value": "/studio/moodyz"}, {"title": "S1 NO.1 STYLE", "value": "/studio/s1-no-1-style"}, {"title": "SOD Create", "value": "/studio/sod-create"}, {"title": "Attackers", "value": "/studio/attackers"}, {"title": "Prestige", "value": "/studio/prestige"}, {"title": "Idea Pocket", "value": "/studio/idea-pocket"}, {"title": "K M Produce", "value": "/studio/k-m-produce"}, {"title": "Venus", "value": "/studio/venus"}, {"title": "Fitch", "value": "/studio/fitch"}, {"title": "Das!!", "value": "/studio/das-"}, {"title": "Glory Quest", "value": "/studio/glory-quest"}, {"title": "Hunter", "value": "/studio/hunter"}, {"title": "Tameike Goro", "value": "/studio/tameike-goro"}, {"title": "Center Village", "value": "/studio/center-village"}, {"title": "Honnaka", "value": "/studio/honnaka"}, {"title": "Premium", "value": "/studio/premium"}, {"title": "Wanz Factory", "value": "/studio/wanz-factory"}, {"title": "Doc", "value": "/studio/doc"}] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "厂牌", functionName: "loadList", cacheDuration: 180, params: [{ name: "zone", title: "分类", type: "constant", value: "label" }, { name: "sub", title: "厂牌", type: "enumeration", value: "/label/madonna", enumOptions: [{"title": "Madonna", "value": "/label/madonna"}, {"title": "S1 NO.1 STYLE", "value": "/label/s1-no-1-style"}, {"title": "MOODYZ DIVA", "value": "/label/moodyz-diva"}, {"title": "HHH Group", "value": "/label/hhh-group"}, {"title": "Tissue", "value": "/label/tissue"}, {"title": "GLORY QUEST", "value": "/label/glory-quest"}, {"title": "Das", "value": "/label/das"}, {"title": "SOD star", "value": "/label/sod-star"}, {"title": "Honnaka", "value": "/label/honnaka"}, {"title": "ALEDDIN", "value": "/label/aleddin"}, {"title": "OPPAI", "value": "/label/oppai"}, {"title": "Tameike Goro", "value": "/label/tameike-goro-"}, {"title": "Fitch", "value": "/label/fitch"}, {"title": "Kawaii", "value": "/label/kawaii"}, {"title": "Wanz Factory", "value": "/label/wanz-factory"}] }, { name: "page", title: "页码", type: "page", value: "1" }] }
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

var HOST = "https://pubjav.com";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
var WORKER = "https://sextb-hls.li768435813.workers.dev";
// 详情现解成功时缓存的 embed 地址（同 App 会话内有效）：点播时新鲜现解若失败
// （如 __pt 一次性、详情页被缓存复用过期 pt），用它回 /f4 主播单兜底，不直接空白。
var EMBED_CACHE = {};

function t(v) {
  return String(v == null ? "" : v).trim();
}

function decodeHtml(s) {
  var r = t(s)
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
  r = r.replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); });
  r = r.replace(/&#x([0-9a-fA-F]+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 16)); });
  return r;
}

function absUrl(u) {
  u = t(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return HOST + u;
  return HOST + "/" + u;
}

// 纯 JS base64 解码成字节数组（无 Buffer/atob）
function b64decodeBytes(s) {
  s = String(s || "").replace(/-/g, "+").replace(/_/g, "/").replace(/\s+/g, "");
  while (s.length % 4) s += "=";
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var rev = {};
  for (var i = 0; i < chars.length; i++) rev[chars.charAt(i)] = i;
  var bytes = [];
  for (var j = 0; j < s.length; j += 4) {
    var a = rev[s.charAt(j)] || 0;
    var b = rev[s.charAt(j + 1)] || 0;
    var c = s.charAt(j + 2) === "=" ? 0 : (rev[s.charAt(j + 2)] || 0);
    var d = s.charAt(j + 3) === "=" ? 0 : (rev[s.charAt(j + 3)] || 0);
    bytes.push((a << 2) | (b >> 4));
    if (s.charAt(j + 2) !== "=") bytes.push(((b & 15) << 4) | (c >> 2));
    if (s.charAt(j + 3) !== "=") bytes.push(((c & 3) << 6) | d);
  }
  return bytes;
}

// 纯 JS UTF-8 解码字节数组
function utf8Decode(bytes) {
  var out = "";
  for (var k = 0; k < bytes.length; k++) {
    var by = bytes[k];
    if (by < 128) { out += String.fromCharCode(by); continue; }
    var extra = (by >= 240 ? 3 : (by >= 224 ? 2 : (by >= 192 ? 1 : 0)));
    var code = by & (extra === 3 ? 7 : (extra === 2 ? 15 : 31));
    for (var e2 = 1; e2 <= extra && k + e2 < bytes.length; e2++) {
      code = (code << 6) | (bytes[k + e2] & 63);
    }
    k += extra;
    out += String.fromCharCode(code);
  }
  return out;
}

// player_enc 解密：base64 解出字节 -> 逐字节 XOR __pk（循环）-> UTF-8 还原
function xorDecrypt(enc, key) {
  if (!enc || !key) return "";
  try {
    var buf = b64decodeBytes(enc);
    var out = [];
    for (var i = 0; i < buf.length; i++) {
      out.push(buf[i] ^ key.charCodeAt(i % key.length));
    }
    return utf8Decode(out);
  } catch (e) { return ""; }
}

var SITE_FETCH = "https://site-fetch.li768435813.workers.dev";
function looksRealHtmlP(s) {
  return !!s && s.length > 2000 && !/Your request was blocked|Just a moment|Checking your browser|Attention Required|cf-challenge/i.test(s);
}
async function getHtml(url, extraHeaders) {
  var headers = { "User-Agent": UA, "Referer": HOST + "/" };
  if (extraHeaders) {
    for (var k in extraHeaders) headers[k] = extraHeaders[k];
  }
  async function one(u, h) {
    try {
      var res = await Widget.http.get(u, { headers: h, timeout: 20000 });
      return res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
    } catch (e) { return ""; }
  }
  // Worker 中转地址（/f4 /v）只走直取，不套取页腿
  if (url.indexOf(WORKER) === 0) return await one(url, headers);
  var legs = [
    one(url, headers),
    one(SITE_FETCH + "/?u=" + encodeURIComponent(url), headers),
    one("https://r.jina.ai/" + url, { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Referer": HOST + "/", "x-respond-with": "html" })
  ];
  var settled = await Promise.all(legs);
  for (var i = 0; i < settled.length; i++) {
    if (looksRealHtmlP(settled[i])) return settled[i];
  }
  await new Promise(function (r) { if (typeof setTimeout === "function") setTimeout(r, 1200); else r(); });
  var again = await one(url, headers);
  if (looksRealHtmlP(again)) return again;
  return settled[0] || "";
}

// Set-Cookie -> Cookie 头（只取真实 cookie 名值，剔 expires/path/domain 等属性；
// javdo 同款。运行侧不回传响应头时返回 ""，调用方不发 Cookie 头、靠 App 共享 jar）
function cookieFromHeaders(headers) {
  if (!headers) return "";
  var raw = "";
  try {
    if (typeof headers.getSetCookie === "function") {
      var arr = headers.getSetCookie();
      if (arr && arr.length) raw = arr.join("\n");
    }
  } catch (e) { /* 无 getSetCookie */ }
  if (!raw) raw = headers["set-cookie"] || headers["Set-Cookie"] || "";
  if (!raw) return "";
  var out = [];
  var lines = String(raw).split("\n");
  for (var i = 0; i < lines.length; i++) {
    var kv = t(lines[i].split(";")[0]);
    if (kv && kv.indexOf("=") > 0) out.push(kv);
  }
  return out.join("; ");
}

// 取页并回传响应头里的 Cookie（详情页会话 Cookie，供 ajax/player POST 回显）
async function getHtmlRaw(url, extraHeaders) {
  try {
    var headers = { "User-Agent": UA, "Referer": HOST + "/" };
    if (extraHeaders) {
      for (var k in extraHeaders) headers[k] = extraHeaders[k];
    }
    var res = await Widget.http.get(url, { headers: headers, timeout: 20000 });
    var body = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
    var cookie = "";
    try { cookie = cookieFromHeaders(res && res.headers); } catch (e) { cookie = ""; }
    return { body: body, cookie: cookie };
  } catch (e) { return { body: "", cookie: "" }; }
}

async function postForm(url, fields, referer, cookie) {
  var body = "";
  var first = true;
  for (var k in fields) {
    if (!first) body += "&";
    first = false;
    body += encodeURIComponent(k) + "=" + encodeURIComponent(fields[k]);
  }
  try {
    var headers = {
      "User-Agent": UA,
      "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      "Accept": "application/json, text/javascript, */*; q=0.01",
      "X-Requested-With": "XMLHttpRequest",
      "Origin": HOST,
      "Referer": referer || HOST + "/"
    };
    if (cookie) headers["Cookie"] = cookie;
    var res = await Widget.http.post(url, body, { headers: headers });
    var data = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
    return data;
  } catch (e) { return ""; }
}

function emptyItem(msg) {
  return [{ id: "empty", type: "url", title: msg || "没有找到相关内容" }];
}

function listUrl(id, page) {
  var p = Math.max(1, parseInt(page, 10) || 1);
  var base;
  if (id === "home" || id === "" || id == null) base = "/movies";
  else if (id === "censored") base = "/movies?genre=censored";
  else if (id === "uncensored") base = "/movies?genre=uncensored";
  else if (id === "amateur") base = "/movies?genre=amateur";
  else base = String(id);
  if (p <= 1) return HOST + base;
  if (base.indexOf("?") >= 0) return HOST + base + "&pg=" + p;
  return HOST + base + "/pg-" + p;
}

function parseList(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var re = /<a[^>]*href="\/play\/([^"]+)"[^>]*title="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var slug = m[1];
    if (!slug || seen[slug]) continue;
    var body = m[3] || "";
    var cm = body.match(/<span class="mli-code">([^<]*)<\/span>/i);
    var rm = body.match(/<span class="mli-runtimes">([^<]*)<\/span>/i);
    var im = body.match(/data-original="([^"]+)"/i) || body.match(/<img[^>]*src="(https?:\/\/[^"]+)"/i);
    var title = decodeHtml(t(m[2]));
    if (!title) continue;
    seen[slug] = 1;
    var code = cm ? t(cm[1]) : "";
    var mins = rm ? t(rm[1]) : "";
    var remarks = code + (mins ? (code ? " · " : "") + mins + "分钟" : "");
    out.push({
      id: HOST + "/play/" + slug,
      type: "url",
      title: title,
      posterPath: im ? absUrl(im[1]) : "",
      coverUrl: im ? absUrl(im[1]) : "",
      backdropPath: im ? absUrl(im[1]) : "",
      link: HOST + "/play/" + slug,
      description: remarks,
      mediaType: "movie"
    });
  }
  return out;
}

var ZONE_DEFAULT = { genre: "/genre/reducing-mosaic", actor: "/actor/yui-hatano", studio: "/studio/fc2ppv", label: "/label/madonna" };

async function loadList(params) {
  params = params || {};
  // 全覆盖派发：App 点 peoples/genreItems 可能调 loadList(peopleId/genreId)。
  var _pid = t(params.peopleId || params.personId || "");
  var _gid = t(params.genreId || params.genre || "");
  if (_pid || _gid) {
    var _tok = _pid || _gid;
    var _pm = _tok.match(/\/(genre|actor|studio|label)\/([^\/\?#]+)/);
    if (_pm) return await loadList({ zone: _pm[1], sub: "/" + _pm[1] + "/" + _pm[2].split("/")[0], page: params.page || 1 });
    var _pre = _tok.match(/^(actor|genre|studio|label|tag):(.+)$/);
    if (_pre) { var _z = _pre[1] === "tag" ? "genre" : _pre[1]; return await loadList({ zone: _z, sub: "/" + _z + "/" + _pre[2], page: params.page || 1 }); }
    var _slug = _tok.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    var _w = await loadList({ zone: "actor", sub: "/actor/" + _slug, page: 1 });
    if (taxRealWorks(_w || []).length) return _w;
    var _w2 = await loadList({ zone: "genre", sub: "/genre/" + _slug, page: 1 });
    if (taxRealWorks(_w2 || []).length) return _w2;
    return await search({ keyword: _tok, page: params.page || 1 });
  }
  var zone = t(params.zone || "home");
  var sub = t(params.sub || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var id = zone;
  if (zone === "genre" || zone === "actor" || zone === "studio" || zone === "label") {
    id = sub || ZONE_DEFAULT[zone] || "";
  }
  try {
    var html = await getHtml(listUrl(id, page));
    var list = parseList(html);
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return emptyItem("请输入关键词");
  try {
    var base = "/search/" + encodeURIComponent(wd);
    var url = page <= 1 ? HOST + base : HOST + base + "/pg-" + page;
    var html = await getHtml(url);
    var list = parseList(html);
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || "");
  return String(x);
}

// 从详情页提取：filmId、__pt、__pk、F4 与 SW 服务器的 data-id
function extractPlayerInfo(html) {
  var out = { filmId: "", pt: "", pk: "", f4ep: "", swep: "" };
  if (!html) return out;
  var m = html.match(/filmId\s*=\s*(\d+)/);
  if (m) out.filmId = m[1];
  m = html.match(/window\.__pt\s*=\s*"([^"]+)"/);
  if (m) out.pt = m[1];
  m = html.match(/window\.__pk\s*=\s*"([^"]+)"/);
  if (m) out.pk = m[1];
  var re = /data-source="(\d+)"\s+data-id="(-?\d+)"[^>]*>([\s\S]{0,120}?)<\/button>/g;
  var bm;
  while ((bm = re.exec(html)) !== null) {
    var name = t(decodeHtml(bm[3]).replace(/<[^>]*>/g, " "));
    if (bm[2] && bm[2].charAt(0) !== "-") {
      if (name === "F4" && !out.f4ep) {
        out.f4ep = bm[2];
        if (!out.filmId) out.filmId = bm[1];
      } else if (name === "SW" && !out.swep) {
        out.swep = bm[2];
        if (!out.filmId) out.filmId = bm[1];
      }
    }
    if (out.f4ep && out.swep) break;
  }
  return out;
}

// POST /ajax/player 拿 embed 地址（player_enc XOR 解密）；episodeId 为 F4/SW 的 data-id；
// cookie 为详情页同会话 Cookie（回显；无则不发，靠 App 共享 jar）
async function resolveEmbed(durl, info, episodeId, cookie) {
  if (!info || !info.filmId || !episodeId || !info.pt || !info.pk) return "";
  var resp = await postForm(HOST + "/ajax/player",
    { episode: episodeId, filmId: info.filmId, pt: info.pt }, durl, cookie);
  if (!resp) return "";
  var playerEnc = "";
  try {
    var j = JSON.parse(resp);
    playerEnc = j && j.player_enc ? String(j.player_enc) : "";
  } catch (e) { return ""; }
  if (!playerEnc) return "";
  var playerHtml = xorDecrypt(playerEnc, info.pk);
  var m = playerHtml.match(/<iframe[^>]+src="(https?:\/\/[^"]+)"/i);
  if (!m) return "";
  return m[1];
}

// Worker 取 master 播单：F4 走 /f4（f4scdn embed），SW 走 /v（xfs embed）；
// Worker 内现取签名 src 并注入 Origin 改写。无 #EXTM3U 即失败（上游 502 时亦如此）。
async function workerMaster(embedUrl, durl, line) {
  var route = line === "SW" ? "/v" : "/f4";
  var u = WORKER + route + "?u=" + encodeURIComponent(embedUrl) + "&r=" + encodeURIComponent(durl);
  var txt = await getHtml(u, { "Accept": "application/vnd.apple.mpegurl,*/*" });
  if (!txt || txt.indexOf("#EXTM3U") < 0) return "";
  return txt;
}

// 某条线的 Worker 主播单地址（详情顶层 videoUrl 用）
function workerLineUrl(line, embed, durl) {
  var route = line === "SW" ? "/v" : "/f4";
  return WORKER + route + "?u=" + encodeURIComponent(embed) + "&r=" + encodeURIComponent(durl);
}

// 解析 master 里的变体：#EXT-X-STREAM-INF(RESOLUTION=WxH) 下一行是变体地址
function parseVariants(master) {
  var out = [];
  if (!master) return out;
  var lines = String(master).split(/\r?\n/);
  for (var i = 0; i < lines.length; i++) {
    var s = t(lines[i]);
    if (s.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    var rm = s.match(/RESOLUTION=(\d+)x(\d+)/i);
    var height = rm ? parseInt(rm[2], 10) : 0;
    var url = "";
    for (var j = i + 1; j < lines.length && j <= i + 2; j++) {
      var u = t(lines[j]);
      if (u && u.charAt(0) !== "#") { url = u; break; }
    }
    if (!url) continue;
    var label = height ? (height + "p") : "";
    if (!label) {
      var lm = url.match(/\/(\d{3,4})p\//);
      if (lm) label = lm[1] + "p";
    }
    if (!label) label = "原画";
    out.push({ label: label, height: height, url: url });
  }
  return out;
}

function slugOf(durl) {
  var m = String(durl || "").match(/\/play\/([^/?#]+)/i);
  return m ? m[1] : "";
}

// 会话配对解析：详情+ajax 同出口同会话（pt 绑 session）；f4-sess 服务端配对回嵌页。
var SESS_URL = "https://f4-sess-acme-a76e1.vercel.app/api/sess";
async function sessMeta(durl) {
  try {
    var res = await Widget.http.get(SESS_URL + "?u=" + encodeURIComponent(durl) + "&line=META", {
      headers: { "User-Agent": UA },
      timeout: 30000
    });
    var body = res && res.data != null ? String(res.data) : "";
    var j = JSON.parse(body);
    if (j && j.ok && j.diag) return j.diag;
  } catch (e) { /* 忽略 */ }
  return null;
}

async function sessEmbed(durl, lineName) {
  try {
    var u = SESS_URL + "?u=" + encodeURIComponent(durl) + "&line=" + encodeURIComponent(lineName || "");
    var res = await Widget.http.get(u, { headers: { "User-Agent": UA, "Accept": "application/json" }, timeout: 30000 });
    var body = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
    var o = null;
    try { o = body ? JSON.parse(body) : null; } catch (e) { o = null; }
    if (o && o.ok && o.embed) return String(o.embed);
  } catch (e) { /* 落旧腿 */ }
  return "";
}
function jsUnescapeSingle(s) {
  return String(s || "").replace(/\\(.)/g, function (m, c) {
    if (c === "n") return "\n";
    if (c === "r") return "\r";
    if (c === "t") return "\t";
    return c;
  });
}
function unpackDeanEdwards(html) {
  var m = String(html || "").match(/eval\(function\(p,a,c,k,e,d\)[\s\S]*?\}\s*\(\s*'((?:[^'\\]|\\.)*)'\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*'((?:[^'\\]|\\.)*)'\.split\('\|'\)/);
  if (!m) return "";
  var p = jsUnescapeSingle(m[1]);
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = jsUnescapeSingle(m[4]).split("|");
  var enc = function (n) {
    return (n < a ? "" : enc(Math.floor(n / a))) + ((n % a) > 35 ? String.fromCharCode((n % a) + 29) : (n % a).toString(36));
  };
  var i = c;
  while (i--) {
    if (k[i]) {
      var word = k[i];
      p = p.replace(new RegExp("\\b" + enc(i) + "\\b", "g"), function () { return word; });
    }
  }
  return p;
}
function extractHlsLinks(text) {
  var links = {};
  var re = /"hls(\d+)"\s*:\s*"([^"]+)"/g;
  var m;
  while ((m = re.exec(String(text || "")))) links["hls" + m[1]] = m[2];
  if (!Object.keys(links).length) {
    var f = String(text || "").match(/"file"\s*:\s*"(https?:[^"]+?\.m3u8[^"]*)"/) || String(text || "").match(/(https?:\/\/[^\s"'\\]+\.m3u8[^\s"'\\]*)/);
    if (f) links.hls2 = f[1];
  }
  return links;
}
function resolveAbs(uri, base) {
  uri = t(uri);
  if (!uri) return "";
  if (/^https?:\/\//i.test(uri)) return uri;
  if (uri.indexOf("//") === 0) return "https:" + uri;
  var m = String(base || "").match(/^(https?:\/\/[^\/]+)(\/.*)?$/i);
  if (!m) return uri;
  var origin = m[1];
  var path = m[2] || "/";
  if (uri.charAt(0) === "/") return origin + uri;
  var dir = path.slice(0, path.lastIndexOf("/") + 1);
  return origin + dir + uri;
}
// SW 直解：嵌页（设备 IP）-> 解 packer -> hls3/hls2 -> master 变体（直链+Referer/Origin 头）
async function swDirectVariants(embed, durl) {
  try {
    var eurl = embed;
    try {
      var uu = new URL(eurl);
      if (/(^|\.)hglink\.to$/i.test(uu.hostname)) { uu.hostname = "trailerhg.xyz"; eurl = uu.href; }
    } catch (e) { /* keep */ }
    var res = await Widget.http.get(eurl, { headers: { "User-Agent": UA, "Referer": durl || HOST + "/" }, timeout: 20000 });
    var html = res && res.data != null ? String(res.data) : "";
    if (!html) return null;
    var links = extractHlsLinks(unpackDeanEdwards(html) || html);
    var order = [links.hls3, links.hls2];
    for (var oi = 0; oi < order.length; oi++) {
      if (!order[oi]) continue;
      var murl = resolveAbs(order[oi], eurl);
      var mt = "";
      try {
        var pr = await Widget.http.get(murl, { headers: { "User-Agent": UA, "Referer": eurl, "Origin": originOf(eurl) }, timeout: 8000 });
        mt = pr && pr.data != null ? String(pr.data) : "";
      } catch (e) { mt = ""; }
      if (mt.indexOf("#EXTM3U") >= 0) {
        var vars = parseVariants(mt);
        // parseVariants 回的变体地址可能是相对的，绝对化
        for (var vi = 0; vi < vars.length; vi++) vars[vi].url = resolveAbs(vars[vi].url, murl);
        if (!vars.length) vars = [{ label: "原画", height: 0, url: murl }];
        return { variants: vars, embed: eurl };
      }
    }
    return null;
  } catch (e) {
    return null;
  }
}
function originOf(url) {
  var m = String(url || "").match(/^(https?:\/\/[^\/]+)/i);
  return m ? m[1] : "";
}

// 整链现解：详情页（取会话 Cookie）-> ajax/player（Cookie 回显）-> embed
// -> Worker /f4 或 /v 取 master -> 变体。返回 { line, variants, embed, durl }；失败 null。
// line: "F4" | "SW"。
async function resolveLine(slug, line) {
  var durl = HOST + "/play/" + slug;
  var embed = await sessEmbed(durl, line);
  if (!embed) {
    var raw = await getHtmlRaw(durl);
    if (!raw.body) return null;
    var info = extractPlayerInfo(raw.body);
    var episodeId = line === "SW" ? info.swep : info.f4ep;
    embed = await resolveEmbed(durl, info, episodeId, raw.cookie);
    if (!embed) return null;
  }
  try { EMBED_CACHE[line + ":" + slug] = embed; } catch (e) { /* 缓存失败不影响播放 */ }
  if (line === "SW") {
    var sd = await swDirectVariants(embed, durl);
    if (sd && sd.variants.length) {
      return { line: line, variants: sd.variants, embed: sd.embed, durl: durl, direct: true };
    }
  }
  var master = await workerMaster(embed, durl, line);
  if (!master) return null;
  var variants = parseVariants(master);
  return { line: line, variants: variants, embed: embed, durl: durl };
}

function extractTitle(html, fallback) {
  var m = html.match(/<title>([^<]*)<\/title>/i);
  if (m) return decodeHtml(t(m[1]));
  return fallback || "";
}

function extractCover(html) {
  var m = html.match(/<img[^>]*class="cover"[^>]*src="([^"]+)"/i)
    || html.match(/<img[^>]*src="([^"]+)"[^>]*class="cover"/i);
  if (m) return absUrl(m[1]);
  m = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i);
  if (m) return absUrl(m[1]);
  return "";
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actors?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|labels?|studios?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|stars?|star|performers?|models?|pornstars?|makers?|labels?|studios?|all|全部|分类|演员|标签|女优|题材|片商)$/i;

function taxRealWorks(works) {
  var out = [];
  for (var i = 0; i < works.length; i++) {
    var w = works[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip" && w.id !== "supjav-diag-parse" && String(w.id || "").indexOf("supjav-diag") !== 0) out.push(w);
  }
  return out;
}

function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var seenUrlP = {};
  var seenUrlG = {};
  var baseHost = String(HOST || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  // 只取本片信息块 mvic-desc（Studio/Label/Actor(s)/Genre(s) 四行）：
  // 整页扫会把侧栏全局筛选列表（女优前 20、类型 16、厂商 20、厂牌 15）全算进来，
  // peoples 会变成与本片无关的 Yui Hatano 等人。无此块时才回落整页扫。
  var scanHtml = String(html || "");
  var mi = scanHtml.indexOf('class="mvic-desc');
  if (mi >= 0) {
    var ge = scanHtml.indexOf("<p>Genre(s):", mi);
    if (ge >= 0) {
      var gend = scanHtml.indexOf("</p>", ge);
      if (gend >= 0) scanHtml = scanHtml.slice(mi, gend + 4);
      else scanHtml = scanHtml.slice(mi);
    } else scanHtml = scanHtml.slice(mi, mi + 6000);
  }
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(scanHtml)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = absUrl(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var after = abs.split(/\/actors?\/|\/genres?\/|\/tags?\/|\/labels?\/|\/studios?\//i)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (TAX_ACTRESS_RE.test(abs)) {
      if (seenUrlP[abs]) continue;
      seenUrlP[abs] = 1;
      if (seenP[name]) continue;
      seenP[name] = 1;
      if (peoples.length < 20) peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
    } else if (TAX_GENRE_RE.test(abs)) {
      if (seenUrlG[abs]) continue;
      seenUrlG[abs] = 1;
      if (seenG[name]) continue;
      seenG[name] = 1;
      if (genreItems.length < 20) genreItems.push({ id: abs, title: name, link: abs });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}

async function taxRoute(url) {
  var isActress = TAX_ACTRESS_RE.test(url);
  var slug = "";
  try { slug = decodeURIComponent((String(url).split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { slug = ""; }
  var taxPath = String(url).replace(/^https?:\/\/[^/]+\//, "");
  var works = [];
  try {
    var pj = url.match(/\/(genre|actor|studio|label)\/([^/?#]+)/);
    if (pj) works = await loadList({ zone: pj[1], sub: "/" + pj[1] + "/" + pj[2].split("/")[0], page: 1 });
  } catch (_) { works = []; }
  if (!Array.isArray(works)) works = [];
  var realWorks = taxRealWorks(works);
  if (!realWorks.length && slug) {
    try {
      var sw = await search({ keyword: slug.replace(/-/g, " ") });
      if (Array.isArray(sw)) { works = sw; realWorks = taxRealWorks(sw); }
    } catch (_) {}
  }
  return {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: slug || (isActress ? "演员" : "分类"),
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}

async function loadDetail(link) {
  try {
    var raw = unwrapLink(link);
    if (!raw) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    // 裸名：先当女优走 /actor/<slug>，再当类型走 /genre/<slug>，皆空才走搜索详情
    if (!/^https?:\/\//i.test(raw) && raw.indexOf("/") < 0) {
      var _slug2 = raw.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      var _ad = await taxRoute(HOST + "/actor/" + _slug2);
      if (_ad && taxRealWorks(_ad.relatedItems || []).length) return _ad;
      var _gd = await taxRoute(HOST + "/genre/" + _slug2);
      if (_gd && taxRealWorks(_gd.relatedItems || []).length) return _gd;
      var _sw = await search({ keyword: raw });
      var _rw = taxRealWorks(_sw || []);
      return { id: "search:" + raw, type: "detail", mediaType: "movie", title: raw, link: "search:" + raw, description: "搜索 · 共 " + _rw.length + " 部作品", videoUrl: "", childItems: [], relatedItems: _rw.length ? _rw : (_sw || []) };
    }
    var durl = /^https?:\/\//i.test(raw) ? raw : absUrl(raw);
    if (TAX_ACTRESS_RE.test(durl) || TAX_GENRE_RE.test(durl)) {
      return await taxRoute(durl);
    }
    var slug = slugOf(durl);
    if (!slug) return { id: durl, type: "url", title: "解析失败", description: "链接不是详情页" };
    var metaP = sessMeta(durl);
    var html = await getHtml(durl);
    var meta = await metaP;
    if (!html && !(meta && meta.btns && meta.btns.length)) return { id: durl, type: "url", title: "详情获取失败", description: "页面无返回" };
    html = html || "";
    var name = extractTitle(html, slug);
    if ((!name || name === slug) && meta && meta.title) name = meta.title;
    var pic = extractCover(html);
    if (!pic && meta && meta.cover) pic = meta.cover;
    // 双线现解：F4 首位（f4scdn 恢复即能播），SW 次位（站内真实第二线）。
    // 哪条解出 master 就出哪条的档位；两条都死则只留懒行，点播时现解。
    var lines = [];
    var masterUrl = "";
    var rsPair = await Promise.all([resolveLine(slug, "F4"), resolveLine(slug, "SW")]);
    var rsF4 = rsPair[0];
    if (rsF4 && rsF4.variants.length) {
      for (var i = 0; i < rsF4.variants.length; i++) {
        // 变体地址是 Worker /p 地址（详情现解的新鲜签名，2 小时内有效）；集内带 videoUrl，
        // 点播即播，不再等 loadResource 二次 ajax（二次 __pt 疑似一次性、易空）。
        lines.push({ label: "F4·" + rsF4.variants[i].label, lazy: "@@F4:" + slug + ":" + rsF4.variants[i].label, videoUrl: rsF4.variants[i].url });
      }
      masterUrl = workerLineUrl("F4", rsF4.embed, rsF4.durl);
    }
    var rsSW = rsPair[1];
    if (rsSW && rsSW.variants.length) {
      for (var j = 0; j < rsSW.variants.length; j++) {
        lines.push({ label: "SW·" + rsSW.variants[j].label, lazy: "@@SW:" + slug + ":" + rsSW.variants[j].label, videoUrl: rsSW.variants[j].url, direct: !!rsSW.direct, embed: rsSW.embed });
      }
      if (!masterUrl) masterUrl = rsSW.direct ? rsSW.variants[0].url : workerLineUrl("SW", rsSW.embed, rsSW.durl);
    }
    if (!lines.length) lines = [
      { label: "F4", lazy: "@@F4:" + slug + ":auto", videoUrl: "" },
      { label: "SW", lazy: "@@SW:" + slug + ":auto", videoUrl: "" }
    ];
    var epsList = [];
    var epItems = [];
    var seasonEps = [];
    for (var k = 0; k < lines.length; k++) {
      epsList.push({ name: lines[k].label, link: lines[k].lazy });
      // v1.0.2：懒行整个省略 videoUrl 键——空串 videoUrl 会被 App 当无内容。
      var se = { title: lines[k].label, episodeNumber: k + 1 };
      if (lines[k].videoUrl) se.videoUrl = lines[k].videoUrl;
      seasonEps.push(se);
      var item = {
        id: lines[k].lazy,
        type: "url",
        title: lines[k].label,
        mediaType: "movie",
        posterPath: pic,
        link: lines[k].lazy,
        episode: k + 1,
        episodeNumber: k + 1,
        seasonIndex: 1,
        seasonNumber: 1,
        playerType: lines[k].videoUrl ? "system" : "app"
      };
      if (lines[k].videoUrl) {
        item.videoUrl = lines[k].videoUrl;
        item.customHeaders = lines[k].direct
          ? { "User-Agent": UA, "Referer": lines[k].embed || HOST + "/", "Origin": originOf(lines[k].embed || "") }
          : { "User-Agent": UA, "Referer": HOST + "/" };
      }
      epItems.push(item);
    }
    var detailResult = {
      id: durl,
      type: "detail",
      title: name || slug,
      name: name || slug,
      description: "",
      mediaType: "movie",
      link: durl,
      coverUrl: pic,
      posterPath: pic,
      backdropPath: pic,
      playerType: masterUrl ? "system" : "app",
      episodes: epsList,
      seasons: [{ seasonNumber: 1, title: "线路", name: "线路", episodes: seasonEps }],
      episodeItems: epItems,
      childItems: epItems
    };
    // v1.0.2：顶层 videoUrl 只在有 master 时设；无 master 时整个省略（空串会被 App 当无内容）。
    if (masterUrl) detailResult.videoUrl = masterUrl;
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) detailResult.peoples = tax.peoples;
    if (tax.genreItems.length) detailResult.genreItems = tax.genreItems;
    return detailResult;
  } catch (e) {
    return { id: unwrapLink(link) || "err", type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}


// ---- AVDB 回落：从标题/简介提番号（stream 同款），无码优先 ----
function subExtractCode(text) {
  var s = String(text || "").toUpperCase();
  s = s.replace(/[A-Z0-9]{2,}\s*[._-]\s*(?:19|20)\d{2}\s*[._-]\s*\d{1,2}\s*[._-]\s*\d{1,2}/g, " ");
  s = s.replace(/[._]/g, " ").replace(/\s+/g, " ");
  var pats = [
    /\bFC2(?:[- ]?PPV)?[- ]?\d{5,8}\b/,
    /\bCARIB(?:PR)?[- ]?\d{6,8}\b/,
    /\b1PONDO[- ]?\d{6,8}\b/,
    /\bHEYZO[- ]?\d{3,6}\b/,
    /\b[A-Z]{2,10}[- ]\d{2,8}[A-Z]?\b/,
    /\b[A-Z]{2,10}\d{3,8}[A-Z]?\b/
  ];
  for (var i = 0; i < pats.length; i++) {
    var m = s.match(pats[i]);
    if (!m) continue;
    var got = m[0].replace(/\s+/g, "-").replace(/-+/g, "-");
    var ym = got.match(/^([A-Z]{2,10})-(\d{2,8})$/);
    if (ym && /^(19|20)\d{2}$/.test(ym[2])) continue;
    if (ym && ym[1].length > 6 && !/\d/.test(ym[1])) continue;
    return got;
  }
  return "";
}
function avdbTierOf(name) {
  var t = String(name || "").toLowerCase();
  if (/uncensored|leak|流出|破解|无码|去码|减码|rm\b|ltx/.test(t)) return 1;
  return 0;
}
function codeFromParams(params) {
  if (!params || typeof params !== "object") return "";
  var fields = [params.title, params.seriesName, params.description, params.name];
  for (var i = 0; i < fields.length; i++) {
    var c = subExtractCode(fields[i]);
    if (c) return c;
  }
  try {
    var lk = (typeof unwrapLink === "function") ? unwrapLink(params) : "";
    if (lk) {
      var c2 = subExtractCode(lk);
      if (c2) return c2;
    }
  } catch (e) {}
  return "";
}
function avdbRowsFromDetail(dd) {
  var rows = [];
  if (!dd || typeof dd !== "object") return rows;
  var eps = dd.episodeItems || dd.childItems || [];
  for (var i = 0; i < eps.length; i++) {
    var u = eps[i] && (eps[i].videoUrl || eps[i].url || eps[i].link);
    if (u) rows.push({ name: eps[i].name || eps[i].title || "播放", url: u, playerType: eps[i].playerType || "app", customHeaders: eps[i].customHeaders });
  }
  if (!rows.length && dd.videoUrl) rows.push({ name: "播放", url: dd.videoUrl, playerType: dd.playerType || "app", customHeaders: dd.customHeaders });
  return rows;
}
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var h = new URL(String(raw || "")).hostname.toLowerCase();
    var exact = ["sextb-hls.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["pubjav.com"];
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
  if (avdbIsOwnStreamHost(raw)) return true;
  if (!raw) return true;
  if (raw.indexOf("@@") >= 0) return true;
  if (/\.m3u8(\?|#|$)/i.test(raw) || /\.mp4(\?|#|$)/i.test(raw)) return avdbIsOwnStreamHost(raw);
  if (!/^https?:\/\//i.test(raw)) return true;
  var host = "";
  try {
    var _hn = ["HOST", "BASE", "SITE", "JN_HOST", "HOST_URL", "BASE_URL", "SITE_URL", "DOMAIN", "ORIGIN", "SITE_HOST", "MAIN_URL", "WEB_HOST", "API_HOST", "HOSTNAME"];
    for (var _hi = 0; _hi < _hn.length; _hi++) {
      try {
        var _hv = eval("typeof " + _hn[_hi] + ' !== "undefined" ? ' + _hn[_hi] + " : ''");
        if (_hv && String(_hv).indexOf("http") === 0) { host = String(_hv); break; }
      } catch (e2) {}
    }
  } catch (e) {}
  if (!host) {
    // 认不出自家域名时：AVDB/API 链接一律当外站
    if (/avdb/i.test(raw)) return false;
    return true;
  }
  var h = host.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  if (h && raw.toLowerCase().indexOf(h) >= 0) return true;
  // Worker/中转域名也算自家
  return false;
}
async function loadResourceWrap(params) {
  var rawLink = avdbRawLinkOf(params);
  if (avdbIsOwnLink(rawLink)) {
    try {
      var orig = await loadResourceOrig(params);
      if (orig && orig.length) return orig;
    } catch (e) {}
  }
  // AVDB 回落：外站链接（AVDB）不走原逻辑，提番号现搜现解，无码优先。自家入口走原逻辑，不受影响。
  try {
    var code = codeFromParams(params);
    if (!code) return [];
    var hits = await search({ keyword: code, page: 1 });
    var target = "";
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var _lk0 = String(it.link || it.id || "");
      var _tt0 = String(it.title || "");
      if (_lk0.indexOf("/empty") >= 0 || _tt0.indexOf("没有找到") >= 0 || _tt0.indexOf("没有相关") >= 0 || _tt0.toLowerCase().indexOf("not found") >= 0) continue;
      var lk = String(it.link || it.id || "");
      var tt = String(it.title || "") + " " + lk;
      var cc = subExtractCode(tt).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
      if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
    }
    if (!target) return [];
    var rows = [];
    try {
      var rr = await loadResourceOrig({ link: target });
      if (rr && rr.length) rows = rr;
    } catch (e2) {}
    if (!rows.length) {
      try {
        var dd = await loadDetail(target);
        rows = avdbRowsFromDetail(dd);
      } catch (e3) {}
    }
    rows.sort(function (a, b) { return avdbTierOf(b.name) - avdbTierOf(a.name); });
    return rows;
  } catch (e) {
    return [];
  }
}
async function loadResource(params) {
  var rows = await loadResourceWrap(params);
  if (rows && rows.length) return rows;
  try {
    var rawLink = avdbRawLinkOf(params);
    if (avdbIsBareForeignStream(rawLink)) {
      var o = await loadResourceOrig(params);
      if (o && o.length) return o;
    }
  } catch (e) {}
  return rows || [];
}

async function loadResourceOrig(params) {
  if (typeof params === "string") params = { link: params };
  params = params || {};
  var raw = t(params.link || params.url || params.id || "");
  if (!raw && params.item) raw = t(params.item.link || params.item.id || params.item.videoUrl || "");
  if (!raw) return [];
  // 已是 Worker /f4|/v|/p 直链：直接出 system 行（详情集内 videoUrl 点播即此路）
  if (raw.indexOf(WORKER + "/f4?") === 0 || raw.indexOf(WORKER + "/v?") === 0 || raw.indexOf(WORKER + "/p?") === 0) {
    return [{ name: "播放", url: raw, playerType: "system", customHeaders: { "User-Agent": UA } }];
  }
  // 集内 videoUrl 随 item 一起传来时直接出流
  if (params.item && params.item.videoUrl && (String(params.item.videoUrl).indexOf(WORKER + "/f4?") === 0 || String(params.item.videoUrl).indexOf(WORKER + "/v?") === 0 || String(params.item.videoUrl).indexOf(WORKER + "/p?") === 0)) {
    return [{ name: "播放", url: String(params.item.videoUrl), playerType: "system", customHeaders: { "User-Agent": UA } }];
  }
  var atF4 = raw.indexOf("@@F4:");
  var atSW = raw.indexOf("@@SW:");
  var at = atF4 >= 0 ? atF4 : atSW;
  var line = atF4 >= 0 ? "F4" : "SW";
  if (at >= 0) {
    var tok = raw.slice(at + 5);
    var m = tok.match(/^([^:]+):(.+)$/);
    if (!m) return [];
    var slug = m[1];
    var want = m[2];
    // 现取：详情页（新鲜 __pt/__pk + 会话 Cookie）-> ajax/player -> embed -> Worker 取 master
    var rs = await resolveLine(slug, line);
    if (!rs) {
      // 新鲜现解失败（__pt 一次性/详情页缓存复用过期 pt）：用详情时缓存的 embed 回 Worker 主播单兜底
      var cached = EMBED_CACHE[line + ":" + slug] || "";
      if (cached) {
        var durl2 = HOST + "/play/" + slug;
        return [{ name: want === "auto" ? line : want, url: workerLineUrl(line, cached, durl2), playerType: "system", customHeaders: { "User-Agent": UA } }];
      }
      return [];
    }
    var url = rs.direct ? (rs.variants[0] && rs.variants[0].url) : workerLineUrl(line, rs.embed, rs.durl);
    if (want && want !== "auto") {
      var hit = null;
      for (var i = 0; i < rs.variants.length; i++) {
        if (rs.variants[i].label === want || String(rs.variants[i].height) === want.replace(/p$/i, "")) {
          hit = rs.variants[i];
          break;
        }
      }
      if (hit && hit.url) url = hit.url;
    }
    var hdrs = rs.direct
      ? { "User-Agent": UA, "Referer": rs.embed, "Origin": originOf(rs.embed) }
      : { "User-Agent": UA, "Referer": HOST + "/" };
    return [{ name: want === "auto" ? line : want, url: url, playerType: "system", customHeaders: hdrs }];
  }
  // 直链 m3u8
  if (/\.m3u8(\?|#|$)/i.test(raw)) {
    return [{ name: "播放", url: raw, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } }];
  }
  // 兜底：详情页地址 -> 取详情首集
  try {
    var det = await loadDetail(raw);
    var eps2 = det && det.episodeItems;
    if (eps2 && eps2.length) {
      return await loadResource({ link: eps2[0].id });
    }
  } catch (e) { /* fall through */ }
  return [];
}
