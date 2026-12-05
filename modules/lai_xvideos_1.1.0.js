// XVideos for REX (lai_xvideos v1.1.0)
// 2026-12-06 重写：分类扩到站方 /c/ 全量 38 个；色情明星改枚举筛选小卡片
// （48 位，点卡看她的全部作品）；播放解析改走完整 hls.m3u8 主单（站方
// setVideoHLS 给的是 hls_low 低清主单，只有 480/360），按真实变体出
// 1080p/720p 等清晰度集。频道页视频为 JS 加载、服务端取不到，未做。

var STARS = [["Violet Myers", "violet-myers"], ["Riley Reid 1 Model", "riley-reid-1-model"], ["Willow Ryder", "willow-ryder"], ["Vivian Taylor", "vivian-taylor"], ["Abella Danger", "abella-danger"], ["Cory Chase", "cory-chase"], ["Kenzie Reeves", "kenzie-reeves"], ["Mandy Muse", "mandy-muse"], ["Leana Lovings", "leana-lovings"], ["Coco Lovelock", "coco-lovelock"], ["Lexis Star", "lexis-star"], ["Angel Youngs", "angel-youngs"], ["Kali Rose 1", "kali-rose-1"], ["Eliza Ibarra", "eliza-ibarra"], ["Lauren Phillips1", "lauren-phillips1"], ["Lulu Chu", "lulu-chu"], ["Angela White1", "angela-white1"], ["Roxie Sinner", "roxie-sinner"], ["Kayley Gunner", "kayley-gunner"], ["Lana Rhoades", "lana-rhoades"], ["Reallenapaul1", "reallenapaul1"], ["Lexi Luna", "lexi-luna"], ["Charli O", "charli-o"], ["Gabbie Carter", "gabbie-carter"], ["Lily Starfire", "lily-starfire"], ["Jane Wilde", "jane-wilde"], ["Lily Lou", "lily-lou"], ["Sharon Darling", "sharon-darling"], ["Molly Little", "molly-little"], ["Dylann Vox", "dylann-vox"], ["Adriana Chechik", "adriana-chechik"], ["Val Steele", "val-steele"], ["Kira Perez", "kira-perez"], ["Misty Meaner1", "misty-meaner1"], ["Gem Jewels", "gem-jewels"], ["Macy Meadows", "macy-meadows"], ["Abigail Morris", "abigail-morris"], ["Eden Ivy2", "eden-ivy2"], ["Melody Marks", "melody-marks"], ["Emily Willis", "emily-willis"], ["Kira Noir3", "kira-noir3"], ["Jewelz Blu1", "jewelz-blu1"], ["Pennybarber9", "pennybarber9"], ["Chloe Temple", "chloe-temple"], ["Brianna Beach", "brianna-beach"], ["Jenna Starr", "jenna-starr"], ["Hazel Moore", "hazel-moore"], ["Karlee Grey", "karlee-grey"]];
var STAR_ENUM_OPTS = [];
for (var _si = 0; _si < STARS.length; _si++) { STAR_ENUM_OPTS.push({ title: STARS[_si][0], value: STARS[_si][1] }); }
var CATS = [["/c/AI-239", "AI"], ["/c/Amateur-65", "素人"], ["/c/Anal-12", "肛交"], ["/c/Arab-159", "阿拉伯"], ["/c/Asian_Woman-32", "亚洲"], ["/c/ASMR-229", "ASMR"], ["/c/Ass-14", "屁股"], ["/c/bbw-51", "胖妹"], ["/c/Bi_Sexual-62", "双性"], ["/c/Big_Ass-24", "大屁股"], ["/c/Big_Cock-34", "大屌"], ["/c/Big_Tits-23", "巨乳"], ["/c/Black_Woman-30", "黑人"], ["/c/Blonde-20", "金发"], ["/c/Blowjob-15", "口交"], ["/c/Brunette-25", "棕发"], ["/c/Cam_Porn-58", "直播"], ["/c/Creampie-40", "中出"], ["/c/Cuckold-237", "绿帽"], ["/c/Cumshot-18", "射精"], ["/c/Femdom-235", "女性支配"], ["/c/Fisting-165", "拳交"], ["/c/Fucked_Up_Family-81", "家庭"], ["/c/Gangbang-69", "群交"], ["/c/Gapes-167", "扩张"], ["/c/Indian-89", "印度"], ["/c/Interracial-27", "跨种族"], ["/c/Latina-16", "拉丁"], ["/c/Lesbian-26", "蕾丝"], ["/c/Lingerie-83", "内衣"], ["/c/Mature-38", "成熟"], ["/c/Milf-19", "熟女"], ["/c/Oiled-22", "抹油"], ["/c/Redhead-31", "红发"], ["/c/Solo_and_Masturbation-33", "自慰"], ["/c/Squirting-56", "潮吹"], ["/c/Stockings-28", "丝袜"], ["/c/Teen-13", "少女"]];

