// JavMenu — javmenu.com/zh（JAV 资料库站）
// 1.0.0：最新/减码（薄马赛克）/巨尻/大屁股/巨乳/无码流出/无码破解/中出/熟女/人妻/素人/美乳
// （均为站方真 genre 页，逐个实测出内容）/有码（288 题材卡）/无码（152 题材卡）/FC2/欧美/动漫/中文；
// 详情 data-m3u8 多主单拆真实档位出集，演员/题材小卡片可点进对应列表；取数直连→中转→jina 按解析验收。
var SITE = "https://javmenu.com";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CENSORED_GENRES = [["主题·其他恋物癖", "2"], ["主题·处女", "7"], ["主题·性爱", "13"], ["主题·淫乱，真实", "23"], ["主题·学校作品", "33"], ["主题·妄想", "34"], ["主题·出轨", "51"], ["主题·强奸", "52"], ["主题·乱伦", "54"], ["主题·温泉", "56"], ["主题·M男", "63"], ["主题·女同性恋", "64"], ["主题·跳舞", "75"], ["主题·企画", "86"], ["主题·恋物癖", "103"], ["主题·恋腿癖", "107"], ["主题·恋乳癖", "109"], ["主题·恶作剧", "111"], ["主题·猎艳", "112"], ["主题·运动", "128"], ["主题·倒追", "130"], ["主题·女同接吻", "132"], ["主题·美容院", "135"], ["主题·偷窥", "145"], ["主题·奴隶", "149"], ["主题·白天出轨", "157"], ["主题·流汗", "160"], ["主题·性骚扰", "162"], ["主题·洗澡", "165"], ["主题·情侣", "173"], ["主题·烂醉如泥的", "184"], ["主题·魔鬼系", "185"], ["主题·处男", "187"], ["主题·残忍画面", "196"], ["主题·性感的", "200"], ["主题·晒黑", "206"], ["主题·双性人", "211"], ["主题·全裸", "218"], ["主题·正太控", "221"], ["主题·触手", "234"], ["主题·正常", "243"], ["主题·奇异的", "244"], ["主题·蛮横娇羞", "249"], ["主题·男同性恋", "277"], ["主题·韩国", "291"], ["主题·偷窥", "293"], ["主题·形象俱乐部", "300"], ["主题·友谊", "305"], ["主题·亚洲", "316"], ["主题·暗黑系", "318"], ["主题·天赋", "323"], ["主题·被外国人干", "343"], ["主题·刺青纹身", "344"], ["主题·性转换·女体化", "1544"], ["主题·黑白配", "1547"], ["主题·运动", "1555"], ["主题·绝顶高潮", "1557"], ["主题·纯欲", "1568"], ["角色·高中女生", "1"], ["角色·美少女", "5"], ["角色·白人", "6"], ["角色·婆婆", "16"], ["角色·已婚妇女", "20"], ["角色·艺人", "27"], ["角色·女大学生", "30"], ["角色·偶像", "32"], ["角色·姐姐", "44"], ["角色·各种职业", "47"], ["角色·荡妇", "48"], ["角色·母亲", "55"], ["角色·女生", "67"], ["角色·妓女", "70"], ["角色·明星脸", "82"], ["角色·新娘，年轻妻子", "101"], ["角色·大小姐", "105"], ["角色·秘书", "108"], ["角色·护士", "115"], ["角色·角色扮演者", "118"], ["角色·赛车女郎", "133"], ["角色·家教", "136"], ["角色·黑人演员", "137"], ["角色·妹妹", "139"], ["角色·寡妇", "140"], ["角色·女医生", "142"], ["角色·老板娘，女主人", "144"], ["角色·女主播", "153"], ["角色·女教师", "158"], ["角色·其他学生", "163"], ["角色·模特儿", "169"], ["角色·格斗家", "172"], ["角色·展场女孩", "188"], ["角色·礼仪小姐", "190"], ["角色·女检察官", "201"], ["角色·讲师", "204"], ["角色·服务生", "224"], ["角色·伴侣", "233"], ["角色·车掌小姐", "237"], ["角色·女儿", "245"], ["角色·年轻女孩", "246"], ["角色·公主", "264"], ["角色·童年朋友", "265"], ["角色·飞特族", "274"], ["角色·亚洲女演员", "282"], ["角色·痴汉", "341"], ["角色·妈妈的朋友", "1553"], ["角色·老年男性", "1567"], ["角色·养女", "1569"], ["服装·眼镜", "3"], ["服装·制服外套", "4"], ["服装·角色扮演", "43"], ["服装·内衣", "49"], ["服装·制服", "58"], ["服装·水手服", "78"], ["服装·泳装", "84"], ["服装·裸体围裙", "89"], ["服装·和服，丧服", "95"], ["服装·女忍者", "96"], ["服装·身体意识", "99"], ["服装·连裤袜", "106"], ["服装·女佣", "113"], ["服装·OL", "114"], ["服装·猫耳女", "116"], ["服装·内衣", "125"], ["服装·学校泳装", "126"], ["服装·运动短裤", "127"], ["服装·迷你裙", "129"], ["服装·浴衣", "143"], ["服装·女战士", "151"], ["服装·校服", "154"], ["服装·猥亵穿着", "156"], ["服装·紧身衣", "177"], ["服装·娃娃", "181"], ["服装·萝莉角色扮演", "182"], ["服装·女装人妖", "192"], ["服装·过膝袜", "198"], ["服装·泡泡袜", "199"], ["服装·空中小姐", "203"], ["服装·旗袍", "207"], ["服装·兔女郎", "216"], ["服装·女祭司", "223"], ["服装·动画人物", "230"], ["服装·迷你裙警察", "248"], ["服装·修女", "270"], ["服装·COSPLAY服饰", "297"], ["服装·靴子", "1541"], ["服装·高跟鞋", "1546"], ["体型·成熟的女人", "15"], ["体型·巨乳", "17"], ["体型·萝莉塔", "19"], ["体型·无毛", "22"], ["体型·屁股", "57"], ["体型·高", "62"], ["体型·苗条", "65"], ["体型·乳房", "91"], ["体型·孕妇", "92"], ["体型·巨大阴茎", "98"], ["体型·胖女人", "104"], ["体型·巨大屁股", "131"], ["体型·瘦小身型", "134"], ["体型·平胸", "146"], ["体型·变性者", "147"], ["体型·肌肉", "166"], ["体型·超乳", "217"], ["体型·素人", "338"], ["体型·美脚", "339"], ["体型·多毛", "1564"], ["行爲·乳交", "14"], ["行爲·中出", "18"], ["行爲·多P", "24"], ["行爲·69", "25"], ["行爲·淫语", "36"], ["行爲·女上位", "37"], ["行爲·自慰", "38"], ["行爲·放尿", "42"], ["行爲·颜射", "46"], ["行爲·足交", "61"], ["行爲·潮吹", "68"], ["行爲·按摩", "69"], ["行爲·口交", "72"], ["行爲·舔阴", "73"], ["行爲·肛交", "74"], ["行爲·手指插入", "77"], ["行爲·吞精", "81"], ["行爲·母乳", "100"], ["行爲·手淫", "102"], ["行爲·滥交", "110"], ["行爲·深喉", "123"], ["行爲·接吻", "124"], ["行爲·拳交", "141"], ["行爲·饮尿", "195"], ["行爲·骑乗位", "197"], ["行爲·排便", "202"], ["行爲·食粪", "209"], ["行爲·剃毛", "340"], ["行爲·二穴同时挿入", "342"], ["行爲·两男一女", "1538"], ["行爲·两女一男", "1539"], ["行爲·两男两女", "1540"], ["行爲·打屁股", "1551"], ["行爲·瑜伽·健身", "1556"], ["行爲·后入", "1565"], ["行爲·不穿胸罩", "1566"], ["玩法·凌辱", "21"], ["玩法·捆绑", "29"], ["玩法·紧缚", "31"], ["玩法·跳蛋", "39"], ["玩法·轮奸", "41"], ["玩法·玩具", "50"], ["玩法·监禁", "53"], ["玩法·SM", "60"], ["玩法·户外", "66"], ["玩法·乳液", "71"], ["玩法·按摩棒", "76"], ["玩法·羞耻", "79"], ["玩法·女优按摩棒", "90"], ["玩法·拘束", "93"], ["玩法·调教", "94"], ["玩法·插入异物", "120"], ["玩法·灌肠", "138"], ["玩法·药物", "155"], ["玩法·露出", "159"], ["玩法·立即口交", "170"], ["玩法·汽车性爱", "171"], ["玩法·催眠", "176"], ["玩法·鸭嘴", "179"], ["玩法·粪便", "180"], ["玩法·脱衣", "225"], ["玩法·子宫颈", "232"], ["玩法·导尿", "315"], ["玩法·蒙面・面罩", "346"], ["玩法·无码破解", "1533"], ["玩法·假阳具", "1548"], ["玩法·鼻钩", "1550"], ["类别·精选，综合", "8"], ["类别·国外进口", "9"], ["类别·4小时以上作品", "10"], ["类别·戏剧", "11"], ["类别·成人电影", "12"], ["类别·介绍影片", "26"], ["类别·第一人称摄影", "45"], ["类别·首次亮相", "80"], ["类别·薄马赛克", "83"], ["类别·数位马赛克", "85"], ["类别·投稿", "87"], ["类别·业余", "88"], ["类别·纪录片", "97"], ["类别·去背影片", "117"], ["类别·独立制作", "121"], ["类别·主观视角", "148"], ["类别·战斗行动", "150"], ["类别·特效", "152"], ["类别·16小时以上作品", "161"], ["类别·故事集", "164"], ["类别·局部特写", "168"], ["类别·经典", "175"], ["类别·恋爱", "178"], ["类别·重印版", "189"], ["类别·历史剧", "191"], ["类别·写真偶像", "194"], ["类别·VR", "212"], ["类别·感谢祭", "213"], ["类别·3D", "227"], ["类别·给女性观众", "236"], ["类别·访问", "242"], ["类别·教学", "250"], ["类别·恐怖", "253"], ["类别·西洋片", "254"], ["类别·科幻", "266"], ["类别·行动", "267"], ["类别·综合短篇", "271"], ["类别·滑稽模仿", "273"], ["类别·男性", "280"], ["类别·冒险", "284"], ["类别·模拟", "285"], ["类别·爱好，文化", "292"], ["类别·悬疑", "296"], ["类别·R-15", "311"], ["类别·美少女电影", "312"], ["类别·感官作品", "314"], ["类别·触摸打字", "325"], ["类别·素人作品", "330"], ["类别·HDTV", "335"], ["类别·无码流出", "345"], ["类别·4K", "347"], ["类别·原作改编", "1535"], ["类别·单体作品", "1552"], ["类别·共演", "1554"]];
var UNCENSORED_GENRES = [["角色·二穴同插", "503"], ["角色·轮奸", "514"], ["角色·女同性恋", "525"], ["角色·无套内射", "536"], ["角色·69", "541"], ["角色·滥交", "542"], ["角色·玩具", "543"], ["角色·偷窥", "544"], ["角色·旅行", "545"], ["角色·捆绑", "546"], ["角色·按摩", "547"], ["角色·其他", "548"], ["角色·口爆", "549"], ["角色·尿失禁", "552"], ["角色·恋物癖", "555"], ["角色·乳液", "556"], ["角色·与外国人玩", "559"], ["角色·立即口交", "560"], ["角色·1v1性交", "561"], ["角色·淫荡手淫", "562"], ["角色·深喉", "563"], ["角色·淋浴沐浴", "564"], ["角色·M字开腿", "565"], ["角色·淫语", "566"], ["角色·打手枪", "567"], ["角色·足交", "568"], ["角色·泡泡浴", "569"], ["角色·跳舞", "570"], ["角色·背后插入", "571"], ["角色·搭讪", "572"], ["角色·潮吹", "573"], ["角色·妊娠", "576"], ["角色·3P", "577"], ["角色·迷你裙", "578"], ["角色·性奴", "579"], ["角色·首次亮相", "580"], ["角色·左右口交", "581"], ["角色·奥斯曼株式会社", "582"], ["角色·女体料理", "583"], ["角色·龟甲捆绑", "584"], ["角色·颜射", "585"], ["角色·站立性交", "586"], ["角色·骑乘位", "587"], ["角色·背部骑乘位", "588"], ["角色·车站性交", "589"], ["角色·乳交", "590"], ["角色·粉红", "591"], ["角色·跳", "592"], ["角色·口塞", "593"], ["角色·轮奸", "594"], ["角色·第一人称视角(POV)", "595"], ["角色·口爆/吞精", "596"], ["角色·浪叫", "597"], ["角色·肛交", "598"], ["角色·户外", "599"], ["角色·露出", "600"], ["角色·公共场所", "601"], ["角色·出轨", "602"], ["角色·乱伦", "603"], ["角色·汽车性爱", "604"], ["角色·电车痴汉", "605"], ["角色·南国度假地", "606"], ["角色·肛交", "607"], ["角色·在他人面前", "608"], ["角色·假阳具", "611"], ["角色·颜面骑乘", "612"], ["角色·立即骑乘", "613"], ["角色·口交", "614"], ["角色·腔镜", "615"], ["角色·束缚", "618"], ["角色·颜射", "629"], ["角色·中出", "640"], ["角色·母乳", "1536"], ["角色·舔", "1542"], ["角色·骑乘位", "1562"], ["服装·女学生", "553"], ["服装·姐姐", "554"], ["服装·女大学生", "557"], ["服装·单纯", "574"], ["服装·幼妻", "575"], ["服装·M男", "609"], ["服装·痴女与M男", "610"], ["服装·巨乳爆乳", "616"], ["服装·和服", "617"], ["服装·熟女", "619"], ["服装·美少女", "620"], ["服装·美乳", "621"], ["服装·痴女", "622"], ["服装·白虎", "623"], ["服装·美女", "624"], ["服装·晒黑", "625"], ["服装·苗条", "626"], ["服装·贫乳", "627"], ["服装·太太", "628"], ["服装·卷发", "630"], ["服装·美脚", "631"], ["服装·漂亮屁股", "632"], ["服装·眼镜娘", "633"], ["服装·美穴", "634"], ["服装·淫乱S女", "635"], ["服装·M女", "636"], ["服装·人妻", "637"], ["服装·素人", "638"], ["服装·辣妹", "639"], ["服装·精致身材", "641"], ["服装·混血美女", "642"], ["服装·高挑身材", "643"], ["服装·短发", "644"], ["服装·变性人", "645"], ["服装·肉肉女", "646"], ["其他·女佣", "504"], ["其他·婚纱礼服", "505"], ["其他·泳装", "506"], ["其他·女医生", "507"], ["其他·湿透", "508"], ["其他·雪白皮肤", "509"], ["其他·渔网裤袜", "510"], ["其他·播音员", "511"], ["其他·萝莉", "512"], ["其他·西方时", "513"], ["其他·女主角", "515"], ["其他·运动装", "516"], ["其他·女教师", "517"], ["其他·比基尼", "518"], ["其他·家庭教师", "519"], ["其他·空姐", "520"], ["其他·体育Cosplay", "521"], ["其他·女子高生制服", "550"], ["其他·学校泳装", "551"], ["其他·连裤袜", "558"], ["其他·角色扮演", "647"], ["其他·制服", "648"], ["其他·OL", "649"], ["其他·护士", "650"], ["其他·高跟鞋", "1543"], ["其他·人气标题", "522"], ["其他·恶搞", "523"], ["其他·戏剧", "524"], ["其他·店长推荐", "526"], ["其他·知名女优", "527"], ["其他·最新影片", "528"], ["其他·动漫", "529"], ["其他·独占影片", "530"], ["其他·复古", "531"], ["其他·金发", "532"], ["其他·写真", "533"], ["其他·正在上映", "534"], ["其他·怀旧", "535"], ["其他·精品收藏", "537"], ["其他·DVD已售罄", "538"], ["其他·周排名第一的作品", "539"], ["其他·2018畅销Top100", "540"]];
function enumOpts(pairs) { return pairs.map(function (p) { return { title: p[0], value: p[1] }; }); }
function genreModule(title, sec, genres) {
  return { title: title, functionName: "loadList", type: "list", params: [
    { name: "sec", title: "分区", type: "constant", value: sec },
    { name: "genre", title: "题材", type: "enumeration", value: "", enumOptions: [{ title: "全部", value: "" }].concat(enumOpts(genres)) },
    { name: "page", title: "页码", type: "page" } ] };
}
function fixedModule(title, path) {
  return { title: title, functionName: "loadList", type: "list", params: [
    { name: "path", title: "分类", type: "constant", value: path },
    { name: "page", title: "页码", type: "page" } ] };
}
WidgetMetadata = {
  id: "lai_javmenu",
  title: "JavMenu",
  description: "JavMenu 视频源（真实分辨率线 + 题材筛选 + 演员/题材卡片）",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  modules: [
    fixedModule("最新", "/zh"),
    fixedModule("减码", "/zh/censored/genre/83"),
    fixedModule("无码流出", "/zh/censored/genre/345"),
    fixedModule("无码破解", "/zh/censored/genre/1533"),
    fixedModule("巨尻", "/zh/censored/genre/131"),
    fixedModule("大屁股", "/zh/censored/genre/57"),
    fixedModule("巨乳", "/zh/censored/genre/17"),
    fixedModule("中出", "/zh/censored/genre/18"),
    fixedModule("熟女", "/zh/uncensored/genre/619"),
    fixedModule("人妻", "/zh/uncensored/genre/637"),
    fixedModule("素人", "/zh/censored/genre/338"),
    fixedModule("美乳", "/zh/uncensored/genre/621"),
    genreModule("有码", "censored", CENSORED_GENRES),
    genreModule("无码", "uncensored", UNCENSORED_GENRES),
    fixedModule("FC2", "/zh/fc2"),
    fixedModule("欧美", "/zh/western"),
    fixedModule("动漫", "/zh/hanime"),
    fixedModule("中文", "/zh/chinese")
  ],
  search: { title: "搜索", functionName: "search", params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] }
};

