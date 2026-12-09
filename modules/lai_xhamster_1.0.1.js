// XHamster — zh.xhamster.com
// 1.0.0：最新/今日热门/本周热门/本月热门/热门/趋势/VR/分类（203 卡）/模特（60 卡）/频道（60 卡）；
// 详情 xplayer sources 自定义解码（table/key/order + 6 路字节发生器）出真实分辨率线，
// 播放地址绑铸造出口，点播现铸；取数直连（桌面 UA）→jina html→中转，按解析结果验收。
var SITE = "https://zh.xhamster.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DUA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["18 岁印度人","/tags/18-year-old-indian"],["18 岁的印度妹子","/tags/18-year-old-indian-girl"],["18 岁的阴户","/tags/18-year-old-pussy"],["3D 成人动漫","/tags/3d-hentai"],["不丹人","/categories/bhutanese"],["丑陋","/categories/ugly"],["中国人","/categories/chinese"],["中非人","/categories/central-african"],["丹麦人","/categories/danish"],["乌克兰人","/categories/ukrainian"],["乌兹别克人","/categories/uzbek"],["乌干达人","/categories/ugandan"],["乌拉圭人","/categories/uruguayan"],["乍得人","/categories/chadian"],["也门人","/categories/yemeni"],["亚美尼亚人","/categories/armenian"],["人工智能","/categories/ai"],["以色列人","/categories/israeli"],["伊拉克人","/categories/iraqi"],["伊朗人","/categories/iranian"],["伯利兹人","/categories/belizean"],["保加利亚人","/categories/bulgarian"],["克罗地亚人","/categories/croatian"],["关岛人","/categories/guamanian"],["冈比亚人","/categories/gambian"],["冰岛人","/categories/icelandic"],["几内亚人","/categories/guinean"],["几内亚比绍人","/categories/bissau-guinean"],["刚果（布）人","/categories/congo-brazzaville"],["刚果（金）人","/categories/congolese"],["利比亚人","/categories/libyan"],["利比里亚人","/categories/liberian"],["加拿大人","/categories/canadian"],["加纳人","/categories/ghanaian"],["加蓬人","/categories/gabonese"],["匈牙利人","/categories/hungarian"],["北爱尔兰人","/categories/northern-irish"],["南苏丹人","/categories/south-sudanese"],["南非人","/categories/south-african"],["卡塔尔人","/categories/qatari"],["卢旺达人","/categories/rwandan"],["卢森堡人","/categories/luxembourg"],["印尼人","/categories/indonesian"],["印度人","/categories/indian"],["危地马拉人","/categories/guatemalan"],["厄瓜多尔人","/categories/ecuadorian"],["厄立特里亚人","/categories/eritrean"],["叙利亚人","/categories/syrian"],["古巴人","/categories/cuban"],["台湾人","/categories/taiwanese"],["吉尔吉斯斯坦人","/categories/kyrgyz"],["哈萨克人","/categories/kazakh"],["哥伦比亚人","/categories/colombian"],["哥斯达黎加人","/categories/costa-rican"],["喀麦隆人","/categories/cameroonian"],["土库曼人","/categories/turkmen"],["土耳其人","/categories/turkish"],["圣卢西亚人","/categories/saint-lucian"],["圭亚那人","/categories/guyanese"],["坦桑尼亚人","/categories/tanzanian"],["埃及人","/categories/egyptian"],["埃塞俄比亚人","/categories/ethiopian"],["基里巴斯人","/categories/kiribati"],["塔吉克人","/categories/tajik"],["塞内加尔人","/categories/senegalese"],["塞尔维亚人","/categories/serbian"],["塞拉利昂人","/categories/sierra-leonean"],["塞浦路斯人","/categories/cypriot"],["墨西哥人","/categories/mexican"],["多哥人","/categories/togolese"],["多米尼加人","/categories/dominican"],["奥兰群岛","/categories/alandic-islands"],["奥地利人","/categories/austrian"],["女性色情内容","/categories/porn-for-women"],["委内瑞拉人","/categories/venezuelan"],["威尔士人","/categories/welsh"],["孟加拉人","/categories/bangladeshi"],["安哥拉人","/categories/angolan"],["安提瓜人","/categories/antiguan"],["安道尔人","/categories/andorran"],["密克罗尼西亚人","/categories/micronesian"],["尼加拉瓜人","/categories/nicaraguan"],["尼日利亚人","/categories/nigerian"],["尼日尔人","/categories/nigerien"],["尼泊尔人","/categories/nepali"],["巴勒斯坦人","/categories/palestinian"],["巴哈马人","/categories/bahamian"],["巴基斯坦人","/categories/pakistani"],["巴巴多斯人","/categories/barbadian"],["巴布亚人","/categories/papuan"],["巴拉圭人","/categories/paraguayan"],["巴拿马人","/categories/panamanian"],["巴林人","/categories/bahraini"],["巴西人","/categories/brazilian"],["布基纳法索人","/categories/burkinabe"],["布隆迪人","/categories/burundian"],["希腊人","/categories/greek"],["帕劳人","/categories/palauan"],["所罗门群岛人","/categories/solomon-island"],["拉脱维亚人","/categories/latvian"],["挪威人","/categories/norwegian"],["捷克人","/categories/czech"],["摩尔多瓦人","/categories/moldovan"],["摩洛哥人","/categories/moroccan"],["斐济人","/categories/fijian"],["斯威士兰人","/categories/swazi"],["斯洛文尼亚人","/categories/slovenian"],["斯里兰卡人","/categories/sri-lankan"],["新加坡人","/categories/singaporean"],["新西兰人","/categories/new-zealand"],["智利人","/categories/chilean"],["枕头骑乘","/categories/pillow-humping"],["格林纳达人","/categories/grenadian"],["格陵兰人","/categories/greenlandic"],["格鲁吉亚人","/categories/georgian"],["梵帝冈人","/categories/vatican"],["比利时人","/categories/belgian"],["毛里塔尼亚人","/categories/mauritanian"],["毛里求斯人","/categories/mauritian"],["汤加人","/categories/tongan"],["沙特人","/categories/saudi"],["法国人","/categories/french"],["法属波利尼西亚人","/categories/french-polynesian"],["法罗群岛人","/categories/faroese"],["波兰人","/categories/polish"],["波多黎各人","/categories/puerto-rican"],["波斯尼亚人","/categories/bosnian"],["泰国人","/categories/thai"],["津巴布韦人","/categories/zimbabwean"],["洪都拉斯人","/categories/honduran"],["海地人","/categories/haitian"],["澳大利亚人","/categories/australian"],["爱尔兰人","/categories/irish"],["爱沙尼亚人","/categories/estonian"],["牙买加人","/categories/jamaican"],["特立尼达人","/categories/trinidadian"],["玻利维亚人","/categories/bolivian"],["瑞典人","/categories/swedish"],["瑞士人","/categories/swiss"],["瓜德罗普岛人","/categories/guadeloupean"],["留尼汪人","/categories/reunionese"],["白俄罗斯人","/categories/belarusian"],["百慕大人","/categories/bermudian"],["直布罗陀人","/categories/gibraltar"],["科威特人","/categories/kuwaiti"],["科摩罗人","/categories/comorian"],["科特迪瓦人","/categories/ivorian"],["秘鲁人","/categories/peruvian"],["突尼斯人","/categories/tunisian"],["立陶宛人","/categories/lithuanian"],["索托人","/categories/basotho"],["索马里人","/categories/somali"],["约旦人","/categories/jordanian"],["纳米比亚人","/categories/namibian"],["缅甸人","/categories/burmese"],["罗马尼亚人","/categories/romanian"],["美国离岛人","/categories/us-outlying-islands"],["美属维尔京群岛人","/categories/usvi"],["老挝人","/categories/lao"],["肯尼亚人","/categories/kenyan"],["脱肛","/categories/prolapse"],["色情作品","/tags/porn"],["芬兰人","/categories/finnish"],["苏丹人","/categories/sudanese"],["苏格兰人","/categories/scottish"],["苏里南人","/categories/surinamese"],["英国人","/categories/british"],["英国帅哥","/categories/english"],["荷兰人","/categories/dutch"],["莫桑比克人","/categories/mozambican"],["菲律宾女人","/categories/filipina"],["萨尔瓦多人","/categories/salvadoran"],["萨摩亚人","/categories/samoan"],["葡萄牙人","/categories/portuguese"],["蒙古人","/categories/mongolian"],["西班牙人","/categories/spanish"],["评分最高","/categories/top"],["贝宁人","/categories/beninese"],["财务支配","/categories/financial-domination"],["赞比亚人","/categories/zambian"],["越南人","/categories/vietnamese"],["阿塞拜疆人","/categories/azeri"],["阿富汗人","/categories/afghan"],["阿尔及利亚人","/categories/algerian"],["阿尔巴尼亚人","/categories/albanian"],["阿曼人","/categories/omani"],["阿根廷人","/categories/argentinian"],["阿联酋人","/categories/emiri"],["阿鲁巴人","/categories/aruban"],["非色情","/categories/sfw"],["香港人","/categories/hong-kong"],["马其顿人","/categories/macedonian"],["马尔代夫人","/categories/maldivian"],["马尔加什人","/categories/malagasy"],["马恩岛人","/categories/manx"],["马拉维人","/categories/malawian"],["马来西亚人","/categories/malaysian"],["马绍尔人","/categories/marshallese"],["马耳他人","/categories/maltese"],["马里人","/categories/malian"],["高棉人","/categories/cambodian"],["黎巴嫩人","/categories/lebanese"],["黑山人","/categories/montenegrin"]];
var STARS = [["可可·洛夫洛克(630)","coco-lovelock"],["Tejashwini(290)","tejashwini"],["米婭·卡莉法(197)","mia-khalifa"],["爱莉克斯之星(224)","alyx-star"],["Polly Yangs(443)","polly-yangs"],["安吉拉·怀特(1249)","angela-white"],["达尼·丹尼尔斯(1078)","dani-daniels"],["Natasha Nice(1538)","natasha-nice"],["Johnny Sins(1009)","johnny-sins"],["Monique Fuentes(421)","monique-fuentes"],["伊丽莎·伊巴拉(702)","eliza-ibarra"],["Tina Nandi(349)","tina-nandi"],["旋律标记(516)","melody-marks"],["Sara Blonde(324)","sara-blonde"],["科里·蔡斯(1230)","cory-chase"],["一分钱的理发师(1034)","penny-barber"],["亚历克斯亚当斯(940)","alex-adams"],["Brianna Beach(714)","brianna-beach"],["Emma Anturin(204)","emma-anturin"],["Kathy Lee(308)","kathy-lee"],["艾米丽·威利斯(761)","emily-willis"],["Danny D(1148)","danny-d"],["Zoya Rathore(152)","zoya-rathore"],["萊利·里德(1548)","riley-reid"],["瓦倫蒂娜·納皮(1302)","valentina-nappi"],["Cherie DeVille(1545)","cherie-deville"],["Lauren Phillips(1554)","lauren-phillips"],["阿贝拉危险(1423)","abella-danger"],["珊妮·粱妮(136)","sunny-leone"],["Tim Deen(901)","tim-deen"],["Mariana Martix(450)","mariana-martix"],["布蕾克·布洛森(660)","blake-blossom"],["Hazel Moore(556)","hazel-moore"],["Brandi Love(927)","brandi-love"],["Sarah Arabic(163)","sarah-arabic"],["Hannah Miller(229)","hannah-miller"],["肯齐·里维斯(895)","kenzie-reeves"],["莱安娜·洛文斯(519)","leana-lovings"],["Jmac(2598)","jmac"],["露露·朱(684)","lulu-chu"],["Jordi El Nino Polla(731)","jordi-el-nino-polla"],["塞伦·德·梅尔(798)","syren-demer"],["莉娜·保羅(885)","lena-paul"],["Cathy Heaven(743)","cathy-heaven"],["Jasmine Sherni(92)","jasmine-sherni"],["Jax Slayher(1592)","jax-slayher"],["莱克西·洛尔(613)","lexi-lore"],["Chanel Preston(1012)","chanel-preston"],["Violet Myers(308)","violet-myers"],["Ava Addams(863)","ava-addams"],["阿比盖尔·莫里斯是(133)","abigaiil-morris"],["玛丽斯卡十世(334)","mariska-x"],["拉娜·羅德斯(543)","lana-rhoades"],["Adriana Chechik(1563)","adriana-chechik"],["迪·威廉姆斯(1096)","dee-williams"],["瑞秋·卡瓦利(712)","rachael-cavalli"],["莱克西-露娜(709)","lexi-luna"],["Julia Ann(2202)","julia-ann"],["里根福克斯(767)","reagan-foxx"],["Sheena Ryder(724)","sheena-ryder"]];
var CHANS = [["Brazzers(7191)","brazzers"],["Team Skeet(8592)","team-skeet"],["Love Home Porn(2895)","love-home-porn"],["Pure Taboo(1441)","pure-taboo"],["My pervy family(1111)","my-pervy-family"],["Family Strokes(1516)","family-strokes"],["BLACKED(641)","blacked-com"],["Private Society(811)","private-society"],["Moms Teach Sex(437)","moms-teach-sex"],["Naughty America(3455)","naughty-america"],["Mature NL(9242)","mature-nl"],["Mylf(3163)","mylf"],["NIKS INDIAN(270)","niks-indian"],["18 Virgin Sex(579)","18-virgin-sex"],["New Sensations(2422)","new-sensations"],["OopsFamily(871)","oops-family"],["Pervmom(1335)","pervmom"],["Adult Time(2525)","adult-time"],["EroticOnly(26882)","eroticonly"],["Model Media Asia(1005)","modelmediaasia"],["Family XXX(623)","family-xxx"],["Sis Loves Me(1607)","sis-loves-me"],["VIXEN(702)","vixen"],["Reality Kings(7691)","reality-kings"],["FapHouse(1238891)","faphouse"],["Step Siblings Caught(464)","step-siblings-caught"],["FreeUse(584)","freeuse"],["InkaSex(492)","inkasex"],["CzechAV(828)","czechav"],["Scout 69(9072)","scout-69"],["Trike Patrol(1194)","trike-patrol"],["Touch My Wife(566)","touch-my-wife"],["BrattySis(470)","brattysis"],["Shop Lyfter(902)","shop-lyfter"],["Only Tarts(981)","only-tarts"],["VIP4K(1824)","vip4k"],["Blacked Raw(638)","blacked-raw"],["Mommys Boy(459)","mommys-boy"],["Alfacontent World(19143)","alfacontent-world"],["My Friends Hot Mom channel(710)","my-friends-hot-mom-channel"],["Mommys Girl(2032)","mommys-girl"],["Vintage X(2597)","vintage-x"],["Nubile Films(1005)","nubile-films"],["Hot Guys Fuck(585)","hot-guys-fuck"],["My Family Pies(300)","my-family-pies"],["Jav HD(20670)","jav-hd"],["Tushy(730)","tushy"],["Aunt Judys XXX(1271)","aunt-judys-xxx"],["Lovescape(19)","lovescape"],["Get Your Fix(6198)","get-your-fix"],["Raptor LLC(4464)","raptor-llc"],["Filthy Kings(1199)","filthy-kings"],["Dad Crush(1305)","dad-crush"],["Dogfart Network(3125)","dogfart-network"],["Teen Fidelity(709)","teen-fidelity"],["Fake Hub(4043)","fake-hub"],["Oldje(919)","oldje"],["Dorcel Club(1515)","dorcel-club"],["TukTuk Patrol(513)","tuktuk-patrol"],["John Tron X(937)","john-tron-x"]];

