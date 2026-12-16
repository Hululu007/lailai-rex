// v1.0.15（2026-12-12 猫源对照）：详情改懒集（票据 180 秒、详情预铸必过期，照猫源 detail 不预解、点播现铸）；探活三态（超时=未知回行、确诊死才落下一腿+重铸一次）；getFull 超时+手动跟跳；avdbIsOwnStreamHost 去 new URL。
// v1.0.11（2026-12-08）：jav.do 全站 500（站方故障，三路实测一致）；列表/搜索/详情补 dfetch+jina 中转腿（dfetch 白名单已加 jav.do），站方恢复即自动接通；新增 Uncensored/FC2/HEYZO/Caribbeancom/VR 与「类型」192 枚举模块。
// v1.0.6：AVDB 样式详情：peoples/genreItems + 点按路由
// v1.0.7：AVDB 详情实测修正：过滤 /stars/by-attribute/ 假演员（只留真演员）、genreItems 补 link、loadList 接 peopleId/genreId、loadDetail 接裸名
// v1.0.5（2026-11-16）：用户明令不要再显示“按需解析”——真机上按需解析
// v1.0.5（2026-11-21）：补顶层 search 键（A 键，照 64 个可见模块的众数形状）；B 条目与 search 函数一个字未动。
//   基本不工作。改回 javlust 模式：详情页“正片”集直接带真 videoUrl（新鲜
//   mostplayer 地址包进 javlust-r2 中转），App 直接播。
// v1.0.2（2026-11-16）：修“有档位播不了、一直转圈”。根因：1.0.1 的集 videoUrl
//   是详情时铸的 mostplayer 票据（180 秒，实测约 9 分钟仍活但终会过期），
//   loadResource 的 unwrapLink 又 videoUrl 优先——App 传集对象时直接把旧票据
//   原样交播放器，绝不重新现铸；详情页停留稍久或点播时票据已过期 → 转圈。
//   （Worker /resolve 本身实测全活：真 slug 200 回新鲜直链，Range GET 206。
//   mostplayer HEAD 回 403 是站方常态，Range GET 206 才是可播判据。）修法：
//   集改为懒解析（不带 videoUrl 键，link 记详情页地址），点播必走 loadResource
//   经 Worker 重新现铸；详情顶层去掉 videoUrl、type 改回 "detail"；
//   loadResource 入参里若有详情地址，优先按它重铸，不直接播旧票据。
// jav.do for REX (lai_javdo v1.0.1)
// v1.0.1（2026-11-16）：修“解析出地址却播不了”。根因：MP4 票据只有 180 秒有效，
//   1.0.0 在 loadDetail 时现铸现投进集 videoUrl，App 直接播该地址、绝不调
//   loadResource；用户点开详情后过 180 秒再点播，票据已过期 → 一直加载。
//   修法（照猫源 py_javdo 同款思路改成 REX 形态）：
//   ① 解析主路改走已部署的 javdo-fetch Worker（GET /resolve?u=<详情URL>，
//      Worker 单次调用内完成 详情页取 Cookie -> POST resolve 全链，返回新鲜直链；
//      沙箱里只要 GET，不用 POST、不用 Cookie）；直连 POST 保留作回落。
//   ② loadDetail 先解包对象入参（运行时传卡片对象时 String() 得 "[object Object]"
//      会 404），再经 Worker 现铸现投；③ loadResource 点播时经 Worker 重新现铸
//      （点播那刻的地址一定新鲜），失败再直连重解；④ 任何情况都不回空——
//      现铸失败给站内嗅探回落（embed 页，无则详情页，playerType "app"）。
// 2026-11-15 L2 组新写：Laravel 站，视频页 /videos/<slug>，播放走站方 resolve。
// 列表：卡片 <a href="https://jav.do/videos/<slug>" title="CODE - 标题" aria-label=…>
//   内 <img src="https://img.jav.do/videos/…-poster-….webp">；分页 ?page=N。
// 详情：按钮 data-resolve-url="…/videos/<slug>/servers/{id}/resolve"、
//   data-embed-url="https://www.dooplayer.com/embed/e/…"；
//   POST resolve（body '{}'，头 Accept/Content-Type/X-CSRF-TOKEN/
//   X-Requested-With + 同会话 Cookie）回 {"ok":true,"type":"video",
//   "url":"https://cdn.mostplayer.com/stream?t=…",
//   "proxy_url":"…/servers/{id}/media","fallback_url":"…dooplayer…","expires_in":180}；
//   直链 url 新鲜时 200 video/mp4；proxy_url 实测恒 502、
//   dooplayer embed 实测 204 空，故只出单行「正片」MP4，不编造档位。
//   resolve 必须同会话 XSRF-TOKEN Cookie + meta csrf-token，光带 token 不带
//   Cookie 回 419；Cookie 双路——运行侧若回传响应头则显式取 Set-Cookie 发
//   Cookie 头，若不回传则靠 App 共享 Cookie jar；票据 180 秒，loadDetail
//   现取现投、每集带 videoUrl（playerType "system"），loadResource 只作回落重解。
// 字幕：REX 侧由 lai_subtitleagg 聚合模块提供，本模块不内联字幕。
WidgetMetadata = {
  id: "lai_javdo",
  title: "jav.do",
  description: "jav.do：最新/Reducing Mosaic/多类型，详情现解站方 resolve、单档 MP4 直链",
  author: "lai",
  version: "1.0.16",
  requiredVersion: "0.0.1",
  site: "https://jav.do",
  detailCacheDuration: 60,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [ { name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" } ] },
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/videos" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Reducing Mosaic", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/search?q=reducing-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/big-tits" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/creampie" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/married-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "熟女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/mature-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "校园", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/school-girls" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "独角戏", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/solowork" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/amateur" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "剧情", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/genres/drama" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Uncensored", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/search?q=uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "FC2", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/search?q=fc2" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "HEYZO", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/search?q=heyzo" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Caribbeancom", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/search?q=caribbean" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "VR", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "/search?q=vr" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "类型", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "类型", type: "enumeration", value: "/videos", enumOptions: [ { title: "全部", value: "/videos" }, { title: "3P", value: "/genres/3p" }, { title: "4HR+", value: "/genres/4hr" }, { title: "4P", value: "/genres/4p" }, { title: "69", value: "/genres/69" }, { title: "Abuse", value: "/genres/abuse" }, { title: "Acme · Orgasm", value: "/genres/acme-orgasm" }, { title: "Actress Best", value: "/genres/actress-best" }, { title: "Affair", value: "/genres/affair" }, { title: "Amateur", value: "/genres/amateur" }, { title: "Anal", value: "/genres/anal" }, { title: "Anchorwoman", value: "/genres/anchorwoman" }, { title: "Aunt", value: "/genres/aunt" }, { title: "AV Actress", value: "/genres/av-actress" }, { title: "Back", value: "/genres/back" }, { title: "Bath", value: "/genres/bath" }, { title: "BBW", value: "/genres/bbw" }, { title: "Beautiful Girl", value: "/genres/beautiful-girl" }, { title: "Beauty Shop", value: "/genres/beauty-shop" }, { title: "Best", value: "/genres/best" }, { title: "Big Tits", value: "/genres/big-tits" }, { title: "Bitch", value: "/genres/bitch" }, { title: "Black Actor", value: "/genres/black-actor" }, { title: "Bloomers", value: "/genres/bloomers" }, { title: "Blow", value: "/genres/blow" }, { title: "Blu-ray", value: "/genres/blu-ray" }, { title: "Bondage", value: "/genres/bondage" }, { title: "Breast Milk", value: "/genres/breast-milk" }, { title: "Breasts", value: "/genres/breasts" }, { title: "Bride", value: "/genres/bride" }, { title: "Bukkake", value: "/genres/bukkake" }, { title: "Bunny Girl", value: "/genres/bunny-girl" }, { title: "Business Attire", value: "/genres/business-attire" }, { title: "Busty Fetish", value: "/genres/busty-fetish" }, { title: "Butt", value: "/genres/butt" }, { title: "Cervix", value: "/genres/cervix" }, { title: "Close Up", value: "/genres/close-up" }, { title: "Conceived", value: "/genres/conceived" }, { title: "Confinement", value: "/genres/confinement" }, { title: "Cosplay", value: "/genres/cosplay" }, { title: "Couple", value: "/genres/couple" }, { title: "Cowgirl", value: "/genres/cowgirl" }, { title: "Creampie", value: "/genres/creampie" }, { title: "Cross Dressing", value: "/genres/cross-dressing" }, { title: "Cuckold", value: "/genres/cuckold" }, { title: "Cum", value: "/genres/cum" }, { title: "Cunnilingus", value: "/genres/cunnilingus" }, { title: "Date", value: "/genres/date" }, { title: "Dead Drunk", value: "/genres/dead-drunk" }, { title: "Debut Production", value: "/genres/debut-production" }, { title: "Deep Throating", value: "/genres/deep-throating" }, { title: "Delusion", value: "/genres/delusion" }, { title: "Digital Mosaic", value: "/genres/digital-mosaic" }, { title: "Dildo", value: "/genres/dildo" }, { title: "Dirty Words", value: "/genres/dirty-words" }, { title: "Documentary", value: "/genres/documentary" }, { title: "Drama", value: "/genres/drama" }, { title: "Drinking Party", value: "/genres/drinking-party" }, { title: "Drug", value: "/genres/drug" }, { title: "Elder Male", value: "/genres/elder-male" }, { title: "Electric Massager", value: "/genres/electric-massager" }, { title: "Enema", value: "/genres/enema" }, { title: "Entertainer", value: "/genres/entertainer" }, { title: "Erotic Wear", value: "/genres/erotic-wear" }, { title: "Evil", value: "/genres/evil" }, { title: "Facesitting", value: "/genres/facesitting" }, { title: "Facials", value: "/genres/facials" }, { title: "Fan Appreciation", value: "/genres/fan-appreciation" }, { title: "Female Boss", value: "/genres/female-boss" }, { title: "Female College Student", value: "/genres/female-college-student" }, { title: "Female Doctor", value: "/genres/female-doctor" }, { title: "Female Investigator", value: "/genres/female-investigator" }, { title: "Female Teacher", value: "/genres/female-teacher" }, { title: "Fighting Action", value: "/genres/fighting-action" }, { title: "Finger Fuck", value: "/genres/finger-fuck" }, { title: "Footjob", value: "/genres/footjob" }, { title: "Foreign Objects", value: "/genres/foreign-objects" }, { title: "Gal", value: "/genres/gal" }, { title: "Gangbang", value: "/genres/gangbang" }, { title: "Girl", value: "/genres/girl" }, { title: "Glasses", value: "/genres/glasses" }, { title: "Handjob", value: "/genres/handjob" }, { title: "Hardcore", value: "/genres/hardcore" }, { title: "High Quality VR", value: "/genres/high-quality-vr" }, { title: "Hostess", value: "/genres/hostess" }, { title: "Hot Spring", value: "/genres/hot-spring" }, { title: "Huge Butt", value: "/genres/huge-butt" }, { title: "Huge Cock", value: "/genres/huge-cock" }, { title: "Humiliation", value: "/genres/humiliation" }, { title: "Hypnosis", value: "/genres/hypnosis" }, { title: "Image Video", value: "/genres/image-video" }, { title: "Immediate Oral", value: "/genres/immediate-oral" }, { title: "Impromptu Sex", value: "/genres/impromptu-sex" }, { title: "Incest", value: "/genres/incest" }, { title: "Instructor", value: "/genres/instructor" }, { title: "Kimono", value: "/genres/kimono" }, { title: "Kiss", value: "/genres/kiss" }, { title: "Landlady", value: "/genres/landlady" }, { title: "Leg Fetish", value: "/genres/leg-fetish" }, { title: "Leotard", value: "/genres/leotard" }, { title: "Lesbian", value: "/genres/lesbian" }, { title: "Lesbian Kiss", value: "/genres/lesbian-kiss" }, { title: "Lingerie", value: "/genres/lingerie" }, { title: "Long Boots", value: "/genres/long-boots" }, { title: "Lotion", value: "/genres/lotion" }, { title: "Love", value: "/genres/love" }, { title: "Maid", value: "/genres/maid" }, { title: "Male Squirting", value: "/genres/male-squirting" }, { title: "Married Woman", value: "/genres/married-woman" }, { title: "Massage", value: "/genres/massage" }, { title: "Masturbation", value: "/genres/masturbation" }, { title: "Masturbation Support", value: "/genres/masturbation-support" }, { title: "Mature Woman", value: "/genres/mature-woman" }, { title: "Mini", value: "/genres/mini" }, { title: "Mini Skirt", value: "/genres/mini-skirt" }, { title: "Miss", value: "/genres/miss" }, { title: "Molester", value: "/genres/molester" }, { title: "Mother", value: "/genres/mother" }, { title: "Mother-in-law", value: "/genres/mother-in-law" }, { title: "Mourning", value: "/genres/mourning" }, { title: "Multiple Story", value: "/genres/multiple-story" }, { title: "Muscle", value: "/genres/muscle" }, { title: "Nampa", value: "/genres/nampa" }, { title: "Nasty", value: "/genres/nasty" }, { title: "No Bra", value: "/genres/no-bra" }, { title: "Nurse", value: "/genres/nurse" }, { title: "OL", value: "/genres/ol" }, { title: "Older Sister", value: "/genres/older-sister" }, { title: "Omnibus", value: "/genres/omnibus" }, { title: "Original Collaboration", value: "/genres/original-collaboration" }, { title: "Other Fetish", value: "/genres/other-fetish" }, { title: "Outdoors", value: "/genres/outdoors" }, { title: "Pantyhose", value: "/genres/pantyhose" }, { title: "Piss Drinking", value: "/genres/piss-drinking" }, { title: "Planning", value: "/genres/planning" }, { title: "POV", value: "/genres/pov" }, { title: "Prank", value: "/genres/prank" }, { title: "Promiscuity", value: "/genres/promiscuity" }, { title: "Prostitutes", value: "/genres/prostitutes" }, { title: "Race Queen", value: "/genres/race-queen" }, { title: "Rape", value: "/genres/rape" }, { title: "Restraint", value: "/genres/restraint" }, { title: "Restraints", value: "/genres/restraints" }, { title: "Risky Mosaic", value: "/genres/risky-mosaic" }, { title: "Sailor Suit", value: "/genres/sailor-suit" }, { title: "School Girls", value: "/genres/school-girls" }, { title: "School Stuff", value: "/genres/school-stuff" }, { title: "School Swimsuit", value: "/genres/school-swimsuit" }, { title: "School Uniform", value: "/genres/school-uniform" }, { title: "Secretary", value: "/genres/secretary" }, { title: "Sexy", value: "/genres/sexy" }, { title: "Shaved", value: "/genres/shaved" }, { title: "Shibari", value: "/genres/shibari" }, { title: "Sister", value: "/genres/sister" }, { title: "Slender", value: "/genres/slender" }, { title: "Slut", value: "/genres/slut" }, { title: "SM", value: "/genres/sm" }, { title: "Soapland", value: "/genres/soapland" }, { title: "Solowork", value: "/genres/solowork" }, { title: "Special Effects", value: "/genres/special-effects" }, { title: "Sport", value: "/genres/sport" }, { title: "Squirting", value: "/genres/squirting" }, { title: "Stepmother", value: "/genres/stepmother" }, { title: "Stewardess", value: "/genres/stewardess" }, { title: "Subjectivity", value: "/genres/subjectivity" }, { title: "Submissive Men", value: "/genres/submissive-men" }, { title: "Submissive Woman", value: "/genres/submissive-woman" }, { title: "Subordinates / Colleagues", value: "/genres/subordinates-colleagues" }, { title: "Sun tan", value: "/genres/sun-tan" }, { title: "Sweat", value: "/genres/sweat" }, { title: "Swimsuit", value: "/genres/swimsuit" }, { title: "Tall", value: "/genres/tall" }, { title: "Tits", value: "/genres/tits" }, { title: "Titty Fuck", value: "/genres/titty-fuck" }, { title: "Toy", value: "/genres/toy" }, { title: "Training", value: "/genres/training" }, { title: "Transsexual", value: "/genres/transsexual" }, { title: "Travel", value: "/genres/travel" }, { title: "Tutor", value: "/genres/tutor" }, { title: "Ultra-Huge Tits", value: "/genres/ultra-huge-tits" }, { title: "Underwear", value: "/genres/underwear" }, { title: "Uniform", value: "/genres/uniform" }, { title: "Urination", value: "/genres/urination" }, { title: "User Submission", value: "/genres/user-submission" }, { title: "Various Professions", value: "/genres/various-professions" }, { title: "Vibe", value: "/genres/vibe" }, { title: "Virgin", value: "/genres/virgin" }, { title: "Virgin Man", value: "/genres/virgin-man" }, { title: "Voyeur", value: "/genres/voyeur" }, { title: "VR", value: "/genres/vr" }, { title: "White Actress", value: "/genres/white-actress" }, { title: "Widow", value: "/genres/widow" }, { title: "Young Wife", value: "/genres/young-wife" } ] }, { name: "page", title: "页码", type: "page", value: "1" } ] }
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

