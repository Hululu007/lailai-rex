// HQPorner - REX module 1.0.0
// 站点：https://m.hqporner.com（移动版列表/详情）+ https://hqporner.com（桌面版详情取相似作品）
// 播放链：详情页 -> mydaddy.cc 嵌页 -> bigcdn.cc 直链 mp4（360p/720p/1080p）
// 详情直接给 1080p 真地址（playerType system）；loadResource 回落给三档。
// 详情含：演员 peoples（点开进该演员视频列表）、分类 genreItems（点开进该分类）、
// 相似作品 relatedItems（桌面详情页的相关视频，点开进对应视频详情）。
// 注意：站方详情页不标注工作室（无 studio 字段）、无剧照画廊，故详情不含这两项；
// bigcdn.cc 直链在 VM 侧回 404（疑为机房 IP 被 nginx 挡），手机真机待验。
// 解析全用正则（不依赖 Widget.html），harness 与真机都能跑。

var CATS = [
  ["1080p-porn", "1080p Porn"], ["anal-sex-hd", "Anal"], ["4k-porn", "4k Porn"],
  ["milf", "Milf"], ["lesbian", "Lesbian"], ["creampie", "Creampie"],
  ["60fps-porn", "60fps"], ["big-tits", "Big Tits"], ["teen-porn", "Teen Porn"],
  ["pov", "Pov"], ["threesome", "Threesome"], ["asian", "Asian"],
  ["old-and-young", "Old And Young"], ["ebony", "Ebony"], ["big-ass", "Big Ass"],
  ["interracial", "Interracial"], ["mature", "Mature"], ["squirt", "Squirt"],
  ["casting", "Casting"], ["amateur", "Amateur"], ["porn-massage", "Sex Massage"],
  ["gangbang", "Gangbang"], ["stockings", "Stockings"], ["big-dick", "Big Dick"],
  ["latina", "Latina"], ["babe", "Babe"], ["group-sex", "Group Sex"],
  ["russian", "Russian"], ["masturbation", "Masturbation"], ["hairy-pussy", "Hairy Pussy"],
  ["uniforms", "Uniforms"], ["shemale", "Shemale"], ["blonde", "Blonde"],
  ["orgasm", "Orgasm"], ["pickup", "Pickup"], ["bdsm", "Bdsm"],
  ["sex-parties", "Sex Party"], ["public", "Public"], ["japanese-girls-porn", "Japanese"],
  ["redhead", "Redhead"], ["orgy", "Orgy"], ["fetish", "Fetish"],
  ["blowjob", "Blowjob"], ["small-tits", "Small Tits"], ["brunette", "Brunette"],
  ["undressing", "Undressing"], ["cumshot", "Cumshot"], ["outdoor", "Outdoor"],
  ["deepthroat", "Deepthroat"], ["bondage", "Bondage"], ["shaved-pussy", "Shaved Pussy"],
  ["bisexual", "Bisexual"], ["hentai", "Hentai"], ["handjob", "Handjob"],
  ["pussy-licking", "Pussy Licking"], ["fisting", "Fisting"], ["moaning", "Moaning"],
  ["vintage", "Vintage"], ["tattooed", "Tattooed"], ["beach-porn", "Beach"],
  ["vibrator", "Vibrator"], ["fingering", "Fingering"], ["squeezing-tits", "Squeezing Tits"],
  ["long-hair", "Long Hair"]
];

function getCategoryOptions() {
  var out = [];
  for (var i = 0; i < CATS.length; i++) {
    out.push({ title: CATS[i][1], value: "/category/" + CATS[i][0] });
  }
  return out;
}

