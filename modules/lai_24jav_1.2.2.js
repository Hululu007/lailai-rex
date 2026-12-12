// v1.2.2（2026-12-12）：mee API 改中转优先（f4-sess dfetch mode=meeapi，Vercel 出口），直连兜底；
//   上游 API 按出口 IP 限流（数次后 403），中转腿避开手机/机房出口限流，且服务端可桩测验通。
// v1.1.3：AVDB 样式详情：peoples/genreItems + 点按路由
// v1.1.4：AVDB 详情实测修正：定域取详情信息 <li>（演员/导演/分类，旧全页扫描混入 23 个侧栏分类）、loadList 认 path/peopleId/genreId（旧点按回首页）、genreItems 补 link、loadDetail 接裸名（走搜索）
// 24JAV for REX (lai_24jav v1.1.2)
// v1.1.2（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// 移植自 mira-cat 蜘蛛 py_24jav.js（只读蓝图，未改动猫源），后端 https://www4.24-jav.com。
// WordPress 站（泰语界面，日语 AV）；帖子 = /<番号小写>/（如 /adn-814/）。
// 分类：首页实测 70 个 /genre/<slug>/ + 菜单/归档的 /category/subthai|uncensored|censored/
//   （uncensored 即站方自有的“无码”分区；无码流出/无码破解/减码无独立 slug，不硬编；
//   大屁股无对应 genre，'back' 为背后位而非臀部向，不作近义顶替）。
//   70 个 genre 走一个“类型筛选”枚举下拉，不平铺成 70 个模块。
// 列表：<article class="box"> 内 <a class="tip" href title> + <img src>；翻页 /page/<N>/。
// 搜索：/?s=<关键词>（站方 SearchAction 结构，实测 ADN-814 / MIRD 均回帖子）。
// 详情：播放器 iframe 有三种：mee18player.com / meeplayer.com（同款，/play/<40位hex>，
//   拼确定性 master 链 https://<host>/hlsr2/<token>/master；猫源注释称 32 位 md5 是旧口径，
//   2026-11-05 实测 token 为 40 位 hex，只取前 32 位拼 master 会 404 “Video not found”）
//   与 upload18.com（/play/index/<slug>，VM 侧回 403 WAF BLOCKED，REX 客户端或可过，
//   本模块只做尽力提取：拉播放页正则找 .m3u8/.mp4，找不到就不出播放地址、不硬编）。
//   master 实测为单档变体（本轮：SDJS-108 为 480p，FC2-PPV-2585015 为 1080p），
//   读 master 拆真实档位后出最高档 variant，读不到则直接给 master；单码率，不编假清晰度选单。
//   variant 段为 .jpg 后缀分片（站方自家播放器同样如此，属 HLS 正常形态）。
// 【2026-11-07 实证，v1.1.0 改动 2】播单本身是完整 VOD，但每个分片都是 PNG 包裹的 TS：
//   固定 545 字节 PNG 头（200x200 占位图）+ 188 对齐的真 TS（剥头后 ffprobe 得 h264+aac）。
//   严格内核见分片首字节不是 TS 便建不起时间轴（Mira 能播但不从头播、无法快进后退；REX 侧
//   “貌似播放不了”与此同源）。猫源侧已用本地 /proxy/ 代理剥头修复；REX 沙箱无本地代理，
//   模块内无法剥头，播不播得通取决于设备播放器内核——本站实测：改动 1（下）是模块内能修的实锤问题，
//   改动 2 是保音频的实锤问题；PNG 头本身留待真机定性，见 loadDetail 注释。
// 【v1.1.0 改动 1】loadDetail 回 seasons + episodeItems（单集正片，videoUrl 直链）：
//   1.0.0 只回 videoUrl、没有可点的集，详情页无播放入口，看起来像“播不了”。
// 【v1.1.0 改动 2】mee 播放地址改给 master 链（不再给最高档 variant 单链）：1080p 档音视频分离
//   （master 含 EXT-X-MEDIA 音频轨，视频分片纯视频、音频分片纯 AAC），旧版只给 variant 单链会丢音频；
//   480p 等混流档 master 只有一条 variant，结果与旧版一致。档位名仍读 master 拆出、仅作描述。
// 【v1.1.1 改动】videoUrl 改走已部署的 24jav-hls Worker（https://24jav-hls.li768435813.workers.dev）：
//   Worker 服务端剥 PNG 头（分片 545 字节 PNG 头 + 真 TS，2026-11-07 Worker 全链路实测：
//   SDJS-108 首分片 830584 字节纯 TS、Range 206；DLDSS-561 音频轨 930 分片、首音频分片纯 TS）。
//   videoUrl = Worker /m3u8?u=<b64url(master)>&r=<b64url("https://www4.24-jav.com/")>；
//   其余与 1.1.0 一致（档位描述仍读 master 直链拆出，不走 Worker；upload18 分支不动）。
// 字幕：猫源字幕芯（Layer A：迅雷 > 迅雷看看 > SubtitleCat）依赖 setTimeout 做 6 秒总预算，
//   REX 沙箱（JSC）无 setTimeout，无法等价移植，按 mogu 前例 REX 版不接字幕芯。