var HOST = "https://jav.do";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1";
var WORKER = "https://javdo-fetch.li768435813.workers.dev";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
// 播放中转：mostplayer HEAD 回 403，REX system 播放器探针 HEAD 会卡住转圈
// （与 javlust R2 同款问题）。改走已部署的 javlust-r2 通用中转（HEAD 回 200、
// Range 透传），播放器只碰 workers.dev。
var RELAY = "https://javlust-r2.li768435813.workers.dev/play?u=";

function t(v) {
  return String(v == null ? "" : v).trim();
}

function cleanText(s) {
  return t(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); })
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

function firstMatch(text, re, idx) {
  var m = String(text || "").match(re);
  return m ? t(m[idx || 1] || "") : "";
}

function absUrl(url) {
  url = t(url);
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  if (url.charAt(0) === "/") return HOST + url;
  return HOST + "/" + url;
}

function pageHeaders(referer) {
  return {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": referer || HOST + "/"
  };
}

async function getFull(url, referer) {
  var cur = url;
  var res = null;
  for (var hop = 0; hop < 4; hop++) {
    res = await Widget.http.get(cur, { headers: pageHeaders(referer), timeout: 15000 });
    var st = (res && res.status) || 0;
    var hdrs = (res && res.headers) || {};
    var loc = hdrs.location || hdrs.Location || "";
    if ((st === 301 || st === 302 || st === 303 || st === 307 || st === 308) && loc) {
      cur = /^https?:\/\//i.test(loc) ? loc : (loc.charAt(0) === "/" ? (String(cur).match(/^(https?:\/\/[^\/]+)/) || [])[1] + loc : String(cur).replace(/[^\/]*$/, "") + loc);
      continue;
    }
    break;
  }
  var body = res && res.data != null ? String(res.data) : "";
  var headers = (res && res.headers) || {};
  return { body: body, headers: headers, status: (res && res.status) || 0, finalUrl: cur };
}

