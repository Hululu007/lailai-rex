// Javshujin for REX (lai_javshujin v1.0.0)
// 站点：https://javshujin.com（WordPress WPST/kingtube，JAV 全长高清）。
// 分类：/category/{censored|english-subtitle|reducing-mosaic}/，
// 分页 /page/N/；列表 <article> 块（标题在 a 的 title、封面 img data-src、
// 时长 duration）；详情页 base64 Rocket Lazy Load 脚本解出 videplay.us 嵌页
// （var defaultUrl = "https://x.videplay.us/v/{id}"）；嵌页 Dean Edwards 打包
// 解包后取 master 清单——模板 A：api.videplay.us/o/v-master.m3u8/<token>；
// 模板 B：let pox / let dp 经 EVP_BytesToKey + AES-256-CBC 解密得 master；
// master 按 RESOLUTION 分档出线（1080p/720p/480p/360p，有几档出几档，绝不编造）。
// 变体直链直接交给播放器；master 解不出时省略该集，绝不输出嵌页地址懒解析。
// 有番号接字幕芯（详情带番号即可，字幕由聚合模块处理）。
// 分类：reducing-mosaic（减码/LTX）必须保留；标签作筛选卡片。
// 注意：VM 直连 x.videplay.us 无响应（curl 52/000），嵌页解析链未在 VM 验通，
// 同型流程已在 javcc 2026-11-07 实测通过，须真机定性。
// 写法：照 lai_javtubs 1.0.5 的 REX 规矩（纯 function + 字符串拼接，
// 不用箭头函数/模板字面量/Buffer/setTimeout；Widget.http.get 取数）。
// base64/UTF-8/hex 与 MD5/AES-256 均为纯 JS 实现（REX 沙箱无 Buffer）。

