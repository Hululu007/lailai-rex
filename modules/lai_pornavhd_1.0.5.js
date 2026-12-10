// PornAVHD for REX (lai_pornavhd v1.0.2)
// 2026-12-08 同步猫源修复：详情嵌页四家族（playerrecord embedorigin API / recordplay
// StreamHG 打包解包 / playrecord vidhigh AES-CBC 取流 / wishfast 直连打包解包），
// 真实档位分集，播放现铸；解析不出线路回空集，不再出原页集。分类加中国。

var SITE = "https://pornavhd.com";
var PLAYER_ORIGIN = "https://video.playerrecord.cfd";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["Onlyfans", "onlyfans"], ["Twitter", "twitter"], ["FC2 PPV", "fc2"], ["MyFans", "myfans"], ["中国", "chinese"]];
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
  version: "1.0.5",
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

// ---- 纯 JS AES-128-CBC（REX 沙箱无 crypto.subtle 保证，S-box 现生成）----
var _sbox = null, _invSbox = null;
function aesTables() {
  if (_sbox) return;
  var p = 1, q = 1;
  var sbox = new Array(256), inv = new Array(256);
  do {
    p = p ^ ((p << 1) & 255) ^ ((p & 128) ? 27 : 0);
    q ^= (q << 1) & 255; q ^= (q << 2) & 255; q ^= (q << 4) & 255; q &= 255;
    if (q & 128) q ^= 9;
    var x = q;
    var s = x;
    for (var i = 0; i < 4; i++) { x = ((x << 1) | (x >> 7)) & 255; s ^= x; }
    s = (s ^ 99) & 255;
    sbox[p] = s; inv[s] = p;
  } while (p !== 1);
  sbox[0] = 99; inv[99] = 0;
  _sbox = sbox; _invSbox = inv;
}
function aesKeyExpand(key) {
  aesTables();
  var w = new Array(176);
  var i, t0, t1, t2, t3, rcon = 1;
  for (i = 0; i < 16; i++) w[i] = key[i];
  for (i = 4; i < 44; i++) {
    t0 = w[(i - 1) * 4]; t1 = w[(i - 1) * 4 + 1]; t2 = w[(i - 1) * 4 + 2]; t3 = w[(i - 1) * 4 + 3];
    if (i % 4 === 0) {
      var tmp = t0;
      t0 = _sbox[t1] ^ rcon; t1 = _sbox[t2]; t2 = _sbox[t3]; t3 = _sbox[tmp];
      rcon = ((rcon << 1) ^ ((rcon & 128) ? 27 : 0)) & 255;
    }
    w[i * 4] = w[(i - 4) * 4] ^ t0; w[i * 4 + 1] = w[(i - 4) * 4 + 1] ^ t1;
    w[i * 4 + 2] = w[(i - 4) * 4 + 2] ^ t2; w[i * 4 + 3] = w[(i - 4) * 4 + 3] ^ t3;
  }
  return w;
}
function aesEncBlock(w, inp) {
  var s = new Array(16), i, r, c, x;
  for (i = 0; i < 16; i++) s[i] = inp[i] ^ w[i];
  for (r = 1; r <= 9; r++) {
    for (i = 0; i < 16; i++) s[i] = _sbox[s[i]];
    var t = [s[0], s[5], s[10], s[15], s[4], s[9], s[14], s[3], s[8], s[13], s[2], s[7], s[12], s[1], s[6], s[11]];
    s = t;
    for (c = 0; c < 4; c++) {
      var a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
      var m0 = (a0 << 1) & 255 ^ ((a0 & 128) ? 27 : 0);
      var m1 = (a1 << 1) & 255 ^ ((a1 & 128) ? 27 : 0);
      var m2 = (a2 << 1) & 255 ^ ((a2 & 128) ? 27 : 0);
      var m3 = (a3 << 1) & 255 ^ ((a3 & 128) ? 27 : 0);
      s[c * 4] = m0 ^ (m1 ^ a1) ^ a2 ^ a3;
      s[c * 4 + 1] = a0 ^ m1 ^ (m2 ^ a2) ^ a3;
      s[c * 4 + 2] = a0 ^ a1 ^ m2 ^ (m3 ^ a3);
      s[c * 4 + 3] = (m0 ^ a0) ^ a1 ^ a2 ^ m3;
    }
    for (i = 0; i < 16; i++) s[i] ^= w[r * 16 + i];
  }
  for (i = 0; i < 16; i++) s[i] = _sbox[s[i]];
  var t2 = [s[0], s[5], s[10], s[15], s[4], s[9], s[14], s[3], s[8], s[13], s[2], s[7], s[12], s[1], s[6], s[11]];
  for (i = 0; i < 16; i++) t2[i] ^= w[160 + i];
  return t2;
}
function aesDecBlock(w, inp) {
  var s = new Array(16), i, r, c;
  for (i = 0; i < 16; i++) s[i] = inp[i] ^ w[160 + i];
  for (r = 9; r >= 1; r--) {
    var t = [s[0], s[13], s[10], s[7], s[4], s[1], s[14], s[11], s[8], s[5], s[2], s[15], s[12], s[9], s[6], s[3]];
    s = t;
    for (i = 0; i < 16; i++) s[i] = _invSbox[s[i]];
    for (i = 0; i < 16; i++) s[i] ^= w[r * 16 + i];
    for (c = 0; c < 4; c++) {
      var a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
      function mul(a, b) { var r2 = 0; while (b) { if (b & 1) r2 ^= a; a = ((a << 1) ^ ((a & 128) ? 27 : 0)) & 255; b >>= 1; } return r2; }
      s[c * 4] = mul(a0, 14) ^ mul(a1, 11) ^ mul(a2, 13) ^ mul(a3, 9);
      s[c * 4 + 1] = mul(a0, 9) ^ mul(a1, 14) ^ mul(a2, 11) ^ mul(a3, 13);
      s[c * 4 + 2] = mul(a0, 13) ^ mul(a1, 9) ^ mul(a2, 14) ^ mul(a3, 11);
      s[c * 4 + 3] = mul(a0, 11) ^ mul(a1, 13) ^ mul(a2, 9) ^ mul(a3, 14);
    }
  }
  var t3 = [s[0], s[13], s[10], s[7], s[4], s[1], s[14], s[11], s[8], s[5], s[2], s[15], s[12], s[9], s[6], s[3]];
  for (i = 0; i < 16; i++) t3[i] = _invSbox[t3[i]] ^ w[i];
  return t3;
}
function hexToBytes(hex) {
  var out = [];
  for (var i = 0; i + 1 < hex.length; i += 2) out.push(parseInt(hex.substr(i, 2), 16));
  return out;
}
function bytesToHex(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length; i++) out += (bytes[i] < 16 ? "0" : "") + bytes[i].toString(16);
  return out;
}
function utf8Bytes(str) {
  var out = [];
  var s = String(str);
  for (var i = 0; i < s.length; i++) {
    var c = s.codePointAt(i);
    if (c > 65535) i++;
    if (c < 128) out.push(c);
    else if (c < 2048) { out.push(192 | (c >> 6), 128 | (c & 63)); }
    else if (c < 65536) { out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
    else { out.push(240 | (c >> 18), 128 | ((c >> 12) & 63), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
  }
  return out;
}
function bytesToUtf8(bytes) {
  var out = "";
  var i = 0;
  while (i < bytes.length) {
    var b = bytes[i];
    if (b < 128) { out += String.fromCharCode(b); i++; }
    else if (b >= 194 && b < 224) { out += String.fromCharCode(((b & 31) << 6) | (bytes[i + 1] & 63)); i += 2; }
    else if (b >= 224 && b < 240) { out += String.fromCharCode(((b & 15) << 12) | ((bytes[i + 1] & 63) << 6) | (bytes[i + 2] & 63)); i += 3; }
    else { var cp = ((b & 7) << 18) | ((bytes[i + 1] & 63) << 12) | ((bytes[i + 2] & 63) << 6) | (bytes[i + 3] & 63); out += String.fromCodePoint(cp); i += 4; }
  }
  return out;
}
var VH_KEY_CHARS = ["\u{1D54A}", "\u{1D53C}", "\u{1D56E}", "\u{1D681}", "\u{1D53C}", "\u{1D683}", "\u{1D4DA}", "\u{1D4D4}", "\u{1D4E8}", "\u{1D7D9}", "\u{1D7DA}", "\u{1D7DB}"];
var VH_SALT_CHARS = ["\u{1F510}", "\u{1F5DD}", "\u{1F511}", "\u{1F6AA}", "\u{1F6E1}", "\u{26A1}"];
function vhKey() {
  var e = "";
  for (var i = 0; i < VH_KEY_CHARS.length; i++) e += VH_KEY_CHARS[i].codePointAt(0).toString(16);
  e += Math.floor(Date.now() / 864e5).toString(16);
  return e.slice(0, 32).padEnd(32, "0");
}
function vhIV(extra) {
  var n = "";
  for (var i = 0; i < VH_SALT_CHARS.length; i++) n += VH_SALT_CHARS[i].codePointAt(0).toString(16);
  if (extra) n += bytesToHex(utf8Bytes(extra));
  return n.length > 32 ? n.slice(0, 32) : n.padEnd(32, "0");
}
function vhEncrypt(text, extra) {
  var w = aesKeyExpand(hexToBytes(vhKey()));
  var iv = hexToBytes(vhIV(extra));
  var data = utf8Bytes(text);
  var pad = 16 - (data.length % 16);
  for (var i = 0; i < pad; i++) data.push(pad);
  var out = [];
  var prev = iv;
  for (var b = 0; b < data.length; b += 16) {
    var block = [];
    for (var j = 0; j < 16; j++) block.push(data[b + j] ^ prev[j]);
    var enc = aesEncBlock(w, block);
    for (var k = 0; k < 16; k++) out.push(enc[k]);
    prev = enc;
  }
  return bytesToHex(out);
}
function vhDecrypt(hex, extra) {
  var w = aesKeyExpand(hexToBytes(vhKey()));
  var iv = hexToBytes(vhIV(extra));
  var data = hexToBytes(t(hex));
  var out = [];
  var prev = iv;
  for (var b = 0; b < data.length; b += 16) {
    var block = data.slice(b, b + 16);
    var dec = aesDecBlock(w, block);
    for (var j = 0; j < 16; j++) out.push(dec[j] ^ prev[j]);
    prev = block;
  }
  var pad = out[out.length - 1];
  if (pad > 0 && pad <= 16) out = out.slice(0, out.length - pad);
  return bytesToUtf8(out);
}

// ---- 嵌页四家族解析 ----
function collectEmbeds(html) {
  var out = [];
  var re = /<iframe[^>]*?\bsrc\s*=\s*"([^"]+)"/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var u = m[1];
    if (/whitetrafsa|nettrck/i.test(u)) continue;
    if (/playerrecord\.cfd\/e\/[A-Za-z0-9]+/i.test(u)) out.push({ family: "playerrecord", url: u });
    else if (/recordplay\.biz\/e\/[A-Za-z0-9]+/i.test(u)) out.push({ family: "recordplay", url: u });
    else if (/playrecord\.biz\/embed\/[A-Za-z0-9]+/i.test(u)) out.push({ family: "playrecord", url: u });
    else if (/wishfast\.top\/e\/[A-Za-z0-9]+/i.test(u)) out.push({ family: "wishfast", url: u });
  }
  return out;
}
function unpackPacker(src) {
  var m = String(src || "").match(/\}\('([\s\S]*?)',(\d+),(\d+),'([\s\S]*?)'\.split\('\|'\)/);
  if (!m) return "";
  var p = m[1];
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = m[4].split("|");
  var dict = {};
  while (c--) { if (k[c]) dict[c.toString(a)] = k[c]; }
  return p.replace(/\b\w+\b/g, function (w) { return dict[w] !== undefined ? dict[w] : w; });
}
function tierLabelWH(w, h) {
  if (!h) return "HLS";
  if (w && w < h) return w + "x" + h + "竖屏";
  return h ? h + "p" : "HLS";
}
async function fetchMasterVars(master, referer) {
  var mt = "";
  var legs = [master, DFETCH + encodeURIComponent(master)];
  for (var li = 0; li < legs.length; li++) {
    try {
      var mr = await Widget.http.get(legs[li], { headers: { "User-Agent": UA, Referer: referer || "" }, timeout: 8000 });
      var tx = bodyOf(mr);
      if (tx.indexOf("#EXTM3U") >= 0) { mt = tx; break; }
    } catch (e) { /* 下一腿 */ }
  }
  if (!mt) return null;
  if (mt.indexOf("#EXT-X-STREAM-INF") < 0) return { master: master, vars: [{ w: 0, h: 0, url: master }] };
  var vars = [];
  var ml = mt.split("\n");
  for (var i = 0; i < ml.length; i++) {
    if (ml[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    var rm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
    var uri = "";
    for (var j = i + 1; j < ml.length; j++) { var u = (ml[j] || "").trim(); if (u && u.charAt(0) !== "#") { uri = u; break; } }
    if (!uri) continue;
    vars.push({ w: rm ? parseInt(rm[1], 10) : 0, h: rm ? parseInt(rm[2], 10) : 0, url: new URL(uri, master).href });
  }
  return vars.length ? { master: master, vars: vars } : null;
}
function pickTiers(vars) {
  var sorted = vars.slice().sort(function (a, b) { return b.h - a.h; });
  var hi = sorted.filter(function (v) { return v.h >= 720; });
  return hi.length ? hi : sorted.slice(0, 1);
}
function spsHeight(buf) {
  try {
    var b = new Uint8Array(buf);
    var starts = [];
    for (var si = 0; si + 3 < b.length; si++) {
      if (si + 4 < b.length && b[si] === 0 && b[si + 1] === 0 && b[si + 2] === 0 && b[si + 3] === 1) { starts.push(si + 4); si += 3; }
      else if (b[si] === 0 && b[si + 1] === 0 && b[si + 2] === 1) { starts.push(si + 3); si += 2; }
    }
    var rbspList = [];
    for (var sj = 0; sj < starts.length; sj++) {
      var sp = starts[sj];
      if ((b[sp] & 31) !== 7) continue;
      var send = sj + 1 < starts.length ? starts[sj + 1] - 4 : Math.min(b.length, sp + 200);
      var rb = [];
      for (var sk = sp + 1; sk < send; sk++) {
        if (sk + 2 < send && b[sk] === 0 && b[sk + 1] === 0 && b[sk + 2] === 3) { rb.push(0, 0); sk += 2; } else rb.push(b[sk]);
      }
      if (rb.length > 3) rbspList.push(rb);
    }
    if (!rbspList.length) {
      for (var ai = 0; ai + 4 < b.length; ai++) {
        if (b[ai] === 0x61 && b[ai + 1] === 0x76 && b[ai + 2] === 0x63 && b[ai + 3] === 0x43) {
          var len = (b[ai + 9] << 8) | b[ai + 10];
          if (len > 0 && len < 200) {
            var rb2 = [];
            for (var ak = ai + 11; ak < ai + 11 + len && ak < b.length; ak++) {
              if (ak + 2 < b.length && b[ak] === 0 && b[ak + 1] === 0 && b[ak + 2] === 3) { rb2.push(0, 0); ak += 2; } else rb2.push(b[ak]);
            }
            if (rb2.length > 3) rbspList.push(rb2);
          }
          break;
        }
      }
    }
    for (var ri = 0; ri < rbspList.length; ri++) {
      var h = parseSpsHeight(new Uint8Array(rbspList[ri]));
      if (h) return h;
    }
    return 0;
  } catch (e) { return 0; }
}
function parseSpsHeight(rbsp) {
  try {
    if (!rbsp || rbsp.length < 4) return 0;
    var pos = 0;
    function bit() { var v = (rbsp[pos >> 3] >> (7 - (pos & 7))) & 1; pos++; return v; }
    function bits(n) { var v = 0; for (var i = 0; i < n; i++) v = (v << 1) | bit(); return v; }
    function ue() { var z = 0; while (z < 32 && !bit()) z++; return (1 << z) - 1 + bits(z); }
    function se() { var v = ue(); return (v & 1) ? (v + 1) >> 1 : -(v >> 1); }
    var profile = bits(8);
    if (!profile) return 0;
    bits(8); bits(8); ue();
    var chroma = 1, separate = 0;
    if ([100, 110, 122, 244, 44, 83, 86, 118, 128, 138, 139, 134, 135].indexOf(profile) >= 0) {
      chroma = ue();
      if (chroma === 3) separate = bit();
      ue(); ue(); bit();
      if (bit()) {
        var count = chroma !== 3 ? 8 : 12;
        for (var i = 0; i < count; i++) {
          if (bit()) {
            var size = i < 6 ? 16 : 64;
            var last = 8, next = 8;
            for (var j = 0; j < size; j++) { if (next) { var d = se(); next = (last + d + 256) % 256; } last = next || last; }
          }
        }
      }
    }
    ue();
    var pocType = ue();
    if (pocType === 0) ue();
    else if (pocType === 1) { bit(); se(); se(); var n = ue(); for (var k = 0; k < n; k++) se(); }
    ue(); bit();
    var wMbs = ue() + 1;
    var hMap = ue() + 1;
    var frameOnly = bit();
    if (!frameOnly) bit();
    bit();
    var cl = 0, cr = 0, ct = 0, cb = 0;
    if (bit()) { cl = ue(); cr = ue(); ct = ue(); cb = ue(); }
    var subW = chroma === 1 ? 2 : chroma === 2 ? 2 : 1;
    var subH = chroma === 1 ? 2 : 1;
    if (separate) { subW = 1; subH = 1; }
    var cropX = chroma === 0 ? 1 : subW;
    var cropY = chroma === 0 ? (2 - frameOnly) : subH * (2 - frameOnly);
    var h = (2 - frameOnly) * hMap * 16 - cropY * (ct + cb);
    return h >= 100 && h <= 4320 ? h : 0;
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
async function resolveRecordplay(embedUrl) {
  // 2026-12-11：嵌页只直连取——主单令牌含 asn=，绑取嵌页那次请求的出口；
  // 经 dfetch/jina 取嵌页会铸出绑中转 ASN 的毒令牌，手机拿去播必死。
  // 直连失败宁可无行，不回毒地址。
  var html = "";
  try { html = await fetchOnce(embedUrl, SITE + "/"); } catch (e) { html = ""; }
  if (!html || html.indexOf("split('|')") < 0) return null;
  var un = unpackPacker(html);
  var lm = un.match(/var links=(\{[\s\S]*?\});/);
  if (!lm) return null;
  var links = null;
  try { links = JSON.parse(lm[1]); } catch (e) { return null; }
  // 2026-12-11：hls2（真 .m3u8）在前——旧顺序先回 hls3 的 .txt 主单（死 host），
  // 播放器拿到就转圈。
  var order = ["hls2", "hls4", "hls3"];
  var firstMaster = "";
  for (var oi = 0; oi < order.length; oi++) {
    var raw = links[order[oi]];
    if (!raw) continue;
    var master = raw.indexOf("http") === 0 ? raw : "https://recordplay.biz" + raw;
    if (!firstMaster) firstMaster = master;
    var got = await fetchMasterVars(master, embedUrl);
    if (got) return { family: "recordplay", embedUrl: embedUrl, master: got.master, vars: got.vars };
  }
  // 2026-12-10：主单令牌绑 ASN/IP（t= 签名含 asn=），模块侧（中转出口轮换）
  // 探活恒 403，但令牌是设备直连嵌页现铸的、播放器同出口取主单大概率能通；
  // playerrecord/playrecord 同款：探不过照样回现铸主单，不回空线。
  if (firstMaster) return { family: "recordplay", embedUrl: embedUrl, master: firstMaster, vars: [{ w: 0, h: 0, url: firstMaster }] };
  return null;
}
// playerrecord：两段式 #so-play 取数（2026-12-10 新腿，旧 embedorigin API 已 404）。
// 嵌页 video.playerrecord.cfd/e/<code> 是 Next.js 应用：SSR 的 #so-play 元素含 JSON，
// 其中 data.ad 是 ad-gate token（hls/mp4 此时均空）；客户端再取
// /e/<code>?ad=<token>&ref=<详情页>，二次返回的 #so-play 即含真 hls 主单
// （s1.so279tk.cc 签名主单，约 4 小时有效；主单单视频变体 + 独立音频轨，播放交主单）。
// ad token 须现取现用（与嵌页同链取数）。
async function resolvePlayerrecord(embedUrl, durl) {
  var code = (embedUrl.match(/playerrecord\.cfd\/e\/([A-Za-z0-9]+)/i) || [])[1] || "";
  if (!code) return null;
  var eurl = PLAYER_ORIGIN + "/e/" + code;
  var fetchEmbed = async function (u) {
    var urls = [u, DFETCH + encodeURIComponent(u)];
    for (var li = 0; li < urls.length; li++) {
      try {
        var r = await Widget.http.get(urls[li], { headers: { "User-Agent": UA, Referer: durl || PLAYER_ORIGIN + "/" }, timeout: 20000 });
        var t = bodyOf(r);
        if (t && t.indexOf("so-play") >= 0) return t;
      } catch (e) { /* 下一腿 */ }
    }
    return "";
  };
  var soPlay = function (html) {
    var m = String(html || "").match(/id="so-play"[^>]*>([\s\S]*?)<\/\s*script/i) || String(html || "").match(/id="so-play"[^>]*>([^<]*)</i);
    if (!m) return null;
    try { return JSON.parse(m[1]); } catch (e) { return null; }
  };
  var html1 = await fetchEmbed(eurl);
  if (!html1) return null;
  var j1 = soPlay(html1);
  var d1 = (j1 && j1.data) || {};
  var hls = str(d1.hls) || "";
  var mp4 = str(d1.mp4) || "";
  if (!hls && !mp4) {
    var ad = str(d1.ad) || "";
    if (!ad) return null;
    var qp = ["ad=" + encodeURIComponent(ad)];
    if (durl) qp.push("ref=" + encodeURIComponent(durl));
    if (d1.rn) qp.push("rn=" + encodeURIComponent(d1.rn));
    if (d1.fb) qp.push("fb=" + encodeURIComponent(d1.fb));
    var html2 = await fetchEmbed(eurl + "?" + qp.join("&"));
    if (!html2) return null;
    var j2 = soPlay(html2);
    var d2 = (j2 && j2.data) || {};
    hls = str(d2.hls) || "";
    mp4 = str(d2.mp4) || "";
  }
  if (!hls && !mp4) return null;
  if (mp4 && !hls) return { family: "playerrecord", embedUrl: embedUrl, master: mp4, vars: [{ w: 0, h: 0, url: mp4 }], mp4: true };
  var got = await fetchMasterVars(hls, PLAYER_ORIGIN + "/");
  if (!got) return { family: "playerrecord", embedUrl: embedUrl, master: hls, vars: [{ w: 0, h: 0, url: hls }] };
  if (got.vars.length && !got.vars[0].h) got.vars[0].h = await probeSegHeight(got.vars[0].url);
  return { family: "playerrecord", embedUrl: embedUrl, master: got.master, vars: got.vars };
}
async function resolvePlayrecord(embedUrl) {
  var slug = "";
  try {
    var r = await Widget.http.get(embedUrl, { headers: { "User-Agent": UA, Referer: SITE + "/" }, timeout: 15000 });
    var hd = (r && r.headers) || {};
    var loc = String(hd.location || hd.Location || (r && r.url) || "");
    slug = (loc.match(/vidhigh-play\.com\/([A-Za-z0-9_-]+)/) || [])[1] || "";
    if (!slug) slug = (bodyOf(r).match(/vidhigh-play\.com\/([A-Za-z0-9_-]+)/) || [])[1] || "";
  } catch (e) { /* 落空 */ }
  if (!slug) return null;
  var host = "vidhigh-play.com";
  var master = "";
  try {
    var c = vhEncrypt(slug, host);
    var r2 = await Widget.http.get("https://vidhigh-play.com/api/stream/tracking?c=" + c, {
      headers: { "User-Agent": UA, Referer: "https://vidhigh-play.com/" + slug, Accept: "application/json, text/plain, */*" }, timeout: 15000
    });
    var hd2 = (r2 && r2.headers) || {};
    var xt = String(hd2["x-tracking"] || hd2["X-Tracking"] || "");
    if (!xt) return null;
    var j = JSON.parse(vhDecrypt(xt, host));
    master = t(j && j.stream && j.stream.hls);
  } catch (e) { return null; }
  if (!/^https?:\/\//i.test(master)) return null;
  var got = await fetchMasterVars(master, "https://vidhigh-play.com/" + slug);
  if (!got) return { family: "playrecord", embedUrl: embedUrl, master: master, vars: [{ w: 0, h: 0, url: master }] };
  return { family: "playrecord", embedUrl: embedUrl, master: got.master, vars: got.vars };
}
async function resolveWishfast(embedUrl) {
  var html = "";
  try { html = await fetchOnce(embedUrl, SITE + "/"); } catch (e) { html = ""; }
  if (!html || (html.indexOf("blocked") >= 0 && html.length < 600)) {
    try { html = await fetchOnce(DFETCH + encodeURIComponent(embedUrl), ""); } catch (e) { html = ""; }
  }
  if (!html) return null;
  var direct = (html.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/) || [])[0] || "";
  if (direct) {
    var got = await fetchMasterVars(direct, embedUrl);
    if (got) return { family: "wishfast", embedUrl: embedUrl, master: got.master, vars: got.vars };
    return { family: "wishfast", embedUrl: embedUrl, master: direct, vars: [{ w: 0, h: 0, url: direct }] };
  }
  var un = unpackPacker(html);
  var lm = un.match(/var links=(\{[\s\S]*?\});/);
  if (!lm) return null;
  var links = null;
  try { links = JSON.parse(lm[1]); } catch (e) { return null; }
  var order = ["hls2", "hls4", "hls3"];
  var firstMaster = "";
  for (var oi = 0; oi < order.length; oi++) {
    var raw = links[order[oi]];
    if (!raw) continue;
    var master = raw.indexOf("http") === 0 ? raw : "https://wishfast.top" + raw;
    if (!firstMaster) firstMaster = master;
    var got2 = await fetchMasterVars(master, embedUrl);
    if (got2) return { family: "wishfast", embedUrl: embedUrl, master: got2.master, vars: got2.vars };
  }
  // 同 recordplay：令牌绑铸造出口，模块侧探不过照样回现铸主单。
  if (firstMaster) return { family: "wishfast", embedUrl: embedUrl, master: firstMaster, vars: [{ w: 0, h: 0, url: firstMaster }] };
  return null;
}
async function resolveEmbed(emb, durl) {
  if (emb.family === "recordplay") return resolveRecordplay(emb.url);
  if (emb.family === "playerrecord") return resolvePlayerrecord(emb.url, durl);
  if (emb.family === "playrecord") return resolvePlayrecord(emb.url);
  if (emb.family === "wishfast") return resolveWishfast(emb.url);
  return null;
}
function familyReferer(res) {
  if (res.family === "playerrecord") return PLAYER_ORIGIN + "/";
  if (res.family === "playrecord") return "https://vidhigh-play.com/";
  return res.embedUrl;
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return h.indexOf("og:title") >= 0 ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "PornAVHD", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var name = clean((html.match(/og:title" content="([^"]+)"/i) || [])[1] || (html.match(/<title>([^<]+)/i) || [])[1] || "PornAVHD");
  var pic = absUrl((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var episodes = [];
  var embeds = collectEmbeds(html);
  for (var ei = 0; ei < embeds.length; ei++) {
    var res = null;
    try { res = await resolveEmbed(embeds[ei], durl); } catch (e) { res = null; }
    if (!res) continue;
    var tiers = pickTiers(res.vars);
    var ref = familyReferer(res);
    for (var ti = 0; ti < tiers.length; ti++) {
      var label = tierLabelWH(tiers[ti].w, tiers[ti].h);
      // playerrecord/playrecord 主单带独立音频轨，集地址交主单；recordplay/wishfast 交档位地址
      var url = (res.family === "playerrecord" || res.family === "playrecord" || res.mp4) ? res.master : tiers[ti].url;
      episodes.push({ id: durl + "@@" + label, type: "url", title: label, videoUrl: url, playerType: "system",
        customHeaders: { "User-Agent": UA, "Referer": ref } });
    }
    if (episodes.length) break;
  }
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