WidgetMetadata = {
  id: "hqporner",
  title: "HQPorner",
  version: "1.0.5",
  requiredVersion: "0.0.1",
  description: "HQPorner 高清视频，4K/1080p/60fps，64 分类",
  author: "rewrite",
  site: "https://m.hqporner.com",
  url: "https://raw.githubusercontent.com/lailai0001/lailai-rex/main/modules/hqporner_rex_1.0.5.js",
  detailCacheDuration: 1800,
  modules: [
    {
      id: "latest",
      title: "最新视频",
      functionName: "loadLatest",
      cacheDuration: 600,
      params: [{ name: "page", title: "页码", type: "page" }]
    },
    {
      id: "top",
      title: "热门视频",
      functionName: "loadTop",
      cacheDuration: 600,
      params: [{ name: "page", title: "页码", type: "page" }]
    },
    {
      id: "cats",
      title: "全部分类",
      functionName: "loadList",
      cacheDuration: 600,
      params: [
        { name: "page", title: "页码", type: "page" },
        { name: "genreId", title: "分类", type: "enumeration", value: "/category/4k-porn", enumOptions: getCategoryOptions() }
      ]
    }
  ],
  search: {
    title: "搜索",
    functionName: "searchVideos",
    params: [
      { name: "keyword", title: "关键词", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

var BASE = "https://m.hqporner.com";
var DESK = "https://hqporner.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";



function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
}
function abs(u, base) {
  var s = t(u);
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  var b = base || BASE;
  if (s.charAt(0) === "/") return b + s;
  return b + "/" + s;
}
function decodeHtml(s) {
  return clean(String(s || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
}

// App 可能把参数包在 item/data/detail/params 里，先解包再读
function normalizeParams(p) {
  var cur = p || {};
  for (var i = 0; i < 4; i++) {
    var nxt = cur.params || cur.item || cur.data || cur.detail;
    if (nxt && typeof nxt === "object") { cur = nxt; continue; }
    break;
  }
  return cur;
}

function ok(resp) {
  if (!resp) return false;
  if (resp.ok !== undefined) return !!resp.ok;
  var code = resp.statusCode !== undefined ? resp.statusCode : resp.status;
  return typeof code === "number" ? (code >= 200 && code < 300) : !!resp.data;
}

function looksOk(text) {
  return !!text && text.length > 500 && !/Just a moment|Your request was blocked|Attention Required|cf-challenge/i.test(text)
    && (/hdporn\/|mydaddy\.cc|bigcdn\.cc/i.test(text) || text.length > 5000);
}
async function getHtml(url, timeoutMs) {
  // 2026-12-17：旧版直连非 2xx 直接 return ""，中转腿永远走不到；且 site-fetch
  // 白名单从未含 hqporner/mydaddy，中转一直回 bad u。改三腿按内容验收：
  // 直连 -> dfetch Vercel 中转（须白名单加 hqporner.com/mydaddy.cc）-> site-fetch -> jina。
  var legs = [
    url,
    "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=" + encodeURIComponent(url),
    "https://site-fetch.li768435813.workers.dev/?u=" + encodeURIComponent(url),
    "https://r.jina.ai/" + url
  ];
  for (var i = 0; i < legs.length; i++) {
    try {
      var resp = await Widget.http.get(legs[i], {
        headers: i === 3 ? { "User-Agent": UA, "x-respond-with": "html" } : { "User-Agent": UA, "Referer": BASE + "/" },
        timeout: i === 0 ? (timeoutMs || 12000) : 25000
      });
      var t = resp && typeof resp.data === "string" ? resp.data : "";
      if (looksOk(t)) return t;
    } catch (e) { /* 下一腿 */ }
  }
  return "";
}

// 列表解析（正则）：
// 移动版卡片是 <a href="/hdporn/..."><img src="..._main.jpg" alt="标题"/></a>（img 紧跟 a）；
// 桌面版相关视频的 <a> 与 <img> 之间隔着 10 个缩略图 <div>（>2000 字），故改用“封面表”两遍法：
// 先扫全部 <img id="cover_<id>" src alt> 建 id->封面/标题表，再扫全部 /hdporn/ 链接按 id 配对。
function parseList(html) {
  var out = [];
  if (!html) return out;
  var seen = {};
  var coverById = {};
  var cre = /<img\s+[^>]*id="cover_(\d+)"[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/gi;
  var cm;
  while ((cm = cre.exec(html)) !== null) {
    if (!coverById[cm[1]]) coverById[cm[1]] = { pic: abs(cm[2]), title: decodeHtml(cm[3]) };
  }
  // 移动版：<a> 紧跟 <img>，也进封面表（id 取自 href）
  var re = /<a\s+href="(\/hdporn\/(\d+)-[^"]+)"[^>]*>(?:[\s\S]{0,600}?)<img\s+[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var vid = m[2];
    if (!coverById[vid]) coverById[vid] = { pic: abs(m[3]), title: decodeHtml(m[4]) };
  }
  // 全部 /hdporn/ 链接按 id 配对（桌面版一个视频有两个 <a>，按 href 去重）
  var lre = /<a\s+href="(\/hdporn\/(\d+)-[^"]+)"[^>]*>/gi;
  var lm;
  while ((lm = lre.exec(html)) !== null) {
    var href = lm[1], vid2 = lm[2];
    if (seen[href]) continue;
    var cov = coverById[vid2];
    var name = cov ? cov.title : "";
    var pic = cov ? cov.pic : "";
    if (!name) {
      var sm = href.match(/\/hdporn\/\d+-(.+)\.html$/);
      if (sm) { try { name = decodeHtml(decodeURIComponent(sm[1]).replace(/_/g, " ")); } catch (e) { name = ""; } }
    }
    if (href && (name || pic)) {
      seen[href] = true;
      out.push({
        id: href, type: "url", mediaType: "movie", title: name,
        backdropPath: pic, link: href, description: ""
      });
    }
  }
  // 时长：按 href 顺序取页面里的 meta_data 时长，依次配对
  var durs = [];
  var dre = /fa-clock-o[^<]*<\/i>\s*([^<]+?)\s*</gi;
  var dm;
  while ((dm = dre.exec(html)) !== null) {
    var d = clean(dm[1]);
    if (/(\d+\s*m\s*\d+\s*s|\d{1,2}:\d{2})/.test(d)) durs.push(d);
  }
  for (var i = 0; i < out.length && i < durs.length; i++) {
    out[i].description = "时长: " + durs[i];
  }
  return out;
}

function listPathFor(params) {
  var p = normalizeParams(params);
  var page = Math.max(1, parseInt(p.page, 10) || 1);
  if (p.peopleId) {
    var a = String(p.peopleId).replace(/^https?:\/\/[^\/]+/, "");
    if (a.charAt(0) !== "/") a = "/" + a;
    return { url: BASE + (page > 1 ? a + "/" + page : a), page: page };
  }
  if (p.genreId) {
    var g = String(p.genreId).replace(/^https?:\/\/[^\/]+/, "");
    if (g.charAt(0) !== "/") g = "/" + g;
    return { url: BASE + (page > 1 ? g + "/" + page : g), page: page };
  }
  if (p.endpoint) {
    var ep = String(p.endpoint).replace(/^https?:\/\/[^\/]+/, "");
    if (ep.charAt(0) !== "/") ep = "/" + ep;
    return { url: BASE + ep, page: page };
  }
  // harness / 通用：path/cat/zone 当作路径
  var zp = String(p.path || p.cat || p.zone || "");
  if (zp && zp.charAt(0) === "/") {
    return { url: BASE + zp, page: page };
  }
  return { url: BASE + "/", page: page };
}

async function loadList(params) {
  var target = listPathFor(params || {});
  var html = await getHtml(target.url);
  if (!html) return [];
  return parseList(html);
}

async function loadLatest(params) {
  var p = normalizeParams(params);
  var page = Math.max(1, parseInt(p.page, 10) || 1);
  var html = await getHtml(page > 1 ? BASE + "/" + page : BASE + "/");
  if (!html) return [];
  return parseList(html);
}

async function loadTop(params) {
  var p = normalizeParams(params);
  var page = Math.max(1, parseInt(p.page, 10) || 1);
  var html = await getHtml(page > 1 ? BASE + "/top/" + page : BASE + "/top");
  if (!html) return [];
  return parseList(html);
}

async function searchVideos(params) {
  var p = normalizeParams(params);
  var kw = t(p.keyword || p.wd || "");
  if (!kw) return [];
  var html = await getHtml(BASE + "/?q=" + encodeURIComponent(kw));
  if (!html) return [];
  return parseList(html);
}
// harness 用的 search 入口（与 searchVideos 同体）
async function search(params) { return searchVideos(params); }

// 从 mydaddy 嵌页提取三档 mp4，按清晰度降序
function extractQualities(embedHtml) {
  var found = {};
  var re = /\/\/[a-z0-9-]+\.bigcdn\.cc\/pubs\/[^"'\\\s]+\/(360|720|1080)\.mp4/gi;
  var m;
  while ((m = re.exec(embedHtml || "")) !== null) {
    var q = parseInt(m[1], 10);
    if (!found[q]) found[q] = "https:" + m[0];
  }
  var out = [];
  var qs = [1080, 720, 360];
  for (var i = 0; i < qs.length; i++) {
    if (found[qs[i]]) out.push({ q: qs[i], url: found[qs[i]] });
  }
  return out;
}

// 详情页解析：标题/封面/描述/演员/分类 + 相似作品（桌面详情页）
async function parseDetail(detailPath) {
  var path = String(detailPath || "").replace(/^https?:\/\/[^\/]+/, "");
  if (path.charAt(0) !== "/") path = "/" + path;
  var html = await getHtml(BASE + path);
  if (!html) return null;
  var title = "";
  var cover = "";
  var desc = "";
  var duration = "";
  var tm = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i);
  if (tm) title = decodeHtml(tm[1]);
  if (!title) {
    var h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (h1) title = decodeHtml(h1[1]);
  }
  if (!title) {
    var ti = html.match(/<title[^>]*>([^<]+)/i);
    if (ti) title = decodeHtml(ti[1].replace(/\s*-\s*HQporner\.com.*$/i, ""));
  }
  var cm = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  if (cm) cover = abs(cm[1]);
  var dm2 = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (dm2) desc = decodeHtml(dm2[1]);
  var durm = desc.match(/duration is ([^.]+)\./i);
  if (durm) duration = durm[1].trim();
  // 演员：.pornstars 里的 /actress/ 链接
  var actresses = [];
  var pm = html.match(/<div[^>]*class="pornstars"[^>]*>([\s\S]*?)<\/div>/i);
  if (pm) {
    var are = /<a\s+href="(\/actress\/[^"]+)"[^>]*>([^<]+)<\/a>/gi;
    var am;
    while ((am = are.exec(pm[1])) !== null) {
      actresses.push({ id: am[1], link: abs(am[1]), title: decodeHtml(am[2]), avatar: "", role: "主演" });
    }
  }
  // 分类：详情正文区的 /category/ 链接；显示名按 CATS 表补全（详情页里是小写）
  var cats = [];
  var seenCat = {};
  var cre = /<a\s+[^>]*href="(\/category\/[a-z0-9-]+)"[^>]*>([^<]+)<\/a>/gi;
  var cmm;
  while ((cmm = cre.exec(html)) !== null) {
    var href = cmm[1];
    var name = decodeHtml(cmm[2]).replace(/^See all\s+/i, "").replace(/\s+HD porn$/i, "");
    if (href && name && !seenCat[href]) {
      seenCat[href] = true;
      var slug = href.replace("/category/", "");
      var disp = "";
      for (var ci = 0; ci < CATS.length; ci++) {
        if (CATS[ci][0] === slug) { disp = CATS[ci][1]; break; }
      }
      cats.push({ id: href, link: abs(href), title: disp || name });
    }
  }
  // 相似作品：桌面版详情页有相关视频；须用桌面 UA 取，否则站方把请求重定向回移动版（移动版无相关视频）
  var related = [];
  try {
    var dresp = await Widget.http.get(DESK + path, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36", "Referer": DESK + "/" },
      timeout: 20000
    });
    var dhtml = "";
    if (dresp && dresp.data && typeof dresp.data === "string") dhtml = dresp.data;
    if (dhtml) related = parseList(dhtml);
    var selfPath = path.toLowerCase();
    var filtered = [];
    for (var i = 0; i < related.length; i++) {
      if (String(related[i].link || "").toLowerCase() !== selfPath) filtered.push(related[i]);
    }
    related = filtered.slice(0, 20);
  } catch (e) {}
  // 播放：mydaddy 嵌页 -> 三档 mp4；封面也取嵌页的 poster（站方详情页无 og:image）
  var quals = [];
  var mm = html.match(/mydaddy\.cc\/video\/([a-z0-9]+)\//i);
  if (mm) {
    var embed = await getHtml("https://mydaddy.cc/video/" + mm[1] + "/");
    if (embed) {
      quals = extractQualities(embed);
      if (!cover) {
        var pm2 = embed.match(/poster=\\"(\/\/[^"\\]+\/main\.jpg)\\"/i) || embed.match(/poster="(\/\/[^"]+\/main\.jpg)"/i);
        if (pm2) cover = abs(pm2[1]);
      }
    }
  }
  return {
    path: path, title: title, cover: cover, desc: desc, duration: duration,
    actresses: actresses, cats: cats, related: related, quals: quals
  };
}

