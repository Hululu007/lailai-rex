// v1.0.2：AVDB 样式详情：分类小卡片 genreItems + 点按路由（详情页提取分类链接，点按打开该分类全部内容）
// 橙果短剧 for REX (lai_chengguo v1.0.1)
// 移植自 mira-cat 蜘蛛 chengguo.js（py_chengguo，只读蓝图，逻辑等价移植；
// 该蜘蛛本身由 REX forward.chengguo 转换而来，本次转回 REX 格式）。
// 后端：https://chengguodj.com（Nuxt SSR，列表/详情数据在 __NUXT_DATA__ 里）。
// 多集短剧：loadDetail 返回分集，播放由 stream 模块 loadResource 实时抓播放页解析 m3u8。
// 注：蜘蛛的「首页推荐(home)」「排行榜(rank)」两个分类，线上站点现已 404（与猫源行为一致，进站为空）。

WidgetMetadata = {
  id: "lai_chengguo",
  title: "橙果短剧",
  description: "橙果短剧（chengguodj.com）：原创/魔改/漫剧/真人/AI 短剧，多集实时解析播放",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  site: "https://chengguodj.com",
  detailCacheDuration: 180,
  modules: [
    { title: "原创短剧", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "yuanchuang" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "魔改短剧", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "mogai" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "漫剧", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "manju" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "真人短剧", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "zhenren" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "AI短剧", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "aiduanju" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "片库索引", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "browse" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "排行榜", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "rank" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "首页推荐", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "home" }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { id: "loadResource", title: "橙果播放源", description: "播放时实时解析播放地址", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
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

var CG_SITE = "https://chengguodj.com";
var TIMEOUT = 30000;
var CG_API2 = "https://api2.chengguodj.com";
var CG_API_KEY = "2acf7e91e9864673";
var CG_API_IV = "1c29882d3ddfcfd6";
/* ---------------- 纯 JS 工具：utf8 / base64 / AES-128-ECB ---------------- */
function utf8Bytes(str) {
  var out = [];
  var s = String(str);
  for (var i = 0; i < s.length; i++) {
    var cp = s.charCodeAt(i);
    if (cp < 0x80) out.push(cp);
    else if (cp < 0x800) out.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp >= 0xd800 && cp <= 0xdbff && i + 1 < s.length) {
      var lo = s.charCodeAt(++i);
      var c = 0x10000 + ((cp - 0xd800) << 10) + (lo - 0xdc00);
      out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    } else out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return out;
}
var _B64C = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64Encode(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var a = bytes[i], b = bytes[i + 1], c = bytes[i + 2];
    out += _B64C[a >> 2] + _B64C[((a & 3) << 4) | ((b || 0) >> 4)];
    out += (b === undefined) ? "=" : _B64C[((b & 15) << 2) | ((c || 0) >> 6)];
    out += (c === undefined) ? "=" : _B64C[c & 63];
  }
  return out;
}
function b64UrlEncode(bytes) {
  return b64Encode(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
var _SBOX = [
  0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
  0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
  0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
  0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
  0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
  0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
  0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
  0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
  0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
  0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
  0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
  0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
  0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
  0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
  0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
  0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
];
var _RCON = [1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
function _aesExpandKey(key) {
  var w = key.slice(0);
  for (var i = 4; i < 44; i++) {
    var t = w.slice((i - 1) * 4, i * 4);
    if (i % 4 === 0) t = [_SBOX[t[1]] ^ _RCON[i / 4 - 1], _SBOX[t[2]], _SBOX[t[3]], _SBOX[t[0]]];
    for (var j = 0; j < 4; j++) w[i * 4 + j] = w[(i - 4) * 4 + j] ^ t[j];
  }
  return w;
}
function _xtime(a) { return ((a << 1) & 0xff) ^ ((a & 0x80) ? 0x1b : 0); }
function _aesEncryptBlock(w, input) {
  var s = input.slice(0);
  var i, r, c;
  for (i = 0; i < 16; i++) s[i] ^= w[i];
  for (var round = 1; round <= 10; round++) {
    for (i = 0; i < 16; i++) s[i] = _SBOX[s[i]];
    var t = s.slice(0);
    for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) s[c * 4 + r] = t[((c + r) % 4) * 4 + r];
    if (round < 10) {
      for (c = 0; c < 4; c++) {
        var a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
        s[c * 4] = _xtime(a0) ^ (_xtime(a1) ^ a1) ^ a2 ^ a3;
        s[c * 4 + 1] = a0 ^ _xtime(a1) ^ (_xtime(a2) ^ a2) ^ a3;
        s[c * 4 + 2] = a0 ^ a1 ^ _xtime(a2) ^ (_xtime(a3) ^ a3);
        s[c * 4 + 3] = (_xtime(a0) ^ a0) ^ a1 ^ a2 ^ _xtime(a3);
      }
    }
    for (i = 0; i < 16; i++) s[i] ^= w[round * 16 + i];
  }
  return s;
}
function aesEcbB64(keyStr, text) {
  var w = _aesExpandKey(utf8Bytes(keyStr).slice(0, 16));
  var data = utf8Bytes(text);
  var pad = 16 - (data.length % 16);
  for (var i = 0; i < pad; i++) data.push(pad);
  var out = [];
  for (var off = 0; off < data.length; off += 16) {
    var enc = _aesEncryptBlock(w, data.slice(off, off + 16));
    for (var j = 0; j < enc.length; j++) out.push(enc[j]);
  }
  return b64Encode(out);
}
/* ---------------- AES-128-CBC 解密（纯 JS，供野果 API 用） ---------------- */
var _INV_SBOX = (function () {
  var inv = [];
  for (var i = 0; i < 256; i++) inv[_SBOX[i]] = i;
  return inv;
})();
function _gfMul(a, b) {
  var r = 0;
  while (b) {
    if (b & 1) r ^= a;
    a = _xtime(a);
    b >>= 1;
  }
  return r;
}
function _aesDecryptBlock(w, input) {
  var s = input.slice(0);
  var i, r, c;
  for (i = 0; i < 16; i++) s[i] ^= w[160 + i];
  for (var round = 9; round >= 1; round--) {
    var t = s.slice(0);
    for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) s[c * 4 + r] = t[((c - r + 4) % 4) * 4 + r];
    for (i = 0; i < 16; i++) s[i] = _INV_SBOX[s[i]];
    for (i = 0; i < 16; i++) s[i] ^= w[round * 16 + i];
    for (c = 0; c < 4; c++) {
      var a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
      s[c * 4] = _gfMul(a0, 14) ^ _gfMul(a1, 11) ^ _gfMul(a2, 13) ^ _gfMul(a3, 9);
      s[c * 4 + 1] = _gfMul(a0, 9) ^ _gfMul(a1, 14) ^ _gfMul(a2, 11) ^ _gfMul(a3, 13);
      s[c * 4 + 2] = _gfMul(a0, 13) ^ _gfMul(a1, 9) ^ _gfMul(a2, 14) ^ _gfMul(a3, 11);
      s[c * 4 + 3] = _gfMul(a0, 11) ^ _gfMul(a1, 13) ^ _gfMul(a2, 9) ^ _gfMul(a3, 14);
    }
  }
  var t2 = s.slice(0);
  for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) s[c * 4 + r] = t2[((c - r + 4) % 4) * 4 + r];
  for (i = 0; i < 16; i++) s[i] = _INV_SBOX[s[i]];
  for (i = 0; i < 16; i++) s[i] ^= w[i];
  return s;
}
function b64ToBytes(b64) {
  var clean = String(b64 || "").replace(/[^A-Za-z0-9+/=]/g, "");
  var out = [];
  var i = 0;
  while (i < clean.length) {
    var e1 = _B64C.indexOf(clean.charAt(i++));
    var e2 = _B64C.indexOf(clean.charAt(i++));
    var e3 = _B64C.indexOf(clean.charAt(i++));
    var e4 = _B64C.indexOf(clean.charAt(i++));
    var n = (e1 << 18) | (e2 << 12) | ((e3 & 63) << 6) | (e4 & 63);
    out.push((n >> 16) & 255);
    if (e3 !== 64 && clean.charAt(i - 2) !== "=") out.push((n >> 8) & 255);
    if (e4 !== 64 && clean.charAt(i - 1) !== "=") out.push(n & 255);
  }
  return out;
}
function bytesToUtf8(bytes) {
  var out = "";
  var i = 0;
  while (i < bytes.length) {
    var c = bytes[i++];
    if (c < 0x80) out += String.fromCharCode(c);
    else if (c >= 0xc0 && c < 0xe0) out += String.fromCharCode(((c & 0x1f) << 6) | (bytes[i++] & 0x3f));
    else if (c >= 0xe0 && c < 0xf0) out += String.fromCharCode(((c & 0x0f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f));
    else {
      var cp = ((c & 0x07) << 18) | ((bytes[i++] & 0x3f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
      cp -= 0x10000;
      out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
    }
  }
  return out;
}
function aesCbcDecryptB64(keyStr, ivStr, b64) {
  var w = _aesExpandKey(utf8Bytes(keyStr).slice(0, 16));
  var iv = utf8Bytes(ivStr).slice(0, 16);
  var data = b64ToBytes(b64);
  if (!data.length || data.length % 16 !== 0) return "";
  var out = [];
  var prev = iv;
  for (var off = 0; off < data.length; off += 16) {
    var block = data.slice(off, off + 16);
    var dec = _aesDecryptBlock(w, block);
    for (var i = 0; i < 16; i++) out.push(dec[i] ^ prev[i]);
    prev = block;
  }
  var pad = out.length ? out[out.length - 1] : 0;
  if (pad > 0 && pad <= 16) out = out.slice(0, out.length - pad);
  return bytesToUtf8(out);
}


function _cgHasHeader(headers, name) {
  var n = name.toLowerCase();
  return Object.keys(headers || {}).some(function (k) { return k.toLowerCase() === n; });
}
async function _cgPost(url, bodyText, headers) {
  if (!Widget.http || typeof Widget.http.post !== "function") return null;
  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var res = await Widget.http.post(url, bodyText, { headers: headers || {}, timeout: TIMEOUT });
      var data = res && res.data != null ? res.data : null;
      if (data == null || data === "") continue;
      if (typeof data === "object") return data;
      var s2 = String(data);
      try { return JSON.parse(s2); } catch (e) { return s2; }
    } catch (e) {}
  }
  return null;
}
async function httpPostJson(url, body, headers) {
  var h = {};
  var src = headers || {};
  Object.keys(src).forEach(function (k) { h[k] = src[k]; });
  if (!_cgHasHeader(h, "content-type")) h["Content-Type"] = "application/json";
  return _cgPost(url, JSON.stringify(body), h);
}
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
function firstOk(fns) {
  return new Promise(function (res, rej) {
    var n = fns.length; var last = null; var done = false;
    fns.forEach(function (f) { f().then(function (v) { if (!done) { done = true; res(v); } }).catch(function (e) { last = e; if (--n === 0 && !done) rej(last); }); });
  });
}
async function cgApiPost(path) {
  var leg = async function (u) {
    var env = await httpPostJson(u, {}, { "User-Agent": CG_UA, "Accept": "application/json", "Content-Type": "application/json", "Referer": CG_SITE + "/" });
    if (typeof env === "string") env = JSON.parse(env);
    if (!env || typeof env !== "object" || env.errcode !== 0 || typeof env.data !== "string") throw new Error("api bad");
    var inner = JSON.parse(aesCbcDecryptB64(CG_API_KEY, CG_API_IV, env.data));
    if (!inner || inner.success !== true) throw new Error("api decrypt");
    return inner.data || null;
  };
  try {
    return await firstOk([function () { return leg(CG_API2 + path); }, function () { return leg(DFETCH + encodeURIComponent(CG_API2 + path)); }]);
  } catch (e) { return null; }
}
function cgApiItemsToCards(items) {
  var out = [];
  var seen = {};
  for (var i = 0; i < (items || []).length; i++) {
    var it = items[i];
    if (!it || typeof it !== "object") continue;
    var title = cgT(it.title);
    if (!title) continue;
    var route = cgT(it.detail_route) || (cgT(it.slug) ? "/drama/" + cgT(it.slug) : "");
    if (!route) continue;
    if (seen[route]) continue;
    seen[route] = 1;
    var pic = "";
    var cover = it.cover;
    if (cover && typeof cover === "object") pic = cgT(cover.url) || cgT(cover.fallback_url);
    else if (typeof cover === "string") pic = cover;
    var tot = it.total_episode_count;
    var pub = it.published_episode_count;
    var remarks = (typeof tot === "number" && tot) ? "全" + tot + "集" : (typeof pub === "number" && pub) ? "已更" + pub + "集" : "";
    out.push({ id: CG_SITE + route, type: "url", title: title, posterPath: cgProxyImg(pic), coverUrl: cgProxyImg(pic), backdropPath: cgProxyImg(pic), description: remarks });
  }
  return out;
}

var CG_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

function cgT(v) {
  return String(v == null ? "" : v).trim();
}

function cgAbsUrl(u) {
  u = cgT(u).replace(/\\u002[fF]/g, "/").replace(/\\\//g, "/").replace(/\\/g, "");
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.indexOf("http") === 0) return u;
  if (u.charAt(0) === "/") return CG_SITE + u;
  return CG_SITE + "/" + u;
}

// 纯 JS base64url 编码（UTF-8），替代蜘蛛里的 Node Buffer
function cgB64UrlEncode(str) {
  var bytes = [];
  var s = String(str);
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 0x80) bytes.push(c);
    else if (c < 0x800) { bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f)); }
    else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
      var c2 = s.charCodeAt(++i);
      var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
      bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    } else { bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f)); }
  }
  var tbl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  for (var j = 0; j < bytes.length; j += 3) {
    var b0 = bytes[j], b1 = j + 1 < bytes.length ? bytes[j + 1] : 0, b2 = j + 2 < bytes.length ? bytes[j + 2] : 0;
    out += tbl.charAt(b0 >> 2);
    out += tbl.charAt(((b0 & 3) << 4) | (b1 >> 4));
    if (j + 1 < bytes.length) out += tbl.charAt(((b1 & 15) << 2) | (b2 >> 6));
    if (j + 2 < bytes.length) out += tbl.charAt(b2 & 63);
  }
  return out.replace(/\+/g, "-").replace(/\//g, "_");
}

