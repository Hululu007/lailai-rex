// 123AV for REX v4.1.4（2026-12-06）：按真机能播的 3.2.4 骨架——单 loadList 派发、抓取中转先行+兜底并行、
// 失败返回错误项（不回 []，App 对空数组显示“暂时无法加载”且看不到原因）、项带 type:"url"+封面三件套。
// 抓取：自有 Vercel 中转 av123-jina 先行（20 秒超时），失败再直连+手机 jina+中转重试并行兜底；
// 同 URL 并发合并 + 60 秒内复用，防首页多区突发打爆并发；抓取失败把原因写进错误项。
// 后端 https://123av.com/cn/。全分类 + 类别/女演员（热门前100中文名）/制作商/系列索引；
// 点按演员/类别走 tapDispatch 下拉加载；详情 AVDB 样式；播放现解析出全部清晰度，无码流出优先。
// 作者：lai

WidgetMetadata = {
  id: "123av_makka_play",
  title: "123AV",
  description: "123AV（123av.com）：新发布/热门/有码/无码/无码流出与全部类别、演员、片商、系列，详情带演员分类卡片，播放现解析出全部清晰度",
  author: "lai",
  version: "4.1.4",
  requiredVersion: "0.0.1",
  site: "https://123av.com",
  detailCacheDuration: 180,
  modules: [
    {
      title: "搜寻番号",
      functionName: "searchByCode",
      cacheDuration: 60,
      params: [
        { name: "keyword", title: "番号", type: "input", value: "" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码流出",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "uncensored-leaked" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "新发布",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "new" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "热门",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "hot" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "最近更新",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "recent" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "巨乳",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "genres/big-tits" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "大屁股",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "genres/big-ass" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "有码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "censored" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "无码",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "uncensored" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "Jable",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "jable" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "全部观看",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "周期",
          type: "enumeration",
          value: "all?sort=today",
          enumOptions: [
            { title: "今日观看", value: "all?sort=today" },
            { title: "本周观看", value: "all?sort=week" },
            { title: "本月观看", value: "all?sort=month" }
          ]
        },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "类别",
      functionName: "loadList",
      cacheDuration: 3600,
      params: [
        { name: "path", title: "列表", type: "constant", value: "genres-index" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "女演员",
      functionName: "loadList",
      cacheDuration: 3600,
      params: [
        { name: "path", title: "列表", type: "constant", value: "actresses-index" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "制作商",
      functionName: "loadList",
      cacheDuration: 3600,
      params: [
        { name: "path", title: "列表", type: "constant", value: "makers-index" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    {
      title: "系列",
      functionName: "loadList",
      cacheDuration: 3600,
      params: [
        { name: "path", title: "列表", type: "constant", value: "series-index" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    }
  ],
  search: {
    title: "搜索",
    functionName: "search",
    params: [
      { name: "keyword", title: "番号", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

var BASE = "https://123av.com";
var JINA = "https://r.jina.ai/";
var RELAY = "https://av123-jina-acme-a76e1.vercel.app/api/fetch";
var LANG = "cn";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

// 演员中文名对照（热门前100，番号桥接核对；表外回退英文名）
var ACTRESS_CN = {
  'ai-uehara': '上原亚衣',
  'aika-yamagishi': '山岸逢花',
  'aizawa-miyu': '逢泽美优',
  'akari-minase': '皆濑明里',
  'akari-mitani': '美谷朱里',
  'alice-nanase': '七濑爱丽丝',
  'alice-otsu': '乙爱丽丝',
  'amiri-saito': '斋藤亚美里',
  'angel-moe': '天使萌',
  'anri-okita': '冲田杏梨',
  'aoi-ibuki': '葵伊吹',
  'aozora-hikari': '青空光',
  'arina-hashimoto': '新有菜',
  'asahi-mizuno': '水野朝阳',
  'aya-konami': '凉宫遥香',
  'eimi-fukada': '深田咏美',
  'haruyo-mocha': '春阳萌香',
  'hazuki-noa': '羽月乃苍',
  'hebei-ayaka': '河北彩花',
  'hibiki-ohtsuki': '大槻响',
  'hikaru-miyanishi': '宫西光',
  'hinako-mori': '森日向子',
  'honjo-bell': '本庄铃',
  'honoka-tsujii': '辻井穗香',
  'ichika-hoshimiya': '星宫一花',
  'ichika-matsumoto': '松本一香',
  'jinguji-nao': '神宫寺奈绪',
  'kaede-fua': '枫芙爱',
  'kaede-karen': '枫可怜',
  'kana-momonogi': '桃乃木香奈',
  'kana-morisawa-kanako-iioka': '森泽佳奈',
  'kanna-misaki': '美咲佳奈',
  'karen-yuzuriha': '楪可怜',
  'kasumi-tsukino': '月野香澄',
  'kinoshita-himari-hanazawa-himari': '木下日葵',
  'kominato-yotsuba': '小凑四叶',
  'koyoi-konan': '小宵虎南',
  'kui-sunao': '九井苏娜欧',
  'lima-arai': '新井莉麻',
  'louisa-tsukizuki': '都月琉纱',
  'mai-tsubasa': '翼舞',
  'mary-tachibana': '橘玛丽',
  'meguri-minoshima': '美之岛巡',
  'mei-itsukaichi': '五日市芽衣',
  'mei-miyajima': '宫岛芽衣',
  'mei-satsuki': '沙月芽衣',
  'mei-washio': '鹫尾芽衣',
  'mia-nanasawa': '七泽美亚',
  'mina-kitano': '北野未奈',
  'minami-aizawa': '相泽南',
  'minazuki-hikaru': '皆月光',
  'mitsuha-chiharu': '三叶千春',
  'mitsuri-nagahama': '长滨蜜里',
  'miu-shiramine': '白峰美羽',
  'miura-sakura': '水卜樱',
  'mizubata-asami': '水端麻美',
  'mizuki-yayoi-1': '弥生美月',
  'momo-sakurazora': '樱空桃',
  'momona-koibuchi': '恋渕桃菜',
  'nana-yagi': '八木奈奈',
  'nanami-tina': '七海蒂娜',
  'nanatsumori-riri': '七森莉莉',
  'nao-satsuki-1': '彩月七绪',
  'nene-tanaka': '田中宁宁',
  'nene-yoshitaka': '吉高宁宁',
  'niimura-akari': '新村晶',
  'non-kobana': '小花暖',
  'perfume': '香水纯',
  'poop-1': 'うんぱい',
  'rara-anzai': '安斋拉拉',
  'rei-kamiki': '神木丽',
  'riho-fujimori': '藤森里穗',
  'ririko-kinoshita': '木下凛凛子',
  'rokka-ono': '小野六花',
  'sarina-momonaga': '百永纱里奈',
  'satsuki-ena': '沙月惠奈',
  'sayama-love': '佐山爱',
  'shinoda-yu': '篠田优',
  'shirakami-sakika': '白上咲花',
  'sumire-kuramoto': '仓本菫',
  'suzume-mino': '美乃雀',
  'suzumori-remu': '凉森玲梦',
  'suzumura-airi': '铃村爱里',
  'tour-megu-fujiura': '藤浦惠',
  'tsubaki-sannomiya': '三宫椿',
  'tsukasa-aoi': '葵司',
  'umi-yakake': '八挂海',
  'waka-misono': '美园和花',
  'walnut-sakura': '胡桃樱花',
  'yamate-pear-love': '山手梨爱',
  'yamitsu-rin': '八蜜凛',
  'yua-mikami': '三上悠亚',
  'yui-hatano': '波多野结衣',
  'yui-tenma': '天马唯',
  'yuika-onozaka': '小野坂唯香',
  'yuko-ono': '小野夕子',
  'yumeno-aika': '梦乃爱华',
  'yuna-ogura': '小仓由菜',
  'yuria-yoshine': '吉根由莉爱',
};
function actressCnName(slug, fallback) { return ACTRESS_CN[slug] || fallback || slug; }
function t(v) {
  return String(v == null ? "" : v).trim();
}

function stripTags(s) {
  return t(String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
}

function decodeEntities(s) {
  return String(s || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Referer": referer || BASE + "/" + LANG + "/"
  };
}

function isChallenge(html) {
  var s = String(html || "");
  if (/<title[^>]*>\s*Just a moment/i.test(s)) return true;
  if (/verify you are human/i.test(s.slice(0, 800))) return true;
  return false;
}

function bodyOk(body) {
  // 必须是本站页面（jina 报错/限流页不含 123av 标记，不能误判为成功）
  return body && body.length > 200 && !isChallenge(body) && /123av/i.test(body);
}

function sleepMs(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

// 手机直连 jina（单次兜底）：免费额度按 IP 限流，手机侧只作最后兜底
function delayMs(ms) {
  return new Promise(function (resolve) {
    if (typeof setTimeout === "function") setTimeout(resolve, ms);
    else resolve();
  });
}
// 带硬时限的 GET：连接挂死时 Widget.http 的 Promise 可能永不返回，
// 用 setTimeout 竞速保证调用方一定能在时限内拿到结果（超时回 null）。
async function httpGetCapped(url, opts, capMs) {
  // 真机诊断（4.1.2）：setTimeout 竞速在真机即时触发，三腿 1ms 全灭。
  // 改回 3.2.4 骨架的直取：只靠 Widget.http 自带 timeout 选项兜底，不再用 setTimeout 竞速。
  try {
    var o = opts || {};
    if (!o.timeout) o.timeout = capMs || 15000;
    var r = await Widget.http.get(url, o);
    return r || null;
  } catch (e) { return null; }
}

async function fetchViaJina(url) {
  try {
    var res = await httpGetCapped(JINA + url, {
      headers: { "User-Agent": UA, "Accept": "text/html,*/*", "x-respond-with": "html" },
      timeout: 15000
    }, 10000);
    var data = res && res.data != null ? String(res.data) : "";
    return data.length > 200 ? data : "";
  } catch (e) {
    return "";
  }
}

// 自有中转（Vercel 服务器端调 jina）：手机直连 jina 时运营商共享 IP 额度被打满，中转出口不受影响
async function fetchViaRelay(url, mode, referer) {
  var relayUrl = RELAY + "?u=" + encodeURIComponent(url);
  if (mode) relayUrl += "&m=" + mode;
  if (referer) relayUrl += "&r=" + encodeURIComponent(referer);
  try {
    var res = await httpGetCapped(relayUrl, { headers: { "User-Agent": UA, "Accept": "*/*" }, timeout: 20000 }, 20000);
    var data = res && res.data != null ? String(res.data) : "";
    return data;
  } catch (e) {
    return "";
  }
}

// 页面抓取：中转优先，手机 jina 排队通道兜底，最后直连；失败回 "" 不抛错
function errItem(msg) {
  return { id: "err", type: "url", title: "载入失败: " + String(msg || "").slice(0, 50), description: String(msg || "") };
}
function emptyItem() {
  return { id: "empty", type: "url", title: "没有找到相关影片" };
}

// 抓取三通道全并行（中转/直连/手机 jina），先回有效页面的赢；总时限 12 秒硬兜底，
// 到时抛错转错误项，绝不无限等（连接挂死时 Widget.http 可能永不返回）。
function raceOk(promises) {
  return new Promise(function (resolve) {
    var pending = promises.length;
    var done = false;
    function settle(v) {
      if (done) return;
      if (v) { done = true; resolve(v); return; }
      pending -= 1;
      if (pending <= 0) { done = true; resolve(""); }
    }
    for (var i = 0; i < promises.length; i++) {
      promises[i].then(settle, function () { settle(""); });
    }
  });
}
// 页面抓取：中转先行（中转健康时 1-4 秒回，不必三腿齐发打爆手机并发与 jina 额度），
// 中转失败再直连+手机 jina+中转重试并行兜底；同 URL 并发合并、成功页 60 秒内复用。
var FETCH_CACHE = {};
var FETCH_INFLIGHT = {};
async function fetchText(url) {
  var hit = FETCH_CACHE[url];
  if (hit && Date.now() - hit.ts < 60000) return hit.body;
  if (FETCH_INFLIGHT[url]) return FETCH_INFLIGHT[url];
  var p = fetchTextInner(url);
  FETCH_INFLIGHT[url] = p;
  try {
    var b = await p;
    FETCH_CACHE[url] = { ts: Date.now(), body: b };
    return b;
  } finally { delete FETCH_INFLIGHT[url]; }
}
async function fetchTextInner(url) {
  var t0 = Date.now();
  var state = { relay: "未回", direct: "未回", jina: "未回" };
  function tracked(name, p) {
    return Promise.resolve(p).then(function (b) {
      state[name] = bodyOk(b) ? "OK" : "len=" + String(b || "").length;
      return bodyOk(b) ? b : "";
    }, function () { state[name] = "ERR"; return ""; });
  }
  var rb = await tracked("relay", fetchViaRelay(url));
  if (rb) return rb;
  var directP = tracked("direct", (async function () {
    var res = await httpGetCapped(url, { headers: pageHeaders(BASE + "/" + LANG + "/"), timeout: 15000 }, 10000);
    return res && res.data != null ? String(res.data) : "";
  })());
  var jinaP = tracked("jina", fetchViaJina(url));
  var relay2P = tracked("relay", fetchViaRelay(url));
  var body = await raceOk([directP, jinaP, relay2P]);
  if (body) return body;
  throw new Error("中转:" + state.relay + " 直连:" + state.direct + " jina:" + state.jina + " " + (Date.now() - t0) + "ms | " + url);
}

function absUrl(href) {
  var s = t(href).split("#")[0];
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  if (s.charAt(0) === "/") return BASE + s;
  return BASE + "/" + s;
}

// 任意链接 → 站内路径（/cn/...）；非本站返回 ""
function sitePath(href) {
  var s = t(href).split("#")[0];
  if (!s) return "";
  var m = s.match(/^https?:\/\/123av\.com(\/[^?]*)/i);
  if (m) return m[1];
  if (s.charAt(0) === "/") return s.split("?")[0];
  if (/^(cn|en)\//.test(s)) return "/" + s.split("?")[0];
  return "";
}

function hiResCover(url) {
  return t(url).replace(/\/(s360|s500)\//, "/s1080/");
}

// 敏感标题只存番号（站方标题明确描写未成年人时）
function safeTitle(title, code) {
  var s = t(title);
  if (/未成年|幼女|小学生|中学生|萝莉|儿童|小女孩|loli/i.test(s)) return code || s;
  return s;
}

function slugOf(path) {
  var parts = String(path || "").split("?")[0].replace(/\/+$/, "").split("/");
  return (parts[parts.length - 1] || "").toLowerCase();
}

function codeOfSlug(slug) {
  var s = String(slug || "")
    .replace(/-uncensored-leaked$/i, "")
    .replace(/-uncensored$/i, "")
    .replace(/-chinese-subtitle$/i, "");
  return s.toUpperCase();
}

// 列表项结构照真机能播的 3.2.4：必须带 type:"url" 与 posterPath/coverUrl/backdropPath，缺了 Forward 会丢项
function videoItem(link, title, img, code, dur) {
  return {
    id: link,
    type: "url",
    title: title,
    posterPath: img,
    coverUrl: img,
    backdropPath: img,
    link: link,
    description: code || "",
    releaseDate: dur || "",
    subTitle: dur || "",
    duration: dur || "",
    mediaType: "movie"
  };
}
function indexItem(link, title, img, sub) {
  return {
    id: link,
    type: "url",
    title: title,
    posterPath: img || "",
    coverUrl: img || "",
    backdropPath: img || "",
    link: link,
    description: sub || "",
    subTitle: sub || "",
    mediaType: "movie"
  };
}

// 影片卡：a.card__cover（图+时长）+ a.card__link（标题）
function parseVideoCards(html) {
  var items = [];
  var seen = {};
  var re = /<a class="card__cover" href="(\/(?:cn|en)\/v\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var path = m[1];
    if (seen[path]) continue;
    seen[path] = 1;
    var slug = slugOf(path);
    var block = m[2];
    var img = "";
    var im = block.match(/class="card__img"[^>]+src="([^"]+)"/i) || block.match(/src="([^"]+)"[^>]+class="card__img"/i);
    if (im) img = decodeEntities(im[1]);
    var dur = "";
    var dm = block.match(/class="card__dur"[^>]*>([^<]+)</i);
    if (dm) dur = t(dm[1]);
    // 标题在卡片后面的 a.card__link 里
    var title = "";
    var tail = html.slice(m.index, m.index + 1600);
    var tm = tail.match(/<a class="card__link" href="[^"]*"[^>]*>([\s\S]*?)<\/a>/i);
    if (tm) title = stripTags(decodeEntities(tm[1]));
    if (!title) title = codeOfSlug(slug);
    title = safeTitle(title, codeOfSlug(slug));
    var link = BASE + path;
    items.push(videoItem(link, title, hiResCover(img), codeOfSlug(slug).toUpperCase(), dur));
  }
  return items;
}

function pageOf(params) {
  return Math.max(1, Number(params && params.page) || 1);
}

async function fetchList(path, page) {
  var url = BASE + path + (page > 1 ? (path.indexOf("?") >= 0 ? "&" : "?") + "page=" + page : "");
  var html = await fetchText(url);
  var items = parseVideoCards(html);
  return items.length ? items : [emptyItem()];
}

// 入参摊平：App 可能把集对象/卡对象直接传进来
function unwrapLink(v) {
  if (v == null) return "";
  if (typeof v === "string") return t(v);
  if (Array.isArray(v)) return v.length ? unwrapLink(v[0]) : "";
  if (typeof v === "object") {
    if (v.item) return unwrapLink(v.item);
    var keys = ["link", "url", "href", "videoUrl", "id", "value"];
    for (var i = 0; i < keys.length; i++) {
      var s = unwrapLink(v[keys[i]]);
      if (s) return s;
    }
    return "";
  }
  return t(String(v));
}

// 点按派发：详情页点演员/类别/片商/系列/标签时，App 回到列表函数并传 genreId/peopleId + page
var TAX_RE = /^\/(cn|en)\/(genres|actresses|makers|series|tags)\/[^/?#]+$/;
var MAIN_RE = /^\/(cn|en)\/(censored|uncensored|uncensored-leaked|jable|new|hot|recent)$/;

function taxRefOf(params) {
  if (!params || typeof params !== "object") return "";
  var keys = ["genreId", "peopleId", "actorId", "personId", "genre", "people", "actor", "actress", "people_id", "actor_id", "actressId", "performer", "star"];
  for (var i = 0; i < keys.length; i++) {
    var v = params[keys[i]];
    if (v == null || v === "") continue;
    var path = sitePath(unwrapLink(v));
    if (path && (TAX_RE.test(path) || MAIN_RE.test(path))) return path;
    // 裸 slug（无路径）：按 peopleId/genreId 猜维度
    var raw = t(unwrapLink(v)).toLowerCase();
    if (/^[a-z0-9][a-z0-9-]*$/.test(raw) && raw.indexOf("/") < 0) {
      if (keys[i] === "genreId" || keys[i] === "genre") return "/" + LANG + "/genres/" + raw;
      return "/" + LANG + "/actresses/" + raw;
    }
  }
  return "";
}

async function tapDispatch(params) {
  var path = taxRefOf(params);
  if (!path) return null;
  return fetchList(path, pageOf(params));
}

async function mainList(params, path) {
  try {
    var tap = await tapDispatch(params);
    if (tap) return tap;
    return await fetchList(path, pageOf(params));
  } catch (e) {
    return [errItem((e && e.message) || e)];
  }
}

// 单派发入口（照 3.2.4）：path 常量决定区；点按演员/类别时 App 传 peopleId/genreId 等键 + page
async function loadList(params) {
  params = params || {};
  try {
    var tap = await tapDispatch(params);
    if (tap) return tap;
    var path = t(params.path).replace(/^\/+/, "");
    if (path === "genres-index") return await genreIndex(params);
    if (path === "actresses-index") return await actressIndex(params);
    if (path === "makers-index") return await makerIndex(params);
    if (path === "series-index") return await seriesIndex(params);
    if (!path) path = "uncensored-leaked";
    return await fetchList("/" + LANG + "/" + path, pageOf(params));
  } catch (e) {
    return [errItem((e && e.message) || e)];
  }
}

async function newList(params) { return mainList(params, "/" + LANG + "/new"); }
async function hotList(params) { return mainList(params, "/" + LANG + "/hot"); }
async function recentList(params) { return mainList(params, "/" + LANG + "/recent"); }
async function bigTitsList(params) { return mainList(params, "/" + LANG + "/genres/big-tits"); }
async function bigAssList(params) { return mainList(params, "/" + LANG + "/genres/big-ass"); }
async function censoredList(params) { return mainList(params, "/" + LANG + "/censored"); }
async function uncensoredList(params) { return mainList(params, "/" + LANG + "/uncensored"); }
async function leakedList(params) { return mainList(params, "/" + LANG + "/uncensored-leaked"); }
async function jableList(params) { return mainList(params, "/" + LANG + "/jable"); }

async function allList(params) {
  var tap = await tapDispatch(params);
  if (tap) return tap;
  var sort = t(params && params.sort) || "today";
  if (sort !== "today" && sort !== "week" && sort !== "month") sort = "today";
  return fetchList("/" + LANG + "/all?sort=" + sort, pageOf(params));
}

// 类别索引：/cn/genres 一页 521 个 chip，全部出卡；点开走 tapDispatch
async function genreIndex(params) {
  var tap = await tapDispatch(params);
  if (tap) return tap;
  var page = pageOf(params);
  var html = await fetchText(BASE + "/" + LANG + "/genres");
  if (!html) return [];
  var items = [];
  var seen = {};
  var re = /<a class="gchip" href="(\/(?:cn|en)\/genres\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var path = m[1];
    if (seen[path]) continue;
    seen[path] = 1;
    var name = "";
    var nm = m[2].match(/class="gchip__name"[^>]*>([^<]+)</i);
    if (nm) name = stripTags(decodeEntities(nm[1]));
    if (!name) name = slugOf(path);
    var cnt = "";
    var cm = m[2].match(/class="gchip__count"[^>]*>([^<]+)</i);
    if (cm) cnt = t(cm[1]);
    var link = BASE + path;
    items.push(indexItem(link, name, "", cnt ? cnt + " 部" : ""));
  }
  var out = items.slice((page - 1) * 60, page * 60);
  return out.length ? out : [emptyItem()];
}

// 女演员索引：/cn/actresses?page=N
async function actressIndex(params) {
  var tap = await tapDispatch(params);
  if (tap) return tap;
  var page = pageOf(params);
  var html = await fetchText(BASE + "/" + LANG + "/actresses?sort=favorited" + (page > 1 ? "&page=" + page : ""));
  var items = [];
  var seen = {};
  var re = /<a class="actress__name" href="(\/(?:cn|en)\/actresses\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var path = m[1];
    if (seen[path]) continue;
    seen[path] = 1;
    var name = stripTags(decodeEntities(m[2]));
    if (!name) name = slugOf(path);
    name = actressCnName(slugOf(path), name);
    var avatar = "";
    var before = html.slice(Math.max(0, m.index - 500), m.index);
    var am = before.match(/actress__avatar"[^>]*style="background-image:url\('([^']+)'\)/i);
    if (am) avatar = decodeEntities(am[1]);
    var link = BASE + path;
    var fans = "";
    var fm = html.slice(m.index, m.index + 600).match(/count:\s*(\d+)/);
    if (fm) fans = "关注 " + fm[1];
    items.push(indexItem(link, name, avatar, fans));
  }
  return items;
}

// 制作商索引：/cn/makers?page=N
async function makerIndex(params) {
  var tap = await tapDispatch(params);
  if (tap) return tap;
  var page = pageOf(params);
  var html = await fetchText(BASE + "/" + LANG + "/makers" + (page > 1 ? "?page=" + page : ""));
  var items = [];
  var seen = {};
  var re = /<a class="mcard" href="(\/(?:cn|en)\/makers\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var path = m[1];
    if (seen[path]) continue;
    seen[path] = 1;
    var name = "";
    var nm = m[2].match(/class="mcard__name"[^>]*>([^<]+)</i);
    if (nm) name = stripTags(decodeEntities(nm[1]));
    if (!name) name = slugOf(path);
    var meta = "";
    var mm = m[2].match(/class="mcard__meta"[^>]*>([^<]+)</i);
    if (mm) meta = t(mm[1]);
    var link = BASE + path;
    items.push(indexItem(link, name, "", meta));
  }
  return items;
}

// 系列索引：/cn/series?page=N
async function seriesIndex(params) {
  var tap = await tapDispatch(params);
  if (tap) return tap;
  var page = pageOf(params);
  var html = await fetchText(BASE + "/" + LANG + "/series" + (page > 1 ? "?page=" + page : ""));
  var items = [];
  var seen = {};
  var re = /<a class="srow" href="(\/(?:cn|en)\/series\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var path = m[1];
    if (seen[path]) continue;
    seen[path] = 1;
    var name = "";
    var nm = m[2].match(/class="srow__name"[^>]*>([^<]+)</i);
    if (nm) name = stripTags(decodeEntities(nm[1]));
    if (!name) name = slugOf(path);
    var meta = "";
    var mm = m[2].match(/class="srow__meta"[^>]*>([^<]+)</i);
    if (mm) meta = t(mm[1]);
    var link = BASE + path;
    items.push(indexItem(link, name, "", meta));
  }
  return items;
}

async function search(params) {
  try {
    var tap = await tapDispatch(params);
    if (tap) return tap;
    var kw = t(params && (params.keyword || params.wd || params.query));
    if (!kw) return [emptyItem()];
    var page = pageOf(params);
    var path = "/" + LANG + "/search?keyword=" + encodeURIComponent(kw) + (page > 1 ? "&page=" + page : "");
    var html = await fetchText(BASE + path);
    var items = parseVideoCards(html);
    return items.length ? items : [emptyItem()];
  } catch (e) {
    return [errItem((e && e.message) || e)];
  }
}

async function searchByCode(params) {
  return search(params);
}

// 详情页 player JSON：x-data="player(JSON.parse('[{...}]'))"，\u0022 转义
function extractEpisodes(html) {
  var eps = [];
  var m = String(html || "").match(/player\(JSON\.parse\('([\s\S]*?)'\)/);
  if (!m) return eps;
  var raw = m[1]
    .replace(/\\u0022/g, '"')
    .replace(/\\\//g, "/")
    .replace(/\\\\/g, "\\");
  var arr = null;
  try { arr = JSON.parse(raw); } catch (e) { arr = null; }
  if (!arr || !arr.length) return eps;
  for (var i = 0; i < arr.length; i++) {
    var e = arr[i] || {};
    var url = t(e.url).replace(/\\\//g, "/");
    if (!url) continue;
    var num = Number(e.number) || (i + 1);
    var nm = t(e.name);
    if (!nm || /^\d+$/.test(nm)) nm = "第" + num + "集";
    eps.push({ number: num, name: nm, url: url });
  }
  return eps;
}

function parseInfoRows(html) {
  var rows = {};
  var re = /<div class="watch__info-row">\s*<dt>([^<]+)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/gi;
  var m;
  while ((m = re.exec(html))) {
    var key = t(m[1]);
    var links = [];
    var lr = /<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    var lm;
    while ((lm = lr.exec(m[2]))) {
      var name = stripTags(decodeEntities(lm[2]));
      if (name) links.push({ href: decodeEntities(lm[1]), name: name });
    }
    rows[key] = { text: stripTags(decodeEntities(m[2])), links: links };
  }
  return rows;
}

function detailCover(html) {
  var bm = String(html || "").match(/background-image:\s*url\(['"]?(https?:\/\/icdn\.123av\.me\/[^)'"\s]+)/i);
  if (bm) return hiResCover(decodeEntities(bm[1]));
  var cm = String(html || "").match(/https?:\/\/icdn\.123av\.me\/img2\/s(?:500|1080|360)\/[^"'\s\)]+cover\.jpg[^"'\s\)]*/i);
  if (cm) return hiResCover(decodeEntities(cm[0]));
  return "";
}

// 详情页相关视频：aside.watch-side 里的 a.vside
function parseRelated(html) {
  var items = [];
  var seen = {};
  var re = /<a class="vside" href="(\/(?:cn|en)\/v\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html))) {
    var path = m[1];
    if (seen[path]) continue;
    seen[path] = 1;
    var slug = slugOf(path);
    var img = "";
    var im = m[2].match(/background-image:url\('([^']+)'\)/i);
    if (im) img = decodeEntities(im[1]);
    var dur = "";
    var dm = m[2].match(/class="vside__dur"[^>]*>([^<]+)</i);
    if (dm) dur = t(dm[1]);
    var title = "";
    var tm = m[2].match(/class="vside__title"[^>]*>([\s\S]*?)<\/span>/i);
    if (tm) title = stripTags(decodeEntities(tm[1]));
    if (!title) title = codeOfSlug(slug);
    title = safeTitle(title, codeOfSlug(slug));
    var link = BASE + path;
    items.push(videoItem(link, title, hiResCover(img), codeOfSlug(slugOf(path)).toUpperCase(), dur));
  }
  return items;
}

function taxonomyDetail(path, title, items) {
  var link = BASE + path;
  return {
    id: link,
    type: "detail",
    mediaType: "movie",
    title: title || slugOf(path),
    link: link,
    coverUrl: "",
    posterPath: "",
    backdropPaths: [],
    description: "",
    peoples: [],
    genreItems: [],
    relatedItems: items || [],
    episodeItems: [],
    seasons: []
  };
}

async function loadDetail(link) {
  var raw = unwrapLink(link);
  var path = sitePath(raw);
  try {
    if (path && (TAX_RE.test(path) || MAIN_RE.test(path))) {
      var items = await fetchList(path, 1);
      return taxonomyDetail(path, slugOf(path), items);
    }
    if (!path || !/^\/(cn|en)\/v\//.test(path)) {
      // 裸番号：拼详情地址
      var codeM = t(raw).match(/([A-Za-z]{2,12}[-_]?\d{2,6})/);
      if (codeM) path = "/" + LANG + "/v/" + codeM[1].toLowerCase().replace(/_/g, "-");
      else return taxonomyDetail("", "未找到", []);
    }
    var html = await fetchText(BASE + path);
    var slug = slugOf(path);
    var code = codeOfSlug(slug);

    var title = "";
    var hm = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (hm) title = stripTags(decodeEntities(hm[1]));
    if (!title) {
      var og = html.match(/og:title["']\s+content=["']([^"']+)/i);
      if (og) title = t(decodeEntities(og[1]));
    }
    if (!title) title = code;
    title = safeTitle(title, code);

    var cover = detailCover(html);
    var info = parseInfoRows(html);

    var peoples = [];
    if (info["演员"]) {
      info["演员"].links.forEach(function (l) {
        var u = absUrl(l.href);
        var cn = actressCnName(slugOf(sitePath(u)), l.name);
        peoples.push({ id: u, title: cn, name: cn, link: u, role: "演员" });
      });
    }
    if (info["制作商"]) {
      info["制作商"].links.forEach(function (l) {
        var u = absUrl(l.href);
        peoples.push({ id: u, title: l.name, name: l.name, link: u, role: "团队" });
      });
    }

    var genreItems = [];
    ["类型", "类别", "标签", "系列"].forEach(function (k) {
      if (!info[k]) return;
      info[k].links.forEach(function (l) {
        var u = absUrl(l.href);
        genreItems.push({ id: u, title: l.name, name: l.name, link: u });
      });
    });

    var descParts = [];
    if (info["代码"]) descParts.push("代码：" + info["代码"].text);
    if (info["类型"]) descParts.push("类型：" + info["类型"].text);
    if (info["发布日期"]) descParts.push("发布日期：" + info["发布日期"].text);
    if (info["时长"]) descParts.push("时长：" + info["时长"].text);
    if (info["制作商"]) descParts.push("制作商：" + info["制作商"].text);

    var eps = extractEpisodes(html);
    var episodeItems = eps.map(function (e) {
      return {
        id: e.url,
        type: "url",
        title: e.name,
        name: e.name,
        link: e.url,
        videoUrl: e.url,
        posterPath: cover,
        coverUrl: cover,
        mediaType: "movie",
        seasonNumber: 1,
        episodeNumber: e.number
      };
    });

    var related = parseRelated(html).filter(function (it) {
      return slugOf(sitePath(it.link)) !== slug;
    }).slice(0, 24);

    var link2 = BASE + path;
    return {
      id: link2,
      type: "detail",
      mediaType: "movie",
      title: title,
      link: link2,
      coverUrl: cover,
      posterPath: cover,
      backdropPaths: cover ? [cover] : [],
      description: descParts.join("\n"),
      peoples: peoples,
      genreItems: genreItems,
      relatedItems: related,
      episodeItems: episodeItems,
      seasons: episodeItems.length ? [{ title: "正片", episodes: episodeItems }] : [],
      duration: info["时长"] ? info["时长"].text : "",
      releaseDate: info["发布日期"] ? info["发布日期"].text : ""
    };
  } catch (e) {
    var fail = taxonomyDetail(path || "", "加载失败", []);
    fail.description = String((e && e.message) || e);
    return fail;
  }
}

// embed → /stream?id= → master m3u8（embed 源站轮换，源站从 embed 地址现取）
async function resolveEmbed(embedUrl) {
  var u = t(embedUrl);
  var idm = u.match(/\/e\/([A-Za-z0-9]+)/);
  if (!idm) return null;
  var om = u.match(/^(https?:\/\/[^/]+)/);
  var origin = om ? om[1] : "";
  if (!origin) return null;
  var streamUrl = origin + "/stream?id=" + encodeURIComponent(idm[1]);
  var body = null;
  try {
    var res = await httpGetCapped(streamUrl, {
      headers: {
        "User-Agent": UA,
        "Accept": "application/json, text/plain, */*",
        "Referer": u,
        "Origin": origin
      },
      timeout: 15000
    }, 10000);
    body = res && res.data;
  } catch (e) {}
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  var stream = t((body && body.media && body.media.stream) || (body && body.stream) || "");
  if (!stream) {
    // 中转兜底：JSON 被包在 <pre> 里，抠出 {...} 再解析
    var rb = await fetchViaRelay(streamUrl);
    var jm0 = String(rb || "").match(/\{[\s\S]*\}/);
    try { body = JSON.parse(jm0 ? decodeEntities(jm0[0]) : ""); } catch (e) { body = null; }
    stream = t((body && body.media && body.media.stream) || (body && body.stream) || "");
  }
  if (!stream) {
    // 手机 jina 兜底
    var rb = await fetchViaJina(streamUrl);
    var jm = String(rb || "").match(/\{[\s\S]*\}/);
    try { body = JSON.parse(jm ? decodeEntities(jm[0]) : ""); } catch (e) { body = null; }
    stream = t((body && body.media && body.media.stream) || (body && body.stream) || "");
  }
  if (!stream) return null;
  return { master: stream, origin: origin };
}

async function parseVariants(masterUrl, headers) {
  var rows = [];
  try {
    var res = await httpGetCapped(masterUrl, { headers: headers, timeout: 15000 }, 10000);
    var text = res && res.data != null ? String(res.data) : "";
    if (!text || text.indexOf("#EXTM3U") < 0) {
      text = await fetchViaRelay(masterUrl, "direct", (headers && headers["Referer"]) || "");
    }
    if (!text || text.indexOf("#EXTM3U") < 0) {
      text = await fetchViaJina(masterUrl);
    }
    var mi = text ? text.indexOf("#EXTM3U") : -1;
    if (mi < 0) return rows;
    text = text.slice(mi);
    var lines = text.split(/\r?\n/);
    var base = masterUrl.replace(/[^/]*$/, "");
    for (var i = 0; i < lines.length; i++) {
      var line = t(lines[i]);
      if (line.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
      var h = 0;
      var rm = line.match(/RESOLUTION=\d+x(\d+)/i);
      if (rm) h = Number(rm[1]) || 0;
      var uri = "";
      for (var j = i + 1; j < lines.length; j++) {
        var cand = t(lines[j]);
        if (cand && cand.charAt(0) !== "#") { uri = cand; break; }
      }
      if (!uri) continue;
      var abs = /^https?:\/\//i.test(uri) ? uri : (uri.charAt(0) === "/" ? (masterUrl.match(/^(https?:\/\/[^/]+)/) || [])[1] + uri : base + uri);
      rows.push({ name: h ? h + "p" : "播放", url: abs, h: h });
    }
  } catch (e) {
    return [];
  }
  rows.sort(function (a, b) { return b.h - a.h; });
  return rows;
}

async function rowsFromEmbed(embedUrl, epName) {
  var r = await resolveEmbed(embedUrl);
  if (!r) return [];
  var headers = { "User-Agent": UA, "Referer": r.origin + "/", "Origin": r.origin };
  var vars = await parseVariants(r.master, headers);
  var prefix = epName ? epName + " " : "";
  if (!vars.length) {
    return [{ name: prefix + "播放", url: r.master, playerType: "app", customHeaders: headers }];
  }
  return vars.map(function (v) {
    return { name: prefix + v.name, url: v.url, playerType: "app", customHeaders: headers };
  });
}

async function rowsFromDetail(detail) {
  var rows = [];
  var eps = (detail && detail.episodeItems) || [];
  for (var i = 0; i < eps.length; i++) {
    var r = await rowsFromEmbed(eps[i].link, eps.length > 1 ? eps[i].title : "");
    rows = rows.concat(r);
  }
  return rows;
}

function subExtractCode(text) {
  var s = String(text || "").toUpperCase();
  var m = s.match(/FC2[-_ ]?PPV[-_ ]?(\d{5,7})/);
  if (m) return "FC2-PPV-" + m[1];
  m = s.match(/\b([A-Z]{2,12})[-_ ](\d{2,6})\b/);
  if (m) return m[1] + "-" + m[2];
  m = s.match(/\b(\d{6})[-_](\d{2,4})\b/);
  if (m) return m[1] + "-" + m[2];
  m = s.match(/\b(HEYZO)[-_ ]?(\d{3,5})\b/);
  if (m) return "HEYZO-" + m[2];
  return "";
}

function codeFromParams(params) {
  if (!params || typeof params !== "object") return "";
  var fields = [params.title, params.name, params.seriesName, params.seriesTitle, params.keyword, params.code, params.id, params.link, params.url];
  for (var i = 0; i < fields.length; i++) {
    var c = subExtractCode(unwrapLink(fields[i]));
    if (c) return c;
  }
  return "";
}

// AVDB 回落：现搜番号，精确匹配，无码流出 > 无码 > 有码
async function fallbackRows(code) {
  if (!code) return [];
  var html = await fetchText(BASE + "/" + LANG + "/search?keyword=" + encodeURIComponent(code));
  var cards = parseVideoCards(html);
  var want = code.toLowerCase();
  var leak = null, unc = null, cen = null;
  cards.forEach(function (c) {
    var slug = slugOf(sitePath(c.link));
    if (slug === want + "-uncensored-leaked") leak = c;
    else if (slug === want + "-uncensored") unc = c;
    else if (slug === want) cen = c;
  });
  var pick = leak || unc || cen;
  if (!pick) return [];
  var d = await loadDetail(pick.link);
  return rowsFromDetail(d);
}

function isEmbedUrl(u) {
  return /^https?:\/\/[^/]+\/e\/[A-Za-z0-9]+/.test(t(u));
}

function isBareStream(u) {
  return /\.(m3u8|mp4)(\?|$)/i.test(t(u));
}

async function loadResource(params) {
  try {
    var raw = unwrapLink(params && (params.link || params.url || params.videoUrl || params.id)) || unwrapLink(params);
    // 1) 自家 embed（详情集点击）：现解析
    if (isEmbedUrl(raw)) {
      var epName = "";
      var pt = t(params && params.title);
      if (/^第\d+集/.test(pt)) epName = pt;
      return rowsFromEmbed(raw, epName);
    }
    // 2) 自家详情链接
    var path = sitePath(raw);
    if (path && /^\/(cn|en)\/v\//.test(path)) {
      var d = await loadDetail(BASE + path);
      return rowsFromDetail(d);
    }
    // 3) 裸流（AVDB 自带或外来）：先现搜现解，无码优先；搜不到才透传兜底
    if (isBareStream(raw)) {
      var code = codeFromParams(params);
      if (code) {
        var rows = await fallbackRows(code);
        if (rows.length) return rows;
      }
      return [{ name: "播放", url: raw, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": BASE + "/" + LANG + "/" } }];
    }
    // 4) 其他（AVDB api 链接等）：提番号现搜
    var code2 = codeFromParams(params) || subExtractCode(raw);
    if (code2) return fallbackRows(code2);
    return [];
  } catch (e) {
    return [];
  }
}