async function getText(url, referer) {
  var r = await getFull(url, referer);
  if (!r.body) throw new Error("空回应");
  return r.body;
}

// 列表/详情取数腿：直连 → dfetch 中转 → jina HTML，按解析结果验收。
// 2026-12-08 jav.do 全站 500（站方故障）；补中转腿使站方恢复/出口被拦时自动接通。
async function fetchParsed(url, parser) {
  // 2026-12-17: parallel legs, first parse-ok wins (serial could exceed app limit).
  var legs = [
    async function () { var r = await getFull(url, HOST + "/"); return r.body || ""; },
    async function () { try { var r = await Widget.http.get(DFETCH + encodeURIComponent(url), { headers: pageHeaders(""), timeout: 18000 }); return (r && r.data != null) ? String(r.data) : ""; } catch (e) { return ""; } },
    async function () { try { var r = await Widget.http.get("https://site-fetch.li768435813.workers.dev/?u=" + encodeURIComponent(url), { headers: pageHeaders(""), timeout: 18000 }); return (r && r.data != null) ? String(r.data) : ""; } catch (e) { return ""; } },
    async function () { try { var r = await Widget.http.get("https://r.jina.ai/" + url, { headers: { "User-Agent": UA, "x-respond-with": "html" }, timeout: 20000 }); return (r && r.data != null) ? String(r.data) : ""; } catch (e) { return ""; } }
  ];
  return await new Promise(function (resolve) {
    var pending = legs.length, done = false, lastHtml = "", lastParsed = null;
    function finish() { if (!done) { done = true; resolve({ html: lastHtml, parsed: lastParsed }); } }
    legs.forEach(function (leg) {
      Promise.resolve().then(leg).then(function (html) {
        if (done) return;
        if (html) {
          var parsed = null;
          try { parsed = parser(html); } catch (e) { parsed = null; }
          if (!lastHtml) { lastHtml = html; lastParsed = parsed; }
          var ok = Array.isArray(parsed) ? parsed.length > 0 : !!parsed;
          if (ok) { done = true; resolve({ html: html, parsed: parsed }); return; }
        }
        if (--pending <= 0) finish();
      }).catch(function () { if (--pending <= 0) finish(); });
    });
  });
}

