// v1.0.5：AVDB 样式详情：名字去掉括号内译名（如 Ria Yamate (山手梨愛) -> Ria Yamate）；genreItems 补 link；点按直接取 /model/ 与 /category/ 页（均已对真站页实测：演员页 12 条全是本人作品、分类页 24 条、与演员页 0 重叠）；补 loadList peopleId/genreId 与 loadDetail 裸名派发（演员页优先、再分类、再搜索）；详情页无相关栏，relatedItems 留空不编造
// v1.0.4：AVDB 样式详情：peoples/genreItems + 点按路由
// JavPlayer for REX (lai_javplayer v1.0.2)
// v1.0.1（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
// 移植自 mira-cat 蜘蛛 py_javplayer.js（只读蓝图），后端 https://javplayer.org（与 javct 同模板 family）。
// 列表：卡片 <a href="/v/{slug}" class="card__play">，封面取锚点前 900 字内最后一个 <img> 的 data-src
//   （src 是 default-cover.jpg 占位，真实封面 cdn001/cdn002.imggle.net）；标题按 card__title 顺序补，番号按顺序补。
// 分页：24 条/页。/new-releases 与 /search/<kw> 用干净分页 /pg-N；
//   /censored、/subtitle、/category/<slug> 用带 hash 分页 /<path>-<hash>/pg-N，hash 现取现解析，轮换时刷新一次重试。
// 详情：/v/{slug}；服务器按钮 switch-source（F4/DD/US，VIP 按钮绝不碰），data-source=filmId，data-id=episode；
//   页内 window.__pt/__pk；POST /ajax/player（body episode/filmId/pt，头 X-Requested-With），
//   返回 player_enc（xor 解密，密钥 __pk，纯字符串运算）或 player（iframe）；嵌页按 host 分流到已部署的
//   sextb-hls Worker（f4scdn/f4jav 走 /f4，其余走 /v）。站方给的是服务器选择，不是分辨率档，不编造清晰度。
// 取数：先走蜘蛛原文的 site-fetch Worker（https://site-fetch.li768435813.workers.dev，allowlist 含 javplayer.org，
//   地址原样沿用、未新造、未改 allowlist），再走 jina，最后直连；首个拿到真实 HTML 的胜出。
//   站方有 WAF（VM 直连 403）：模块先 GET 首页暖会话；App 端 req 能否过墙、cookie 是否跨请求保持、
//   /ajax/player 实况、DD/US 嵌页 host、正片 master 档位，均待真机验。
// 关键词分类 kw_jianma（番号 -rm 后缀）与 kw_zhifu（制服关键词）沿用猫源机理：扫 /new-releases 底页、
//   只用卡片自带标题+番号匹配（不逐卡抓详情），上限 8 页。
// 字幕：猫源有字幕聚合线，但其 6 秒预算依赖计时器，REX 沙箱禁计时器，无法照搬；本模块暂不接字幕线，见遗留风险。

WidgetMetadata = {
  id: "lai_javplayer",
  title: "JavPlayer",
  description: "JavPlayer（javplayer.org）：最新/减码/巨乳等分类，详情 POST 取线走 site-fetch 与已部署 sextb-hls Worker",
  author: "lai",
  version: "1.0.14",
  requiredVersion: "0.0.1",
  site: "https://javplayer.org",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [ { name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" } ] },
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/new-releases" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "减码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "kw_jianma" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/big-tits" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/big-asses" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/married-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "制服", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "kw_zhifu" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/creampie" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/amateur" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "字幕", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/subtitle" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/censored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "肛交", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/anal" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "AV偶像", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/av-idol" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "美少女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/beautiful-girl" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "美穴", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/beautiful-pussy" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "口交", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/blowjob" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "捆绑", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/bondage" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "多人颜射", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/bukkake" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "出轨人妻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/cheating-wife" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "角色扮演", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/cosplay" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "射精", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/cumshot" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "深喉", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/deep-throat" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "后入", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/doggy-style" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "剧情", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/drama" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "颜射", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/facials" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "明星女优", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/featured-actress" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女上司", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/female-boss" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "恋足", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/foot-fetish" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "手淫", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/handjob" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨根", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/huge-dick-large-dick" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "爆乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/huge-tits" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "偶像明星", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/idol--celebrity" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "乱伦", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/incest" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无修正", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/jav-uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女同", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/lesbian" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "内衣", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/lingerie" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "按摩", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/massage" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "成熟女性", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/mature-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "熟妇", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/milf" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "美乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/nice-tits" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "OL", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/office-lady" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "群交", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/orgy" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "野外", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/outdoor" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "妓女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/prostitutes" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "强奸", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/rape" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "校园女生", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/school-girls" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "情趣用品", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/sex-toys" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "羞耻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/shame" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妖", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/shemale" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "苗条", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/slender" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "潮吹", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/squirting" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "继亲", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/stepfamily" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "继母", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/stepmom" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "高个女孩", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/tall-girl" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "3P4P", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/threesome--foursome" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "各行各业", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/various-worker" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "偷窥", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/voyeur" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "排尿", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/urination" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "虐待", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/abuse" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "薄码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/reducing-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "自慰", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/masturbation" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "绿帽", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/cuckold" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "痴女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/slut" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "英文字幕", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/category/english-subtitle" }, { name: "page", title: "页码", type: "page", value: "1" } ] }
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

var HOST = "https://javplayer.org";
var WORKER = "https://sextb-hls.li768435813.workers.dev";
var SITE_FETCH = "https://site-fetch.li768435813.workers.dev";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1";
var B64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function t(v) {
  return String(v == null ? "" : v).trim();
}

function cleanText(s) {
  return t(t(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); })
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " "));
}

function firstMatch(text, re, idx) {
  var m = String(text || "").match(re);
  return m ? t(m[idx || 1] || "") : "";
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || HOST + "/"
  };
}

function looksRealHtml(s) {
  return !!s && s.length > 2000 && !/Your request was blocked|Just a moment|Checking your browser|Attention Required|cf-challenge/i.test(s);
}

