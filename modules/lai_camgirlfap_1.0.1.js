// CamgirlFap for REX (lai_camgirlfap v1.0.0)
// 2026-12-08 同步猫源修复：帖子分三类——KVS flashvars 直链 / VOE 嵌页 / vide0(Dood) 嵌页，
// 另有会员私密帖（游客无流，详情不给假线路）。VOE 跟随镜像跳转后 voeDecode 解主单，
// 按真实 RESOLUTION 分档（竖屏标 WxH）；Dood 手机直连 pass_md5 现铸、不过落 dfetch mode=dood；
// KVS get_file 点播现铸（loadResource 重跑详情）。分类 22 / 模特 80 / 标签 100 枚举筛选卡
// （2026-12-08 站方收割，标签按站内数量排序）。取数：直连→dfetch 中转→jina HTML，按解析结果验收。

var SITE = "https://camgirlfap.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["Dreamcam","dreamcam"],["Sakuralive","sakuralive"],["Uncategorized","uncategorized"],["Flirt4Free","flirt4free"],["Fansly","fansly"],["Manyvids","manyvids"],["Streamate","streamate"],["Stripchat","stripchat"],["MyFreeCams","myfreecams"],["BongaCams","bongacams"],["Chaturbate","chaturbate"],["Onlyfans","onlyfans"],["Cam","cam4"],["Showup","showup"],["Fantrie","fantrie"],["Amateur.tv","amateur-tv"],["Camsoda","camsoda"],["Premium","premium"],["Girlsdoporn","girlsdoporn"],["Patreon","patreon"],["Blacked","blacked"],["Youthlust","youthlust"]];
var MODELS = [["avaowenss","avaowenss"],["Jackplusjill","jackplusjill"],["ava_delightt","ava-delightt"],["Little_Poetry","little_poetry"],["bunny_vic","bunny_vic"],["stellapearl","stellapearl"],["jasminesummer","jasminesummer"],["lizhush_","lizhush_"],["alpha_luke","alpha_luke"],["barbiehumpxxx","barbiehumpxxx"],["floret_joy","floret_joy"],["telladreamer_","telladreamer_"],["Krystal_Lopez","krystal_lopez"],["MichelleFromChina18yes","michellefromchina18yes"],["CocoPie","cocopie0218"],["sieena","sieena"],["harleysummersss","harleysummersss"],["sophievj","sophievj"],["AriKytsya","arikytsya"],["SophieRaiin","sophieraiin"],["cataleyarusso","cataleyarusso"],["gerridae","gerridae"],["ItsCarlyJane","itscarlyjane"],["norabbyxox","norabbyxox"],["sexonmylvl","sexonmylvl"],["luvlivvyy","luvlivvyy"],["bunnydollstella","bunnydollstella"],["Bunni.Emmie","bunni-emmie"],["chadianiram","chadianiram"],["alexajefferies","alexajefferies"],["kaixkitsune","kaixkitsune"],["Rachel Cook","rachel-cook"],["roselyn_rose","roselyn-rose"],["sugarpoppyxo","sugarpoppyxo"],["indulgencex","indulgencex"],["itskassielee","itskassielee"],["juicyfruits","juicyfruits93"],["ohkaybunny","ohkaybunny"],["Anabel","anabel054"],["BallerinaCappuccino_","ballerinacappuccino"],["Daddyslut2_","daddyslut2-0"],["ObservingLala","observinglala"],["mayaxxhill","mayaxxhill"],["lena_blom","lena_blom"],["ImYujia","imyujia"],["_alice_","alice-1"],["arabicbarbie","arabicbarbie"],["evieevans","evieevans"],["JessyRey","jessyrey"],["miamiaof","miamiaof"],["KATEELIFE","kateelife"],["KawaiiSofey","kawaiisofey"],["lesi_moonie","lesi_moonie"],["Kusssecka","kusssecka"],["scarlettkissesxo","scarlettkissesxo"],["summerclarke","summerclarke2"],["Caylin","caylin"],["pornite","pornite69"],["angelllsworlddd","angelllsworlddd"],["gracieparker","gracieparker"],["ellaalexandraxo","ellaalexandraxo"],["dreamyylilah","dreamyylilah"],["Anaruru","anaruru222"],["Yemada","yemada"],["oliviacarterrr","oliviacarterrr"],["cutieeeeva","cutieeeeva"],["kjanecaron","kjanecaron"],["Seo_Ahn__","seo-ahn"],["PeechFuzzzz","peechfuzzzz"],["lilbabydai","lilbabydai"],["Foopahh","foopahh"],["effyloweell","effyloweell"],["LienSue","liensue"],["Caroline Zalog","caroline-zalog"],["bellabazooka","bellabazooka"],["swedishpetite","swedishpetite"],["LexiVixi","lexivixi"],["jadeteen","jadeteen"],["Eli_Sun","eli-sun"],["Christina Khalil","christina-khalil"]];
var TAGS = [["棕发","brunette"],["大屁股","ass"],["男女","boygirl"],["巨乳","big-tits"],["大奶","big-boobs"],["玩具","dildo"],["金发","blonde"],["假奶","fake-boobs"],["美甲","nails"],["剃毛","shaved"],["苗条","slim"],["裸体","nude"],["弯腰","bend-over"],["青春18+","teen"],["骑乘玩具","dildo-ride"],["美国","american"],["脱衣","undress"],["丁字裤","thong"],["脐钉","navel-piercing"],["纹身","tattoo"],["黑发","black-hair"],["手指","finger-pussy"],["娇小","petite"],["小奶","small-tits"],["天然","natural"],["揉弄","rub-pussy"],["年轻","young"],["口交","blowjob"],["Lovense","lovense"],["震动棒","vibrator"],["拉丁","latina"],["内衣","lingerie"],["topless","topless"],["挑逗","tease"],["假奶","fake-tits"],["性爱","sex"],["MFC","mfc"],["亚洲","asian"],["POV","pov"],["含玩具","suck-dildo"],["撸动","jerking"],["丝袜","stockings"],["抖臀","jiggle-ass"],["Instagram","instagram"],["后入","doggy"],["朋友","friends"],["晒痕","tanline"],["CB","cb"],["手遮胸","handbra"],["骑乘","ride-dick"],["弹臀","bouncing-ass"],["乳钉","nipple-piercing"],["女女","girlgirl"],["潮吹","squirts"],["鼻钉","nose-piercing"],["三人行","threesome"],["网红","influencer"],["扭臀","shake-ass"],["眼镜","glasses"],["侧边内裤","sidepanty"],["炮机","fuckmachine"],["传教士","missionary"],["短裤","shorts"],["肛交","anal"],["澳洲","aussie"],["精油","oil"],["高跟鞋","heels"],["淋浴","shower"],["弹胸","bouncing-boobs"],["露胸","flash-tits"],["乳沟","cleavage"],["骨感","skinny"],["业余","amateur"],["修剪","trimmed"],["奶油","creamy"],["哥伦比亚","colombian"],["恋足","feets"],["健身","fit"],["反骑乘","reverse-cowgirl"],["欧洲","european"],["美胸","amazing-boobs"],["口水","spit"],["油胸","oil-boobs"],["私密","private"],["红发","redhead"],["特写","closeup-pussy"],["舞蹈","dance"],["肛塞","butt-plug"],["比基尼","bikini"],["门票","ticket"],["英国","british"],["德国","german"],["颜射","facial"],["舔舐","lick-pussy"],["长发","long-hair"],["棕金发","bronde"],["油臀","oil-ass"],["挺胸","firm-boobs"],["TikTok","tiktok"],["内裤","underwear"]];