WidgetMetadata = {
  id: "lai_javshujin",
  title: "Javshujin",
  description: "Javshujin（javshujin.com）：JAV 全长高清，最新/有碼/英字/減碼/女優/自慰/中出/巨乳/人妻/熟女/出軌/標籤/廠商 13 个分类，女優/標籤/廠商各自带筛选卡（女優默认波多野結衣），详情 videplay 解包直交多档 m3u8（1080p/720p/480p/360p 有几档出几档）",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  site: "https://javshujin.com",
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "有碼", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "category/censored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "英字", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "category/english-subtitle" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "減碼", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "category/reducing-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女優", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "actors" }, { name: "actor", title: "女優", type: "enumeration", value: "yui-hatano", enumOptions: [
      { title: "波多野結衣", value: "yui-hatano" },
      { title: "JULIA", value: "julia" },
      { title: "田中寧寧", value: "nene-tanaka" },
      { title: "蒼井空", value: "aoi-sora" },
      { title: "葉山小百合", value: "sayuri-hayama" },
      { title: "蘭華", value: "ranka" },
      { title: "河北彩花", value: "saika-kawakita" },
      { title: "涼森玲夢", value: "remu-suzumori" },
      { title: "二宮由美", value: "yumi-nijimura" },
      { title: "江波崎碧", value: "ao-ebisaki" },
      { title: "千葉由加", value: "yuka-chiba" },
      { title: "高橋聖子", value: "shoko-takahashi" },
      { title: "坂道美琉", value: "miru-sakamichi" },
      { title: "真木惠", value: "megumi-maki" },
      { title: "相澤南", value: "aizawa-minami" },
      { title: "雪村泉", value: "izuki-yukimura" },
      { title: "深田詠美", value: "fukada-eimi" },
      { title: "天海翼", value: "amami-tsubasa" },
      { title: "夢乃愛華", value: "yumeno-aika" }
    ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "自慰", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tag/masturbation" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tag/creampie" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tag/big-tits" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tag/married-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "熟女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tag/mature-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "出軌", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tag/cuckold" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "標籤", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "tags" }, { name: "tag", title: "標籤", type: "enumeration", value: "ltx-decensored", enumOptions: [
      { title: "LTX Decensored", value: "ltx-decensored" },
      { title: "減碼", value: "reducing-mosaic" },
      { title: "無碼", value: "uncensored" },
      { title: "巨乳", value: "big-tits" },
      { title: "大屁股", value: "huge-butt" },
      { title: "人妻", value: "married-woman" },
      { title: "角色扮演", value: "cosplay" },
      { title: "自慰", value: "masturbation" },
      { title: "中出", value: "creampie" },
      { title: "肛交", value: "anal" },
      { title: "女同", value: "lesbian" },
      { title: "POV", value: "pov" },
      { title: "VR", value: "vr" },
      { title: "辣妹", value: "gyaru" },
      { title: "運動服", value: "gym-clothes" },
      { title: "妓女", value: "prostitutes" },
      { title: "女學生", value: "school-girls" },
      { title: "苗條", value: "slender" },
      { title: "蕩婦", value: "slut" },
      { title: "三人行", value: "threesome-foursome" },
      { title: "乳交", value: "titty-fuck" },
      { title: "偷窺", value: "voyeur" },
      { title: "女僕", value: "waitress" },
      { title: "姐妹", value: "sister" },
      { title: "情趣用品", value: "sex-toys" },
      { title: "主觀", value: "subjectivity" },
      { title: "熟女", value: "mature-woman" },
      { title: "出軌", value: "cuckold" },
      { title: "顏射", value: "facials" },
      { title: "口交", value: "blowjob" },
      { title: "女上位", value: "cowgirl" },
      { title: "美臀", value: "beautiful-butt" },
      { title: "女大學生", value: "female-college-student" },
      { title: "潮吹", value: "squirting" },
      { title: "護士", value: "nurse" },
      { title: "絲襪", value: "pantyhose" },
      { title: "紀錄片", value: "documentary" },
      { title: "劇情", value: "drama" },
      { title: "美少女", value: "beautiful-girl" },
      { title: "秘書", value: "secretary" },
      { title: "女上司", value: "female-boss" },
      { title: "其他戀物", value: "other-fetishes" },
      { title: "硬核", value: "hardcore" }
    ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "廠商", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "studios" }, { name: "studio", title: "廠商", type: "enumeration", value: "attackers", enumOptions: [
      { title: "Madonna", value: "madonna" },
      { title: "Moodyz", value: "moodyz" },
      { title: "Attackers", value: "attackers" },
      { title: "Prestige", value: "prestige" },
      { title: "IdeaPocket", value: "idea-pocket" },
      { title: "Venus", value: "venus" },
      { title: "Fitch", value: "fitch" },
      { title: "Glory Quest", value: "glory-quest" },
      { title: "Center Village", value: "center-village" },
      { title: "DAS", value: "das" },
      { title: "Wanz Factory", value: "wanz-factory" },
      { title: "Planet Plus", value: "planet-plus" },
      { title: "Faleno", value: "faleno" },
      { title: "Kawaii", value: "kawaii" },
      { title: "TMA", value: "tma" },
      { title: "Go Go Zu", value: "go-go-zu" },
      { title: "Bibian", value: "bibian" },
      { title: "Kirakira", value: "kirakira" },
      { title: "Urakin", value: "urakin" }
    ] }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    {
      id: "loadResource",
      title: "Javshujin 播放源",
      description: "播放时实时解析播放地址",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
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

var BASE = "https://javshujin.com";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

function t(v) {
  return String(v == null ? "" : v).trim();
}

function decodeEntities(s) {
  var out = String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
  out = out.replace(/&#x([0-9a-fA-F]+);/g, function (a, h) {
    try { return String.fromCharCode(parseInt(h, 16)); } catch (e) { return a; }
  });
  out = out.replace(/&#(\d+);/g, function (a, d) {
    try { return String.fromCharCode(parseInt(d, 10)); } catch (e) { return a; }
  });
  return out;
}

function httpStatus(res) {
  if (!res) return 0;
  if (typeof res.statusCode === "number") return res.statusCode;
  if (typeof res.status === "number") return res.status;
  return 0;
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || BASE + "/"
  };
}

function playHeaders() {
  return { "User-Agent": UA, "Referer": BASE + "/" };
}

async function fetchText(url, referer) {
  try {
    var res = await Widget.http.get(url, { headers: pageHeaders(referer) });
    if (!res || res.data == null) return "";
    return String(res.data);
  } catch (e) {
    return "";
  }
}

async function fetchText200(url, referer) {
  try {
    var res = await Widget.http.get(url, { headers: pageHeaders(referer) });
    if (!res || httpStatus(res) !== 200 || res.data == null) return "";
    return String(res.data);
  } catch (e) {
    return "";
  }
}