async function httpGetText(url, headers) {
  var res = await Widget.http.get(url, { headers: headers, timeout: 15000 });
  return res && res.data != null ? String(res.data) : "";
}

// 取页三腿竞速：site-fetch / jina / 直连，首个真 HTML 立即胜出（不等慢腿）；
// 全部落空或 25 秒到时回 ""。拦截页不算真 HTML。
async function getText(url, referer) {
  var headers = pageHeaders(referer);
  var legs = [
    httpGetText(SITE_FETCH + "/?u=" + encodeURIComponent(url), headers),
    httpGetText("https://r.jina.ai/" + url, {
      "User-Agent": UA,
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Referer": referer || HOST + "/",
      "x-respond-with": "html"
    }),
    httpGetText(url, headers)
  ];
  var first = await raceOnce();
  if (first) return first;
  await new Promise(function (r) { if (typeof setTimeout === "function") setTimeout(r, 1200); else r(); });
  return await raceOnce();
  async function raceOnce() {
  return await new Promise(function (resolve) {
    var done = false;
    var pending = legs.length;
    function finish(v) { if (!done) { done = true; resolve(v); } }
    legs.forEach(function (p) {
      Promise.resolve(p).then(function (v) {
        if (looksRealHtml(v)) finish(v);
        else if (--pending === 0) finish("");
      }).catch(function () {
        if (--pending === 0) finish("");
      });
    });
    if (typeof setTimeout === "function") {
      setTimeout(function () { finish(""); }, 15000);
    }
  });
  }
}

async function warmSession() { /* 会话配对已由 f4-sess 承担，暖会话不再需要 */ }

// 纯字符串 base64 解码，返回 latin1 字符串（每个字符即一个字节）
function b64ToLatin1(s) {
  s = String(s || "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+\/=]/g, "");
  while (s.length % 4) s += "=";
  var out = "";
  for (var i = 0; i < s.length; i += 4) {
    var c0 = B64_ALPHABET.indexOf(s.charAt(i));
    var c1 = B64_ALPHABET.indexOf(s.charAt(i + 1));
    var c2 = B64_ALPHABET.indexOf(s.charAt(i + 2));
    var c3 = B64_ALPHABET.indexOf(s.charAt(i + 3));
    if (c0 < 0 || c1 < 0) break;
    out += String.fromCharCode((c0 << 2) | (c1 >> 4));
    if (c2 >= 0) out += String.fromCharCode(((c1 & 15) << 4) | (c2 >> 2));
    if (c3 >= 0) out += String.fromCharCode(((c2 & 3) << 6) | c3);
  }
  return out;
}

// latin1 字节串按 UTF-8 解码（手工实现，不依赖运行环境解码接口）
function latin1ToUtf8(s) {
  var out = "";
  var i = 0;
  while (i < s.length) {
    var c = s.charCodeAt(i);
    i++;
    if (c < 128) {
      out += String.fromCharCode(c);
    } else if ((c & 224) === 192 && i < s.length) {
      var c2 = s.charCodeAt(i);
      i++;
      out += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
    } else if ((c & 240) === 224 && i + 1 < s.length) {
      var d2 = s.charCodeAt(i);
      var d3 = s.charCodeAt(i + 1);
      i += 2;
      out += String.fromCharCode(((c & 15) << 12) | ((d2 & 63) << 6) | (d3 & 63));
    } else if ((c & 248) === 240 && i + 2 < s.length) {
      var e2 = s.charCodeAt(i);
      var e3 = s.charCodeAt(i + 1);
      var e4 = s.charCodeAt(i + 2);
      i += 3;
      var cp = ((c & 7) << 18) | ((e2 & 63) << 12) | ((e3 & 63) << 6) | (e4 & 63);
      cp -= 65536;
      out += String.fromCharCode(55296 + (cp >> 10), 56320 + (cp & 1023));
    } else {
      out += String.fromCharCode(c);
    }
  }
  return out;
}

function xorDecrypt(enc, key) {
  if (!enc) return "";
  var decoded = b64ToLatin1(enc);
  if (!key) return latin1ToUtf8(decoded);
  var out = "";
  for (var i = 0; i < decoded.length; i++) {
    out += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  }
  return latin1ToUtf8(out);
}

function isF4Host(host) {
  return /f4scdn\.com|f4jav\.xyz|f4splay\.vip/i.test(host || "");
}

function hostOf(url) {
  var m = String(url || "").match(/^https?:\/\/([^\/]+)/i);
  return m ? m[1] : "";
}

function workerUrl(embed, durl) {
  var host = hostOf(embed);
  var path = isF4Host(host) ? "/f4" : "/v";
  return WORKER + path + "?u=" + encodeURIComponent(embed) + "&r=" + encodeURIComponent(durl);
}

function parseCards(html) {
  var items = [];
  var seen = {};
  var re = /<a[^>]*href="(https:\/\/javplayer\.org\/v\/[a-z0-9\-]+|\/v\/[a-z0-9\-]+)"[^>]*class="[^"]*card__play[^"]*"[^>]*>([\s\S]{0,1500}?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var href = m[1];
    if (href.indexOf("http") !== 0) href = HOST + href;
    if (seen[href]) continue;
    seen[href] = 1;
    var pic = "";
    var before = html.slice(Math.max(0, m.index - 900), m.index);
    var imgRe = /<img[^>]*>/gi;
    var lastImg = null;
    var im;
    while ((im = imgRe.exec(before))) lastImg = im[0];
    if (lastImg) {
      var dm = lastImg.match(/data-src="([^"]+)"/i);
      var sm = lastImg.match(/src="([^"]+)"/i);
      var cand = (dm && dm[1]) || (sm && sm[1]) || "";
      if (cand && !/default-cover/i.test(cand) && cand.indexOf("data:image") !== 0) {
        pic = /^https?:\/\//i.test(cand) ? cand : HOST + (cand.charAt(0) === "/" ? cand : "/" + cand);
      }
    }
    items.push({
      id: href,
      type: "url",
      title: "",
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: href,
      description: "",
      mediaType: "movie"
    });
    if (items.length >= 60) break;
  }
  var titles = [];
  var titleRe = /class="[^"]*card__title[^"]*"[^>]*>([\s\S]{0,500}?)<\/[^>]+>/gi;
  var tm;
  while ((tm = titleRe.exec(html))) titles.push(cleanText(tm[1]));
  var codes = [];
  var codeRe = /<a[^>]*href="https:\/\/javplayer\.org\/v\/[a-z0-9\-]+"[^>]*>([A-Z0-9\-]{4,})<\/a>/gi;
  var cm;
  while ((cm = codeRe.exec(html))) codes.push(cm[1]);
  var out = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (titles[i]) it.title = titles[i];
    if (codes[i]) it.description = codes[i];
    if (!it.title) {
      var slug = (it.id.match(/\/v\/([a-z0-9\-]+)/i) || [])[1] || "";
      it.title = slug ? slug.toUpperCase() : "JavPlayer";
      if (!it.description && slug) it.description = slug.toUpperCase();
    }
    if (it.title && it.title.length >= 2) out.push(it);
  }
  return out;
}

