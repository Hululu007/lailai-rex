// 91PornAI for REX (lai_91aiporn v1.0.0)
// 91aiporn.com：5 个播放列表分类 + 关键词分类（站内搜索 /playsearch/?wd=，
// 2026-12-06 实测有货且互不相同）。无码破解/大屁股/巨乳 置前三。
// 列表卡 .nf-card -> /playdetail/<slug>/，详情页含 m3u8 直链。

var SORT_ENUM_OPTS = [
  { title: "最新发布", value: "time" },
  { title: "今日热门", value: "hits_day" },
  { title: "本周热门", value: "hits_week" },
  { title: "本月热门", value: "hits_month" },
  { title: "最多播放", value: "hits" },
  { title: "最高评分", value: "score" }
];

WidgetMetadata = {
  id: "lai_91aiporn",
  title: "91PornAI",
  description: "91PornAI：无码破解/大屁股/巨乳等关键词分类 + 无码/日系/中字/AI/国产剧集",
  author: "lai",
  version: "1.0.0",
  requiredVersion: "0.0.1",
  site: "https://91aiporn.com",
  detailCacheDuration: 180,
  modules: [
    {
      title: "无码破解",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:无码破解" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "大屁股",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:大屁股" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "巨乳",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:巨乳" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码剧集",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "playno" },
        { name: "sort", title: "排序", type: "enumeration", value: "time", enumOptions: SORT_ENUM_OPTS },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "日系漫剧",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "playjp" },
        { name: "sort", title: "排序", type: "enumeration", value: "time", enumOptions: SORT_ENUM_OPTS },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "中字剧集",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "playctext" },
        { name: "sort", title: "排序", type: "enumeration", value: "time", enumOptions: SORT_ENUM_OPTS },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "AI成人短剧",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "playai" },
        { name: "sort", title: "排序", type: "enumeration", value: "time", enumOptions: SORT_ENUM_OPTS },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "国产剧集",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "playgp" },
        { name: "sort", title: "排序", type: "enumeration", value: "time", enumOptions: SORT_ENUM_OPTS },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:无码" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "破解",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:破解" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "人妻",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:人妻" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "熟女",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:熟女" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "素人",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:素人" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "中出",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:中出" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "口交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:口交" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "制服",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:制服" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "女教师",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:女教师" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "护士",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:护士" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "OL",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:OL" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "美臀",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:美臀" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "大奶",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:大奶" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "爆乳",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:爆乳" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "丰满",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:丰满" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "4K",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:4K" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "AI",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:AI" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "国产",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "kw:国产" },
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

var SITE = "https://91aiporn.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
var PLAYLIST_IDS = { playno: 1, playjp: 1, playctext: 1, playai: 1, playgp: 1 };

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ");
}
function bodyOf(res) {
  if (!res || res.data == null) return "";
  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}
function abs(u) {
  var s = t(u);
  if (!s) return "";
  if (s.indexOf("//") === 0) return "https:" + s;
  if (/^https?:\/\//i.test(s)) return s;
  return SITE + (s.charAt(0) === "/" ? s : "/" + s);
}
async function fetchText(url) {
  var res = await Widget.http.get(url, {
    headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8", "Referer": SITE + "/" },
    timeout: 25000
  });
  var body = bodyOf(res);
  if (body && body.length > 2000) return body;
  throw new Error("空回应");
}

function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<a class="nf-card" href="\/playdetail\/([A-Za-z0-9]+)\/"[^>]*>([\s\S]*?)<\/a>/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var slug = m[1];
    if (seen[slug]) continue;
    seen[slug] = true;
    var block = m[2];
    var imgM = block.match(/<img[^>]+src="([^"]+)"/);
    var titleM = block.match(/nf-card-title">([^<]+)</);
    var subM = block.match(/nf-card-sub">([^<]+)</);
    var badgeM = block.match(/nf-badge">([^<]+)</);
    var pic = abs(imgM ? imgM[1] : "");
    out.push({
      id: SITE + "/playdetail/" + slug + "/",
      type: "url",
      title: clean(titleM ? titleM[1] : slug),
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: SITE + "/playdetail/" + slug + "/",
      description: [clean(subM ? subM[1] : ""), clean(badgeM ? badgeM[1] : "")].filter(Boolean).join(" · "),
      mediaType: "movie"
    });
  }
  return out;
}

async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var tid = t(params.cat || "playjp") || "playjp";
  var url;
  if (tid.indexOf("kw:") === 0) {
    url = SITE + "/playsearch/?wd=" + encodeURIComponent(tid.slice(3)) + (page > 1 ? "&page=" + page : "");
  } else {
    var slug = PLAYLIST_IDS[tid] ? tid : "playjp";
    var sort = t(params.sort || "time") || "time";
    url = SITE + "/playlist/" + slug + "/?by=" + sort + (page > 1 ? "&page=" + page : "");
  }
  try {
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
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
  try {
    var html = await fetchText(SITE + "/playsearch/?wd=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : ""));
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function slugOf(link) {
  var m = String(link || "").match(/\/playdetail\/([A-Za-z0-9]+)/);
  return m ? m[1] : "";
}

async function loadDetail(link) {
  var slug = slugOf(link);
  if (!slug) throw new Error("无效链接");
  var durl = SITE + "/playdetail/" + slug + "/";
  var html = await fetchText(durl);
  function pick(re) { var m = html.match(re); return m ? m[1] : ""; }
  var name = clean(pick(/<title>([^<]+)<\/title>/)).replace(/\s*[-|].*$/, "") || slug;
  var pic = abs(pick(/og:image" content="([^"]+)"/));
  var desc = clean(pick(/og:description" content="([^"]+)"/));
  var m3u8 = pick(/(https?:[^"'\s]+\.m3u8[^"'\s]*)/);
  if (m3u8) m3u8 = m3u8.replace(/\\\//g, "/");
  var episodes = [{
    id: durl + "@@正片",
    type: "url",
    title: "正片",
    videoUrl: m3u8 || "",
    playerType: "system",
    customHeaders: { "User-Agent": UA, "Referer": durl }
  }];
  return {
    id: durl,
    type: "detail",
    title: name,
    posterPath: pic,
    coverUrl: pic,
    backdropPath: pic,
    description: desc || name,
    link: durl,
    mediaType: "movie",
    episodeItems: episodes
  };
}

async function loadResource(params) {
  try {
    var rawLink = String((params && (params.link || params.id || params.url)) || "");
    if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
    var slug = slugOf(rawLink);
    if (!slug) return [];
    var dd = await loadDetail(SITE + "/playdetail/" + slug + "/");
    var eps = (dd && dd.episodeItems) || [];
    var out = [];
    for (var i = 0; i < eps.length; i++) {
      if (eps[i].videoUrl) out.push({ name: eps[i].title || "播放", url: eps[i].videoUrl, playerType: "system", customHeaders: eps[i].customHeaders });
    }
    return out;
  } catch (e) { return []; }
}