WidgetMetadata = {
  id: "lai_24jav",
  title: "24JAV",
  description: "24JAV（www4.24-jav.com）：最新/泰语字幕/无码/有码 + 70 类型筛选，详情单集播放",
  author: "lai",
  version: "1.2.2",
  requiredVersion: "0.0.1",
  site: "https://www4.24-jav.com",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] },
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "home" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "泰语字幕", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "category/subthai" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "category/uncensored" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "category/censored" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "类型筛选", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "类型", type: "enumeration", value: "genre/3p", enumOptions: [{ title: "三人行", value: "genre/3p" }, { title: "虐待", value: "genre/abuse" }, { title: "出轨", value: "genre/affair" }, { title: "背后位", value: "genre/back" }, { title: "洗浴", value: "genre/bath" }, { title: "美少女", value: "genre/beautiful-girl" }, { title: "巨乳", value: "genre/big-tits" }, { title: "口交", value: "genre/blowjob" }, { title: "颜射", value: "genre/bukkake" }, { title: "巨乳癖", value: "genre/busty-fetish" }, { title: "宫颈", value: "genre/cervix" }, { title: "女上位", value: "genre/cowgirl" }, { title: "中出", value: "genre/creampie" }, { title: "绿帽", value: "genre/cuckold" }, { title: "射精", value: "genre/cum" }, { title: "舔阴", value: "genre/cunnilingus" }, { title: "出道作", value: "genre/debut-production" }, { title: "淫语", value: "genre/dirty-talk" }, { title: "剧情", value: "genre/drama" }, { title: "大叔", value: "genre/elder-male" }, { title: "面部射精", value: "genre/facials" }, { title: "女教师", value: "genre/female-teacher" }, { title: "足交", value: "genre/footjob" }, { title: "辣妹", value: "genre/gal" }, { title: "眼镜", value: "genre/glasses" }, { title: "温泉", value: "genre/hot-spring" }, { title: "教学", value: "genre/how-to" }, { title: "巨根", value: "genre/huge-cocks" }, { title: "羞辱", value: "genre/humiliation" }, { title: "乱伦", value: "genre/incest" }, { title: "教官", value: "genre/instructor" }, { title: "接吻", value: "genre/kiss" }, { title: "女同", value: "genre/lesbian" }, { title: "女同接吻", value: "genre/lesbian-kiss" }, { title: "乳液", value: "genre/lotion" }, { title: "精油", value: "genre/lotion-oil" }, { title: "M女", value: "genre/m-girl" }, { title: "男潮", value: "genre/male-squirting" }, { title: "已婚", value: "genre/married" }, { title: "人妻", value: "genre/married-woman" }, { title: "熟女", value: "genre/mature" }, { title: "娇小", value: "genre/mini" }, { title: "母亲", value: "genre/mother" }, { title: "肌肉", value: "genre/muscle" }, { title: "下流", value: "genre/nasty" }, { title: "护士", value: "genre/nurse" }, { title: "白领", value: "genre/ol" }, { title: "姐姐", value: "genre/older-sister" }, { title: "高潮", value: "genre/orgasm" }, { title: "群交", value: "genre/orgy" }, { title: "原创合作", value: "genre/original-collaboration" }, { title: "其他亚洲", value: "genre/other-asian" }, { title: "户外", value: "genre/outdoors" }, { title: "连裤袜", value: "genre/pantyhose" }, { title: "第一视角", value: "genre/pov" }, { title: "束缚", value: "genre/restraint" }, { title: "学校泳装", value: "genre/school-swimsuit" }, { title: "女学生", value: "genre/schoolgirls" }, { title: "白虎", value: "genre/shaved" }, { title: "苗条", value: "genre/slender" }, { title: "淫娃", value: "genre/slut" }, { title: "单体作品", value: "genre/solowork" }, { title: "潮吹", value: "genre/squirting" }, { title: "晒痕", value: "genre/sun-tan" }, { title: "汗水", value: "genre/sweat" }, { title: "泳装", value: "genre/swimsuit" }, { title: "乳交", value: "genre/titty-fuck" }, { title: "玩具", value: "genre/toy" }, { title: "排尿", value: "genre/urination" }, { title: "振动棒", value: "genre/vibe" }] }, { name: "page", title: "页码", type: "page", value: "1" }] }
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

var HOST = "https://www4.24-jav.com";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";
var UA_MOB = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/604.1.14 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1";

function t(v) {
  return String(v == null ? "" : v).trim();
}

function unescapeHtml(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); });
}

function cleanLabel(s) {
  return unescapeHtml(String(s || "").replace(/<[^>]+>/g, ""))
    .replace(/[\r\n\t]+/g, " ").replace(/[$#]/g, "").trim();
}

function clean(s) {
  return unescapeHtml(String(s || "").replace(/<[^>]+>/g, ""))
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ").trim();
}

function normUrl(u) {
  var s = t(u);
  if (!s) return "";
  s = s.replace(/^(https?:)\/([^/])/, "$1//$2");
  return s;
}

function absUrl(u, host) {
  u = t(u);
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return host + u;
  return u;
}

function resolveUrl(u, base) {
  u = t(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  var m = String(base || "").match(/^(https?:\/\/[^\/]+)(\/.*)?$/);
  if (!m) return u;
  var origin = m[1];
  var path = m[2] || "/";
  if (u.charAt(0) === "/") return origin + u;
  var dir = path.slice(0, path.lastIndexOf("/") + 1);
  return origin + dir + u;
}

// 站方偶发 Cloudflare 520，取数最多 2 次重试（REX 沙箱无 setTimeout，只做顺序重试）
async function getHtml(path) {
  var url = t(path);
  if (url.indexOf("//") === 0) url = "https:" + url;
  else if (url.charAt(0) === "/") url = HOST + url;
  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var res = await Widget.http.get(url, {
        headers: {
          "User-Agent": UA,
          "Referer": HOST + "/",
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
        }
      });
      var body = res && res.data != null ? String(res.data) : "";
      if (body) return body;
    } catch (e) { /* retry */ }
  }
  return "";
}

async function getText(url, referer) {
  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var res = await Widget.http.get(url, {
        headers: { "User-Agent": UA, "Referer": referer || HOST + "/" },
        timeout: 25000
      });
      var body = res && res.data != null ? String(res.data) : "";
      if (body) return body;
    } catch (e) { /* retry */ }
  }
  return "";
}