// 封面走站方 /_img/ 代理出图（蜘蛛 proxyImg 同口径）
function cgShrinkCover(u) {
  if (!u) return "";
  return "https://images.weserv.nl/?url=" + encodeURIComponent(u) + "&w=400&q=75&output=jpg";
}
function cgProxyImg(raw) {
  raw = cgAbsUrl(raw);
  if (!raw) return "";
  if (raw.indexOf(CG_SITE + "/_img/") === 0) {
    try { var bs = b64ToBytes(raw.slice((CG_SITE + "/_img/").length)); var dec = ""; for (var bi = 0; bi < bs.length; bi++) dec += String.fromCharCode(bs[bi]); if (dec) raw = dec; } catch (e) {}
  }
  if (/pic\.[a-z0-9-]+\.cn/i.test(raw)) {
    return cgShrinkCover("https://51chigua.li768435813.workers.dev/img?url=" + encodeURIComponent(raw));
  }
  return cgShrinkCover(raw);
}

async function cgFetchHtml(url) {
  var leg = async function (u) {
    var res = await Widget.http.get(u, {
      headers: {
        "User-Agent": CG_UA,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "zh-CN,zh;q=0.9",
        "Referer": CG_SITE + "/"
      },
      timeout: 12000
    });
    var text = res && res.data != null ? String(res.data) : "";
    if (text.length > 1000) return text;
    throw new Error("bad html");
  };
  try { return await firstOk([function () { return leg(url); }, function () { return leg(DFETCH + encodeURIComponent(url)); }]); }
  catch (e) { return ""; }
}