WidgetMetadata = {
  id: "lai_xvideos",
  title: "XVideos",
  description: "XVideos：最新/亚洲/巨乳/大屁股等 38 个分类 + 色情明星筛选，1080p/720p 清晰度可选",
  author: "lai",
  version: "1.1.0",
  requiredVersion: "0.0.1",
  site: "https://www.xvideos.com",
  detailCacheDuration: 180,
  modules: [
    {
      title: "最新",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/new" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "AI",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/AI-239" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "素人",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Amateur-65" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "肛交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Anal-12" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "阿拉伯",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Arab-159" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "亚洲",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Asian_Woman-32" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "ASMR",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/ASMR-229" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "屁股",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Ass-14" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "胖妹",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/bbw-51" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "双性",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Bi_Sexual-62" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "大屁股",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Big_Ass-24" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "大屌",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Big_Cock-34" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "巨乳",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Big_Tits-23" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "黑人",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Black_Woman-30" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "金发",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Blonde-20" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "口交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Blowjob-15" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "棕发",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Brunette-25" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "直播",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Cam_Porn-58" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "中出",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Creampie-40" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "绿帽",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Cuckold-237" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "射精",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Cumshot-18" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "女性支配",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Femdom-235" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "拳交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Fisting-165" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "家庭",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Fucked_Up_Family-81" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "群交",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Gangbang-69" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "扩张",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Gapes-167" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "印度",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Indian-89" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "跨种族",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Interracial-27" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "拉丁",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Latina-16" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "蕾丝",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Lesbian-26" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "内衣",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Lingerie-83" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "成熟",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Mature-38" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "熟女",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Milf-19" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "抹油",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Oiled-22" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "红发",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Redhead-31" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "自慰",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Solo_and_Masturbation-33" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "潮吹",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Squirting-56" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "丝袜",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Stockings-28" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "少女",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "/c/Teen-13" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "色情明星",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "cat", title: "分类", type: "constant", value: "pornstars" },
        { name: "star", title: "色情明星", type: "enumeration", value: "violet-myers", enumOptions: STAR_ENUM_OPTS },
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

var SITE = "https://www.xvideos.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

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
function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.7",
    "Referer": referer || SITE + "/"
  };
}
async function fetchText(url, referer) {
  var cur = url;
  for (var hop = 0; hop < 4; hop++) {
    var res = await Widget.http.get(cur, { headers: pageHeaders(referer), timeout: 25000 });
    var hdrs = (res && res.headers) || {};
    var loc = hdrs.location || hdrs.Location || "";
    var body = bodyOf(res);
    if (loc && body.length < 1000) {
      if (loc.indexOf("//") === 0) cur = "https:" + loc;
      else if (loc.charAt(0) === "/") cur = cur.replace(/^(https?:\/\/[^/]+).*/, "$1") + loc;
      else cur = loc;
      referer = url;
      continue;
    }
    if (body && body.length > 200) return body;
    throw new Error("空回应");
  }
  throw new Error("跳转过多");
}

function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<p class="title"><a href="(\/video[^"]+)"[^>]*title="([^"]*)"/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var durl = SITE + m[1];
    if (seen[durl]) continue;
    seen[durl] = true;
    var win = html.slice(Math.max(0, m.index - 1400), m.index + 400);
    var imgM = win.match(/data-src="([^"]+)"/) || win.match(/<img[^>]+src="([^"]+)"/);
    var durM = win.match(/class="duration"[^>]*>([^<]+)</);
    var pic = imgM ? imgM[1] : "";
    out.push({
      id: durl,
      type: "url",
      title: clean(m[2]),
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: durl,
      description: durM ? clean(durM[1]) : "",
      mediaType: "movie"
    });
  }
  return out;
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (taxId && /\/pornstars\/[a-z0-9-]+/i.test(taxId)) {
    try {
      var shtml = await fetchText(taxId.split("?")[0] + (page > 1 ? "?p=" + (page - 1) : ""));
      var slist = parseCards(shtml);
      return slist.length ? slist : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (e) { return [{ id: "empty", type: "url", title: "没有找到相关影片" }]; }
  }
  if (taxId && /\/c\/[^/]+/i.test(taxId)) {
    try {
      var chtml = await fetchText(taxId.split("?")[0] + (page > 1 ? "/" + (page - 1) : ""));
      var clist = parseCards(chtml);
      return clist.length ? clist : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (e) { return [{ id: "empty", type: "url", title: "没有找到相关影片" }]; }
  }
  var tid = t(params.cat || "/new") || "/new";
  var url;
  if (tid === "pornstars") {
    var star = t(params.star || "");
    var okStar = false;
    for (var si = 0; si < STARS.length; si++) if (STARS[si][1] === star) { okStar = true; break; }
    if (!okStar) star = STARS[0][1];
    url = SITE + "/pornstars/" + star + (page > 1 ? "?p=" + (page - 1) : "");
  } else if (tid === "/new") {
    url = SITE + "/new/" + page;
  } else {
    url = SITE + tid + (page > 1 ? "/" + (page - 1) : "");
  }
  try {
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "载入失败: " + msg.slice(0, 50), description: msg + " | URL: " + url }];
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
  var url = SITE + "/?k=" + encodeURIComponent(kw) + "&p=" + (page - 1);
  try {
    var html = await fetchText(url);
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function variantsOfMaster(master, baseUrl) {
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
      var t2 = lines[j].replace(/^\s+|\s+$/g, "");
      if (t2) { url = t2; break; }
    }
    if (!url) continue;
    if (!/^https?:\/\//i.test(url)) {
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

async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = SITE + (durl.charAt(0) === "/" ? durl : "/" + durl);
  var html = await fetchText(durl);
  function pick(re) { var m = html.match(re); return m ? m[1] : ""; }
  var name = clean(pick(/setVideoTitle\(['"]([^'"]+)['"]\)/) || pick(/<title>([^<]+)<\/title>/));
  var pic = pick(/setThumbUrl\(['"]([^'"]+)['"]\)/) || pick(/og:image" content="([^"]+)"/);
  var hlsLow = pick(/setVideoHLS\(['"]([^'"]+)['"]\)/);
  var mp4High = pick(/setVideoUrlHigh\(['"]([^'"]+)['"]\)/);
  var episodes = [];
  if (hlsLow) {
    var fullMaster = hlsLow.replace(/hls_low\.m3u8/, "hls.m3u8");
    var master = "";
    try { master = await fetchText(fullMaster, durl); } catch (e) { master = ""; }
    var vars = variantsOfMaster(master, fullMaster);
    if (!vars.length) {
      try { master = await fetchText(hlsLow, durl); } catch (e) { master = ""; }
      vars = variantsOfMaster(master, hlsLow);
    }
    var hi = vars.filter(function (v) { return v.h >= 720; });
    var use = hi.length ? hi : vars;
    for (var vi = 0; vi < use.length; vi++) {
      episodes.push({
        id: durl + "@@" + use[vi].name,
        type: "url",
        title: use[vi].name,
        videoUrl: use[vi].url,
        playerType: "system",
        customHeaders: { "User-Agent": UA, "Referer": SITE + "/" }
      });
    }
    if (!episodes.length) episodes.push({ id: durl + "@@正片", type: "url", title: "正片", videoUrl: hlsLow, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } });
  }
  if (!episodes.length && mp4High) episodes.push({ id: durl + "@@MP4", type: "url", title: "MP4", videoUrl: mp4High, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } });
  var genreItems = [];
  var gseen = {};
  var catRe = /href="(\/c\/([^"]+))"[^>]*>([^<]+)</g;
  var cm;
  while ((cm = catRe.exec(html)) !== null) {
    if (gseen[cm[2]]) continue;
    gseen[cm[2]] = true;
    var gname = "";
    for (var gi = 0; gi < CATS.length; gi++) if (CATS[gi][0] === cm[1]) { gname = CATS[gi][1]; break; }
    genreItems.push({ id: SITE + cm[1], title: gname || clean(cm[3]), link: SITE + cm[1] });
  }
  var peoples = [];
  var pseen = {};
  var acRe = /href="\/pornstars\/([a-z0-9-]+)"/g;
  var am;
  while ((am = acRe.exec(html)) !== null) {
    if (pseen[am[1]]) continue;
    pseen[am[1]] = true;
    var aname = am[1].replace(/-/g, " ");
    for (var ai = 0; ai < STARS.length; ai++) if (STARS[ai][1] === am[1]) { aname = STARS[ai][0]; break; }
    peoples.push({ id: SITE + "/pornstars/" + am[1], title: aname, name: aname, link: SITE + "/pornstars/" + am[1], role: "演员" });
  }
  var ret = {
    id: durl,
    type: "detail",
    title: name,
    posterPath: pic,
    coverUrl: pic,
    backdropPath: pic,
    description: name,
    link: durl,
    mediaType: "movie",
    episodeItems: episodes.length ? episodes : [{ id: durl + "@@正片", type: "url", title: "正片", videoUrl: "" }]
  };
  if (genreItems.length) ret.genreItems = genreItems;
  if (peoples.length) ret.peoples = peoples;
  return ret;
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
      var eps0 = (dd0 && dd0.episodeItems) || [];
      var out0 = [];
      for (var ei = 0; ei < eps0.length; ei++) {
        var ep0 = eps0[ei] || {};
        if (wantLab && ep0.title !== wantLab) continue;
        if (ep0.videoUrl) out0.push({ name: ep0.title || "播放", url: ep0.videoUrl, playerType: ep0.playerType || "system", customHeaders: ep0.customHeaders });
      }
      if (out0.length) return out0;
    }
    return [];
  } catch (e) { return []; }
}
