// ViralXXXPorn for REX (lai_viralxxxporn v1.0.0)
// 2026-12-08 新增：KVS 站 viralxxxporn.com/zh。最新更新/热门/高分 + 分类/模特枚举筛选卡；
// 详情 flashvars 真实档位分集（只留 720p 及以上，1080p 在前），get_file 直链点集播对应档位。
// 取数：直连→dfetch 中转→jina HTML，按解析结果验收。封面取 data-original/data-webp（懒加载占位图已避开）。

var SITE = "https://thothd.com";
var ZH = SITE;
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["Patreon", "patreon"], ["Anal", "anal"], ["Candid", "candid"], ["Bikini & Try On", "bikini-try-on"], ["Milf", "milf"], ["Big Ass", "big-ass"], ["Masturbation", "masturbation"], ["Deepthroat", "deepthroat"], ["Lesbian", "lesbian"], ["Twitch", "twitch"], ["Amateur", "amateur"], ["Fansly", "fansly"], ["Shemale", "shemale"], ["Ebony", "ebony"], ["3D", "3d"], ["Upskirt", "upskirt"], ["OnlyFans", "onlyfans"], ["Big Tits", "big-tits"], ["Latina", "latina"], ["Shower", "shower"], ["ASMR", "asmr"], ["Teens 18+", "teens"], ["Sex", "sex"], ["German", "german"], ["Blowjob", "blowjob"], ["Asian", "asian"], ["Cumshot", "cumshot"], ["TikTok", "tiktok"], ["Sextape", "sextape"], ["Hentai", "hentai"], ["Cosplay", "cosplay"], ["Instagram", "instagram-nudes"], ["Non Nude", "non-nude"], ["Kick", "kick"]];
var MODELS = [["Fernanda Mota Farhat", "fernanda-mota-farhat"], ["Christina Khalil", "christina-khalil-exclusive-leaks"], ["Yuliya Tsishchanka", "yuliya-tsishchanka"], ["Alicia Zore", "alicia-zore"], ["Ashley Tervort", "ashley-tervort"], ["Jasmin M", "jasmin-m"], ["skye_yasmin", "skye-yasmin2"], ["Lauren Alexis", "lauren-alexis"], ["Daisy Keech", "daisy-keech"], ["Badgrljade", "badgrljade"], ["Putri Cinta", "putri-cinta"], ["STPeach", "stpeach"], ["Brianna Bell", "brianna-bell"], ["Persephanii", "persephanii-exclusive-leaks"], ["Creolebarbieeee", "creolebarbieeee"], ["Molly Blair", "molly-blair"], ["Mikayla Demaiter", "mikayla-demaiter"], ["Perkyandpink", "perkyandpink"], ["Meredith Jacqueline", "meredith-jacqueline"], ["Arietta Adams", "arietta-adams"], ["Lucyisloud", "lucyisloud"], ["Chloe Lamb", "chloe-lamb"], ["Bbystar", "bbystar"], ["Kaedia Lang", "kaedia-lang"], ["Camilarreyna", "camilarreyna"], ["Giuliahoot", "giuliahoot"], ["Jizz Jazz", "jizz-jazz"], ["Oriana Zoeee", "oriana-zoeee"], ["Tigerlillie", "tigerlillie69"], ["Molly Bennett", "molly-bennett"], ["Nora Rivers", "nora-rivers"], ["Alexa Pearl", "alexa-pearl"], ["Nyny Irene", "nyny-irene"], ["Sara Underwood", "sara-underwood"], ["Uravity", "uravity"], ["Maplemistyx", "maplemistyx"], ["Gigi Torres", "gigi-torres"], ["Ninakhlv", "ninakhlv"], ["Alexis Mucci", "alexis-mucci"], ["Danielley Ayala", "danielley-ayala"], ["Lilysilcor", "lilysilcor"], ["Scarlettnior", "scarlettnior"], ["Bethany Jade", "bethany-jade"], ["Lynie Nicole", "lynie-nicole"], ["Troyachan", "troyachan"], ["Autumren", "autumren-2"], ["Francia James", "francia-james"], ["ManifestMary", "manifestmary"], ["Ora Young", "ora-young"], ["Babyoliviakitten", "babyoliviakitten"], ["Mella Barbie", "mella-barbie"], ["ArtDikaya", "artdikaya"], ["Harley West", "harley-west"], ["Coziebae", "coziebae"], ["Stefaniepaolao", "stefaniepaolao"], ["Xailormoon", "xailormoon"], ["Steffy Moreno", "steffy-moreno"], ["Luci_Satana", "luci-satana"], ["Irisadamsone", "irisadamsone"], ["Lacey Laid", "lacey-laid"], ["Ava Addams", "ava-addams"], ["Prvega", "prvega28"], ["Songheli", "songheli"], ["Robyn Banks", "robyn-banks"], ["Devorah Roloff", "devorah-roloff"], ["Moonformation", "moonformation"], ["Aida Cortes", "aida-cortes"], ["Kinokonekko", "kinokonekko"], ["Addison Ivy", "addison-ivy"], ["Kiko Baka", "kiko-baka-leaked"], ["Kedwarca", "kedwarca"], ["Zoie Burgher", "zoie-burgher"], ["Sopeachybaby", "sopeachybaby"], ["JozyBlows", "jozyblows"], ["Brattydeath", "brattydeath"], ["Nyla Caselli", "nyla-caselli"], ["Pokimane", "pokimane"], ["Jessika Power", "jessika-power"], ["Bl1ssy", "bl1ssy"], ["Cherryapricots", "cherryapricots"], ["Littletins", "littletins-exclusive-leaks"], ["Lissa Aires", "lissa-aires"], ["Darshelle Stevens", "darshelle-stevens"], ["Rileyfans", "rileyfans"], ["AliceNZ", "alicenz"], ["Katiemilkers", "katiemilkers"], ["Mercy Mendee", "mercy-mendee"], ["Molly Brooke", "molly-brooke"], ["Maria Nagai", "maria-nagai"], ["Moiicos", "moiicos43"], ["Josephine Jackson", "josephine-jackson"], ["Miss Dxxx", "miss-dxxx-leaked"], ["Dani Valentina", "dani-valentina"], ["Ella Hughes", "ella-hughes"], ["Misha Cross", "misha-cross"], ["Kenzie Anne", "kenzie-anne"], ["Gina Valentina", "gina-valentina"], ["Mandy Muse", "mandy-muse"], ["Callie Brooks", "callie-brooks"], ["MySweetApple", "mysweetapple"], ["Kelly Pearl", "kelly-pearl"], ["Muneka", "muneka69"], ["MissBella", "missbella"], ["Caitlyn Kash", "caitlyn-kash"], ["Tiana Blow", "tiana-blow"], ["Dani Tabares", "dani-tabares"], ["Sasha Rose", "sasha-rose"], ["Alissa Noir", "alissa-noir"], ["CJ Miles", "cj-miles"], ["Yanithebodyvip", "yanithebodyvip"], ["Angelicfuckdoll", "angelicfuckdoll"], ["Sara Calixto", "sara-calixto"], ["Chloe Lamour", "chloe-lamour"], ["Lilly Lopez", "lilly-lopez"], ["BeckyWhyte", "beckywhyte"], ["Geolaya", "geolaya1192"], ["Post_Rion", "post-rion"], ["Glokashy", "glokashy"], ["Thickymikyy", "thickymikyy"], ["Alyssa Kulani", "alyssa-kulani"], ["Zahra Elise", "zahra-elise"], ["Yma Louisa", "yma-louisa-exclusive-leaks"], ["Grittylife", "grittylife"], ["Rayven Chanel", "rayven-chanel"], ["Supaaastarrr", "supaaastarrr"], ["Bunni3png", "bunni3png"], ["Bassdrip", "bassdrip-leaked"], ["Pyoapple", "pyoapple"], ["DessD", "dessd"], ["Phiasco", "phiasco"], ["Kaybooz", "kaybooz"], ["Hayleytothemax", "hayleytothemax-leaks"], ["Rianna Conner Carpenter", "rianna-conner-carpenter"], ["Becky Hudson", "becky-hudson"], ["Imacribaby", "imacribaby"], ["Lacy Lennon", "lacy-lennon"], ["Ohsoyouaaliyah", "ohsoyouaaliyah"], ["AlyssaAdelene", "alyssaadelene"], ["Belle Jade", "belle-jade"], ["Missbunda", "missbunda-exclusive-leaks"], ["Carlycakesxo", "carlycakesxo"], ["Vina Sky", "vina-sky"], ["WoodBabee", "woodbabee"], ["Shelby Clayton", "shelby-clayton"], ["Emma Wesley", "emma-wesley"], ["Imsummer", "imsummer"], ["Anne Wünsche", "anne-wuensche-leaks"], ["Jodie Calussi", "jodie-calussi"], ["Goddess Taya", "goddess-taya"], ["Aiwaonly", "aiwaonly-leaks"], ["Ravekitty", "ravekitty-leaks"], ["Lilly Rae", "lilly-rae"], ["Antonella Kahllo", "antonella-kahllo"], ["VelvetValie", "velvetvalie"], ["Sabrinaalexis", "sabrinaalexis7"], ["GraceWearSlace", "gracewearslace-leaks"], ["Officialstrok3x", "officialstrok3x"], ["Thotayana", "thotayana"], ["Louiseion", "louiseion"], ["Queen Rogue", "queen-rogue"], ["KinkyKira", "kinkykira03"], ["Anisyia", "anisyia"], ["Luvcoregf", "luvcoregf"], ["Gracie Valentino", "gracie-valentino"], ["Clarababylegs", "clarababylegs"], ["Mars Noire", "mars-noire"], ["Mia Yokai", "mia-yokai"], ["Linny Hill", "linny-hill"], ["Mary Blank", "mary-blank"], ["Brianna Coppage", "brianna-coppage"], ["Daddysgirl", "daddysgirl222"], ["Natasha Nice", "natasha-nice"], ["Sofia Gomez", "sofia-gomez"], ["Lowri Rose", "lowri-rose"], ["Anna Kochanius", "anna-kochanius"], ["Jane Park", "jane-park"], ["Jane Park (UK)", "jane-park-uk"], ["Brooke Infurna", "brooke-infurna"], ["Katya Kotaro", "katya-kotaro"], ["Lilcutie_c", "lilcutie-c"], ["Dessyyc", "dessyyc"], ["Itslucesworld", "itslucesworld"], ["Hayley Davies", "hayley-davies"], ["TentacleBimbo", "tentaclebimbo"], ["Sasherraa", "sasherraa"], ["Riley Mae Lewis", "riley-mae-lewis-exclusive-leaks"], ["Emme White", "emme-white"], ["Moonsimorfin", "moonsimorfin"], ["Skylar Blue", "skylar-blue"], ["Liscia Miller", "liscia-miller"], ["Klaus", "klaus99"], ["Alejandro Xxhomemade", "alejandro-xxhomemade"], ["AlexProdVideo", "alexprodvideo"], ["Naijafamily", "naijafamily2"], ["Naijafamily", "naijafamily1"], ["Leila", "leila"], ["Bougie_bb", "bougie-bb"], ["Lola Rose", "lola-rose"], ["Aubreemullerx", "aubreemullerx"], ["Milaangelss", "milaangelss"], ["TinyTaya", "tinytaya"], ["jessmikemiller", "jessmikemiller2"], ["xoxoraelarue", "xoxoraelarue"], ["Hippie_j", "hippie-j12"], ["Kaylamanouss", "kaylamanouss"], ["bambi_b00_", "bambi-b00"], ["Barbieddoll", "barbieddoll"], ["prn_deli", "prn-deli"], ["Magstia", "magstia25"], ["miaaely", "miaaely"], ["dddakotka", "dddakotka"], ["Abruak", "abruak"], ["Jordan Millicent", "jordan-millicent"], ["Inkedsophiie", "inkedsophiie"], ["Immy", "immy"], ["Asia Doll", "asia-doll"], ["Paige British", "paige-british-leaked"], ["Ainsleyace", "ainsleyace"], ["Joell Perry", "joell-perry"], ["Darklory", "darklory-leaked"], ["Nicoleskirts", "nicoleskirts"], ["Kaelee Rene", "kaelee-rene-leaked"], ["Lou", "lou"], ["Luna Roulette", "luna-roulette"], ["Yummy Mira", "yummy-mira"], ["Serenity Cox", "serenity-cox"], ["Maximo Garcia", "maximo-garcia-exclusive-leaks"]];
var CAT_OPTS = [];
for (var _ci = 0; _ci < CATS.length; _ci++) CAT_OPTS.push({ title: CATS[_ci][0], value: CATS[_ci][1] });
var MODEL_OPTS = [];
for (var _mi = 0; _mi < MODELS.length; _mi++) MODEL_OPTS.push({ title: MODELS[_mi][0], value: MODELS[_mi][1] });
var TAGS = [["OnlyFans","onlyfans"],["大屁股","big-ass"],["巨乳","big-tits"],["业余","amateur"],["亚洲","asian"],["BBC","bbc"],["金发","blonde"],["MILF","milf"],["PAWG","pawg"],["肛交","anal"],["口交","blowjob"],["中出","creampie"],["女同","lesbian"],["三人行","threesome"],["自拍","homemade"],["直播","webcam"],["拉丁","latina"],["黑人","ebony"],["娇小","petite"],["丰满","curvy"],["红发","redhead"],["黑发","brunette"],["Cosplay","cosplay"],["内衣","lingerie"],["丝袜","stockings"],["BDSM","bdsm"],["恋物","fetish"],["潮吹","squirt"],["射精","cumshot"],["手淫","masturbation"],["POV","pov"],["公共","public"],["偷窥","voyeur"],["泄漏","leaked"],["Chaturbate","chaturbate"],["Sex Tape","sex-tape"],["裸体","nude"],["比基尼","bikini"]];
var TAG_OPTS = [];
for (var _ti = 0; _ti < TAGS.length; _ti++) TAG_OPTS.push({ title: TAGS[_ti][0], value: TAGS[_ti][1] });