function cgParseNuxtArr(html) {
  var m = String(html || "").match(/<script[^>]+id=["']__NUXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
  if (!m) return null;
  try { return JSON.parse(cgT(m[1])); } catch (e) { return null; }
}

function cgNuxtVal(arr, idx) {
  if (typeof idx === "number" && idx >= 0 && idx < arr.length) return arr[idx];
  return idx;
}

// 与蜘蛛 extractList 同一逻辑，产出 REX 卡片
function cgExtractCards(html) {
  var arr = cgParseNuxtArr(html);
  if (!arr || !arr.length) return [];
  var items = [];
  var seen = {};
  for (var n = 0; n < arr.length; n++) {
    var item = arr[n];
    if (!item || typeof item !== "object") continue;
    if (!("title" in item)) continue;
    if (!("slug" in item) && !("detail_route" in item)) continue;
    var title = cgNuxtVal(arr, item.title);
    if (!title || typeof title !== "string") continue;
    title = cgT(title);
    if (!title) continue;
    var dramaPath = cgNuxtVal(arr, item.detail_route);
    if (!dramaPath || typeof dramaPath !== "string") {
      var slug = cgNuxtVal(arr, item.slug);
      if (slug && typeof slug === "string") dramaPath = "/drama/" + slug;
    }
    if (!dramaPath || typeof dramaPath !== "string") continue;
    dramaPath = cgT(dramaPath);
    if (seen[dramaPath]) continue;
    seen[dramaPath] = 1;
    var pic = "";
    var coverObj = cgNuxtVal(arr, item.cover);
    if (coverObj && typeof coverObj === "object") {
      var rawU = cgNuxtVal(arr, coverObj.url);
      if (rawU && typeof rawU === "string") pic = rawU;
    }
    var eps = cgNuxtVal(arr, item.total_episode_count) || cgNuxtVal(arr, item.published_episode_count);
    var remarks = (typeof eps === "number" && eps) ? "全" + eps + "集" : "";
    var img = cgProxyImg(pic);
    var link = CG_SITE + dramaPath;
    items.push({
      id: link,
      type: "url",
      title: title,
      posterPath: img,
      coverUrl: img,
      backdropPath: img,
      link: link,
      description: remarks,
      mediaType: "movie"
    });
  }
  return items;
}

function cgCatUrl(tid, page) {
  page = parseInt(page, 10) || 1;
  if (page <= 1) return CG_SITE + "/" + tid;
  return CG_SITE + "/" + tid + "/page-" + page;
}

async function loadList(params) {
  params = params || {};
  var cat = String(params.cat == null ? "yuanchuang" : params.cat);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var CHANNELS = ["yuanchuang", "mogai", "manju", "zhenren", "aiduanju"];
  try {
    if (CHANNELS.indexOf(cat) >= 0 || cat === "browse") {
      var path = cat === "browse"
        ? "/api/v1/dramas?page=" + page
        : "/api/v1/channels/" + encodeURIComponent(cat) + "?page=" + page;
      var d = await cgApiPost(path);
      if (d && d.items) return cgApiItemsToCards(d.items);
    }
    var html = await cgFetchHtml(cgCatUrl(cat, page));
    return cgExtractCards(html);
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "载入失败: " + msg.slice(0, 50), description: msg }];
  }
}

