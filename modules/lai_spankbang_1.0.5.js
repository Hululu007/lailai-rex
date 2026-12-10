// SpankBang — spankbang.party/.com/.porn/.name
// 1.0.0：最新/热门/趋势/日本无码/JAV无码/无码/中文/官方/4K/分类（97 标签卡）；
// 取数全腿并行竞速（四镜像直连+桌面UA+三中转+jina），全腿失败回诊断项；
// 详情 stream_data/stream_url_ 解析真实档位，streamkey 走 /api/videos/stream 现铸，嵌入页兜底。
var HOSTS = ["https://spankbang.party", "https://spankbang.com", "https://spankbang.porn", "https://spankbang.name"];
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var UA_DESKTOP = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var SBFETCH = "https://sb-fetch-v6jdir8f.edgeone.dev/api/fetch?u=";
var SITEFETCH = "https://site-fetch.li768435813.workers.dev/?u=";
var TAGS = [
  ['日本无码', 'japanese+uncensored'], ['JAV无码', 'jav+uncensored'], ['无码', 'uncensored'], ['JAV', 'jav'],
  ['日本', 'japanese'], ['中文', 'chinese'], ['亚洲', 'asian'], ['韩国', 'korean'], ['韩国BJ', 'korean+bj'],
  ['FC2', 'fc2'], ['FC2PPV', 'fc2ppv'], ['官方', 'official'], ['4K', '4k'], ['OnlyFans', 'onlyfans'],
  ['泄漏', 'leaked'], ['大屁股', 'big+ass'], ['巨乳', 'big+tits'], ['大屌', 'big+dick'], ['PAWG', 'pawg'],
  ['肛交', 'anal'], ['口交', 'blowjob'], ['深喉', 'deep+throat'], ['中出', 'creampie'], ['射精', 'cumshot'],
  ['手淫', 'masturbation'], ['舔', 'licking'], ['足交', 'footjob'], ['恋足', 'feet'], ['足崇拜', 'foot+worship'],
  ['女同', 'lesbian'], ['三人行', 'threesome'], ['群交', 'groupsex'], ['双插', 'dp'], ['轮奸', 'gangbang'],
  ['业余', 'amateur'], ['自拍', 'homemade'], ['POV', 'pov'], ['直播', 'cam'], ['偷窥', 'voyeur'], ['公共', 'public'],
  ['MILF', 'milf'], ['熟女', 'mature'], ['妈妈', 'mom'], ['人妻', 'wife'], ['女友', 'girlfriend'],
  ['BBW', 'bbw'], ['丰满', 'curvy'], ['娇小', 'petite'], ['金发', 'blonde'], ['红发', 'redhead'], ['黑发', 'brunette'],
  ['黑人', 'ebony'], ['BBC', 'bbc'], ['Blacked', 'blacked'], ['跨种族', 'interracial'], ['拉丁', 'latina'],
  ['印度', 'indian'], ['俄罗斯', 'russian'], ['AMWF', 'amwf'], ['Cosplay', 'cosplay'], ['JK', 'jk'],
  ['护士', 'nurse'], ['女仆', 'maid'], ['教师', 'teacher'], ['按摩', 'massage'], ['健身', 'yoga'],
  ['纹身', 'tattoo'], ['内衣', 'lingerie'], ['丝袜', 'stockings'], ['BDSM', 'bdsm'], ['束缚', 'bondage'],
  ['恋物', 'fetish'], ['女王', 'femdom'], ['拳交', 'fisting'], ['绿帽', 'cuckold'], ['粗暴', 'rough'],
  ['催眠', 'mind+control'], ['JOI', 'joi'], ['ASMR', 'asmr'], ['动漫', 'anime'], ['Hentai', 'hentai'],
  ['Hentai动漫', 'hentai+anime'], ['Eroge', 'eroge'], ['3D', '3d'], ['HMV', 'hmv'], ['合集', 'compilation'],
  ['试镜', 'casting'], ['硬核', 'hardcore'], ['潮吹', 'squirting'], ['阴部', 'pussy'], ['扭臀', 'twerk'],
  ['复古', 'vintage'], ['YouTuber', 'youtuber'], ['Xvideos', 'xvideos'],
  ['Angela White', 'angela+white'], ['Ava Addams', 'ava+addams'], ['Lana Rhoades', 'lana+rhoades'],
  ['Riley Reid', 'riley+reid'], ['Sunny Leone', 'sunny+leone'], ['Pornstar', 'pornstar'], ['Babe', 'babe'],];