// 列表卡片：<article class="box"> 内 <a class="tip" href title> + <img src>（与猫源 parseCards 同口径）
function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<article class="box"[\s\S]*?<\/article>/g;
  var m;
  while ((m = re.exec(String(html || "")))) {
    var block = m[0];
    var aM = block.match(/<a[^>]+class="tip"[^>]+href="([^"]+)"[^>]*title="([^"]*)"/i)
      || block.match(/<a[^>]+href="([^"]+)"[^>]*title="([^"]*)"/i);
    if (!aM) continue;
    var href = t(aM[1]);
    if (href.indexOf("/") !== 0 && href.indexOf(HOST) !== 0) continue;
    var path = href.indexOf(HOST) === 0 ? href.slice(HOST.length) : href;
    if (seen[path]) continue;
    seen[path] = 1;
    var imgM = block.match(/<img[^>]+src="([^"]+)"/i);
    var qM = block.match(/<span class="quality[^"]*">([^<]+)<\/span>/i);
    var pic = imgM ? normUrl(t(imgM[1])) : "";
    var name = cleanLabel(aM[2]) || path.replace(/\//g, "");
    out.push({
      id: path,
      type: "url",
      title: name,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: path,
      description: qM ? cleanLabel(qM[1]) : "",
      mediaType: "movie"
    });
  }
  return out;
}

function emptyItem(msg) {
  return [{ id: "empty", type: "url", title: msg || "没有找到相关内容" }];
}

function archivePath(id, page) {
  if (id === "home" || !id) return page > 1 ? "/page/" + page + "/" : "/";
  return page > 1 ? "/" + id + "/page/" + page + "/" : "/" + id + "/";
}