function cgKeyword(params) {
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
  var kw = cgKeyword(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!kw) return [];
  var url = CG_SITE + "/search?keyword=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "");
  try {
    var html = await cgFetchHtml(url);
    return cgExtractCards(html);
  } catch (e) {
    return [];
  }
}

// 抓详情页，解析 { title, cover, episodes: [{name, path}] }（蜘蛛 detail 逻辑）
async function cgFetchDetail(dramaPath) {
  var detailUrl = cgAbsUrl(dramaPath);
  var html = await cgFetchHtml(detailUrl);
  var title = "";
  var tm = html.match(/<title>([^<]+)<\/title>/i);
  if (tm) title = cgT(tm[1].split("-")[0]).replace(/在线观看/g, "").trim();
  if (!title) title = dramaPath;
  var cover = "";
  var slug = dramaPath.replace(/\/+$/, "").split("/").pop();
  var episodes = [];
  var arr = cgParseNuxtArr(html);
  if (arr) {
    for (var n = 0; n < arr.length; n++) {
      var item = arr[n];
      if (!item || typeof item !== "object") continue;
      // 顺带从详情数据里补封面（og:image 缺失时）
      if (!cover && ("slug" in item || "detail_route" in item)) {
        var itSlug = cgNuxtVal(arr, item.slug);
        var itRoute = cgNuxtVal(arr, item.detail_route);
        if (itSlug === slug || (typeof itRoute === "string" && itRoute.indexOf(slug) >= 0)) {
          var cObj = cgNuxtVal(arr, item.cover);
          if (cObj && typeof cObj === "object") {
            var rawU2 = cgNuxtVal(arr, cObj.url);
            if (rawU2 && typeof rawU2 === "string") cover = rawU2;
          }
        }
      }
      if (!("total_episode_count" in item)) continue;
      var tot = cgNuxtVal(arr, item.total_episode_count);
      if (typeof tot === "number" && tot > 0) {
        episodes = [];
        for (var ep = 1; ep <= tot; ep++) {
          episodes.push({ name: "第" + ep + "集", path: "/play/" + slug + "/" + ep });
        }
        break;
      }
    }
  }
  if (!cover) {
    // NUXT 数据里没拿到封面时才用 og:image 兜底（可能为站点默认图）
    var ogm = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
              html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (ogm) cover = ogm[1];
  }
  if (!episodes.length) {
    var links = html.match(/href=["'](\/play\/[^"']+)["']/gi) || [];
    var seen2 = {};
    for (var k = 0; k < links.length; k++) {
      var hm = links[k].match(/href=["'](\/play\/[^"']+)["']/i);
      if (!hm || seen2[hm[1]]) continue;
      seen2[hm[1]] = 1;
      var num = hm[1].split("/").pop();
      episodes.push({ name: /^\d+$/.test(num) ? "第" + num + "集" : num, path: hm[1] });
    }
  }
  return { title: title, cover: cover, episodes: episodes, genres: extractGenreFromHtml(html) };
}