function parseCards(html) {
  // 2026-12-17 robust: any attribute order, relative href, lazy img, alt/text title.
  var items = [];
  var byHref = {};
  var re = /<a\b([^>]*)>([\s\S]{0,2500}?)<\/a>/gi;
  var m;
  function attr(attrs, name) {
    var mm = attrs.match(new RegExp(name + '\\s*=\\s*"([^"]*)"', "i")) || attrs.match(new RegExp(name + "\\s*=\\s*'([^']*)'", "i"));
    return mm ? mm[1] : "";
  }
  while ((m = re.exec(html))) {
    var href = attr(m[1], "href");
    if (!href) continue;
    href = href.replace(/&amp;/g, "&");
    if (href.charAt(0) === "/") href = HOST + href;
    if (!/^https?:\/\/jav\.do\/videos\/[^"?#]+/i.test(href)) continue;
    href = href.split("?")[0].split("#")[0];
    var inner = m[2];
    var title = cleanText(attr(m[1], "title") || attr(m[1], "aria-label"));
    var im = inner.match(/<img\b([^>]*)>/i);
    var pic = "";
    if (im) {
      pic = attr(im[1], "data-src") || attr(im[1], "data-lazy-src") || attr(im[1], "src") || "";
      if (!pic || /^data:/i.test(pic) || /placeholder/i.test(pic)) {
        var ss = attr(im[1], "srcset") || attr(im[1], "data-srcset");
        pic = ss ? ss.split(",")[0].trim().split(/\s+/)[0] : "";
      }
      if (!title) title = cleanText(attr(im[1], "alt"));
    }
    if (!title) title = cleanText(inner);
    if (!title || title.length < 2) continue;
    if (/placeholder/i.test(pic)) pic = "";
    if (pic.indexOf("//") === 0) pic = "https:" + pic;
    if (pic.charAt(0) === "/") pic = HOST + pic;
    var ex = byHref[href];
    if (ex) {
      if (!ex.coverUrl && pic) { ex.posterPath = pic; ex.coverUrl = pic; ex.backdropPath = pic; }
      if (title.length > ex.title.length) ex.title = title;
      continue;
    }
    var it = { id: href, type: "url", title: title, posterPath: pic, coverUrl: pic, backdropPath: pic, link: href, description: "", mediaType: "movie" };
    byHref[href] = it; items.push(it);
    if (items.length >= 60) break;
  }
  return items;
}

function listOrMsg(html, url) {
  if (!html) return [{ id: "empty", type: "url", title: "空页面" }];
  var list = parseCards(html);
  return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关内容", description: "URL: " + url }];
}

function listUrl(cat, page) {
  page = Math.max(1, parseInt(page, 10) || 1);
  cat = t(cat) || "/videos";
  var u = HOST + "/" + cat.replace(/^\/+/, "");
  if (page > 1) u += (u.indexOf("?") >= 0 ? "&" : "?") + "page=" + page;
  return u;
}

async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var cat = String(params.path || params.cat || params.peopleId || params.genreId || "/videos");
  if (/^https?:\/\//i.test(cat)) cat = cat.replace(/^https?:\/\/[^/]+\//, "");
  var url = listUrl(cat, page);
  var fr = await fetchParsed(url, parseCards);
  return listOrMsg(fr.html, url);
}

function pickKeyword(params) {
  if (params == null) return "";
  if (typeof params === "string" || typeof params === "number") return String(params).trim();
  var keys = ["keyword", "q", "search", "text", "query", "wd", "key"];
  for (var i = 0; i < keys.length; i++) {
    if (params[keys[i]]) return String(params[keys[i]]).trim();
  }
  return "";
}

async function search(params) {
  params = params || {};
  var wd = pickKeyword(params);
  var page = parseInt(params.page, 10) || 1;
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  var url = HOST + "/search?q=" + encodeURIComponent(wd) + (page > 1 ? "&page=" + page : "");
  var fr = await fetchParsed(url, parseCards);
  return listOrMsg(fr.html, url);
}

// Set-Cookie -> Cookie 头（只取真实 cookie 名值，剔 expires/path/domain 等属性）
function cookieFromHeaders(headers) {
  try {
    if (!headers) return "";
    var raw = "";
    if (typeof headers.getSetCookie === "function") {
      var arr = headers.getSetCookie();
      if (arr && arr.length) raw = arr.join(", ");
    }
    if (!raw) raw = headers["set-cookie"] || headers["Set-Cookie"] || "";
    if (Array.isArray(raw)) raw = raw.join(", ");
    if (typeof raw !== "string" || !raw) return "";
    var attrs = { expires: 1, path: 1, domain: 1, "max-age": 1, samesite: 1, secure: 1, httponly: 1 };
    var pairs = [];
    var seen = {};
    var re = /([A-Za-z0-9_-]+)=([^;,]+)/g;
    var m;
    while ((m = re.exec(raw))) {
      var name = m[1];
      if (attrs[name.toLowerCase()]) continue;
      if (seen[name]) continue;
      seen[name] = 1;
      pairs.push(name + "=" + t(m[2]));
    }
    return pairs.join("; ");
  } catch (e) {
    return "";
  }
}

// POST（带守卫）：运行时无 post 方法时返回空，调用方按失败降级
async function httpPostRaw(url, bodyText, headers) {
  try {
    if (typeof Widget.http.post === "function") {
      var res = await Widget.http.post(url, bodyText, { headers: headers, timeout: 15000 });
      if (res && res.data != null) return res.data;
      if (typeof res === "string") return res;
    }
  } catch (e) { /* 降级 */ }
  return null;
}

// Worker 中转解析（主修法，与猫源同款）：GET {WORKER}/resolve?u=<详情URL>，
// Worker 在单次调用内完成 详情页取 Cookie -> POST resolve 全链，返回新鲜直链；
// 沙箱里只要 GET，不用 POST、不用 Cookie。失败返回空，不抛错。
async function resolveViaWorker(durl) {
  var out = { url: "", embedUrl: "", type: "", proxyUrl: "" };
  try {
    var res = await Widget.http.get(WORKER + "/resolve?u=" + encodeURIComponent(durl), { headers: { "User-Agent": UA } });
    var raw = res && res.data != null ? res.data : "";
    var j = null;
    try { j = typeof raw === "string" ? JSON.parse(raw) : raw; } catch (e) { j = null; }
    if (j && j.ok && j.url) out.url = String(j.url);
    if (j && j.embedUrl) out.embedUrl = String(j.embedUrl);
    if (j && j.type) out.type = String(j.type);
    if (j && j.proxy_url) out.proxyUrl = String(j.proxy_url);
  } catch (e) { /* 降级 */ }
  return out;
}

// HLS 主单取最高真实档位变体（站方主单 ABR 从低档起步不升档；变体与主单同票据、
// 同出口，现铸那刻的出口取变体与分片才有效；取不到变体回主单本身）。
async function topVariant(masterUrl, referer) {
  try {
    var mr = await Widget.http.get(masterUrl, { headers: { "User-Agent": UA, "Referer": referer || HOST + "/" }, timeout: 12000 });
    var mt = mr && mr.data != null ? String(mr.data) : "";
    if (!mt || mt.indexOf("#EXTM3U") < 0) return masterUrl;
    var lines = mt.split("\n");
    var vars = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = (lines[i] || "").trim();
      if (ln.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
      var rm = ln.match(/RESOLUTION=(\d+)x(\d+)/);
      var vu = (lines[i + 1] || "").trim();
      if (!vu || vu.charAt(0) === "#") continue;
      if (!/^https?:\/\//i.test(vu)) {
        var om = String(masterUrl).match(/^(https?:\/\/[^\/]+)/);
        vu = vu.charAt(0) === "/" ? (om ? om[1] + vu : vu) : String(masterUrl).replace(/[^\/]*$/, "") + vu;
      }
      vars.push({ h: rm ? parseInt(rm[2], 10) : 0, url: vu });
    }
    if (!vars.length) return masterUrl;
    vars.sort(function (a, b) { return b.h - a.h; });
    var top = null;
    for (var j = 0; j < vars.length; j++) { if (vars[j].h >= 720) { top = vars[j]; break; } }
    if (!top) top = vars[0];
    return top.url;
  } catch (e) { return masterUrl; }
}

// 详情页 -> resolve POST 取直链（现取现投，票据 180 秒）；返回 { url, embedUrl }
function unpackDoo(html) {
  var m = String(html || "").match(/eval\(function\(p,a,c,k,e,[dr]\)[\s\S]*?\}\('([\s\S]*?)',\s*(\d+),\s*(\d+),\s*'([^']*)'\.split\('\|'\)/);
  if (!m) return "";
  var p = m[1], a = parseInt(m[2], 10), c = parseInt(m[3], 10), k = m[4].split("|");
  function e(n) { return (n < a ? "" : e(Math.floor(n / a))) + ((n = n % a) > 35 ? String.fromCharCode(n + 29) : n.toString(36)); }
  while (c--) { if (k[c]) p = p.replace(new RegExp("\\b" + e(c) + "\\b", "g"), k[c]); }
  return p;
}
async function resolveDooplayer(embedUrl, durl) {
  var out = { url: "", rows: [] };
  if (!embedUrl) return out;
  var html = "";
  var legs = [embedUrl, "https://site-fetch.li768435813.workers.dev/?u=" + encodeURIComponent(embedUrl)];
  for (var li = 0; li < legs.length && !html; li++) {
    try {
      var res = await Widget.http.get(legs[li], { headers: { "User-Agent": UA, "Referer": durl || HOST + "/" }, timeout: 9000 });
      var b = res && res.data != null ? String(res.data) : "";
      if (b && b.length > 500 && b.indexOf("522") < 0) html = b;
    } catch (e) {}
  }
  if (!html) return out;
  var up = unpackDoo(html) || html;
  var cands = [];
  ["hls3", "hls4", "hls2", "hls1"].forEach(function (key) {
    var mm = up.match(new RegExp('"' + key + '"\\s*:\\s*"([^"]+)"'));
    if (mm && mm[1]) {
      var u = mm[1].replace(/\\\//g, "/").replace(/\\u0026/g, "&");
      if (!/^https?:\/\//i.test(u)) {
        var om = String(embedUrl).match(/^(https?:\/\/[^\/]+)/);
        u = om ? om[1] + (u.charAt(0) === "/" ? u : "/" + u) : u;
      }
      if (cands.indexOf(u) < 0) cands.push(u);
    }
  });
  var fm = up.match(/file\s*:\s*"([^"]+\.m3u8[^"]*)"/);
  if (fm) { var fu = fm[1].replace(/\\\//g, "/"); if (cands.indexOf(fu) < 0) cands.push(fu); }
  var hdrs = { "User-Agent": UA, "Referer": embedUrl, "Origin": (String(embedUrl).match(/^(https?:\/\/[^\/]+)/) || [])[1] || "" };
  for (var ci = 0; ci < cands.length; ci++) {
    try {
      var mr = await Widget.http.get(cands[ci], { headers: hdrs, timeout: 10000 });
      var mb = mr && mr.data != null ? String(mr.data) : "";
      if (mb.indexOf("#EXTM3U") < 0) continue;
      var vars = [];
      var lines = mb.split("\n");
      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i].trim();
        if (ln.indexOf("#EXT-X-STREAM-INF") === 0) {
          var rm = ln.match(/RESOLUTION=(\d+)x(\d+)/);
          var vu = (lines[i + 1] || "").trim();
          if (vu && vu.charAt(0) !== "#") {
            if (!/^https?:\/\//i.test(vu)) {
              var om2 = String(cands[ci]).match(/^(https?:\/\/[^\/]+)/);
              vu = vu.charAt(0) === "/" ? (om2 ? om2[1] + vu : vu) : String(cands[ci]).replace(/[^\/]*$/, "") + vu;
            }
            vars.push({ h: rm ? parseInt(rm[2], 10) : 0, url: vu });
          }
        }
      }
      if (vars.length) {
        vars.sort(function (a, b) { return b.h - a.h; });
        var keep = vars.filter(function (v) { return v.h >= 720; });
        if (!keep.length) keep = vars;
        out.rows = keep.map(function (v) { return { name: v.h ? v.h + "p" : "正片", url: v.url, headers: hdrs }; });
        out.url = out.rows[0].url;
        return out;
      }
      out.rows = [{ name: "正片", url: cands[ci], headers: hdrs }];
      out.url = cands[ci];
      return out;
    } catch (e) {}
  }
  return out;
}
async function resolvePlay(durl, html, cookie) {
  var out = { url: "", embedUrl: "", type: "", proxyUrl: "" };
  try {
    var em = String(html || "").match(/data-embed-url="([^"]+)"/i);
    if (em) out.embedUrl = em[1];
    var tm = String(html || "").match(/name="csrf-token"\s+content="([^"]+)"/i);
    var rm = String(html || "").match(/data-resolve-url="([^"]+)"/i);
    if (!tm || !rm) return out;
    var headers = {
      "User-Agent": UA,
      "Accept": "application/json",
      "Content-Type": "application/json",
      "X-CSRF-TOKEN": tm[1],
      "X-Requested-With": "XMLHttpRequest",
      "Referer": durl
    };
    if (cookie) headers["Cookie"] = cookie;
    var raw = await httpPostRaw(rm[1], "{}", headers);
    if (raw == null) return out;
    var j = null;
    try { j = typeof raw === "string" ? JSON.parse(raw) : raw; } catch (e) { j = null; }
    if (j && j.ok && j.url) out.url = String(j.url);
    if (j && j.type) out.type = String(j.type);
    if (j && j.proxy_url) out.proxyUrl = String(j.proxy_url);
  } catch (e) { /* 降级 */ }
  return out;
}

