// BestJavPorn for REX (lai_bestjavporn v1.0.0)
// 2026-12-08 同步猫源（猫源播放已真机确认）：详情 data-blk 经 dex(postId) 解出 black.html
// 播放页取 HLS 真实档位；black.html 按出口封禁时走跨源现解（照 SexTB 已验通路子：
// 番号去 javct/javplayer/pubjav 经 f4-sess 现铸 F4 嵌页，sextb-hls Worker /f4 出变体线）。
// 分类：有码（含英文字幕子分类）/无码/素人/无码破解/中文字幕/印尼语字幕 + 女优/片商枚举卡
// （2026-12-08 站方导航收割；分类版本路径 v<n> 会变，列表失败时现取导航重试）。
// 取数：直连→dfetch 中转→jina HTML，按解析结果验收。

var SITE = "https://www.bestjavporn.com";
var ZH = SITE + "/zh";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var SESS_URL = "https://f4-sess-acme-a76e1.vercel.app/api/sess";
var F4_WORKER = "https://sextb-hls.li768435813.workers.dev";
var STARS = [["Yui Hatano (波多野結衣)","yui-hatano"],["Yumi Kazama (風間ゆみ)","yumi-kazama"],["Mao Hamasaki (浜崎なお)","mao-hamasaki"],["Tsubomi (Tsubomi)","tsubomi"],["JULIA (JULIA)","julia"],["Reiko Kobayakawa (小早川怜子)","reiko-kobayakawa"],["Yu Shinoda (篠田ゆう)","yu-shinoda"],["Hibiki Otsuki (大槻ひびき)","hibiki-otsuki"],["Aika (AIKA)","aika"],["Kurea Hasumi (蓮実クレア)","kurea-hasumi"],["yu kawakami shizuku morino","yu-kawakami-shizuku-morino"],["Akiho Yoshizawa (吉沢明歩)","akiho-yoshizawa"],["Asahi Mizuno (水野朝陽)","asahi-mizuno"],["Ichika Matsumoto (松本いちか)","ichika-matsumoto"],["reiko sawamura honami takasaka masumi takasaka","reiko-sawamura-honami-takasaka-masumi-takasaka"],["Aki Sasaki (佐々木あき)","aki-sasaki"],["Waka Misono (美園和花)","waka-misono"],["Mizuki Yayoi (弥生みづき)","mizuki-yayoi"],["kanako iioka","kanako-iioka"],["Akari Mitani (美谷朱里)","akari-mitani"],["Ayumi Shinoda (篠田あゆみ)","ayumi-shinoda"],["Chisato Shoda (翔田千里)","chisato-shoda"],["Akari Niimura (新村あかり)","akari-niimura"],["Erika Kitagawa (北川エリカ（園田ユリア）)","erika-kitagawa"],["Hana Haruna (春菜はな)","hana-haruna"],["Ai Uehara (上原亜衣)","ai-uehara"],["Ai Sayama (佐山愛)","ai-sayama"],["Mitsuki Nagisa (渚みつき)","mitsuki-nagisa"],["Maki Hojo (北条麻妃)","maki-hojo"],["Ayaka Tomoda (友田彩也香)","ayaka-tomoda"],["Maki Tomoda (友田真希)","maki-tomoda"],["Hibiki Ootsuki (大槻ひびき)","hibiki-ootsuki"],["Mao Kurata (倉多まお)","mao-kurata"],["Kanna Misaki (美咲かんな)","kanna-misaki"],["Nao Mizuki (水城奈緒)","nao-mizuki"],["Yuma Asami (麻美ゆま)","yuma-asami"],["Ai Mukai (向井藍)","ai-mukai"],["Miki Sunohara (春原未来)","miki-sunohara"],["Hikaru Konno (紺野ひかる)","hikaru-konno"],["Nozomi Hatzuki (羽月希)","nozomi-hatzuki"],["Yui Tenma (天馬ゆい)","yui-tenma"],["Eimi Fukada (深田えいみ)","eimi-fukada"],["Sumire Kuramoto (倉本すみれ)","sumire-kuramoto"],["Chika Arimura (有村千佳)","chika-arimura"],["Saki Hatsumi (初美沙希)","saki-hatsumi"],["arisa seina","arisa-seina"],["ryoko murakami rikako nakamura naho kuroki","ryoko-murakami-rikako-nakamura-naho-kuroki"],["Ena Satsuki (沙月恵奈)","ena-satsuki"],["yuria yoshine","yuria-yoshine"],["Mina Kitano (北野未奈)","mina-kitano"],["Shiori Tsukada (塚田詩織)","shiori-tsukada"],["Miku Abeno (阿部乃みく)","miku-abeno"],["Nene Tanaka (田中ねね)","nene-tanaka"],["Tsubasa Hachino (八乃つばさ)","tsubasa-hachino"],["Rena Aoi (あおいれな)","rena-aoi"],["rika tsubaki","rika-tsubaki"],["Yuri Honma (本真ゆり)","yuri-honma"],["Hana Himesaki (姫咲はな)","hana-himesaki"],["Rika Mari (麻里梨夏)","rika-mari"],["Nozomi Arimura (有村のぞみ)","nozomi-arimura"],["yuu kawakami","yuu-kawakami"],["Mako Oda (織田真子)","mako-oda"],["Ruka Kanae (佳苗るか)","ruka-kanae"],["Sora Shiina (椎名そら)","sora-shiina"],["Mikako Abe (あべみかこ)","mikako-abe"],["Monami Takarada (宝田もなみ)","monami-takarada"],["Misa Yuki (結城みさ)","misa-yuki"],["Jun Suehiro (末広純)","jun-suehiro"],["Sumire Kurokawa (黒川すみれ)","sumire-kurokawa"],["Tsukasa Aoi (葵つかさ)","tsukasa-aoi"],["Minori Hatsune (初音みのり)","minori-hatsune"],["Mei Satsuki (咲月めい)","mei-satsuki"]];
var STUDIOS = [["FC2 PPV 5006415 [12/1 1392pt] After filming a food report video with Idol Madoka","fc2"],["JUR-264 [印尼語字幕] 投稿実話 妻がまわされた。水戸かな（後編） ～屈辱で真っ赤に濡れ","madonna"],["MIDA-866 [中字] 蝦彎！高潮687次痙攣8167次射精5926cc高潮","moodyz"],["DTT-053 [無碼流出] 蛇のように絡みつき男を貪る恋愛体質 欲求不満シングルマザー 今井","prestige"],["SDMU-560 [無碼流出] マジックミラー号 35歳以上人妻限定！入学式帰りの人妻にねっと","sod-create"],["SNOS-394 [印尼語字幕] 田舎の温泉宿でもの憂げな旅館の娘とむせ返るような汗だく濃密セッ","s1-no-1-style"],["ADN-811 [印尼語字幕] あなたに愛されたくて。","attackers"],["IPZZ-963 [印尼語字幕] ほんわか癒し系でオトナっぽ可愛い同僚OLとの愛人関係に沼ってし","idea-pocket"],["VEC-792 [印尼語字幕] バイト先で働く美しい人妻を家に連れ込み中出しセックス 姫森あむ","venus"],["GVH-894 [中字] 母子亂倫 姬光","glory-quest"],["JRZE-335 [無碼流出] 初撮り五十路妻ドキュメント 大槻みのり","center-village"],["JRAI-005 超級敏感的女孩 Mitsuki Mitsuki Nagisa","k-m-produce"],["WAAA-710 [印尼語字幕] 嫌いな義父に夜●いされて… 天宮花南","wanz-factory"],["JUFE-526 [中字] 惡魔般的慢射控制，細緻玩弄肉棒寵物的色情女人 大槻響","fitch"],["HUNTB-031 [無碼流出] 男だらけのオフ会だと思ったら、周りは全員女で男はボク1人！ゲ","hunter"],["HODV-22136 [無碼流出] 綺麗なお姉さんが優しい淫語でオチ○ポバカになるまで焦らして","h-m-p"],["PRED-904 [印尼語字幕] 電車通勤中に、目の前のHカップ巨乳に理性が崩壊して魔が差したの","premium"],["CAWB-048 [印尼語字幕] 「人生何もしてねえなら、俺の性処理でもしろ」引きこもってただけ","kawaii"],["DVAJ-763 [中字] 童貞被揭穿的我，被女同事玩弄自尊和鸡巴「前輩應該不知","alice-japan"],["FNS-268 [中字] 被朋友姐姐的訓練姿勢無意識引誘，因汗味而興奮的美巨乳身","faleno"],["HDKA-337 Naked Ballroom Dance Instructor Honami Hazuki","planet-plus"],["DASS-824 [中国語字幕] イジメッ子、絶対孕マス。生徒にイジメられていた陰キャ女教師の私","das"],["NHDTC-280 [Uncensored Leaked] Every Time She Bends Down, Her Big Ass In Tight Pants Reveals Her","natural-high"],["JCKL-176 Neat and Clean Big Tits Beautiful Mom&#8217;s Instant Orgasm! Full","star-paradise"],["BKD-265 [Uncensored Leaked] Family Fun [Continuing/Kujigawa Road] Toko Namiki","ruby"],["SPRD-1463 [Uncensored Leaked] Stepmom Seduced By Horny Stepson Ryouko Izumi","takara-eizo"],["PPPD-430 [Uncensored Leaked] The Young Black Gal With Big Tits Loves Getting Creampied By Shota","oppai"],["MEYD-985 [英語字幕] とにかく下品なSEXがシタい人妻 横浜野毛で待ち合わせた淫乱妻","tameike-goro"],["EBWH-374 [Subtitle Indonesia] In A Depopulated Village&#8230; We Urgently Need Someone To Sow Your Seed","e-body"],["NITR-036 [Uncensored Leaked] THE OFF-SHOT! Sexual Harassment occurred behind scenes at an AV movie","crystal-eizo"],["MXGS-1454 [Chinese Subtitle] Whispered Seduction. A Secret Time When She Gazes Only At Me. Yui","maxing"],["SIRO-4606 [English Subbed] [First shot] [Beautiful face with big eyes] [Beautiful breasts] The highest spec body","shiroutotv"],["MC-707 Married Woman Outrage But Really You Want To Fuck Right1?","big-morkal"],["HND-179 [Uncensored Leaked] Hey, Let&#8217;s Have Crampie Sex At School Sayaka Kamiki","hon-naka"],["VNDS-499 I Love This Maturing Woman!","next-group"],["DJE-090 [Uncensored Leaked] M. Zamen Trans Mano Inori","waap-entertainment"],["SRXV-714 MAX GIRLS 13","max-a"],["MDB-802 [Uncensored Leaked] A Big Tits Female Doctor Makes A Creampie House Call","media-station"],["MAAN-1203 [A slut who has a boyfriend but plays around with handsome guys]","doc"],["HEZ-934 [Uncensored Leaked] Sex-addicted Housewife, Minami, 43 Years Old, Waited Until Her","hot-entertainment"],["NSPS-753 [無修正流出] ザ・和姦4 犯された男に狂う妻 桃瀬ゆり","nagae-style"],["ALDN-623 [Chinese Subtitle] My Mother-in-law Is So Much Better Than My Wife&#8230; Konoe Tasaki","takara-eizou"],["LOVE-207 [無修正流出] 【エロ注意】人間をペットにしてセクロスwww ○リ顔でドSとか","first-star"],["RCTD-773 巨尻巨女W 葉山さゆり・滝ゆいな VSチビガリ男と体格差FUC","rocket"],["300MIUM-1064 [I love you so much] A beauty consultant with beautiful F-cup","puresutezipuremiamu-prestige-premium"],["DDHH-021 [無修正流出] 射精管理お姉さん 広島弁で僕だけを射精管理する先生 七海ひな","dogma"],["XRL-040 [無修正流出] 国●水泳200m平泳ぎ選手 AV出演","real-works"],["HBAD-746 [無修正流出] 呼び出せばいつでもヤレる敏感Hカップのご奉仕好きセフレJD 奈","hibino"],["DAVK-066 [Uncensored Leaked] &#8220;So All Of You Are Older Than My Father &#8230;&#8221; This Shy And Super Serious","tma"],["230OREX-003 かほ","an-nosu-ren"],["259LUXU-715 [無修正流出] ラグジュTV 731","raguziyutv"],["TDBR-004 渋谷ギャル風俗伝説 vol. 4","office-k-s"],["IENE-872 [無修正流出] 経験豊富な優しい素人人妻が最高の童貞筆おろし 13","ienergy"],["APNS-220 [無修正流出] 美人女子大生 恥辱の卒業研究合宿 「私のお口も膣も、そして子宮","aurora-project-annex"],["YMDS-032 [無修正流出] お嬢様のケータリングサービス！天使のえなちゃん（Kカップ）の小","momotaro-eizo"],["SAMA-236 [無修正流出] 派遣社員 愛美23歳","skyu-shiroto"],["PED-050 [無修正流出] たった7時間2人っきりにしてみたら…結果、8発セックスしてました","dream-ticket"],["CESD-201 [無修正流出] 魅惑のキャラチェン七変化3 風間ゆみ","celeb-no-tomo"],["HMN-905 [Subtitle Indonesia] Naked Transfer Student: A Transfer Student From A Village Where It&#8217;s","honnaka"],["107HYPN-044 [無修正流出] ●●洗脳義母 父親の再婚相手の新しい母を従順な変態●●化","sodkurieito"]];
var STAR_OPTS = []; for (var _si = 0; _si < STARS.length; _si++) STAR_OPTS.push({ title: STARS[_si][0], value: STARS[_si][1] });
var STUDIO_OPTS = []; for (var _ti = 0; _ti < STUDIOS.length; _ti++) STUDIO_OPTS.push({ title: STUDIOS[_ti][0], value: STUDIOS[_ti][1] });