// 从链接里拆出剧路径：完整 URL / cg: 前缀 / 裸路径都认
function cgDramaPathOf(link) {
  var v = String(link || "");
  v = v.replace(/^cg:/, "");
  if (v.indexOf(CG_SITE) === 0) v = v.slice(CG_SITE.length);
  var m = v.match(/\/drama\/[^\/?#]+/);
  if (m) return m[0];
  return v;
}

// ---- AVDB 样式详情：分类小卡片（点按出该分类全部内容）----
// v1.0.2：详情页提取分类链接建成 genreItems；点按分类后 loadDetail 走分类分支返回该分类全部内容。
var TAX_GENRE_RE = /\/(genres?|tags?|category|categor(?:y|ies)|labels?|makers?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)?|labels?|makers?|all|全部|分类|标签|题材)$/i;
var TAX_KNOWN_CATS = { yuanchuang: 1, mogai: 1, manju: 1, zhenren: 1, aiduanju: 1 };

function taxSlugOf(u) {
  var p = String(u || "").replace(/^https?:\/\/[^\/]+/, "").split("?")[0].split("#")[0].split("/").filter(function (s) { return s !== ""; });
  return p.length ? p[p.length - 1] : "";
}

function taxDetailRet(ret, genres) {
  if (ret && genres && genres.length) ret.genreItems = genres;
  return ret;
}

function extractGenreFromHtml(html) {
  var out = [];
  var seen = {};
  var baseHost = String(CG_SITE).replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(String(html || ""))) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = cgAbsUrl(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var pth = abs.replace(/^https?:\/\/[^\/]+/, "").split("?")[0].split("#")[0];
    var segs = pth.split("/").filter(function (s) { return s !== ""; });
    var ok = false;
    if (segs.length === 1 && TAX_KNOWN_CATS[segs[0]]) ok = true;
    if (!ok) continue;
    if (seen[abs]) continue;
    seen[abs] = 1;
    out.push({ id: abs, title: name });
    if (out.length >= 20) break;
  }
  return out;
}

