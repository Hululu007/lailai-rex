// Hanime1 for REX (lai_hanime1 v1.0.1) — 2026-12-08 同步猫源真机确认版：三腿解析验收、jina markdown 解析、详情 id 守卫、AI破解改名、標籤独立分类、排行分类
// 2026-12-07 新增：hanime1.me 動畫站。列表 /search?genre=&tags[]=&sort=&page=；
// 详情 /watch?v=<id> 内 <source src="vdownload.hembed.com/<id>-<size>p.mp4?secure=...">
// 多档真实分辨率（1080/720/480 按站方实际给出）；系列走 playlist?list=。
// LTX破解 = 站方「AI解碼」标签（AI 去码档位）；無碼 = 站方「無碼」标签。
// 取数：手机直连优先，失败走 f4-sess dfetch 中转，再兜 jina 渲染。

WidgetMetadata = {
  "id": "lai_hanime1",
  "title": "Hanime1",
  "description": "Hanime1（hanime1.me）：最新上市/最新上傳/AI破解/無碼/裏番/泡麵番/Motion Anime/3DCG/2.5D/2D動畫/AI生成/MMD/Cosplay/排行/他們在看/新番預告，標籤独立分类，真实分辨率档位",
  "author": "lai",
  "version": "1.0.1",
  "requiredVersion": "0.0.1",
  "site": "https://hanime1.me",
  "detailCacheDuration": 180,
  "modules": [
    {
      "title": "最新上市",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "newest"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "最新上傳",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "uploaded"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "AI破解",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "ltx"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "無碼",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "uncensored"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "裏番",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "uraban"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "泡麵番",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "paomian"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "Motion Anime",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "motion"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "3DCG",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "3dcg"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "2.5D",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "25d"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "2D動畫",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "2d"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "AI生成",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "aigen"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "MMD",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "mmd"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "Cosplay",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "cosplay"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "本日排行",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "rankday"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "本週排行",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "rankweek"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "本月排行",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "rankmonth"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "觀看次數",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "views"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "讚好比例",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "likes"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "時長最長",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "longest"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "他們在看",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "watching"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "新番預告",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "previews"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    },
    {
      "title": "標籤",
      "functionName": "loadList",
      "cacheDuration": 180,
      "params": [
        {
          "name": "cat",
          "title": "分类",
          "type": "constant",
          "value": "tags"
        },
        {
          "name": "tag",
          "title": "標籤",
          "type": "enumeration",
          "value": "",
          "enumOptions": [
            {
              "title": "全部標籤",
              "value": ""
            },
            {
              "title": "無碼",
              "value": "無碼"
            },
            {
              "title": "AI解碼",
              "value": "AI解碼"
            },
            {
              "title": "中文字幕",
              "value": "中文字幕"
            },
            {
              "title": "英文字幕",
              "value": "英文字幕"
            },
            {
              "title": "中英字幕",
              "value": "中英字幕"
            },
            {
              "title": "日語",
              "value": "日語"
            },
            {
              "title": "1080p",
              "value": "1080p"
            },
            {
              "title": "4K",
              "value": "4K"
            },
            {
              "title": "60FPS",
              "value": "60FPS"
            },
            {
              "title": "新作",
              "value": "新作"
            },
            {
              "title": "舊作",
              "value": "舊作"
            },
            {
              "title": "巨乳",
              "value": "巨乳"
            },
            {
              "title": "美乳",
              "value": "美乳"
            },
            {
              "title": "女僕",
              "value": "女僕"
            },
            {
              "title": "御姐",
              "value": "御姐"
            },
            {
              "title": "人妻",
              "value": "人妻"
            },
            {
              "title": "熟女",
              "value": "熟女"
            },
            {
              "title": "姐",
              "value": "姐"
            },
            {
              "title": "妹",
              "value": "妹"
            },
            {
              "title": "學園",
              "value": "學園"
            },
            {
              "title": "純愛",
              "value": "純愛"
            },
            {
              "title": "後宮",
              "value": "後宮"
            },
            {
              "title": "百合",
              "value": "百合"
            },
            {
              "title": "扶他",
              "value": "扶他"
            },
            {
              "title": "觸手",
              "value": "觸手"
            },
            {
              "title": "催眠",
              "value": "催眠"
            },
            {
              "title": "3P",
              "value": "3P"
            },
            {
              "title": "內射",
              "value": "內射"
            },
            {
              "title": "口交",
              "value": "口交"
            },
            {
              "title": "乳交",
              "value": "乳交"
            },
            {
              "title": "肛交",
              "value": "肛交"
            },
            {
              "title": "中出",
              "value": "中出"
            },
            {
              "title": "顏射",
              "value": "顏射"
            },
            {
              "title": "潮吹",
              "value": "潮吹"
            },
            {
              "title": "調教",
              "value": "調教"
            },
            {
              "title": "NTR",
              "value": "NTR"
            },
            {
              "title": "出軌",
              "value": "出軌"
            },
            {
              "title": "溫泉",
              "value": "溫泉"
            },
            {
              "title": "泳裝",
              "value": "泳裝"
            },
            {
              "title": "制服",
              "value": "制服"
            },
            {
              "title": "眼鏡",
              "value": "眼鏡"
            },
            {
              "title": "黑絲",
              "value": "黑絲"
            },
            {
              "title": "獸耳",
              "value": "獸耳"
            },
            {
              "title": "女教師",
              "value": "女教師"
            },
            {
              "title": "護士",
              "value": "護士"
            },
            {
              "title": "巫女",
              "value": "巫女"
            },
            {
              "title": "魔法少女",
              "value": "魔法少女"
            },
            {
              "title": "異世界",
              "value": "異世界"
            },
            {
              "title": "復仇",
              "value": "復仇"
            },
            {
              "title": "凌辱",
              "value": "凌辱"
            },
            {
              "title": "強制",
              "value": "強制"
            },
            {
              "title": "痴漢",
              "value": "痴漢"
            },
            {
              "title": "電車",
              "value": "電車"
            },
            {
              "title": "野外",
              "value": "野外"
            },
            {
              "title": "人外",
              "value": "人外"
            },
            {
              "title": "怪物",
              "value": "怪物"
            },
            {
              "title": "機械",
              "value": "機械"
            },
            {
              "title": "孕婦",
              "value": "孕婦"
            },
            {
              "title": "母乳",
              "value": "母乳"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "value": "1"
        }
      ]
    }
  ],
  "search": {
    "title": "搜索",
    "functionName": "search",
    "params": [
      {
        "name": "keyword",
        "title": "关键词",
        "type": "input"
      },
      {
        "name": "page",
        "title": "页码",
        "type": "page"
      }
    ]
  }
};

var SITE = "https://hanime1.me";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
// [id, genre, 固定tag, 固定sort]
var CATS = {
  newest: ["", "", "最新上市"],
  uploaded: ["", "", "最新上傳"],
  ltx: ["", "AI解碼", ""],
  uncensored: ["", "無碼", ""],
  uraban: ["裏番", "", ""],
  paomian: ["泡麵番", "", ""],
  motion: ["Motion Anime", "", ""],
  "3dcg": ["3DCG", "", ""],
  "25d": ["2.5D", "", ""],
  "2d": ["2D動畫", "", ""],
  aigen: ["AI生成", "", ""],
  mmd: ["MMD", "", ""],
  cosplay: ["Cosplay", "", ""],
  rankday: ["", "", "本日排行"],
  rankweek: ["", "", "本週排行"],
  rankmonth: ["", "", "本月排行"],
  views: ["", "", "觀看次數"],
  likes: ["", "", "讚好比例"],
  longest: ["", "", "時長最長"],
  watching: ["", "", "他們在看"],
  previews: ["新番預告", "", ""],
  tags: ["", "", "最新上市"]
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
function isRealHtml(x) {
  if (!x || typeof x !== "string") return false;
  if (/Just a moment|Attention Required/i.test(x)) return false;
  return x.length >= 800;
}
async function fetchText(url, referer) {
  var cur = url;
  for (var hop = 0; hop < 4; hop++) {
    var res = await Widget.http.get(cur, {
      headers: { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8", "Accept-Language": "zh-TW,zh;q=0.9", "Referer": referer || SITE + "/" },
      timeout: 25000
    });
    var hdrs = (res && res.headers) || {};
    var loc = hdrs.location || hdrs.Location || "";
    var body = bodyOf(res);
    if (loc && body.length < 1000) {
      if (loc.indexOf("//") === 0) cur = "https:" + loc;
      else if (loc.charAt(0) === "/") cur = cur.replace(/^(https?:\/\/[^/]+).*/, "$1") + loc;
      else cur = loc;
      continue;
    }
    if (body && body.length > 200) return body;
    throw new Error("空回应");
  }
  throw new Error("跳转过多");
}
// 三腿取数按解析结果验收（2026-12-08 同步猫源真机确认版）：
// 旧版按长度判定真页会误收拦截页；jina 回 markdown 需单独解析。
async function fetchParsed(url, parser) {
  var legs = [
    function () { return fetchText(url); },
    function () { return Widget.http.get(DFETCH + encodeURIComponent(url), { headers: { "User-Agent": UA }, timeout: 25000 }).then(function (r) { return bodyOf(r); }); },
    function () { return fetchText("https://r.jina.ai/" + url); }
  ];
  var lastHtml = "";
  var lastParsed = null;
  for (var i = 0; i < legs.length; i++) {
    var html = "";
    try { html = await legs[i](); } catch (e) { html = ""; }
    if (!html) continue;
    lastHtml = html;
    var parsed = null;
    try { parsed = parser(html); } catch (e) { parsed = null; }
    lastParsed = parsed;
    var ok = Array.isArray(parsed) ? parsed.length > 0 : !!parsed;
    if (ok) return { html: html, parsed: parsed };
  }
  return { html: lastHtml, parsed: lastParsed };
}
async function getHtml(url) {
  var r = await fetchParsed(url, function (h) { return h && h.length > 200 ? [1] : []; });
  return r.html || "";
}

function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<a[^>]+href="(?:https:\/\/hanime1\.me)?\/watch\?v=(\d+)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var id = m[1];
    if (seen[id]) continue;
    var inner = m[2];
    var picM = inner.match(/<img[^>]+src="([^"]+)"/i);
    var titleM = inner.match(/home-rows-videos-title">([\s\S]*?)<\/div>/i) || inner.match(/<div class="title">([\s\S]*?)<\/div>/i);
    if (!titleM && !picM) continue;
    seen[id] = true;
    var durl = SITE + "/watch?v=" + id;
    var pic = picM ? picM[1].replace(/&amp;/g, "&") : "";
    out.push({
      id: durl,
      type: "url",
      title: clean(titleM ? titleM[1] : ("Hanime1 " + id)).replace(/\bssrbtn\b\s*/gi, ""),
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: durl,
      description: "",
      mediaType: "movie"
    });
  }
  if (out.length) return out;
  var mre = /\[\!\[Image \d+\]\(([^)]+)\)([^\]]*)\]\(https:\/\/hanime1\.me\/watch\?v=(\d+)\)/g;
  while ((m = mre.exec(html)) !== null) {
    var mid = m[3];
    if (seen[mid]) continue;
    seen[mid] = true;
    var mdurl = SITE + "/watch?v=" + mid;
    var mname = clean(m[2]).replace(/^[\d:]+\s+_thumb\\?_up_\s+\d+%\s+\S+次\s+ssrbtn\s*/i, "");
    out.push({ id: mdurl, type: "url", title: mname || ("Hanime1 " + mid), posterPath: m[1], coverUrl: m[1], backdropPath: m[1], link: mdurl, description: "", mediaType: "movie" });
  }
  if (out.length) return out;
  var pre = /\[([^\]]{2,})\]\(https:\/\/hanime1\.me\/watch\?v=(\d+)\)/g;
  while ((m = pre.exec(html)) !== null) {
    var pid = m[2];
    if (seen[pid]) continue;
    seen[pid] = true;
    var pdurl = SITE + "/watch?v=" + pid;
    out.push({ id: pdurl, type: "url", title: clean(m[1]) || ("Hanime1 " + pid), posterPath: "", coverUrl: "", backdropPath: "", link: pdurl, description: "", mediaType: "movie" });
  }
  return out;
}