async function loadList(params) {
  params = params || {};
  var id = t(params.cat || params.id || params.path || params.peopleId || params.genreId || "home");
  if (/^https?:\/\//i.test(id)) id = id.replace(/^https?:\/\/[^/]+\//, "");
  if (id.charAt(0) === "/") id = id.slice(1);
  if (id.length > 1 && id.charAt(id.length - 1) === "/") id = id.slice(0, -1);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  try {
    var html = await getHtml(archivePath(id, page));
    var list = parseCards(html);
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败", description: String((e && e.message) || e).slice(0, 60) }];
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
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  if (page > 1) return [];
  try {
    var html = await getHtml("/?s=" + encodeURIComponent(wd));
    var list = parseCards(html);
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败", description: String((e && e.message) || e).slice(0, 60) }];
  }
}

// 详情页播放器 iframe：https://<mee18player.com|meeplayer.com>/play/<40位hex>
// 或 https://upload18.com/play/index/<slug>
function extractPlayer(html) {
  var m = String(html || "").match(/https:\/\/(mee18player\.com|meeplayer\.com)\/play\/([a-f0-9]{32,64})/i);
  if (m) return { kind: "mee", host: m[1].toLowerCase(), token: m[2].toLowerCase() };
  var u = String(html || "").match(/https:\/\/upload18\.com\/play\/index\/([a-z0-9\-\/]+)/i);
  if (u) return { kind: "u18", host: "upload18.com", token: t(u[1]) };
  return null;
}

function masterUrl(host, token) {
  return "https://" + host + "/hlsr2/" + token + "/master";
}

var WORKER = "https://24jav-hls.li768435813.workers.dev";

// b64url（REX 沙箱无 Buffer、无 TextEncoder 保证；master 与 referer 均为纯 ASCII，
// 故用 charCodeAt 逐字节编码即可；与 Worker 侧 b64url 等价）
function b64url(str) {
  str = String(str || "");
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  for (var i = 0; i < str.length; i += 3) {
    var a = str.charCodeAt(i) & 255;
    var b = i + 1 < str.length ? str.charCodeAt(i + 1) & 255 : 0;
    var c = i + 2 < str.length ? str.charCodeAt(i + 2) & 255 : 0;
    out += chars[a >> 2];
    out += chars[((a & 3) << 4) | (b >> 4)];
    out += (i + 1 < str.length) ? chars[((b & 15) << 2) | (c >> 6)] : "=";
    out += (i + 2 < str.length) ? chars[c & 63] : "=";
  }
  return out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

// 24JAV 播放走服务端 Worker（剥 PNG 头）：/m3u8?u=<b64url(master)>&r=<b64url(站方首页)>
function workerUrl(master) {
  return WORKER + "/m3u8?u=" + b64url(master) + "&r=" + b64url(HOST + "/");
}

// upload18 播放页尽力提取：找第一个 .m3u8/.mp4 直链（VM 侧该页回 403 WAF BLOCKED，提不到属实测结论）
function extractU18Stream(html) {
  var s = String(html || "");
  var direct = s.match(/"m3u8"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  if (direct) {
    var u = direct[1].replace(/\\u0026/gi, "&").replace(/\\\//g, "/");
    if (/^https?:\/\/[^/]*helvid\.com\/m\//.test(u)) return u;
    if (/^https?:\/\//.test(u) && u.indexOf(".m3u8") >= 0) return u;
  }
  var cfgM = s.match(/window\.PLAYER_CONFIG\s*=\s*(\{[\s\S]*?\});/);
  if (cfgM) { try { var cu = String(JSON.parse(cfgM[1]).m3u8 || "").replace(/\\\//g, "/"); if (/^https?:\/\//.test(cu)) return cu; } catch (e) {} }
  var m = s.match(/https?:\/\/[^\s"'$<>]+\.m3u8[^\s"'$<>]*/i)
    || s.match(/https?:\/\/[^\s"'$<>]+\.mp4[^\s"'$<>]*/i);
  return m ? m[0] : "";
}

// 嵌页取数（照 njav REX 真机配方）：UA+Referer、按状态码跟跳、site-fetch 兜底，可带 Cookie
async function getEmbedPage24(url, referer, ua, extraHeaders) {
  var cur = url;
  for (var hop = 0; hop < 4; hop++) {
    var hdrs = { "User-Agent": ua || UA_MOB, "Referer": referer || HOST + "/" };
    if (extraHeaders) { for (var k in extraHeaders) hdrs[k] = extraHeaders[k]; }
    var res = null;
    try { res = await Widget.http.get(cur, { headers: hdrs, timeout: 20000 }); } catch (e) { res = null; }
    var status = (res && res.status) || 0;
    var data = res && res.data != null ? String(res.data) : "";
    var hh = (res && res.headers) || {};
    var loc = hh.location || hh.Location || "";
    if (loc && (status === 301 || status === 302 || status === 303 || status === 307 || status === 308 || data.length < 200)) {
      cur = /^https?:\/\//i.test(loc) ? loc : (loc.indexOf("//") === 0 ? "https:" + loc : (String(cur).match(/^(https?:\/\/[^\/]+)/) || [])[1] + (loc.charAt(0) === "/" ? loc : "/" + loc));
      continue;
    }
    if (status && status >= 400) break;
    if (data && data.length > 200) return data;
    break;
  }
  try {
    var sf = await Widget.http.get("https://site-fetch.li768435813.workers.dev/?u=" + encodeURIComponent(cur), { headers: { "User-Agent": ua || UA_MOB, "Referer": referer || HOST + "/" }, timeout: 20000 });
    var sdata = sf && sf.data != null ? String(sf.data) : "";
    if (sdata && sdata.length > 200) return sdata;
  } catch (e) {}
  return "";
}

// upload18 现取（照猫源 resolveUpload18）：/u18 登录腿 → 手机 UA 直取嵌页两轮
async function resolveU18Fresh(embedUrl) {
  var st = await u18LoginStreams(embedUrl);
  if (st.length) return st[0].url;
  for (var attempt = 0; attempt < 2; attempt++) {
    var html = await getEmbedPage24(embedUrl, HOST + "/", UA_MOB);
    if (!html || html.indexOf("window.PLAYER_CONFIG") < 0) continue;
    var u = extractU18Stream(html);
    if (u) return u;
  }
  return "";
}

// 解析 master 播单的 STREAM-INF 档位（RESOLUTION + 下一行 variant URL）；失败返回空数组
function parseMasterVariants(masterText, base) {
  var lines = String(masterText || "").split(/\r?\n/);
  var out = [];
  for (var i = 0; i < lines.length; i++) {
    var inf = lines[i].match(/#EXT-X-STREAM-INF:[^\n]*RESOLUTION=(\d+)x(\d+)/);
    if (inf && lines[i + 1] && t(lines[i + 1]) && t(lines[i + 1]).charAt(0) !== "#") {
      out.push({ label: inf[2] + "p", h: parseInt(inf[2], 10), url: resolveUrl(t(lines[i + 1]), base) });
    }
  }
  out.sort(function (a, b) { return b.h - a.h; });
  return out;
}

function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || "");
  return String(x);
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
// 详情页 HTML 里扫演员/分类链接（站内同源），建成 peoples / genreItems；
// 点按后 loadDetail 走分类页分支（loadList 取该分类的全部影片，取不到则 search 回落）。
// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
// 实测修正（2026-11-25，真站页验证）：旧版全页扫描拿到 23 个分类（含侧栏），
// 真实数据只在详情信息 <ul> 的 <li> 里：นักแสดง=演员、ผู้กำกับ=导演、
// ประเภท=分类；已改定域提取。点按旧版也是坏的：taxPrimaryWorks 传 {path}，
// 但 loadList 只认 cat/id，点按回了首页；已让 loadList 认 path/peopleId/
// genreId。演员页实测 7 部含本片 DLDSS-575；Big Tits 分类页 24 部；
// 搜演员名实测 7 部（裸名回落可用）。
var TAX_HOST_OVERRIDE = "";
var TAX_BASE = HOST;
var TAX_ACTRESS_RE = /\/(actress(es)?|actors?|pornstars?|stars?|models?|performers?|idols?)\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|category|labels?|makers?|channels?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|pornstars?|stars?|models?|makers?|channels?|labels?|all|全部|分类|演员|标签|女优|题材|片商)$/i;
function taxAbs(href) {
  var s = String(href || "").split("#")[0];
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  var base = TAX_HOST_OVERRIDE || TAX_BASE;
  base = String(base || "").replace(/\/+$/, "");
  if (s.charAt(0) === "/") return base + s;
  return base + "/" + s;
}
function taxSlugOf(abs, isActress) {
  var path = String(abs || "").split("?")[0].split("#")[0];
  var vm = path.match(/\/(vodtype|vodshow)\/(\d+)/i);
  if (vm) return vm[2];
  var parts = path.replace(/^https?:\/\/[^/]+\//, "").split("/");
  var segs = [];
  for (var i = 0; i < parts.length; i++) { if (parts[i]) segs.push(parts[i]); }
  while (segs.length > 1 && (/^\d+\.html$/i.test(segs[segs.length - 1]) || segs[segs.length - 1] === "page")) segs.pop();
  while (segs.length > 1 && /^\d+$/.test(segs[segs.length - 1])) {
    var prevSeg = segs[segs.length - 2];
    if (/^(genres?|tags?|categor(?:y|ies)|category|labels?|makers?|channels?|actress(es)?|actors?|pornstars?|stars?|models?|performers?|idols?)$/i.test(prevSeg)) break;
    segs.pop();
  }
  for (var j = 0; j < segs.length; j++) {
    if (/_(category|makersr)$/i.test(segs[j]) && segs[j + 2]) return segs[j + 2];
  }
  if (!segs.length) return "";
  var last = segs[segs.length - 1];
  if (/^(genres?|tags?|categor(?:y|ies)|category|labels?|makers?|channels?|actress(es)?|actors?|pornstars?|stars?|models?|performers?|idols?)$/i.test(last)) return "";
  return last;
}

function taxIsBareName(s) {
  s = String(s || "");
  if (!s) return false;
  if (s.indexOf("http") === 0 || s.indexOf("/") >= 0) return false;
  if (s.indexOf("actor:") === 0 || s.indexOf("tag:") === 0 || s.indexOf("g:") === 0) return false;
  if (/^\d+$/.test(s)) return false;
  if (/^[A-Za-z0-9]+-\d+$/.test(s)) return false;
  if (/\s/.test(s)) return true;
  if (/[^\x00-\x7F]/.test(s)) return true;
  if (/^[A-Za-z]{3,}$/.test(s)) return true;
  return false;
}
function taxSlugifyName(name) {
  var s = String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return s;
}
function taxRealWorks(list) {
  var out = [];
  var arr = list || [];
  for (var i = 0; i < arr.length; i++) {
    var w = arr[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty") out.push(w);
  }
  return out;
}

function extractTaxonomyFromHtml(html, hostOverride) {
  if (hostOverride) TAX_HOST_OVERRIDE = hostOverride;
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var h = String(html || "");
  var re = /<li><b>([^<]+):<\/b>([\s\S]*?)<\/li>/gi;
  var m;
  while ((m = re.exec(h)) !== null) {
    var label = m[1];
    var blk = m[2];
    var are = /<a[^>]+href="([^"]+)"[^>]*>([^<]*)<\/a>/gi;
    var a;
    if (label === "นักแสดง" || label === "ผู้กำกับ") {
      var role = label === "นักแสดง" ? "演员" : "导演";
      while ((a = are.exec(blk)) !== null) {
        var nm = String(a[2] || "").replace(/&amp;/g, "&").trim();
        var u = taxAbs(a[1]).split(" ").join("%20");
        if (!nm || !u || seenP[u]) continue;
        seenP[u] = 1;
        peoples.push({ id: u, title: nm, name: nm, link: u, role: role });
      }
    } else if (label === "ประเภท") {
      while ((a = are.exec(blk)) !== null) {
        var gn = String(a[2] || "").replace(/&amp;/g, "&").trim();
        var gu = taxAbs(a[1]).split(" ").join("%20");
        if (!gn || !gu || seenG[gu]) continue;
        seenG[gu] = 1;
        genreItems.push({ id: gu, title: gn, link: gu });
      }
    }
  }
  return { peoples: peoples, genreItems: genreItems };
}
function taxNameFromUrl(url) {
  var s = String(url || "");
  if (s.indexOf("actor:") === 0) return s.slice(6);
  if (s.indexOf("tag:") === 0) return s.slice(4);
  if (s.indexOf("g:") === 0) return s.slice(2);
  var seg = taxSlugOf(s, false);
  var name = seg;
  try { name = decodeURIComponent(seg); } catch (e) { name = seg; }
  return String(name || "").replace(/\+/g, " ").trim();
}
function taxPathOf(u) {
  var p = String(u || "").replace(/^https?:\/\/[^/]+\//, "");
  if (p.charAt(0) === "/") p = p.slice(1);
  return p;
}
async function taxPrimaryWorks(url, name, isActress) {
  var p = taxPathOf(url).replace(/\/page\/\d+\/?$/i, "").replace(/\/+$/, "");
  try { return await loadList({ cat: p, page: 1 }); } catch (e) { return []; }
}
async function taxWorksForName(name) {
  try { var sw = await search({ keyword: name }); return { works: sw || [], isActress: true }; } catch (e) { return { works: [], isActress: true }; }
}
async function taxRouteDetail(url, isActress, niceTitle) {
  var name = niceTitle || taxNameFromUrl(url);
  if (taxIsBareName(url)) {
    var br = null;
    try { br = await taxWorksForName(String(url)); } catch (e) { br = null; }
    var bw = (br && br.works) || [];
    var breal = taxRealWorks(bw);
    if (!breal.length) return null;
    var bisA = !!(br && br.isActress);
    return { id: url, type: "detail", mediaType: "movie", title: name || (bisA ? "演员" : "分类"), link: url, description: (bisA ? "演员" : "分类") + " · 共 " + breal.length + " 部作品", videoUrl: "", childItems: [], relatedItems: breal };
  }
  var works = [];
  try { works = await taxPrimaryWorks(url, name, isActress) || []; } catch (e) { works = []; }
  if (!Array.isArray(works)) works = [];
  var real = taxRealWorks(works);
  if (!real.length) {
    try { var sw = await search({ keyword: name }); if (Array.isArray(sw)) works = sw; } catch (e2) {}
    real = taxRealWorks(works);
  }
  return { id: url, type: "detail", mediaType: "movie", title: name || (isActress ? "演员" : "分类"), link: url, description: (isActress ? "演员" : "分类") + " · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real.length ? real : works };
}



function subExtractCode(text) {
  var t = String(text || "");
  var m = t.match(/FC2-?PPV-?(\d{6,7})/i);
  if (m) return "FC2-PPV-" + m[1];
  m = t.match(/HEYZO-?(\d{4})/i);
  if (m) return "HEYZO-" + m[1];
  m = t.match(/CARIBBEANCOM-?(\d{6})-?(\d{3})/i);
  if (m) return "CARIBBEANCOM-" + m[1] + "-" + m[2];
  m = t.match(/1PONDO-?(\d{6})-?(\d{3})/i);
  if (m) return "1PONDO-" + m[1] + "-" + m[2];
  m = t.match(/\b([A-Za-z]{2,5})-?(\d{3,5})\b/);
  if (m) return (m[1] + "-" + m[2]).toUpperCase();
  return "";
}

// ---- AVDB 回落（loadResource 由 add_lr.py 加入）----
function avdbTierOf(name) {
  var t = String(name || "");
  if (/无码|流出|破解|去码|减码| uncensored|leak|RM|LTX/i.test(t)) return 1;
  return 0;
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
function codeFromParams(params) {
  var p = params || {};
  var fields = [p.title, p.seriesName, p.description, p.name, p.link, p.url, p.id];
  for (var i = 0; i < fields.length; i++) {
    var c = subExtractCode(String(fields[i] || ""));
    if (c) return c;
  }
  return "";
}

// mee 播放器（meeheeplayer / meeplayerv2 同款 Next.js）：流地址不在 embed HTML 里，
// 运行时走 API：GET /api/video/<id> -> video.md5；POST /api/resolve {md5,hasSubtitle,videoId} -> videoUrl。
async function meeJsonOnce(url, embed, bodyObj) {
  try {
    var hdrs = { "User-Agent": UA, "Referer": embed, "Origin": embed.replace(/\/embed\/.*$/, ""), "Accept": "application/json" };
    var res;
    if (bodyObj) {
      hdrs["Content-Type"] = "application/json";
      res = await Widget.http.post(url, JSON.stringify(bodyObj), { headers: hdrs, timeout: 20000 });
    } else {
      res = await Widget.http.get(url, { headers: hdrs, timeout: 20000 });
    }
    var body = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
    if (!body) return null;
    try { return JSON.parse(body); } catch (e) { return null; }
  } catch (e) { return null; }
}
// v1.2.2：mee API 按出口 IP 限流（数次调用后 403），手机直连反复点播也可能撞墙。
// 中转（f4-sess dfetch mode=meeapi，Vercel 出口）第一腿，直连兜底；
// 中转回的若是限流/错误页（JSON 解析不出或无 video/videoUrl 字段）自动落直连。
async function meeJson(url, embed, bodyObj) {
  var relayUrl = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=meeapi&u=" + encodeURIComponent(url) + "&r=" + encodeURIComponent(embed);
  var viaRelay = await meeJsonOnce(relayUrl, embed, bodyObj);
  if (viaRelay && (viaRelay.video || viaRelay.videoUrl)) return viaRelay;
  return meeJsonOnce(url, embed, bodyObj);
}
async function meeResolveOnHost(host, token) {
  var embed = "https://" + host + "/embed/" + token;
  var vj = await meeJson("https://" + host + "/api/video/" + encodeURIComponent(token), embed, null);
  var v = vj && vj.video;
  if (!v || !v.md5) return "";
  var rj = await meeJson("https://" + host + "/api/resolve", embed, { md5: v.md5, hasSubtitle: !!v.subtitle, videoId: token });
  if (rj && typeof rj.videoUrl === "string" && rj.videoUrl) return rj.videoUrl;
  return "";
}
async function resolveMeehee(token, durl) {
  var hosts = ["player.meeheeplayer.com", "player.meeplayerv2.com"];
  for (var i = 0; i < hosts.length; i++) {
    var u = await meeResolveOnHost(hosts[i], token);
    if (u) return u;
  }
  // 兜底：embed HTML 里直接找 .m3u8（旧版式）
  for (var j = 0; j < hosts.length; j++) {
    try {
      var html = await getText("https://" + hosts[j] + "/embed/" + token, durl);
      if (!html) continue;
      var un = html.replace(/\\\//g, "/").replace(/\\u0026/g, "&");
      var m = un.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/i);
      if (m) return m[0];
    } catch (e) {}
  }
  return "";
}
function meeEmbedOf(streamUrl, token) {
  var m = String(streamUrl || "").match(/^(https?:\/\/[^\/]+)/);
  return "https://player.meeheeplayer.com/embed/" + token;
}
async function meeRows(token, durl) {
  // 2026-12-12：mee API 与播单都绑铸造出口，手机/机房直取播单 403；
  // 全链中转（dfetch mode=meeplay 现铸+改写+剥 PNG 头）第一行，服务端已验通全链。
  var relayRow = { label: "正片", url: "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=meeplay&host=player.meeheeplayer.com&token=" + encodeURIComponent(token), headers: { "User-Agent": UA, "Referer": durl } };
  try {
    var mmr = await Widget.http.get(relayRow.url, { headers: relayRow.headers, timeout: 25000 });
    var mmt = mmr && mmr.data != null ? String(mmr.data) : "";
    var mvars = parseMasterVariants(mmt, relayRow.url);
    if (mvars.length && mvars[0].h) relayRow.label = mvars[0].h + "p";
  } catch (e) {}
  var stream = await resolveMeehee(token, durl);
  if (!stream) return [relayRow];
  var embed = meeEmbedOf(stream, token);
  var hdrs = { "User-Agent": UA, "Referer": embed, "Origin": "https://player.meeheeplayer.com" };
  var rows = [];
  try {
    var mt = await getText(stream, embed);
    if (mt && mt.indexOf("#EXT-X-STREAM-INF") >= 0) {
      var vars = parseMasterVariants(mt, stream);
      var hi = vars.filter(function (v) { return v.h >= 720; });
      var use = hi.length ? hi : vars;
      // 2026-12-12 照猫源：变体直链分片带 PNG 头，Forward 播不了；走 24jav-hls Worker 改写+剥头
      use.forEach(function (v) { rows.push({ label: v.label, url: workerUrl(v.url), headers: hdrs }); });
    }
  } catch (e) {}
  if (!rows.length) rows.push({ label: "正片", url: workerUrl(stream), headers: hdrs });
  return [relayRow].concat(rows);
}

async function rowsOfMaster24(masterUrl, hdrs) {
  var rows = [];
  try {
    var res = await Widget.http.get(masterUrl, { headers: hdrs, timeout: 15000 });
    var mt = res && res.data != null ? String(res.data) : "";
    var vars = parseMasterVariants(mt, masterUrl);
    if (vars.length) {
      var hi = vars.filter(function (v) { return v.h >= 720; });
      var use = hi.length ? hi : vars;
      rows = use.map(function (v) { return { label: v.label, url: v.url, headers: hdrs }; });
    }
  } catch (e) {}
  if (!rows.length) rows = [{ label: "正片", url: masterUrl, headers: hdrs }];
  return rows;
}

async function probeRow24(row) {
  try {
    var hdrs = row.customHeaders || { "User-Agent": UA };
    var res = await Widget.http.get(row.url, { headers: hdrs, timeout: 12000 });
    var st = (res && res.status) || 0;
    var body = res && res.data != null ? String(res.data) : "";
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
    var sr = await Widget.http.get(segUrl, { headers: sh, timeout: 12000 });
    var sst = (sr && sr.status) || 0;
    var sd = sr && sr.data != null ? String(sr.data) : "";
    if ((sst === 200 || sst === 206) && sd.length >= 4 && (sd.charCodeAt(0) & 255) === 0x47) return "ok";
    if (sst >= 400) return "dead";
    return "unknown";
  } catch (e) { return "unknown"; }
}

async function loadResource(params) {
  try {
    var ownLink = String((params && (params.link || params.id || params.url)) || "");
    var ownM = ownLink.match(/^(https?:\/\/\S+?)@@(.+)$/);
    if (ownM && ownM[1].indexOf(HOST) === 0) {
      var want = ownM[2];
      try { want = decodeURIComponent(want); } catch (e) {}
      if (want.indexOf("mee:") === 0) {
        var mrows = await meeRows(want.slice(4), ownM[1]);
        if (!mrows.length) mrows = await meeRows(want.slice(4), ownM[1]);
        var mout = [];
        for (var mi = 0; mi < mrows.length; mi++) {
          var mr2 = { name: mrows[mi].label, url: mrows[mi].url, playerType: "system", customHeaders: mrows[mi].headers };
          if ((await probeRow24(mr2)) !== "dead") mout.push(mr2);
        }
        if (mout.length) return mout;
        return [];
      }
      if (want.indexOf("u18:") === 0) {
        var u18url = await resolveU18Fresh(want.slice(4));
        if (u18url) {
          var urow = { name: "正片", url: u18url, playerType: "system", customHeaders: { "User-Agent": UA_MOB, "Referer": "https://upload18.com/" } };
          if ((await probeRow24(urow)) !== "dead") return [urow];
          var u18url2 = await resolveU18Fresh(want.slice(4));
          if (u18url2) return [{ name: "正片", url: u18url2, playerType: "system", customHeaders: { "User-Agent": UA_MOB, "Referer": "https://upload18.com/" } }];
        }
        return [];
      }
      var dd0 = await loadDetail(ownM[1]);
      var eps0 = (dd0 && dd0.episodeItems) || [];
      var out0 = [];
      for (var ei2 = 0; ei2 < eps0.length; ei2++) {
        var e2 = eps0[ei2] || {};
        if (e2.link && e2.link.indexOf("@@") > 0) {
          var sub = await loadResource({ link: e2.link });
          for (var si2 = 0; si2 < sub.length; si2++) out0.push(sub[si2]);
        } else if (e2.videoUrl) out0.push({ name: e2.title, url: e2.videoUrl, playerType: e2.playerType || "system", customHeaders: e2.customHeaders || { "User-Agent": UA, "Referer": HOST + "/" } });
      }
      if (out0.length) return out0;
    }
    var code = codeFromParams(params);
    if (!code) return [];
    var hits = await search({ keyword: code, page: 1 });
    var target = "";
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk0 = String(it.link || it.id || "");
      var tt0 = String(it.title || "");
      if (lk0.indexOf("/empty") >= 0 || tt0.indexOf("没有找到") >= 0 || tt0.indexOf("没有相关") >= 0 || tt0.toLowerCase().indexOf("not found") >= 0) continue;
      var lk = String(it.link || it.id || "");
      if (!lk) continue;
      var tt = tt0 + " " + lk;
      var cc = subExtractCode(tt).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
      if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
    }
    if (!target) return [];
    var dd = await loadDetail(target);
    var rows = avdbRowsFromDetail(dd);
    rows.sort(function (a, b) { return avdbTierOf(b.name) - avdbTierOf(a.name); });
    return rows;
  } catch (e) { return []; }
}

async function loadDetail(link) {
  var raw = unwrapLink(link);
  var inTitle = (link && typeof link === "object") ? String(link.title || link.name || "") : "";
  if (taxIsBareName(raw)) { try { var bd = await taxRouteDetail(raw, false, inTitle); if (bd) return bd; } catch (e) {} }
  var path = t(raw);
  if (TAX_ACTRESS_RE.test(raw) || TAX_GENRE_RE.test(raw) || raw.indexOf("actor:") === 0 || raw.indexOf("tag:") === 0) { return await taxRouteDetail(raw, TAX_ACTRESS_RE.test(raw) || raw.indexOf("actor:") === 0, inTitle); }
  if (path.indexOf(HOST) === 0) path = path.slice(HOST.length);
  if (!path || path.charAt(0) !== "/") {
    return { id: t(raw) || "err", type: "url", title: "解析失败", description: "链接为空" };
  }
  var durl = HOST + path;
  try {
    var html = await getHtml(path);
    if (!html) return { id: durl, type: "url", title: "详情获取失败", description: "页面无返回" };
    var h1M = html.match(/<h1 class="entry-title"[^>]*>([\s\S]*?)<\/h1>/i);
    var tM = html.match(/<title>(.*?)<\/title>/i);
    var mainTitle = "精彩视频";
    if (h1M) mainTitle = cleanLabel(h1M[1]) || mainTitle;
    else if (tM) mainTitle = cleanLabel(tM[1]).replace(/\s*-\s*24-Jav\.com.*$/i, "").trim() || mainTitle;
    var posterPic = "";
    var ogM = html.match(/property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (ogM) posterPic = normUrl(t(ogM[1]));
    if (!posterPic) {
      var im = html.match(/<img[^>]+class="[^"]*entry-image[^"]*"[^>]+src="([^"]+)"/i);
      if (im) posterPic = normUrl(t(im[1]));
    }
    var player = extractPlayer(html);
    if (!player) {
      return { id: durl, type: "url", title: mainTitle, coverUrl: posterPic, posterPath: posterPic, backdropPath: posterPic, description: "未找到播放地址" };
    }
    // 2026-12-12 用户令：详情必须出真实线路（集带 videoUrl），不许按需解析行。
    // mee 走全链中转现铸（meeplay 主单含真实分辨率），u18 照猫源现解析档位。
    var lazyLink = player.kind === "mee" ? durl + "@@mee:" + player.token : durl + "@@u18:https://upload18.com/play/index/" + player.token;
    var ep = { title: "正片", episodeNumber: 1 };
    var detailRows = [];
    if (player.kind === "mee") {
      detailRows = await meeRows(player.token, durl);
    } else {
      var u18url = await resolveU18Fresh("https://upload18.com/play/index/" + player.token);
      if (u18url) detailRows = await rowsOfMaster24(u18url, { "User-Agent": UA_MOB, "Referer": "https://upload18.com/" });
    }
    var epItems = [];
    for (var dri = 0; dri < detailRows.length; dri++) {
      var dr = detailRows[dri];
      var pv = await probeRow24({ url: dr.url, customHeaders: dr.headers });
      if (pv === "dead") continue;
      if (epItems.length && pv !== "ok") continue;
      epItems.push({
        id: lazyLink + "@@" + dri,
        type: "url",
        title: dr.label,
        name: dr.label,
        mediaType: "movie",
        posterPath: posterPic,
        coverUrl: posterPic,
        link: lazyLink,
        videoUrl: dr.url,
        episode: epItems.length + 1,
        episodeNumber: epItems.length + 1,
        seasonIndex: 1,
        seasonNumber: 1,
        customHeaders: dr.headers,
        playerType: "system"
      });
    }
    if (!epItems.length) {
      return { id: durl, type: "url", title: mainTitle, coverUrl: posterPic, posterPath: posterPic, backdropPath: posterPic, description: "未找到播放地址" };
    }
    var tax = extractTaxonomyFromHtml(html);
    var ret = {
      id: durl,
      type: "detail",
      title: mainTitle,
      name: mainTitle,
      link: durl,
      posterPath: posterPic,
      coverUrl: posterPic,
      backdropPath: posterPic,
      description: "",
      episodes: [{ name: "正片", link: lazyLink }],
      seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: [ep] }],
      episodeItems: epItems,
      childItems: epItems
    };
    if (tax.peoples.length) ret.peoples = tax.peoples;
    if (tax.genreItems.length) ret.genreItems = tax.genreItems;
    return ret;
  } catch (e) {
    return { id: durl, type: "url", title: "请求错误", description: String((e && e.message) || e).slice(0, 60) };
  }
}

async function u18LoginStreams(embedUrl) {
  try {
    var rr = await Widget.http.get("https://site-fetch.li768435813.workers.dev/u18?u=" + encodeURIComponent(embedUrl), { headers: { "User-Agent": UA }, timeout: 60000 });
    var uj = null;
    try { uj = JSON.parse(rr && rr.data != null ? (typeof rr.data === "string" ? rr.data : JSON.stringify(rr.data)) : ""); } catch (e) { uj = null; }
    if (!uj || !uj.ok) return [];
    if (uj.streams && uj.streams.length) return uj.streams;
    if (uj.master) return [{ label: "1080P", url: uj.master }];
    if (uj.frame) {
      var variants = [uj.frame, uj.frame.replace(/\.playfree\.(sbs|cyou)\//, ".playrandom.click/"), uj.frame.replace(/\.playrandom\.click\//, ".playfree.sbs/")];
      var ck = uj.cookie ? { "Cookie": uj.cookie } : null;
      for (var vi = 0; vi < variants.length; vi++) {
        var html = await getEmbedPage24(variants[vi], "https://upload18.org/", UA_MOB, ck);
        if (!html) html = await getEmbedPage24(variants[vi], embedUrl, UA_MOB, ck);
        var u2 = extractU18Stream(html);
        if (u2) return [{ label: "1080P", url: u2 }];
      }
    }
  } catch (e) {}
  return [];
}