function absUrl(u) {
  u = t(u);
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u;
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return BASE + u;
  return BASE + "/" + u;
}

// ---------- 纯 JS 编解码（REX 沙箱无 Buffer） ----------
var B64CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function b64ToBytes(s) {
  var clean = String(s || "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+\/=]/g, "");
  var out = [];
  var i = 0;
  while (i < clean.length) {
    var c1 = B64CHARS.indexOf(clean.charAt(i++));
    var c2 = B64CHARS.indexOf(clean.charAt(i++));
    var c3 = B64CHARS.indexOf(clean.charAt(i++));
    var c4 = B64CHARS.indexOf(clean.charAt(i++));
    if (c1 < 0 || c2 < 0) break;
    out.push(((c1 << 2) | (c2 >> 4)) & 255);
    if (c3 >= 0) out.push((((c2 & 15) << 4) | (c3 >> 2)) & 255);
    if (c4 >= 0) out.push((((c3 & 3) << 6) | c4) & 255);
  }
  return out;
}

function bytesToUtf8(bytes) {
  var out = "";
  var i = 0;
  while (i < bytes.length) {
    var c = bytes[i++];
    if (c < 128) {
      out += String.fromCharCode(c);
    } else if (c > 191 && c < 224) {
      var c2 = bytes[i++];
      out += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
    } else if (c > 223 && c < 240) {
      var c2b = bytes[i++];
      var c3 = bytes[i++];
      out += String.fromCharCode(((c & 15) << 12) | ((c2b & 63) << 6) | (c3 & 63));
    } else {
      var c2c = bytes[i++];
      var c3c = bytes[i++];
      var c4 = bytes[i++];
      var cp = ((c & 7) << 18) | ((c2c & 63) << 12) | ((c3c & 63) << 6) | (c4 & 63);
      cp -= 65536;
      out += String.fromCharCode(55296 + (cp >> 10), 56320 + (cp & 1023));
    }
  }
  return out;
}

function utf8ToBytes(str) {
  var out = [];
  var s = String(str || "");
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 128) {
      out.push(c);
    } else if (c < 2048) {
      out.push(192 | (c >> 6), 128 | (c & 63));
    } else if (c >= 55296 && c < 57344) {
      var c2 = s.charCodeAt(++i);
      var cp = ((c - 55296) << 10) + (c2 - 56320) + 65536;
      out.push(240 | (cp >> 18), 128 | ((cp >> 12) & 63), 128 | ((cp >> 6) & 63), 128 | (cp & 63));
    } else {
      out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
  }
  return out;
}

function hexToBytes(s) {
  var out = [];
  var h = String(s || "").replace(/[^0-9a-fA-F]/g, "");
  for (var i = 0; i + 1 < h.length; i += 2) {
    out.push(parseInt(h.substr(i, 2), 16));
  }
  return out;
}

function b64ToUtf8(s) {
  return bytesToUtf8(b64ToBytes(s));
}