WidgetMetadata = {
  id: "lai_xhamster",
  title: "XHamster",
  description: "XHamster 视频源（真实分辨率线 + 分类/模特/频道筛选）",
  author: "lai",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  modules: [
    { title: "最新", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "newest" }, { name: "page", title: "页码", type: "page" }] },
    { title: "今日热门", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "best/daily" }, { name: "page", title: "页码", type: "page" }] },
    { title: "本周热门", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "best/weekly" }, { name: "page", title: "页码", type: "page" }] },
    { title: "本月热门", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "best/monthly" }, { name: "page", title: "页码", type: "page" }] },
    { title: "热门", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "best" }, { name: "page", title: "页码", type: "page" }] },
    { title: "趋势", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "trending" }, { name: "page", title: "页码", type: "page" }] },
    { title: "VR", functionName: "loadList", type: "list", params: [{ name: "cat", title: "分类", type: "constant", value: "vr" }, { name: "page", title: "页码", type: "page" }] },
    { title: "分类", functionName: "loadList", type: "list", params: [
      { name: "cat", title: "分类", type: "constant", value: "cats" },
      { name: "cpath", title: "分类", type: "enumeration", value: "/categories/asian", enumOptions: CATS.map(function (c) { return { title: c[0], value: c[1] }; }) },
      { name: "page", title: "页码", type: "page" }
    ] },
    { title: "模特", functionName: "loadList", type: "list", params: [
      { name: "cat", title: "分类", type: "constant", value: "stars" },
      { name: "star", title: "模特", type: "enumeration", value: "coco-lovelock", enumOptions: STARS.map(function (c) { return { title: c[0], value: c[1] }; }) },
      { name: "page", title: "页码", type: "page" }
    ] },
    { title: "频道", functionName: "loadList", type: "list", params: [
      { name: "cat", title: "分类", type: "constant", value: "chans" },
      { name: "chan", title: "频道", type: "enumeration", value: "brazzers", enumOptions: CHANS.map(function (c) { return { title: c[0], value: c[1] }; }) },
      { name: "page", title: "页码", type: "page" }
    ] }
  ],
  search: { title: "搜索", functionName: "search", params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] }
};

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ");
}
async function fetchOnce(url, jinaHtml) {
  var headers = { "User-Agent": DUA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" };
  if (jinaHtml) headers["x-respond-with"] = "html";
  var r = await Widget.http.get(url, { headers: headers, timeout: 25000 });
  return String((r && r.data) || "");
}
async function fetchParsed(url, parser) {
  var legs = [
    function () { return fetchOnce(url, false); },
    function () { return fetchOnce("https://r.jina.ai/" + url, true); },
    function () { return fetchOnce(DFETCH + encodeURIComponent(url), false); }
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
function parseInitials(html) {
  var m = html.match(/window\.initials\s*=\s*(\{[\s\S]*?\});\s*<\/script>/);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch (e) { return null; }
}
function findThumbs(j) {
  var found = [];
  var walk = function (o, dep) {
    if (dep > 7 || !o || typeof o !== "object") return;
    var keys = Object.keys(o);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k === "videoThumbProps" && Array.isArray(o[k]) && o[k].length > found.length) found = o[k];
      walk(o[k], dep + 1);
    }
  };
  walk(j, 0);
  return found;
}
function parseList(html) {
  var j = parseInitials(html);
  if (!j) return null;
  var thumbs = findThumbs(j);
  if (!thumbs.length) return null;
  var list = [];
  var seen = {};
  for (var i = 0; i < thumbs.length; i++) {
    var it = thumbs[i];
    var id = t(it.pageURL || "");
    if (!id || seen[id]) continue;
    seen[id] = true;
    var pic = t(it.thumbURL || it.imageURL || "");
    list.push({ id: id, type: "url", title: clean(it.title || "XHamster"), coverUrl: pic, posterPath: pic, backdropPath: pic, mediaType: "movie" });
  }
  return list.length ? list : null;
}
var XDEC = { key: 1237489019, table: "mK5kEwoGMevnTQcqLdYz-jt394J6xy_10hSIPAROBW8lCUrZiHVDp2gNufsbX7aF", order: [4, 5, 1, 0, 2, 3] };
function xhB(e, tt) { var s = 31 & tt; return ((e << s) | (e >>> (32 - s))) >>> 0; }
function xhY(e, tt) {
  switch (e) {
    case 0: { var s0 = (tt + 0x8164d35d) >>> 0; var s = Math.imul(s0 ^ (s0 >>> 15), 0x37c82373); var r = Math.imul(s ^ (s >>> 13), 0xa4955d1); return [s0, (r ^ (r >>> 16)) & 255]; }
    case 1: { var s0 = (Math.imul(tt, 0xc2569a5d) + 0x299b133) >>> 0; return [s0, ((s0 ^ (s0 >>> 17)) >>> ((s0 >>> 28) + 8)) & 255]; }
    case 2: { var s0 = (tt + 0x697d0bb7) >>> 0; var s = s0 ^ (s0 << 7); return [s0, (Math.imul(s ^ (s >>> 11), 0xfb43a483) >>> 19) & 255]; }
    case 3: { var s0 = (tt + 0xe5939839) >>> 0; var s = ((xhB(s0, 11) ^ s0) + 0x2965c351) >>> 0; return [s0, (Math.imul(s ^ (s >>> 12), 0x228ce65) >>> 21) & 255]; }
    case 4: { var s0 = (Math.imul(tt, 0xaadad1e9) + 0xec5e86a1) >>> 0; return [s0, 255 & xhB((s0 ^ (s0 >>> 13)) >>> 0, 32 - (s0 >>> 27))]; }
    default: { var s0 = (tt + 0xa645b893) >>> 0; var s = Math.imul(s0, 0x6a077c9d); var r = Math.imul(s ^ (s >>> 16), 0xd6ea4269); return [s0, (((r ^ (r >>> 12)) + (s0 >>> 7)) >>> 0 >>> 8) & 255]; }
  }
}
function xhDec(e) {
  if (typeof e !== "string") return null;
  var tt = XDEC;
  if (0 === e.length || e.length % 4 === 1) return null;
  var r = [];
  for (var n = 0; n < e.length; n += 4) {
    var o = e.slice(n, n + 4);
    var l = 0;
    for (var k = 0; k < 4; k++) {
      var v = k < o.length ? tt.table.indexOf(o[k]) : 0;
      if (v < 0) return null;
      l = (l << 6) | v;
    }
    for (var k2 = 0; k2 < o.length - 1; k2++) r.push(l >>> (16 - 8 * k2) & 255);
  }
  if (!r || r.length <= 5) return null;
  var nn = r.length - 4;
  var oo = ((r[nn] | (r[nn + 1] << 8) | (r[nn + 2] << 16) | (r[nn + 3] << 24)) ^ tt.key) >>> 0;
  var ll = tt.order[(Math.imul(oo, 0xe8980ba3) >>> 16) % 6];
  var h = (oo + tt.key) >>> 0;
  var a = [];
  for (var k3 = 0; k3 < nn; k3++) { var nb = xhY(ll, h); h = nb[0]; a.push(r[k3] ^ nb[1]); }
  var d = a.slice(0, -1);
  var ok = d.every(function (b) { return b >= 32 && b <= 126; }) && ((d.reduce(function (acc, b) { return Math.imul(acc ^ b, 0x7b18fb91); }, tt.key) >>> 24) === a[a.length - 1]);
  return ok ? String.fromCharCode.apply(null, d) : null;
}
function rewriteHost(url, hostMap, mapKey) {
  var rep = hostMap && hostMap[mapKey];
  if (!rep) return url;
  try {
    var u = new URL(url);
    var parts = u.hostname.split(".");
    if (parts.length < 2) return url;
    parts[0] = rep;
    u.hostname = parts.join(".");
    return u.toString();
  } catch (e) { return url; }
}
var mintCache = {};
async function resolveDetail(durl) {
  var hit = mintCache[durl];
  if (hit && Date.now() - hit.ts < 120000) return hit.out;
  var parsed = await fetchParsed(durl, function (h) {
    var j = parseInitials(h);
    return j && j.xplayerSettings && j.xplayerSettings.sources ? { j: j, h: h } : null;
  });
  if (!parsed) return null;
  var j = parsed.j;
  var title = clean((j.videoHeading && j.videoHeading.title) || (parsed.h.match(/og:title" content="([^"]+)"/) || [])[1] || "XHamster");
  var pic = (parsed.h.match(/og:image" content="([^"]+)"/) || [])[1] || "";
  var hostMap = null;
  try { hostMap = JSON.parse(xhDec(j.xplayerRev) || "null"); } catch (e) { hostMap = null; }
  var lines = [];
  var std = (j.xplayerSettings.sources && j.xplayerSettings.sources.standard) || {};
  var h264 = Array.isArray(std.h264) ? std.h264 : [];
  for (var i = 0; i < h264.length; i++) {
    var f = h264[i];
    var q = t(f.quality || f.label || "");
    if (!q || q === "auto") continue;
    var u = xhDec(f.url);
    if (u) lines.push({ label: q, url: rewriteHost(u, hostMap, "standard.h264." + q + ".prime") });
  }
  lines.sort(function (a, b) { return parseInt(b.label, 10) - parseInt(a.label, 10); });
  var hi = lines.filter(function (l) { return parseInt(l.label, 10) >= 720; });
  if (hi.length) lines = hi;
  var genres = [];
  var peoples = [];
  var gseen = {};
  var pseen = {};
  var walkTax = function (o, dep) {
    if (dep > 6 || !o || typeof o !== "object") return;
    if (Array.isArray(o)) { o.forEach(function (x) { walkTax(x, dep + 1); }); return; }
    var u = t(o.pageURL || o.url || o.link || "");
    var nm = t(o.name || o.title || "");
    if (u && nm) {
      if (/\/(categories|tags)\//.test(u) && !gseen[u] && genres.length < 24) { gseen[u] = true; genres.push({ title: clean(nm), link: u }); }
      if (/\/pornstars\//.test(u) && !pseen[u] && peoples.length < 12) { pseen[u] = true; peoples.push({ title: clean(nm), link: u }); }
    }
    Object.keys(o).forEach(function (k) { walkTax(o[k], dep + 1); });
  };
  walkTax(j, 0);
  if (!genres.length) {
    var gre = /href="((?:https:\/\/zh\.xhamster\.com)?\/(?:categories|tags)\/[^"]+)"[^>]*>([^<]{1,40})</gi;
    var gm;
    while ((gm = gre.exec(parsed.h)) !== null) {
      var gu = gm[1].indexOf("http") === 0 ? gm[1] : SITE + gm[1];
      if (gseen[gu]) continue;
      gseen[gu] = true;
      genres.push({ title: clean(gm[2]), link: gu });
      if (genres.length >= 24) break;
    }
  }
  var out = { title: title, pic: pic, lines: lines, genres: genres, peoples: peoples };
  mintCache[durl] = { ts: Date.now(), out: out };
  return out;
}
async function loadList(params) {
  var cat = t(params && params.cat) || "newest";
  var page = Math.max(1, parseInt(params && params.page, 10) || 1);
  var url;
  if (cat === "cats") url = SITE + t(params && params.cpath || "/categories/asian") + (page > 1 ? "/" + page : "");
  else if (cat === "stars") url = SITE + "/pornstars/" + t(params && params.star || "coco-lovelock") + (page > 1 ? "/" + page : "");
  else if (cat === "chans") url = SITE + "/channels/" + t(params && params.chan || "brazzers") + (page > 1 ? "/" + page : "");
  else url = SITE + "/" + cat + (page > 1 ? "/" + page : "");
  var list = await fetchParsed(url, parseList);
  return list || [];
}
async function loadDetail(id) {
  var durl = t(typeof id === "string" ? id : (id && id.id));
  var info = await resolveDetail(durl);
  if (!info) return { id: durl, type: "detail", title: "XHamster", link: durl, mediaType: "movie", episodeItems: [] };
  var episodes = info.lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, seasonNumber: 1, customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } };
  });
  return {
    id: durl, type: "detail", title: info.title, name: info.title,
    coverUrl: info.pic, posterPath: info.pic, backdropPath: info.pic,
    description: info.title, link: durl, mediaType: "movie",
    genreItems: info.genres, peoples: info.peoples || [], episodeItems: episodes
  };
}
async function loadResource(params) {
  var id = t(params && params.id);
  var idx = id.lastIndexOf("@@");
  var durl = idx > 0 ? id.slice(0, idx) : id;
  var label = idx > 0 ? id.slice(idx + 2) : "";
  var info = await resolveDetail(durl);
  if (!info || !info.lines.length) return [];
  var line = info.lines.find(function (l) { return l.label === label; }) || info.lines[0];
  return [{ name: line.label, url: line.url, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } }];
}
async function search(params) {
  var kw = t(params && params.keyword);
  var page = Math.max(1, parseInt(params && params.page, 10) || 1);
  if (!kw) return [];
  var url = SITE + "/search/" + encodeURIComponent(kw) + (page > 1 ? "/" + page : "");
  var list = await fetchParsed(url, parseList);
  return list || [];
}