function listOrMsg(html, url) {
  if (!html) return [{ id: "empty", type: "url", title: "空页面" }];
  var list = parseCards(html);
  return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容", description: "URL: " + url }];
}

function escRe(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractPgBase(html, path) {
  var re1 = new RegExp('href="(https://javplayer\\.org' + escRe(path) + '-[A-Za-z0-9]+)/pg-2"');
  var m1 = html.match(re1);
  if (m1) return m1[1] + "/pg-";
  var re2 = new RegExp('action="(' + escRe(path) + '-[A-Za-z0-9]+)/"');
  var m2 = html.match(re2);
  if (m2) return HOST + m2[1] + "/pg-";
  return "";
}

var PGBASE = {};

function isCleanPath(path) {
  if (path === "/new-releases") return true;
  if (path.indexOf("/search/") === 0) return true;
  return false;
}

async function fetchList(path, page) {
  if (isCleanPath(path)) {
    var url = HOST + path + (page > 1 ? "/pg-" + page : "");
    var html = await getText(url, HOST + "/");
    var list = parseCards(html);
    return { list: list, more: list.length >= 24 };
  }
  var base = PGBASE[path];
  if (page === 1 || !base) {
    var html1 = await getText(HOST + path, HOST + "/");
    var list1 = parseCards(html1);
    var nb = extractPgBase(html1, path);
    if (nb) PGBASE[path] = nb;
    if (page === 1) return { list: list1, more: list1.length >= 24 };
    if (!nb) return { list: [], more: false };
    base = nb;
  }
  var html = await getText(base + page, HOST + "/");
  var list = parseCards(html);
  if (!list.length) {
    var html2 = await getText(HOST + path, HOST + "/");
    var nb2 = extractPgBase(html2, path);
    if (nb2 && nb2 !== base) {
      PGBASE[path] = nb2;
      html = await getText(nb2 + page, HOST + "/");
      list = parseCards(html);
    }
  }
  return { list: list, more: list.length >= 24 };
}

var KW = [
  { id: "kw_jianma", re: /-rm$/i },
  { id: "kw_zhifu", re: /制服|セーラー|女子校生|女子○生|女教師|ブレザー|学園/ }
];
var KWALL = {};
var NEWREL = {};

async function kwItems(kw, page, size) {
  var st = KWALL[kw.id];
  if (!st) { st = { items: [], seen: {}, page: 0, done: false }; KWALL[kw.id] = st; }
  var need = page * size;
  while (st.items.length < need && !st.done) {
    var bp = st.page + 1;
    if (bp > 8) { st.done = true; break; }
    var cards = NEWREL[bp];
    if (!cards) {
      var html = await getText(HOST + "/new-releases" + (bp > 1 ? "/pg-" + bp : ""), HOST + "/");
      cards = parseCards(html);
      NEWREL[bp] = cards;
    }
    st.page = bp;
    if (!cards.length) { st.done = true; break; }
    for (var i = 0; i < cards.length; i++) {
      var it = cards[i];
      if (st.seen[it.id]) continue;
      var txt = (it.title || "") + " " + (it.description || "");
      if (!kw.re.test(txt)) continue;
      st.seen[it.id] = 1;
      st.items.push(it);
    }
    if (cards.length < 24) st.done = true;
  }
  var from = (page - 1) * size;
  return st.items.slice(from, from + size);
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  if (taxId && (TAX_ACTRESS_RE.test(taxId) || TAX_GENRE_RE.test(taxId))) {
    try { var td = await taxRoute(taxId); return td.relatedItems || []; } catch (e) { return []; }
  }
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var cat = String(params.path || params.cat || "/new-releases");
  try {
    await warmSession();
    if (cat.indexOf("kw_") === 0) {
      var kw = null;
      for (var i = 0; i < KW.length; i++) {
        if (KW[i].id === cat) { kw = KW[i]; break; }
      }
      if (!kw) return [{ id: "empty", type: "url", title: "没有找到相关内容" }];
      return kwItems(kw, page, 24);
    }
    var path = cat.charAt(0) === "/" ? cat : "/" + cat;
    var r = await fetchList(path, page);
    return r.list.length ? r.list : [{ id: "empty", type: "url", title: "没有找到相关内容", description: "URL: " + HOST + path }];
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

function slugify(wd) {
  return String(wd || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

async function search(params) {
  params = params || {};
  var wd = pickKeyword(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var slug = slugify(wd);
  if (!slug) return [{ id: "tip", type: "url", title: "该关键词无对应站内 slug，换英文或番号再搜" }];
  try {
    await warmSession();
    var r = await fetchList("/search/" + slug, page);
    return r.list.length ? r.list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "搜索失败: " + msg.slice(0, 50), description: msg }];
  }
}

function originOf(url) {
  var m = String(url || "").match(/^(https?:\/\/[^\/]+)/i);
  return m ? m[1] : "";
}

async function httpPostJson(url, bodyText, headers) {
  try {
    if (typeof Widget.http.post !== "function") return null;
    var res = await Widget.http.post(url, bodyText, { headers: headers });
    var raw = res && res.data != null ? res.data : res;
    if (raw == null) return null;
    if (typeof raw === "string") {
      try { return JSON.parse(raw); } catch (e) { return null; }
    }
    return raw;
  } catch (e) {
    return null;
  }
}

// 会话配对解析：详情+ajax 必须同出口同会话（pt 绑 session，跨腿必死 E_XHR/E_TOK）。
// f4-sess（Vercel）在服务端完成配对回嵌页；失败再走旧 ajax 腿。
var SESS_URL = "https://f4-sess-acme-a76e1.vercel.app/api/sess";
// f4-sess META：只取按钮名单+标题+封面（详情 HTML 三腿全灭时的兜底）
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

// master 变体解析：有几档出几档（只读 RESOLUTION 实测，绝不编造）
function variantsOfMaster(text, masterUrl) {
  var out = [];
  var lines = String(text || "").split(/\r?\n/);
  for (var i = 0; i < lines.length; i++) {
    var s = t(lines[i]);
    if (s.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
    var rm = s.match(/RESOLUTION=(\d+)x(\d+)/i);
    var h = rm ? parseInt(rm[2], 10) : 0;
    var url = "";
    for (var j = i + 1; j < lines.length && j <= i + 2; j++) {
      var u = t(lines[j]);
      if (u && u.charAt(0) !== "#") { url = u; break; }
    }
    if (url) out.push({ h: h, url: resolveAbs(url, masterUrl) });
  }
  out.sort(function (a, b) { return b.h - a.h; });
  return out;
}

function isDoodHost(host) {
  return /playmogo\.com|doodstream|dood\.|d000d|doodapi/i.test(host || "");
}

// 手动跟跳 + cookie jar（真机 Widget.http 不自动跟 301/302，playmogo 嵌页会跳转/下 cookie）
async function httpGetFollow(url, headers, timeoutMs) {
  var cur = url;
  var cookie = "";
  for (var hop = 0; hop < 5; hop++) {
    var hd = {};
    for (var k in headers) hd[k] = headers[k];
    if (cookie) hd["Cookie"] = cookie;
    var res = await Widget.http.get(cur, { headers: hd, timeout: timeoutMs || 20000 });
    if (!res) return { status: 0, data: "", finalUrl: cur };
    var rh = res.headers || {};
    var sc = rh["set-cookie"] || rh["Set-Cookie"] || "";
    if (sc) {
      var parts = (Array.isArray(sc) ? sc : [sc]).map(function (x) { return String(x).split(";")[0]; }).filter(Boolean);
      if (parts.length) cookie = parts.join("; ");
    }
    var loc = rh.location || rh.Location || "";
    if (res.status >= 300 && res.status < 400 && loc) {
      try { cur = new URL(loc, cur).href; } catch (e) { return { status: res.status, data: "", finalUrl: cur }; }
      continue;
    }
    return { status: res.status || 0, data: res.data != null ? String(res.data) : "", finalUrl: cur };
  }
  return { status: 0, data: "", finalUrl: cur };
}

// DoodStream 系：嵌页 -> /pass_md5/<id>/<token> -> 直链 mp4（设备 IP 现解现播）
var DD_STAGE = "";
// DD 站内播放走 doodstream 正域嵌页（2026-12-07 真浏览器实测：点播放即可播，
// Turnstile 显示失败不挡播放；正域跳转链先落 cookie，WebView 过 CF 概率更高）。
function doodCanon(embed) {
  var m = String(embed || "").match(/\/e\/([A-Za-z0-9_-]+)/);
  return m ? "https://doodstream.com/e/" + m[1] : embed;
}
// 中转现铸腿：f4-sess dfetch dood 模式（服务端直取+镜像+jina 三路，任一通即回 mp4）
async function doodRelay(embed, durl) {
  try {
    var u = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=dood&u=" + encodeURIComponent(embed) + "&r=" + encodeURIComponent(durl || "");
    var r = await Widget.http.get(u, { headers: { "User-Agent": UA }, timeout: 25000 });
    var o = null;
    try { o = JSON.parse(typeof r.data === "string" ? r.data : JSON.stringify(r.data || {})); } catch (e) { o = null; }
    if (o && o.ok && o.mp4) return String(o.mp4);
    if (o && o.stage) DD_STAGE = "RELAY_" + o.stage;
  } catch (e) { /* 中转失败落其他腿 */ }
  return "";
}
async function resolveDood(embed, durl) {
  try {
    var codeM = String(embed).match(/\/e\/([A-Za-z0-9_-]+)/);
    var code = codeM ? codeM[1] : "";
    var candidates = [embed];
    if (code) {
      var mirrors = ["doodstream.com", "dood.li", "d000d.com", "dood.pm", "dood.ws"];
      for (var mi = 0; mi < mirrors.length; mi++) candidates.push("https://" + mirrors[mi] + "/e/" + code);
    }
    // 2026-12-07：playmogo 全镜像被 CF 托管挑战锁死（真浏览器亦难过），
    // 候选并行竞速 + 中转腿并行，不再串行叠加烧详情预算
    var legs = candidates.map(function (cand) {
      return httpGetFollow(cand, { "User-Agent": UA, "Referer": durl || HOST + "/" }, 8000).then(function (pg) {
        var mm = pg && pg.data ? String(pg.data).match(/\/pass_md5\/([A-Za-z0-9_-]+)\/([A-Za-z0-9_-]+)/) : null;
        return mm ? { page: pg, m: mm } : null;
      }).catch(function () { return null; });
    });
    legs.push(doodRelay(embed, durl).then(function (mp4) { return mp4 ? { relayMp4: mp4 } : null; }).catch(function () { return null; }));
    var settled = await Promise.all(legs);
    var hit = null;
    for (var si = 0; si < settled.length; si++) { if (settled[si]) { hit = settled[si]; break; } }
    if (!hit) { if (!DD_STAGE) DD_STAGE = "NO_PASS"; return ""; }
    if (hit.relayMp4) return hit.relayMp4;
    var page = hit.page;
    var m = hit.m;
    var origin = originOf(page.finalUrl || embed);
    var pm = await httpGetFollow(origin + "/pass_md5/" + m[1] + "/" + m[2], { "User-Agent": UA, "Referer": page.finalUrl || embed });
    var base = t(pm.data || "");
    if (!/^https?:\/\//i.test(base)) { DD_STAGE = "PM_FAIL"; return ""; }
    var rnd = "";
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (var i = 0; i < 10; i++) rnd += chars.charAt(Math.floor(Math.random() * chars.length));
    var url = base + rnd + "?token=" + m[2] + "&expiry=" + Date.now();
    // 探活：Range 取首字节，206/200 才算通（探不通仍回地址，播放器侧再判）
    try {
      var pr = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": origin + "/", "Range": "bytes=0-1023" }, timeout: 12000 });
      if (pr && (pr.status === 403 || pr.status === 404)) { DD_STAGE = "PROBE_" + pr.status; return ""; }
    } catch (e) { /* 探活异常不否决 */ }
    return url;
  } catch (e) {
    return "";
  }
}

async function ajaxPlayer(filmId, episode, pt, durl, pk, lineName) {
  var se = await sessEmbed(durl, lineName || "");
  if (se) return { player_embed: se };
  // Worker /ajax 优先（2026-11-23，sextb-hls v6 新增，已实测新鲜 pt 一次即通）：
  // site-fetch POST 已被拒（E_XHR），直连 POST 仅手机住宅出口可能通，皆作回落。
  if (pk) {
    try {
      var origin = originOf(durl);
      var wu = WORKER + "/ajax?o=" + encodeURIComponent(origin)
        + "&filmId=" + encodeURIComponent(filmId) + "&episode=" + encodeURIComponent(episode)
        + "&pt=" + encodeURIComponent(pt) + "&pk=" + encodeURIComponent(pk);
      var res = await Widget.http.get(wu, { headers: { "User-Agent": UA, "Accept": "application/json" }, timeout: 12000 });
      var body = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
      var o = null;
      try { o = body ? JSON.parse(body) : null; } catch (e) { o = null; }
      if (o && o.ok && o.embed) return { player_embed: String(o.embed) };
      if (o && !o.ok) { /* Worker /ajax 无会话多回 E_XHR，落到 POST 腿 */ }
    } catch (e) { /* fall through to POST legs */ }
  }
  var ajaxUrl = originOf(durl) + "/ajax/player";
  var body = "episode=" + encodeURIComponent(episode) + "&filmId=" + encodeURIComponent(filmId) + "&pt=" + encodeURIComponent(pt);
  var headers = {
    "User-Agent": UA,
    "Referer": durl,
    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "Accept": "application/json, text/javascript, */*; q=0.01",
    "X-Requested-With": "XMLHttpRequest"
  };
  var j = await httpPostJson(SITE_FETCH + "/?u=" + encodeURIComponent(ajaxUrl), body, headers);
  if (j && (j.player || j.player_enc)) return j;
  j = await httpPostJson(ajaxUrl, body, headers);
  if (j && (j.player || j.player_enc)) return j;
  return null;
}

function parseDetailButtons(html) {
  var btns = [];
  var btnRe = /<button[^>]*class="[^"]*btn-player[^"]*"[^>]*>([\s\S]{0,80}?)<\/button>/gi;
  var bm;
  while ((bm = btnRe.exec(html))) {
    var tag = bm[0];
    if (/btn-player-vip/i.test(tag)) continue;
    var dm = tag.match(/data-id="(\d+)"/i);
    var sm = tag.match(/data-source="(\d+)"/i);
    var name = cleanText(bm[1]) || "播放";
    var episode = dm ? dm[1] : "";
    if (!episode) continue;
    btns.push({ name: name, episode: episode, filmId: sm ? sm[1] : "" });
  }
  return btns;
}

// ================= 播放链（v1.0.2） =================

function embedOfPlayer(json, pk) {
  if (!json || json.error) return "";
  if (json.player_embed) return String(json.player_embed);
  var playerHtml = "";
  if (json.player_enc) playerHtml = xorDecrypt(json.player_enc, pk || "");
  else if (json.player) playerHtml = String(json.player);
  if (!playerHtml) return "";
  var em = playerHtml.match(/<iframe[^>]+src="(https?:\/\/[^"]+)"/i) || playerHtml.match(/<iframe[^>]+src="(\/\/[^"]+)"/i);
  if (em) {
    var embed = em[1];
    if (embed.indexOf("//") === 0) embed = "https:" + embed;
    return embed;
  }
  var mm = playerHtml.match(/https?:\/\/[^"'\s<>]+\.(?:m3u8|mp4)(?:\?[^"'\s<>]*)?/i);
  return mm ? mm[0] : "";
}

// 主播单最高分辨率（只读实测值，没有就回 0，绝不编造）
function topResOf(text) {
  var top = 0;
  var re = /RESOLUTION=(\d+)x(\d+)/gi;
  var m;
  while ((m = re.exec(String(text || "")))) {
    var h = parseInt(m[2], 10) || 0;
    if (h > top) top = h;
  }
  return top;
}

// 探播单：{alive: true 主播单可读 / false 明确死了 / null 探不到}；探不到按活处理，不藏线
async function probePlaylist(url, headers) {
  try {
    var res = await Widget.http.get(url, { headers: headers || { "User-Agent": UA }, timeout: 7000 });
    var body = res && res.data != null ? String(res.data) : "";
    if (body.indexOf("#EXTM3U") >= 0) return { alive: true, topH: topResOf(body) };
    if (/no playable playlist|embed fetch|f4 embed|playlist fetch failed|not a playlist|bad u/i.test(body)) return { alive: false, topH: 0 };
    return { alive: null, topH: 0 };
  } catch (e) {
    return { alive: null, topH: 0 };
  }
}

function jsUnescapeSingle(s) {
  return String(s || "").replace(/\\(.)/g, function (m, c) {
    if (c === "n") return "\n";
    if (c === "r") return "\r";
    if (c === "t") return "\t";
    return c;
  });
}

// 纯字符串 Dean Edwards packer 解包（Worker 同款逻辑，禁 eval，纯字符串运算）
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

// 从解包文本提取 hls 链接：hls2/hls3/hls4…，兜底找 file: 的 m3u8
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

// 直解嵌页：取嵌页（设备 IP）→ 解 packer → hls3（无 token）优先、hls2 次之；
// 拉 master 出变体行（有几档出几档）；hls4 不要（PNG 假头广告播单）。
// 返回 {url, topH, variants} 或 null。
async function extractDirectHls(embed, referer) {
  try {
    var res = await Widget.http.get(embed, { headers: { "User-Agent": UA, "Referer": referer || HOST + "/" }, timeout: 20000 });
    var html = res && res.data != null ? String(res.data) : "";
    if (!html) return null;
    var links = extractHlsLinks(unpackDeanEdwards(html) || html);
    var order = [links.hls3, links.hls2];
    for (var oi = 0; oi < order.length; oi++) {
      var raw = order[oi];
      if (!raw) continue;
      var url = resolveAbs(raw, embed);
      var mt = "";
      try {
        var pr = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": embed, "Origin": originOf(embed) }, timeout: 15000 });
        mt = pr && pr.data != null ? String(pr.data) : "";
      } catch (e) { mt = ""; }
      if (mt.indexOf("#EXTM3U") >= 0) {
        var vars = variantsOfMaster(mt, url);
        var topH = vars.length ? vars[0].h : topResOf(mt);
        return { url: url, topH: topH, variants: vars };
      }
      // 探不到播单也回地址（设备出口与探活出口可能不同），无变体信息
      if (oi === order.length - 1 || !order[oi + 1]) return { url: url, topH: 0, variants: [] };
    }
    return null;
  } catch (e) {
    return null;
  }
}

// 单条线解线：F4 走 Worker /f4（Origin 锁链、PNG 剥头都在 Worker 内）；
// VidHide 系设备直解（同 IP 现解现播，带 Referer/Origin）；Dood 系 pass_md5 直链；
// Worker /v 与站内嗅探作回落。
async function resolveLine(name, embed, durl) {
  var rows = [];
  var host = hostOf(embed);
  var f4 = isF4Host(host);
  var wUrl = workerUrl(embed, durl);
  if (f4) {
    var fp = await probePlaylist(wUrl, { "User-Agent": UA });
    rows.push({ title: name + (fp.alive && fp.topH ? " · " + fp.topH + "p" : ""), videoUrl: wUrl, playerType: "system", customHeaders: { "User-Agent": UA }, live: fp.alive === false ? false : true });
    return rows;
  }
  if (isDoodHost(host)) {
    var du = await resolveDood(embed, durl);
    if (du) {
      rows.push({ title: name + "·直链", videoUrl: du, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": originOf(embed) + "/", "Origin": originOf(embed) }, live: true });
    }
    rows.push({ title: name + "·站内播放", videoUrl: doodCanon(embed), playerType: "app", customHeaders: { "User-Agent": UA, "Referer": durl }, live: true });
    return rows;
  }
  var d = await extractDirectHls(embed, durl);
  if (d) {
    var hdrs = { "User-Agent": UA, "Referer": embed, "Origin": originOf(embed) };
    if (d.variants && d.variants.length > 1) {
      var hi = d.variants.filter(function (v) { return v.h >= 720; });
      var use = hi.length ? hi : d.variants;
      for (var vi = 0; vi < use.length; vi++) {
        rows.push({ title: name + "·" + (use[vi].h ? use[vi].h + "p" : "直链"), videoUrl: use[vi].url, playerType: "system", customHeaders: hdrs, live: true });
      }
    } else {
      rows.push({ title: name + "·直链" + (d.topH ? "·" + d.topH + "p" : ""), videoUrl: d.url, playerType: "system", customHeaders: hdrs, live: true });
    }
  }
  var probe = await probePlaylist(wUrl, { "User-Agent": UA });
  if (probe.alive) {
    rows.push({ title: name + "·中转" + (probe.topH ? "·" + probe.topH + "p" : ""), videoUrl: wUrl, playerType: "system", customHeaders: { "User-Agent": UA }, live: true });
  }
  rows.push({ title: name + "·站内播放", videoUrl: doodCanon(embed), playerType: "app", customHeaders: { "User-Agent": UA, "Referer": durl }, live: true });
  return rows;
}

function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || "");
  return String(x);
}

function lineToken(durl, line) {
  return "@@JP:" + encodeURIComponent(durl) + ":" + line;
}

function parseLineToken(raw) {
  var s = t(raw);
  if (s.indexOf("@@JP:") !== 0) return null;
  var rest = s.slice(5);
  var i = rest.lastIndexOf(":");
  if (i < 0) return null;
  try {
    return { durl: decodeURIComponent(rest.slice(0, i)), line: rest.slice(i + 1) };
  } catch (e) {
    return null;
  }
}

// 详情页线路入口（manko 1.0.3 同款结构）：每条线同时进 episodes、seasons[0].episodes、
// episodeItems，集内带 videoUrl；顶层 videoUrl 取首个活的 system 行。
function absTaxLink(href) {
  var s = String(href || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.charAt(0) === "/") return HOST + s;
  return HOST + "/" + s;
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|category)\//i;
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
  var baseHost = String(HOST || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    name = name.replace(/\s*\([^)]*\)\s*$/, "");
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = absTaxLink(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var after = abs.split(/\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\/|\/genres?\/|\/tags?\/|\/categor(?:y|ies)\/|\/category\/|\/labels?\/|\/makers?\/|\/studios?\//i)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (TAX_ACTRESS_RE.test(abs)) {
      if (seenP[name]) continue;
      seenP[name] = 1;
      if (peoples.length < 20) peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
    } else if (TAX_GENRE_RE.test(abs)) {
      if (seenG[name]) continue;
      seenG[name] = 1;
      if (genreItems.length < 20) genreItems.push({ id: abs, title: name, link: abs });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}

// v1.0.5：点按直接取 /model/<slug> 或 /category/<slug> 页（loadList({path})  leg，
// 已实测演员页 12 条、分类页 24 条）；取不到时才回落站内搜索。
async function taxBareName(name) {
  var slug = slugify(name);
  if (slug) {
    var r1 = await taxRoute(HOST + "/model/" + slug);
    if (taxRealWorks(r1.relatedItems || []).length) return r1;
    var r2 = await taxRoute(HOST + "/category/" + slug);
    if (taxRealWorks(r2.relatedItems || []).length) return r2;
  }
  var works = [];
  try { works = await search({ keyword: name }); } catch (e) { works = []; }
  if (!Array.isArray(works)) works = [];
  var real = taxRealWorks(works);
  return { id: "search:" + name, type: "detail", mediaType: "movie", title: name, link: "search:" + name, description: "搜索 · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real.length ? real : works };
}
async function taxRoute(url, hintTitle) {
  var isActress = TAX_ACTRESS_RE.test(url);
  var slug = "";
  try { slug = decodeURIComponent((String(url).split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { slug = ""; }
  var taxPath = String(url).replace(/^https?:\/\/[^/]+\//, "");
  var works = [];
  try {
    works = await loadList({ path: "/" + taxPath, page: 1 });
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
    title: hintTitle || slug.replace(/-/g, " ") || (isActress ? "演员" : "分类"),
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}

async function loadDetail(link) {
  var inObj = (link && typeof link === "object") ? link : null;
  var url = String(unwrapLink(link) || "");
  try {
    if (url && url.indexOf("http") !== 0 && url.indexOf("/") < 0 && url.indexOf(":") < 0) {
      return await taxBareName(url);
    }
    if (!/^https?:\/\//i.test(url)) url = HOST + (url.charAt(0) === "/" ? url : "/" + url);
    if (!url) return { id: "err", type: "url", title: "解析失败", description: "未找到播放地址" };
    if (TAX_ACTRESS_RE.test(url) || TAX_GENRE_RE.test(url)) {
      return await taxRoute(url, inObj ? inObj.title : null);
    }
    await warmSession();
    var metaP = sessMeta(url);
    var html = await getText(url, HOST + "/");
    var meta = await metaP;
    if (!html && !(meta && meta.btns && meta.btns.length)) return { id: url, type: "url", title: "JavPlayer", description: "未找到播放地址" };
    html = html || "";
    var cands = [];
    var ogt = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
    if (ogt) cands.push(ogt[1]);
    var sht = html.match(/<h1[^>]*class="[^"]*section__title[^"]*"[^>]*>([\s\S]{0,400}?)<\/h1>/i);
    if (sht) cands.push(sht[1]);
    var h1t = html.match(/<h1[^>]*>([\s\S]{0,400}?)<\/h1>/i);
    if (h1t) cands.push(h1t[1]);
    var title = "JavPlayer";
    for (var ci = 0; ci < cands.length; ci++) {
      var ct = cleanText(cands[ci]);
      if (ct && !/^(403|404|500|Forbidden|Not Found)/i.test(ct)) { title = ct; break; }
    }
    var cover = firstMatch(html, /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (!cover) cover = firstMatch(html, /<img[^>]*class="cover"[^>]*src="([^"]+)"/i);
    if (!cover) cover = firstMatch(html, /(https:\/\/cdn001\.imggle\.net\/[^"'\s<>]+)/i);
    var filmM = html.match(/filmId\s*=\s*["']?(\d+)/i) || html.match(/data-source="(\d+)"/i);
    var filmId = filmM ? filmM[1] : "";
    var pt = firstMatch(html, /window\.__pt\s*=\s*"([^"]+)"/i);
    var pk = firstMatch(html, /window\.__pk\s*=\s*"([^"]+)"/i);
    var btns = parseDetailButtons(html);
    if (!btns.length && meta && meta.btns && meta.btns.length) {
      btns = meta.btns.map(function (n) { return { name: n, episode: "", filmId: "" }; });
    }
    if (title === "JavPlayer" && meta && meta.title) title = cleanText(meta.title);
    if (!cover && meta && meta.cover) cover = meta.cover;
    for (var bi = 0; bi < btns.length; bi++) {
      if (!btns[bi].filmId) btns[bi].filmId = filmId;
    }
    if (!btns.length) {
      return { id: url, type: "url", title: title, description: "未找到播放地址" };
    }
    // 逐线串行、每线用新鲜 pt（2026-11-23）：pt 一次一用，并行共用同一 pt 时
    // 只有第一线能通，其余线会被站方拒掉。串行且每线重取详情页拿新鲜 pt/pk
    // 再调 Worker /ajax；失败再换新 pt 重试一次。
    var ajaxed = [];
    for (var bi2 = 0; bi2 < btns.length; bi2++) {
      var b0 = btns[bi2];
      var emb0 = await sessEmbed(url, b0.name);
      for (var att = 0; att < 2 && !emb0; att++) {
        try {
          var hF = await getText(url, HOST + "/");
          var ptF = firstMatch(hF, /window\.__pt\s*=\s*"([^"]+)"/i) || pt;
          var pkF = firstMatch(hF, /window\.__pk\s*=\s*"([^"]+)"/i) || pk;
          var btnsF = parseDetailButtons(hF);
          var bF = null;
          for (var rfi = 0; rfi < btnsF.length; rfi++) { if (btnsF[rfi].episode === b0.episode) { bF = btnsF[rfi]; break; } }
          if (!bF) bF = b0;
          if (!bF.filmId) bF.filmId = b0.filmId || filmId;
          var jF = await ajaxPlayer(bF.filmId, bF.episode, ptF, url, pkF, bF.name);
          emb0 = embedOfPlayer(jF, pkF);
        } catch (e) { emb0 = ""; }
      }
      ajaxed.push({ name: b0.name, episode: b0.episode, filmId: b0.filmId, embed: emb0 });
    }
    // 有嵌页的线并行解线；没嵌页的线只出详情页嗅探行（点它走 loadResource 再解一次）
    var lineRows = await Promise.all(ajaxed.map(function (a) {
      if (a.embed) return resolveLine(a.name, a.embed, url);
      return [{ title: a.name + "·站内播放", videoUrl: url, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": url }, live: true }];
    }));
    var eps = [];
    var seasonEps = [];
    var items = [];
    var liveArr = [];
    for (var li = 0; li < lineRows.length; li++) {
      var rows = lineRows[li];
      for (var ri = 0; ri < rows.length; ri++) {
        var row = rows[ri];
        var tok = lineToken(url, ajaxed[li].name);
        eps.push({ name: row.title, link: tok });
        var se = { title: row.title, episodeNumber: eps.length };
        se.videoUrl = row.videoUrl;
        seasonEps.push(se);
        items.push({
          id: tok,
          type: "url",
          title: row.title,
          mediaType: "movie",
          posterPath: cover,
          link: tok,
          episode: eps.length,
          episodeNumber: eps.length,
          seasonIndex: 1,
          seasonNumber: 1,
          videoUrl: row.videoUrl,
          playerType: row.playerType,
          customHeaders: row.customHeaders
        });
        liveArr.push(row.live !== false);
      }
    }
    if (!items.length) {
      return { id: url, type: "url", title: title, description: "未找到播放地址" };
    }
    var topUrl = "";
    var topType = "app";
    for (var k = 0; k < items.length; k++) {
      if (items[k].playerType === "system" && liveArr[k]) { topUrl = items[k].videoUrl; topType = "system"; break; }
    }
    if (!topUrl) {
      for (var k2 = 0; k2 < items.length; k2++) {
        if (items[k2].playerType !== "system") { topUrl = items[k2].videoUrl; topType = items[k2].playerType; break; }
      }
    }
    if (!topUrl) { topUrl = items[0].videoUrl; topType = items[0].playerType; }
    var ret = {
      id: url,
      type: "detail",
      title: title,
      link: url,
      posterPath: cover,
      coverUrl: cover,
      backdropPath: cover,
      videoUrl: topUrl,
      playerType: topType,
      customHeaders: { "User-Agent": UA, "Referer": url },
      description: DD_STAGE ? ("DD诊断:" + DD_STAGE) : "",
      episodes: eps,
      seasons: [{ seasonNumber: 1, title: "线路", name: "线路", episodes: seasonEps }],
      episodeItems: items,
      childItems: items
    };
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) ret.peoples = tax.peoples;
    if (tax.genreItems.length) ret.genreItems = tax.genreItems;
    return ret;
  } catch (e) {
    return { id: url || "err", type: "url", title: "JavPlayer", description: "未找到播放地址" };
  }
}

// 点播回落入口：点哪条解哪条；所有取数包 try/catch，绝不抛错。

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
    var exact = ["sextb-hls.li768435813.workers.dev", "site-fetch.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["javplayer.org"];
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
  var raw = unwrapLink(params);
  if (!raw && params && typeof params === "object") raw = unwrapLink(params.item);
  if (!raw) return [];
  try {
    // 已是 Worker 直链：直接出 system 行
    if (raw.indexOf(WORKER + "/f4?") === 0 || raw.indexOf(WORKER + "/v?") === 0) {
      return [{ name: "播放", url: raw, playerType: "system", customHeaders: { "User-Agent": UA } }];
    }
    // 详情页地址：重跑详情，取其全部行
    if (raw.indexOf(HOST + "/v/") === 0 || raw.indexOf("/v/") === 0) {
      var d = await loadDetail(raw);
      var rows2 = [];
      var items2 = d.episodeItems || [];
      for (var qi = 0; qi < items2.length; qi++) {
        if (items2[qi].videoUrl) rows2.push({ name: items2[qi].title, url: items2[qi].videoUrl, playerType: items2[qi].playerType || "system", customHeaders: items2[qi].customHeaders });
      }
      return rows2;
    }
    // 已是嵌页直链：交 WebView 嗅探
    if (/^https?:\/\//.test(raw) && raw.indexOf("@@JP:") !== 0) {
      return [{ name: "站内播放", url: raw, playerType: "app", customHeaders: { "User-Agent": UA } }];
    }
    var tok = parseLineToken(raw);
    if (tok) {
      var durl = tok.durl;
      var line = tok.line;
      var se0 = await sessEmbed(durl, line);
      if (se0) {
        var rows0 = await resolveLine(line, se0, durl);
        var out0 = [];
        for (var r0 = 0; r0 < rows0.length; r0++) {
          out0.push({ name: rows0[r0].title, url: rows0[r0].videoUrl, playerType: rows0[r0].playerType, customHeaders: rows0[r0].customHeaders });
        }
        if (out0.length) return out0;
      }
      var html = await getText(durl, HOST + "/");
      if (!html) return [];
      var filmM = html.match(/filmId\s*=\s*["']?(\d+)/i) || html.match(/data-source="(\d+)"/i);
      var filmId = filmM ? filmM[1] : "";
      var pt = firstMatch(html, /window\.__pt\s*=\s*"([^"]+)"/i);
      var pk = firstMatch(html, /window\.__pk\s*=\s*"([^"]+)"/i);
      var btns = parseDetailButtons(html);
      var target = null;
      for (var i = 0; i < btns.length; i++) {
        if (btns[i].name === line) { target = btns[i]; break; }
      }
      if (!target && btns.length) target = btns[0];
      if (!target) return [];
      if (!target.filmId) target.filmId = filmId;
      var j = await ajaxPlayer(target.filmId, target.episode, pt, durl, pk, target.name);
      var embed = embedOfPlayer(j, pk);
      if (!embed) return [{ name: "站内播放", url: durl, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": durl } }];
      var rows = await resolveLine(target.name, embed, durl);
      var out = [];
      for (var ri = 0; ri < rows.length; ri++) {
        out.push({ name: rows[ri].title, url: rows[ri].videoUrl, playerType: rows[ri].playerType, customHeaders: rows[ri].customHeaders });
      }
      return out;
    }
    return [];
  } catch (e) {
    return [];
  }
}