WidgetMetadata = {
  id: "lai_bestjavporn",
  title: "BestJavPorn",
  description: "BestJavPorn：有码/无码/无码破解/中文字幕 + 女优/片商筛选，真实档位可选",
  author: "lai",
  version: "1.0.4",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "latest" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码破解", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cat" },
      { name: "path", title: "分类", type: "constant", value: "decensored" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨尻", functionName: "loadList", cacheDuration: 180, params: [
        { name: "kind", title: "类型", type: "constant", value: "tag" },
        { name: "path", title: "标签", type: "constant", value: "huge-butt" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [
        { name: "kind", title: "类型", type: "constant", value: "tag" },
        { name: "path", title: "标签", type: "constant", value: "butt" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [
        { name: "kind", title: "类型", type: "constant", value: "tag" },
        { name: "path", title: "标签", type: "constant", value: "huge-tits" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ] },
    { title: "中出", functionName: "loadList", cacheDuration: 180, params: [
        { name: "kind", title: "类型", type: "constant", value: "tag" },
        { name: "path", title: "标签", type: "constant", value: "creampie" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ] },
    { title: "熟女", functionName: "loadList", cacheDuration: 180, params: [
        { name: "kind", title: "类型", type: "constant", value: "tag" },
        { name: "path", title: "标签", type: "constant", value: "mature-woman" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [
        { name: "kind", title: "类型", type: "constant", value: "tag" },
        { name: "path", title: "标签", type: "constant", value: "married-woman" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ] },
    { title: "美乳", functionName: "loadList", cacheDuration: 180, params: [
        { name: "kind", title: "类型", type: "constant", value: "tag" },
        { name: "path", title: "标签", type: "constant", value: "beautiful-tits" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ] },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cat" },
      { name: "path", title: "分类", type: "constant", value: "censored" },
      { name: "sub", title: "子分类", type: "enumeration", value: "", enumOptions: [ { title: "全部", value: "" }, { title: "英文字幕", value: "censored/english-subtitle" } ] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cat" },
      { name: "path", title: "分类", type: "constant", value: "uncensored" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cat" },
      { name: "path", title: "分类", type: "constant", value: "amateur" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cat" },
      { name: "path", title: "分类", type: "constant", value: "chinese-subtitle" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "印尼语字幕", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "cat" },
      { name: "path", title: "分类", type: "constant", value: "subtitle-indonesia" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "最多观看", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "mostviewed" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女优", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "pornstars" },
      { name: "star", title: "女优", type: "enumeration", value: STARS[0][1], enumOptions: STAR_OPTS },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "片商", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "studios" },
      { name: "studio", title: "片商", type: "enumeration", value: STUDIOS[0][1], enumOptions: STUDIO_OPTS },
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
async function fetchOnce(url, referer, jinaHtml) {
  var headers = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8" };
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
  var list = [];
  var seen = {};
  var blocks = String(html || "").split("<article");
  for (var i = 1; i < blocks.length; i++) {
    var blk = blocks[i].slice(0, 6000);
    var hm = blk.match(/href="(https:\/\/www\.bestjavporn\.com\/zh\/video\/[^"]+)"[^>]*title="([^"]*)"/i);
    if (!hm) continue;
    var id = hm[1];
    if (seen[id]) continue;
    var pic = (blk.match(/data-lazy-src="([^"]+)"/i) || [])[1] || "";
    if (!pic) pic = (blk.match(/data-wpsrc="([^"]+)"/i) || [])[1] || "";
    pic = pic.replace(/https?:\/\/i\d\.wp\.com\/img(\d+)\.pixhost\.to\//i, "https://pics.pornfhd.com/s/img$1/");
    if (!pic) {
      var th = (blk.match(/data-thumbs='([^']+)'/i) || [])[1] || "";
      if (th) pic = th.split(",")[0].replace(/jp-\d+\.jpg/i, "pl.jpg");
    }
    if (!pic) {
      var im = blk.match(/<img[^>]+src="(https:[^"]+)"/i);
      if (im) pic = im[1];
    }
    if (!pic) {
      var slug = (id.match(/\/video\/([a-z0-9\-]+)/i) || [])[1] || "";
      var code = slug.replace(/-(sub|decensored|indo|uncensored-leak|leaked|english-subbed|chinese-subbed)$/i, "").replace(/-/g, "");
      if (/^[a-z]+\d+$/i.test(code)) pic = "https://pics.dmm.co.jp/digital/video/" + code.toLowerCase() + "/" + code.toLowerCase() + "pl.jpg";
    }
    var dur = (blk.match(/class="duration"[^>]*>(?:<i[^>]*><\/i>)?\s*([^<]+)</i) || [])[1] || "";
    seen[id] = true;
    var title = clean(hm[2]);
    list.push({ id: id, type: "url", title: title, posterPath: absUrl(pic), coverUrl: absUrl(pic), backdropPath: absUrl(pic),
      description: clean(dur), link: id, mediaType: "movie" });
  }
  return list;
}
function parseNav(html) {
  var cats = [];
  var seen = {};
  var re = /href="(https:\/\/www\.bestjavporn\.com\/zh\/(?:v\d+\/)?category\/[^"]+)"[^>]*>([^<]{1,24})</gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var url = m[1];
    var name = clean(m[2]);
    if (!name || seen[url]) continue;
    seen[url] = true;
    var path = url.replace(/^https?:\/\/[^/]+\/zh\/(?:v\d+\/)?category\//, "").replace(/\/$/, "");
    cats.push({ url: url, name: name, path: path });
  }
  return cats;
}
var navCache = null;
async function navUrlFor(path) {
  if (navCache && Date.now() - navCache.ts < 600000) {
    var hit = navCache.data[path];
    if (hit) return hit;
  }
  var cats = (await fetchParsed(ZH + "/", parseNav)) || [];
  var map = {};
  for (var i = 0; i < cats.length; i++) map[cats[i].path] = cats[i].url;
  navCache = { ts: Date.now(), data: map };
  return map[path] || "";
}
var seenPages = {};
function dedupePages(key, page, items) {
  if (page === 1) seenPages[key] = {};
  var seen = seenPages[key] || {};
  var out = [];
  (items || []).forEach(function (it) { if (it && !seen[it.id]) { seen[it.id] = true; out.push(it); } });
  seenPages[key] = seen;
  return out;
}
async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  var p = page > 1 ? "page/" + page + "/" : "";
  var kind = t(params.kind || "latest");
  var url = "";
  if (kind === "cat") {
    var path = t(params.sub) || t(params.path);
    url = ZH + "/category/" + path + "/" + p;
    var items = await fetchParsed(url, parseCards);
    if (!items || !items.length) {
      var navUrl = await navUrlFor(path);
      if (navUrl) items = await fetchParsed(navUrl.replace(/\/?$/, "/") + p, parseCards);
    }
    return dedupePages("cat|" + path, page, items || []);
  }
  if (kind === "tag") {
    var tp = t(params.path);
    // 大屁股/美乳：FC2 标签与番号标签合并交错（FC2 保留、番号补上）
    if (tp === "butt" || tp === "beautiful-tits") {
      var pair = tp === "butt" ? ["butt", "big-ass"] : ["beautiful-tits", "beautiful-breasts"];
      var la = await fetchParsed(ZH + "/tag/" + pair[0] + "/" + p, parseCards) || [];
      var lb = await fetchParsed(ZH + "/tag/" + pair[1] + "/" + p, parseCards) || [];
      var seenM = {}, merged = [];
      for (var mi = 0; mi < Math.max(la.length, lb.length); mi++) {
        var cand = [la[mi], lb[mi]];
        for (var mj = 0; mj < 2; mj++) {
          var it = cand[mj];
          if (it && !seenM[it.id]) { seenM[it.id] = true; merged.push(it); }
        }
      }
      return dedupePages("tag|" + tp, page, merged);
    }
    url = ZH + "/tag/" + tp + "/" + p;
  }
  else if (kind === "pornstars") url = ZH + "/pornstar/" + t(params.star || STARS[0][1]) + "/" + p;
  else if (kind === "studios") url = ZH + "/studio/" + t(params.studio || STUDIOS[0][1]) + "/" + p;
  else if (kind === "mostviewed") {
    var first = await navUrlFor("censored");
    url = (first || ZH + "/category/censored/").replace(/\/?$/, "/") + "filter/most-viewed/" + p;
  } else if (kind === "latest") {
    // 2026-12-10：最新不再用首页 /zh/page/N/（首页是 4 个固定分区，翻页只轮换同一池子，
    // 实测 p1+p2+p4+p5 并集仅 63 条，p3 起只剩 1 条新内容）。改由 4 个真分类归档
    // （有码/无码/素人/无码破解，各 24 条/页、跨页 0 重叠）并行取当页、轮换交错+去重。
    var archSlugs = ["censored", "uncensored", "amateur", "decensored"];
    var parts = await Promise.all(archSlugs.map(function (s) {
      return fetchParsed(ZH + "/category/" + s + "/" + p, parseCards).catch(function () { return []; });
    }));
    var arrs = parts.map(function (x) { return x || []; });
    var seenL = {}, merged = [];
    var maxLen = 0;
    for (var ai = 0; ai < arrs.length; ai++) maxLen = Math.max(maxLen, arrs[ai].length);
    for (var ii = 0; ii < maxLen && merged.length < 48; ii++) {
      for (var aj = 0; aj < arrs.length; aj++) {
        var it = arrs[aj][ii];
        if (it && !seenL[it.id]) { seenL[it.id] = true; merged.push(it); }
        if (merged.length >= 48) break;
      }
    }
    return merged;
  } else url = ZH + "/" + p;
  var list = await fetchParsed(url, parseCards);
  return dedupePages(kind + "|" + t(params.path) + "|" + t(params.star) + "|" + t(params.studio) + "|" + t(params.sub), page, list || []);
}
async function search(params) {
  params = params || {};
  var kw = t(params.keyword);
  if (!kw) return [];
  var page = parseInt(params.page, 10) || 1;
  var url = ZH + "/" + (page > 1 ? "page/" + page + "/" : "") + "?s=" + encodeURIComponent(kw);
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
var B64CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64encodeStr(s) {
  var out = "";
  for (var i = 0; i < s.length; i += 3) {
    var a = s.charCodeAt(i) & 255;
    var b = i + 1 < s.length ? s.charCodeAt(i + 1) & 255 : 0;
    var c = i + 2 < s.length ? s.charCodeAt(i + 2) & 255 : 0;
    out += B64CH.charAt(a >> 2);
    out += B64CH.charAt(((a & 3) << 4) | (b >> 4));
    out += i + 1 < s.length ? B64CH.charAt(((b & 15) << 2) | (c >> 6)) : "=";
    out += i + 2 < s.length ? B64CH.charAt(c & 63) : "=";
  }
  return out;
}
function b64decodeBytes(s) {
  var bytes = [];
  var buf = 0, bits = 0;
  for (var i = 0; i < s.length; i++) {
    var ch = s.charAt(i);
    if (ch === "=") break;
    var v = B64CH.indexOf(ch);
    if (v < 0) continue;
    buf = (buf << 6) | v; bits += 6;
    if (bits >= 8) { bits -= 8; bytes.push((buf >> bits) & 255); }
  }
  return bytes;
}
function bytesToUtf8(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length;) {
    var b = bytes[i];
    if (b < 128) { out += String.fromCharCode(b); i++; }
    else if (b >= 194 && b < 224 && i + 1 < bytes.length) { out += String.fromCharCode(((b & 31) << 6) | (bytes[i + 1] & 63)); i += 2; }
    else if (b >= 224 && b < 240 && i + 2 < bytes.length) { out += String.fromCharCode(((b & 15) << 12) | ((bytes[i + 1] & 63) << 6) | (bytes[i + 2] & 63)); i += 3; }
    else if (b >= 240 && i + 3 < bytes.length) {
      var cp = ((b & 7) << 18) | ((bytes[i + 1] & 63) << 12) | ((bytes[i + 2] & 63) << 6) | (bytes[i + 3] & 63);
      cp -= 65536;
      out += String.fromCharCode(55296 + (cp >> 10), 56320 + (cp & 1023));
      i += 4;
    } else i++;
  }
  return out;
}
function dex(postId, blk, ver) {
  var suffix = "_0x58fe15";
  if (ver === "1") suffix = "QxLUF1bgIAdeQX";
  else if (ver === "2") suffix = "SyntaxError";
  var key = b64encodeStr(String(postId) + suffix).split("").reverse().join("");
  var S = [];
  for (var i = 0; i < 256; i++) S[i] = i;
  var j = 0;
  for (var i2 = 0; i2 < 256; i2++) { j = (j + S[i2] + key.charCodeAt(i2 % key.length)) % 256; var tmp = S[i2]; S[i2] = S[j]; S[j] = tmp; }
  var c = b64decodeBytes(blk);
  var a = 0; var b = 0; var outBytes = [];
  for (var n = 0; n < c.length; n++) {
    a = (a + 1) % 256; b = (b + S[a]) % 256;
    var tmp2 = S[a]; S[a] = S[b]; S[b] = tmp2;
    outBytes.push(c[n] ^ S[(S[a] + S[b]) % 256]);
  }
  var inner = bytesToUtf8(outBytes);
  var dec = b64decodeBytes(inner);
  var s = "";
  for (var k = 0; k < dec.length; k++) s += String.fromCharCode(dec[k]);
  return s;
}
async function fetchBlack(blackUrl, referer) {
  var legs = [
    function () { return fetchOnce(blackUrl, referer); },
    function () { return fetchOnce(DFETCH + encodeURIComponent(blackUrl), ""); },
    function () { return fetchOnce("https://r.jina.ai/" + blackUrl, "", true); }
  ];
  for (var i = 0; i < legs.length; i++) {
    var html = "";
    try { html = await legs[i](); } catch (e) { html = ""; }
    if (html && html.indexOf("Ban") < 0 && (html.indexOf("m3u8") >= 0 || html.indexOf(".mp4") >= 0 || html.indexOf("video") >= 0)) return html;
  }
  return "";
}
function parseStream(html) {
  var lines = [];
  var m3u8s = [];
  var re = /https?:\\?\/\\?\/[^\s"'<>]+\.m3u8[^\s"'<>]*/gi;
  var m;
  while ((m = re.exec(html)) !== null) m3u8s.push(m[0].replace(/\\\//g, "/"));
  var seen = {};
  for (var i = 0; i < m3u8s.length; i++) {
    if (seen[m3u8s[i]]) continue;
    seen[m3u8s[i]] = true;
    var h = (m3u8s[i].match(/(\d{3,4})p/i) || [])[1];
    lines.push({ label: h ? h + "p" : "HLS", url: m3u8s[i] });
  }
  if (!lines.length) {
    var mp4 = (html.match(/https?:\\?\/\\?\/[^\s"'<>]+\.mp4[^\s"'<>]*/i) || [])[0];
    if (mp4) lines.push({ label: "MP4", url: mp4.replace(/\\\//g, "/") });
  }
  return lines;
}
async function masterVariantLines(master) {
  var lines = [];
  try {
    var mt = await fetchOnce(master, SITE + "/");
    if (!mt || mt.indexOf("#EXTM3U") < 0) return lines;
    var ml = mt.split("\n");
    var vars = [];
    for (var i = 0; i < ml.length; i++) {
      var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
      var nl = t(ml[i + 1] || "");
      if (nl && nl.charAt(0) !== "#") {
        var vu = nl.indexOf("http") === 0 ? nl : master.slice(0, master.lastIndexOf("/") + 1) + nl;
        vars.push({ h: mm ? parseInt(mm[2], 10) : 0, url: vu });
      }
    }
    var hi = vars.filter(function (v) { return v.h >= 720; });
    var use = hi.length ? hi : vars.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
    use.sort(function (a, b) { return b.h - a.h; });
    for (var j = 0; j < use.length; j++) lines.push({ label: use[j].h ? use[j].h + "p" : "HLS", url: use[j].url });
    if (!lines.length) lines.push({ label: "HLS", url: master });
  } catch (e) { /* 主单探活失败 */ }
  return lines;
}
async function sessEmbedFast(u, line) {
  try {
    var txt = await fetchOnce(SESS_URL + "?u=" + encodeURIComponent(u) + "&line=" + encodeURIComponent(line), "");
    var j = JSON.parse(txt);
    if (j && j.ok && j.embed) return j.embed;
  } catch (e) { /* 落空 */ }
  return "";
}
function codeVariants(code) {
  var c = String(code || "").toLowerCase();
  if (!c) return [];
  var out = [c];
  if (!/-rm$/.test(c)) out.push(c + "-rm");
  return out;
}
async function crossLines(code, durl) {
  var variants = codeVariants(code);
  if (!variants.length) return [];
  var details = [];
  var vi;
  for (vi = 0; vi < variants.length; vi++) details.push("https://javct.net/v/" + variants[vi]);
  for (vi = 0; vi < variants.length; vi++) details.push("https://javplayer.org/v/" + variants[vi]);
  for (vi = 0; vi < variants.length; vi++) details.push("https://pubjav.com/play/" + variants[vi]);
  var embeds = (await Promise.all(details.map(function (du) { return sessEmbedFast(du, "F4"); }))).filter(Boolean);
  var seenE = {};
  embeds = embeds.filter(function (e) { if (seenE[e]) return false; seenE[e] = true; return true; });
  var lines = [];
  for (var ei = 0; ei < embeds.slice(0, 2).length; ei++) {
    var wu = F4_WORKER + "/f4?u=" + encodeURIComponent(embeds[ei]) + "&r=" + encodeURIComponent(durl);
    try {
      var mt = await fetchOnce(wu, "");
      if (!mt || mt.indexOf("#EXTM3U") < 0) continue;
      var ml = mt.split("\n");
      var vars = [];
      for (var i = 0; i < ml.length; i++) {
        var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
        var nl = t(ml[i + 1] || "");
        if (nl && nl.charAt(0) !== "#") {
          var vu = nl.indexOf("http") === 0 ? nl : wu.slice(0, wu.lastIndexOf("/") + 1) + nl;
          vars.push({ h: mm ? parseInt(mm[2], 10) : 0, url: vu });
        }
      }
      if (vars.length) {
        var hi = vars.filter(function (v) { return v.h >= 720; });
        var use = hi.length ? hi : vars.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
        use.sort(function (a, b) { return b.h - a.h; });
        for (var j = 0; j < use.length; j++) lines.push({ label: use[j].h ? use[j].h + "p" : "HLS", url: use[j].url });
      } else lines.push({ label: "HLS", url: wu });
      if (lines.length) break;
    } catch (e) { /* 下一嵌页 */ }
  }
  return lines;
}
var mintCache = {};
async function resolveDetail(durl) {
  var hit = mintCache[durl];
  if (hit && Date.now() - hit.ts < 120000) return hit.out;
  var html = await fetchParsed(durl, function (h) { return h.indexOf("data-blk") >= 0 ? h : null; });
  if (!html) return null;
  var title = clean(((html.match(/og:title" content="([^"]+)"/i) || [])[1] || (html.match(/<title>([^<]+)/i) || [])[1] || "BestJavPorn"));
  var pic = absUrl((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var postId = (html.match(/postid-(\d+)/) || html.match(/"post-(\d+)"/) || [])[1] || "";
  var blk = (html.match(/data-blk="([^"]+)"/) || [])[1] || "";
  var ver = (html.match(/data-ver="([^"]+)"/) || [])[1] || "";
  var lines = [];
  var blackUrl = "";
  if (postId && blk) {
    try { blackUrl = dex(postId, blk, ver); } catch (e) { blackUrl = ""; }
  }
  if (blackUrl && /^https?:\/\//.test(blackUrl)) {
    var black = await fetchBlack(blackUrl, durl);
    if (black) {
      var raw = parseStream(black);
      for (var ri = 0; ri < raw.length; ri++) {
        if (/\.m3u8/.test(raw[ri].url)) {
          var ml2 = await masterVariantLines(raw[ri].url);
          if (ml2.length) { lines = ml2; break; }
          lines.push(raw[ri]);
        } else lines.push(raw[ri]);
      }
    }
  }
  var codeM = (title + " " + durl).match(/([A-Za-z]{2,6})[-_ ]?(\d{2,5})/);
  var code = codeM ? (codeM[1] + "-" + codeM[2]).toLowerCase() : "";
  var xl = code ? await crossLines(code, durl) : [];
  if (xl.length) lines = xl.concat(lines);
  var genreItems = [];
  var gseen = {};
  var navCats = parseNav(html);
  for (var gi = 0; gi < navCats.length; gi++) {
    if (gseen[navCats[gi].path]) continue;
    gseen[navCats[gi].path] = true;
    genreItems.push({ id: navCats[gi].url, title: navCats[gi].name, link: navCats[gi].url });
  }
  var peoples = [];
  var pseen = {};
  var pre = /<a[^>]+href="(https:\/\/www\.bestjavporn\.com\/zh\/(?:v\d+\/)?pornstar\/([^"/]+)\/)"[^>]*>([^<]{0,40})/gi;
  var pm;
  while ((pm = pre.exec(html)) !== null) {
    if (pseen[pm[2]]) continue;
    pseen[pm[2]] = true;
    var pname = clean(pm[3]) || pm[2].replace(/-/g, " ");
    peoples.push({ id: pm[1], title: pname, name: pname, link: pm[1], role: "演员" });
  }
  var related = parseCards(html).filter(function (it) { return it.id !== durl; }).slice(0, 12);
  var out = { title: title, pic: pic, lines: lines, genreItems: genreItems, peoples: peoples, related: related };
  mintCache[durl] = { ts: Date.now(), out: out };
  return out;
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var info = await resolveDetail(durl);
  if (!info) {
    return { id: durl, type: "detail", title: "BestJavPorn", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var episodes = info.lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": SITE + "/" } };
  });
  var ret = { id: durl, type: "detail", title: info.title, posterPath: info.pic, coverUrl: info.pic, backdropPath: info.pic,
    description: info.title, link: durl, mediaType: "movie", episodeItems: episodes };
  if (info.pic) ret.backdropPaths = [info.pic];
  if (info.genreItems.length) ret.genreItems = info.genreItems;
  if (info.peoples.length) ret.peoples = info.peoples;
  if (info.related.length) ret.relatedItems = info.related;
  return ret;
}
function subExtractCode(text) {
  var s = String(text || "");
  var m = s.match(/\b([A-Za-z]{2,6})[-_ ]?(\d{2,5})\b/);
  return m ? (m[1] + "-" + m[2]) : "";
}
async function loadResource(params) {
  try {
    var rawLink = String((params && (params.link || params.id || params.url)) || "");
    if (!rawLink && params && params.item) rawLink = String(params.item.link || params.item.id || "");
    var atIdx = rawLink.indexOf("@@");
    if (atIdx > 0) {
      var durl0 = rawLink.slice(0, atIdx);
      var wantLab = rawLink.slice(atIdx + 2);
      delete mintCache[durl0];
      var dd0 = await loadDetail(durl0);
      var eps0 = (dd0 && dd0.episodeItems) || [];
      var out0 = [];
      for (var ei = 0; ei < eps0.length; ei++) {
        if (eps0[ei].title === wantLab) out0.push(eps0[ei]);
      }
      return out0.length ? out0 : eps0;
    }
    var fields = [params && params.title, params && params.seriesName, params && params.description, params && params.name, rawLink];
    var code = "";
    for (var fi = 0; fi < fields.length; fi++) { code = subExtractCode(String(fields[fi] || "")); if (code) break; }
    if (!code) {
      var dd = await loadDetail(rawLink);
      return (dd && dd.episodeItems) || [];
    }
    var hits = await search({ keyword: code, page: 1 });
    var normCode = code.toLowerCase().replace(/[-_]/g, "");
    var target = "";
    for (var h = 0; h < (hits || []).length; h++) {
      var it = hits[h] || {};
      var lk = String(it.link || it.id || "");
      if (!lk) continue;
      var cc = subExtractCode(String(it.title || "")).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
    }
    if (!target) return [];
    var dd2 = await loadDetail(target);
    var rows = [];
    var eps = (dd2 && dd2.episodeItems) || [];
    for (var i = 0; i < eps.length; i++) {
      var e = eps[i] || {};
      if (e.videoUrl) rows.push({ name: String(e.title || "播放"), url: e.videoUrl, playerType: e.playerType || "system", customHeaders: e.customHeaders });
    }
    return rows;
  } catch (e) { return []; }
}