function tagModule(title, tag) {
  return { title: title, functionName: "loadList", type: "list", params: [
    { name: "path", title: "分类", type: "constant", value: "/s/" + tag + "/" },
    { name: "page", title: "页码", type: "page" } ] };
}
function pathModule(title, path) {
  return { title: title, functionName: "loadList", type: "list", params: [
    { name: "path", title: "分类", type: "constant", value: path },
    { name: "page", title: "页码", type: "page" } ] };
}
WidgetMetadata = {
  id: "lai_spankbang",
  title: "SpankBang",
  description: "SpankBang 视频源（真实分辨率线 + 分类筛选）",
  author: "lai",
  version: "1.0.5",
  requiredVersion: "0.0.1",
  modules: [
    pathModule("最新", "/new_videos/"),
    pathModule("热门", "/most_popular/"),
    pathModule("趋势", "/trending_videos/"),
    tagModule("日本无码", "japanese+uncensored"),
    tagModule("JAV无码", "jav+uncensored"),
    tagModule("无码", "uncensored"),
    tagModule("中文", "chinese"),
    tagModule("官方", "official"),
    tagModule("4K", "4k"),
    { title: "分类", functionName: "loadList", type: "list", params: [
      { name: "path", title: "分类", type: "enumeration", value: "/s/japanese+uncensored/", enumOptions: TAGS.map(function (x) { return { title: x[0], value: "/s/" + x[1] + "/" }; }) },
      { name: "page", title: "页码", type: "page" } ] }
  ],
  search: { title: "搜索", functionName: "search", params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] }
};

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}
// 封面地址归一化：快照里常是 // 或 / 开头的相对地址，App 图床认不出会白卡
function absPic(p, host) {
  p = t(p);
  if (!p) return "";
  if (/^https?:\/\//i.test(p)) return p;
  if (p.indexOf("//") === 0) return "https:" + p;
  if (p.charAt(0) === "/") return (host || "https://spankbang.com") + p;
  return p;
}
async function fetchOnce(url, referer, jinaHtml, ua) {
  var headers = { "User-Agent": ua || UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9", "Sec-Fetch-Dest": "document", "Sec-Fetch-Mode": "navigate", "Sec-Fetch-Site": "none", "Upgrade-Insecure-Requests": "1" };
  if (referer) headers.Referer = referer;
  if (jinaHtml) headers["x-respond-with"] = "html";
  var r = await Widget.http.get(url, { headers: headers, timeout: 12000 });
  return { status: (r && r.status) || 0, html: String((r && r.data) || "") };
}
var lastDiag = "";
async function fetchParsed(path, parser) {
  var jobs = [];
  for (var hi = 0; hi < HOSTS.length; hi++) {
    (function (host) {
      var url = host + path;
      jobs.push(["直连" + host.replace("https://spankbang.", "."), host, function () { return fetchOnce(url, host + "/"); }]);
      jobs.push(["桌UA" + host.replace("https://spankbang.", "."), host, function () { return fetchOnce(url, host + "/", false, UA_DESKTOP); }]);
    })(HOSTS[hi]);
  }
  var h0 = HOSTS[0] + path;
  jobs.push(["EdgeOne", HOSTS[0], function () { return fetchOnce(SBFETCH + encodeURIComponent(h0), ""); }]);
  jobs.push(["Worker", HOSTS[0], function () { return fetchOnce(SITEFETCH + encodeURIComponent(h0), ""); }]);
  jobs.push(["Vercel", HOSTS[0], function () { return fetchOnce(DFETCH + encodeURIComponent(h0), ""); }]);
  jobs.push(["jina", HOSTS[0], function () { return fetchOnce("https://r.jina.ai/" + h0, "", true); }]);
  var results = await Promise.all(jobs.map(async function (job) {
    var name = job[0], host = job[1], fn = job[2];
    try {
      var res = await fn();
      var cf = /Just a moment|Your request was blocked|Attention Required/.test(res.html.slice(0, 4000));
      var parsed = null;
      if (res.html && !cf) { try { parsed = parser(res.html, host); } catch (e) { parsed = null; } }
      var n = Array.isArray(parsed) ? parsed.length : (parsed ? 1 : 0);
      return { name: name, status: res.status, len: res.html.length, cf: cf, parsed: parsed, n: n };
    } catch (e) {
      return { name: name, status: 0, len: 0, cf: false, parsed: null, n: 0, err: String((e && e.message) || e).slice(0, 24) };
    }
  }));
  var hit = null;
  for (var i = 0; i < results.length; i++) { if (results[i].n > 0) { hit = results[i]; break; } }
  lastDiag = results.map(function (r) { return r.name + ":" + (r.err ? "ERR" : r.status) + "/" + r.len + (r.cf ? "CF" : "") + "/" + r.n; }).join(" ");
  if (hit) return hit.parsed;
  // 2026-12-10：全部直连腿皆被 CF 拦时走 Wayback 快照（与猫源同款）。
  // availability 只给“最近”快照（常是挑战页），改走 CDX 取新→旧快照，首个含真内容即用。
  var snap = await wbSnap(path);
  if (snap) {
    try {
      var parsed2 = parser(snap.html, "https://spankbang.com");
      var n2 = Array.isArray(parsed2) ? parsed2.length : (parsed2 ? 1 : 0);
      if (n2 > 0) { lastDiag += " WB快照" + snap.snapTs.slice(0, 8); return parsed2; }
    } catch (e) { /* ignore */ }
  }
  return null;
}
var snapCache = {};
async function cdxSnaps(path) {
  try {
    var u = "https://web.archive.org/cdx/search/cdx?url=" + encodeURIComponent("spankbang.com" + path) + "&output=json&limit=20&from=20261001&to=20261211&filter=statuscode:200&fl=timestamp,digest&collapse=digest";
    var r = await fetchOnce(u, "");
    var j = JSON.parse(r.html || "[]");
    if (!Array.isArray(j) || j.length < 2) return [];
    var out = [];
    for (var i = j.length - 1; i >= 1; i--) {
      var ts = String(j[i][0] || "");
      if (/^\d{14}$/.test(ts)) out.push(ts);
    }
    return out;
  } catch (e) { return []; }
}
async function wbSnap(path) {
  var target = "https://spankbang.com" + path;
  var hit = snapCache[target];
  if (hit && Date.now() - hit.ts < 600000) return hit;
  var cand = await cdxSnaps(path);
  if (!cand.length) {
    try {
      var av = await fetchOnce("https://archive.org/wayback/available?url=" + encodeURIComponent("spankbang.com" + path), "");
      var j = JSON.parse(av.html);
      var c = j && j.archived_snapshots && j.archived_snapshots.closest;
      if (c && c.available && c.timestamp) cand = [c.timestamp];
    } catch (e) { /* 落空 */ }
  }
  for (var si = 0; si < Math.min(cand.length, 6); si++) {
    var snapTs = cand[si];
    var html = "";
    try {
      var r = await fetchOnce("http://web.archive.org/web/" + snapTs + "id_/" + target, "");
      if (r.status === 200) html = r.html;
    } catch (e) { /* 下一条 */ }
    if (!html || html.length < 2000) continue;
    if (html.indexOf("Just a moment") >= 0) continue;
    if (html.indexOf("/video/") < 0 && html.indexOf("stream_data") < 0 && html.indexOf("streamkey") < 0 && html.indexOf("video-item") < 0) continue;
    var out = { ts: Date.now(), html: html, snapTs: snapTs };
    snapCache[target] = out;
    return out;
  }
  return null;
}
function parseCards(html, host) {
  var list = [];
  var seen = {};
  var re = /<a[^>]+href="(\/[a-z0-9]+\/video\/[^"]+)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var id = host + m[1];
    if (seen[id]) continue;
    var win = html.slice(m.index, m.index + 2600);
    var title = clean((m[0].match(/title="([^"]+)"/i) || [])[1] || (win.match(/<img[^>]+alt="([^"]+)"/i) || [])[1] || "");
    if (!title) continue;
    // 2026-12-10 五修：封面必须是真图。卡片里 <source data-src> 是 tbv.sb-cd.com
    // 的 .mp4 预告片，旧正则先抓它就当了封面 → 全是白卡。真封面在 <img src>
    // （tbi.sb-cd.com/*.jpg），data-* 只在图片后缀时才认；封面走 site-fetch
    // /img 代理（sb-cd.com 已在白名单，实测 200 image/jpeg）。
    var pic = (win.match(/<img[^>]+src="(https:[^"]+)"/i) || [])[1] || "";
    if (!pic) {
      var d = (win.match(/data-(?:original|src|lazy)="([^"]+)"/i) || [])[1] || "";
      if (d && !/\.mp4(\?|$)/i.test(d)) pic = d;
    }
    if (pic) pic = "https://site-fetch.li768435813.workers.dev/img?u=" + encodeURIComponent(absPic(pic, host));
    seen[id] = true;
    list.push({ id: id, type: "url", title: title, posterPath: pic, coverUrl: pic, backdropPath: pic, link: id, description: "", mediaType: "movie" });
  }
  return list;
}
// 2026-12-08 实测：列表 HTML 路由全出口被拦，但 .party /<code>/embed/ 可达；
// 无效代码 embed 页渲染 46 条相关列表，作默认列表并行兜底（真实列表优先）。
async function fetchListWithEmbed(path, allowEmbed) {
  if (!allowEmbed) return fetchParsed(path, parseCards);
  var both = await Promise.all([fetchParsed(path, parseCards), fetchParsed("/test/embed/", parseCards)]);
  if (both[0] && both[0].length) return both[0];
  return both[1];
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var path = t(params.path || "/new_videos/");
  if (page > 1) path += page + "/";
  var isDefault = /^\/(new_videos|most_popular|trending_videos)\//.test(path);
  var list = await fetchListWithEmbed(path, page === 1 && isDefault);
  if (!list || !list.length) {
    return [{ id: "diag", type: "url", title: "诊断（全腿失败，截图发我）", description: lastDiag, mediaType: "movie" }];
  }
  return list;
}
async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var path = "/s/" + encodeURIComponent(wd.replace(/\s+/g, "+")) + "/" + (page > 1 ? page + "/" : "");
  var list = await fetchParsed(path, parseCards);
  return list || [];
}
async function probeTkhd(url, referer) {
  var scan = function (b) {
    var best = null;
    for (var i = 0; i + 8 < b.length; i++) {
      if (b[i] === 0x74 && b[i + 1] === 0x6b && b[i + 2] === 0x68 && b[i + 3] === 0x64) {
        var ver = b[i + 4];
        var wOff = ver === 1 ? i + 4 + 88 : i + 4 + 76;
        if (wOff + 8 <= b.length) {
          var w = ((b[wOff] << 24) | (b[wOff + 1] << 16) | (b[wOff + 2] << 8) | b[wOff + 3]) / 65536;
          var h = ((b[wOff + 4] << 24) | (b[wOff + 5] << 16) | (b[wOff + 6] << 8) | b[wOff + 7]) / 65536;
          if (w > 0 && h > 0 && h < 5000 && w < 8000) { var hh = Math.round(h); if (!best || hh > best.h) best = { w: Math.round(w), h: hh }; }
        }
      }
    }
    return best;
  };
  var fetchScan = async function (range) {
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer, "Range": range }, timeout: 10000 });
    var data = r && r.data;
    if (!data) return null;
    var b;
    if (typeof data === "string") { b = new Uint8Array(data.length); for (var i = 0; i < data.length; i++) b[i] = data.charCodeAt(i) & 255; }
    else b = new Uint8Array(data);
    return scan(b);
  };
  try {
    var d = await fetchScan("bytes=0-262143");
    if (d) return d;
    return await fetchScan("bytes=0-1048575");
  } catch (e) { return null; }
}
function tierLabelWH(w, h) { if (w && h && w < h) return w + "x" + h + "竖屏"; return h ? h + "p" : "HLS"; }
async function relabelTiers(use, referer) {
  await Promise.all(use.map(async function (x) {
    try {
      if (/\.mp4(\?|$)/i.test(x.url)) {
        var dims = await probeTkhd(x.url, referer);
        if (dims) x.label = tierLabelWH(dims.w, dims.h);
      } else if (/\.m3u8(\?|$)/i.test(x.url)) {
        var r = await Widget.http.get(x.url, { headers: { "User-Agent": UA, "Referer": referer }, timeout: 10000 });
        var mt = String((r && r.data) || "");
        var res = Array.from(mt.matchAll(/RESOLUTION=(\d+)x(\d+)/gi));
        if (res.length === 1) x.label = tierLabelWH(parseInt(res[0][1], 10), parseInt(res[0][2], 10));
      }
    } catch (e) { /* 探不到保留站方标 */ }
  }));
}
async function parseStreamData(html, referer) {
  var lines = [];
  var dm = html.match(/stream_data\s*=\s*(\{[\s\S]*?\})\s*;/);
  if (dm) {
    try {
      var data = JSON.parse(dm[1]);
      var tiers = [];
      Object.keys(data).forEach(function (k) {
        var arr = Array.isArray(data[k]) ? data[k] : [data[k]];
        var u = arr[arr.length - 1];
        if (!u || typeof u !== "string") return;
        var hm = k.match(/(\d{3,4})p/i);
        tiers.push({ label: k === "m3u8" ? "HLS" : k, h: hm ? parseInt(hm[1], 10) : 0, url: u });
      });
      var hi = tiers.filter(function (x) { return x.h >= 720; });
      var use = hi.length ? hi : tiers.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
      use.sort(function (a, b) { return b.h - a.h; });
      await relabelTiers(use, referer);
      use.forEach(function (x) { lines.push({ label: x.label, url: x.url }); });
      var hls = null;
      tiers.forEach(function (x) { if (x.label === "HLS") hls = x; });
      if (hls && !lines.some(function (l) { return l.url === hls.url; })) { await relabelTiers([hls], referer); lines.push({ label: hls.label, url: hls.url }); }
    } catch (e) { /* 落到 stream_url */ }
  }
  if (!lines.length) {
    var re = /stream_url_([a-z0-9]+)\s*=\s*'([^']+)'/gi;
    var m;
    var tiers2 = [];
    while ((m = re.exec(html)) !== null) {
      var hm2 = m[1].match(/(\d{3,4})p/i);
      tiers2.push({ label: m[1] === "m3u8" ? "HLS" : m[1], h: hm2 ? parseInt(hm2[1], 10) : 0, url: m[2] });
    }
    var hi2 = tiers2.filter(function (x) { return x.h >= 720; });
    var use2 = hi2.length ? hi2 : tiers2.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
    use2.sort(function (a, b) { return b.h - a.h; });
    await relabelTiers(use2, referer);
    use2.forEach(function (x) { lines.push({ label: x.label, url: x.url }); });
  }
  return lines;
}
async function streamkeyLines(key, durl) {
  var body = "id=" + encodeURIComponent(key) + "&data=0";
  var heads = { "User-Agent": UA, "Referer": durl, "X-Requested-With": "XMLHttpRequest", "Content-Type": "application/x-www-form-urlencoded" };
  var tries = [
    function () { return Widget.http.post("https://spankbang.party/api/videos/stream", body, { headers: heads, timeout: 15000 }); },
    function () { return Widget.http.post("https://spankbang.com/api/videos/stream", body, { headers: heads, timeout: 15000 }); },
    function () { return Widget.http.post(DFETCH + encodeURIComponent("https://spankbang.com/api/videos/stream"), body, { headers: heads, timeout: 15000 }); }
  ];
  for (var i = 0; i < tries.length; i++) {
    try {
      var r = await tries[i]();
      var lines = await parseStreamData(String((r && r.data) || ""), durl);
      if (lines.length) return lines;
    } catch (e) { /* 下一腿 */ }
  }
  return [];
}
async function loadDetail(link) {
  var durl = t(link);
  var path = durl.replace(/^https?:\/\/[^/]+/, "");
  var html = await fetchParsed(path, function (h) { return h.indexOf("stream_data") >= 0 || h.indexOf("stream_url_") >= 0 || h.indexOf("data-streamkey") >= 0 ? h : null; });
  if (!html) {
    var codeM0 = path.match(/^\/([a-z0-9]+)\/video\//i);
    if (codeM0) {
      html = await fetchParsed("/" + codeM0[1] + "/embed/", function (h) { return h.indexOf("stream_data") >= 0 || h.indexOf("stream_url_") >= 0 || h.indexOf("data-streamkey") >= 0 || h.indexOf("Embed Player") >= 0 || h.indexOf("Video Player") >= 0 ? h : null; });
    }
  }
  if (!html) return { id: durl, type: "detail", title: "SpankBang", link: durl, mediaType: "movie", episodeItems: [], description: lastDiag };
  var title = clean((html.match(/<h1[^>]*>([^<]+)</i) || [])[1] || (html.match(/og:title" content="([^"]+)"/i) || [])[1] || "SpankBang");
  var pic = absPic((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "", "https://spankbang.com");
  // 先现铸（新鲜地址），快照 stream_data 签名易过期、只作兜底
  var lines = [];
  var key = (html.match(/data-streamkey="([^"]+)"/) || [])[1] || "";
  if (key) lines = await streamkeyLines(key, durl);
  if (!lines.length) lines = await parseStreamData(html, durl);
  if (!lines.length) {
    var codeM = path.match(/^\/([a-z0-9]+)\/video\//i);
    if (codeM) {
      var ehtml = await fetchParsed("/" + codeM[1] + "/embed/", function (h) { return h.indexOf("stream_data") >= 0 || h.indexOf("stream_url_") >= 0 ? h : null; });
      if (ehtml) lines = await parseStreamData(ehtml, durl);
    }
  }
  var episodes = lines.map(function (l, idx) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system", episodeNumber: idx + 1, seasonNumber: 1,
      customHeaders: { "User-Agent": UA, "Referer": durl } };
  });
  var related = parseCards(html, HOSTS[0]).filter(function (x) { return x.id !== durl; }).slice(0, 12);
  return { id: durl, type: "detail", title: title, posterPath: pic, coverUrl: pic, backdropPath: pic, link: durl, mediaType: "movie",
    episodeItems: episodes, relatedItems: related };
}
async function loadResource(params) {
  params = params || {};
  var link = t(params.link || params.url || "");
  var ep = link.split("@@");
  if (ep.length > 1) {
    var detail = await loadDetail(ep[0]);
    var eps = detail.episodeItems || [];
    for (var i = 0; i < eps.length; i++) {
      if (eps[i].title === ep[1]) return [{ name: eps[i].title, url: eps[i].videoUrl, playerType: "system", customHeaders: eps[i].customHeaders }];
    }
    if (eps.length) return [{ name: eps[0].title, url: eps[0].videoUrl, playerType: "system", customHeaders: eps[0].customHeaders }];
  }
  return [];
}