// App 传参拆包（123AV 同款）：对象取 link/id/url，只传名字时按名字兜底
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return v;
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return v.link;
    if (typeof v.videoUrl === "string" && v.videoUrl) return v.videoUrl;
    if (typeof v.id === "string" && v.id) return v.id;
    if (typeof v.url === "string" && v.url) return v.url;
    if (v.item) { v = v.item; depth++; continue; }
    return "";
  }
  return "";
}

async function loadDetail(link) {
  try {
    var raw = unwrapLink(link);
    if (!raw && link && typeof link === "object") raw = String(link.title || link.name || "").trim();
    // 裸名兜底：App 点演员/分类可能只传名字（如 "Kitana Morgan"），按 slug 拼演员页/分类页
    if (raw && !/^https?:\/\//i.test(raw) && raw.indexOf("/") < 0) {
      var slug = raw.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      var bw = await loadList({ peopleId: "/actress/" + slug, page: 1 });
      if (bw && bw.length) {
        return { id: raw, type: "detail", mediaType: "movie", title: raw, link: raw, description: "演员 · 共 " + bw.length + " 部作品", videoUrl: "", childItems: [], relatedItems: bw };
      }
      var bg = await loadList({ genreId: "/category/" + slug, page: 1 });
      if (bg && bg.length) {
        return { id: raw, type: "detail", mediaType: "movie", title: raw, link: raw, description: "分类 · 共 " + bg.length + " 部作品", videoUrl: "", childItems: [], relatedItems: bg };
      }
    }
    if (/\/actress\//i.test(raw) || /\/category\//i.test(raw)) {
      var items = await loadList({ peopleId: /\/actress\//i.test(raw) ? raw : "", genreId: /\/category\//i.test(raw) ? raw : "", page: 1 });
      if (items && items.length) {
        return {
          id: raw, type: "detail", mediaType: "movie", title: /\/actress\//i.test(raw) ? "演员作品" : "分类作品",
          link: raw, description: "共 " + items.length + " 部", videoUrl: "", childItems: [],
          relatedItems: items
        };
      }
    }
    var d = await parseDetail(raw);
    if (!d) return { id: raw, type: "url", title: "加载失败", link: raw };
    var best = (d.quals && d.quals.length) ? d.quals[0].url : "";
    var item = {
      id: raw,
      type: "url",
      mediaType: "movie",
      title: d.title || "HQPorner",
      link: raw,
      backdropPath: d.cover,
      coverUrl: d.cover,
      description: d.desc || (d.duration ? ("时长: " + d.duration) : ""),
      videoUrl: best,
      playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": "https://mydaddy.cc/" }
    };
    if (d.actresses.length) item.peoples = d.actresses;
    if (d.cats.length) item.genreItems = d.cats;
    if (d.related.length) item.relatedItems = d.related;
    if (d.cover) item.backdropPaths = [d.cover];
    return item;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}


// ---- AVDB 回落（欧美标题匹配版，由 wrap_western.py 加入）----
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var h = new URL(String(raw || "")).hostname.toLowerCase();
    var exact = [];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["hqporner.com"];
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
  try {
    var p = normalizeParams(params);
    var link = String(p.link || p.url || p.id || "");
    if (!link) return [];
    var d = await parseDetail(link);
    if (!d || !d.quals.length) return [];
    var out = [];
    for (var i = 0; i < d.quals.length; i++) {
      out.push({
        name: "HQPorner · " + d.quals[i].q + "p",
        description: d.title || "",
        url: d.quals[i].url,
        playerType: "system",
        customHeaders: { "User-Agent": UA, "Referer": "https://mydaddy.cc/" }
      });
    }
    return out;
  } catch (e) { return []; }
}