var CAT_OPTS = []; for (var _ci = 0; _ci < CATS.length; _ci++) CAT_OPTS.push({ title: CATS[_ci][0], value: CATS[_ci][1] });
var MODEL_OPTS = []; for (var _mi = 0; _mi < MODELS.length; _mi++) MODEL_OPTS.push({ title: MODELS[_mi][0], value: MODELS[_mi][1] });
var TAG_OPTS = []; for (var _ti = 0; _ti < TAGS.length; _ti++) TAG_OPTS.push({ title: TAGS[_ti][0], value: TAGS[_ti][1] });
var CAT_BY_SLUG = {}; for (var _cs = 0; _cs < CATS.length; _cs++) CAT_BY_SLUG[CATS[_cs][1]] = CATS[_cs][0];
var MODEL_BY_NAME = {}; for (var _mn = 0; _mn < MODELS.length; _mn++) MODEL_BY_NAME[String(MODELS[_mn][0]).toLowerCase()] = MODELS[_mn][1];

WidgetMetadata = {
  id: "lai_camgirlfap",
  title: "CamgirlFap",
  description: "CamgirlFap：最新更新/热门/高分 + 分类/模特/标签筛选，真实分辨率档位可选",
  author: "lai",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新更新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "latest" },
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
      { name: "tag", title: "标签", type: "enumeration", value: TAGS[0][1], enumOptions: TAG_OPTS },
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
  return SITE + "/" + u;
}
function originOf(u) {
  var m = String(u || "").match(/^(https?:\/\/[^/]+)/i);
  return m ? m[1] : SITE;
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
    function () { return fetchOnce(url, SITE + "/"); },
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
  var re = /<a[^>]+href="((?:https?:\/\/camgirlfap\.com)?\/video\/\d+\/[^"]*)"[^>]*>([\s\S]{0,6000}?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var href = absUrl(m[1]);
    if (seen[href]) continue;
    var block = m[2];
    var img = block.match(/<img[^>]+>/i);
    var cover = "";
    var title = "";
    if (img) {
      var tag = img[0];
      var cm = tag.match(/data-(?:src|webp|original)="([^"]+)"/i) || tag.match(/\ssrc="([^"]+)"/i);
      if (cm && cm[1].indexOf("data:") !== 0) cover = absUrl(cm[1]);
      var am = tag.match(/alt="([^"]*)"/i) || tag.match(/title="([^"]*)"/i);
      if (am) title = clean(am[1]);
    }
    if (!title) {
      var tm = m[0].match(/title="([^"]+)"/i);
      if (tm) title = clean(tm[1]);
    }
    if (!title) {
      var slug = (href.match(/\/video\/\d+\/([^/]+)\//) || [])[1] || "";
      title = clean(slug.replace(/-/g, " "));
    }
    if (!title) continue;
    seen[href] = true;
    var dur = (block.match(/(\d{1,2}:\d{2}(?::\d{2})?)/) || [])[1] || "";
    out.push({ id: href, type: "url", title: title, posterPath: cover, coverUrl: cover, backdropPath: cover,
      description: dur, link: href, mediaType: "movie" });
  }
  return out;
}
function listUrl(kind, params, page) {
  var p = page > 1 ? page + "/" : "";
  if (kind === "popular") return SITE + "/most-popular/" + p;
  if (kind === "toprated") return SITE + "/top-rated/" + p;
  if (kind === "cats") return SITE + "/categories/" + t(params.cat || CATS[0][1]) + "/" + p;
  if (kind === "models") return SITE + "/models/" + t(params.model || MODELS[0][1]) + "/" + p;
  if (kind === "tags") return SITE + "/tags/" + t(params.tag || TAGS[0][1]) + "/" + p;
  return SITE + "/latest-updates/" + p;
}
async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var url = listUrl(t(params.kind || "latest"), params, page);
  var items = await fetchParsed(url, parseCards);
  return items || [];
}
async function search(params) {
  params = params || {};
  var kw = t(params.keyword);
  if (!kw) return [];
  var page = parseInt(params.page, 10) || 1;
  var url = SITE + "/search/" + encodeURIComponent(kw) + "/" + (page > 1 ? page + "/" : "");
  var items = await fetchParsed(url, parseCards);
  return items || [];
}
function fvVal(html, key) {
  var m = html.match(new RegExp(key + "\\s*:\\s*'([^']*)'")) || html.match(new RegExp(key + "\\s*:\\s*\"([^\"]*)\""));
  return m ? m[1] : "";
}
function kvsDecode(u, lic) {
  u = t(u);
  if (!u || u.indexOf("function/0/") < 0 || !lic) return u;
  var s = u.replace(/^function\/0\//, "");
  var out = "";
  for (var i = 0; i < s.length; i++) {
    var c = s.charAt(i);
    var idx = lic.indexOf(c);
    if (idx >= 0) {
      var swap = idx % 2 === 0 ? idx + 1 : idx - 1;
      out += swap < lic.length ? lic.charAt(swap) : c;
    } else out += c;
  }
  return out;
}
async function fetchBytes(url, referer, range) {
  try {
    var headers = { "User-Agent": UA, Referer: referer || SITE + "/" };
    if (range) headers.Range = range;
    var r = await Widget.http.get(url, { headers: headers, timeout: 12000 });
    var data = r && r.data;
    if (!data) return null;
    if (typeof data === "string") {
      var b = new Uint8Array(data.length);
      for (var i = 0; i < data.length; i++) b[i] = data.charCodeAt(i) & 255;
      return b;
    }
    return new Uint8Array(data);
  } catch (e) { return null; }
}
function tkhdDims(b) {
  var best = null;
  for (var i = 0; i + 8 < b.length; i++) {
    if (b[i] === 0x74 && b[i + 1] === 0x6b && b[i + 2] === 0x68 && b[i + 3] === 0x64) {
      var ver = b[i + 4];
      var wOff = ver === 1 ? i + 4 + 88 : i + 4 + 76;
      if (wOff + 8 <= b.length) {
        var w = ((b[wOff] << 24) | (b[wOff + 1] << 16) | (b[wOff + 2] << 8) | b[wOff + 3]) / 65536;
        var h = ((b[wOff + 4] << 24) | (b[wOff + 5] << 16) | (b[wOff + 6] << 8) | b[wOff + 7]) / 65536;
        if (w > 0 && h > 0 && h < 5000 && w < 8000) {
          if (!best || h > best.h) best = { w: Math.round(w), h: Math.round(h) };
        }
      }
    }
  }
  return best;
}
async function probeMp4Dims(url, referer) {
  var b = await fetchBytes(url, referer, "bytes=0-262143");
  if (!b) return null;
  var d = tkhdDims(b);
  if (d) return d;
  var b2 = await fetchBytes(url, referer, "bytes=0-1048575");
  return b2 ? tkhdDims(b2) : null;
}
function spsDims(b) {
  var best = null;
  for (var i = 0; i + 4 < b.length; i++) {
    var is4 = b[i] === 0 && b[i + 1] === 0 && b[i + 2] === 0 && b[i + 3] === 1;
    var is3 = !is4 && b[i] === 0 && b[i + 1] === 0 && b[i + 2] === 1;
    if (!is4 && !is3) continue;
    var nalOff = i + (is4 ? 4 : 3);
    if ((b[nalOff] & 31) !== 7) { if (is4) i += 3; continue; }
    var d = parseSps(b, nalOff + 1);
    if (d && d.w > 0 && d.h > 0 && d.h < 5000) { if (!best || d.h > best.h) best = d; }
    if (is4) i += 3;
  }
  return best;
}
function parseSps(b, off) {
  try {
    var rbsp = [];
    for (var i = off; i < b.length && rbsp.length < 256; i++) {
      if (i + 2 < b.length && b[i] === 0 && b[i + 1] === 0 && b[i + 2] === 3) { rbsp.push(0, 0); i += 2; continue; }
      rbsp.push(b[i]);
    }
    var pos = 0;
    function bit() { var v = (rbsp[pos >> 3] >> (7 - (pos & 7))) & 1; pos++; return v; }
    function bits(n) { var v = 0; for (var k = 0; k < n; k++) v = (v << 1) | bit(); return v; }
    function ue() { var z = 0; while (bit() === 0 && z < 32) z++; return (1 << z) - 1 + bits(z); }
    function se() { var v = ue(); return v % 2 === 0 ? -(v / 2) : (v + 1) / 2; }
    var profile = bits(8); bits(8); bits(8); ue();
    var chroma = 1;
    if (profile === 100 || profile === 110 || profile === 122 || profile === 244 || profile === 44 || profile === 83 || profile === 86 || profile === 118 || profile === 128 || profile === 138 || profile === 139 || profile === 134 || profile === 135) {
      chroma = ue();
      if (chroma === 3) bit();
      ue(); ue(); bit();
      if (bit()) { var n = chroma !== 3 ? 8 : 12; for (var s = 0; s < n; s++) { if (bit()) { var size = s < 6 ? 16 : 64; var last = 8, next = 8; for (var j = 0; j < size; j++) { if (next !== 0) { var d = se(); next = (last + d + 256) % 256; } last = next === 0 ? last : next; } } } }
    }
    ue();
    var pocType = ue();
    if (pocType === 0) ue();
    else if (pocType === 1) { bit(); se(); se(); var cyc = ue(); for (var c = 0; c < cyc; c++) se(); }
    ue(); bit();
    var wMbs = ue() + 1;
    var hMap = ue() + 1;
    var frameMbsOnly = bit();
    if (!frameMbsOnly) bit();
    bit();
    var cropL = 0, cropR = 0, cropT = 0, cropB = 0;
    if (bit()) { cropL = ue(); cropR = ue(); cropT = ue(); cropB = ue(); }
    var subW = chroma === 1 || chroma === 2 ? 2 : 1;
    var subH = chroma === 1 ? 2 : 1;
    var w = wMbs * 16 - (cropL + cropR) * subW;
    var h = (2 - frameMbsOnly) * hMap * 16 - (cropT + cropB) * subH * (2 - frameMbsOnly);
    return { w: w, h: h };
  } catch (e) { return null; }
}
async function probeHlsLines(masterUrl, referer) {
  var master = "";
  try { master = await fetchOnce(masterUrl, referer); } catch (e) { master = ""; }
  if (!master || master.indexOf("#EXTM3U") < 0) return [];
  var base = masterUrl.slice(0, masterUrl.lastIndexOf("/") + 1);
  var hasAudio = /#EXT-X-MEDIA:[^\n]*TYPE=AUDIO/i.test(master);
  var variants = [];
  var lines = master.split("\n");
  for (var i = 0; i < lines.length; i++) {
    var ln = t(lines[i]);
    if (ln.indexOf("#EXT-X-STREAM-INF") === 0) {
      var rm = ln.match(/RESOLUTION=(\d+)x(\d+)/i);
      var bm = ln.match(/BANDWIDTH=(\d+)/i);
      var uri = "";
      for (var j = i + 1; j < lines.length; j++) { var nx = t(lines[j]); if (nx && nx.charAt(0) !== "#") { uri = nx; break; } }
      if (uri) variants.push({ w: rm ? parseInt(rm[1], 10) : 0, h: rm ? parseInt(rm[2], 10) : 0, bw: bm ? parseInt(bm[1], 10) : 0, url: uri.indexOf("http") === 0 ? uri : base + uri });
    }
  }
  function labelOf(w, h) { return w && h && w < h ? w + "x" + h + "竖屏" : h + "p"; }
  if (!variants.length) {
    var segUri = "";
    for (var k = 0; k < lines.length; k++) { var sl = t(lines[k]); if (sl && sl.charAt(0) !== "#") { segUri = sl; break; } }
    if (segUri) {
      var segUrl = segUri.indexOf("http") === 0 ? segUri : base + segUri;
      var sb = await fetchBytes(segUrl, referer, "bytes=0-262143");
      var sd = sb ? spsDims(sb) : null;
      if (sd) return [{ label: labelOf(sd.w, sd.h), h: sd.h, url: masterUrl, headers: { "User-Agent": UA, Referer: referer } }];
    }
    return [{ label: "HLS", h: 0, url: masterUrl, headers: { "User-Agent": UA, Referer: referer } }];
  }
  variants.sort(function (a, b) { return (b.h - a.h) || (b.bw - a.bw); });
  if (hasAudio) {
    var top = variants[0];
    return [{ label: labelOf(top.w, top.h), h: top.h, url: masterUrl, headers: { "User-Agent": UA, Referer: referer } }];
  }
  var out = [];
  var seenH = {};
  for (var v = 0; v < variants.length; v++) {
    var vr = variants[v];
    if (!vr.h) {
      var vb = null;
      try {
        var vtxt = await fetchOnce(vr.url, referer);
        var vseg = (vtxt.split("\n").filter(function (x) { var s = t(x); return s && s.charAt(0) !== "#"; })[0]) || "";
        if (vseg) {
          var vbase = vr.url.slice(0, vr.url.lastIndexOf("/") + 1);
          vb = await fetchBytes(vseg.indexOf("http") === 0 ? vseg : vbase + vseg, referer, "bytes=0-262143");
        }
      } catch (e) { vb = null; }
      var vd = vb ? spsDims(vb) : null;
      if (vd) { vr.w = vd.w; vr.h = vd.h; }
    }
    if (!vr.h) continue;
    var lab = labelOf(vr.w, vr.h);
    if (seenH[lab]) continue;
    seenH[lab] = true;
    out.push({ label: lab, h: vr.h, url: vr.url, headers: { "User-Agent": UA, Referer: referer } });
  }
  var hi = out.filter(function (l) { return l.h >= 720; });
  return hi.length ? hi : out.slice(0, 1);
}
function b64decode(s) {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  var buf = 0, bits = 0;
  for (var i = 0; i < s.length; i++) {
    var c = s.charAt(i);
    if (c === "=") break;
    var v = chars.indexOf(c);
    if (v < 0) continue;
    buf = (buf << 6) | v; bits += 6;
    if (bits >= 8) { bits -= 8; out += String.fromCharCode((buf >> bits) & 255); }
  }
  return out;
}
function rot13(s) {
  return s.replace(/[a-zA-Z]/g, function (c) {
    var base = c <= "Z" ? 65 : 97;
    return String.fromCharCode(base + (c.charCodeAt(0) - base + 13) % 26);
  });
}
function voeDecode(enc) {
  try {
    var s = String(enc || "");
    var markers = ["@$", "^^", "~@", "%?", "*~", "!!", "#&"];
    for (var i = 0; i < markers.length; i++) s = s.split(markers[i]).join("_");
    s = s.split("_").join("");
    s = b64decode(rot13(s));
    var shifted = "";
    for (var j = 0; j < s.length; j++) shifted += String.fromCharCode(s.charCodeAt(j) - 3);
    s = b64decode(shifted.split("").reverse().join(""));
    var obj = JSON.parse(s);
    return obj && obj.source ? obj.source : "";
  } catch (e) { return ""; }
}
async function resolveVoe(embedUrl) {
  var cur = embedUrl;
  var page = "";
  for (var hop = 0; hop < 4; hop++) {
    page = "";
    try { page = await fetchOnce(cur, SITE + "/"); } catch (e) { page = ""; }
    if (!page) return [];
    var redir = page.match(/location\.replace\(\s*['"]([^'"]+)['"]\s*\)/) || page.match(/location\.href\s*=\s*['"]([^'"]+)['"]/) || page.match(/window\.location\s*=\s*['"]([^'"]+)['"]/);
    if (redir && /Redirecting/i.test(page)) { cur = redir[1]; continue; }
    break;
  }
  var blobM = page.match(/<script[^>]+type="application\/json"[^>]*>([\s\S]*?)<\/script>/i);
  var master = "";
  if (blobM) {
    try {
      var arr = JSON.parse(blobM[1]);
      var enc = Array.isArray(arr) ? arr[0] : arr;
      if (typeof enc === "string") master = voeDecode(enc);
    } catch (e) { master = ""; }
  }
  if (!master) {
    var direct = page.match(/https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*/i);
    if (direct) master = direct[0].replace(/\\\//g, "/");
  }
  if (!master) return [];
  return probeHlsLines(master, originOf(cur) + "/");
}
function randStr(n) {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return s;
}
async function doodDirect(embedUrl) {
  var origin = originOf(embedUrl);
  var page = "";
  try { page = await fetchOnce(embedUrl, SITE + "/"); } catch (e) { page = ""; }
  var pm = page.match(/\$\.get\(\s*'(\/pass_md5\/[^']+)'\s*\)/) || page.match(/(\/pass_md5\/[A-Za-z0-9/]+)/);
  if (!pm) return "";
  var passPath = pm[1];
  var token = (passPath.match(/\/pass_md5\/[^/]+\/([A-Za-z0-9]+)/) || [])[1] || "";
  var base = "";
  try { base = t(await fetchOnce(origin + passPath, embedUrl)); } catch (e) { base = ""; }
  if (!base || base.indexOf("http") !== 0) return "";
  return base + randStr(10) + "?token=" + token + "&expiry=" + Date.now();
}
async function doodViaRelay(embedUrl) {
  try {
    var txt = await fetchOnce(DFETCH + encodeURIComponent(embedUrl) + "&mode=dood", "");
    var obj = JSON.parse(txt);
    if (obj && obj.ok && (obj.mp4 || obj.url)) return obj.mp4 || obj.url;
  } catch (e) { return ""; }
  return "";
}
async function resolveDood(embedUrl) {
  var url = await doodDirect(embedUrl);
  if (!url) url = await doodViaRelay(embedUrl);
  if (!url) {
    // 2026-12-08: Dood 全线真人验证；落中转真浏览器现解流（doodplay），详情先热身。
    var playUrl = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=doodplay&u=" + encodeURIComponent(embedUrl) + "&r=" + encodeURIComponent(SITE + "/");
    try { Widget.http.get("https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=dood2&u=" + encodeURIComponent(embedUrl) + "&r=" + encodeURIComponent(SITE + "/"), { headers: { "User-Agent": UA }, timeout: 55000 }).catch(function () {}); } catch (e) {}
    return [{ label: "Dood", h: 0, url: playUrl, headers: { "User-Agent": UA, Referer: "https://f4-sess-acme-a76e1.vercel.app/" } }];
  }
  var dims = await probeMp4Dims(url, originOf(embedUrl) + "/");
  var label = dims ? (dims.w < dims.h ? dims.w + "x" + dims.h + "竖屏" : dims.h + "p") : "Dood";
  return [{ label: label, h: dims ? dims.h : 0, url: url, headers: { "User-Agent": UA, Referer: originOf(embedUrl) + "/" } }];
}
async function resolveLines(html, durl) {
  var lines = [];
  var lic = fvVal(html, "license_code");
  var cands = [];
  var pushU = function (u) {
    u = absUrl(kvsDecode(u, lic));
    if (u && /\.mp4/i.test(u) && cands.indexOf(u) < 0) cands.push(u);
  };
  pushU(fvVal(html, "video_url"));
  for (var i = 1; i <= 4; i++) pushU(fvVal(html, "video_alt_url" + (i === 1 ? "" : i)));
  pushU(fvVal(html, "event_reporting2"));
  var kvsLines = [];
  var seenFile = {};
  for (var ci = 0; ci < cands.length; ci++) {
    var u = cands[ci];
    var fn = (u.match(/\/([^/]+\.mp4)/i) || [])[1] || u;
    if (seenFile[fn]) continue;
    seenFile[fn] = true;
    var dims = await probeMp4Dims(u, durl);
    var pm2 = u.match(/_(\d{3,4})p\.mp4/i);
    var h = dims ? dims.h : (pm2 ? parseInt(pm2[1], 10) : 0);
    var label = dims ? (dims.w < dims.h ? dims.w + "x" + dims.h + "竖屏" : dims.h + "p") : (h ? h + "p" : "原画");
    kvsLines.push({ label: label, h: h, url: u, headers: { "User-Agent": UA, Referer: SITE + "/" } });
  }
  var hi = kvsLines.filter(function (l) { return l.h >= 720; });
  lines = lines.concat(hi.length ? hi : kvsLines.sort(function (a, b) { return b.h - a.h; }).slice(0, 1));
  var iframes = [];
  var ire = /<iframe[^>]+src="([^"]+)"/gi;
  var im;
  while ((im = ire.exec(html)) !== null) iframes.push(im[1].replace(/&amp;/g, "&"));
  var voeEmbeds = iframes.filter(function (s) { return /voe\.sx\/e\//i.test(s); });
  var doodEmbeds = iframes.filter(function (s) { return /(vide0\.net|d000d\.com|dood\.[a-z]+|playmogo\.com)\/e\//i.test(s); });
  for (var vi = 0; vi < voeEmbeds.length; vi++) {
    var vl = await resolveVoe(voeEmbeds[vi]);
    lines = lines.concat(vl);
  }
  for (var di = 0; di < doodEmbeds.length; di++) {
    var dl = await resolveDood(doodEmbeds[di]);
    lines = lines.concat(dl);
  }
  lines.sort(function (a, b) { return b.h - a.h; });
  var out = [];
  var seenLab = {};
  for (var li = 0; li < lines.length && out.length < 8; li++) {
    if (seenLab[lines[li].label]) continue;
    seenLab[lines[li].label] = true;
    out.push(lines[li]);
  }
  return out;
}
function detailAccepted(html) {
  if (html.indexOf("video_url") >= 0) return true;
  if (/voe\.sx\/e\/|vide0\.net\/e\/|d000d\.com\/e\//i.test(html)) return true;
  if (/private video|members only|This video is private/i.test(html)) return true;
  return /<h1/i.test(html);
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return detailAccepted(h) ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "CamgirlFap", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var name = clean(fvVal(html, "video_title")) || clean((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "") || clean((html.match(/<title>([^<]+)/i) || [])[1] || "CamgirlFap");
  name = name.replace(/\s*-\s*CamgirlFap\s*$/i, "").trim();
  var pic = absUrl(fvVal(html, "preview_url") || (html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var lines = await resolveLines(html, durl);
  var episodes = lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: l.headers || { "User-Agent": UA, Referer: SITE + "/" } };
  });
  var genreItems = [];
  var gseen = {};
  var catNames = t(fvVal(html, "video_categories")).split(",").map(function (x) { return clean(x); }).filter(Boolean);
  for (var gi = 0; gi < catNames.length; gi++) {
    var en = catNames[gi];
    var slug = en.toLowerCase().replace(/\s+/g, "-");
    var zhName = CAT_BY_SLUG[slug] || en;
    if (gseen[zhName]) continue;
    gseen[zhName] = true;
    genreItems.push({ id: SITE + "/categories/" + slug + "/", title: zhName, link: SITE + "/categories/" + slug + "/" });
  }
  var peoples = [];
  var modelNames = t(fvVal(html, "video_models")).split(",").map(function (x) { return clean(x); }).filter(Boolean);
  for (var pi = 0; pi < modelNames.length; pi++) {
    var mn = modelNames[pi];
    var mslug = MODEL_BY_NAME[mn.toLowerCase()];
    peoples.push({ id: mslug ? SITE + "/models/" + mslug + "/" : mn, title: mn, name: mn,
      link: mslug ? SITE + "/models/" + mslug + "/" : SITE + "/search/" + encodeURIComponent(mn) + "/", role: "演员" });
  }
  var related = parseCards(html).filter(function (c) { return c.id !== durl; }).slice(0, 12);
  var ret = { id: durl, type: "detail", title: name, posterPath: pic, coverUrl: pic, backdropPath: pic,
    description: name, link: durl, mediaType: "movie", episodeItems: episodes };
  if (genreItems.length) ret.genreItems = genreItems;
  if (peoples.length) ret.peoples = peoples;
  if (related.length) ret.relatedItems = related;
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
    return out0.length ? out0 : eps0;
  }
  var dd = await loadDetail(rawLink);
  return (dd && dd.episodeItems) || [];
}