var CG_CAT_NAMES = { yuanchuang: "原创短剧", mogai: "魔改短剧", manju: "漫剧", zhenren: "真人短剧", aiduanju: "AI短剧" };
async function loadDetail(link) {
  var taxGenres = [];
  if (/^\/(yuanchuang|mogai|manju|zhenren|aiduanju)(\/page-\d+)?\/?$/.test(dramaPath)) {
    var taxSlug = dramaPath.split("/")[1];
    var taxWorks = await loadList({ cat: taxSlug, page: 1 });
    if (!Array.isArray(taxWorks)) taxWorks = [];
    var taxReal = taxWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty"; });
    return {
      id: CG_SITE + dramaPath,
      type: "detail",
      mediaType: "movie",
      title: CG_CAT_NAMES[taxSlug] || taxSlug,
      link: CG_SITE + dramaPath,
      description: "分类 · 共 " + taxReal.length + " 部作品",
      videoUrl: "",
      childItems: [],
      relatedItems: taxReal.length ? taxReal : taxWorks
    };
  }
  var dramaPath = cgDramaPathOf(link);
  if (!dramaPath) {
    return { id: String(link || ""), type: "url", title: "参数错误", link: String(link || "") };
  }
  try {
    var d = await cgFetchDetail(dramaPath);
    var img = cgProxyImg(d.cover);
    var episodes = d.episodes.map(function (ep) {
      return { name: ep.name, link: CG_SITE + ep.path };
    });
    // 2026-11-10 修“无法播放”：之前只返回 legacy episodes[]（播放页链接），没有
    // seasons/episodeItems/videoUrl，App 没有可播的集结构。按 PornHub 1.1.10 已验证
    // 的结构：详情时并发解析每集 m3u8，seasons + episodeItems 每集带 videoUrl +
    // customHeaders + playerType:"system"，顶层不放 videoUrl。
    var sEps = [];
    var items = [];
    var resolved = await Promise.all(d.episodes.map(function (ep) {
      return cgResolvePlay(ep.path).then(function (u) { return u || ""; }).catch(function () { return ""; });
    }));
    for (var i = 0; i < d.episodes.length; i++) {
      var ep = d.episodes[i];
      var m3u8 = resolved[i];
      if (!m3u8) continue;
      sEps.push({ title: ep.name, name: ep.name, videoUrl: m3u8, episodeNumber: i + 1, customHeaders: cgPlayHeaders() });
      items.push({ id: m3u8, type: "url", title: d.title + " " + ep.name, name: ep.name,
        mediaType: "movie", seasonNumber: 1, episodeNumber: i + 1, videoUrl: m3u8, link: m3u8,
        posterPath: img, coverUrl: img, customHeaders: cgPlayHeaders(), playerType: "system" });
    }
    var ret = {
      id: String(link || ""),
      type: "url",
      title: d.title,
      posterPath: img,
      coverUrl: img,
      backdropPath: img,
      playerType: "app",
      description: episodes.length ? "全" + episodes.length + "集" : "",
      episodes: episodes,
      seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }],
      episodeItems: items,
      childItems: items,
      link: String(link || "")
    };
    if (d.genres && d.genres.length) ret.genreItems = d.genres;
    return ret;
  } catch (e) {
    return { id: String(link || ""), type: "url", title: "加载失败", description: String((e && e.message) || e), link: String(link || "") };
  }
}

