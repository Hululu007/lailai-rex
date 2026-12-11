// v1.0.8（2026-12-07）：JavTiful 嵌套腿跟进播放接口改版（照 JavLust 1.0.9 新链）：playback 对象内分开抽
//   endpoint/ticket（ticket 可选），renewTicket 续票一次；探活不过走 WAF 重试（failedMedia 换 retrySrc）；
//   失败仍回嵌页嗅探。vid-snap 主腿未动。（文件名 1.0.10，内版 1.0.8；旧文件名 1.0.9 内版 1.0.7 的错位一并理顺）
// v1.0.4：AVDB 样式详情核实（真站页）：本片信息只在 film-info-genre 三块（モデル/メーカー/カテゴリー：本片夏希まろん + ダスッ！+ 7 个自有体裁），导航另有 1 个 /genre/uncensored-leaked 菜单项——改只取三块并按 URL 去重（原版整页扫会把导航项再算一次）；补 /studio/ 进分类（原版 TAX_GENRE_RE 漏了 studio，メーカー丢了）；点按改直取演员/厂商页（/actor/夏希まろん 16 条全是本片女优作品、/studio/ダスッ！30 条全是该厂商，原版演员点按只走搜索）；补全覆盖派发（loadList peopleId/genreId、loadDetail 裸名先女优后体裁再搜索）
// ToJav for REX (lai_tojav v1.0.2; 2026-11-02 用户令删无片源分类，只留 5 类)
// v1.0.2（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// 移植自 mira-cat 蜘蛛 py_tojav.js（只读蓝图，未改动猫源），后端 https://tojav.net。
// 列表：HTML tray 卡片（无码/genre 走 /page-N，有码走 POST /api/v1/pageView）；搜索走 POST /api/v1/search（站方只回 30 条、不支持翻页）。
// 详情：/<slug> 取 filmId 与 epButton，loadDetail 内一次走完猫源 play 链：POST /api/v1/player 取 vid-snap 嵌页，
//   再取 /api/playlist-token 得 HLS（https://vid-snap-player.com/v/<token>，token 含请求方 IP 与时间戳，须设备侧现取）。
// 清晰度：猫源实测主清单只有 1080p 单档，只出一线 1080p，不编造其他档位；多集条目只取第 1 集。
// 字幕：猫源有字幕聚合，但 REX 详情单 videoUrl 无字幕槽、且聚合芯依赖沙箱禁用的定时器，故本模块不接字幕。
// javtiful 嵌套条目（-mosaic 类）按猫源 2026-10-31 查实链路处理：嵌页 playback 取最大档源，失败则回嵌页嗅探。

