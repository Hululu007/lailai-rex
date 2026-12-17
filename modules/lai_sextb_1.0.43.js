// v1.0.43（2026-12-18）：猫源 SexTB 真机定版后照猫源推 REX、去诊断。照猫源定版三修：1 av 只认当前会话现抽名单、永不跨会话复用（popup.js 带每会话哈希，旧名单恒 E_ADBLOCK，大退重进病根）；2 E_ADBLOCK 清 av 缓存换新会话现抽重试一次；3 同片同线 ajax 在途共用一趟。广告脚本封顶 2.5s+重试 2s（照猫源五版）；详情 ajax 预算 20s→10s 防超 App 时限整页丢弃；详情描述去诊断。
// v1.0.37（2026-12-15）：删网页嗅探/app 兜底行，只回真实播放行；详情补团队/演员/导演/分类小卡片/剧照/相似作品（站方 infomation+gallery+演员页），详情不再逐线预 ajax 烧令牌，点播现铸；Cookie 只带会话 cookie、无会话 cookie 时不发 Cookie 头让 App 共享 jar 生效，E_SID 时去 Cookie 重试；深探分片以状态码+长度判定（Widget.http 二进制回包形状不定，旧版恒未验通致逐线全试超时）。
WidgetMetadata = {
  id: "lai_sextb",
  title: "SexTB",
  description: "SexTB：最新/LTX/无码流出/减码/大屁股/巨尻/巨乳/演员+其余分类，站内全部线路解析（SW/F4/FL/DD/ST等），点哪条先试哪条、死线自动落下一条，深探分片验通才播",
  author: "lai",
  version: "1.0.43",
  requiredVersion: "0.0.1",
  site: "https://sextb.xyz",
  detailCacheDuration: 180,
  modules: [
    {
      title: "搜索",
      functionName: "search",
      cacheDuration: 60,
      params: [
        { name: "keyword", title: "关键词", type: "input", value: "" },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "latest" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "LTX", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "ltx" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码流出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "uncensored-leaked" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "减码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "reducing-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "big-asses" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨尻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "huge-butt" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "big-tits" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    {
      title: "演员", functionName: "loadList", cacheDuration: 180,
      params: [
        { name: "path", title: "分类", type: "constant", value: "actress" },
        { name: "actress", title: "女优", type: "enumeration", value: "ai-sayama", enumOptions: [
            { title: "Ai Sayama", value: "ai-sayama" },
            { title: "Aika", value: "aika" },
            { title: "Airi", value: "airi" },
            { title: "Aka Asuka", value: "qhcvgnp21" },
            { title: "Akari", value: "akari" },
            { title: "Aki", value: "aki" },
            { title: "Aoi", value: "aoi" },
            { title: "Aya", value: "aya" },
            { title: "Ayaka", value: "ayaka" },
            { title: "Hana", value: "hana" },
            { title: "Hana Haruna", value: "hana-haruna" },
            { title: "Haru", value: "haru" },
            { title: "HIKARI", value: "hikari" },
            { title: "Hikaru", value: "hikaru" },
            { title: "Hikaru Nagi", value: "hikaru-nagi" },
            { title: "Him", value: "him" },
            { title: "HIMARI", value: "himari" },
            { title: "Hina", value: "hina" },
            { title: "Hitomi", value: "hitomi-hitomi-tanaka" },
            { title: "Ichika", value: "ichika" },
            { title: "Julia", value: "julia" },
            { title: "Kaho", value: "kaho" },
            { title: "Kana", value: "kana" },
            { title: "Kanako Ioka", value: "kanako-ioka" },
            { title: "Kanna", value: "kanna" },
            { title: "Kanna Seto", value: "kanna-seto" },
            { title: "Karen", value: "karen" },
            { title: "Mai", value: "mai" },
            { title: "Maki", value: "maki" },
            { title: "Mako", value: "mako" },
            { title: "Mako Oda", value: "mako-oda" },
            { title: "Mari", value: "mari" },
            { title: "Maria", value: "maria" },
            { title: "Marina", value: "marina" },
            { title: "Meari Tachibana", value: "kn257tc95" },
            { title: "Meguri", value: "meguri" },
            { title: "Mei", value: "mei" },
            { title: "Mia", value: "mia" },
            { title: "Mina", value: "mina" },
            { title: "Mina Kitano", value: "mina-kitano" },
            { title: "Minami", value: "minami" },
            { title: "MINAMO", value: "minamo" },
            { title: "Mio", value: "mio" },
            { title: "Miru", value: "miru" },
            { title: "Miu", value: "miu" },
            { title: "Miu Shiromine", value: "miu-shiromine" },
            { title: "Miyu", value: "miyu" },
            { title: "Momo", value: "momo" },
            { title: "Momoka", value: "momoka" },
            { title: "Nagi", value: "nagi" },
            { title: "Nana", value: "nana" },
            { title: "Nanami", value: "nanami" },
            { title: "Nao", value: "nao" },
            { title: "Nao Jinguji", value: "nao-jinguji" },
            { title: "Nene", value: "nene" },
            { title: "Rara Anzai", value: "rara-anzai" },
            { title: "Rei", value: "rei" },
            { title: "Rei Kamiki", value: "rei-kamiki" },
            { title: "Rei Kimura", value: "rei-kimura" },
            { title: "Reiko", value: "reiko" },
            { title: "Ren", value: "ren--ran" },
            { title: "Rena", value: "rena" },
            { title: "Rin", value: "rin" },
            { title: "Rio", value: "rio" },
            { title: "Riri", value: "riri" },
            { title: "Ririko", value: "ririko" },
            { title: "Saeko Matsushita", value: "saeko-matsushita" },
            { title: "Saika Kawakita", value: "saika-kawakita" },
            { title: "Saki", value: "saki" },
            { title: "Sakura", value: "sakura" },
            { title: "Sayuri", value: "sayuri" },
            { title: "Sayuri Hayama", value: "sayuri-hayama" },
            { title: "Shiori", value: "shiori" },
            { title: "Sora", value: "sora" },
            { title: "Suzu", value: "suzu" },
            { title: "Tina", value: "tina" },
            { title: "Tsukasa Aoi", value: "tsukasa-aoi" },
            { title: "Yua", value: "yua" },
            { title: "Yua Mikami", value: "yua-mikami" },
            { title: "YUI", value: "yui" },
            { title: "Yui Hatano", value: "yui-hatano" },
            { title: "Yuka", value: "yuka" },
            { title: "Yuki", value: "yuki" },
            { title: "Yumi", value: "yumi" },
            { title: "Yumi Kazama", value: "yumi-kazama" },
            { title: "Yuna", value: "yuna" },
            { title: "Yuri", value: "yuri" },
            { title: "Yuri Oshikawa", value: "yuri-oshikawa" },
            { title: "Yuu", value: "yuu" }
        ] },
        { name: "page", title: "页码", type: "page", value: "1" }
      ]
    },
    { title: "有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "censored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "无码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "uncensored" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "素人", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "amateur" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "subtitle" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "英字幕", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "english-subtitle" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "数码有码", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "digital-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "低马赛克", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "minimal-mosaic" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "肛交", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "anal" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "AV偶像", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "av-idol" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "美少女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "beautiful-girl" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "美鲍", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "beautiful-pussy" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "口交", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "blowjob" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "捆绑", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "bondage" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "口爆", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "bukkake" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "cheating-wife" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "Cosplay", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "cosplay" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中出", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "creampie" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "射精", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "cumshot" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "深喉", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "deep-throat" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "后入", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "doggy-style" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "剧情", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "drama" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "颜射", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "facials" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "FC2", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "fc2" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "精选女优", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "featured-actress" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "蕾丝", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "lesbian" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "女仆", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "maid" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "按摩", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "massage" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "成熟女性", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "mature-woman" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "熟女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "milf" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "护士", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "nurse" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "OL", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "office-lady" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "学生", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "school-girl" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "潮吹", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "squirting" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "少女", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "teen" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "3P4P", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "threesome" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "偷拍", functionName: "loadList", cacheDuration: 180, params: [ { name: "path", title: "分类", type: "constant", value: "voyeur" }, { name: "page", title: "页码", type: "page", value: "1" } ] },
    {
      id: "loadResource",
      title: "SexTB播放源",
      description: "点播所选线路：按线路名出真实播放流（F4/SW/PM/FL/DD…），死线自动落下一条，无网页嗅探行",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
    }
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

var HOSTS = ["https://sextb.xyz", "https://sextb.cc", "https://sextb.net"]; // 照猫源：.xyz 直连，.cc/.net 验证墙只作兜底
var SITE = HOSTS[0];
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";
var REFERER = SITE + "/";
// SexTB 专用 HLS 代理 Worker（用户已部署，沿用蜘蛛写死地址）
var SEXTB_WORKER = "https://sextb-hls.li768435813.workers.dev";

// 核心分类（与蜘蛛 CATS 一致；2026-12-04 v1.0.30 按用户令重排 + 全量分类）
// 顺序：最新 / LTX / 无码流出 / 减码 / 大屁股 / 巨乳 / 演员（枚举筛选卡片）/ 其余全部分类
// slug 以 2026-12-04 首页源码为准（big-tits/creampie/reducing-mosaic 三处已换新 slug）
var CATS = [
  { type_id: "latest", type_name: "最新" },
  { type_id: "ltx", type_name: "LTX", slug: "ltx-encode-s69gd8nr" },
  { type_id: "uncensored-leaked", type_name: "无码流出", slug: "uncensored-leaked-8iodxgmu" },
  { type_id: "reducing-mosaic", type_name: "减码", slug: "reducing-mosaic-jq0v0jfe" },
  { type_id: "big-asses", type_name: "大屁股", slug: "big-asses-5wu4ywmm" },
  { type_id: "huge-butt", type_name: "巨尻" },
  { type_id: "big-tits", type_name: "巨乳", slug: "big-tits-31o5h91z" },
  { type_id: "actress", type_name: "演员" },
  { type_id: "censored", type_name: "有码", slug: "censored" },
  { type_id: "uncensored", type_name: "无码", slug: "uncensored-dc02d84q" },
  { type_id: "amateur", type_name: "素人", slug: "amateur-9yvovjqr" },
  { type_id: "subtitle", type_name: "中文字幕", slug: "subtitle" },
  { type_id: "english-subtitle", type_name: "英字幕", slug: "english-subtitle-8rpwhwew" },
  { type_id: "digital-mosaic", type_name: "数码有码", slug: "digital-mosaic-merf7vyh" },
  { type_id: "minimal-mosaic", type_name: "低马赛克", slug: "minimal-mosaic-csskw5dg" },
  { type_id: "anal", type_name: "肛交", slug: "anal-i110qb2f" },
  { type_id: "av-idol", type_name: "AV偶像", slug: "av-idol-iehlutfv" },
  { type_id: "beautiful-girl", type_name: "美少女", slug: "beautiful-girl-gfj6q48a" },
  { type_id: "beautiful-pussy", type_name: "美鲍", slug: "beautiful-pussy-8f77qp0x" },
  { type_id: "blowjob", type_name: "口交", slug: "blowjob-6w43evzo" },
  { type_id: "bondage", type_name: "捆绑", slug: "bondage-wywuaggb" },
  { type_id: "bukkake", type_name: "口爆", slug: "bukkake-x1shvx5k" },
  { type_id: "cheating-wife", type_name: "人妻", slug: "cheating-wife-5t8dbpw4" },
  { type_id: "cosplay", type_name: "Cosplay", slug: "cosplay-d5rzeneh" },
  { type_id: "creampie", type_name: "中出", slug: "creampie-3zhce80d" },
  { type_id: "cumshot", type_name: "射精", slug: "cumshot-6tipk14z" },
  { type_id: "deep-throat", type_name: "深喉", slug: "deep-throat-mdtpchzx" },
  { type_id: "doggy-style", type_name: "后入", slug: "doggy-style-qvhstnax" },
  { type_id: "drama", type_name: "剧情", slug: "drama-77m63t0l" },
  { type_id: "facials", type_name: "颜射", slug: "facials-h095hk17" },
  { type_id: "fc2", type_name: "FC2", slug: "fc2" },
  { type_id: "featured-actress", type_name: "精选女优", slug: "featured-actress-voyryejw" },
  { type_id: "lesbian", type_name: "蕾丝", slug: "lesbian-9akyznh5" },
  { type_id: "maid", type_name: "女仆", slug: "maid-vkrzm0oo" },
  { type_id: "massage", type_name: "按摩", slug: "massage-0ypm730h" },
  { type_id: "mature-woman", type_name: "成熟女性", slug: "mature-woman-pj7rh291" },
  { type_id: "milf", type_name: "熟女", slug: "milf-k01m582n" },
  { type_id: "nurse", type_name: "护士", slug: "nurse-kor7sr6n" },
  { type_id: "office-lady", type_name: "OL", slug: "office-lady-pjv31x9c" },
  { type_id: "school-girl", type_name: "学生", slug: "school-girl-aze0q30d" },
  { type_id: "squirting", type_name: "潮吹", slug: "squirting-1t5r5wb9" },
  { type_id: "teen", type_name: "少女", slug: "teen-gk3kz0pk" },
  { type_id: "threesome", type_name: "3P4P", slug: "threesome--foursome-3r7836if" },
  { type_id: "voyeur", type_name: "偷拍", slug: "voyeur-9thq5fr5" }
];

// 女优枚举筛选（2026-12-04 v1.0.30：从用户发的首页源码提取，去重 89 位；名字型 slug 优先，hash 型兜底）
var ACTRESSES = [
  { n: "Ai Sayama", v: "ai-sayama" }, { n: "Aika", v: "aika" }, { n: "Airi", v: "airi" }, { n: "Aka Asuka", v: "qhcvgnp21" },
  { n: "Akari", v: "akari" }, { n: "Aki", v: "aki" }, { n: "Aoi", v: "aoi" }, { n: "Aya", v: "aya" },
  { n: "Ayaka", v: "ayaka" }, { n: "Hana", v: "hana" }, { n: "Hana Haruna", v: "hana-haruna" }, { n: "Haru", v: "haru" },
  { n: "HIKARI", v: "hikari" }, { n: "Hikaru", v: "hikaru" }, { n: "Hikaru Nagi", v: "hikaru-nagi" }, { n: "Him", v: "him" },
  { n: "HIMARI", v: "himari" }, { n: "Hina", v: "hina" }, { n: "Hitomi", v: "hitomi-hitomi-tanaka" }, { n: "Ichika", v: "ichika" },
  { n: "Julia", v: "julia" }, { n: "Kaho", v: "kaho" }, { n: "Kana", v: "kana" }, { n: "Kanako Ioka", v: "kanako-ioka" },
  { n: "Kanna", v: "kanna" }, { n: "Kanna Seto", v: "kanna-seto" }, { n: "Karen", v: "karen" }, { n: "Mai", v: "mai" },
  { n: "Maki", v: "maki" }, { n: "Mako", v: "mako" }, { n: "Mako Oda", v: "mako-oda" }, { n: "Mari", v: "mari" },
  { n: "Maria", v: "maria" }, { n: "Marina", v: "marina" }, { n: "Meari Tachibana", v: "kn257tc95" }, { n: "Meguri", v: "meguri" },
  { n: "Mei", v: "mei" }, { n: "Mia", v: "mia" }, { n: "Mina", v: "mina" }, { n: "Mina Kitano", v: "mina-kitano" },
  { n: "Minami", v: "minami" }, { n: "MINAMO", v: "minamo" }, { n: "Mio", v: "mio" }, { n: "Miru", v: "miru" },
  { n: "Miu", v: "miu" }, { n: "Miu Shiromine", v: "miu-shiromine" }, { n: "Miyu", v: "miyu" }, { n: "Momo", v: "momo" },
  { n: "Momoka", v: "momoka" }, { n: "Nagi", v: "nagi" }, { n: "Nana", v: "nana" }, { n: "Nanami", v: "nanami" },
  { n: "Nao", v: "nao" }, { n: "Nao Jinguji", v: "nao-jinguji" }, { n: "Nene", v: "nene" }, { n: "Rara Anzai", v: "rara-anzai" },
  { n: "Rei", v: "rei" }, { n: "Rei Kamiki", v: "rei-kamiki" }, { n: "Rei Kimura", v: "rei-kimura" }, { n: "Reiko", v: "reiko" },
  { n: "Ren", v: "ren--ran" }, { n: "Rena", v: "rena" }, { n: "Rin", v: "rin" }, { n: "Rio", v: "rio" },
  { n: "Riri", v: "riri" }, { n: "Ririko", v: "ririko" }, { n: "Saeko Matsushita", v: "saeko-matsushita" }, { n: "Saika Kawakita", v: "saika-kawakita" },
  { n: "Saki", v: "saki" }, { n: "Sakura", v: "sakura" }, { n: "Sayuri", v: "sayuri" }, { n: "Sayuri Hayama", v: "sayuri-hayama" },
  { n: "Shiori", v: "shiori" }, { n: "Sora", v: "sora" }, { n: "Suzu", v: "suzu" }, { n: "Tina", v: "tina" },
  { n: "Tsukasa Aoi", v: "tsukasa-aoi" }, { n: "Yua", v: "yua" }, { n: "Yua Mikami", v: "yua-mikami" }, { n: "YUI", v: "yui" },
  { n: "Yui Hatano", v: "yui-hatano" }, { n: "Yuka", v: "yuka" }, { n: "Yuki", v: "yuki" }, { n: "Yumi", v: "yumi" },
  { n: "Yumi Kazama", v: "yumi-kazama" }, { n: "Yuna", v: "yuna" }, { n: "Yuri", v: "yuri" }, { n: "Yuri Oshikawa", v: "yuri-oshikawa" },
  { n: "Yuu", v: "yuu" },
];

function t(v) {
  return String(v == null ? "" : v).trim();
}

function clean(s) {
  return t(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");
}

function fixUrl(u) {
  u = t(u);
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return SITE + u;
  if (/^https?:\/\//.test(u)) return u;
  return SITE + "/" + u;
}

function hostOf(u) {
  var m = String(u || "").match(/^https?:\/\/([^/]+)/i);
  return m ? m[1].toLowerCase() : "";
}

function originOf(u) {
  var m = String(u || "").match(/^(https?:\/\/[^/]+)/i);
  return m ? m[1] : "";
}

function codeOf(u) {
  var path = String(u || "").split("?")[0].split("#")[0];
  var parts = path.split("/").filter(function (x) { return x !== ""; });
  return parts.length ? parts[parts.length - 1] : "";
}

function pathOf(url) {
  var u = t(url);
  var m = u.match(/^https?:\/\/[^/]+(\/.*)$/i);
  if (m) return m[1];
  return u.charAt(0) === "/" ? u : "/" + u;
}

// 拦截/验证页判定（与蜘蛛 isBlockedPage 一致，只认拦截页特有文案）
function isBlockedPage(html) {
  if (!html || typeof html !== "string") return true;
  if (html.length < 500) return true;
  var head = html.slice(0, 3000);
  if (/Your request was blocked/i.test(head)) return true;
  if (/<title>[^<]*(Just a moment|Attention Required)/i.test(head)) return true;
  if (/Performing security verification/i.test(head)) return true;
  if (/Sorry, you have been blocked/i.test(head)) return true;
  return false;
}

function pageHeaders(referer, extra) {
  var h = {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.7",
    "Referer": referer || REFERER
  };
  if (extra) for (var k in extra) h[k] = extra[k];
  return h;
}

function sxResolveUrl(rel, base) {
  rel = String(rel || "").trim();
  if (!rel) return "";
  if (/^https?:\/\//i.test(rel)) return rel;
  var bm = String(base || "").match(/^(https?:\/\/[^/]+)(\/[^?#]*)?/i);
  if (!bm) return rel;
  if (rel.indexOf("//") === 0) return bm[1].split(":")[0] + ":" + rel;
  if (rel.charAt(0) === "/") return bm[1] + rel;
  var dir = (bm[2] || "/").replace(/[^/]*$/, "");
  return bm[1] + dir + rel;
}
async function rawGetText(url, headers) {
  // 2026-12-12 照猫源：每域名 10 秒、手动跟跳（Widget.http 不自动跟 301/302，
  // sextb 跳转时旧版拿到空体直接判失败，列表全灭）
  var cur = url;
  for (var hop = 0; hop < 4; hop++) {
    try {
      var res = await Widget.http.get(cur, { headers: headers, timeout: 10000 });
      var hh = (res && res.headers) || {};
      var loc = hh.location || hh.Location || "";
      if (res && res.status >= 300 && res.status < 400 && loc) { cur = sxResolveUrl(loc, cur); continue; }
      var body = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
      if (body && !isBlockedPage(body)) return body;
      return "";
    } catch (e) { return ""; }
  }
  return "";
}

// jina reader 兜底（直连全失败时用，与蜘蛛 fetchViaJina 一致）
async function fetchViaJina(host, path) {
  var jinaUrl = "https://r.jina.ai/" + host + path;
  try {
    // 照猫源：jina 40 秒、失败重试一次（10 秒在手机上常超时，列表兜底全灭）
    for (var ja = 0; ja < 2; ja++) {
      var res = await Widget.http.get(jinaUrl, { headers: { "User-Agent": UA, "x-respond-with": "html" }, timeout: 40000 });
      var body = res && res.data != null ? String(res.data) : "";
      if (body && !isBlockedPage(body) && (body.indexOf("tray-item") >= 0 || body.length > 5000)) return body;
    }
  } catch (e) { /* 失败返回空 */ }
  return "";
}

// 多域名 failover 取本站页面：.cc/.net 直连，全失败再逐个走 jina
async function getHtml(url, extraHeaders) {
  var host = hostOf(url);
  if (!/sextb\.(net|cc|xyz)$/.test(host)) {
    // 非本站 URL（embed 页等）直接原地址请求，不做拦截页判定
    try {
      var res = await Widget.http.get(url, { headers: pageHeaders(host ? "https://" + host + "/" : REFERER, extraHeaders) });
      var body = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
      return body || "";
    } catch (e) { return ""; }
  }
  var path = pathOf(url);
  var order = [];
  var first = "https://" + host;
  if (HOSTS.indexOf(first) >= 0) order.push(first);
  for (var i = 0; i < HOSTS.length; i++) if (order.indexOf(HOSTS[i]) < 0) order.push(HOSTS[i]);
  for (var j = 0; j < order.length; j++) {
    var html = await rawGetText(order[j] + path, pageHeaders(order[j] + "/", extraHeaders));
    if (html) {
      return html;
    }
  }
  for (var k = 0; k < order.length; k++) {
    var jh = await fetchViaJina(order[k], path);
    if (jh) {
      return jh;
    }
  }
  return "";
}

// ================= 列表 / 搜索 / 详情 =================

// 卡片解析（与蜘蛛 parseCards 一致）：div.tray-item > a[href="/{code}"]
// 封面取 data-src（src 是 default-cover 占位图），标题取 img alt，番号取 tray-item-code
var SX_CODE_CACHE = {};
function sxCacheCode(durl, code) {
  if (!durl || !code) return;
  SX_CODE_CACHE[durl] = String(code);
  var keys = Object.keys(SX_CODE_CACHE);
  if (keys.length > 3000) delete SX_CODE_CACHE[keys[0]];
}
function parseCards(html) {
  var out = [];
  var seen = {};
  var re = /<div class="tray-item(?:\s[^"]*)?">\s*<a\s[^>]*href="(?:https?:\/\/sextb\.(?:net|cc|xyz))?(\/[a-z0-9][a-z0-9\-]{3,40})"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var path = m[1];
    if (seen[path]) continue;
    seen[path] = true;
    var win = html.slice(m.index, m.index + 2500);
    var title = "";
    var altM = win.match(/<img[^>]+alt="([^"]+)"/);
    if (altM) title = clean(altM[1]);
    var pic = "";
    var dsM = win.match(/data-src="(https?:\/\/[^"]+)"/) || win.match(/data-src="(\/\/[^"]+)"/);
    if (dsM && dsM[1].indexOf("default-cover") < 0) pic = fixUrl(dsM[1]);
    if (!pic) {
      var srcM = win.match(/<img[^>]+src="(https?:\/\/[^"]+)"/) || win.match(/<img[^>]+src="(\/\/[^"]+)"/);
      if (srcM && srcM[1].indexOf("default-cover") < 0) pic = fixUrl(srcM[1]);
    }
    var code = "";
    var cdM = win.match(/tray-item-code">([^<]+)</);
    if (cdM) code = clean(cdM[1]);
    var link = fixUrl(path);
    if (code) sxCacheCode(link, code);
    out.push({
      id: link,
      type: "url",
      title: title || code || path.replace(/^\//, ""),
      posterPath: pic,
      coverUrl: pic,
      backdropPath: pic,
      link: link,
      description: code,
      mediaType: "movie"
    });
  }
  return out;
}

function catOf(tid) {
  for (var i = 0; i < CATS.length; i++) if (CATS[i].type_id === tid) return CATS[i];
  return CATS[0];
}

function catUrl(cat, page) {
  if (cat.type_id === "latest") {
    return page > 1 ? SITE + "/pg-" + page : SITE + "/";
  }
  var slug = cat.slug || cat.type_id;
  var base = slug.indexOf("/") >= 0 ? SITE + "/" + slug : SITE + "/genre/" + slug;
  return page > 1 ? base + "/pg-" + page : base;
}

// 巨尻分类（2026-12-06 用户令加在大屁股后）：站方 genre slug 带随机后缀，
// 现取 /genres 自动找（30 分钟缓存）；找不到时回诊断卡列候选。
var HB_CACHE = { slug: "", ts: 0, cands: [] };
async function resolveHugeButtSlug() {
  if (HB_CACHE.slug && Date.now() - HB_CACHE.ts < 30 * 60 * 1000) return HB_CACHE.slug;
  var html = "";
  try { html = await getHtml(SITE + "/genres"); } catch (e) { html = ""; }
  var found = [];
  var re = /<a[^>]*href="\/genre\/([a-z0-9-]+)"[^>]*>([^<]*)/gi;
  var m;
  while ((m = re.exec(html)) !== null) found.push([m[1], t(m[2])]);
  if (!found.length) {
    var re2 = /\/genre\/([a-z0-9-]+)/gi;
    while ((m = re2.exec(html)) !== null) found.push([m[1], ""]);
  }
  HB_CACHE.cands = [];
  for (var ci = 0; ci < found.length; ci++) {
    if (/butt|ass/i.test(found[ci][0]) || /butt|ass/i.test(found[ci][1])) HB_CACHE.cands.push(found[ci][0]);
  }
  var pick = null;
  for (var pi = 0; pi < found.length; pi++) { if (/huge butt|big butt|giant butt|huge ass/i.test(found[pi][1])) { pick = found[pi]; break; } }
  if (!pick) for (var pj = 0; pj < found.length; pj++) { if (/^(huge-butt|big-butt|giant-butt|huge-ass|big-ass)-/.test(found[pj][0])) { pick = found[pj]; break; } }
  HB_CACHE.slug = pick ? pick[0] : "";
  HB_CACHE.ts = Date.now();
  return HB_CACHE.slug;
}

async function loadList(params) {
  params = params || {};
  var page = parseInt(params.page, 10) || 1;
  // 照 MissAV REX 全覆盖派发：App 点 peoples/genreItems 调 loadList 传
  // peopleId/genreId 或 url/link/id（完整演员/分类地址）。旧版没接、默认回
  // 「最新」，所以点谁都是同样内容。接住后现取该演员/分类页即其全部作品。
  var taxKey = String(params.peopleId || params.people || params.actor || params.actorId ||
    params.genreId || params.genre || params.category ||
    params.url || params.link || params.href || params.value || params.id || "").trim();
  var taxM2 = taxKey.match(/\/(actress|director|genre|studio|label)\/([^/?#]+)/i);
  if (taxM2) {
    try {
      var taxUrl = SITE + "/" + taxM2[1].toLowerCase() + "/" + taxM2[2] + (page > 1 ? "/pg-" + page : "");
      var taxHtml2 = await getHtml(taxUrl);
      var taxList = taxHtml2 ? parseCards(taxHtml2) : [];
      return taxList.length ? taxList : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    } catch (e) {
      return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
    }
  }
  if ((params.peopleId || params.genreId) && taxKey && !/^https?:/i.test(taxKey)) {
    return search({ keyword: taxKey, page: page });
  }
  var tid = t(params.path || params.cat || "latest");
  try {
    if (tid === "huge-butt") {
      var hbSlug = await resolveHugeButtSlug();
      if (!hbSlug) return [{ id: "diag", type: "url", title: "巨尻地址没找到（截图发我）", description: "候选:" + (HB_CACHE.cands.join(",") || "无") }];
      var hbUrl = SITE + "/genre/" + hbSlug + (page > 1 ? "/pg-" + page : "");
      var hbHtml = await getHtml(hbUrl);
      if (!hbHtml) return [{ id: "err", type: "url", title: "载入失败（站点无响应或被拦截）" }];
      var hbList = parseCards(hbHtml);
      return hbList.length ? hbList : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    }
    if (tid === "actress") {
      // v1.0.30：演员分类——枚举筛女优（默认第一位），点女优看她的全部作品。
      var av = t(params.actress || params.model || "");
      var okAv = false;
      for (var ai = 0; ai < ACTRESSES.length; ai++) { if (ACTRESSES[ai].v === av) { okAv = true; break; } }
      if (!okAv) av = ACTRESSES[0].v;
      var aUrl = SITE + "/actress/" + av;
      if (page > 1) aUrl += "/pg-" + page;
      var aHtml = await getHtml(aUrl);
      if (!aHtml) return [{ id: "err", type: "url", title: "载入失败（站点无响应或被拦截）" }];
      var aList = parseCards(aHtml);
      return aList.length ? aList : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
    }
    if (tid === "latest") {
      // v1.0.31：最新可往下翻。第 1 页 = 站方首页全部卡片（去重 62 部）；
      // 第 2 页起 = 三大分类（有码/无码/素人）同页号并行取、交错去重，继续往下翻。
      // （首页本身无翻页，翻页只能靠分类页续；第 1 页与分类第 1 页内容有重叠，
      //  故第 2 页起直接取分类第 2 页，避免重复。与猫源 v20 一致。）
      if (page === 1) {
        var homeHtml = await getHtml(SITE + "/");
        if (!homeHtml) return [{ id: "err", type: "url", title: "载入失败（站点无响应或被拦截）" }];
        var homeList = parseCards(homeHtml);
        return homeList.length ? homeList : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
      }
      var latestCats = [catOf("censored"), catOf("uncensored"), catOf("amateur")];
      var htmls = await Promise.all(latestCats.map(function (c) { return getHtml(catUrl(c, page)).catch(function () { return ""; }); }));
      var per = htmls.map(function (h) { return h ? parseCards(h) : []; });
      var merged = [];
      var seenM = {};
      var maxLen = Math.max(per[0].length, per[1].length, per[2].length);
      for (var mi = 0; mi < maxLen; mi++) {
        for (var mj = 0; mj < per.length; mj++) {
          var it = per[mj][mi];
          if (it && it.id && !seenM[it.id]) { seenM[it.id] = true; merged.push(it); }
        }
      }
      return merged.length ? merged : [{ id: "empty", type: "url", title: "没有更多内容" }];
    }
    var html = await getHtml(catUrl(catOf(tid), page));
    if (!html) return [{ id: "err", type: "url", title: "载入失败（站点无响应或被拦截）" }];
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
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
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词搜索" }];
  var url = SITE + "/search/" + encodeURIComponent(wd);
  if (page > 1) url += "/pg-" + page;
  try {
    var html = await getHtml(url);
    if (!html) return [{ id: "err", type: "url", title: "搜索失败（站点无响应或被拦截）" }];
    var list = parseCards(html);
    return list.length ? list : [{ id: "empty", type: "url", title: "没有找到相关影片" }];
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

// 从详情页提取 filmId 和服务器（episode）列表
function extractPlayerInfo(html) {
  var filmId = "";
  var fm = html.match(/filmId\s*[:=]\s*["']?(\d+)/);
  if (fm) filmId = fm[1];
  var episodes = [];
  var re = /<button[^>]*class="[^"]*btn-player[^"]*"[^>]*>([\s\S]{0,200}?)<\/button>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var tag = m[0];
    var cm = tag.match(/class="([^"]*)"/i);
    if (cm && /\bvip\b/i.test(cm[1])) continue;
    var sm = tag.match(/data-source="(\d+)"/i);
    var dm = tag.match(/data-id="(\d+)"/i);
    if (!sm || !dm) continue;
    var nm = (clean(m[1]).match(/[A-Z0-9]{2,}/) || [])[0] || "";
    if (!nm || nm === "VIP") continue;
    episodes.push({ source: sm[1], episode: dm[1], name: nm });
  }
  return { filmId: filmId, episodes: episodes };
}

// ================= 线路分集 + 点播解析（v1.0.1） =================

// 线路 token：<详情页>@<线路真名>（如 https://sextb.cc/jur-914@SW）；
// 无后缀 = 默认链；"sniff:" 前缀 = 网页嗅探兜底。
function lineToken(durl, line) {
  return durl + "@" + line;
}

function parseLineToken(raw) {
  var s = t(raw);
  var m = s.match(/@([A-Za-z0-9]+)$/);
  if (m) return { durl: s.slice(0, -m[0].length), line: m[1].toUpperCase() };
  return { durl: s, line: "" };
}

// App 运行时常把卡片对象直接传给 loadDetail（chaturbate/24jav 同款）：
// 先摊平成字符串再用，String(对象) 会得 "[object Object]" 而断链。
function unwrapLink(x) {
  if (x == null) return "";
  if (typeof x === "string") return x;
  if (typeof x === "object") return String(x.link || x.id || x.url || x.href || "");
  return String(x);
}

// ---------- 设备侧 ajax（v1.0.6）：Worker /ajax 已死，见文件头 ----------
// Set-Cookie -> Cookie 头（只取真实 cookie 名值，剔 expires/path/domain 等属性；
// lai_javdo 同款写法，Widget.http 回传响应头时可用，取不到则回空串）。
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
      pairs.push(name + "=" + m[2]);
    }
    return pairs.join("; ");
  } catch (e) { return ""; }
}

// 直取详情页，同时拿 Cookie（与 pt 同会话；只走直连，jina 腿无 Cookie）
// 手动跟跳逐跳收 set-cookie 进 jar：自动跟跳只暴露末跳响应头，中间跳的
// 会话 cookie 会丢，pt 与会话对不上时 ajax 被站方拒（全线转圈）。
async function fetchDetailFull(durl) {
  var host = hostOf(durl);
  var order = [];
  if (host === "sextb.xyz") order.push("https://sextb.xyz");
  else {
    var first = "https://" + host;
    if (HOSTS.indexOf(first) >= 0) order.push(first);
    for (var i = 0; i < HOSTS.length; i++) if (order.indexOf(HOSTS[i]) < 0) order.push(HOSTS[i]);
  }
  var diags = [];
  for (var j = 0; j < order.length; j++) {
    var jar = {};
    var hd0 = pageHeaders(order[j] + "/", null);
    hd0["Sec-CH-UA"] = '"Google Chrome";v="128", "Chromium";v="128", "Not;A=Brand";v="24"';
    hd0["Sec-CH-UA-Mobile"] = "?0";
    hd0["Sec-CH-UA-Platform"] = '"Windows"';
    hd0["Upgrade-Insecure-Requests"] = "1";
    // 照猫源：不暖首页，.xyz 直取详情即下会话 cookie
    var cur = order[j] + pathOf(durl);
    var lastDiag = "EXC";
    for (var hop = 0; hop < 5; hop++) {
      var res = null;
      try {
        var hd = pageHeaders(order[j] + "/", null);
        hd["Sec-CH-UA"] = hd0["Sec-CH-UA"]; hd["Sec-CH-UA-Mobile"] = "?0"; hd["Sec-CH-UA-Platform"] = '"Windows"'; hd["Upgrade-Insecure-Requests"] = "1";
        var ck = jarToString(jar);
        if (ck) hd["Cookie"] = ck;
        res = await Widget.http.get(cur, { headers: hd, timeout: 6000 });
      } catch (e) { res = null; }
      if (!res) { lastDiag = "EXC"; break; }
      absorbCookies(jar, res.headers || {});
      var status = res.status != null ? res.status : (res.statusCode || 0);
      var hh = res.headers || {};
      var loc = hh.location || hh.Location || "";
      if (loc && status >= 300 && status < 400) {
        cur = /^https?:\/\//i.test(loc) ? loc : (order[j] + (loc.charAt(0) === "/" ? loc : "/" + loc));
        continue;
      }
      var body = res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
      lastDiag = status + ":" + body.length + (body && isBlockedPage(body) ? ":BLK" : "");
      if (status === 200 && body && !isBlockedPage(body)) { SX_DIR = order[j].replace("https://", "") + ":" + lastDiag; return { html: body, cookie: jarToString(jar), origin: order[j] }; }
      break;
    }
    diags.push(order[j].replace("https://", "") + ":" + lastDiag);
  }
  SX_DIR = diags.join(",");
  return { html: "", cookie: "", origin: "" };
}
function jarToString(jar) {
  var pairs = [];
  for (var k in jar) pairs.push(k + "=" + jar[k]);
  return pairs.join("; ");
}
function absorbCookies(jar, headers) {
  var c = cookieFromHeaders(headers);
  if (!c) return;
  var parts = c.split("; ");
  for (var i = 0; i < parts.length; i++) {
    var ix = parts[i].indexOf("=");
    if (ix > 0) jar[parts[i].slice(0, ix).trim()] = parts[i].slice(ix + 1).trim();
  }
}

var B64TAB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64ToBytes(b64) {
  var clean = String(b64 || "").replace(/[^A-Za-z0-9+/=]/g, "");
  while (clean.length % 4) clean += "=";
  var rev = {};
  var i;
  for (i = 0; i < B64TAB.length; i++) rev[B64TAB[i]] = i;
  var out = [];
  for (i = 0; i + 4 <= clean.length; i += 4) {
    var c0 = rev[clean[i]];
    var c1 = rev[clean[i + 1]];
    var c2 = clean[i + 2] === "=" ? 0 : rev[clean[i + 2]];
    var c3 = clean[i + 3] === "=" ? 0 : rev[clean[i + 3]];
    if (c0 == null || c1 == null || c2 == null || c3 == null) return null;
    out.push((c0 << 2) | (c1 >> 4));
    if (clean[i + 2] !== "=") out.push(((c1 & 15) << 4) | (c2 >> 2));
    if (clean[i + 3] !== "=") out.push(((c2 & 3) << 6) | c3);
  }
  return out;
}
// XOR 解密 player_enc（Worker xorDecryptPlayer 同款，纯字符串操作）
function xorDecryptPlayer(enc, key) {
  if (!enc || !key) return "";
  var bytes = b64ToBytes(enc);
  if (!bytes || !bytes.length) return "";
  var out = "";
  for (var i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i] ^ key.charCodeAt(i % key.length));
  return out;
}
function iframeSrc(playerHtml) {
  var html = String(playerHtml || "");
  var em = html.match(/<iframe[^>]+src="(https?:\/\/[^"]+)"/) || html.match(/<iframe[^>]+src="(\/\/[^"]+)"/);
  if (!em) return "";
  return em[1].indexOf("//") === 0 ? "https:" + em[1] : em[1];
}
function embedFromAjaxJson(j, pk) {
  if (!j || j.error) return "";
  if (j.player) return iframeSrc(j.player);
  if (j.player_enc && pk) return iframeSrc(xorDecryptPlayer(j.player_enc, pk));
  return "";
}

// 设备侧 POST /ajax/player（照猫源定版：带 ts/av，成功轮换 next_pt/next_pk）
var SX_STAGE = "";
var SX_DIR = "";
async function postAjaxPlayer(origin, filmId, episode, pt, pk, cookie, durl, av) {
  if (!Widget.http || typeof Widget.http.post !== "function") return { embed: "", next_pt: "", next_pk: "", error: "EXC" };
  var body = "episode=" + encodeURIComponent(episode) + "&filmId=" + encodeURIComponent(filmId) + "&pt=" + encodeURIComponent(pt) + "&ts=&av=" + encodeURIComponent(av || "[]");
  var headers = {
    "User-Agent": UA, "Referer": durl || (origin + "/"), "Origin": origin,
    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "Accept": "application/json, text/javascript, */*; q=0.01",
    "X-Requested-With": "XMLHttpRequest", "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.7",
    "Sec-CH-UA": '"Google Chrome";v="128", "Chromium";v="128", "Not;A=Brand";v="24"',
    "Sec-CH-UA-Mobile": "?0", "Sec-CH-UA-Platform": '"Windows"',
    "Sec-Fetch-Site": "same-origin", "Sec-Fetch-Mode": "cors", "Sec-Fetch-Dest": "empty"
  };
  if (cookie) headers["Cookie"] = cookie;
  try {
    var res = await Widget.http.post(origin + "/ajax/player", body, { headers: headers, timeout: 12000 });
    var raw = res && res.data != null ? (typeof res.data === "string" ? res.data : JSON.stringify(res.data)) : "";
    var j = null;
    try { j = raw ? JSON.parse(raw) : null; } catch (e) { j = null; }
    if (j && j.error) SX_STAGE = "AJAX_ERR:" + String(j.code || j.error).slice(0, 24);
    else if (res && res.status && res.status !== 200) SX_STAGE = "AJAX_HTTP:" + res.status;
    else if (!j) SX_STAGE = /just a moment|challenge-platform|cf_chl/i.test(raw) ? "AJAX_CF" : "AJAX_HTML:" + raw.length;
    var em = embedFromAjaxJson(j, pk);
    if (em) SX_STAGE = "EMBED_OK"; else if (j && !j.error) SX_STAGE = "NO_EMBED";
    return { embed: em || "", next_pt: (j && j.next_pt) || "", next_pk: (j && j.next_pk) || "", error: (j && (j.code || j.error)) || "" };
  } catch (e) { SX_STAGE = "AJAX_EXC:" + String((e && e.message) || e).slice(0, 24); }
  return { embed: "", next_pt: "", next_pk: "", error: "EXC" };
}

// 会话缓存：html/cookie/pt/pk/filmId/全部线路一次取齐，ajax 后轮换令牌
var SX_SESS_CACHE = {};
var SX_EMBED_CACHE = {};
function tokensOf(html) {
  var h = String(html || "");
  return { pt: (h.match(/__pt\s*[:=]\s*["']([0-9a-fA-F]{16,})["']/) || [])[1] || "",
           pk: (h.match(/__pk\s*[:=]\s*["']([0-9a-fA-F]{16,})["']/) || [])[1] || "" };
}
function adSrcsOf(html, origin) {
  var out = [];
  var re = /<script\b[^>]*>/gi; var m;
  var h = String(html || "");
  while ((m = re.exec(h)) !== null) {
    if (!/data-spots|data-spot|data-ad/i.test(m[0])) continue;
    var sm = m[0].match(/src="([^"]+)"/i);
    if (!sm) continue;
    var u = sxResolveUrl(sm[1], origin + "/");
    if (u && out.indexOf(u) < 0) out.push(u);
    if (out.length >= 10) break;
  }
  return out;
}
// 广告脚本全站同一套（实测 mfyd-130/dldss-580 四条 src 完全相同），每条
// 190-313KB。旧版每部详情 4 秒超时并行重取四条，手机上常缺一条，av 名单
// 不全被站方判广告拦截：没证明一天只放 2 部，正对上「只有两部出资源行」。
// 改：完整取到一次后全局缓存 30 分钟复用（浏览器里也是缓存命中）；取时
// 12 秒超时、缺的重试一次；不完整不缓存、下一条线再补取。
var SX_AV_CACHE = { av: "", ts: 0 };
async function ensureAv(sess) {
  var srcs = adSrcsOf(sess.html, sess.origin);
  function avMatches(avStr) {
    try { var old = JSON.parse(avStr); return old.length === srcs.length && old.every(function (u, i) { return u === srcs[i]; }); } catch (e) { return false; }
  }
  if (sess.av) { if (avMatches(sess.av)) return sess.av; sess.av = ""; }
  if (SX_AV_CACHE.av && Date.now() - SX_AV_CACHE.ts < 1800000) {
    if (avMatches(SX_AV_CACHE.av)) { sess.av = SX_AV_CACHE.av; return sess.av; }
    SX_AV_CACHE = { av: "", ts: 0 };
  }
  if (!srcs.length) return "[]";
  // 1.0.42 回退 1.0.41 的超时退步：12 秒×2 轮且不完整不写 sess.av，
  // 每条线都重取广告脚本，详情超 App 时限被丢弃（资源行+团队/分类/
  // 剧照/相似全没了，真机实证）。照猫源：5 秒并行、缺的补一次、
  // 结果无论完整与否都写 sess.av，本部只取一次；完整才进全局缓存。
  var gotMap = {};
  for (var round = 0; round < 2; round++) {
    var missing = srcs.filter(function (u) { return !gotMap[u]; });
    if (!missing.length) break;
    await Promise.all(missing.map(async function (u) {
      try {
        var r = await Widget.http.get(u, { headers: { "User-Agent": UA, "Referer": sess.origin + "/" }, timeout: round === 0 ? 2500 : 2000 });
        if (r && r.status && r.status < 400) gotMap[u] = 1;
      } catch (e) { /* 下一轮补取 */ }
    }));
  }
  var got = srcs.filter(function (u) { return gotMap[u]; });
  var av = JSON.stringify(got);
  sess.av = av;
  if (got.length === srcs.length) SX_AV_CACHE = { av: av, ts: Date.now() };
  return av;
}
async function getSession(durl, force) {
  var hit = SX_SESS_CACHE[durl];
  if (!force && hit && Date.now() - hit.ts < 600000 && hit.pt) return hit;
  var det = await fetchDetailFull(durl);
  if (!det.html) return null;
  var tk = tokensOf(det.html);
  var info = extractPlayerInfo(det.html);
  var sess = { html: det.html, cookie: det.cookie, origin: det.origin || "https://sextb.xyz",
    pt: tk.pt, pk: tk.pk, filmId: info.filmId, episodes: info.episodes, ts: Date.now(), av: "" };
  SX_SESS_CACHE[durl] = sess;
  var keys = Object.keys(SX_SESS_CACHE);
  if (keys.length > 50) delete SX_SESS_CACHE[keys[0]];
  return sess;
}
var SX_AJAX_LOCK = {};
var SX_AJAX_INFLIGHT = {};
function ajaxEmbed(durl, epName) {
  var key = durl + "@" + String(epName || "").toUpperCase();
  if (SX_AJAX_INFLIGHT[key]) return SX_AJAX_INFLIGHT[key];
  var work = (async function () {
    var prev = SX_AJAX_LOCK[durl] || Promise.resolve();
    var release;
    var mine = new Promise(function (r) { release = r; });
    SX_AJAX_LOCK[durl] = prev.then(function () { return mine; });
    await prev.catch(function () {});
    try { return await ajaxEmbedInner(durl, epName); } finally { release(); }
  })();
  SX_AJAX_INFLIGHT[key] = work;
  work.catch(function () {}).then(function () { if (SX_AJAX_INFLIGHT[key] === work) delete SX_AJAX_INFLIGHT[key]; });
  return work;
}
async function ajaxEmbedInner(durl, epName) {
  for (var round = 0; round < 2; round++) {
    var sess = await getSession(durl, round > 0);
    if (!sess || !sess.html) { SX_STAGE = "NO_HTML"; return ""; }
    if (!sess.pt) { SX_STAGE = "NO_PT"; return ""; }
    if (!sess.filmId) { SX_STAGE = "NO_FILM"; return ""; }
    if (!sess.episodes.length) { SX_STAGE = "NO_EP"; return ""; }
    var ep = null;
    if (epName && epName !== "0") {
      for (var i = 0; i < sess.episodes.length; i++)
        if (t(sess.episodes[i].name).toUpperCase() === String(epName).toUpperCase()) { ep = sess.episodes[i]; break; }
      if (!ep) return "";
    }
    if (!ep) ep = sess.episodes[0];
    var av = "[]";
    try { av = await ensureAv(sess); } catch (e) { av = "[]"; }
    var rot = await postAjaxPlayer(sess.origin, sess.filmId, ep.episode, sess.pt, sess.pk, sess.cookie, durl, av);
    if (!rot.embed && /E_SID/i.test(String(rot.error || "")) && sess.cookie) {
      var rot2 = await postAjaxPlayer(sess.origin, sess.filmId, ep.episode, sess.pt, sess.pk, "", durl, av);
      if (rot2.embed || rot2.next_pt) rot = rot2;
    }
    if (rot.next_pt) { sess.pt = rot.next_pt; if (rot.next_pk) sess.pk = rot.next_pk; sess.ts = Date.now(); }
    if (rot.embed) { SX_EMBED_CACHE[durl + "@" + ep.name] = { embed: rot.embed, ts: Date.now() }; return rot.embed; }
    if (/E_ADBLOCK/i.test(String(rot.error || "")) && round === 0) {
      SX_AV_CACHE = { av: "", ts: 0 }; delete SX_SESS_CACHE[durl]; continue;
    }
    if (!/E_TOK|E_SID|E_PT/i.test(String(rot.error || SX_STAGE))) return "";
    delete SX_SESS_CACHE[durl];
  }
  return "";
}
function lineNamesOf(sess) {
  var ORDER = { SW: 0, F4: 1, FL: 2, DD: 3, ST: 4, PP: 5, US: 6, PM: 7 };
  var seen = {}; var names = [];
  var eps = (sess && sess.episodes) || [];
  for (var i = 0; i < eps.length; i++) {
    var nm = t(eps[i].name).toUpperCase();
    if (!nm || seen[nm]) continue;
    seen[nm] = true; names.push(nm);
  }
  names.sort(function (a, b) {
    var pa = ORDER[a] != null ? ORDER[a] : 90, pb = ORDER[b] != null ? ORDER[b] : 90;
    return pa - pb;
  });
  return names;
}
function xyzUrl(u) {
  return String(u || "").replace("sextb.cc", "sextb.xyz").replace("sextb.net", "sextb.xyz");
}

// 主播单最高分辨率（只读实测值，没有就回 0，绝不编造）
function topResOf(text) {
  var top = 0;
  var re = /RESOLUTION=(\d+)x(\d+)/gi;
  var m;
  while ((m = re.exec(String(text || "")))) {
    var h = parseInt(m[2], 10) || 0;
    if (h > top) top = h;
  }
  return top;
}

// 深探播单：播单→最高变体→key→第二分片，验通才算 verified（照猫源）
function segLooksReal(data) {
  var str = data == null ? "" : String(data);
  if (str.length < 1000) return false;
  if (str.slice(4, 8) === "ftyp") return true;
  for (var off = 0; off + 376 < Math.min(str.length, 4096); off++) {
    if (str.charCodeAt(off) === 0x47 && str.charCodeAt(off + 188) === 0x47 && str.charCodeAt(off + 376) === 0x47) return true;
  }
  return str.charCodeAt(0) === 0x47;
}
async function probePlaylistDeep(plUrl, referer, cookie) {
  var hd = { "User-Agent": UA, "Referer": referer || "", "Accept": "*/*" };
  var eorg = originOf(referer || "");
  if (eorg) hd["Origin"] = eorg;
  if (cookie) hd["Cookie"] = cookie;
  async function getText(u) {
    try {
      var r = await Widget.http.get(u, { headers: hd, timeout: 8000 });
      var body = r && r.data != null ? String(r.data) : "";
      if (r && r.status === 200 && body.indexOf("#EXTM3U") >= 0) return { text: body, url: u };
    } catch (e) {}
    return null;
  }
  try {
    var cur = await getText(plUrl);
    if (!cur) return { verified: false, topH: 0 };
    var topH = topResOf(cur.text);
    if (cur.text.indexOf("#EXT-X-STREAM-INF") >= 0) {
      var vars = []; var lines = cur.text.split("\n");
      for (var i = 0; i < lines.length; i++) {
        if (lines[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
        var bw = parseInt((lines[i].match(/BANDWIDTH=(\d+)/) || [])[1] || "0", 10);
        var nxt = t(lines[i + 1] || "");
        if (nxt && nxt.charAt(0) !== "#") vars.push({ bw: bw, u: nxt });
      }
      vars.sort(function (a, b) { return b.bw - a.bw; });
      if (!vars.length) return { verified: false, topH: topH };
      cur = await getText(resolveAbs(vars[0].u, cur.url));
      if (!cur) return { verified: false, topH: topH };
    }
    var kre = /URI="([^"]+)"/g; var km;
    while ((km = kre.exec(cur.text)) !== null) {
      try {
        var kr = await Widget.http.get(resolveAbs(km[1], cur.url), { headers: hd, timeout: 6000 });
        var kd = kr && kr.data != null ? String(kr.data) : "";
        if (!kr || (kr.status !== 200 && kr.status !== 206) || !kd.length) return { verified: false, topH: topH };
      } catch (e) { return { verified: false, topH: topH }; }
    }
    var segs = cur.text.split("\n").map(function (x) { return t(x); }).filter(function (x) { return x && x.charAt(0) !== "#"; });
    if (!segs.length) return { verified: false, topH: topH };
    var segUrl = resolveAbs(segs[Math.min(1, segs.length - 1)], cur.url);
    var shd = {}; for (var k in hd) shd[k] = hd[k];
    shd["Range"] = "bytes=0-262143";
    var sr = await Widget.http.get(segUrl, { headers: shd, timeout: 8000 });
    if (!sr || (sr.status !== 200 && sr.status !== 206)) return { verified: false, topH: topH };
    var sd = sr.data == null ? "" : String(sr.data);
    var scl = parseInt(((sr.headers || {})["content-length"] || (sr.headers || {})["Content-Length"] || "0"), 10) || 0;
    return { verified: segLooksReal(sr.data) || sd.length > 1000 || scl > 1000, topH: topH };
  } catch (e) { return { verified: false, topH: 0 }; }
}
async function probeMp4Deep(u, referer) {
  try {
    var r = await Widget.http.get(u, { headers: { "User-Agent": UA, "Referer": referer || "", "Range": "bytes=0-262143" }, timeout: 8000 });
    if (!r || (r.status !== 200 && r.status !== 206)) return false;
    var rd = r.data == null ? "" : String(r.data);
    var rcl = parseInt(((r.headers || {})["content-length"] || (r.headers || {})["Content-Length"] || "0"), 10) || 0;
    return segLooksReal(r.data) || rd.length > 1000 || rcl > 1000;
  } catch (e) { return false; }
}

function jsUnescapeSingle(s) {
  return String(s || "").replace(/\\(.)/g, function (m, c) {
    if (c === "n") return "\n";
    if (c === "r") return "\r";
    if (c === "t") return "\t";
    return c;
  });
}

// 纯字符串 Dean Edwards packer 解包（Worker 同款逻辑，禁 eval，纯字符串运算）
function unpackDeanEdwards(html) {
  var m = String(html || "").match(/eval\(function\(p,a,c,k,e,d\)[\s\S]*?\}\s*\(\s*'((?:[^'\\]|\\.)*)'\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*'((?:[^'\\]|\\.)*)'\.split\('\|'\)/);
  if (!m) return "";
  var p = jsUnescapeSingle(m[1]);
  var a = parseInt(m[2], 10);
  var c = parseInt(m[3], 10);
  var k = jsUnescapeSingle(m[4]).split("|");
  var enc = function (n) {
    return (n < a ? "" : enc(Math.floor(n / a))) + ((n % a) > 35 ? String.fromCharCode((n % a) + 29) : (n % a).toString(36));
  };
  var i = c;
  while (i--) {
    if (k[i]) {
      var word = k[i];
      p = p.replace(new RegExp("\\b" + enc(i) + "\\b", "g"), function () { return word; });
    }
  }
  return p;
}

// 从解包文本提取 hls 链接：hls2/hls3/hls4…，兜底找 file: 的 m3u8
function extractHlsLinks(text) {
  var links = {};
  var re = /"hls(\d+)"\s*:\s*"([^"]+)"/g;
  var m;
  while ((m = re.exec(String(text || "")))) links["hls" + m[1]] = m[2];
  if (!Object.keys(links).length) {
    var f = String(text || "").match(/"file"\s*:\s*"(https?:[^"]+?\.m3u8[^"]*)"/) || String(text || "").match(/(https?:\/\/[^\s"'\\]+\.m3u8[^\s"'\\]*)/);
    if (f) links.hls2 = f[1];
  }
  return links;
}

function resolveAbs(uri, base) {
  uri = t(uri);
  if (!uri) return "";
  if (/^https?:\/\//i.test(uri)) return uri;
  if (uri.indexOf("//") === 0) return "https:" + uri;
  var m = String(base || "").match(/^(https?:\/\/[^\/]+)(\/.*)?$/i);
  if (!m) return uri;
  var origin = m[1];
  var path = m[2] || "/";
  if (uri.charAt(0) === "/") return origin + uri;
  var dir = path.slice(0, path.lastIndexOf("/") + 1);
  return origin + dir + uri;
}

function isF4Host(host) {
  return /f4scdn\.com|f4jav\.xyz|f4splay\.vip|f4stream\.com/i.test(host || "");
}

function workerUrl(embed, durl) {
  var f4 = isF4Host(hostOf(embed));
  return SEXTB_WORKER + (f4 ? "/f4" : "/v") + "?u=" + encodeURIComponent(embed) + "&r=h";
}

// 直解 XFS 嵌页：hls3 > hls2（hls4 永不取），每条深探分片验通才 verified
async function extractDirectHls(embed, referer, light) {
  var eu = embed;
  if (/(^|\.)hglink\.to$/i.test(hostOf(eu))) eu = eu.replace("hglink.to", "trailerhg.xyz");
  try {
    var res = await Widget.http.get(eu, { headers: { "User-Agent": UA, "Referer": referer || REFERER, "Accept": "text/html,*/*" }, timeout: 10000 });
    var html = res && res.data != null ? String(res.data) : "";
    if (!html) return null;
    var links = extractHlsLinks(unpackDeanEdwards(html) || html);
    var fallback = null;
    var keys = ["hls3", "hls2"];
    for (var i = 0; i < keys.length; i++) {
      if (!links[keys[i]]) continue;
      var url = resolveAbs(links[keys[i]], eu);
      if (light) return { url: url, topH: 0, verified: false, embed: eu };
      var pr = await probePlaylistDeep(url, eu, "");
      var row = { url: url, topH: pr.topH, verified: pr.verified, embed: eu };
      if (!fallback) fallback = row;
      if (pr.verified) return row;
    }
    return fallback;
  } catch (e) { return null; }
}
function resolveRobotlink(html) {
  var s2 = String(html || "");
  var els = ["robotlink", "botlink", "ideoolink"];
  for (var i = 0; i < els.length; i++) {
    var re = new RegExp("getElementById\\('" + els[i] + "'\\)\\.innerHTML\\s*=\\s*'([^']*)'\\s*(?:\\+\\s*\\(\\s*'([^']*)'\\s*\\)\\s*((?:\\.substring\\(\\d+\\))*))?");
    var m = s2.match(re);
    if (!m) continue;
    var out = m[1];
    if (m[2]) {
      var d = m[2];
      var sre = /\.substring\((\d+)\)/g; var sm;
      while ((sm = sre.exec(m[3] || "")) !== null) d = d.substring(parseInt(sm[1], 10));
      out += d;
    }
    out = out.replace(/^\/\//, "https://").replace(/^\//, "https:/");
    if (/get_video\?/.test(out)) return out;
  }
  return "";
}
async function resolveStapeDirect(embed, referer) {
  try {
    var r = await Widget.http.get(embed, { headers: { "User-Agent": UA, "Referer": referer || "", "Accept": "text/html,*/*" }, timeout: 10000 });
    if (r && r.status === 200 && r.data) return resolveRobotlink(String(r.data));
  } catch (e) {}
  return "";
}
function f4OriginOf(embedUrl) {
  var h = hostOf(embedUrl);
  if (/(^|\.)f4scdn\.com$/i.test(h) || /(^|\.)f4jav\.xyz$/i.test(h) || /(^|\.)f4splay\.vip$/i.test(h)) return "https://f4stream.com";
  return originOf(embedUrl) || "https://f4stream.com";
}
async function resolveF4Direct(embed, durl) {
  try {
    var r = await Widget.http.get(embed, { headers: { "User-Agent": UA, "Referer": durl || "", "Accept": "text/html,*/*" }, timeout: 12000 });
    var page = r && r.data != null ? String(r.data) : "";
    if (!page) return null;
    var ck = cookieFromHeaders(r.headers || {});
    var idM = page.match(/data-video-id="([^"]+)"/) || page.match(/\/api\/play\/([0-9a-fA-F-]{36})/);
    if (!idM) return null;
    var origin = f4OriginOf(embed);
    var embed2 = origin + pathOf(embed);
    var ref = encodeURIComponent(durl || embed2);
    var qs = ["?ab=0&sb=1&r=" + ref, "?ab=0&n=1&sb=1&r=" + ref];
    for (var i = 0; i < qs.length; i++) {
      var hd = { "User-Agent": UA, "Referer": embed2, "Origin": origin, "Accept": "application/json" };
      if (ck) hd["Cookie"] = ck;
      var r2 = await Widget.http.get(origin + "/api/play/" + idM[1] + qs[i], { headers: hd, timeout: 10000 });
      if (!r2 || r2.status !== 200) continue;
      var j = null;
      try { j = typeof r2.data === "string" ? JSON.parse(r2.data) : r2.data; } catch (e) { j = null; }
      if (j && j.src && /^https?:\/\//.test(j.src)) {
        var ck2 = cookieFromHeaders(r2.headers || {});
        return { src: j.src, embed: embed2, cookie: [ck, ck2].filter(function (x) { return !!x; }).join("; ") };
      }
    }
  } catch (e) {}
  return null;
}

// 单条线解线：Worker 行（system，探活+分辨率）→ 直解 hls3 行（system）→ 站内嗅探行（app）。
// r 为 /resolve 回包（或 null）；嗅探回包自带嵌页地址。F4 无嵌页可直解，Worker 行
// 探死时照样留出来（host 恢复后自愈），live=false 的行不进顶层。
function isDoodHost(u) {
  var host = "";
  host = hostOf(u);
  return /(^|\.)(dood\.[a-z]+|dsvplay\.com|doodstream\.[a-z]+|playmogo\.com)$/i.test(host || "");
}
async function resolveDoodDirect(embed, referer) {
  try {
    var res = await Widget.http.get(embed, { headers: { "User-Agent": UA, "Referer": referer || REFERER, "Accept": "text/html,*/*" }, timeout: 15000 });
    var page = res && res.data != null ? String(res.data) : "";
    if (!page) return "";
    var pm = page.match(/\/pass_md5\/[^'"]+/) || page.match(/pass_md5\/[^'"]+/);
    if (!pm) return "";
    var origin = originOf(embed);
    var passPath = pm[0].charAt(0) === "/" ? pm[0] : "/" + pm[0];
    var token = passPath.split("/").pop();
    var r2 = await Widget.http.get(origin + passPath, { headers: { "User-Agent": UA, "Referer": embed, "Accept": "*/*" }, timeout: 12000 });
    var base = r2 && r2.data != null ? String(r2.data).trim() : "";
    if (/^https?:\/\//.test(base)) {
      return base + Math.random().toString(36).slice(2, 12) + "?token=" + token + "&expiry=" + Date.now();
    }
  } catch (e) { /* fallthrough */ }
  return "";
}


// 一条线嵌页 -> 可播行（深探验通标 verified，未验通只作最后兜底）
async function rowsFromEmbed(line, durl, embed, light) {
  if (!embed) return [];
  if (isF4Host(hostOf(embed))) {
    var wu = SEXTB_WORKER + "/f4?u=" + encodeURIComponent(embed) + "&r=" + encodeURIComponent(durl);
    if (light) return [{ name: line, url: wu, playerType: "system", customHeaders: { "User-Agent": UA }, verified: false }];
    var wp = await probePlaylistDeep(wu, embed, "");
    var wrow = { name: line + (wp.topH ? " · " + wp.topH + "p" : ""), url: wu, playerType: "system", customHeaders: { "User-Agent": UA }, verified: wp.verified };
    if (wp.verified) return [wrow];
    var fd = await resolveF4Direct(embed, durl);
    if (fd && fd.src) {
      var fp = await probePlaylistDeep(fd.src, fd.embed, fd.cookie);
      var fhd = { "User-Agent": UA, "Referer": fd.embed, "Origin": f4OriginOf(fd.embed) };
      if (fd.cookie) fhd["Cookie"] = fd.cookie;
      var frow = { name: line + (fp.topH ? " · " + fp.topH + "p" : ""), url: fd.src, playerType: "system", customHeaders: fhd, verified: fp.verified };
      if (fp.verified) return [frow, wrow];
      return [wrow, frow];
    }
    return [wrow];
  }
  if (isDoodHost(embed)) {
    var mp4 = await resolveDoodDirect(embed, durl);
    if (mp4) {
      var dorg = originOf(embed);
      var dok = light ? false : await probeMp4Deep(mp4, dorg + "/");
      return [{ name: line + "·MP4", url: mp4, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": dorg + "/" }, verified: dok }];
    }
    return [];
  }
  if (/streamtape\./i.test(embed)) {
    var gv = await resolveStapeDirect(embed, durl);
    if (gv) {
      var sok = light ? false : await probeMp4Deep(gv, embed);
      return [{ name: line + "·MP4", url: gv, playerType: "system", customHeaders: { "User-Agent": UA, "Referer": embed }, verified: sok }];
    }
    return [];
  }
  var d = await extractDirectHls(embed, durl, light);
  if (d && d.url) {
    var eorg = originOf(d.embed || embed);
    var dh = { "User-Agent": UA, "Referer": d.embed || embed };
    if (eorg) dh["Origin"] = eorg;
    var px = "https://f4-sess-acme-a76e1.vercel.app/api/hls?u=" + encodeURIComponent(d.url) + "&r=" + encodeURIComponent(d.embed || embed);
    // 线路合一（用户令）：一条线只出一条行，模块自己选路。详情轻解析给
    // 直链（截图实证 SW/FL 直链能播）；点播深探直链验通走直链、验不过
    // 自动落代理行，不再让用户在直链/代理之间手动选。
    if (!light && !d.verified) {
      return [{ name: line + (d.topH ? "·" + d.topH + "p" : ""), url: px, playerType: "system", customHeaders: { "User-Agent": UA }, verified: false }];
    }
    return [{ name: line + (d.topH ? "·" + d.topH + "p" : ""), url: d.url, playerType: "system", customHeaders: dh, verified: d.verified }];
  }
  return [];
}
async function tryLine(line, durl, light) {
  var cached = SX_EMBED_CACHE[durl + "@" + line];
  var embed = (cached && Date.now() - cached.ts < 600000) ? cached.embed : "";
  if (!embed) embed = await ajaxEmbed(durl, line);
  if (!embed) return [];
  return rowsFromEmbed(line, durl, embed, light);
}

// ---- AVDB 样式详情：分类小卡片（点按出该分类的全部内容）----
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|labels?|makers?|all|全部|分类|标签|题材|片商)$/i;
function extractGenreItemsFromHtml(html) {
  var out = [];
  var seen = {};
  var baseHost = String(SITE || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  html = String(html || "");
  while ((m = re.exec(html)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = fixUrl(href);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost && host !== "sextb.net" && host !== "sextb.cc" && host !== "sextb.xyz") continue;
    if (!TAX_GENRE_RE.test(abs)) continue;
    var after = abs.split(/\/(?:genres?|tags?|categor(?:y|ies)|labels?|makers?)\//i)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (seen[abs]) continue;
    seen[abs] = 1;
    out.push({ id: abs, title: name });
    if (out.length >= 20) break;
  }
  return out;
}


// 详情元数据（照 supjav/AVDB 样式）：只解析站方 infomation 块，避免页脚云标签掺入
function extractDetailMeta(html, durl) {
  var peoples = []; var genreItems = []; var backdropPaths = [];
  var info = "";
  var im = String(html || "").match(/id="infomation"[\s\S]*?(?=id="gallery"|class="tray all"|$)/);
  if (im) info = im[0];
  var seenP = {};
  var roles = [["actress", "演员"], ["director", "导演"]];
  for (var ri = 0; ri < roles.length; ri++) {
    var re = new RegExp('href="(/' + roles[ri][0] + '/[^"]+)"[^>]*>(?:<strong>)?([^<]+)', "gi");
    var m;
    while ((m = re.exec(info)) !== null) {
      var abs = "https://sextb.xyz" + m[1];
      var nm = clean(m[2]);
      if (!nm || seenP[abs]) continue;
      seenP[abs] = 1;
      peoples.push({ id: abs, title: nm, name: nm, link: abs, role: roles[ri][1] });
    }
  }
  var seenG = {};
  var gre = /href="(\/genre\/[^"]+)"[^>]*>(?:<strong>)?([^<]+)/gi; var gm;
  while ((gm = gre.exec(info)) !== null) {
    var gabs = "https://sextb.xyz" + gm[1];
    if (seenG[gabs]) continue;
    seenG[gabs] = 1;
    genreItems.push({ id: gabs, title: clean(gm[2]), name: clean(gm[2]), link: gabs });
  }
  var gal = String(html || "").match(/id="gallery"[\s\S]*?<\/div>\s*<\/div>/);
  var gsrc = gal ? gal[0] : String(html || "");
  var bre = /href="(https?:\/\/pics\.dmm\.co\.jp\/[^"]+\.jpg)"/gi; var bm;
  while ((bm = bre.exec(gsrc)) !== null) {
    if (backdropPaths.indexOf(bm[1]) < 0) backdropPaths.push(bm[1]);
    if (backdropPaths.length >= 12) break;
  }
  return { peoples: peoples, genreItems: genreItems, backdropPaths: backdropPaths };
}
async function relatedFor(html, durl, meta) {
  var out = [];
  var seen = {};
  var selfPath = pathOf(durl);
  function addCards(cards) {
    for (var i = 0; i < cards.length && out.length < 12; i++) {
      var c = cards[i];
      if (!c || !c.link || pathOf(c.link) === selfPath || seen[c.link]) continue;
      seen[c.link] = 1; out.push(c);
    }
  }
  var vm = String(html || "").match(/id="versions_box"[\s\S]*?(?=class="tray all"|$)/);
  if (vm) addCards(parseCards(vm[0]));
  if (out.length < 12 && meta && meta.peoples) {
    var actor = null;
    for (var i = 0; i < meta.peoples.length; i++) if (meta.peoples[i].role === "演员") { actor = meta.peoples[i]; break; }
    if (actor) {
      try {
        var ah = await getHtml(actor.link);
        if (ah) addCards(parseCards(ah));
      } catch (e) {}
    }
  }
  return out;
}

var SX_BLOCKED_UNTIL = 0;
function tokenEpisodes(durl, lines, pic) {
  return lines.map(function (nm, i) {
    var tok = lineToken(durl, nm);
    return { id: tok, type: "url", title: nm, name: nm, mediaType: "movie",
      posterPath: pic, coverUrl: pic, backdropPath: pic, link: tok,
      episode: i + 1, episodeNumber: i + 1, seasonIndex: 1, seasonNumber: 1,
      customHeaders: { "User-Agent": UA, "Referer": durl } };
  });
}
async function loadDetail(link) {
  var linkTitle = (link && typeof link === "object") ? clean(link.title || link.name || "") : "";
  var durl = unwrapLink(link);
  try {
    if (!/^https?:\/\//.test(durl) && durl.indexOf("sextbtax:") !== 0) durl = fixUrl(durl);
    var taxNameHint = linkTitle;
    if (durl.indexOf("sextbtax:") === 0) {
      var taxRest = durl.slice(9);
      var taxBar = taxRest.indexOf("|");
      if (taxBar >= 0) { taxNameHint = taxRest.slice(taxBar + 1); taxRest = taxRest.slice(0, taxBar); }
      durl = "https://sextb.xyz" + taxRest;
    }
    var taxM = durl.match(/\/(genre|actress|studio|label|director)\/([^/?#]+)\/?/i);
    if (taxM) {
      var taxKind = taxM[1].toLowerCase();
      var taxSlug = taxM[2];
      var taxName = taxNameHint || taxSlug;
      try { if (!taxNameHint) taxName = decodeURIComponent(taxSlug); } catch (_) {}
      var taxWorks = [];
      try {
        var taxHtml = await getHtml("https://sextb.xyz/" + taxKind + "/" + taxSlug);
        if (taxHtml) taxWorks = parseCards(taxHtml);
      } catch (e) { taxWorks = []; }
      if (!taxWorks.length && taxKind === "genre") {
        var gCat = null;
        for (var gi = 0; gi < CATS.length; gi++) if (CATS[gi].slug === taxSlug) { gCat = CATS[gi]; break; }
        if (gCat) { try { taxWorks = await loadList({ path: gCat.type_id, page: 1 }); } catch (e) {} }
      }
      if (!taxWorks.length) {
        var kw = taxNameHint || taxSlug.replace(/[-_]+/g, " ");
        try { taxWorks = await search({ keyword: kw, page: 1 }); } catch (e) {}
      }
      if (!Array.isArray(taxWorks)) taxWorks = [];
      var taxReal = taxWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty"; });
      var taxKindName = taxKind === "genre" ? "分类" : (taxKind === "director" ? "导演" : "演员");
      return { id: durl, type: "detail", mediaType: "movie", title: taxName, name: taxName,
        link: durl, description: taxKindName + " · 共 " + taxReal.length + " 部作品", videoUrl: "",
        posterPath: taxReal.length ? taxReal[0].posterPath : "", coverUrl: taxReal.length ? taxReal[0].coverUrl : "",
        episodes: taxReal.map(function (c) { return { name: c.title, link: c.link }; }),
        seasons: [{ seasonNumber: 1, title: "影片", name: "影片", episodes: taxReal.map(function (c, i) { return { title: c.title, episodeNumber: i + 1 }; }) }],
        episodeItems: taxReal, childItems: [], relatedItems: taxReal };
    }
    durl = xyzUrl(durl);
    var sess = null;
    try { sess = await getSession(durl, false); } catch (e) { sess = null; }
    var html = (sess && sess.html && sess.html.length > 5000 && !isBlockedPage(sess.html)) ? sess.html : "";
    var name = "";
    var tm = html.match(/<title>([^<]*)<\/title>/);
    if (tm) name = clean(tm[1]).replace(/\s*-\s*SEXTB.*$/i, "").replace(/Free JAV.*$/i, "").trim();
    if (name) {
      var cm = name.match(/\b([A-Za-z]{2,7})-?(\d{2,5})\b/);
      if (cm) sxCacheCode(durl, (cm[1] + "-" + cm[2]).toUpperCase());
    }
    var pic = "";
    var wm = html.match(/data-src="(https?:\/\/cdn001\.imggle\.net\/webp\/poster[^"]+)"/);
    if (wm) pic = wm[1];
    if (!pic) { var vm2 = html.match(/<video[^>]+poster="(https?:\/\/[^"]+)"/); if (vm2) pic = vm2[1]; }
    if (!pic) { var ogm = html.match(/<meta property="og:image" content="([^"]+)"/); if (ogm) pic = ogm[1]; }
    pic = fixUrl(pic);
    var lines = html ? lineNamesOf(sess) : [];
    if (!lines.length) {
      var slugM = durl.match(/\/([^/]+)\/?$/);
      var code = SX_CODE_CACHE[durl] || (slugM ? slugM[1].toUpperCase() : durl);
      var fbLines = ["SW", "F4", "FL", "DD", "ST"];
      var fbEps = tokenEpisodes(durl, fbLines, pic);
      var fbMeta = html ? extractDetailMeta(html, durl) : { peoples: [], genreItems: [], backdropPaths: [] };
      var fbRet = { id: durl, type: "detail", mediaType: "movie", title: name || code, name: name || code,
        link: durl, description: name || "", posterPath: pic, coverUrl: pic, backdropPath: pic,
        backdropPaths: fbMeta.backdropPaths,
        videoUrl: "", seasons: [{ id: "s1", type: "season", title: "线路", seasonNumber: 1, episodes: fbEps }],
        episodes: fbEps, episodeItems: fbEps, childItems: [], relatedItems: [] };
      if (fbMeta.peoples.length) fbRet.peoples = fbMeta.peoples;
      if (fbMeta.genreItems.length) fbRet.genreItems = fbMeta.genreItems;
      return fbRet;
    }
    var meta = extractDetailMeta(html, durl);
    // 照跨源版 lineEntries + 123AV/supjav 形状：串行逐线轻解析（不深探，
    // 深探留点播 loadResource），每条真实行同时进 episodes/seasons/
    // episodeItems/childItems，顶层 videoUrl 给第一条真实行。
    var eps = []; var seasonEps = []; var items = []; var seenUrl = {};
    var diag = [];
    var embeds = {};
    var detailStart = Date.now();
    for (var ei = 0; ei < lines.length; ei++) {
      var em0 = "";
      // 详情总时限守卫：超 20 秒不再新开 ajax，剩余线留 token 行，
      // 先把已解析行+元数据回给 App，不能整页超时丢弃。
      if (Date.now() - detailStart > 10000) { diag.push(lines[ei] + ":SKIP_TIME"); embeds[lines[ei]] = ""; continue; }
      try { em0 = SX_EMBED_CACHE[durl + "@" + lines[ei]] && Date.now() - SX_EMBED_CACHE[durl + "@" + lines[ei]].ts < 600000 ? SX_EMBED_CACHE[durl + "@" + lines[ei]].embed : await ajaxEmbed(durl, lines[ei]); } catch (e) { em0 = ""; }
      embeds[lines[ei]] = em0;
      diag.push(lines[ei] + ":" + (em0 ? "EMBED_OK" : (SX_STAGE || "NO_EMBED")));
      // 广告拦截是整部判定，同一 av 逐线重试只烧时间：首线 E_ADBLOCK
      // 后其余线直接留 token 行（点播 loadResource 仍逐线现试）。
      if (!em0 && /E_ADBLOCK|Ad blocker/i.test(String(SX_STAGE || ""))) {
        for (var ej = ei + 1; ej < lines.length; ej++) { embeds[lines[ej]] = ""; diag.push(lines[ej] + ":SKIP_ADBLOCK"); }
        break;
      }
    }
    var rowsAll = await Promise.all(lines.map(async function (ln) {
      if (!embeds[ln]) return [];
      try { return await rowsFromEmbed(ln, durl, embeds[ln], true); } catch (e) { return []; }
    }));
    for (var li = 0; li < lines.length; li++) {
      var rows = rowsAll[li] || [];
      diag[li] += "/" + rows.length + "行";
      rows = (rows || []).filter(function (r) { return r && r.url && r.playerType === "system"; });
      var tok = lineToken(durl, lines[li]);
      if (!rows.length) {
        eps.push({ name: lines[li], id: tok, link: tok });
        seasonEps.push({ title: lines[li], episodeNumber: eps.length });
        continue;
      }
      for (var rj = 0; rj < rows.length; rj++) {
        if (seenUrl[rows[rj].url]) continue;
        seenUrl[rows[rj].url] = 1;
        eps.push({ name: rows[rj].name, id: tok, link: tok });
        seasonEps.push({ title: rows[rj].name, videoUrl: rows[rj].url, episodeNumber: eps.length,
          playerType: "system", customHeaders: rows[rj].customHeaders });
        items.push({ id: rows[rj].url, type: "url", title: rows[rj].name, name: rows[rj].name,
          mediaType: "movie", posterPath: pic, coverUrl: pic, backdropPath: pic,
          videoUrl: rows[rj].url, link: rows[rj].url, episode: eps.length,
          episodeNumber: eps.length, seasonIndex: 1, seasonNumber: 1,
          customHeaders: rows[rj].customHeaders, playerType: "system" });
      }
    }
    if (!items.length) items = tokenEpisodes(durl, lines, pic);
    var related = [];
    try { related = await relatedFor(html, durl, meta); } catch (e) { related = []; }
    var ret = { id: durl, type: "detail", mediaType: "movie", title: name || durl, name: name || durl,
      link: durl, posterPath: pic, coverUrl: pic, backdropPath: pic, backdropPaths: meta.backdropPaths,
      description: name || "", videoUrl: items.length && items[0].videoUrl ? items[0].videoUrl : "",
      playerType: "system", customHeaders: { "User-Agent": UA },
      episodes: eps, seasons: [{ seasonNumber: 1, title: "线路", name: "线路", episodes: seasonEps }],
      episodeItems: items, childItems: items, relatedItems: related };
    if (meta.peoples.length) ret.peoples = meta.peoples;
    if (meta.genreItems.length) ret.genreItems = meta.genreItems;
    if (meta.backdropPaths.length) ret.backdropPaths = meta.backdropPaths;
    return ret;
  } catch (e) {
    var lines2 = ["SW", "F4", "FL", "DD", "ST"];
    var eps2 = tokenEpisodes(xyzUrl(durl || "err"), lines2, "");
    return { id: durl || "err", type: "detail", mediaType: "movie", title: "请求错误",
      description: String((e && e.message) || e), videoUrl: "",
      episodes: eps2, seasons: [{ seasonNumber: 1, title: "线路", episodes: eps2 }], episodeItems: eps2 };
  }
}

// stream 入口：点哪条先试哪条，死线自动落下一条，深探验通才返回
async function loadResource(params) {
  if (typeof params === "string") params = { link: params };
  params = params || {};
  var raw = unwrapLink(params.link || params.url || params.id || (params.item && (params.item.link || params.item.id || params.item.url)) || "");
  if (!raw) return [];
  if (raw.indexOf("sniff:") === 0) raw = xyzUrl(raw.slice(6));
  if (raw.indexOf(SEXTB_WORKER + "/f4?") === 0 || raw.indexOf(SEXTB_WORKER + "/v?") === 0) {
    return [{ name: "SexTB播放", url: raw, playerType: "system", customHeaders: { "User-Agent": UA } }];
  }
  if (/^https?:\/\//.test(raw) && raw.indexOf("sextb.") < 0) {
    var erows = await rowsFromEmbed("SexTB播放", REFERER, raw);
    return erows.map(function (r) { return { name: r.name, url: r.url, playerType: r.playerType, customHeaders: r.customHeaders }; });
  }
  var tok = parseLineToken(raw);
  var durl = tok.durl;
  var hint = tok.line;
  if (!/^https?:\/\//.test(durl)) durl = fixUrl(durl);
  durl = xyzUrl(durl);
  try {
    var sess = null;
    try { sess = await getSession(durl, false); } catch (e) { sess = null; }
    var actual = sess ? lineNamesOf(sess) : [];
    var seq = [];
    var cand = [hint, "SW", "F4", "FL", "DD", "ST", "PP", "US", "PM"].concat(actual);
    for (var i = 0; i < cand.length; i++) {
      var ln = cand[i];
      if (ln && (ln === hint || !actual.length || actual.indexOf(ln) >= 0) && seq.indexOf(ln) < 0) seq.push(ln);
    }
    if (!seq.length) seq.push(hint || "SW");
    var fallback = null;
    for (var round = 0; round < 2; round++) {
      if (round > 0) {
        for (var k in SX_EMBED_CACHE) if (k.indexOf(durl + "@") === 0) delete SX_EMBED_CACHE[k];
        fallback = null;
      }
      for (var j = 0; j < seq.length; j++) {
        var rows = [];
        try { rows = await tryLine(seq[j], durl); } catch (e) { rows = []; }
        for (var ri = 0; ri < rows.length; ri++) {
          if (rows[ri].playerType === "system" && rows[ri].verified) {
            return rows.map(function (r) { return { name: r.name, url: r.url, playerType: r.playerType, customHeaders: r.customHeaders }; });
          }
        }
        if (!fallback) {
          for (var fi = 0; fi < rows.length; fi++)
            if (rows[fi].playerType === "system") { fallback = rows; break; }
        }
        if (!fallback && rows.length && round === 1 && j === seq.length - 1) fallback = rows;
      }
      if (fallback) break;
    }
    if (fallback) return fallback.map(function (r) { return { name: r.name, url: r.url, playerType: r.playerType, customHeaders: r.customHeaders }; });
    return [];
  } catch (e) {
    return [];
  }
}
