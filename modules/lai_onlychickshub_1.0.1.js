// OnlyChicksHub — onlychickshub.com（community-api JSON）
// 1.0.0：最新/热门（views 降序）/分类（站方 59 类卡）/模特（125 卡，本地精确过滤）/标签（60 卡）；
// 播放按嵌页家族解析（Vidara /api/stream、Lulu 解包、Dood 中转、Streamtape 跟跳），真实档位出集。
var SITE = "https://onlychickshub.com";
var API = SITE + "/community-api";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var MODELS = [["IvyFlash(16)", "IvyFlash"], ["JackandJill(6)", "JackandJill"], ["Amateur(6)", "Amateur"], ["Bitchinbubba(5)", "Bitchinbubba"], ["JackAndJill(4)", "JackAndJill"], ["casey and tommy(4)", "casey and tommy"], ["IvyFlash, Bralessforever, Bitchinbubba(4)", "IvyFlash, Bralessforever, Bitchinbubba"], ["Floret_joy, April_Blush(3)", "Floret_joy, April_Blush"], ["Flashing Emma(3)", "Flashing Emma"], ["Floret Joy(3)", "Floret Joy"], ["_Best_Look(2)", "_Best_Look"], ["minnie_jin(2)", "minnie_jin"], ["Nacre Victoire(2)", "Nacre Victoire"], ["Floret_joy(2)", "Floret_joy"], ["yuna_loon1(2)", "yuna_loon1"], ["Yoonipooni(2)", "Yoonipooni"], ["Couple Of Fire(2)", "Couple Of Fire"], ["Bri Summers(2)", "Bri Summers"], ["Theonlymilf(2)", "Theonlymilf"], ["Little Caprice(2)", "Little Caprice"], ["Jackandjill(1)", "Jackandjill"], ["19honeysuckle(1)", "19honeysuckle"], ["Buyyourticketplease(1)", "Buyyourticketplease"], ["sandra-badgirl(1)", "sandra-badgirl"], ["Comatozze(1)", "Comatozze"], ["Gabbie Carter, LaSirena69, Skye Blue(1)", "Gabbie Carter, LaSirena69, Skye Blue"], ["Lily Phillips, Bonnie Blue(1)", "Lily Phillips, Bonnie Blue"], ["Lily Phillips(1)", "Lily Phillips"], ["Angela White(1)", "Angela White"], ["Kylie Rae(1)", "Kylie Rae"], ["Gigi Torres(1)", "Gigi Torres"], ["MissAlicewild, Yasmina Khan, Hailey Queen, Daisy Fay, Ava White(1)", "MissAlicewild, Yasmina Khan, Hailey Queen, Daisy Fay, Ava White"], ["sexyloverday(1)", "sexyloverday"], ["Tropical kiki(1)", "Tropical kiki"], ["Hellomoonli(1)", "Hellomoonli"], ["SedonaSky(1)", "SedonaSky"], ["Eva Elfie(1)", "Eva Elfie"], ["Olivia(1)", "Olivia"], ["FlashingEmma, Bitchinbubba, Bralessforever, Ellie James(1)", "FlashingEmma, Bitchinbubba, Bralessforever, Ellie James"], ["IvyFlash, Bitchinbubba, Bralessforever(1)", "IvyFlash, Bitchinbubba, Bralessforever"], ["FlashingEmma, Bitchinbubba, Bralessforever(1)", "FlashingEmma, Bitchinbubba, Bralessforever"], ["Koyomi(1)", "Koyomi"], ["Dakota_Blare(1)", "Dakota_Blare"], ["ellilovesu(1)", "ellilovesu"], ["Liza_whizkyy(1)", "Liza_whizkyy"], ["Lunajii(1)", "Lunajii"], ["Realskybri(1)", "Realskybri"], ["Ariananicole(1)", "Ariananicole"], ["Izzy Rae(1)", "Izzy Rae"], ["Sarah Caus(1)", "Sarah Caus"], ["Jessie Grace(1)", "Jessie Grace"], ["Tiana Basden(1)", "Tiana Basden"], ["Livanddrew Creampie Couple Swap With(1)", "Livanddrew Creampie Couple Swap With"], ["Floret Joy Chaturbate 18 May 2025 Does(1)", "Floret Joy Chaturbate 18 May 2025 Does"], ["Chaturbate Your Dolls POV Cremapie ((1)", "Chaturbate Your Dolls POV Cremapie ("], ["Alpha Luke Chaturbate Ticket With Two(1)", "Alpha Luke Chaturbate Ticket With Two"], ["Miacelestialll(1)", "Miacelestialll"], ["Bellidream(1)", "Bellidream"], ["Carenmilledge(1)", "Carenmilledge"], ["Liliandaniels(1)", "Liliandaniels"], ["Pipervales(1)", "Pipervales"], ["Heidas Passion(1)", "Heidas Passion"], ["Clementinecampion(1)", "Clementinecampion"], ["Leviavillat(1)", "Leviavillat"], ["Heycassie(1)", "Heycassie"], ["Arnuba(1)", "Arnuba"], ["Pizzedwife(1)", "Pizzedwife"], ["Love Melody(1)", "Love Melody"], ["Pusichka(1)", "Pusichka"], ["Bezvanili(1)", "Bezvanili"], ["Sunnysmilexo(1)", "Sunnysmilexo"], ["Seiko Swan(1)", "Seiko Swan"], ["Lily Fox(1)", "Lily Fox"], ["Tiny Pixiee(1)", "Tiny Pixiee"], ["Luanatenn(1)", "Luanatenn"], ["Lovelyen(1)", "Lovelyen"], ["Sunnyhuff(1)", "Sunnyhuff"], ["Babyimi(1)", "Babyimi"], ["Jerleneschriner(1)", "Jerleneschriner"], ["Ambie Bambi(1)", "Ambie Bambi"], ["Ari Kytsya(1)", "Ari Kytsya"], ["Bunny Umi(1)", "Bunny Umi"], ["Elizabeth Vasilenko(1)", "Elizabeth Vasilenko"], ["Christina Khalil(1)", "Christina Khalil"], ["Peachjars(1)", "Peachjars"], ["Natalie Roush(1)", "Natalie Roush"], ["Karinaaaxx(1)", "Karinaaaxx"], ["Catolinanight(1)", "Catolinanight"], ["Carter Cameron(1)", "Carter Cameron"], ["18brook(1)", "18brook"], ["Lillith Mellado(1)", "Lillith Mellado"], ["Pikachuchiky(1)", "Pikachuchiky"], ["Fruityfeet(1)", "Fruityfeet"], ["Shrooms Q Gattouz(1)", "Shrooms Q Gattouz"], ["Sweetuniporn: CB(1)", "Sweetuniporn: CB"], ["Tiny Pixiee 16 09 2026 (0h 33 Min) On Cb(1)", "Tiny Pixiee 16 09 2026 (0h 33 Min) On Cb"], ["Coupleday777(1)", "Coupleday777"], ["Couple Of Fire 2026 07(1)", "Couple Of Fire 2026 07"], ["Crazybabyyy(1)", "Crazybabyyy"], ["Magic Mia OnlyFans(1)", "Magic Mia OnlyFans"], ["Ava Nicks OnlyFans(1)", "Ava Nicks OnlyFans"], ["Blondeadobo OnlyFans(1)", "Blondeadobo OnlyFans"], ["Madiiitay OnlyFans(1)", "Madiiitay OnlyFans"], ["Elleona(1)", "Elleona"], ["Alicechina(1)", "Alicechina"], ["Miabakker(1)", "Miabakker"], ["Coralineyouth(1)", "Coralineyouth"], ["Milalavson(1)", "Milalavson"], ["Sofi Delightful(1)", "Sofi Delightful"], ["Tatiana Arboleda(1)", "Tatiana Arboleda"], ["Chloe Rose(1)", "Chloe Rose"], ["Emily Brown(1)", "Emily Brown"], ["Alwayssomewhere(1)", "Alwayssomewhere"], ["Katheleenschraub(1)", "Katheleenschraub"], ["Annadelvie(1)", "Annadelvie"], ["Yoonipooni Pt2(1)", "Yoonipooni Pt2"], ["Edithgalpin / CindyGarrison(1)", "Edithgalpin / CindyGarrison"], ["Sky Bri(1)", "Sky Bri"], ["Anabel Busty(1)", "Anabel Busty"], ["Jackplusjill(1)", "Jackplusjill"], ["nefernikk(1)", "nefernikk"], ["bigbootybaileyvip(1)", "bigbootybaileyvip"], ["gattouz0(1)", "gattouz0"], ["blindf0lded-4sian(1)", "blindf0lded-4sian"], ["Jade / Julie(1)", "Jade / Julie"]];
var TAGS = [["webcam(80)", "webcam"], ["amateur(56)", "amateur"], ["homemade(42)", "homemade"], ["verified-amateurs(41)", "verified-amateurs"], ["onlyfans(41)", "onlyfans"], ["chaturbate(28)", "chaturbate"], ["camgirl(28)", "camgirl"], ["live-sex(26)", "live-sex"], ["exhibitionism(23)", "exhibitionism"], ["community(23)", "community"], ["public(22)", "public"], ["outdoor(21)", "outdoor"], ["blowjob(19)", "blowjob"], ["facial(17)", "facial"], ["cumshot(13)", "cumshot"], ["threesome(12)", "threesome"], ["doggy-style(12)", "doggy-style"], ["big-tits(12)", "big-tits"], ["onlyfans-leaks(12)", "onlyfans-leaks"], ["solo(12)", "solo"], ["teen(11)", "teen"], ["big-ass(10)", "big-ass"], ["asian(10)", "asian"], ["couple(9)", "couple"], ["stripchat(8)", "stripchat"], ["anal(8)", "anal"], ["masturbation(7)", "masturbation"], ["private(6)", "private"], ["facial-cumshot(5)", "facial-cumshot"], ["milf(5)", "milf"], ["cowgirl(5)", "cowgirl"], ["premium(5)", "premium"], ["blonde(4)", "blonde"], ["lesbian(4)", "lesbian"], ["babe(4)", "babe"], ["sextape(4)", "sextape"], ["squirting(4)", "squirting"], ["handjob(3)", "handjob"], ["gangbang(3)", "gangbang"], ["creampie(3)", "creampie"], ["car(3)", "car"], ["pov(3)", "pov"], ["missionary(3)", "missionary"], ["massage(2)", "massage"], ["facesitting(2)", "facesitting"], ["group-sex(2)", "group-sex"], ["riding(2)", "riding"], ["groped(2)", "groped"], ["anal plug(2)", "anal plug"], ["dildo(2)", "dildo"], ["brunette(2)", "brunette"], ["big tits(2)", "big tits"], ["stockings(1)", "stockings"], ["big-cock(1)", "big-cock"], ["rough-sex(1)", "rough-sex"], ["leaked(1)", "leaked"], ["gym(1)", "gym"], ["strangers(1)", "strangers"], ["beach(1)", "beach"], ["pride(1)", "pride"]];
var CATS = [["Webcam(79)", "Webcam"], ["Amateur(76)", "Amateur"], ["OnlyFans(43)", "OnlyFans"], ["Chaturbate(24)", "Chaturbate"], ["Public(22)", "Public"], ["Camgirl(19)", "Camgirl"], ["Blowjob(18)", "Blowjob"], ["Facial(17)", "Facial"], ["Teen(16)", "Teen"], ["Big Tits(14)", "Big Tits"], ["Homemade(14)", "Homemade"], ["Solo(13)", "Solo"], ["Threesome(12)", "Threesome"], ["Couple(11)", "Couple"], ["Live Sex(11)", "Live Sex"], ["Asian(10)", "Asian"], ["Cumshot(10)", "Cumshot"], ["Stripchat(9)", "Stripchat"], ["Big Ass(8)", "Big Ass"], ["Brunette(8)", "Brunette"], ["Doggy Style(8)", "Doggy Style"], ["Squirting(8)", "Squirting"], ["Masturbation(7)", "Masturbation"], ["Anal(6)", "Anal"], ["Premium(5)", "Premium"], ["Private(5)", "Private"], ["Blonde(4)", "Blonde"], ["Lesbian(4)", "Lesbian"], ["MILF(4)", "MILF"], ["Sextape(4)", "Sextape"], ["Verified Amateurs(4)", "Verified Amateurs"], ["amateur(4)", "amateur"], ["Babe(3)", "Babe"], ["Deepthroat(3)", "Deepthroat"], ["Gangbang(3)", "Gangbang"], ["POV(3)", "POV"], ["asian(3)", "asian"], ["Creampie(2)", "Creampie"], ["Facesitting(2)", "Facesitting"], ["Group Sex(2)", "Group Sex"], ["Handjob(2)", "Handjob"], ["Massage(2)", "Massage"], ["Riding(2)", "Riding"], ["anal(2)", "anal"], ["blowjob(2)", "blowjob"], ["doggy(2)", "doggy"], ["5-men(1)", "5-men"], ["Big Cock(1)", "Big Cock"], ["Cowgirl(1)", "Cowgirl"], ["Latina(1)", "Latina"], ["Rough Sex(1)", "Rough Sex"], ["Stockings(1)", "Stockings"], ["bbc(1)", "bbc"], ["big-ass(1)", "big-ass"], ["big-tits(1)", "big-tits"], ["blonde(1)", "blonde"], ["creampie(1)", "creampie"], ["missionary(1)", "missionary"], ["onlyfans(1)", "onlyfans"]];
function enumOpts(pairs) { return pairs.map(function (p) { return { title: p[0], value: p[1] }; }); }
WidgetMetadata = {
  id: "lai_onlychickshub",
  title: "OnlyChicksHub",
  description: "OnlyChicksHub 视频源（真实分辨率线 + 分类/模特/标签筛选）",
  author: "lai",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  modules: [
    { title: "最新", functionName: "loadList", type: "list", params: [{ name: "kind", title: "类型", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page" }] },
    { title: "热门", functionName: "loadList", type: "list", params: [{ name: "kind", title: "类型", type: "constant", value: "hot" }, { name: "page", title: "页码", type: "page" }] },
    { title: "分类", functionName: "loadList", type: "list", params: [
      { name: "kind", title: "类型", type: "constant", value: "cats" },
      { name: "cat", title: "分类", type: "enumeration", value: "Amateur", enumOptions: enumOpts(CATS) },
      { name: "page", title: "页码", type: "page" } ] },
    { title: "模特", functionName: "loadList", type: "list", params: [
      { name: "kind", title: "类型", type: "constant", value: "models" },
      { name: "model", title: "模特", type: "enumeration", value: "IvyFlash", enumOptions: enumOpts(MODELS) },
      { name: "page", title: "页码", type: "page" } ] },
    { title: "标签", functionName: "loadList", type: "list", params: [
      { name: "kind", title: "类型", type: "constant", value: "tags" },
      { name: "tag", title: "标签", type: "enumeration", value: "webcam", enumOptions: enumOpts(TAGS) },
      { name: "page", title: "页码", type: "page" } ] }
  ],
  search: { title: "搜索", functionName: "search", params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] }
};

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) { return t(s).replace(/\s+/g, " "); }
async function fetchJson(url) {
  var legs = [
    function () { return Widget.http.get(url, { headers: { "User-Agent": UA, "Accept": "application/json" }, timeout: 20000 }); },
    function () { return Widget.http.get(DFETCH + encodeURIComponent(url), { headers: { "User-Agent": UA }, timeout: 20000 }); }
  ];
  for (var i = 0; i < legs.length; i++) {
    try {
      var r = await legs[i]();
      var j = JSON.parse(String((r && r.data) || ""));
      if (j && j.ok) return j;
    } catch (e) { /* 下一腿 */ }
  }
  return null;
}
function toItems(videos) {
  return (videos || []).map(function (v) {
    return { id: String(v.id), type: "url", title: clean(v.title), posterPath: t(v.thumbnail), coverUrl: t(v.thumbnail), backdropPath: t(v.thumbnail),
      link: String(v.id), description: t(v.model), mediaType: "movie" };
  }).filter(function (x) { return x.title; });
}
var allCache = null;
async function loadAll() {
  if (allCache && Date.now() - allCache.ts < 600000) return allCache.data;
  var first = await fetchJson(API + "/videos?page=1");
  var total = (first && first.total) || 0;
  var pages = Math.min(20, Math.max(1, Math.ceil(total / 24)));
  var jobs = [];
  for (var p = 2; p <= pages; p++) jobs.push(fetchJson(API + "/videos?page=" + p));
  var rest = await Promise.all(jobs);
  var videos = ((first && first.videos) || []).slice();
  for (var i = 0; i < rest.length; i++) videos = videos.concat((rest[i] && rest[i].videos) || []);
  var seen = {};
  videos = videos.filter(function (v) { var k = String(v.id); if (seen[k]) return false; seen[k] = true; return true; });
  allCache = { ts: Date.now(), data: videos };
  return videos;
}
function pageSlice(list, page) {
  var start = (page - 1) * 24;
  return toItems(list.slice(start, start + 24));
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var kind = t(params.kind || "latest");
  var tax = t(params.url || params.link || "");
  if (tax.indexOf("model:") === 0) return pageSlice((await loadAll()).filter(function (v) { return clean(v.model) === tax.slice(6); }), page);
  if (tax.indexOf("cat:") === 0) {
    var cj = await fetchJson(API + "/videos?page=" + page + "&category=" + encodeURIComponent(tax.slice(4)));
    return toItems(cj && cj.videos);
  }
  if (kind === "hot") {
    var all = (await loadAll()).slice().sort(function (a, b) { return (b.views || 0) - (a.views || 0); });
    return pageSlice(all, page);
  }
  if (kind === "models") {
    var model = t(params.model) || "IvyFlash";
    return pageSlice((await loadAll()).filter(function (v) { return clean(v.model) === model; }), page);
  }
  if (kind === "tags") {
    var tag = t(params.tag) || "webcam";
    return pageSlice((await loadAll()).filter(function (v) { return (v.tags || []).indexOf(tag) >= 0; }), page);
  }
  var url = API + "/videos?page=" + page;
  if (kind === "cats" && t(params.cat)) url += "&category=" + encodeURIComponent(t(params.cat));
  var j = await fetchJson(url);
  return toItems(j && j.videos);
}
async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var j = await fetchJson(API + "/videos?page=" + page + "&q=" + encodeURIComponent(wd));
  return toItems(j && j.videos);
}
function unpackPacker(html) {
  var m = html.match(/eval\(function\(p,a,c,k,e,[dr]\)\{[\s\S]*?\}\('([\s\S]*?)',(\d+),(\d+),'([\s\S]*?)'\.split\('\|'\)/);
  if (!m) return "";
  var p = m[1].replace(/\\'/g, "'");
  var a = parseInt(m[2], 10), c = parseInt(m[3], 10);
  var k = m[4].split("|");
  var enc = function (n) { return (n < a ? "" : enc(Math.floor(n / a))) + ((n % a) > 35 ? String.fromCharCode((n % a) + 29) : (n % a).toString(36)); };
  for (var i = c - 1; i >= 0; i--) {
    if (k[i]) p = p.replace(new RegExp("\\b" + enc(i) + "\\b", "g"), k[i]);
  }
  return p;
}
async function fetchHtml2(url, referer) {
  var legs = [
    function () { return Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer || SITE + "/" }, timeout: 15000 }); },
    function () { return Widget.http.get(DFETCH + encodeURIComponent(url), { headers: { "User-Agent": UA }, timeout: 20000 }); }
  ];
  for (var i = 0; i < legs.length; i++) {
    try {
      var r = await legs[i]();
      var html = String((r && r.data) || "");
      if (html && html.length > 500) return html;
    } catch (e) { /* 下一腿 */ }
  }
  return "";
}
async function masterVariants(master, referer) {
  var lines = [];
  try {
    var r = await Widget.http.get(master, { headers: { "User-Agent": UA, "Referer": referer }, timeout: 10000 });
    var mt = String((r && r.data) || "");
    if (mt.indexOf("#EXTM3U") >= 0) {
      var ml = mt.split("\n");
      var vars = [];
      for (var i = 0; i < ml.length; i++) {
        var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
        var nl = t(ml[i + 1] || "");
        if (nl && nl.charAt(0) !== "#") vars.push({ w: mm ? parseInt(mm[1], 10) : 0, h: mm ? parseInt(mm[2], 10) : 0, url: new URL(nl, master).href });
      }
      if (vars.length) {
        var hi = vars.filter(function (v) { return v.h >= 720; });
        var use = hi.length ? hi : vars.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
        use.sort(function (a, b) { return b.h - a.h; });
        for (var j = 0; j < use.length; j++) {
          var v = use[j];
          lines.push({ label: v.w && v.h && v.w < v.h ? v.w + "x" + v.h + "竖屏" : (v.h ? v.h + "p" : "HLS"), url: v.url });
        }
      } else lines.push({ label: "HLS", url: master });
    }
  } catch (e) { /* 落空 */ }
  if (!lines.length) lines.push({ label: "HLS", url: master });
  return lines;
}
async function probeMp4Label(url, referer) {
  try {
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer || SITE + "/", "Range": "bytes=0-262143" }, timeout: 8000 });
    var data = r && r.data;
    if (!data) return "MP4";
    var b;
    if (typeof data === "string") { b = new Uint8Array(data.length); for (var i = 0; i < data.length; i++) b[i] = data.charCodeAt(i) & 255; }
    else b = new Uint8Array(data);
    for (var j = 0; j + 8 < b.length; j++) {
      if (b[j] === 0x74 && b[j + 1] === 0x6b && b[j + 2] === 0x68 && b[j + 3] === 0x64) {
        var size = (b[j - 4] << 24) | (b[j - 3] << 16) | (b[j - 2] << 8) | b[j - 1];
        if (size >= 92 && j - 4 + size <= b.length) {
          var w = (((b[j - 4 + size - 8] << 24) | (b[j - 4 + size - 7] << 16) | (b[j - 4 + size - 6] << 8) | b[j - 4 + size - 5]) >>> 16);
          var hgt = (((b[j - 4 + size - 4] << 24) | (b[j - 4 + size - 3] << 16) | (b[j - 4 + size - 2] << 8) | b[j - 4 + size - 1]) >>> 16);
          if (w > 0 && hgt > 0) return w < hgt ? w + "x" + hgt + "竖屏" : hgt + "p";
        }
      }
    }
  } catch (e) { /* 探不到 */ }
  return "MP4";
}
async function mintLines(serverUrl) {
  var url = t(serverUrl);
  if (!url) return [];
  var host = "", origin = "", code = "";
  try { var u = new URL(url); host = u.hostname; origin = u.origin; code = u.pathname.split("/").filter(Boolean).pop() || ""; } catch (e) { return []; }
  if (/(^|\.)vidaraa\.cc$|(^|\.)vidara\.(to|so)$/.test(host)) {
    try {
      var r = await Widget.http.post(origin + "/api/stream", { filecode: code, device: "mobile", codecs: [] }, {
        headers: { "User-Agent": UA, "Content-Type": "application/json", "Referer": origin + "/e/" + code }, timeout: 15000 });
      var j = JSON.parse(String((r && r.data) || ""));
      var master = t(j && j.streaming_url);
      if (master) return masterVariants(master, origin + "/");
    } catch (e) { /* 落空 */ }
    return [];
  }
  if (/(playmogo\.com|doodstream\.(com|co)|dood\.(li|pm|ws|re|watch|to|sh)|d000d\.com|ds2play\.com|vide0\.net|dsvplay\.com)$/.test(host)) {
    var streamUrl = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=doodplay&u=" + encodeURIComponent(origin + "/e/" + code);
    return [{ label: await probeMp4Label(streamUrl, origin + "/"), url: streamUrl }];
  }
  if (/(^|\.)streamtape\.com$/.test(host)) {
    var html = await fetchHtml2(origin + "/e/" + code, SITE + "/");
    var gv = (html.match(/https?:\/\/streamtape\.com\/get_video\?[^"'\s]+/) || [])[0] || (html.match(/\/get_video\?[^"'\s]+/) || [])[0];
    if (gv) {
      var abs = gv.indexOf("http") === 0 ? gv : "https://streamtape.com" + gv.replace(/&amp;/g, "&");
      try {
        var r2 = await Widget.http.get(DFETCH + encodeURIComponent(abs), { headers: { "User-Agent": UA }, timeout: 15000 });
        var fin = (r2 && r2.headers && (r2.headers["x-final-url"] || r2.headers["X-Final-Url"])) || "";
        if (fin) return [{ label: await probeMp4Label(fin, "https://streamtape.com/"), url: fin }];
      } catch (e) { /* 落空 */ }
    }
    return [];
  }
  var embedUrl = /\/e\//.test(url) ? url : origin + "/e/" + code;
  var html2 = await fetchHtml2(embedUrl, SITE + "/");
  if (!html2) return [];
  var hay = unpackPacker(html2) || html2;
  var m3u8 = (hay.match(/https?:\/\/[^\s"'\\]+\.m3u8[^\s"'\\]*/) || [])[0] || (hay.match(/file\s*:\s*"([^"]+)"/) || [])[1];
  if (m3u8 && /\.m3u8/.test(m3u8)) return masterVariants(m3u8.replace(/\\\//g, "/"), origin + "/");
  var mp4 = (hay.match(/https?:\/\/[^\s"'\\]+\.mp4[^\s"'\\]*/) || [])[0];
  if (mp4) return [{ label: await probeMp4Label(mp4, origin + "/"), url: mp4 }];
  return [];
}
async function loadDetail(link) {
  var vid = t(link).split("@@")[0];
  var j = await fetchJson(API + "/videos/" + encodeURIComponent(vid));
  var v = j && j.video;
  if (!v) return { id: vid, type: "detail", title: "OnlyChicksHub", link: vid, mediaType: "movie", episodeItems: [] };
  var lines = await mintLines(v.server1);
  if (!lines.length && v.server2) lines = await mintLines(v.server2);
  var episodes = lines.map(function (l, idx) {
    return { id: vid + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system", episodeNumber: idx + 1, seasonNumber: 1,
      customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } };
  });
  var genreItems = (v.categories || []).map(function (c) {
    return { id: "cat:" + c, title: c, link: "cat:" + c };
  });
  var peoples = v.model ? [{ id: "model:" + v.model, title: v.model, name: v.model, link: "model:" + v.model, role: "演员" }] : [];
  return { id: vid, type: "detail", title: clean(v.title), posterPath: t(v.thumbnail), coverUrl: t(v.thumbnail), backdropPath: t(v.thumbnail),
    link: vid, mediaType: "movie", episodeItems: episodes, peoples: peoples, genreItems: genreItems };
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