WidgetMetadata = {
  id: "lai_tojav",
  title: "ToJav",
  description: "ToJav（tojav.net）：最新/无码流出/4K/减码/有码 5 个分类，详情现取 1080p HLS",
  author: "lai",
  version: "1.0.11",
  requiredVersion: "0.0.1",
  site: "https://tojav.net",
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码流出", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "genre:uncensored-leaked" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
                    { title: "4K", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "genre:4k" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "减码", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "genre:reducing-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
            { title: "有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "cat", title: "分类", type: "constant", value: "censored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
                                                                                                                { title: "搜索", functionName: "search", params: [ { name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" } ] }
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

var KEY = 'py_tojav';
var NAME = 'ToJav';
var HOST = 'https://tojav.net';
var EMBED = 'https://vid-snap-player.com';
var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
var MOBILE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
var PAGE_SIZE = 30;

function t(v) { return String(v == null ? '' : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ').trim();
}
// 纯 JS base64（ASCII 输入；token/socket 本身就是 base64 文本）
var B64C = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function b64encode(str) {
  var out = ''; var i;
  for (i = 0; i + 2 < str.length; i += 3) {
    var n = (str.charCodeAt(i) << 16) | (str.charCodeAt(i + 1) << 8) | str.charCodeAt(i + 2);
    out += B64C[(n >> 18) & 63] + B64C[(n >> 12) & 63] + B64C[(n >> 6) & 63] + B64C[n & 63];
  }
  var rem = str.length - i;
  if (rem === 1) { var n1 = str.charCodeAt(i) << 16; out += B64C[(n1 >> 18) & 63] + B64C[(n1 >> 12) & 63] + '=='; }
  else if (rem === 2) { var n2 = (str.charCodeAt(i) << 16) | (str.charCodeAt(i + 1) << 8); out += B64C[(n2 >> 18) & 63] + B64C[(n2 >> 12) & 63] + B64C[(n2 >> 6) & 63] + '='; }
  return out;
}

// ---------- HTTP（只走框架 req） ----------
async function reqGet(url, headers, timeoutMs) {
  try {
    var r = await Widget.http.get(url, { headers: headers || {} });
    var text = typeof r.data === "string" ? r.data : (r.data == null ? "" : JSON.stringify(r.data));
    var ok = !r.status || (r.status >= 200 && r.status < 300);
    return { status: ok ? 200 : (r.status || 0), body: ok ? text : "" };
  } catch (e) { return { status: 0, body: "" }; }
}
async function reqPostForm(url, data, headers) {
  var body = Object.keys(data).map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(data[k]); }).join("&");
  try {
    if (!Widget.http || typeof Widget.http.post !== "function") return { status: 0, json: null, text: "" };
    var ph = { "Content-Type": "application/x-www-form-urlencoded" };
    var hk = Object.keys(headers || {});
    for (var hi2 = 0; hi2 < hk.length; hi2++) ph[hk[hi2]] = headers[hk[hi2]];
    var r = await Widget.http.post(url, body, { headers: ph });
    if (typeof r.data === "string") { try { return { status: r.status || 200, json: JSON.parse(r.data), text: r.data }; } catch (e) { return { status: r.status || 200, json: null, text: r.data }; } }
    return { status: r.status || 200, json: r.data, text: "" };
  } catch (e) { return { status: 0, json: null, text: "" }; }
}

// ---- JavTiful 嵌套腿新链（2026-12-07）----
// POST playback endpoint 取 sources（ticket 可选；failedToken 给 WAF 重试换 retrySrc）
async function postTifulSources(endpoint, ticket, failedToken, jtEmbed) {
  var data = {};
  if (ticket) data.ticket = ticket;
  if (failedToken) data.failedMedia = failedToken;
  var pb = await reqPostForm(endpoint, data,
    { "User-Agent": UA, Referer: jtEmbed, "X-Requested-With": "XMLHttpRequest", Accept: "application/json" });
  var pj = pb.json;
  if (!pj && pb.text) { try { pj = JSON.parse(pb.text); } catch (e) {} }
  return pj;
}
// 探活：手动跟 302，Range 探首字节判真媒体。探活只作选路依据，探不过不丢弃地址。
async function probeTiful(url, jtEmbed) {
  var cur = String(url || "");
  for (var hop = 0; hop < 4; hop++) {
    var res = null;
    try {
      res = await Widget.http.get(cur, { headers: { "User-Agent": UA, Referer: jtEmbed, Range: "bytes=0-2047", Accept: "*/*" } });
    } catch (e) { return false; }
    if (!res) return false;
    var status = res.status || 0;
    var hdrs = res.headers || {};
    var loc = hdrs.location || hdrs.Location || "";
    if (status >= 300 && status < 400 && loc) { cur = loc.indexOf("http") === 0 ? loc : "https://javtiful.com" + (loc.charAt(0) === "/" ? "" : "/") + loc; continue; }
    var data = res.data != null ? String(res.data) : "";
    var ct = String(hdrs["content-type"] || hdrs["Content-Type"] || "").toLowerCase();
    var magic = data.slice(4, 8) === "ftyp" || data.indexOf("#EXTM3U") === 0 || data.charCodeAt(0) === 0x47;
    return (status === 200 || status === 206 || status === 0) && (/video|mpegurl|octet-stream/.test(ct) || magic) && data.length > 16;
  }
  return false;
}
// embed 页 -> 最佳源直链（新链全程）；解不出回 ""
async function resolveTifulEmbed(jtEmbed) {
  var eh = await reqGet(jtEmbed, { "User-Agent": UA, Referer: HOST + "/" });
  var ehtml = eh.body || "";
  var pb = ehtml.match(/"playback"\s*:\s*\{([^}]*)\}/i);
  var scope = pb ? pb[1] : ehtml;
  var epM = scope.match(/"endpoint"\s*:\s*"([^"]+)"/i);
  if (!epM) return "";
  var endpoint = epM[1].indexOf("http") === 0 ? epM[1] : "https://javtiful.com" + epM[1];
  var tkM = scope.match(/"ticket"\s*:\s*"([^"]+)"/i);
  var ticket = tkM ? tkM[1] : "";
  var pj = await postTifulSources(endpoint, ticket, "", jtEmbed);
  if (pj && pj.renewTicket) {
    if (ticket) ticket = String(pj.renewTicket);
    else endpoint = "https://javtiful.com/playback/token=" + encodeURIComponent(String(pj.renewTicket));
    pj = await postTifulSources(endpoint, ticket, "", jtEmbed);
  }
  if (!pj || !pj.success || !Array.isArray(pj.sources) || !pj.sources.length) return "";
  var best = pj.sources[0];
  for (var i = 0; i < pj.sources.length; i++) if ((pj.sources[i].size || 0) > (best.size || 0)) best = pj.sources[i];
  var src = best.src || best.fallbackSrc || "";
  if (src && !/^https?:\/\//i.test(src)) src = "https://javtiful.com" + (src.charAt(0) === "/" ? "" : "/") + src;
  if (!src) return "";
  var ok = await probeTiful(src, jtEmbed);
  if (!ok && (best.wafAliasRetry || best.retryCdnOrigin)) {
    var tokM = src.match(/\/playback\/token=([0-9a-f]+)/i);
    if (tokM) {
      var rr = await postTifulSources(endpoint, ticket, tokM[1], jtEmbed);
      if (rr && rr.success && rr.retrySrc) {
        var retrySrc = rr.retrySrc;
        if (!/^https?:\/\//i.test(retrySrc)) retrySrc = "https://javtiful.com" + (retrySrc.charAt(0) === "/" ? "" : "/") + retrySrc;
        return retrySrc;
      }
    }
  }
  return src;
}

// ---------- 鉴权（首页 meta，30 分钟缓存） ----------
var AUTH_CACHE = null;
async function getAuth() {
  if (AUTH_CACHE && Date.now() - AUTH_CACHE.ts < 30 * 60 * 1000) return AUTH_CACHE.auth;
  var r = await reqGet(HOST + '/', { 'User-Agent': UA });
  if (r.status !== 200) throw new Error('auth page fail');
  var token = (r.body.match(/meta name="_token"[^>]*value="([^"]+)"/) || [])[1] || '';
  var socket = (r.body.match(/meta name="_socket"[^>]*value="([^"]+)"/) || [])[1] || '';
  if (!token || !socket) throw new Error('auth meta missing');
  var auth = 'Basic ' + b64encode(token + ':' + socket);
  AUTH_CACHE = { ts: Date.now(), auth };
  return auth;
}

// ---------- 列表解析 ----------
function absPoster(p) {
  if (!p) return '';
  if (/^https?:\/\//.test(p)) return p;
  return HOST + (p.charAt(0) === '/' ? '' : '/') + p;
}
function parseItems(html) {
  var out = [];
  var re = /<a href="\/([^"]+)">\s*<img class="tray-item-thumbnail" src="([^"]+)" alt="([^"]*)"/g;
  var m;
  while ((m = re.exec(html)) && out.length < 60) {
    out.push({ vod_id: m[1], vod_name: clean(m[3]), vod_pic: absPoster(m[2]), vod_remarks: '' });
  }
  return out;
}
async function listPage(path, page) {
  var url = HOST + path + (page > 1 ? '/page-' + page : '');
  var r = await reqGet(url, { 'User-Agent': UA });
  if (r.status !== 200) return { list: [], more: false };
  var list = parseItems(r.body);
  return { list, more: list.length >= PAGE_SIZE };
}

// ---------- 分类 ----------
var KW_CATS = [
  // 大屁股已改走原生 genre:big-asses（见 CATS；搜索接口只回 30 条且不支持翻页，2026-10-31 实测）
];
var CATS = [
  { type_id: 'latest', type_name: '最新' },
  { type_id: 'genre:uncensored-leaked', type_name: '无码流出' },
  { type_id: 'genre:4k', type_name: '4K' },
  { type_id: 'genre:reducing-mosaic', type_name: '减码' },
  { type_id: 'censored', type_name: '有码' },
];
// 2026-11-02 用户令删：其余 genre 分类站方只有索引、无在线片源，故只留 5 类。
// 关键词分类：走站方搜索接口（POST /api/v1/search {term}，
// 站方返回 30 条；标题盲扫 240 条曾 0 命中，搜索接口是唯一可靠途径）。
// 搜索接口不支持翻页（page/offset 参数实测均被忽略、回同样 30 条），
// 故关键词分类只有 1 页、属接口上限，非程序 bug。
// 短剧：用户 2026-10-31 令四家统一去掉，本站不设（站内搜“短編”得 0 条）。
var KWCACHE = {};
async function kwSearch(cat, page) {
  if (page > 1) return { list: [], more: false };
  if (KWCACHE[cat.id]) return { list: KWCACHE[cat.id], more: false };
  var auth = await getAuth();
  var r = await reqPostForm(HOST + '/api/v1/search', { term: cat.term },
    { Authorization: auth, 'User-Agent': UA, Referer: HOST + '/', 'X-Requested-With': 'XMLHttpRequest' });
  if (r.status !== 200 || !Array.isArray(r.json)) return { list: [], more: false };
  var list = r.json.slice(0, PAGE_SIZE).map((it) => ({
    vod_id: it.slug, vod_name: clean(it.name), vod_pic: absPoster(it.poster), vod_remarks: '',
  }));
  KWCACHE[cat.id] = list;
  return { list, more: false };
}
// 有码分页：POST /api/v1/pageView {page}（type 参数站方忽略，实测恒回有码流）
async function censoredPage(page) {
  var auth = await getAuth();
  var r = await reqPostForm(HOST + '/api/v1/pageView', { page, type: 'censored' },
    { Authorization: auth, 'User-Agent': UA, Referer: HOST + '/jav/censored', 'X-Requested-With': 'XMLHttpRequest' });
  if (r.status !== 200 || !Array.isArray(r.json)) return { list: [], more: false };
  var list = r.json.slice(0, PAGE_SIZE).map((it) => ({
    vod_id: it.slug, vod_name: clean(it.name), vod_pic: absPoster(it.poster), vod_remarks: '',
  }));
  return { list, more: list.length >= PAGE_SIZE };
}

// ---------- REX 入口（猫源 play 链在 loadDetail 内一次走完） ----------
function toCard(item) {
  var url = HOST + "/" + item.vod_id;
  var cover = item.vod_pic || "";
  return { id: url, type: "url", title: item.vod_name || item.vod_id, posterPath: cover, coverUrl: cover, backdropPath: cover, link: url, description: item.vod_remarks || "", mediaType: "movie" };
}
function toCards(list) {
  var out = [];
  for (var i = 0; i < (list || []).length; i++) { var c = toCard(list[i]); if (c.title) out.push(c); }
  return out;
}
function firstMatch(text, re, idx) {
  var m = String(text || "").match(re);
  return m ? t(m[idx || 1] || "") : "";
}
async function loadList(params) {
  params = params || {};
  // 全覆盖派发：App 点 peoples/genreItems 可能调 loadList(peopleId/genreId)。
  var _pid = t(params.peopleId || params.personId || "");
  var _gid = t(params.genreId || params.genre || "");
  if (_pid || _gid) {
    var _tok = _pid || _gid;
    var _pm = _tok.match(/\/(genre|actor|studio)\/([^\/\?#]+)/);
    if (_pm) {
      if (_pm[1] === "genre") return await loadList({ cat: "genre:" + _pm[2].split("/")[0], page: params.page || 1 });
      var _lr = await listPage("/" + _pm[1] + "/" + _pm[2].split("/")[0], params.page || 1);
      var _cards = toCards(_lr.list);
      return _cards.length ? _cards : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
    }
    var _pre = _tok.match(/^(actor|genre|studio|tag):(.+)$/);
    if (_pre) {
      if (_pre[1] === "genre" || _pre[1] === "tag") return await loadList({ cat: "genre:" + _pre[2], page: params.page || 1 });
      var _lr2 = await listPage("/" + _pre[1] + "/" + _pre[2], params.page || 1);
      var _cards2 = toCards(_lr2.list);
      return _cards2.length ? _cards2 : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
    }
    // 裸名：先当演员页试，再当体裁页试，皆空走搜索
    try {
      var _lr3 = await listPage("/actor/" + _tok, 1);
      var _c3 = toCards(_lr3.list);
      if (_c3.length) return _c3;
    } catch (_) {}
    try {
      var _lr4 = await listPage("/genre/" + _tok, 1);
      var _c4 = toCards(_lr4.list);
      if (_c4.length) return _c4;
    } catch (_) {}
    return await search({ keyword: _tok, page: params.page || 1 });
  }
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var tid = String(params.cat || params.path || params.tid || "latest");
  try {
    var r = { list: [], more: false };
    if (tid === "latest") r = await listPage("/jav/uncensored", page);
    else if (tid === "censored") r = await censoredPage(page);
    else if (tid.indexOf("genre:") === 0) r = await listPage("/genre/" + tid.slice(6), page);
    var cards = toCards(r.list);
    return cards.length ? cards : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 60), description: String((e && e.message) || e) }];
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
  var wd = pickKeyword(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  if (page > 1) return [];
  try {
    var auth = await getAuth();
    var r = await reqPostForm(HOST + "/api/v1/search", { term: wd },
      { Authorization: auth, "User-Agent": UA, Referer: HOST + "/", "X-Requested-With": "XMLHttpRequest" });
    if (r.status !== 200 || !Array.isArray(r.json)) return [{ id: "empty", type: "url", title: "没有找到相关内容" }];
    var list = r.json.slice(0, PAGE_SIZE).map(function (it) { return { vod_id: it.slug, vod_name: clean(it.name), vod_pic: absPoster(it.poster), vod_remarks: "" }; });
    var cards = toCards(list);
    return cards.length ? cards : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 60), description: String((e && e.message) || e) }];
  }
}
function variantsOfMasterTj(master, baseUrl) {
  var out = [];
  if (!master || master.indexOf("#EXT-X-STREAM-INF") < 0) return out;
  var lines = String(master).split("\n");
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    var h = 0;
    var rm = lines[i].match(/RESOLUTION=(\d+)x(\d+)/);
    if (rm) h = parseInt(rm[2], 10);
    var nm = lines[i].match(/NAME="([^"]+)"/);
    var name = nm ? nm[1] : (h ? h + "p" : "正片");
    var url = "";
    for (var j = i + 1; j < lines.length; j++) {
      var t = lines[j].replace(/^\s+|\s+$/g, "");
      if (t) { url = t; break; }
    }
    if (!url) continue;
    if (url.indexOf("http") !== 0) {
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
var VS_RELAY = "https://vidsnap-v-acme-a76e1.vercel.app/api/vs";
async function rowsViaVsRelay(embedUrl) {
  try {
    var r = await reqGet(VS_RELAY + "?u=" + encodeURIComponent(embedUrl), { "User-Agent": MOBILE_UA }, 20000);
    if (r.status !== 200 || !r.body) return [];
    var j = null;
    try { j = JSON.parse(r.body); } catch (e) { return []; }
    if (!j || !j.ok || !j.master) return [];
    var host = (String(embedUrl).match(/^(https?:\/\/[^/]+)/) || [])[1] || EMBED;
    var headers = { "User-Agent": MOBILE_UA, Referer: embedUrl, Origin: host };
    var vars = variantsOfMasterTj(j.master, j.masterUrl || "");
    if (!vars.length) return [];
    var hi = vars.filter(function (v) { return v.h >= 720; });
    var use = hi.length ? hi : vars;
    // 2026-12-12：变体播单走中转改写（分片带 Referer+Origin），Forward 系统播放器
    // 不发 Origin、直连变体 403；中转播单点播时现铸令牌，播放器直取。
    return use.map(function (v) { return { name: v.name, url: VS_RELAY + "?u=" + encodeURIComponent(embedUrl) + "&h=" + (v.h || 0), headers: { "User-Agent": MOBILE_UA } }; });
  } catch (e) { return []; }
}

async function rowsOfVidSnap(masterUrl, embedUrl) {
  var headers = { "User-Agent": MOBILE_UA, Referer: embedUrl, Origin: EMBED };
  var master = "";
  var plUrl = masterUrl;
  try {
    var cur = masterUrl;
    for (var hop = 0; hop < 3; hop++) {
      var res = await Widget.http.get(cur, { headers: headers, timeout: 15000 });
      if (!res) break;
      var hh = res.headers || {};
      var loc = hh.location || hh.Location || "";
      var body = res.data != null ? String(res.data) : "";
      if (body.indexOf("#EXTM3U") >= 0) { master = body; plUrl = (res.url || res.finalUrl || res.responseUrl || cur); plUrl = String(plUrl); break; }
      if (loc) { cur = loc; plUrl = loc; continue; }
      break;
    }
  } catch (e) { master = ""; }
  if (!master) {
    if (plUrl !== masterUrl) return [{ name: "正片", url: plUrl, headers: headers }];
    return [];
  }
  masterUrl = plUrl;
  var vars = variantsOfMasterTj(master, masterUrl);
  if (vars.length > 1) {
    var hi = vars.filter(function (v) { return v.h >= 720; });
    var use = hi.length ? hi : vars;
    return use.map(function (v) { return { name: v.name, url: VS_RELAY + "?u=" + encodeURIComponent(embedUrl) + "&h=" + (v.h || 0), headers: { "User-Agent": MOBILE_UA } }; });
  }
  if (vars.length === 1) return [{ name: vars[0].name, url: VS_RELAY + "?u=" + encodeURIComponent(embedUrl) + "&h=" + (vars[0].h || 0), headers: { "User-Agent": MOBILE_UA } }];
  return [{ name: "正片", url: VS_RELAY + "?u=" + encodeURIComponent(embedUrl) + "&h=0", headers: { "User-Agent": MOBILE_UA } }];
}
async function resolvePlay(filmId, episode) {
  var auth = await getAuth();
  var pr = await reqPostForm(HOST + "/api/v1/player", { episode: episode, filmId: filmId },
    { Authorization: auth, "User-Agent": UA, Referer: HOST + "/", "X-Requested-With": "XMLHttpRequest" });
  var playerHtml = "";
  if (pr.json && pr.json.player) playerHtml = pr.json.player;
  else if (pr.text) { try { playerHtml = JSON.parse(pr.text).player || ""; } catch (e) {} }
  var m = playerHtml.match(/embed\/([0-9a-f-]{36})/);
  if (!m) {
    var jm = playerHtml.match(/javtiful\.com\/embed\/(\d+)/);
    if (jm) {
      var jtEmbed = "https://javtiful.com/embed/" + jm[1];
      try {
        var tsrc = await resolveTifulEmbed(jtEmbed);
        if (tsrc) return { url: tsrc, sniff: false, referer: jtEmbed };
      } catch (e) {}
      return { url: jtEmbed, sniff: true, referer: HOST + "/" };
    }
    var im = playerHtml.match(/<iframe[^>]+src="(https?:\/\/[^"]+)"/i);
    if (im) return { url: im[1], sniff: true, referer: HOST + "/" };
    return { url: "", sniff: false, referer: HOST + "/" };
  }
  var embedUrl = EMBED + "/embed/" + m[1];
  var relayRows = await rowsViaVsRelay(embedUrl);
  if (relayRows.length) return { url: relayRows[0].url, sniff: false, referer: embedUrl, rows: relayRows };
  var tr = await reqGet(EMBED + "/api/playlist-token/" + m[1],
    { Accept: "application/json", "User-Agent": MOBILE_UA, Referer: embedUrl });
  var token = "";
  if (tr.status === 200) { try { token = JSON.parse(tr.body).t || ""; } catch (e) {} }
  if (token) {
    var masterUrl = EMBED + "/v/" + token;
    var rows = await rowsOfVidSnap(masterUrl, embedUrl);
    if (rows.length) return { url: rows[0].url, sniff: false, referer: embedUrl, rows: rows };
    return { url: masterUrl, sniff: false, referer: embedUrl, rows: [{ name: "正片", url: masterUrl, headers: { "User-Agent": MOBILE_UA, Referer: embedUrl, Origin: EMBED } }] };
  }
  return { url: embedUrl, sniff: true, referer: HOST + "/" };
}
// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|studios?|category)\//i;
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
  // 只取 film-info-genre 三块（モデル/メーカー/カテゴリー）：导航栏另有 1 个
  // /genre/uncensored-leaked 菜单项，整页扫会把它再算一次；三块外的链接一律不要。
  var scanHtml = String(html || "");
  var blocks = scanHtml.match(/<div class="film-info-genre">[\s\S]*?<\/div>/gi);
  if (blocks) scanHtml = blocks.join("\n");
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(scanHtml)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = absPoster(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var after = abs.split(/\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\/|\/genres?\/|\/tags?\/|\/categor(?:y|ies)\/|\/category\/|\/labels?\/|\/makers?\/|\/studios?\//i)[1] || "";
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
    var tj = url.match(/\/genre\/([^/?#]+)/);
    if (tj) works = await loadList({ cat: "genre:" + tj[1].split("/")[0], page: 1 });
    else {
      // 演员/厂商页直取（/actor/<名>、/studio/<名> 均是干净列表页，实测演员页 16 条全是本人作品）
      var ta = url.match(/\/actor\/([^/?#]+)/);
      if (ta) { var lr = await listPage("/actor/" + ta[1].split("/")[0], 1); works = toCards(lr.list); }
      else {
        var ts = url.match(/\/studio\/([^/?#]+)/);
        if (ts) { var lr2 = await listPage("/studio/" + ts[1].split("/")[0], 1); works = toCards(lr2.list); }
      }
    }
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
async function loadResource(params) {
  try {
    var rawLink = String((params && (params.link || params.id || params.url)) || "");
    if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
    var atIdx = rawLink.indexOf("@@");
    if (atIdx > 0) {
      var durl0 = rawLink.slice(0, atIdx);
      var wantLab = rawLink.slice(atIdx + 2);
      var dd0 = await loadDetail(durl0);
      var eps0 = (dd0 && (dd0.episodeItems || dd0.childItems)) || [];
      var out0 = [];
      for (var ei = 0; ei < eps0.length; ei++) {
        var ep0 = eps0[ei] || {};
        if (wantLab && ep0.title !== wantLab) continue;
        if (ep0.videoUrl) out0.push({ name: ep0.title || "播放", url: ep0.videoUrl, playerType: ep0.playerType || "system", customHeaders: ep0.customHeaders });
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
  // App 可能把卡片对象直接传进来：先解出链接（String(对象) 得 "[object Object]" 会坏掉全部路由）
  if (link && typeof link === "object") link = link.link || link.id || link.url || link.href || link.title || link.name || "";
  var raw = String(link || "");
  // 裸名：先当女优走 /actor/<名>，再当体裁走 /genre/<名>，皆空才走搜索详情
  if (raw && !/^https?:\/\//i.test(raw) && raw.indexOf("/") < 0) {
    var _ad0 = await taxRoute(HOST + "/actor/" + encodeURIComponent(raw));
    if (_ad0 && taxRealWorks(_ad0.relatedItems || []).length) return _ad0;
    var _gd0 = await taxRoute(HOST + "/genre/" + encodeURIComponent(raw));
    if (_gd0 && taxRealWorks(_gd0.relatedItems || []).length) return _gd0;
    var _sw0 = await search({ keyword: raw });
    var _rw0 = taxRealWorks(_sw0 || []);
    return { id: "search:" + raw, type: "detail", mediaType: "movie", title: raw, link: "search:" + raw, description: "搜索 · 共 " + _rw0.length + " 部作品", videoUrl: "", childItems: [], relatedItems: _rw0.length ? _rw0 : (_sw0 || []) };
  }
  try {
    var url = raw;
    if (!/^https?:\/\//i.test(url)) url = HOST + "/" + url.replace(/^\/+/, "");
    if (url.indexOf(HOST + "/") !== 0) return { id: raw, type: "url", title: "解析失败", description: "不是 ToJav 链接" };
    if (TAX_ACTRESS_RE.test(url) || TAX_GENRE_RE.test(url)) {
      return await taxRoute(url);
    }
    var r = await reqGet(url, { "User-Agent": UA });
    if (r.status !== 200 || !r.body) return { id: raw, type: "url", title: "请求错误", description: "详情页取不到" };
    var html = r.body;
    var title = clean(firstMatch(html, /og:title" content="([^"]*)"/) || firstMatch(html, /<title>([^<]*)<\/title>/)) || raw;
    var pic = absPoster(firstMatch(html, /og:image" content="([^"]*)"/) || "/default-cover.jpg");
    var filmId = firstMatch(html, /filmId\s*=\s*'(\d+)'/);
    var eps = [];
    var epRe = /epButton[^>]*data-id="(\d+)"/g;
    var em;
    while ((em = epRe.exec(html))) eps.push(em[1]);
    if (!filmId || !eps.length) return { id: raw, type: "url", title: title, description: "未找到播放地址" };
    var play = await resolvePlay(filmId, eps[0]);
    if (!play.url) return { id: raw, type: "url", title: title, description: "未找到播放地址" };
    var epsTj = (play.rows || []).map(function (row, idx) {
      return { id: raw + "@@" + row.name, type: "url", title: row.name, link: raw + "@@" + row.name, videoUrl: row.url, playerType: "system", seasonNumber: 1, episodeNumber: idx + 1, customHeaders: row.headers };
    });
    var ret = { id: raw, type: "detail", title: title, link: raw, posterPath: pic, coverUrl: pic, backdropPath: pic, videoUrl: play.url, playerType: "app", customHeaders: { "User-Agent": MOBILE_UA, "Referer": play.referer || HOST + "/" }, description: play.sniff ? "嵌页嗅探兜底" : "", episodeItems: epsTj };
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) ret.peoples = tax.peoples;
    if (tax.genreItems.length) ret.genreItems = tax.genreItems;
    return ret;
  } catch (e) {
    return { id: raw || "err", type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}