// unwrapLink：App 可能把卡片对象直接传给 loadDetail/loadResource，String(对象)
// 得 "[object Object]"，递归从对象/字符串/数组里抠出链接字符串，优先 videoUrl
// （集对象自带可播地址）。
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return t(v);
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.videoUrl === "string" && v.videoUrl) return t(v.videoUrl);
    if (typeof v.link === "string" && v.link) return t(v.link);
    if (typeof v.url === "string" && v.url) return t(v.url);
    if (typeof v.id === "string" && v.id) return t(v.id);
    if (v.item) { v = v.item; depth++; continue; }
    if (v.videoUrl) { v = v.videoUrl; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    return "";
  }
  return "";
}

// 播放前探活（与猫源同款）：现铸地址也可能是死的（票据绑出口/上游拒服），
// 直接进集 videoUrl 只会一直转圈。视频流 Range 取首字节验真；HLS 验变体单。
// 三态探活：回 url=探通；""=确诊死（错误页/拒服状态码）；null=未知（超时/无状态，
// 票据可能还活着，调用方应回行让播放器试，绝不因探活超时判死整条线）。
async function probePlayable(url, type, referer) {
  if (!url) return "";
  try {
    if (type === "hls" || /\.m3u8(\?|$)/i.test(url)) {
      var mr = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer || HOST + "/" }, timeout: 10000 });
      var mt = mr && mr.data != null ? String(mr.data) : "";
      var mst = (mr && mr.status) || 0;
      if (mt.indexOf("#EXTM3U") >= 0 && mt.indexOf("#EXTINF") >= 0) return url;
      if (mst >= 400) return "";
      if (mt && /Stream proxy error|<!DOCTYPE|<html/i.test(mt.slice(0, 128))) return "";
      return null;
    }
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer || HOST + "/", "Range": "bytes=0-1023" }, timeout: 12000 });
    var st = (r && r.status) || 0;
    var d = String((r && r.data) || "");
    if (st === 200 || st === 206) {
      if (!d || d.length < 16) return null;
      if (/Stream proxy error|<!DOCTYPE|<html/i.test(d.slice(0, 64))) return "";
      return url;
    }
    if (st >= 400) return "";
    if (d && /Stream proxy error|<!DOCTYPE|<html/i.test(d.slice(0, 64))) return "";
    return null;
  } catch (e) { return null; }
}

// 懒详情：无一腿探活时不给死 videoUrl——集只记详情地址，点播必走 loadResource
// 重新现铸（票据 180 秒，点播那刻的地址一定新鲜）。
function buildLazyDetail(url, title, pic) {
  var ep = { title: "正片", episodeNumber: 1 };
  var item = { id: url, type: "url", title: title + " 正片", name: "正片", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, link: url, posterPath: pic, coverUrl: pic, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": url } };
  return {
    id: url, type: "detail", title: title, link: url, posterPath: pic, coverUrl: pic, backdropPath: pic,
    episodes: [{ name: "正片", link: url }],
    seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: [ep] }],
    episodeItems: [item], childItems: [item]
  };
}