// ---------- MD5（字节数组输入，纯 JS） ----------
function md5Bytes(input) {
  var msg = [];
  var inp = input || [];
  for (var q = 0; q < inp.length; q++) msg.push(inp[q]);
  var len = msg.length;
  var bitLen = len * 8;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  var lo = bitLen >>> 0;
  var hi = Math.floor(bitLen / 4294967296) >>> 0;
  msg.push(lo & 255, (lo >>> 8) & 255, (lo >>> 16) & 255, (lo >>> 24) & 255);
  msg.push(hi & 255, (hi >>> 8) & 255, (hi >>> 16) & 255, (hi >>> 24) & 255);
  var a0 = 0x67452301;
  var b0 = 0xefcdab89;
  var c0 = 0x98badcfe;
  var d0 = 0x10325476;
  var S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  var K = [];
  for (var i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
  for (var off = 0; off < msg.length; off += 64) {
    var M = [];
    for (var j = 0; j < 16; j++) M[j] = msg[off + j * 4] | (msg[off + j * 4 + 1] << 8) | (msg[off + j * 4 + 2] << 16) | (msg[off + j * 4 + 3] << 24);
    var A = a0;
    var B = b0;
    var C = c0;
    var D = d0;
    for (var r = 0; r < 64; r++) {
      var F;
      var g;
      if (r < 16) { F = (B & C) | (~B & D); g = r; }
      else if (r < 32) { F = (D & B) | (~D & C); g = (5 * r + 1) % 16; }
      else if (r < 48) { F = B ^ C ^ D; g = (3 * r + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * r) % 16; }
      var tmp = D;
      D = C;
      C = B;
      var sum = (A + F + K[r] + M[g]) | 0;
      B = (B + ((sum << S[r]) | (sum >>> (32 - S[r])))) | 0;
      A = tmp;
    }
    a0 = (a0 + A) | 0;
    b0 = (b0 + B) | 0;
    c0 = (c0 + C) | 0;
    d0 = (d0 + D) | 0;
  }
  var out = [];
  var vals = [a0, b0, c0, d0];
  for (var v = 0; v < 4; v++) {
    for (var b = 0; b < 4; b++) out.push((vals[v] >>> (b * 8)) & 255);
  }
  return out;
}

// ---------- AES-256-CBC 解密（纯 JS，Nk=8/Nr=14） ----------
var AES256 = (function () {
  function xt(a) { return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff; }
  function mul(a, b) {
    var r = 0;
    while (b) { if (b & 1) r ^= a; a = xt(a); b >>= 1; }
    return r & 0xff;
  }
  var SBOX = [];
  var INV = [];
  for (var a = 0; a < 256; a++) {
    var inv = 0;
    if (a) {
      for (var b = 1; b < 256; b++) { if (mul(a, b) === 1) { inv = b; break; } }
    }
    var x = inv;
    var s = x ^ ((x << 1 | x >> 7) & 255) ^ ((x << 2 | x >> 6) & 255) ^ ((x << 3 | x >> 5) & 255) ^ ((x << 4 | x >> 4) & 255) ^ 0x63;
    SBOX[a] = s & 0xff;
  }
  for (var i2 = 0; i2 < 256; i2++) INV[SBOX[i2]] = i2;
  function expandKey256(key) {
    var Nk = 8;
    var Nr = 14;
    var w = [];
    for (var i = 0; i < Nk; i++) w[i] = (key[i * 4] << 24) | (key[i * 4 + 1] << 16) | (key[i * 4 + 2] << 8) | key[i * 4 + 3];
    var rcon = 1;
    for (var k = Nk; k < 4 * (Nr + 1); k++) {
      var tt = w[k - 1];
      if (k % Nk === 0) {
        tt = ((tt << 8) | (tt >>> 24)) >>> 0;
        tt = ((SBOX[(tt >>> 24) & 255] << 24) | (SBOX[(tt >>> 16) & 255] << 16) | (SBOX[(tt >>> 8) & 255] << 8) | SBOX[tt & 255]) >>> 0;
        tt = (tt ^ (rcon << 24)) >>> 0;
        rcon = xt(rcon);
      } else if (k % Nk === 4) {
        tt = ((SBOX[(tt >>> 24) & 255] << 24) | (SBOX[(tt >>> 16) & 255] << 16) | (SBOX[(tt >>> 8) & 255] << 8) | SBOX[tt & 255]) >>> 0;
      }
      w[k] = (w[k - Nk] ^ tt) >>> 0;
    }
    return w;
  }
  function invShift(st) {
    var cols = [];
    for (var c = 0; c < 4; c++) cols[c] = [(st[c] >>> 24) & 255, (st[c] >>> 16) & 255, (st[c] >>> 8) & 255, st[c] & 255];
    var rows = [[], [], [], []];
    for (var cc = 0; cc < 4; cc++) for (var rr = 0; rr < 4; rr++) rows[rr][cc] = cols[cc][rr];
    for (var r2 = 0; r2 < 4; r2++) {
      var t2 = rows[r2].slice();
      for (var c2 = 0; c2 < 4; c2++) rows[r2][(c2 + r2) % 4] = t2[c2];
    }
    for (var c3 = 0; c3 < 4; c3++) for (var r3 = 0; r3 < 4; r3++) cols[c3][r3] = rows[r3][c3];
    var out = [];
    for (var c4 = 0; c4 < 4; c4++) out[c4] = ((cols[c4][0] << 24) | (cols[c4][1] << 16) | (cols[c4][2] << 8) | cols[c4][3]) >>> 0;
    return out;
  }
  function invSub(st) {
    var out = [];
    for (var c = 0; c < 4; c++) out[c] = ((INV[(st[c] >>> 24) & 255] << 24) | (INV[(st[c] >>> 16) & 255] << 16) | (INV[(st[c] >>> 8) & 255] << 8) | INV[st[c] & 255]) >>> 0;
    return out;
  }
  function invMix(st) {
    var out = [];
    for (var c = 0; c < 4; c++) {
      var b0 = (st[c] >>> 24) & 255;
      var b1 = (st[c] >>> 16) & 255;
      var b2 = (st[c] >>> 8) & 255;
      var b3 = st[c] & 255;
      out[c] = ((mul(b0, 14) ^ mul(b1, 11) ^ mul(b2, 13) ^ mul(b3, 9)) << 24 |
        (mul(b0, 9) ^ mul(b1, 14) ^ mul(b2, 11) ^ mul(b3, 13)) << 16 |
        (mul(b0, 13) ^ mul(b1, 9) ^ mul(b2, 14) ^ mul(b3, 11)) << 8 |
        (mul(b0, 11) ^ mul(b1, 13) ^ mul(b2, 9) ^ mul(b3, 14))) >>> 0;
    }
    return out;
  }
  function decBlock(w, s, Nr) {
    var st = [];
    for (var i = 0; i < 4; i++) st[i] = s[i] >>> 0;
    for (var round = Nr; round >= 1; round--) {
      for (var k = 0; k < 4; k++) st[k] = (st[k] ^ w[round * 4 + k]) >>> 0;
      if (round !== Nr) st = invMix(st);
      st = invShift(st);
      st = invSub(st);
    }
    for (var k2 = 0; k2 < 4; k2++) st[k2] = (st[k2] ^ w[k2]) >>> 0;
    return st;
  }
  function cbcDecrypt(keyBytes, ivBytes, dataBytes) {
    var w = expandKey256(keyBytes);
    var iv = [];
    for (var i = 0; i < 4; i++) iv[i] = ((ivBytes[i * 4] << 24) | (ivBytes[i * 4 + 1] << 16) | (ivBytes[i * 4 + 2] << 8) | ivBytes[i * 4 + 3]) >>> 0;
    var out = [];
    var prev = iv;
    for (var off = 0; off < dataBytes.length; off += 16) {
      var blk = [];
      for (var j = 0; j < 4; j++) blk[j] = ((dataBytes[off + j * 4] << 24) | (dataBytes[off + j * 4 + 1] << 16) | (dataBytes[off + j * 4 + 2] << 8) | dataBytes[off + j * 4 + 3]) >>> 0;
      var res = decBlock(w, blk, 14);
      res = [(res[0] ^ prev[0]) >>> 0, (res[1] ^ prev[1]) >>> 0, (res[2] ^ prev[2]) >>> 0, (res[3] ^ prev[3]) >>> 0];
      for (var j2 = 0; j2 < 4; j2++) out.push((res[j2] >>> 24) & 255, (res[j2] >>> 16) & 255, (res[j2] >>> 8) & 255, res[j2] & 255);
      prev = blk;
    }
    return out;
  }
  return { cbcDecrypt: cbcDecrypt };
})();

function evpBytesToKey(password, salt, total) {
  var pw = utf8ToBytes(String(password || ""));
  var sl = salt || [];
  var out = [];
  var prev = [];
  while (out.length < total) {
    var inp = prev.concat(pw, sl);
    prev = md5Bytes(inp);
    out = out.concat(prev);
  }
  return out.slice(0, total);
}

// ply 等价：pox/dp -> 真实 master 清单地址；失败返回 ''（绝不输出半截地址）
function decryptVideplayDp(pox, dp) {
  try {
    var parts = String(pox || "").split("+");
    if (parts.length < 3) return "";
    var pass = parts[1].slice(1);
    if (!pass) return "";
    var json = JSON.parse(b64ToUtf8(String(dp || "")));
    if (!json || !json.ct || !json.s) return "";
    var ct = b64ToBytes(json.ct);
    var salt = hexToBytes(json.s);
    if (!ct.length || ct.length % 16 !== 0 || salt.length !== 8) return "";
    var dk = evpBytesToKey(pass, salt, 48);
    var plain = AES256.cbcDecrypt(dk.slice(0, 32), dk.slice(32, 48), ct);
    var pad = plain[plain.length - 1];
    var cut = (pad >= 1 && pad <= 16) ? plain.slice(0, plain.length - pad) : plain;
    var text = bytesToUtf8(cut);
    var url = text;
    if (text.charAt(0) === '"') {
      try { url = JSON.parse(text); } catch (e) { url = text.replace(/^"|"$/g, "").replace(/\\\//g, "/"); }
    } else {
      url = text.replace(/\\\//g, "/");
    }
    if (!/^https?:\/\/[^"'\\\s<>]+\/v-master\.m3u8\/[A-Za-z0-9_\-\.%=]+/i.test(url)) return "";
    return url;
  } catch (e) {
    return "";
  }
}

// ---------- videplay 解析 ----------
function jsUnescapeSingle(s) {
  return String(s || "").replace(/\\(.)/g, function (m, c) {
    if (c === "n") return "\n";
    if (c === "r") return "\r";
    if (c === "t") return "\t";
    if (c === "u") return "u";
    return c;
  });
}

function encBase(n, a) {
  if (n < a) return "";
  return encBase(Math.floor(n / a), a) + (((n % a) > 35) ? String.fromCharCode((n % a) + 29) : (n % a).toString(36));
}

// Dean Edwards 打包解包（纯字符串替换，不用 eval）
function unpackDeanEdwards(html) {
  var m = String(html || "").match(/eval\(function\(p,a,c,k,e,d\)[\s\S]*?\}\s*\(\s*'((?:[^'\\]|\\.)*)'\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*'((?:[^'\\]|\\.)*)'\.split\('\|'\)/);
  if (!m) return "";
  var p = jsUnescapeSingle(m[1]);
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = jsUnescapeSingle(m[4]).split("|");
  var i = c;
  while (i--) {
    if (k[i]) {
      var word = k[i];
      p = p.replace(new RegExp("\\b" + encBase(i, a) + "\\b", "g"), function () { return word; });
    }
  }
  return p;
}

function extractEmbedUrl(html) {
  var bm = String(html || "").match(/data-rocketlazyloadscript='data:text\/javascript;base64,([^']+)'/);
  if (bm) {
    var js = b64ToUtf8(bm[1]);
    var um = js.match(/defaultUrl\s*=\s*"([^"]+)"/);
    if (um && /^https?:\/\//i.test(um[1])) return um[1];
  }
  var vm = String(html || "").match(/https:\/\/[a-z0-9.\-]*videplay\.us\/v\/[A-Za-z0-9]+/i);
  if (vm) return vm[0];
  var fm = String(html || "").match(/<iframe[^>]+src="([^"]+)"/i);
  if (fm && /^https?:\/\//i.test(fm[1])) return fm[1];
  return "";
}

// master 清单按 RESOLUTION 分档；单档只出一线，多档各出一线（绝不编造）
function parseMasterVariants(text) {
  var out = [];
  var seen = {};
  var re = /#EXT-X-STREAM-INF:[^\n]*RESOLUTION=(\d+)x(\d+)[^\n]*\n([^\n#][^\n]*)/g;
  var m;
  while ((m = re.exec(text)) !== null) {
    var h = parseInt(m[2], 10);
    var url = m[3].trim();
    if (!url || seen[url]) continue;
    seen[url] = true;
    var q = h >= 1080 ? "1080p" : h >= 720 ? "720p" : h >= 480 ? "480p" : h >= 360 ? "360p" : (h + "p");
    out.push({ name: q, url: url });
  }
  out.sort(function (a, b) { return parseInt(b.name, 10) - parseInt(a.name, 10); });
  return out;
}

// 嵌页 -> master 清单 -> 按 RESOLUTION 分档。直连变体清单；
// master 解不出或变体为空时返回 []（省略该集，绝不输出嵌页地址）。
async function resolveLines(embedUrl, durl) {
  var lines = [];
  try {
    var embedHtml = await fetchText(embedUrl, durl);
    if (!embedHtml) return lines;
    var unpacked = unpackDeanEdwards(embedHtml);
    var hay = unpacked || embedHtml;
    var master = "";
    var px = embedHtml.match(/(?:let|var)\s+pox\s*=\s*'([^']+)'/);
    var dp = embedHtml.match(/(?:let|var)\s+dp\s*=\s*'([^']+)'/);
    if (px && dp) master = decryptVideplayDp(px[1], dp[1]);
    if (!master) {
      var mm = hay.match(/https:\/\/api\.videplay\.us\/o\/v-master\.m3u8\/[A-Za-z0-9_\-\.%]+/i);
      if (mm) master = mm[0];
    }
    if (!master) return lines;
    var masterText = "";
    for (var attempt = 0; attempt < 2 && !masterText; attempt++) {
      masterText = await fetchText200(master, embedUrl);
      if (masterText && masterText.indexOf("#EXTM3U") < 0) masterText = "";
    }
    var variants = masterText ? parseMasterVariants(masterText) : [];
    if (!variants.length && masterText && masterText.indexOf("#EXTINF") >= 0) {
      lines.push({ name: "正片", url: master });
      return lines;
    }
    if (!variants.length) return lines;
    for (var i = 0; i < variants.length; i++) {
      var vu = variants[i].url;
      if (!/^https?:\/\//i.test(vu)) {
        try { vu = new URL(vu, master).href; } catch (e) { continue; }
      }
      lines.push({ name: variants[i].name, url: vu });
    }
  } catch (e) {}
  return lines;
}

// 列表：<article> 块（标题在 a 的 title 属性，封面在 img data-src，时长 duration）
function parseCards(html) {
  var items = [];
  if (!html) return items;
  var seen = {};
  var re = /<article[^>]*>([\s\S]*?)<\/article>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var blk = m[1];
    var lm = blk.match(/<a[^>]+href="https:\/\/javshujin\.com\/([^"\/\?#]+)\/([^"\/\?#]+)\/?"[^>]*title="([^"]*)"/i)
      || blk.match(/<a[^>]+href="https:\/\/javshujin\.com\/([^"\/\?#]+)\/([^"\/\?#]+)\/?"[^>]*>/i);
    if (!lm) continue;
    var slug = lm[1] + "/" + lm[2];
    if (seen[slug]) continue;
    seen[slug] = true;
    var title = lm[3] ? decodeEntities(lm[3]).trim() : "";
    if (!title) {
      var hm = blk.match(/<header[^>]*>([\s\S]{0,400}?)<\/header>/i);
      if (hm) title = decodeEntities(hm[1].replace(/<[^>]*>/g, " ")).trim();
    }
    if (!title || title.length < 2) continue;
    var pic = "";
    var im = blk.match(/<img[^>]+>/i);
    if (im) {
      var sm = im[0].match(/(?:data-src|data-original|src)\s*=\s*"([^"]+)"/i);
      if (sm && /^https?:\/\//i.test(sm[1]) && !/data:image/i.test(sm[1])) pic = sm[1];
    }
    var remarks = "";
    var dm = blk.match(/duration">[\s\S]{0,120}?(\d+:\d+(?::\d+)?)/i);
    if (dm) remarks = dm[1];
    items.push({
      id: BASE + "/" + slug + "/",
      type: "url",
      title: title,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: BASE + "/" + slug + "/",
      description: remarks,
      mediaType: "movie"
    });
    if (items.length >= 60) break;
  }
  return items;
}

function listUrl(path, sel, page) {
  var slug = String(path || "latest").replace(/^\/+/, "").replace(/\/+$/, "");
  var v = t(sel || "");
  var base;
  // 女優/標籤/廠商为独立顶级分类：选卡走对应归档，未选走默认卡
  if (slug === "actors") base = BASE + "/actor/" + (v || "yui-hatano") + "/";
  else if (slug === "tags") base = BASE + "/tag/" + (v || "ltx-decensored") + "/";
  else if (slug === "studios") base = BASE + "/studio/" + (v || "attackers") + "/";
  else if (slug === "latest") base = BASE + "/";
  else base = BASE + "/" + slug + "/";
  if (page > 1) return base + "page/" + page + "/";
  return base;
}

async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var path = String(params.path || params.cat || "latest");
  var sel = t(params.actor || params.tag || params.studio || "");
  try {
    var html = await fetchText(listUrl(path, sel, page));
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "载入失败: " + msg.slice(0, 50), description: msg }];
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
  var page = parseInt(params.page, 10) || 1;
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  try {
    var q = encodeURIComponent(wd);
    var url = BASE + "/?s=" + q + (page > 1 ? "&page=" + page : "");
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg }];
  }
}

function unwrapLink(arg) {
  if (arg == null) return "";
  if (typeof arg === "string") return arg;
  if (typeof arg === "object") {
    return arg.link || arg.url || arg.id || "";
  }
  return String(arg);
}

function durlOf(link) {
  var s = t(unwrapLink(link));
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.charAt(0) === "/") return BASE + s;
  return BASE + "/" + s;
}

async function loadDetail(link) {
  try {
    var durl = durlOf(link);
    var at0 = durl.indexOf("@@");
    if (at0 > 0) durl = durl.slice(0, at0);
    var html = await fetchText(durl);
    if (!html) {
      return { id: durl, type: "url", title: "加载失败", description: "详情页拉取失败", link: durl };
    }
    var name = "";
    var tm = html.match(/<meta property="og:title" content="([^"]*)"/);
    if (tm) name = decodeEntities(tm[1]).trim();
    if (!name) {
      var tt = html.match(/<title>([^<]*)<\/title>/);
      name = tt ? decodeEntities(tt[1]).trim() : durl;
    }
    var pic = "";
    var pm = html.match(/<meta property="og:image" content="([^"]*)"/);
    if (pm) pic = absUrl(pm[1]);
    var desc = "";
    var dm = html.match(/<meta property="og:description" content="([^"]*)"/);
    if (dm) desc = decodeEntities(dm[1]).trim();
    var embedUrl = extractEmbedUrl(html);
    var lines = [];
    if (embedUrl) lines = await resolveLines(embedUrl, durl);
    var sEps = [];
    var items = [];
    for (var i = 0; i < lines.length; i++) {
      var lab = lines[i].name;
      var u = lines[i].url;
      sEps.push({ title: lab, videoUrl: u, episodeNumber: i + 1 });
      items.push({ id: durl + "@@" + lab, type: "url", title: name + " " + lab, name: lab, mediaType: "movie", seasonNumber: 1, episodeNumber: i + 1, videoUrl: u, link: durl, posterPath: pic, coverUrl: pic, playerType: "system" });
    }
    if (!items.length) {
      // master 解不出：站内嗅探回落（videoUrl 为详情页，app 行），绝不留空集、
      // 绝不把嵌页地址当可播集交出去（嵌页是 HTML 播放器页，不是视频流）。
      sEps.push({ title: "站内播放", videoUrl: durl, episodeNumber: 1 });
      items.push({ id: durl, type: "url", title: name + " 站内播放", name: "站内播放", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, videoUrl: durl, link: durl, posterPath: pic, coverUrl: pic, playerType: "app" });
    }
    return {
      id: durl,
      type: "detail",
      title: name,
      link: durl,
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      description: desc,
      customHeaders: playHeaders(),
      episodes: [{ name: "播放", id: durl, link: durl }],
      seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }],
      episodeItems: items
    };
  } catch (e) {
    return { id: String(unwrapLink(link) || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// 播放源解析（stream 模块，回落用）：点播时新鲜重解，取不到档位时给
// 站内嗅探行；全程 try/catch，永不抛错、永不回 []。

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
    var exact = [];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["javshujin.com"];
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
  params = params || {};
  var durl = "";
  try {
    var raw = "";
    if (params && typeof params.id === "string" && params.id.indexOf("@@") >= 0) {
      raw = params.id;
    } else {
      raw = unwrapLink(params);
    }
    var want = "";
    durl = durlOf(raw);
    var at = durl.indexOf("@@");
    if (at > 0) { want = durl.slice(at + 2); durl = durl.slice(0, at); }
    var html = await fetchText(durl);
    var embedUrl = extractEmbedUrl(html);
    var lines = [];
    if (embedUrl) lines = await resolveLines(embedUrl, durl);
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      if (want && lines[i].name !== want) continue;
      out.push({ name: lines[i].name, url: lines[i].url, playerType: "system", customHeaders: playHeaders() });
    }
    if (out.length) return out;
    if (lines.length) return [{ name: lines[0].name, url: lines[0].url, playerType: "system", customHeaders: playHeaders() }];
    return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
  } catch (e) {
    if (durl) return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: playHeaders() }];
    return [];
  }
}
