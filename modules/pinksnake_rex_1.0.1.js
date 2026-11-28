WidgetMetadata = {
  id: "pinksnake",
  title: "PinkSnake",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  description: "粉蛇短视频：中文成人短视频，HLS 直链，多集短剧",
  author: "rewrite",
  url: "https://raw.githubusercontent.com/lailai0001/lailai-rex/main/rex/pinksnake_rex_1.0.1.js",
  site: "https://pinksnake.cc",
  detailCacheDuration: 1800,
  modules: [
    {
      id: "latest",
      title: "最新视频",
      functionName: "loadList",
      cacheDuration: 600,
      params: [
        { name: "zone", title: "分区", type: "constant", value: "latest" },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "hot",
      title: "热门视频",
      functionName: "loadList",
      cacheDuration: 600,
      params: [
        { name: "zone", title: "分区", type: "constant", value: "hot" },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "cats",
      title: "分类",
      functionName: "loadList",
      cacheDuration: 600,
      params: [
        {
          name: "category",
          title: "分类",
          type: "enumeration",
          value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:39",
          enumOptions: [
            { title: "AI短剧", value: "20e0194a-ecf3-4a17-9511-4c2e7495047a:134" },
            { title: "AI漫剧", value: "20e0194a-ecf3-4a17-9511-4c2e7495047a:133" },
            { title: "AI短剧", value: "77aed18c-7c2f-42aa-aaf9-323bf41e6fb2:57" },
            { title: "AI剧情", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:44" },
            { title: "主播直播", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:33" },
            { title: "传媒剧情", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:39" },
            { title: "AV解说", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:17" },
            { title: "韩国主播", value: "1ae66c5e-fdc6-42ff-b7b3-22c485849b46:25" },
            { title: "福利姬", value: "20123ef2-1fb1-486d-a11a-32f3e744c5b3:15" },
            { title: "网友自拍", value: "20123ef2-1fb1-486d-a11a-32f3e744c5b3:9" },
            { title: "网红主播", value: "3f02f990-cd93-4078-8fac-d7c89c4686aa:31" },
            { title: "国产自拍", value: "77aed18c-7c2f-42aa-aaf9-323bf41e6fb2:20" },
            { title: "SM调教", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:92" },
            { title: "酒店探花", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:81" },
            { title: "撸管必看", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:96" },
            { title: "小众调教", value: "bb787a7a-0cd2-4f2f-8e30-fd3b2693c1cc:12" },
            { title: "国产主播", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:55" },
            { title: "直播裸聊", value: "ead582c7-1c47-4739-b0e9-87541cce6bcb:82" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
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

var BASE = "https://pinksnake.cc";
var API = BASE + "/api/videos";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var HEADERS = { "User-Agent": UA, "Referer": BASE + "/watch.html", "Accept": "application/json" };
// 封面代理 Worker（2026-11-29）：站方 /api/poster 正常也要 ~2s/张；
// 网友自拍（hahacdnp 源）的 poster 端点恒 502/挂起（站方后端缺陷）。
// Worker 代理 + 缓存成功图、6s 超时快失败 + 重试 1 次；502 照实回。
var COVER_PROXY = "https://pinksnake-cover.li768435813.workers.dev/?u=";
function coverUrl(poster) {
  var u = absUrl(poster || "");
  if (!u) return "";
  return COVER_PROXY + encodeURIComponent(u);
}

function cleanText(s) {
  s = String(s == null ? "" : s);
  s = s.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return s.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}

function absUrl(u) {
  var s = String(u || "");
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.charAt(0) === "/") return BASE + s;
  return BASE + "/" + s;
}

function ok(resp) {
  if (!resp) return false;
  if (resp.ok !== undefined) return !!resp.ok;
  var code = resp.statusCode !== undefined ? resp.statusCode : resp.status;
  return typeof code === "number" ? (code >= 200 && code < 300) : !!resp.data;
}

async function apiGet(params) {
  var qs = Object.keys(params).map(function(k) {
    return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]);
  }).join("&");
  // 站方 API 对连续请求会断连接，失败重试 3 次（JSC 沙箱无 setTimeout，立即重试）
  var attempt;
  for (attempt = 0; attempt < 3; attempt++) {
    try {
      var resp = await Widget.http.get(API + "?" + qs, { headers: HEADERS, timeout: 20000 });
      if (ok(resp)) {
        var d = resp.data;
        if (typeof d === "string") {
          try { return JSON.parse(d); } catch (e) { /* 截断的响应，重试 */ }
        } else if (d) {
          return d;
        }
      }
    } catch (e) { /* 网络错/断连接，重试 */ }
  }
  return null;
}

// App 可能把参数包在 item/data/detail/params 里，先解包（AVDB 1.2.3 教训）
function unwrapParams(p) {
  p = p || {};
  var depth = 0;
  while (depth < 5) {
    var inner = p.item || p.data || p.detail || p.params;
    if (inner && typeof inner === "object") { p = inner; depth++; continue; }
    break;
  }
  return p;
}

function toItems(list) {
  var items = [];
  (list || []).forEach(function(v) {
    if (!v || !v.id) return;
    var title = cleanText(v.title || "");
    if (!title) return;
    var link = "pinksnake://detail/" + v.id;
    var poster = coverUrl(v.poster || "");
    items.push({
      id: link,
      type: "url",
      mediaType: "movie",
      title: title,
      posterUrl: poster,
      posterPath: poster,
      backdropPath: poster,
      remark: cleanText(v.category || ""),
      description: cleanText(v.description || ""),
      link: link
    });
  });
  return items;
}

// 随机推荐翻页：p1 直接取；p>1 须先取 p1 拿 shuffle 再取目标页（否则 409）
async function fetchHotPage(page) {
  if (page <= 1) {
    return apiGet({ page: "1", random: "1", shuffle: "", category: "", q: "", start: "" });
  }
  var first = await apiGet({ page: "1", random: "1", shuffle: "", category: "", q: "", start: "" });
  var shuf = (first && first.shuffle) ? String(first.shuffle) : "";
  if (!shuf) return null;
  return apiGet({ page: String(page), random: "1", shuffle: shuf, category: "", q: "", start: "" });
}

function isCatId(s) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}:\d+$/.test(String(s || ""));
}

async function loadList(params) {
  params = unwrapParams(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var peopleId = String(params.peopleId || "");
  var genreId = String(params.genreId || "");
  // 本站无演员数据：peopleId 恒返回空（不编演员）
  if (peopleId) return [];
  var cat = "";
  if (genreId && isCatId(genreId)) cat = genreId;
  else if (params.category && isCatId(params.category)) cat = String(params.category);
  else if (params.category && String(params.category).indexOf("cat:") === 0 && isCatId(String(params.category).slice(4))) cat = String(params.category).slice(4);
  else if (params.zone && isCatId(params.zone)) cat = String(params.zone);
  else if (params.path && isCatId(params.path)) cat = String(params.path);
  else if (params.cat && isCatId(params.cat)) cat = String(params.cat);
  var zone = String(params.zone || params.path || params.cat || params.order || "");
  var d = null;
  if (cat) {
    d = await apiGet({ page: String(page), random: "0", shuffle: "", category: cat, q: "", start: "" });
  } else if (zone === "hot") {
    d = await fetchHotPage(page);
  } else {
    // latest 或默认：按时间倒序
    d = await apiGet({ page: String(page), random: "0", shuffle: "", category: "", q: "", start: "" });
  }
  if (!d || !d.items) return [];
  return toItems(d.items);
}

async function search(params) {
  params = unwrapParams(params);
  var kw = cleanText(params.keyword || params.wd || "");
  if (!kw) return [];
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var d = await apiGet({ page: String(page), random: "0", shuffle: "", category: "", q: kw, start: "" });
  if (!d || !d.items) return [];
  return toItems(d.items);
}

function vidFromLink(link) {
  var s = String(link || "");
  s = s.replace(/^pinksnake:\/\/detail\//, "");
  s = s.replace(/^https?:\/\/[^\/]+/, "");
  return s;
}

async function fetchItem(vodId) {
  if (!vodId) return null;
  var d = await apiGet({ page: "1", random: "0", shuffle: "", category: "", q: "", start: vodId });
  if (!d || !d.items || !d.items.length) return null;
  var i;
  for (i = 0; i < d.items.length; i++) {
    if (String(d.items[i].id) === String(vodId)) return d.items[i];
  }
  return d.items[0];
}

function episodesOf(item) {
  var eps = [];
  var arr = (item && Array.isArray(item.episodes)) ? item.episodes : [];
  var i;
  for (i = 0; i < arr.length; i++) {
    var src = String((arr[i] && arr[i].src) || "");
    if (!/^https?:\/\//i.test(src)) continue;
    var title = cleanText((arr[i] && arr[i].title) || "") || "HD";
    eps.push({ title: title, src: src });
  }
  if (!eps.length && item && /^https?:\/\//i.test(String(item.src || ""))) {
    eps.push({ title: "HD", src: String(item.src) });
  }
  return eps;
}

async function loadDetail(link) {
  try {
    var vodId = vidFromLink(link);
    if (!vodId) return { id: String(link || "err"), type: "url", title: "参数错误" };
    var item = await fetchItem(vodId);
    if (!item) return { id: String(link || "err"), type: "url", title: "未找到影片" };
    var title = cleanText(item.title || "");
    var poster = coverUrl(item.poster || "");
    var desc = cleanText(item.description || "");
    var eps = episodesOf(item);
    var videoUrl = eps.length ? eps[0].src : "";
    var out = {
      id: String(link),
      type: "url",
      mediaType: "movie",
      title: title,
      link: String(link),
      posterUrl: poster,
      posterPath: poster,
      backdropPath: poster,
      description: desc,
      videoUrl: videoUrl,
      playerType: "system"
    };
    // 分类小卡片：本站每片只有一个分类，点开进该分类列表（loadList 的 genreId 分支）
    if (item.categoryId && item.category) {
      out.genreItems = [{ id: String(item.categoryId), title: cleanText(item.category) }];
    }
    // 本站无演员、无剧照、无相似作品：peoples / backdropPaths / relatedItems 一律省略，不编
    return out;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "加载失败", description: String((e && e.message) || e) };
  }
}

async function loadResource(params) {
  params = unwrapParams(params);
  try {
    var link = params.link || params.url || params.id || "";
    var vodId = vidFromLink(link);
    if (!vodId) return [];
    var item = await fetchItem(vodId);
    if (!item) return [];
    var eps = episodesOf(item);
    var out = [];
    var i;
    for (i = 0; i < eps.length; i++) {
      out.push({
        name: eps[i].title,
        url: eps[i].src,
        playerType: "system",
        customHeaders: { "User-Agent": UA, "Referer": BASE + "/watch.html" }
      });
    }
    return out;
  } catch (e) {
    return [];
  }
}