WidgetMetadata = {
  id: "lai_thothd",
  title: "ThotHD",
  description: "ThotHD 视频源（真实分辨率线 + 分类/模特/标签筛选）",
  author: "lai",
  version: "1.0.2",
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
  // 2026-12-18: parallel legs, first parse-ok wins (serial could exceed app limit).
  var legs = [
    function () { return fetchOnce(url, ZH + "/"); },
    function () { return fetchOnce(DFETCH + encodeURIComponent(url), ""); },
    function () { return fetchOnce("https://r.jina.ai/" + url, "", true); }
  ];
  return await new Promise(function (resolve) {
    var pending = legs.length, done = false, lastParsed = null;
    function finish() { if (!done) { done = true; resolve(lastParsed); } }
    legs.forEach(function (leg) {
      Promise.resolve().then(leg).then(function (html) {
        if (done) return;
        if (html) {
          var parsed = null;
          try { parsed = parser(html); } catch (e) { parsed = null; }
          if (lastParsed == null) lastParsed = parsed;
          var ok = Array.isArray(parsed) ? parsed.length > 0 : !!parsed;
          if (ok) { done = true; resolve(parsed); return; }
        }
        if (--pending <= 0) finish();
      }).catch(function () { if (--pending <= 0) finish(); });
    });
  });
}
function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<a\s+[^>]*href="((?:https:\/\/thothd\.com)?\/videos\/\d+\/[^"]+)"[^>]*>/gi;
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
  if (kind === "tags") return ZH + "/tags/" + (t(params.tag) || TAGS[0][1]) + "/" + p;
  if (kind === "popular") return ZH + "/most-popular/" + p;
  if (kind === "toprated") return ZH + "/top-rated/" + p;
  if (kind === "cats") return ZH + "/categories/" + (t(params.cat) || CATS[0][1]) + "/" + p;
  if (kind === "models") return ZH + "/models/" + (t(params.model) || MODELS[0][1]) + "/" + p;
  return ZH + "/latest-updates/" + p;
}
async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (taxId && /\/(categories|models|tags)\//.test(taxId)) {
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

function kvsKey(license) {
  var d = String(license || "");
  if (d.length < 10) return "";
  var f = "";
  for (var g = 1; g < d.length; g++) { var n = parseInt(d[g], 10); f += n ? n : 1; }
  var j = parseInt(f.length / 2, 10);
  var k = parseInt(f.substring(0, j + 1), 10);
  var l = parseInt(f.substring(j), 10);
  var gg = Math.abs(l - k); f = gg; gg = Math.abs(k - l); f += gg; f *= 2; f = "" + f;
  var m = "";
  for (var a = 0; a < j + 1; a++) for (var h = 1; h <= 4; h++) { var nn = parseInt(d[a + h], 10) + parseInt(f[a], 10); if (nn >= 10) nn -= 10; m += nn; }
  return m;
}
function kvsDecode(url, license) {
  if (!/^function\//.test(url)) return url;
  var g = url.replace(/^function\//, "").split("/");
  var key = kvsKey(license);
  if (!key || !g[6]) return g.slice(1).join("/");
  var h = g[6].substring(0, 32);
  var j0 = h;
  for (var k = h.length - 1; k >= 0; k--) {
    var l = k;
    for (var m = k; m < key.length; m++) l += parseInt(key[m], 10);
    while (l >= h.length) l -= h.length;
    var n = "";
    for (var o = 0; o < h.length; o++) n += o === k ? h[l] : o === l ? h[k] : h[o];
    h = n;
  }
  g[6] = g[6].replace(j0, h);
  g.splice(0, 1);
  return g.join("/");
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return h.indexOf("video_url") >= 0 ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "ThotHD", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var name = clean(fvVal(html, "video_title")) || clean((html.match(/<title>([^<]+)/i) || [])[1] || "ThotHD");
  var pic = absUrl(fvVal(html, "preview_url") || (html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var lic = fvVal(html, "license_code");
  var cands = [];
  var pushU = function (u) { u = absUrl(kvsDecode(u, lic)); if (u && /\.mp4/i.test(u) && cands.indexOf(u) < 0) cands.push(u); };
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