// 蜘蛛 resolvePlay：抓播放页，从 __NUXT_DATA__ 或页面正则里找 m3u8
async function cgResolvePlay(playPath) {
  var url = cgAbsUrl(playPath);
  var html = await cgFetchHtml(url);
  var arr = cgParseNuxtArr(html);
  if (arr) {
    for (var n = 0; n < arr.length; n++) {
      var v = arr[n];
      if (typeof v === "string" && v.indexOf(".m3u8") >= 0 && v.indexOf("http") === 0) {
        return v.replace(/\\u002[fF]/g, "/").replace(/\\\//g, "/");
      }
    }
  }
  var m = html.match(/["'](https?:\/\/[^"'\s<>\\]+\.m3u8[^"'\s<>\\]*)["']/i);
  if (m) return m[1].replace(/\\u002[fF]/g, "/").replace(/\\\//g, "/");
  return "";
}

function cgPlayHeaders() {
  return { "User-Agent": CG_UA, "Referer": CG_SITE + "/" };
}
var CG_RELAY = "https://f4-sess-acme-a76e1.vercel.app/api/hls?u=";
var cgDirectCache = {};
async function cgPickPlayUrl(url) {
  if (!/\.m3u8/i.test(url)) return url;
  var hm = String(url).match(/^https?:\/\/([^/]+)/i);
  var host = hm ? hm[1].toLowerCase() : "";
  var cached = cgDirectCache[host];
  var ok;
  if (cached && Date.now() - cached.ts < 600000) ok = cached.ok;
  else {
    ok = false;
    try {
      var headers = cgPlayHeaders(); headers["Range"] = "bytes=0-4095";
      var res = await Widget.http.get(url, { headers: headers, timeout: 5000 });
      var text = res && res.data != null ? String(res.data) : "";
      ok = (res.status === 200 || res.status === 206) && text.indexOf("#EXTM3U") >= 0;
      if (ok) {
        var segLine = text.split("\n").map(function (x) { return x.trim(); }).filter(function (x) { return x && x[0] !== "#"; })[0];
        if (segLine) {
          var segUrl = /^https?:\/\//i.test(segLine) ? segLine : new URL(segLine, url).href;
          var sh = cgPlayHeaders(); sh["Range"] = "bytes=0-1023";
          var sr = await Widget.http.get(segUrl, { headers: sh, timeout: 5000 });
          ok = sr.status === 200 || sr.status === 206;
        }
      }
    } catch (e) { ok = false; }
    cgDirectCache[host] = { ok: ok, ts: Date.now() };
  }
  return ok ? url : CG_RELAY + encodeURIComponent(url) + "&r=" + encodeURIComponent(CG_SITE + "/");
}

// 播放源解析（stream 模块）：
// - 传入单集播放页链接时只解析该集
// - 传入剧链接时逐集解析（连续 3 集失败就停，避免无谓请求）
async function loadResource(params) {
  params = params || {};
  var raw = String(params.link || params.url || params.id || "");
  try {
    if (/\.m3u8(\?|$)/i.test(raw)) {
      // 详情集行 id 即真实 m3u8：探直连/落中转后直接出行
      return [{ name: "播放", url: await cgPickPlayUrl(raw), playerType: "system", customHeaders: cgPlayHeaders() }];
    }
    if (raw.indexOf("/play/") >= 0) {
      var one = await cgResolvePlay(raw);
      if (!one) return [];
      return [{ name: "播放", url: await cgPickPlayUrl(one), playerType: "system", customHeaders: cgPlayHeaders() }];
    }
    var dramaPath = cgDramaPathOf(raw);
    if (!dramaPath) return [];
    var d = await cgFetchDetail(dramaPath);
    var out = [];
    var misses = 0;
    for (var i = 0; i < d.episodes.length; i++) {
      var ep = d.episodes[i];
      var url = await cgResolvePlay(ep.path);
      if (!url) {
        misses++;
        if (misses >= 3) break;
        continue;
      }
      misses = 0;
      out.push({
        name: ep.name,
        description: d.title,
        url: await cgPickPlayUrl(url),
        playerType: "system",
        customHeaders: cgPlayHeaders()
      });
    }
    return out;
  } catch (e) {
    return [];
  }
}
