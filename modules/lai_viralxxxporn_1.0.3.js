// ViralXXXPorn for REX (lai_viralxxxporn v1.0.0)
// 2026-12-08 新增：KVS 站 viralxxxporn.com/zh。最新更新/热门/高分 + 分类/模特枚举筛选卡；
// 详情 flashvars 真实档位分集（只留 720p 及以上，1080p 在前），get_file 直链点集播对应档位。
// 取数：直连→dfetch 中转→jina HTML，按解析结果验收。封面取 data-original/data-webp（懒加载占位图已避开）。

var SITE = "https://viralxxxporn.com";
var ZH = SITE + "/zh";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["在嘴里", "cum-in-mouth"], ["吹箫", "blowjob"], ["喷射", "squirt"], ["PPV", "ppv"], ["喷射", "squirts"], ["泄漏", "leaks"], ["假阳具", "dildo"], ["大胸部", "big-tits"], ["Onlyfans", "onlyfans"], ["好色", "horny"], ["射精", "cumshot"], ["指法", "fingering"], ["大屁股", "big-ass"], ["性爱录像带", "sextapes"], ["秘书", "secretary"], ["长椅", "couch"], ["18岁", "18-year-old"], ["Asiannsfw", "asiannsfw"], ["ASMR", "asmr"], ["BBC", "bbc"], ["BBW", "bbw"], ["BDSM", "bdsm"], ["BREEDING", "breeding"], ["Breedmedaddy", "breedmedaddy"], ["Burch Twins", "burch-twins"], ["BWC", "bwc"], ["Chaturbate", "chaturbate"], ["Coveredincum", "coveredincum"], ["Dirtysmall", "dirtysmall"], ["DP", "dp"], ["Ebonycuties", "ebonycuties"], ["Fansly", "fansly"], ["FFM", "ffm"], ["Fitgirl", "fitgirl"], ["FMM 三人行", "fmm-in-threesome"], ["Hijabixxx", "hijabixxx"], ["Instagram", "instagram"], ["JAV 受限", "jav-censored"], ["JOI", "joi"], ["MILF", "milf"], ["NSFW", "nsfw"], ["Omegle", "omegle"], ["Ridingxxx", "ridingxxx"], ["Snapchat", "snapchat"], ["Titsjob", "titsjob"], ["Twitch", "twitch"], ["YouTuber", "youtuber"], ["一顿饭", "meal"], ["丁字裤", "thong"], ["丈夫", "husband"], ["三人行", "threesome"], ["上巴特", "upherbutt"], ["下垂", "saggy"], ["下胸", "underboob"], ["业余情侣", "amateurcouple"], ["业余爱好者", "amateur"], ["中文", "chinese"], ["主导", "dominant"], ["乌克兰", "ukrainian"], ["乌木", "ebony"], ["乞讨", "begging"], ["书呆子", "nerdy"], ["乱伦", "incesto"], ["乳交", "titjob"], ["乳交", "titfuck"], ["乳交", "tittyfuck"], ["乳头", "nipples"], ["乳头滑落", "nipple-slip"], ["乳房", "titties"], ["乳房", "breasts"], ["乳房", "boobies"], ["乳晕", "areolas"], ["五人组", "fivesome"], ["亚洲的", "asian"], ["他妈的", "fucking"], ["他妈的机器", "fucking-machine"], ["优酷", "youtube"], ["伟大的", "great"], ["伪造的", "fake"], ["伸展运动", "stretching"], ["位置", "position"], ["低胸装", "downblouse"], ["侏儒", "midget"], ["保姆", "babysitter"], ["假胸部", "fake-tits"], ["假阳具", "strapon"], ["假阳具自慰", "dildo-masturbation"], ["健身", "fitness"], ["健身房", "gym"], ["偷窥者", "voyeur"]];
var MODELS = [["#1 Sophie Rain", "sophie-rain"], ["#2 Arikytsya", "arikytsya"], ["#3 Gattouz", "gattouz0"], ["#4 Camilla Araujo", "camilla-araujo"], ["#5 Breckie Hill", "breckie-hill"], ["#6 Amouranth", "amouranth"], ["#7 Hannah owo", "hannahowo"], ["#8 Skylarmaexo", "skylarmaexo"], ["#9 Sophieraiin", "sophieraiin"], ["#10 Sky Bri", "sky-bri"], ["#11 Comatozze", "comatozze"], ["#12 Ms Sethi", "ms-sethi"], ["#13 Resmi R Nair", "reshmi-r-nair-profile"], ["#14 Jameliz", "jameliz"], ["#15 Maddie Price", "maddie-price"], ["#16 Aishah Sofey", "aishah-sofey"], ["#17 Natalie Roush", "natalie-roush"], ["#18 Bonnie Blue", "bonnie-blue"], ["#19 Piper Rockelle", "piper-rockelle"], ["#20 Dainty Wilder", "dainty-wilder"], ["#21 Emily Black", "emily-black2"], ["#22 Kirstentoosweet", "kirstentoosweet"], ["#23 Lena The Plug", "lena-the-plug"], ["#24 Ella Alexandra", "ella-alexandra"], ["#25 Belle Delphine", "belle-delphine"], ["#26 Secret Therapy", "secret-therapy"], ["#27 Vega Thompson", "vega-thompson2"], ["#28 Lauren Alexis", "lauren-alexis"], ["#29 Izzy Green", "izzy-green"], ["#30 JackandJill", "jackandjill"], ["#31 Waifumiia", "waifumiia"], ["#32 Bigtittygothegg", "bigtittygothegg"], ["#33 McKinley Richardson", "mckinley-richardson"], ["#34 Mia Khalifa", "mia-khalifa"], ["#35 Marie Temara", "marie-temara-nude"], ["#36 Lana Rhoades", "lana-rhoades"], ["#37 Utahjaz", "utahjaz"], ["#38 Scarlett Kissesxo", "scarlett-kissesxo"], ["#39 Morgpie", "morgpie"], ["#40 Julesari", "julesari"], ["#41 Alexa Pearl", "alexa-pearl"], ["#42 WettMelons", "wettmelons"], ["#43 Lexi Marvel", "lexi-marvel-profile"], ["#44 WhoaHannahJo", "whoahannahjo"], ["#45 Alanna Pow", "alanna-pow"], ["#46 Johnny Sins", "johnny-sins"], ["#47 Mary Burke", "mary-burke"], ["#48 Rachel Cook", "rachel-cook"], ["#49 Lillian Phillips", "lillian-phillips"], ["#50 Caryn Beaumont", "caryn-beaumont"], ["#51 Angela White", "angela-white"], ["#52 Sweetie Fox", "sweetie-fox"], ["#53 Mia Malkova", "mia-malkova"], ["#54 Christina Khalil", "christina-khalil-3"], ["#55 Peachjars", "peachjars"], ["#56 Bunni Emmie", "bunni-emmie"], ["#57 Amber Ajami", "amber-ajami"], ["#58 megnut", "megnut"], ["#59 Aroomi Kim", "aroomi-kim"], ["#60 Julia Filippo", "julia-filippo"], ["#61 Elly Clutch", "elly-clutch"], ["#62 Bryce Adams", "bryce-adams"], ["#63 Grace Charis", "grace-charis"], ["#64 Hazey Haley", "hazey-haley"], ["#65 Veronica Perasso", "veronica-perasso-2"], ["#66 Alinity", "alinity"], ["#67 MadiiiTay", "madiiitay"], ["#68 Anna Ralphs", "anna-ralphs"], ["#69 Therealbrittfit", "therealbrittfit"], ["#70 JadeTeen", "jadeteen"], ["#71 Bhad Bhabie", "bhad-bhabie"], ["#72 Salome Munoz", "salome-munoz"], ["#73 Kira Pregiato", "kira-pregiato"], ["#74 Emarrb", "emarrb"], ["#75 Mariewithdds", "mariewithdds"], ["#76 sinfuldeeds", "sinfuldeeds"], ["#77 Mayseeds", "mayseeds"], ["#78 Bishoujomom", "bishoujomom"], ["#79 TanaBabyXo", "tanababyxo"], ["#80 Lyna Perez", "lyna-perez"], ["#81 Violet Myers", "violet-myers"], ["#82 Alice Rosenblum", "alice-rosenblum"], ["#83 Urbabydollxo", "urbabydollxo"], ["#84 Hariel Ferrari", "hariel-ferrari"], ["#85 Katiana Kay", "katiana-kay"], ["#86 Corinna Kopf", "corinna-kopf2"], ["#87 Bronwin Aurora", "bronwin-aurora"], ["#88 Cecilia Rose", "cecilia-rose"], ["#89 Paige Vanzant", "paige-vanzant"], ["#90 Corinna", "corinna-kopf"]];
var CAT_OPTS = [];
for (var _ci = 0; _ci < CATS.length; _ci++) CAT_OPTS.push({ title: CATS[_ci][0], value: CATS[_ci][1] });
var MODEL_OPTS = [];
for (var _mi = 0; _mi < MODELS.length; _mi++) MODEL_OPTS.push({ title: MODELS[_mi][0], value: MODELS[_mi][1] });
var TAGS = [["OnlyFans","onlyfans"],["亚洲","asian"],["BBC","bbc"],["金发","blonde"],["MILF","milf"],["PAWG","pawg"],["肛交","anal"],["中出","creampie"],["女同","lesbian"],["三人行","threesome"],["自拍","homemade"],["直播","webcam"],["拉丁","latina"],["黑人","ebony"],["娇小","petite"],["丰满","curvy"],["红发","redhead"],["黑发","brunette"],["Cosplay","cosplay"],["内衣","lingerie"],["BDSM","bdsm"],["潮吹","squirt"],["射精","cumshot"],["公共","public"],["泄漏","leaked"],["Chaturbate","chaturbate"],["比基尼","bikini"],["TikTok","tiktok"],["Viral","viral"],["偷窥","voyeur"]];
var TAG_OPTS = [];
for (var _ti = 0; _ti < TAGS.length; _ti++) TAG_OPTS.push({ title: TAGS[_ti][0], value: TAGS[_ti][1] });