function buildSearchUrl(catId, page, params) {
  var cat = CATS[catId] || ["", "", ""];
  var genre = t(params.genre) || cat[0];
  var tag = t(params.tag) || cat[1];
  var sort = t(params.sort) || cat[2];
  var duration = t(params.duration);
  var u = SITE + "/search?query=&type=";
  u += "&genre=" + encodeURIComponent(genre);
  u += "&tags%5B%5D=" + encodeURIComponent(tag);
  u += "&sort=" + encodeURIComponent(sort);
  u += "&date=&duration=" + encodeURIComponent(duration);
  if (page > 1) u += "&page=" + page;
  return u;
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (taxId && /\/watch\?v=/i.test(taxId)) return [];
  if (taxId && (/search\?/i.test(taxId) || /playlist\?/i.test(taxId))) {
    try {
      var u0 = taxId.split("#")[0];
      if (page > 1 && u0.indexOf("page=") < 0) u0 += (u0.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
      var r0 = await fetchParsed(u0, parseCards);
      var l0 = r0.parsed || [];
      return l0.length ? l0 : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (e) { return [{ id: "empty", type: "url", title: "没有找到相关影片" }]; }
  }
  var catId = t(params.cat || "newest") || "newest";
  var url = buildSearchUrl(catId, page, params);
  try {
    var rr2 = await fetchParsed(url, parseCards);
    var list = rr2.parsed || [];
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
  var url = SITE + "/search?query=" + encodeURIComponent(kw) + "&type=&genre=&tags%5B%5D=&sort=&date=&duration=" + (page > 1 ? "&page=" + page : "");
  try {
    var rs = await fetchParsed(url, parseCards);
    var list = rs.parsed || [];
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function parseSources(html, wantId) {
  if (wantId) {
    var og = html.match(/og:url" content="https:\/\/hanime1\.me\/watch\?v=(\d+)"/i);
    if (og && og[1] !== String(wantId)) return [];
  }
  var out = [];
  var re = /<source[^>]+src="([^"]+)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var tag = m[0];
    var src = m[1].replace(/&amp;/g, "&");
    var sizeM = tag.match(/size="(\d+)"/i) || src.match(/-(\d+)p\.mp4/i);
    var h = sizeM ? parseInt(sizeM[1], 10) : 0;
    out.push({ url: src, h: h, name: h ? (h + "p") : "MP4" });
  }
  if (!out.length) {
    var re3 = /\[Video \d+\]\((https:\/\/vdownload\.hembed\.com\/[^)]+\.mp4[^)]*)\)/gi;
    while ((m = re3.exec(html)) !== null) {
      var sm = m[1].match(/-(\d+)p\.mp4/i);
      var hh = sm ? parseInt(sm[1], 10) : 0;
      out.push({ url: m[1], h: hh, name: hh ? (hh + "p") : "MP4" });
    }
  }
  if (wantId) {
    out = out.filter(function (s) {
      var mm = s.url.match(/vdownload\.hembed\.com\/(\d+)-\d+p\.mp4/i);
      return !mm || mm[1] === String(wantId);
    });
  }
  out.sort(function (a, b) { return b.h - a.h; });
  return out;
}

async function loadDetail(link) {
  var durl = String(link || "");
  var idM = durl.match(/watch\?v=(\d+)/);
  var vid = idM ? idM[1] : "";
  if (vid) durl = SITE + "/watch?v=" + vid;
  var rd = await fetchParsed(durl, function (h) { return parseSources(h, vid); });
  var html = rd.html || "";
  var titleM = html.match(/<title>([^<]+)<\/title>/i) || html.match(/###\s*(?:\[[^\]]*\]\s*)?([^\n]+)/);
  var name = clean(titleM ? titleM[1] : "").replace(/\s*-\s*H動漫.*$/i, "").replace(/\s*-\s*Hanime1.*$/i, "") || ("Hanime1 " + vid);
  var pic = ((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "").replace(/&amp;/g, "&");
  var genreItems = [];
  var gseen = {};
  var tagRe = /tags%5B%5D=([^"&]+)/gi;
  var tm;
  while ((tm = tagRe.exec(html)) !== null) {
    var tn = "";
    try { tn = decodeURIComponent(tm[1]); } catch (e) { tn = tm[1]; }
    if (!tn || gseen[tn]) continue;
    gseen[tn] = true;
    var gl = SITE + "/search?query=&type=&genre=&tags%5B%5D=" + encodeURIComponent(tn) + "&sort=&date=&duration=";
    genreItems.push({ id: gl, title: tn, link: gl });
    if (genreItems.length >= 24) break;
  }
  var peoples = [];
  var studioM = html.match(/search\?query=([^"&]+)&type=studio/i);
  if (studioM) {
    var sn = "";
    try { sn = decodeURIComponent(studioM[1]); } catch (e) { sn = studioM[1]; }
    var sl = SITE + "/search?query=" + encodeURIComponent(sn) + "&type=studio";
    peoples.push({ id: sl, title: sn, name: sn, link: sl, role: "制作" });
  }
  var episodes = [];
  var sources = rd.parsed || parseSources(html, vid);
  for (var i = 0; i < sources.length; i++) {
    episodes.push({
      id: durl + "@@" + sources[i].name,
      type: "url",
      title: sources[i].name,
      videoUrl: sources[i].url,
      playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": SITE + "/" }
    });
  }
  // 系列：playlist 里的其他集（集 id 带 watch id，loadResource 现解析最高档）
  var plM = html.match(/playlist\?list=([^"&]+)/i);
  if (plM) {
    try {
      var plr = await fetchParsed(SITE + "/playlist?list=" + plM[1] + "&sort=oldest", parseCards);
      var cards = plr.parsed || [];
      var n = 0;
      for (var ci = 0; ci < cards.length; ci++) {
        var cid = (cards[ci].link.match(/watch\?v=(\d+)/) || [])[1] || "";
        if (!cid || cid === vid) continue;
        n++;
        episodes.push({
          id: cards[ci].link + "@@series",
          type: "url",
          title: "系列" + n + " · " + cards[ci].title.slice(0, 24),
          videoUrl: "",
          playerType: "system"
        });
        if (n >= 24) break;
      }
    } catch (e) {}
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
    var durl = atIdx > 0 ? rawLink.slice(0, atIdx) : rawLink;
    var want = atIdx > 0 ? rawLink.slice(atIdx + 2) : "";
    if (!/watch\?v=/.test(durl)) return [];
    var dd = await loadDetail(durl);
    var eps = (dd && dd.episodeItems) || [];
    var out = [];
    for (var i = 0; i < eps.length; i++) {
      var e = eps[i] || {};
      if (!e.videoUrl) continue;
      if (want && want !== "series" && e.title !== want) continue;
      out.push({ name: String(e.title || "播放"), url: e.videoUrl, playerType: "system", customHeaders: e.customHeaders || { "User-Agent": UA, "Referer": SITE + "/" } });
    }
    return out;
  } catch (e) { return []; }
}