function buildDetailRows(url, title, pic, rows, embedUrl) {
  var eps = [];
  var sEps = [];
  var items = [];
  for (var i = 0; i < rows.length; i++) {
    var n = i + 1;
    eps.push({ name: rows[i].name, link: url });
    sEps.push({ title: rows[i].name, videoUrl: rows[i].url, episodeNumber: n });
    items.push({ id: url + "@@" + rows[i].name, type: "url", title: title + " " + rows[i].name, name: rows[i].name, mediaType: "movie", seasonNumber: 1, episodeNumber: n, videoUrl: rows[i].url, link: url, posterPath: pic, coverUrl: pic, playerType: "system", customHeaders: rows[i].headers });
  }
  if (!items.length) return null;
  return { id: url, type: "detail", title: title, link: url, posterPath: pic, coverUrl: pic, backdropPath: pic, episodes: eps, seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }], episodeItems: items, childItems: items };
}
function buildDetail(url, title, pic, mp4Url, embedUrl) {
  var eps = [];
  var sEps = [];
  var items = [];
  if (mp4Url) {
    // 2026-12-10：集直接带设备直连现铸的真地址，不再包 javlust-r2 中转——
    // mostplayer 票据绑铸造出口，中转出口与铸造出口不同票即死（VM 直取同票据
    // 亦 502）；直连现铸的票与播放器同出口才有效。票据若过期，刷新详情即可重取。
    var playUrl = mp4Url;
    eps.push({ name: "正片", link: url });
    sEps.push({ title: "正片", videoUrl: playUrl, episodeNumber: 1 });
    items.push({ id: url, type: "url", title: title + " 正片", name: "正片", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, videoUrl: playUrl, link: url, posterPath: pic, coverUrl: pic, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": url } });
  }
  // 2026-12-10：网页播放线已删（用户令：不能播放，只留正片）
  if (!items.length) return null;
  return {
    id: url,
    type: "detail",
    title: title,
    link: url,
    posterPath: pic,
    coverUrl: pic,
    backdropPath: pic,
    episodes: eps,
    seasons: [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }],
    episodeItems: items,
    childItems: items
  };
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
// 详情页 HTML 里扫演员/分类链接（站内同源），建成 peoples / genreItems；
// 点按后 loadDetail 走分类页分支（loadList 取该分类的全部影片，取不到则 search 回落）。
// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
// 实测修正（2026-11-25，真站页验证）：详情页有大量 /stars/by-attribute/ 属性
// 筛选链接（Twenties/Slim/MILF……），旧正则把它们当成演员（23 个假演员）；已
// 过滤 by-attribute，只保留 /stars/<人名> 真演员（如 Hitomi Enshiro）。演员页
// 实测干净（Hitomi Enshiro 页 25 部含本片 CESD-175；Drama 分类页 25 部）。
// 注意：FC2PPV 合集类详情页本身无个人演员字段，该类留空 peoples、不编造。
var TAX_HOST_OVERRIDE = "";
var TAX_BASE = HOST;
var TAX_ACTRESS_RE = /\/(actress(es)?|actors?|pornstars?|stars?|models?|performers?|idols?)\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|category|labels?|makers?|channels?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|pornstars?|stars?|models?|makers?|channels?|labels?|all|全部|分类|演员|标签|女优|题材|片商)$/i;
function taxAbs(href) {
  var s = String(href || "").split("#")[0];
  if (/^https?:\/\//i.test(s)) return s;
  if (s.indexOf("//") === 0) return "https:" + s;
  var base = TAX_HOST_OVERRIDE || TAX_BASE;
  base = String(base || "").replace(/\/+$/, "");
  if (s.charAt(0) === "/") return base + s;
  return base + "/" + s;
}
function taxSlugOf(abs, isActress) {
  var path = String(abs || "").split("?")[0].split("#")[0];
  var vm = path.match(/\/(vodtype|vodshow)\/(\d+)/i);
  if (vm) return vm[2];
  var parts = path.replace(/^https?:\/\/[^/]+\//, "").split("/");
  var segs = [];
  for (var i = 0; i < parts.length; i++) { if (parts[i]) segs.push(parts[i]); }
  while (segs.length > 1 && (/^\d+\.html$/i.test(segs[segs.length - 1]) || segs[segs.length - 1] === "page")) segs.pop();
  while (segs.length > 1 && /^\d+$/.test(segs[segs.length - 1])) {
    var prevSeg = segs[segs.length - 2];
    if (/^(genres?|tags?|categor(?:y|ies)|category|labels?|makers?|channels?|actress(es)?|actors?|pornstars?|stars?|models?|performers?|idols?)$/i.test(prevSeg)) break;
    segs.pop();
  }
  for (var j = 0; j < segs.length; j++) {
    if (/_(category|makersr)$/i.test(segs[j]) && segs[j + 2]) return segs[j + 2];
  }
  if (!segs.length) return "";
  var last = segs[segs.length - 1];
  if (/^(genres?|tags?|categor(?:y|ies)|category|labels?|makers?|channels?|actress(es)?|actors?|pornstars?|stars?|models?|performers?|idols?)$/i.test(last)) return "";
  return last;
}

function taxIsBareName(s) {
  s = String(s || "");
  if (!s) return false;
  if (s.indexOf("http") === 0 || s.indexOf("/") >= 0) return false;
  if (s.indexOf("actor:") === 0 || s.indexOf("tag:") === 0 || s.indexOf("g:") === 0) return false;
  if (/^\d+$/.test(s)) return false;
  if (/^[A-Za-z0-9]+-\d+$/.test(s)) return false;
  if (/\s/.test(s)) return true;
  if (/[^\x00-\x7F]/.test(s)) return true;
  if (/^[A-Za-z]{3,}$/.test(s)) return true;
  return false;
}
function taxSlugifyName(name) {
  var s = String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return s;
}
function taxRealWorks(list) {
  var out = [];
  var arr = list || [];
  for (var i = 0; i < arr.length; i++) {
    var w = arr[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty") out.push(w);
  }
  return out;
}

function extractTaxonomyFromHtml(html, hostOverride) {
  if (hostOverride) TAX_HOST_OVERRIDE = hostOverride;
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var baseHost = String(TAX_HOST_OVERRIDE || TAX_BASE || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(String(html || ""))) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = taxAbs(href).split(" ").join("%20");
    if (!/^https?:\/\//i.test(abs)) continue;
    if (/\/stars\/by-attribute\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var isA = TAX_ACTRESS_RE.test(abs);
    var isG = !isA && TAX_GENRE_RE.test(abs);
    if (!isA && !isG) continue;
    var seg = taxSlugOf(abs, isA);
    if (!seg) continue;
    if (isA) {
      if (seenP[abs]) continue;
      seenP[abs] = 1;
      peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
    } else {
      if (seenG[abs]) continue;
      seenG[abs] = 1;
      genreItems.push({ id: abs, title: name, link: abs });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}
function taxNameFromUrl(url) {
  var s = String(url || "");
  if (s.indexOf("actor:") === 0) return s.slice(6);
  if (s.indexOf("tag:") === 0) return s.slice(4);
  if (s.indexOf("g:") === 0) return s.slice(2);
  var seg = taxSlugOf(s, false);
  var name = seg;
  try { name = decodeURIComponent(seg); } catch (e) { name = seg; }
  return String(name || "").replace(/\+/g, " ").trim();
}
function taxPathOf(u) {
  var p = String(u || "").replace(/^https?:\/\/[^/]+\//, "");
  if (p.charAt(0) === "/") p = p.slice(1);
  return p;
}
async function taxPrimaryWorks(url, name, isActress) {
  var p = taxPathOf(url).replace(/\/page\/\d+\/?$/i, "").replace(/\/+$/, "");
  try { return await loadList({ path: p, page: 1 }); } catch (e) { return []; }
}
async function taxWorksForName(name) {
  var slug = taxSlugifyName(name);
  if (slug) {
    try { var w = await loadList({ path: "stars/" + slug, page: 1 }); if (taxRealWorks(w).length) return { works: w, isActress: true }; } catch (e) {}
    try { var g = await loadList({ path: "genres/" + slug, page: 1 }); if (taxRealWorks(g).length) return { works: g, isActress: false }; } catch (e2) {}
  }
  try { var sw = await search({ keyword: name }); return { works: sw || [], isActress: true }; } catch (e3) { return { works: [], isActress: true }; }
}
async function taxRouteDetail(url, isActress, niceTitle) {
  var name = niceTitle || taxNameFromUrl(url);
  if (taxIsBareName(url)) {
    var br = null;
    try { br = await taxWorksForName(String(url)); } catch (e) { br = null; }
    var bw = (br && br.works) || [];
    var breal = taxRealWorks(bw);
    if (!breal.length) return null;
    var bisA = !!(br && br.isActress);
    return { id: url, type: "detail", mediaType: "movie", title: name || (bisA ? "演员" : "分类"), link: url, description: (bisA ? "演员" : "分类") + " · 共 " + breal.length + " 部作品", videoUrl: "", childItems: [], relatedItems: breal };
  }
  var works = [];
  try { works = await taxPrimaryWorks(url, name, isActress) || []; } catch (e) { works = []; }
  if (!Array.isArray(works)) works = [];
  var real = taxRealWorks(works);
  if (!real.length) {
    try { var sw = await search({ keyword: name }); if (Array.isArray(sw)) works = sw; } catch (e2) {}
    real = taxRealWorks(works);
  }
  return { id: url, type: "detail", mediaType: "movie", title: name || (isActress ? "演员" : "分类"), link: url, description: (isActress ? "演员" : "分类") + " · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real.length ? real : works };
}


async function loadDetail(link) {
  try {
    var url = unwrapLink(link);
    var inTitle = (link && typeof link === "object") ? String(link.title || link.name || "") : "";
    if (taxIsBareName(url)) { try { var bd = await taxRouteDetail(url, false, inTitle); if (bd) return bd; } catch (e) {} }
    if (!/^https?:\/\//i.test(url)) url = absUrl(url);
    if (!url) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    if (TAX_ACTRESS_RE.test(url) || TAX_GENRE_RE.test(url) || url.indexOf("actor:") === 0 || url.indexOf("tag:") === 0) { return await taxRouteDetail(url, TAX_ACTRESS_RE.test(url) || url.indexOf("actor:") === 0, inTitle); }
    var r = await getFull(url, HOST + "/");
    var html = r.body;
    if (!html || (html.indexOf("data-resolve-url") < 0 && html.indexOf("og:title") < 0)) {
      var fr = await fetchParsed(url, function (h) { return (h.indexOf("data-resolve-url") >= 0 || h.indexOf("og:title") >= 0) ? h : null; });
      if (fr.html) html = fr.html;
    }
    if (!html) return { id: url, type: "url", title: "解析失败", description: "详情页为空" };
    var title = firstMatch(html, /<title>([^<]*)<\/title>/i) || "jav.do";
    title = cleanText(title);
    var pic = firstMatch(html, /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    // 2026-12-12 用户令：详情必须出真实线路（集带 videoUrl），不许按需解析行。
    // 照猫源播放链详情现铸：直连现铸 -> Worker 回落 -> dooplayer 真实档位。
    var taxL = extractTaxonomyFromHtml(html);
    var playRows = await loadResourceOrig({ link: url });
    var mapped = (playRows || []).map(function (r) { return { name: r.name, url: r.url, headers: r.customHeaders }; });
    var dl = buildDetailRows(url, title, pic, mapped, "");
    if (!dl) return { id: url, type: "url", title: title, description: "未找到播放地址", posterPath: pic, coverUrl: pic };
    if (taxL.peoples.length) dl.peoples = taxL.peoples;
    if (taxL.genreItems.length) dl.genreItems = taxL.genreItems;
    return dl;
  } catch (e) {
    return { id: String((link && link.link) || link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// 从入参对象里抠 jav.do 详情地址（旧版缓存详情的集只有 mostplayer 票据地址，
// link/id 里若有详情地址，点播时优先按它重新现铸）。
function detailUrlOf(params) {
  if (!params || typeof params !== "object") return "";
  var cands = [params.link, params.url, params.id];
  if (params.item && typeof params.item === "object") cands.push(params.item.link, params.item.url, params.item.id);
  for (var i = 0; i < cands.length; i++) {
    var s = cands[i];
    if (typeof s === "string" && /jav\.do\/videos\//i.test(s)) return s;
  }
  return "";
}

// 回落：直链原样透传；详情链接点播时经 Worker 重新现铸（票据 180 秒，点播那刻
// 的地址一定新鲜），Worker 失败再直连重解；仍失败给站内嗅探回落；全程
// try/catch、永不抛错、永不回空。

// ---- AVDB 回落：从标题/简介提番号（stream 同款），无码优先 ----
function subExtractCode(text) {
  var s = String(text || "").toUpperCase();
  s = s.replace(/[A-Z0-9]{2,}\s*[._-]\s*(?:19|20)\d{2}\s*[._-]\s*\d{1,2}\s*[._-]\s*\d{1,2}/g, " ");
  s = s.replace(/[._]/g, " ").replace(/\s+/g, " ");
  var pats = [
    /\bFC2(?:[- ]?PPV)?[- ]?\d{5,8}\b/,
    /\bCARIB(?:PR)?[- ]?\d{6,8}\b/,
    /\b1PONDO[- ]?\d{6,8}\b/,
    /\bHEYZO[- ]?\d{3,6}\b/,
    /\b[A-Z]{2,10}[- ]\d{2,8}[A-Z]?\b/,
    /\b[A-Z]{2,10}\d{3,8}[A-Z]?\b/
  ];
  for (var i = 0; i < pats.length; i++) {
    var m = s.match(pats[i]);
    if (!m) continue;
    var got = m[0].replace(/\s+/g, "-").replace(/-+/g, "-");
    var ym = got.match(/^([A-Z]{2,10})-(\d{2,8})$/);
    if (ym && /^(19|20)\d{2}$/.test(ym[2])) continue;
    if (ym && ym[1].length > 6 && !/\d/.test(ym[1])) continue;
    return got;
  }
  return "";
}
function avdbTierOf(name) {
  var t = String(name || "").toLowerCase();
  if (/uncensored|leak|流出|破解|无码|去码|减码|rm\b|ltx/.test(t)) return 1;
  return 0;
}
function codeFromParams(params) {
  if (!params || typeof params !== "object") return "";
  var fields = [params.title, params.seriesName, params.description, params.name];
  for (var i = 0; i < fields.length; i++) {
    var c = subExtractCode(fields[i]);
    if (c) return c;
  }
  try {
    var lk = (typeof unwrapLink === "function") ? unwrapLink(params) : "";
    if (lk) {
      var c2 = subExtractCode(lk);
      if (c2) return c2;
    }
  } catch (e) {}
  return "";
}
function avdbRowsFromDetail(dd) {
  var rows = [];
  if (!dd || typeof dd !== "object") return rows;
  var eps = dd.episodeItems || dd.childItems || [];
  for (var i = 0; i < eps.length; i++) {
    var u = eps[i] && (eps[i].videoUrl || eps[i].url || eps[i].link);
    if (u) rows.push({ name: eps[i].name || eps[i].title || "播放", url: u, playerType: eps[i].playerType || "app", customHeaders: eps[i].customHeaders });
  }
  if (!rows.length && dd.videoUrl) rows.push({ name: "播放", url: dd.videoUrl, playerType: dd.playerType || "app", customHeaders: dd.customHeaders });
  return rows;
}
// ---- AVDB 外来流判定（补丁）：裸 m3u8/mp4 只有自家流 host 才算自家链接；
// AVDB 自带的外来流不算，先走回落现搜现解（无码优先），搜不到才最后透传。----
function avdbIsOwnStreamHost(raw) {
  try {
    var hm = String(raw || "").match(/^https?:\/\/([^\/:?#]+)/i);
    var h = hm ? hm[1].toLowerCase() : "";
    var exact = ["javdo-fetch.li768435813.workers.dev", "javlust-r2.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["jav.do"];
    for (var j = 0; j < suffix.length; j++) { if (h === suffix[j] || h.endsWith("." + suffix[j])) return true; }
    return false;
  } catch (e) { return false; }
}
function avdbIsBareForeignStream(raw) {
  var u = String(raw || "");
  return /^https?:\/\//i.test(u) && /\.(m3u8|mp4)(\?|#|$)/i.test(u) && u.indexOf("@@") < 0 && !avdbIsOwnStreamHost(u);
}
function avdbRawLinkOf(params) {
  var v = params, depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return v;
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return v.link;
    if (typeof v.videoUrl === "string" && v.videoUrl) return v.videoUrl;
    if (typeof v.id === "string" && v.id) return v.id;
    if (typeof v.url === "string" && v.url) return v.url;
    if (v.item) { v = v.item; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    return "";
  }
  return "";
}
function avdbIsOwnLink(raw) {
  if (avdbIsOwnStreamHost(raw)) return true;
  if (!raw) return true;
  if (raw.indexOf("@@") >= 0) return true;
  if (/\.m3u8(\?|#|$)/i.test(raw) || /\.mp4(\?|#|$)/i.test(raw)) return avdbIsOwnStreamHost(raw);
  if (!/^https?:\/\//i.test(raw)) return true;
  var host = "";
  try {
    if (typeof HOST !== "undefined" && HOST) host = String(HOST);
    else if (typeof BASE !== "undefined" && BASE) host = String(BASE);
    else if (typeof SITE !== "undefined" && SITE) host = String(SITE);
  } catch (e) {}
  if (!host) return true;
  var h = host.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  if (h && raw.toLowerCase().indexOf(h) >= 0) return true;
  // Worker/中转域名也算自家
  return false;
}
async function loadResourceWrap(params) {
  var rawLink = avdbRawLinkOf(params);
  if (avdbIsOwnLink(rawLink)) {
    try {
      var orig = await loadResourceOrig(params);
      if (orig && orig.length) return orig;
    } catch (e) {}
  }
  // AVDB 回落：外站链接（AVDB）不走原逻辑，提番号现搜现解，无码优先。自家入口走原逻辑，不受影响。
  try {
    var code = codeFromParams(params);
    if (!code) return [];
    var hits = await search({ keyword: code, page: 1 });
    var target = "";
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
      var lk = String(it.link || it.id || "");
      var tt = String(it.title || "") + " " + lk;
      var cc = subExtractCode(tt).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
      if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
    }
    if (!target) return [];
    var dd = await loadDetail(target);
    var rows = avdbRowsFromDetail(dd);
    rows.sort(function (a, b) { return avdbTierOf(b.name) - avdbTierOf(a.name); });
    return rows;
  } catch (e) {
    return [];
  }
}
async function loadResource(params) {
  var rows = await loadResourceWrap(params);
  if (rows && rows.length) return rows;
  try {
    var rawLink = avdbRawLinkOf(params);
    if (avdbIsBareForeignStream(rawLink)) {
      var o = await loadResourceOrig(params);
      if (o && o.length) return o;
    }
  } catch (e) {}
  return rows || [];
}

async function loadResourceOrig(params) {
  try {
    var raw = unwrapLink(params);
    if (!raw) return [];
    // 2026-12-10：网页播放线已删（用户令：不能播放）。dooplayer 嵌页不再直接回线，
    // 落到下面按详情地址重新现铸；无详情地址则回空，不给假线。
    if (/dooplayer\.com/i.test(raw)) {
      var durl0 = detailUrlOf(params);
      if (!durl0) return [];
      raw = durl0;
    }
    // 旧版缓存详情的集自带 mostplayer 地址（详情时铸的票据已过期）：若入参里
    // 另有 jav.do 详情地址，优先按详情地址重新现铸，绝不直接播旧票据。
    var durl = detailUrlOf(params);
    if (durl) raw = durl;
    if (/mostplayer\.com\/stream/i.test(raw) || /\.(m3u8|mp4)/i.test(raw)) {
      // 2026-12-10：直链原样透传，不包 javlust-r2 中转（中转出口与铸造出口
      // 不同，票据即死）；HLS 主单取最高真实档位变体。
      var directUrl = raw;
      if (/\.m3u8(\?|$)/i.test(directUrl)) { try { directUrl = await topVariant(directUrl, HOST + "/"); } catch (e) {} }
      return [{ name: "正片", url: directUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } }];
    }
    if (/jav\.do\/videos\//i.test(raw)) {
      // 2026-12-10：设备直连现铸优先（与播放器同出口），Worker 只作回落；不包中转。
      // 现铸地址先探活再回——探不过的票不回播放器，改走 dooplayer，仍无则回空。
      var rs = { url: "", embedUrl: "", type: "", proxyUrl: "" };
      var r = await getFull(raw, HOST + "/");
      var embedR = "";
      if (r.body) {
        var cookie = cookieFromHeaders(r.headers);
        rs = await resolvePlay(raw, r.body, cookie);
        var emR = String(r.body || "").match(/data-embed-url="([^"]+)"/i);
        if (emR) embedR = emR[1];
      }
      if (!rs.url) rs = await resolveViaWorker(raw);
      var rows = [];
      var mintedUrl = "";
      if (rs.url) {
        var finalUrl = rs.url;
        if (rs.type === "hls" || /\.m3u8(\?|$)/i.test(finalUrl)) { try { finalUrl = await topVariant(finalUrl, raw); } catch (e) {} }
        mintedUrl = finalUrl;
        var okFinal = null;
        try { okFinal = await probePlayable(finalUrl, rs.type, raw); } catch (e) { okFinal = null; }
        if (okFinal) rows.push({ name: "正片", url: okFinal, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": raw } });
        else if (okFinal === null) rows.push({ name: "正片", url: finalUrl, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": raw } });
      }
      if (!rows.length && mintedUrl) {
        // 票据确诊死：重铸一次再探（猫源 play 同理落下一腿；重铸票与播放器同出口）
        try {
          var r2 = await getFull(raw, HOST + "/");
          var rs2 = { url: "", embedUrl: "", type: "", proxyUrl: "" };
          if (r2.body) rs2 = await resolvePlay(raw, r2.body, cookieFromHeaders(r2.headers));
          if (!rs2.url) rs2 = await resolveViaWorker(raw);
          if (rs2.url) {
            var f2 = rs2.url;
            if (rs2.type === "hls" || /\.m3u8(\?|$)/i.test(f2)) { try { f2 = await topVariant(f2, raw); } catch (e) {} }
            var ok2 = null;
            try { ok2 = await probePlayable(f2, rs2.type, raw); } catch (e) { ok2 = null; }
            if (ok2 !== "") rows.push({ name: "正片", url: f2, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": raw } });
            if (!embedR && rs2.embedUrl) embedR = rs2.embedUrl;
          }
        } catch (e) {}
      }
      if (!rows.length) {
        try {
          var dooR = await resolveDooplayer(embedR || rs.embedUrl || "", raw);
          if (dooR && dooR.rows && dooR.rows.length) {
            for (var di = 0; di < dooR.rows.length; di++) rows.push({ name: dooR.rows[di].name, url: dooR.rows[di].url, playerType: "system", customHeaders: dooR.rows[di].headers || { "User-Agent": UA, "Referer": raw } });
          } else if (dooR && dooR.url) {
            rows.push({ name: "正片", url: dooR.url, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": raw } });
          }
        } catch (e) {}
      }
      return rows;
    }
    return [{ name: "播放", url: raw, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } }];
  } catch (e) {
    return [];
  }
}