function t(v) { return String(v == null ? "" : v).trim(); }
function clean(s) {
  return t(s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}
async function fetchOnce(url, referer, jinaHtml) {
  var headers = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" };
  if (referer) headers.Referer = referer;
  if (jinaHtml) headers["x-respond-with"] = "html";
  var r = await Widget.http.get(url, { headers: headers, timeout: 20000 });
  return String((r && r.data) || "");
}
async function fetchParsed(url, parser) {
  var legs = [
    function () { return fetchOnce(url, SITE + "/zh", false); },
    function () { return fetchOnce(DFETCH + encodeURIComponent(url), "", false); },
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
  var list = [];
  var seen = {};
  var blocks = html.split(/video-list-item/).slice(1);
  for (var bi = 0; bi < blocks.length; bi++) {
    var b = blocks[bi];
    var um = b.match(/href="https:\/\/javmenu\.com\/zh\/([A-Za-z0-9][A-Za-z0-9_-]*[A-Za-z0-9])"/);
    if (!um) continue;
    var code = um[1];
    if (/^(censored|uncensored|western|fc2|hanime|chinese|rank|filter|search|actor|genre|director|series|games|online)$/i.test(code)) continue;
    var id = SITE + "/zh/" + code;
    if (seen[id]) continue;
    var title = clean((b.match(/card-text[^>]*title="([^"]+)"/) || [])[1] || "");
    if (!title) {
      var alt = clean((b.match(/alt="([^"]+)"/) || [])[1] || "");
      if (alt && alt !== "watermark") title = alt.replace(/\s*-\s*JAV目录大全javmenu\.com\s*$/, "");
    }
    if (!title) title = clean((b.match(/card-title[^>]*>([\s\S]*?)<\/h5>/) || [])[1] || code);
    var pic = (b.match(/data-src="(https:[^"]+)"/) || [])[1] || (b.match(/<img[^>]+src="(https:[^"]+)"/) || [])[1] || "";
    // 2026-12-10：封面宿主是 7+ 个轮换临时域名（pp2.xbp261111.top、666.9989641.xyz、
    // c0.jdbstatic.com 等），手机图片加载器直连部分失败/超时；一律走 dfetch mode=img 代理（2026-12-17：dfetch mode=img 对封面宿主回 400 bad u 全白，改走 dfetch）
    // （透传二进制与 Content-Type，v16 已验真 JPEG）。站方 no_preview.png 占位图置空。
    if (/no_preview\.png/i.test(pic)) pic = "";
    else if (pic) pic = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?mode=img&u=" + encodeURIComponent(pic);
    seen[id] = true;
    list.push({ id: id, type: "url", title: title, posterPath: pic, coverUrl: pic, backdropPath: pic, link: id, description: code, mediaType: "movie" });
  }
  return list;
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var tax = t(params.url || params.link || params.genreId || params.peopleId || "");
  var url = "";
  if (/\/zh\/(actor|series|censored\/genre|uncensored\/genre)\//.test(tax)) {
    url = tax.indexOf("http") === 0 ? tax : SITE + tax;
    url += (url.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
  } else if (params.path) {
    url = SITE + t(params.path) + "?page=" + page;
  } else {
    var sec = t(params.sec || "censored");
    var gid = t(params.genre || "");
    url = SITE + "/zh/" + sec + (gid ? "/genre/" + gid : "") + "?page=" + page;
  }
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var list = await fetchParsed(SITE + "/zh/search?wd=" + encodeURIComponent(wd) + "&page=" + page, parseCards);
  return list || [];
}
async function masterLines(masterUrl, referer) {
  var out = [];
  try {
    var mt = await fetchOnce(masterUrl, referer, false);
    if (!mt || mt.indexOf("#EXTM3U") < 0) mt = await fetchOnce(DFETCH + encodeURIComponent(masterUrl), "", false);
    if (!mt || mt.indexOf("#EXTM3U") < 0) return out;
    var ml = mt.split("\n");
    for (var i = 0; i < ml.length; i++) {
      var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
      var bw = ml[i].match(/BANDWIDTH=(\d+)/i);
      var nl = t(ml[i + 1] || "");
      if (nl && nl.charAt(0) !== "#") out.push({ w: mm ? parseInt(mm[1], 10) : 0, h: mm ? parseInt(mm[2], 10) : 0, bw: bw ? parseInt(bw[1], 10) : 0, url: new URL(nl, masterUrl).href });
    }
    if (!out.length) out.push({ w: 0, h: 0, bw: 0, url: masterUrl });
  } catch (e) { /* 落空 */ }
  return out;
}
async function loadDetail(link) {
  var durl = t(link);
  var html = await fetchParsed(durl, function (h) { return h.indexOf("data-m3u8") >= 0 || h.indexOf("og:title") >= 0 ? h : null; });
  if (!html) return { id: durl, type: "detail", title: "JavMenu", link: durl, mediaType: "movie", episodeItems: [] };
  var title = clean((html.match(/<title>([^<]+)/) || [])[1] || "JavMenu").replace(/\s*\|\s*世界上最齐全的日本AV资料库.*$/, "");
  var pic = (html.match(/poster="([^"]+)"/) || [])[1] || (html.match(/og:image" content="([^"]+)"/) || [])[1] || "";
  var masters = [];
  var mm2 = html.matchAll(/data-m3u8="([^"]+)"/g);
  for (var m of mm2) { if (masters.indexOf(m[1]) < 0) masters.push(m[1]); }
  var allVars = [];
  for (var i = 0; i < Math.min(3, masters.length); i++) {
    var vars = await masterLines(masters[i], durl);
    for (var j = 0; j < vars.length; j++) allVars.push(vars[j]);
  }
  allVars.sort(function (a, b) { return (b.h - a.h) || (b.bw - a.bw); });
  var lines = [];
  var perH = {};
  for (var k = 0; k < allVars.length; k++) {
    var v = allVars[k];
    var label0 = v.w && v.h && v.w < v.h ? v.w + "x" + v.h + "竖屏" : (v.h ? v.h + "p" : "HLS");
    perH[label0] = (perH[label0] || 0) + 1;
    if (perH[label0] > 2) continue;
    lines.push({ label: perH[label0] > 1 ? label0 + "·线" + perH[label0] : label0, url: v.url, h: v.h });
  }
  var hi = lines.filter(function (l) { return l.h >= 720; });
  var useLines = hi.length ? hi : lines.slice(0, 1);
  var episodes = useLines.map(function (l, idx) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system", episodeNumber: idx + 1, seasonNumber: 1,
      customHeaders: { "User-Agent": UA, "Referer": durl } };
  });
  // 演员/题材卡：详情页无相关作品区（实测只有导航「推荐」字样），整页锚点即信息区
  var info = html;
  var peoples = [];
  var seenP = {};
  var pm = info.matchAll(/href="https:\/\/javmenu\.com\/zh\/actor\/([A-Za-z0-9]+)"[^>]*>([^<]{1,40})</g);
  for (var p of pm) {
    var pid = SITE + "/zh/actor/" + p[1];
    if (seenP[pid]) continue;
    seenP[pid] = true;
    peoples.push({ id: pid, title: clean(p[2]), name: clean(p[2]), link: pid, role: "演员" });
  }
  var genreItems = [];
  var seenG = {};
  var gm = info.matchAll(/href="https:\/\/javmenu\.com\/zh\/(censored|uncensored)\/genre\/(\d+)"[^>]*>([\s\S]{1,80}?)<\/a>/g);
  for (var g of gm) {
    var gid2 = SITE + "/zh/" + g[1] + "/genre/" + g[2];
    if (seenG[gid2]) continue;
    seenG[gid2] = true;
    genreItems.push({ id: gid2, title: clean(g[3]), link: gid2 });
  }
  var related = [];
  return { id: durl, type: "detail", title: title, posterPath: pic, coverUrl: pic, backdropPath: pic, link: durl, mediaType: "movie",
    episodeItems: episodes, peoples: peoples, genreItems: genreItems, relatedItems: related };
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