WidgetMetadata = {
  id: "lai_viralxxxporn",
  title: "ViralXXXPorn",
  description: "ViralXXXPorn：最新更新/热门/高分 + 分类/模特筛选，1080p/720p 清晰度可选",
  author: "lai",
  version: "1.0.3",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新更新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "latest" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "今日热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "hot_today" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "本周热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "hot_week" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "本月热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "hot_month" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "popular" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "高分", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "toprated" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "分类", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cats" },
      { name: "cat", title: "分类", type: "enumeration", value: CATS[0][1], enumOptions: CAT_OPTS },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "模特", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "models" },
      { name: "model", title: "模特", type: "enumeration", value: MODELS[0][1], enumOptions: MODEL_OPTS },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "标签", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "tags" },
      { name: "tag", title: "标签", type: "enumeration", value: "onlyfans", enumOptions: TAG_OPTS },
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
  return ZH + "/" + u;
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
    function () { return fetchOnce(url, ZH + "/"); },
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
  var re = /<a\s+[^>]*href="((?:https:\/\/viralxxxporn\.com)?\/zh\/video\/\d+\/[^"]+)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var durl = absUrl(m[1]);
    if (seen[durl]) continue;
    var tag = m[0];
    var win = html.slice(m.index, m.index + 2600);
    var titleM = tag.match(/title="([^"]*)"/i) || win.match(/<img[^>]+alt="([^"]*)"/i);
    var imgTag = (win.match(/<img[^>]+>/i) || [])[0] || "";
    var pic = (imgTag.match(/data-original="(https:[^"]+)"/i) || imgTag.match(/data-src="(https:[^"]+)"/i) || imgTag.match(/data-webp="(https:[^"]+)"/i) || imgTag.match(/src="(https:[^"]+)"/i) || [])[1] || "";
    seen[durl] = true;
    out.push({
      id: durl, type: "url",
      title: clean(titleM ? titleM[1] : "") || clean(durl.split("/").filter(Boolean).pop().replace(/-/g, " ")),
      posterPath: pic, coverUrl: pic, backdropPath: pic,
      link: durl, description: "", mediaType: "movie"
    });
  }
  return out;
}
function listUrl(kind, page, params) {
  var p = page > 1 ? page + "/" : "";
  if (kind === "hot_today") return ZH + "/most-popular/" + p + "?sort_by=video_viewed_today";
  if (kind === "hot_week") return ZH + "/most-popular/" + p + "?sort_by=video_viewed_week";
  if (kind === "hot_month") return ZH + "/most-popular/" + p + "?sort_by=video_viewed_month";
  if (kind === "tags") return ZH + "/tags/" + t(params.tag) + "/" + p;
  if (kind === "popular") return ZH + "/most-popular/" + p;
  if (kind === "toprated") return ZH + "/top-rated/" + p;
  if (kind === "cats") return ZH + "/categories/" + t(params.cat) + "/" + p;
  if (kind === "models") return ZH + "/models/" + t(params.model) + "/" + p;
  return ZH + "/latest-updates/" + p;
}
async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (taxId && /\/zh\/(categories|models|tags)\//.test(taxId)) {
    var tlist = await fetchParsed(taxId.split("?")[0].replace(/\/$/, "") + "/" + (page > 1 ? page + "/" : ""), parseCards);
    return tlist || [];
  }
  var url = listUrl(t(params.kind || "latest"), page, params);
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var url = ZH + "/search/" + encodeURIComponent(wd) + "/" + (page > 1 ? page + "/" : "");
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
function fvVal(html, key) {
  var m = html.match(new RegExp(key + ":\\s*'([^']*)'"));
  return m ? m[1] : "";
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
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, Referer: referer, Range: range }, timeout: 10000 });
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
function tierLabelWH(w, h) { if (w && h && w < h) return w + "x" + h + "竖屏"; return h ? h + "p" : "原画"; }
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return h.indexOf("video_url") >= 0 ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "ViralXXXPorn", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var name = clean(fvVal(html, "video_title")) || clean((html.match(/<title>([^<]+)/i) || [])[1] || "ViralXXXPorn");
  var pic = absUrl(fvVal(html, "preview_url") || (html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var cands = [];
  var pushU = function (u) { u = absUrl(u); if (u && /\.mp4/i.test(u) && cands.indexOf(u) < 0) cands.push(u); };
  pushU(fvVal(html, "video_url"));
  for (var i = 1; i <= 4; i++) pushU(fvVal(html, "video_alt_url" + (i === 1 ? "" : i)));
  pushU(fvVal(html, "event_reporting2"));
  var lines = [];
  var seenFile = {};
  for (var ci = 0; ci < cands.length; ci++) {
    var u = cands[ci];
    var fn = (u.match(/\/([^/]+\.mp4)/i) || [])[1] || u;
    if (seenFile[fn]) continue;
    seenFile[fn] = true;
    var pm = u.match(/_(\d{3,4})p\.mp4/i);
    var dims = await probeTkhd(u, durl);
    var hh = dims ? dims.h : (pm ? parseInt(pm[1], 10) : 0);
    lines.push({ label: dims ? tierLabelWH(dims.w, dims.h) : (hh ? hh + "p" : "原画"), h: hh, url: u });
  }
  var hi = lines.filter(function (l) { return l.h >= 720; });
  var use = hi.length ? hi : lines.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
  use.sort(function (a, b) { return b.h - a.h; });
  var episodes = use.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": ZH + "/" } };
  });

  var genreItems = [];
  var gseen = {};
  var catNames = t(fvVal(html, "video_categories")).split(",").map(function (x) { return clean(x); }).filter(Boolean);
  for (var gi = 0; gi < catNames.length; gi++) {
    if (gseen[catNames[gi]]) continue;
    gseen[catNames[gi]] = true;
    genreItems.push({ id: catNames[gi], title: catNames[gi], link: ZH + "/search/" + encodeURIComponent(catNames[gi]) + "/" });
  }
  var peoples = [];
  var modelNames = t(fvVal(html, "video_models")).split(",").map(function (x) { return clean(x); }).filter(Boolean);
  for (var pi = 0; pi < modelNames.length; pi++) {
    peoples.push({ id: modelNames[pi], title: modelNames[pi], name: modelNames[pi], link: ZH + "/search/" + encodeURIComponent(modelNames[pi]) + "/", role: "演员" });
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
    if (out0.length) return out0;
    if (eps0.length) return eps0;
    var item0 = (params && params.item) || {};
    if (item0.videoUrl) return [{ name: wantLab, url: item0.videoUrl, playerType: "system", customHeaders: item0.customHeaders || {} }];
    return [];
  }
  var dd = await loadDetail(rawLink);
  return (dd && dd.episodeItems) || [];
}
