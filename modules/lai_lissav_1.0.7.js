// v1.0.4：AVDB 样式详情：演员/分类页直接取该页（演员页与题材页均已对真站页实测干净，各 12 条）；过滤“更多”；genreItems 补 link；工作室进 genreItems；补 loadList peopleId/genreId 与 loadDetail 裸名派发；详情挂 relatedItems
// v1.0.3：AVDB 样式详情：peoples/genreItems + 点按路由
// LissAV for REX (lai_lissav v1.0.2)
// v1.0.2（2026-11-21）：新增 search 函数（站内搜索接口已实测：/asian/{lang}/videos/search/<关键词>，
//   搜 SSIS 回 12 条、翻页 /page/N 到 160，卡片结构与列表页相同，复用 parseCards；翻页第 1 页裸路径、page>1 拼 /page/N）
//   + 补搜索双声明（顶层 search 键 + modules[] 搜索条目，照 JavRate 1.0.6 同款配方，用户真机确认的进列表配方）。
// v1.0.1（2026-11-09）：分辨率选择——playlist 各档原样出集，补 seasons[{seasonNumber:1, episodes:[{title:档位名,
//   videoUrl:地址}]}]，episodeItems 每项加 videoUrl=同一地址；loadResource 加 unwrapLink（对象入参优先取 videoUrl）。
// 移植自 mira-cat 蜘蛛 py_lissav.js（只读蓝图），后端 https://lissav.vip（备用 https://lissav.net）。
// 只做 asian 区（/asian/{lang}/video/cid/<番号>），domestic 区 /video/vid/ 另一套、播放未验，猫源不做，本模块也不做。
// 分类：13 个固定榜单（最新发布/最近更新/今日·本周·本月热门/中文字幕/无码流出/巨乳/大屁股/好屁股/美乳/巨乳偏好/屁股偏好）
//   + 题材分类 1 个模块走筛选（99 个 genre，猫源 GENRES 原样照抄，仅去掉 "----" 分隔占位）；
//   每个榜单另带语言筛选（中文 zh-CN / 日文 ja / 英文 en / 繁中 zh-HK，默认中文）；翻页走 /page/N（站方忽略 ?page=）。
// 列表：<a class="streamit-video-card__media-link" href=".../video/cid/<cid>"> 卡片，img src 封面、alt 标题。
// 详情：取 <title>（去 "LissAV | " 前缀）、og:image 封面、var videoUid；
//   播放走站方自家接口 /asian/{lang}/api/video/stream?video_uid=<uid>，返回 playlist 两条（高清主源 + 480p），
//   分集列出供手动选（首条叫“高清”，其余按地址里 /WxH/ 或 /Np/ 取档位）；有几档出几档，不编假清晰度。
// 搜索：站内搜索接口已实测证实（首页 JS SEARCH_URL_TMPL__：/asian/{lang}/videos/search/<关键词>），1.0.2 起设搜索模块。
// 网络：站方偶发空回/挂起，猫源口径顺序 host 轮询 vip → net、2 轮；REX 沙箱无定时器，轮询不设间隔。
// 字幕：猫源字幕芯是猫源专属，REX 版不接。

WidgetMetadata = {
  id: "lai_lissav",
  title: "LissAV",
  description: "LissAV（lissav.vip）：13 榜单 + 99 题材筛选 + 语言筛选（题材/标签 slug 按语言本地化），详情播单展开真实档位出集、点集播对应档位",
  author: "lai",
  version: "1.0.7",
  requiredVersion: "0.0.1",
  site: "https://lissav.vip",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] },
    { title: "最新发布", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "new" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "最近更新", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "recent" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "今日热门", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "hot_today" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "本周热门", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "hot_week" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "本月热门", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "hot_month" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "tag_cn" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "无码流出", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "tag_leak" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "genre_juru" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "genre_dpg" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "好屁股", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "genre_hpg" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "美乳", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "genre_meiru" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "巨乳偏好", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "genre_juru_pref" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "屁股偏好", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "genre_pg_pref" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "题材分类", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "genre" }, { name: "lang", title: "语言", type: "enumeration", value: "zh-CN", enumOptions: [{ title: "中文", value: "zh-CN" }, { title: "日文", value: "ja" }, { title: "英文", value: "en" }, { title: "繁中", value: "zh-HK" }] }, { name: "sub", title: "题材", type: "enumeration", value: "%E9%AB%98%E6%B8%85", enumOptions: [{ title: "高清", value: "%E9%AB%98%E6%B8%85" }, { title: "单体作品", value: "%E5%8D%95%E4%BD%93%E4%BD%9C%E5%93%81" }, { title: "独家", value: "%E7%8B%AC%E5%AE%B6" }, { title: "中出", value: "%E4%B8%AD%E5%87%BA" }, { title: "巨乳", value: "%E5%B7%A8%E4%B9%B3" }, { title: "人妻", value: "%E4%BA%BA%E5%A6%BB" }, { title: "无码流出", value: "%E6%97%A0%E7%A0%81%E6%B5%81%E5%87%BA" }, { title: "素人", value: "%E7%B4%A0%E4%BA%BA" }, { title: "熟女", value: "%E7%86%9F%E5%A5%B3" }, { title: "美少女", value: "%E7%BE%8E%E5%B0%91%E5%A5%B3" }, { title: "口交", value: "%E5%8F%A3%E4%BA%A4" }, { title: "薄格", value: "%E8%96%84%E6%A0%BC" }, { title: "自拍", value: "%E8%87%AA%E6%8B%8D" }, { title: "痴女", value: "%E7%97%B4%E5%A5%B3" }, { title: "多人运动", value: "%E5%A4%9A%E4%BA%BA%E8%BF%90%E5%8A%A8" }, { title: "骑乘", value: "%E9%AA%91%E4%B9%98" }, { title: "苗条", value: "%E8%8B%97%E6%9D%A1" }, { title: "潮吹", value: "%E6%BD%AE%E5%90%B9" }, { title: "4K", value: "4K" }, { title: "NTR", value: "NTR" }, { title: "美乳", value: "%E7%BE%8E%E4%B9%B3" }, { title: "乳交", value: "%E4%B9%B3%E4%BA%A4" }, { title: "中文字幕", value: "%E4%B8%AD%E6%96%87%E5%AD%97%E5%B9%95" }, { title: "女高中生", value: "%E5%A5%B3%E9%AB%98%E4%B8%AD%E7%94%9F" }, { title: "4小时以上", value: "4%E5%B0%8F%E6%97%B6%E4%BB%A5%E4%B8%8A" }, { title: "颜射", value: "%E9%A2%9C%E5%B0%84" }, { title: "淫乱", value: "%E6%B7%AB%E4%B9%B1" }, { title: "企划", value: "%E4%BC%81%E5%88%92" }, { title: "业馀", value: "%E4%B8%9A%E9%A6%80" }, { title: "剧情", value: "%E5%89%A7%E6%83%85" }, { title: "手淫", value: "%E6%89%8B%E6%B7%AB" }, { title: "饼", value: "%E9%A5%BC" }, { title: "乱伦", value: "%E4%B9%B1%E4%BC%A6" }, { title: "搭讪", value: "%E6%90%AD%E8%AE%AA" }, { title: "妄想", value: "%E5%A6%84%E6%83%B3" }, { title: "合集", value: "%E5%90%88%E9%9B%86" }, { title: "恋物癖", value: "%E6%81%8B%E7%89%A9%E7%99%96" }, { title: "姐姐", value: "%E5%A7%90%E5%A7%90" }, { title: "纪录片", value: "%E7%BA%AA%E5%BD%95%E7%89%87" }, { title: "仅送货", value: "%E4%BB%85%E9%80%81%E8%B4%A7" }, { title: "偷拍", value: "%E5%81%B7%E6%8B%8D" }, { title: "舔阴", value: "%E8%88%94%E9%98%B4" }, { title: "制服", value: "%E5%88%B6%E6%9C%8D" }, { title: "羞辱", value: "%E7%BE%9E%E8%BE%B1" }, { title: "角色扮演", value: "%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94" }, { title: "剃毛", value: "%E5%89%83%E6%AF%9B" }, { title: "OL", value: "OL" }, { title: "不伦", value: "%E4%B8%8D%E4%BC%A6" }, { title: "女大学生", value: "%E5%A5%B3%E5%A4%A7%E5%AD%A6%E7%94%9F" }, { title: "自慰", value: "%E8%87%AA%E6%85%B0" }, { title: "辣妹", value: "%E8%BE%A3%E5%A6%B9" }, { title: "大屁股", value: "%E5%A4%A7%E5%B1%81%E8%82%A1" }, { title: "小只马", value: "%E5%B0%8F%E5%8F%AA%E9%A9%AC" }, { title: "按摩棒", value: "%E6%8C%89%E6%91%A9%E6%A3%92" }, { title: "拘束", value: "%E6%8B%98%E6%9D%9F" }, { title: "全高清 (FHD)", value: "%E5%85%A8%E9%AB%98%E6%B8%85%20%28FHD%29" }, { title: "羞耻", value: "%E7%BE%9E%E8%80%BB" }, { title: "好屁股", value: "%E5%A5%BD%E5%B1%81%E8%82%A1" }, { title: "出道作", value: "%E5%87%BA%E9%81%93%E4%BD%9C" }, { title: "美丽的胸部", value: "%E7%BE%8E%E4%B8%BD%E7%9A%84%E8%83%B8%E9%83%A8" }, { title: "S1 NO.1 STYLE", value: "S1%20NO.1%20STYLE" }, { title: "Madonna", value: "Madonna" }, { title: "接吻", value: "%E6%8E%A5%E5%90%BB" }, { title: "强制口交", value: "%E5%BC%BA%E5%88%B6%E5%8F%A3%E4%BA%A4" }, { title: "屁股偏好", value: "%E5%B1%81%E8%82%A1%E5%81%8F%E5%A5%BD" }, { title: "玩具", value: "%E7%8E%A9%E5%85%B7" }, { title: "乱交", value: "%E4%B9%B1%E4%BA%A4" }, { title: "女同性恋", value: "%E5%A5%B3%E5%90%8C%E6%80%A7%E6%81%8B" }, { title: "未经审查", value: "%E6%9C%AA%E7%BB%8F%E5%AE%A1%E6%9F%A5" }, { title: "淫语", value: "%E6%B7%AB%E8%AF%AD" }, { title: "奇闻趣事", value: "%E5%A5%87%E9%97%BB%E8%B6%A3%E4%BA%8B" }, { title: "肛门", value: "%E8%82%9B%E9%97%A8" }, { title: "风俗娘", value: "%E9%A3%8E%E4%BF%97%E5%A8%98" }, { title: "泳装", value: "%E6%B3%B3%E8%A3%85" }, { title: "已婚女人", value: "%E5%B7%B2%E5%A9%9A%E5%A5%B3%E4%BA%BA" }, { title: "主观视角", value: "%E4%B8%BB%E8%A7%82%E8%A7%86%E8%A7%92" }, { title: "69", value: "69" }, { title: "丝袜", value: "%E4%B8%9D%E8%A2%9C" }, { title: "捆绑", value: "%E6%8D%86%E7%BB%91" }, { title: "吹", value: "%E5%90%B9" }, { title: "按摩", value: "%E6%8C%89%E6%91%A9" }, { title: "按摩油", value: "%E6%8C%89%E6%91%A9%E6%B2%B9" }, { title: "指插", value: "%E6%8C%87%E6%8F%92" }, { title: "各种职业", value: "%E5%90%84%E7%A7%8D%E8%81%8C%E4%B8%9A" }, { title: "校服", value: "%E6%A0%A1%E6%9C%8D" }, { title: "原来的", value: "%E5%8E%9F%E6%9D%A5%E7%9A%84" }, { title: "贫乳", value: "%E8%B4%AB%E4%B9%B3" }, { title: "超薄格", value: "%E8%B6%85%E8%96%84%E6%A0%BC" }, { title: "母亲", value: "%E6%AF%8D%E4%BA%B2" }, { title: "极限高潮", value: "%E6%9E%81%E9%99%90%E9%AB%98%E6%BD%AE" }, { title: "姐妹", value: "%E5%A7%90%E5%A6%B9" }, { title: "女教师", value: "%E5%A5%B3%E6%95%99%E5%B8%88" }, { title: "吞精", value: "%E5%90%9E%E7%B2%BE" }, { title: "巨乳偏好", value: "%E5%B7%A8%E4%B9%B3%E5%81%8F%E5%A5%BD" }, { title: "HHHグループ", value: "HHH%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97" }, { title: "年糕", value: "%E5%B9%B4%E7%B3%95" }, { title: "SM", value: "SM" }, { title: "ティッシュ", value: "%E3%83%86%E3%82%A3%E3%83%83%E3%82%B7%E3%83%A5" }, { title: "野外露出", value: "%E9%87%8E%E5%A4%96%E9%9C%B2%E5%87%BA" }] }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { id: "loadResource", title: "播放资源", description: "播放时直通分集 m3u8 地址并附播放头", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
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

var HOST = "https://lissav.vip";
var HOSTS = ["https://lissav.vip", "https://lissav.net"];
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";
var LANGS = ["zh-CN", "ja", "en", "zh-HK"];
var FIXED = [
  { id: "new", name: "最新发布", path: "/videos/new-releases" },
  { id: "recent", name: "最近更新", path: "/videos/recent" },
  { id: "hot_today", name: "今日热门", path: "/videos/hot/today" },
  { id: "hot_week", name: "本周热门", path: "/videos/hot/week" },
  { id: "hot_month", name: "本月热门", path: "/videos/hot/month" },
  { id: "tag_cn", name: "中文字幕", path: "/videos/tag/%E4%B8%AD%E6%96%87%E5%AD%97%E5%B9%95" },
  { id: "tag_leak", name: "无码流出", path: "/videos/tag/%E6%97%A0%E7%A0%81%E6%B5%81%E5%87%BA" },
  { id: "genre_juru", name: "巨乳", path: "/videos/genre/%E5%B7%A8%E4%B9%B3" },
  { id: "genre_dpg", name: "大屁股", path: "/videos/genre/%E5%A4%A7%E5%B1%81%E8%82%A1" },
  { id: "genre_hpg", name: "好屁股", path: "/videos/genre/%E5%A5%BD%E5%B1%81%E8%82%A1" },
  { id: "genre_meiru", name: "美乳", path: "/videos/genre/%E7%BE%8E%E4%B9%B3" },
  { id: "genre_juru_pref", name: "巨乳偏好", path: "/videos/genre/%E5%B7%A8%E4%B9%B3%E5%81%8F%E5%A5%BD" },
  { id: "genre_pg_pref", name: "屁股偏好", path: "/videos/genre/%E5%B1%81%E8%82%A1%E5%81%8F%E5%A5%BD" }
];
// 题材/标签 slug 按语言本地化（2026-12-08 猫源实测：站方各语言 genre slug 不同，
// zh slug 在 ja/en 页返回空；null = 该语言无对应 slug，该分类回落 zh-CN 页）
var GENRE_MAP = {"69":{"ja":"69","en":null,"zh-HK":"69"},"高清":{"ja":"高解像度","en":"Hd","zh-HK":"高清"},"单体作品":{"ja":"単独で完成する作品","en":"Individual","zh-HK":"單體作品"},"独家":{"ja":"独占的なもの","en":"Exclusive","zh-HK":"獨家"},"中出":{"ja":"中出し","en":"Creampie","zh-HK":"中出"},"巨乳":{"ja":"巨乳","en":"Big Breast","zh-HK":"巨乳"},"人妻":{"ja":"人妻","en":"Wife","zh-HK":"人妻"},"无码流出":{"ja":"ノーコードで流出","en":"Uncensored leak","zh-HK":"無碼流出"},"素人":{"ja":"素人","en":"Ordinary Person","zh-HK":"素人"},"熟女":{"ja":"熟女","en":"Mature Woman","zh-HK":"熟女"},"美少女":{"ja":"美しい少女","en":"Pretty Girl","zh-HK":"美少女"},"口交":{"ja":"オーラルセックス","en":"Oral Sex","zh-HK":"口交"},"薄格":{"ja":"薄い格子","en":"Slim Pixelated","zh-HK":"薄格"},"自拍":{"ja":"セルフィー","en":"Selfie","zh-HK":"自拍"},"痴女":{"ja":"痴女","en":"Slut","zh-HK":"痴女"},"多人运动":{"ja":"複数人で行うスポーツ","en":"Orgy","zh-HK":"多人運動"},"骑乘":{"ja":"乗馬","en":"Ride","zh-HK":"騎乘"},"苗条":{"ja":"スリム","en":"Slim","zh-HK":"苗條"},"潮吹":{"ja":null,"en":"Squirting","zh-HK":"潮吹"},"4K":{"ja":"4K","en":"4K","zh-HK":"4K"},"NTR":{"ja":"NTR","en":"Ntr","zh-HK":"NTR"},"美乳":{"ja":"美しい胸","en":"Beautiful Breast","zh-HK":"美乳"},"乳交":{"ja":"母乳交渉","en":"Tit Job","zh-HK":"乳交"},"中文字幕":{"ja":"中国語字幕","en":null,"zh-HK":"中文字幕"},"女高中生":{"ja":"女子高校生","en":"High School Girl","zh-HK":"女高中生"},"4小时以上":{"ja":"4時間以上","en":"4 Hours Or More","zh-HK":"4小時以上"},"颜射":{"ja":"顔射","en":"Bukkake","zh-HK":"顏射"},"淫乱":{"ja":"放蕩","en":"Promiscuou","zh-HK":"淫亂"},"企划":{"ja":"企画案","en":"Planning","zh-HK":"企劃"},"业馀":{"ja":"アマチュア","en":null,"zh-HK":"業餘"},"剧情":{"ja":"プロット","en":"Plot","zh-HK":"劇情"},"手淫":{"ja":"自慰行為","en":"Masturbation","zh-HK":"手淫"},"饼":{"ja":"パンケーキ","en":null,"zh-HK":"餅"},"乱伦":{"ja":"近親相姦","en":"Incest","zh-HK":"亂倫"},"搭讪":{"ja":"声をかける","en":"Hit On Girl","zh-HK":"搭訕"},"妄想":{"ja":"妄想","en":"Delusion","zh-HK":"妄想"},"合集":{"ja":"コレクション","en":"Collection","zh-HK":"合集"},"恋物癖":{"ja":"オブセッション","en":"Fetish","zh-HK":"戀物癖"},"姐姐":{"ja":"お姉ちゃん","en":"Elder Sister","zh-HK":"姐姐"},"纪录片":{"ja":"ドキュメンタリー","en":"Documentary","zh-HK":"紀錄片"},"仅送货":{"ja":"配送のみ","en":"Delivery Only","zh-HK":"僅送貨"},"偷拍":{"ja":"こっそり撮影する","en":"Sneak Shot","zh-HK":"偷拍"},"舔阴":{"ja":"陰部を舐める","en":"Cunnilingu","zh-HK":"舔陰"},"制服":{"ja":"制服","en":"Uniform","zh-HK":"制服"},"羞辱":{"ja":"恥をかかせること","en":"Humiliation","zh-HK":"羞辱"},"角色扮演":{"ja":"ロールプレイ","en":"Cosplay","zh-HK":"角色扮演"},"剃毛":{"ja":"ひげを剃る","en":"Shaving","zh-HK":"剃毛"},"OL":{"ja":"OL","en":"Ol","zh-HK":"OL"},"不伦":{"ja":"不倫","en":"Adultery","zh-HK":"不倫"},"女大学生":{"ja":"女子大学生","en":"Female College Student","zh-HK":"女大學生"},"自慰":{"ja":"自慰","en":"Masturbate","zh-HK":"自慰"},"辣妹":{"ja":"辛い女の子","en":"Hot Girl","zh-HK":"辣妹"},"大屁股":{"ja":"でかいお尻","en":"Big A","zh-HK":"大屁股"},"小只马":{"ja":"小さな馬","en":"Petite","zh-HK":"小隻馬"},"按摩棒":{"ja":"マッサージ棒","en":"Vibrator","zh-HK":"按摩棒"},"拘束":{"ja":"束縛","en":"Restraint","zh-HK":"拘束"},"全高清 (FHD)":{"ja":"フルハイデファインション（FHD）","en":"Full Hd (Fhd)","zh-HK":"全高清 (FHD)"},"羞耻":{"ja":"恥ずかしさ","en":"Shame","zh-HK":"羞恥"},"好屁股":{"ja":"いいお尻","en":null,"zh-HK":"好屁股"},"出道作":{"ja":"デビュー作","en":"Debut","zh-HK":"出道作"},"美丽的胸部":{"ja":"美しい胸","en":"Beautiful Breast","zh-HK":"美麗的胸部"},"S1 NO.1 STYLE":{"ja":"S1 NO.1 STYLE","en":"S1 NO.1 STYLE","zh-HK":"S1 NO.1 STYLE"},"Madonna":{"ja":"マドンナ","en":"Madonna","zh-HK":"Madonna"},"接吻":{"ja":"キス","en":"Ki","zh-HK":"接吻"},"强制口交":{"ja":"強制的なオーラルセックス","en":"Forced Blowjob","zh-HK":"強制口交"},"屁股偏好":{"ja":"お尻の好み","en":"Butt Fetish","zh-HK":"屁股偏好"},"玩具":{"ja":"おもちゃ","en":"Toy","zh-HK":"玩具"},"乱交":{"ja":"無秩序な性交渉","en":"Orgy","zh-HK":"亂交"},"女同性恋":{"ja":"レズビアン","en":"Lesbian","zh-HK":"女同性戀"},"未经审查":{"ja":"審査を経ていない","en":null,"zh-HK":"未經審查"},"淫语":{"ja":"わいせつな言葉","en":"Dirty Talk","zh-HK":"淫語"},"奇闻趣事":{"ja":"奇妙で興味深い話","en":null,"zh-HK":"奇聞趣事"},"肛门":{"ja":"肛門","en":"Anu","zh-HK":"肛門"},"风俗娘":{"ja":"風俗娘","en":"Prostitute","zh-HK":"風俗娘"},"泳装":{"ja":"水着","en":"Swimsuit","zh-HK":"泳裝"},"已婚女人":{"ja":"既婚女性","en":null,"zh-HK":"已婚女人"},"主观视角":{"ja":"主観的な視点","en":"Subjective Perspective","zh-HK":"主觀視角"},"丝袜":{"ja":"ストッキング","en":"Pantyhose","zh-HK":"絲襪"},"捆绑":{"ja":null,"en":"Tied Up","zh-HK":"捆綁"},"按摩":{"ja":"マッサージ","en":"Massage","zh-HK":"按摩"},"吹":{"ja":"吹く","en":null,"zh-HK":"吹"},"按摩油":{"ja":"マッサージオイル","en":"Massage Oil","zh-HK":"按摩油"},"指插":{"ja":"指を挿入する","en":"Fingering","zh-HK":"指插"},"各种职业":{"ja":"さまざまな職業","en":"Various Occupation","zh-HK":"各種職業"},"校服":{"ja":"制服","en":"Uniform","zh-HK":"校服"},"原来的":{"ja":"元の","en":null,"zh-HK":"原來的"},"贫乳":{"ja":"貧乳","en":"Small Breast","zh-HK":"貧乳"},"超薄格":{"ja":"超薄型フレーム","en":"Ultra Slim Pixelated","zh-HK":"超薄格"},"母亲":{"ja":"母親","en":"Mother","zh-HK":"母親"},"极限高潮":{"ja":"極限のクライマックス","en":"Extreme Orgasm","zh-HK":"極限高潮"},"姐妹":{"ja":"姉妹","en":"Sister","zh-HK":"姐妹"},"女教师":{"ja":"女性教師","en":"Female Teacher","zh-HK":"女教師"},"吞精":{"ja":"精を飲み込む","en":"Swallow Sperm","zh-HK":"吞精"},"巨乳偏好":{"ja":"巨乳が好まれる傾向","en":"Big Breast Fetish","zh-HK":"巨乳偏好"},"HHHグループ":{"ja":"HHHグループ","en":"HHHグループ","zh-HK":"HHHグループ"},"年糕":{"ja":"年糕","en":null,"zh-HK":null},"SM":{"ja":"SM","en":"Sm","zh-HK":"SM"},"ティッシュ":{"ja":"ティッシュ","en":"ティッシュ","zh-HK":"ティッシュ"},"野外露出":{"ja":null,"en":"Outdoor Exposure","zh-HK":"野外露出"}};
var TAG_MAP = {"中文字幕":{"ja":"中国語字幕","en":null,"zh-HK":"中文字幕"},"无码流出":{"ja":"ノーコードで流出","en":null,"zh-HK":"無碼流出"}};
function genreSlug(zhName, lang) { if (lang === "zh-CN") return zhName; var m = GENRE_MAP[zhName]; return (m && m[lang]) || null; }
function tagSlug(zhName, lang) { if (lang === "zh-CN") return zhName; var m = TAG_MAP[zhName]; return (m && m[lang]) || null; }
function fixedPath(f, lang) {
  if (f.id === "tag_cn" || f.id === "tag_leak") {
    var ts = tagSlug(f.name, lang);
    if (!ts) return null;
    return "/videos/tag/" + encodeURIComponent(ts);
  }
  if (f.id.indexOf("genre_") === 0) {
    var gs = genreSlug(f.name, lang);
    if (!gs) return null;
    return "/videos/genre/" + encodeURIComponent(gs);
  }
  return f.path;
}
var GENRES = [
  { v: "%E9%AB%98%E6%B8%85", n: "高清" },
  { v: "%E5%8D%95%E4%BD%93%E4%BD%9C%E5%93%81", n: "单体作品" },
  { v: "%E7%8B%AC%E5%AE%B6", n: "独家" },
  { v: "%E4%B8%AD%E5%87%BA", n: "中出" },
  { v: "%E5%B7%A8%E4%B9%B3", n: "巨乳" },
  { v: "%E4%BA%BA%E5%A6%BB", n: "人妻" },
  { v: "%E6%97%A0%E7%A0%81%E6%B5%81%E5%87%BA", n: "无码流出" },
  { v: "%E7%B4%A0%E4%BA%BA", n: "素人" },
  { v: "%E7%86%9F%E5%A5%B3", n: "熟女" },
  { v: "%E7%BE%8E%E5%B0%91%E5%A5%B3", n: "美少女" },
  { v: "%E5%8F%A3%E4%BA%A4", n: "口交" },
  { v: "%E8%96%84%E6%A0%BC", n: "薄格" },
  { v: "%E8%87%AA%E6%8B%8D", n: "自拍" },
  { v: "%E7%97%B4%E5%A5%B3", n: "痴女" },
  { v: "%E5%A4%9A%E4%BA%BA%E8%BF%90%E5%8A%A8", n: "多人运动" },
  { v: "%E9%AA%91%E4%B9%98", n: "骑乘" },
  { v: "%E8%8B%97%E6%9D%A1", n: "苗条" },
  { v: "%E6%BD%AE%E5%90%B9", n: "潮吹" },
  { v: "4K", n: "4K" },
  { v: "NTR", n: "NTR" },
  { v: "%E7%BE%8E%E4%B9%B3", n: "美乳" },
  { v: "%E4%B9%B3%E4%BA%A4", n: "乳交" },
  { v: "%E4%B8%AD%E6%96%87%E5%AD%97%E5%B9%95", n: "中文字幕" },
  { v: "%E5%A5%B3%E9%AB%98%E4%B8%AD%E7%94%9F", n: "女高中生" },
  { v: "4%E5%B0%8F%E6%97%B6%E4%BB%A5%E4%B8%8A", n: "4小时以上" },
  { v: "%E9%A2%9C%E5%B0%84", n: "颜射" },
  { v: "%E6%B7%AB%E4%B9%B1", n: "淫乱" },
  { v: "%E4%BC%81%E5%88%92", n: "企划" },
  { v: "%E4%B8%9A%E9%A6%80", n: "业馀" },
  { v: "%E5%89%A7%E6%83%85", n: "剧情" },
  { v: "%E6%89%8B%E6%B7%AB", n: "手淫" },
  { v: "%E9%A5%BC", n: "饼" },
  { v: "%E4%B9%B1%E4%BC%A6", n: "乱伦" },
  { v: "%E6%90%AD%E8%AE%AA", n: "搭讪" },
  { v: "%E5%A6%84%E6%83%B3", n: "妄想" },
  { v: "%E5%90%88%E9%9B%86", n: "合集" },
  { v: "%E6%81%8B%E7%89%A9%E7%99%96", n: "恋物癖" },
  { v: "%E5%A7%90%E5%A7%90", n: "姐姐" },
  { v: "%E7%BA%AA%E5%BD%95%E7%89%87", n: "纪录片" },
  { v: "%E4%BB%85%E9%80%81%E8%B4%A7", n: "仅送货" },
  { v: "%E5%81%B7%E6%8B%8D", n: "偷拍" },
  { v: "%E8%88%94%E9%98%B4", n: "舔阴" },
  { v: "%E5%88%B6%E6%9C%8D", n: "制服" },
  { v: "%E7%BE%9E%E8%BE%B1", n: "羞辱" },
  { v: "%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94", n: "角色扮演" },
  { v: "%E5%89%83%E6%AF%9B", n: "剃毛" },
  { v: "OL", n: "OL" },
  { v: "%E4%B8%8D%E4%BC%A6", n: "不伦" },
  { v: "%E5%A5%B3%E5%A4%A7%E5%AD%A6%E7%94%9F", n: "女大学生" },
  { v: "%E8%87%AA%E6%85%B0", n: "自慰" },
  { v: "%E8%BE%A3%E5%A6%B9", n: "辣妹" },
  { v: "%E5%A4%A7%E5%B1%81%E8%82%A1", n: "大屁股" },
  { v: "%E5%B0%8F%E5%8F%AA%E9%A9%AC", n: "小只马" },
  { v: "%E6%8C%89%E6%91%A9%E6%A3%92", n: "按摩棒" },
  { v: "%E6%8B%98%E6%9D%9F", n: "拘束" },
  { v: "%E5%85%A8%E9%AB%98%E6%B8%85%20%28FHD%29", n: "全高清 (FHD)" },
  { v: "%E7%BE%9E%E8%80%BB", n: "羞耻" },
  { v: "%E5%A5%BD%E5%B1%81%E8%82%A1", n: "好屁股" },
  { v: "%E5%87%BA%E9%81%93%E4%BD%9C", n: "出道作" },
  { v: "%E7%BE%8E%E4%B8%BD%E7%9A%84%E8%83%B8%E9%83%A8", n: "美丽的胸部" },
  { v: "S1%20NO.1%20STYLE", n: "S1 NO.1 STYLE" },
  { v: "Madonna", n: "Madonna" },
  { v: "%E6%8E%A5%E5%90%BB", n: "接吻" },
  { v: "%E5%BC%BA%E5%88%B6%E5%8F%A3%E4%BA%A4", n: "强制口交" },
  { v: "%E5%B1%81%E8%82%A1%E5%81%8F%E5%A5%BD", n: "屁股偏好" },
  { v: "%E7%8E%A9%E5%85%B7", n: "玩具" },
  { v: "%E4%B9%B1%E4%BA%A4", n: "乱交" },
  { v: "%E5%A5%B3%E5%90%8C%E6%80%A7%E6%81%8B", n: "女同性恋" },
  { v: "%E6%9C%AA%E7%BB%8F%E5%AE%A1%E6%9F%A5", n: "未经审查" },
  { v: "%E6%B7%AB%E8%AF%AD", n: "淫语" },
  { v: "%E5%A5%87%E9%97%BB%E8%B6%A3%E4%BA%8B", n: "奇闻趣事" },
  { v: "%E8%82%9B%E9%97%A8", n: "肛门" },
  { v: "%E9%A3%8E%E4%BF%97%E5%A8%98", n: "风俗娘" },
  { v: "%E6%B3%B3%E8%A3%85", n: "泳装" },
  { v: "%E5%B7%B2%E5%A9%9A%E5%A5%B3%E4%BA%BA", n: "已婚女人" },
  { v: "%E4%B8%BB%E8%A7%82%E8%A7%86%E8%A7%92", n: "主观视角" },
  { v: "69", n: "69" },
  { v: "%E4%B8%9D%E8%A2%9C", n: "丝袜" },
  { v: "%E6%8D%86%E7%BB%91", n: "捆绑" },
  { v: "%E5%90%B9", n: "吹" },
  { v: "%E6%8C%89%E6%91%A9", n: "按摩" },
  { v: "%E6%8C%89%E6%91%A9%E6%B2%B9", n: "按摩油" },
  { v: "%E6%8C%87%E6%8F%92", n: "指插" },
  { v: "%E5%90%84%E7%A7%8D%E8%81%8C%E4%B8%9A", n: "各种职业" },
  { v: "%E6%A0%A1%E6%9C%8D", n: "校服" },
  { v: "%E5%8E%9F%E6%9D%A5%E7%9A%84", n: "原来的" },
  { v: "%E8%B4%AB%E4%B9%B3", n: "贫乳" },
  { v: "%E8%B6%85%E8%96%84%E6%A0%BC", n: "超薄格" },
  { v: "%E6%AF%8D%E4%BA%B2", n: "母亲" },
  { v: "%E6%9E%81%E9%99%90%E9%AB%98%E6%BD%AE", n: "极限高潮" },
  { v: "%E5%A7%90%E5%A6%B9", n: "姐妹" },
  { v: "%E5%A5%B3%E6%95%99%E5%B8%88", n: "女教师" },
  { v: "%E5%90%9E%E7%B2%BE", n: "吞精" },
  { v: "%E5%B7%A8%E4%B9%B3%E5%81%8F%E5%A5%BD", n: "巨乳偏好" },
  { v: "HHH%E3%82%B0%E3%83%AB%E3%83%BC%E3%83%97", n: "HHHグループ" },
  { v: "%E5%B9%B4%E7%B3%95", n: "年糕" },
  { v: "SM", n: "SM" },
  { v: "%E3%83%86%E3%82%A3%E3%83%83%E3%82%B7%E3%83%A5", n: "ティッシュ" },
  { v: "%E9%87%8E%E5%A4%96%E9%9C%B2%E5%87%BA", n: "野外露出" }
];

function t(v) {
  return String(v == null ? "" : v).trim();
}

function unescapeHtml(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); });
}

function cleanLabel(s) {
  return unescapeHtml(String(s || "").replace(/<[^>]+>/g, ""))
    .replace(/[\r\n\t]+/g, " ").replace(/[$#]/g, "").trim();
}

function absUrl(u, host) {
  u = t(u);
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return host + u;
  return u;
}

function htmlHeaders(host, lang) {
  return {
    "User-Agent": UA,
    "Referer": host + "/asian/" + lang + "/",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
  };
}

async function fetchOnce(url, headers) {
  try {
    var res = await Widget.http.get(url, { headers: headers });
    if (res && res.status && res.status !== 200) return "";
    var body = res && res.data != null ? String(res.data) : "";
    return body;
  } catch (e) { return ""; }
}

// 猫源 getHtml 口径：顺序 host 轮询（vip → net），2 轮，共 4 次尝试
async function getHtml(path, lang) {
  var url = t(path);
  if (url.indexOf("//") === 0) url = "https:" + url;
  else if (url.charAt(0) === "/") url = HOST + url;
  var cands = [url];
  for (var hi = 0; hi < HOSTS.length; hi++) {
    if (url.indexOf(HOSTS[hi] + "/") === 0) {
      var rest = url.slice(HOSTS[hi].length);
      cands = [HOSTS[0] + rest, HOSTS[1] + rest];
      break;
    }
  }
  for (var round = 0; round < 2; round++) {
    for (var ci = 0; ci < cands.length; ci++) {
      var d = await fetchOnce(cands[ci], htmlHeaders(HOST, lang || "zh-CN"));
      if (d) return d;
    }
  }
  return "";
}

function parseCards(html) {
  var items = [];
  var seen = {};
  var re = /<a class="streamit-video-card__media-link" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  var m;
  while ((m = re.exec(String(html || "")))) {
    var href = m[1];
    var inner = m[2];
    var cm = href.match(/\/video\/cid\/([A-Za-z0-9_-]+)/);
    if (!cm) continue;
    var cid = cm[1];
    if (cid.indexOf("__") >= 0 || seen[href]) continue;
    seen[href] = 1;
    var imgM = inner.match(/<img[^>]+src="([^"]+)"[^>]*>/i);
    var altM = inner.match(/alt="([^"]*)"/i);
    var pic = imgM ? imgM[1] : "";
    var title = altM ? cleanLabel(altM[1]) : cid;
    var durl = absUrl(href, HOST);
    var picUrl = pic ? absUrl(pic, HOST) : "";
    items.push({
      id: durl,
      type: "url",
      title: title || cid,
      posterPath: picUrl,
      coverUrl: picUrl,
      backdropPath: picUrl,
      link: durl,
      description: cid,
      mediaType: "movie"
    });
  }
  return items;
}

function emptyItem(msg) {
  return [{ id: "empty", type: "url", title: msg || "没有找到相关内容" }];
}

function findFixed(cat) {
  for (var i = 0; i < FIXED.length; i++) {
    if (FIXED[i].id === cat) return FIXED[i];
  }
  return null;
}

function pickLang(params) {
  var lang = t(params && params.lang);
  for (var i = 0; i < LANGS.length; i++) {
    if (LANGS[i] === lang) return lang;
  }
  return "zh-CN";
}

async function loadList(params) {
  params = params || {};
  var taxId = t(params.peopleId || params.genreId || params.url || params.link || "");
  if (taxId && (TAX_ACTRESS_RE.test(taxId) || TAX_GENRE_RE.test(taxId))) {
    try { var td = await taxRoute(taxId); return td.relatedItems || []; } catch (e) { return []; }
  }
  var cat = t(params.cat || "new");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var lang = pickLang(params);
  var base = "";
  var f = findFixed(cat);
  if (f) {
    base = fixedPath(f, lang);
    if (!base) { lang = "zh-CN"; base = f.path; }
  } else if (cat === "genre") {
    var sub = t(params.sub || "");
    if (!sub) sub = GENRES[0].v;
    var zhName = sub;
    try { zhName = decodeURIComponent(sub); } catch (e) { zhName = sub; }
    var gs2 = genreSlug(zhName, lang);
    if (gs2) base = "/videos/genre/" + encodeURIComponent(gs2);
    else { lang = "zh-CN"; base = "/videos/genre/" + sub; }
  } else base = "/videos/new-releases";
  var path = "/asian/" + lang + base + (page > 1 ? "/page/" + page : "");
  try {
    var html = await getHtml(path, lang);
    var list = parseCards(html);
    return list.length ? list : emptyItem();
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

// 搜索：站内接口 /asian/{lang}/videos/search/<关键词>（首页 JS SEARCH_URL_TMPL__ 实测；
// 搜 SSIS 回 12 条，翻页 /page/N 到 160）；卡片与列表页相同，复用 parseCards
async function search(params) {
  params = params || {};
  var wd = pickKeyword(params);
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var lang = pickLang(params);
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词搜索" }];
  var path = "/asian/" + lang + "/videos/search/" + encodeURIComponent(wd) + (page > 1 ? "/page/" + page : "");
  try {
    var html = await getHtml(path, lang);
    var list = parseCards(html);
    return list.length ? list : emptyItem("没有找到相关影片");
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

// ---- 播单展开：master 按 RESOLUTION 分档，媒体播单 SPS/tkhd 实测档位（2026-12-08）----
// 站方 playlist 混排 master 与媒体播单，旧版首条一律叫“高清”是错标；现逐条展开、
// 按真实高度出线，竖屏标 WxH竖屏；有 720p+ 档只留 720p+，否则只留最高档。
function strBytes(str) {
  var out = new Uint8Array(String(str || "").length);
  for (var i = 0; i < out.length; i++) out[i] = str.charCodeAt(i) & 255;
  return out;
}
async function fetchBytes(url, referer, end) {
  try {
    var res = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer || "", "Range": "bytes=0-" + (end || 262143) } });
    if (!res || (res.status !== 200 && res.status !== 206)) return null;
    var d = res.data;
    var bytes = typeof d === "string" ? strBytes(d) : (d instanceof Uint8Array ? d : new Uint8Array(0));
    var hd = res.headers || {};
    var cr = String(hd["content-range"] || hd["Content-Range"] || "");
    var total = parseInt((cr.match(/\/(\d+)\s*$/) || [])[1] || "", 10) || bytes.length;
    return { bytes: bytes, total: total };
  } catch (e) { return null; }
}
function brBit(st) { var byte = st.b[st.pos >> 3] || 0; var v = (byte >> (7 - (st.pos & 7))) & 1; st.pos++; return v; }
function brU(st, n) { var v = 0; for (var i = 0; i < n; i++) v = (v << 1) | brBit(st); return v; }
function brUe(st) { var z = 0; while (z < 32 && brBit(st) === 0) z++; return (1 << z) - 1 + brU(st, z); }
function brSe(st) { var v = brUe(st); return (v & 1) ? (v + 1) >> 1 : -(v >> 1); }
function parseSpsR(rbsp) {
  try {
    if (!rbsp || rbsp.length < 4) return null;
    var st = { b: rbsp, pos: 0 };
    var profile = brU(st, 8); if (!profile) return null;
    brU(st, 8); brU(st, 8); brUe(st);
    var chroma = 1; var separate = 0;
    if ([100, 110, 122, 244, 44, 83, 86, 118, 128, 138, 139, 134, 135].indexOf(profile) >= 0) {
      chroma = brUe(st); if (chroma === 3) separate = brBit(st);
      brUe(st); brUe(st); brBit(st);
      if (brBit(st)) {
        var count = chroma !== 3 ? 8 : 12;
        for (var i = 0; i < count; i++) if (brBit(st)) { var size = i < 6 ? 16 : 64; var last = 8; var next = 8; for (var j = 0; j < size; j++) { if (next) { var d = brSe(st); next = (last + d + 256) % 256; } last = next || last; } }
      }
    }
    brUe(st);
    var pocType = brUe(st);
    if (pocType === 0) brUe(st); else if (pocType === 1) { brBit(st); brSe(st); brSe(st); var n = brUe(st); for (var k = 0; k < n; k++) brSe(st); }
    brUe(st); brBit(st);
    var wMbs = brUe(st) + 1; var hMap = brUe(st) + 1;
    var frameOnly = brBit(st);
    if (!frameOnly) brBit(st);
    brBit(st);
    var cl = 0; var cr = 0; var ct = 0; var cb = 0;
    if (brBit(st)) { cl = brUe(st); cr = brUe(st); ct = brUe(st); cb = brUe(st); }
    var subW = 1; var subH = 1;
    if (chroma === 1) { subW = 2; subH = 2; } else if (chroma === 2) { subW = 2; subH = 1; }
    if (separate) { subW = 1; subH = 1; }
    var cropX = chroma === 0 ? 1 : subW;
    var cropY = chroma === 0 ? (2 - frameOnly) : subH * (2 - frameOnly);
    var w = wMbs * 16 - cropX * (cl + cr);
    var h = (2 - frameOnly) * hMap * 16 - cropY * (ct + cb);
    return w > 0 && h > 0 ? { w: w, h: h } : null;
  } catch (e) { return null; }
}
function rbspFromNalR(bytes, start, end) {
  var out = [];
  for (var i = start; i < end; i++) {
    if (i + 2 < end && bytes[i] === 0 && bytes[i + 1] === 0 && bytes[i + 2] === 3) { out.push(0, 0); i += 2; } else out.push(bytes[i]);
  }
  return new Uint8Array(out);
}
function findSpsDimsR(bytes) {
  if (!bytes || !bytes.length) return null;
  var starts = [];
  for (var i = 0; i + 3 < bytes.length; i++) {
    if (i + 4 < bytes.length && bytes[i] === 0 && bytes[i + 1] === 0 && bytes[i + 2] === 0 && bytes[i + 3] === 1) { starts.push(i + 4); i += 3; }
    else if (bytes[i] === 0 && bytes[i + 1] === 0 && bytes[i + 2] === 1) { starts.push(i + 3); i += 2; }
  }
  for (var s2 = 0; s2 < starts.length; s2++) {
    var p = starts[s2];
    var nalType = bytes[p] & 31;
    if (nalType !== 7) continue;
    var end = s2 + 1 < starts.length ? starts[s2 + 1] - 4 : Math.min(bytes.length, p + 200);
    var dims = parseSpsR(rbspFromNalR(bytes, p + 1, end));
    if (dims) return dims;
  }
  for (var j = 0; j + 4 < bytes.length; j++) {
    if (bytes[j] === 0x61 && bytes[j + 1] === 0x76 && bytes[j + 2] === 0x63 && bytes[j + 3] === 0x43) {
      var len = (bytes[j + 9] << 8) | bytes[j + 10];
      if (len > 0 && len < 200) { var d2 = parseSpsR(rbspFromNalR(bytes, j + 11, j + 11 + len)); if (d2) return d2; }
    }
  }
  return null;
}
function findTkhdDimsR(bytes) {
  if (!bytes) return null;
  for (var i = 0; i + 8 < bytes.length; i++) {
    if (bytes[i] === 0x74 && bytes[i + 1] === 0x6b && bytes[i + 2] === 0x68 && bytes[i + 3] === 0x64) {
      var size = (bytes[i - 4] << 24) | (bytes[i - 3] << 16) | (bytes[i - 2] << 8) | bytes[i - 1];
      if (size >= 92 && i - 4 + size <= bytes.length + 4) {
        var wOff = i - 4 + size - 8;
        var w = ((bytes[wOff] << 24) | (bytes[wOff + 1] << 16) | (bytes[wOff + 2] << 8) | bytes[wOff + 3]) / 65536;
        var h = ((bytes[wOff + 4] << 24) | (bytes[wOff + 5] << 16) | (bytes[wOff + 6] << 8) | bytes[wOff + 7]) / 65536;
        if (w > 0 && h > 0 && h < 5000) return { w: Math.round(w), h: Math.round(h) };
      }
    }
  }
  return null;
}
function tierLabelR(w, h) {
  if (!h) return "原画";
  if (w && w < h) return w + "x" + h + "竖屏";
  return h + "p";
}
function urlDimsR(url) {
  var m = String(url || "").match(/(\d{3,4})x(\d{3,4})/);
  if (m) return { w: parseInt(m[1], 10), h: parseInt(m[2], 10) };
  var p = String(url || "").match(/(\d{3,4})p(?![0-9])/i);
  if (p) return { w: 0, h: parseInt(p[1], 10) };
  return null;
}
async function fetchTextR(url, referer) {
  try {
    var res = await Widget.http.get(url, { headers: { "User-Agent": UA, "Referer": referer || "" } });
    if (!res || (res.status !== 200 && res.status !== 206)) return "";
    return typeof res.data === "string" ? res.data : "";
  } catch (e) { return ""; }
}
async function probeVariantR(url, referer) {
  var txt = await fetchTextR(url, referer);
  if (!txt || txt.indexOf("#EXTM3U") < 0) return null;
  var lines = txt.split(/\r?\n/);
  var seg = ""; var dur = 0;
  for (var i = 0; i < lines.length; i++) {
    var ln = lines[i].trim();
    if (ln.indexOf("#EXTINF:") === 0) dur = parseFloat(ln.slice(8)) || 0;
    else if (ln && ln[0] !== "#") { seg = ln; break; }
  }
  if (!seg) return null;
  var segUrl = /^https?:\/\//i.test(seg) ? seg : new URL(seg, url).href;
  var got = await fetchBytes(segUrl, referer, 262143);
  if (!got) return null;
  var dims = findSpsDimsR(got.bytes) || findTkhdDimsR(got.bytes);
  var kbps = dur > 0 ? Math.round(got.total * 8 / dur / 1000) : 0;
  return { dims: dims, kbps: kbps };
}
async function expandEntryR(url, referer) {
  var txt = await fetchTextR(url, referer);
  if (!txt || txt.indexOf("#EXTM3U") < 0) {
    var ud = urlDimsR(url);
    return ud ? [{ label: tierLabelR(ud.w, ud.h), url: url, h: ud.h, kbps: 0, master: false }] : [{ label: "HLS", url: url, h: 0, kbps: 0, master: false }];
  }
  if (txt.indexOf("#EXT-X-STREAM-INF") >= 0) {
    var out = [];
    var lines = txt.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      if (ln.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
      var resM = ln.match(/RESOLUTION=(\d+)x(\d+)/i);
      var bwM = ln.match(/BANDWIDTH=(\d+)/i);
      var uri = "";
      for (var j = i + 1; j < lines.length; j++) { var u = lines[j].trim(); if (u && u[0] !== "#") { uri = u; break; } }
      if (!uri) continue;
      var abs = /^https?:\/\//i.test(uri) ? uri : new URL(uri, url).href;
      var w = resM ? parseInt(resM[1], 10) : 0;
      var h = resM ? parseInt(resM[2], 10) : 0;
      var kbps = bwM ? Math.round(parseInt(bwM[1], 10) / 1000) : 0;
      if (!h) {
        var pv = await probeVariantR(abs, referer);
        if (pv && pv.dims) { w = pv.dims.w; h = pv.dims.h; }
        if (pv && pv.kbps) kbps = pv.kbps;
      }
      out.push({ label: tierLabelR(w, h), url: abs, h: h, kbps: kbps, master: true });
    }
    if (out.length) return out;
  }
  var pv2 = await probeVariantR(url, referer);
  var dims = pv2 && pv2.dims ? pv2.dims : urlDimsR(url);
  var w2 = dims ? dims.w : 0;
  var h2 = dims ? dims.h : 0;
  return [{ label: h2 ? tierLabelR(w2, h2) : "HLS", url: url, h: h2, kbps: pv2 ? pv2.kbps : 0, master: false }];
}
async function expandPlaylistR(urls, referer) {
  var all = [];
  for (var i = 0; i < urls.length; i++) {
    var part = await expandEntryR(urls[i], referer);
    for (var j = 0; j < part.length; j++) all.push(part[j]);
  }
  var byH = {};
  for (var k = 0; k < all.length; k++) {
    var l = all[k];
    var key = l.h || l.url;
    var cur = byH[key];
    if (!cur || (l.master && !cur.master) || (l.master === cur.master && l.kbps > cur.kbps)) byH[key] = l;
  }
  var arr = [];
  for (var kk in byH) arr.push(byH[kk]);
  arr.sort(function (a, b) { return (b.h - a.h) || (b.kbps - a.kbps); });
  var hi = arr.filter(function (x) { return x.h >= 720; });
  if (hi.length) arr = hi;
  else arr = arr.slice(0, 1);
  return arr.slice(0, 6);
}

async function fetchStream(lang, uid) {
  if (!uid) return [];
  for (var round = 0; round < 2; round++) {
    for (var hi = 0; hi < HOSTS.length; hi++) {
      var host = HOSTS[hi];
      try {
        var res = await Widget.http.get(host + "/asian/" + lang + "/api/video/stream?video_uid=" + encodeURIComponent(uid), {
          headers: { "User-Agent": UA, "Referer": host + "/asian/" + lang + "/", "Accept": "application/json" }
        });
        if (res && res.status && res.status !== 200) continue;
        var d = res && res.data != null ? res.data : null;
        if (d == null) continue;
        var j = d;
        if (typeof d === "string") {
          try { j = JSON.parse(d); } catch (e) { continue; }
        }
        if (j && Array.isArray(j.playlist)) {
          var pl = [];
          for (var i = 0; i < j.playlist.length; i++) {
            var e = j.playlist[i];
            if (e && e.url) pl.push(e.url);
          }
          if (pl.length) return pl;
        }
      } catch (e) { /* try next host */ }
    }
  }
  return [];
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|studios?|category)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|stars?|star|performers?|models?|pornstars?|makers?|labels?|studios?|all|全部|分类|演员|标签|女优|题材|片商|更多|More)$/i;

function taxRealWorks(works) {
  var out = [];
  for (var i = 0; i < works.length; i++) {
    var w = works[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip" && w.id !== "supjav-diag-parse" && String(w.id || "").indexOf("supjav-diag") !== 0) out.push(w);
  }
  return out;
}

function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var baseHost = String(HOST || "").replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  var re = /<a[^>]+href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var href = m[1] || "";
    var name = String(m[2] || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) continue;
    var abs = absUrl(href, HOST);
    if (!/^https?:\/\//i.test(abs)) continue;
    var host = abs.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
    if (baseHost && host !== baseHost) continue;
    var after = abs.split(/\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\/|\/genres?\/|\/tags?\/|\/categor(?:y|ies)\/|\/category\/|\/labels?\/|\/makers?\/|\/studios?\//i)[1] || "";
    after = after.split("?")[0].split("#")[0].replace(/\/+$/, "");
    if (!after) continue;
    if (TAX_ACTRESS_RE.test(abs)) {
      if (seenP[name]) continue;
      seenP[name] = 1;
      if (peoples.length < 20) peoples.push({ id: abs, title: name, name: name, link: abs, role: "演员" });
    } else if (TAX_GENRE_RE.test(abs)) {
      if (seenG[name]) continue;
      seenG[name] = 1;
      if (genreItems.length < 20) genreItems.push({ id: abs, title: name, link: abs });
    }
    if (peoples.length >= 20 && genreItems.length >= 20) break;
  }
  return { peoples: peoples, genreItems: genreItems };
}

// v1.0.4：演员/分类/标签/工作室页本身就是列表页，直接取该页（已实测干净），不再走搜索回落。
async function taxBareName(name) {
  var tries = [
    "/asian/zh-CN/videos/actor/" + encodeURIComponent(name),
    "/asian/zh-CN/videos/genre/" + encodeURIComponent(name)
  ];
  for (var i = 0; i < tries.length; i++) {
    try {
      var h = await getHtml(tries[i], "zh-CN");
      if (h) {
        var w = parseCards(h);
        var real = taxRealWorks(w);
        if (real.length) {
          return { id: HOST + tries[i], type: "detail", mediaType: "movie", title: name, link: HOST + tries[i], description: "演员/分类 · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real };
        }
      }
    } catch (e) {}
  }
  var sw = [];
  try { sw = await search({ keyword: name, page: 1 }); } catch (e2) { sw = []; }
  if (!Array.isArray(sw)) sw = [];
  var sreal = taxRealWorks(sw);
  return { id: "search:" + name, type: "detail", mediaType: "movie", title: name, link: "search:" + name, description: "搜索 · 共 " + sreal.length + " 部作品", videoUrl: "", childItems: [], relatedItems: sreal.length ? sreal : sw };
}
async function taxRoute(url) {
  var isActress = TAX_ACTRESS_RE.test(url);
  var slug = "";
  try { slug = decodeURIComponent((String(url).split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { slug = ""; }
  var taxPath = String(url).replace(/^https?:\/\/[^/]+\//, "");
  var works = [];
  try {
    if (/\/videos\/(actor|tag|genre|studio)\//i.test(url)) {
      var langM = url.match(/\/asian\/([^/]+)\//);
      var lang = (langM && langM[1]) || "zh-CN";
      var taxHtml = await getHtml(taxPath, lang);
      if (taxHtml) works = parseCards(taxHtml);
    }
  } catch (_) { works = []; }
  if (!works.length) {
    try {
      var gm = url.match(/\/videos\/genre\/([^/?#]+)/);
      if (gm) works = await loadList({ cat: "genre", sub: gm[1].split("/")[0], page: 1 });
    } catch (_) { works = []; }
  }
  if (!Array.isArray(works)) works = [];
  var realWorks = taxRealWorks(works);
  if (!realWorks.length && slug) {
    try {
      var sw = await search({ keyword: slug.replace(/-/g, " ") });
      if (Array.isArray(sw)) { works = sw; realWorks = taxRealWorks(sw); }
    } catch (_) {}
  }
  return {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: slug || (isActress ? "演员" : "分类"),
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}

async function loadDetail(link) {
  try {
    var durl = unwrapLink(link) || t(link);
    if (!durl) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    if (TAX_ACTRESS_RE.test(durl) || TAX_GENRE_RE.test(durl)) {
      return await taxRoute(durl);
    }
    if (durl.indexOf("http") !== 0 && durl.indexOf("/") < 0) {
      return await taxBareName(durl);
    }
    var langM = durl.match(/\/asian\/([^/]+)\//);
    var lang = (langM && langM[1]) || "zh-CN";
    if (LANGS.indexOf(lang) < 0) lang = "zh-CN";
    var cidM = durl.match(/\/video\/cid\/([^/?#]+)/);
    var cid = cidM ? cidM[1] : "";
    var html = await getHtml(durl, lang);
    if (!html) return { id: durl, type: "url", title: "详情获取失败", description: "页面无返回" };
    var tM = html.match(/<title>(.*?)<\/title>/i);
    var mainTitle = "";
    if (tM) mainTitle = cleanLabel(tM[1]).replace(/^LissAV\s*\|\s*/i, "").trim();
    if (!mainTitle) mainTitle = cid || "LissAV 视频";
    var posterPic = "";
    var ogM = html.match(/property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (ogM) posterPic = absUrl(ogM[1].trim(), HOST);
    var uidM = html.match(/var videoUid\s*=\s*"([^"]+)"/);
    var uid = uidM ? uidM[1] : "";
    var eps = [];
    var childItems = [];
    var pl = [];
    if (uid) {
      var rawPl = await fetchStream(lang, uid);
      var tiers = await expandPlaylistR(rawPl, durl);
      for (var i = 0; i < tiers.length; i++) {
        var nm = tiers[i].label;
        pl.push(tiers[i].url);
        eps.push({ name: nm, link: tiers[i].url });
        childItems.push({
          id: tiers[i].url,
          title: mainTitle + " " + nm,
          name: nm,
          mediaType: "movie",
          seasonNumber: 1,
          episodeNumber: i + 1,
          videoUrl: tiers[i].url,
          link: tiers[i].url
        });
      }
    }
    var result = {
      id: durl,
      type: "url",
      title: mainTitle,
      name: mainTitle,
      description: cid ? ("番号：" + cid) : "LissAV",
      mediaType: "movie",
      link: durl,
      coverUrl: posterPic,
      posterPath: posterPic,
      backdropPath: posterPic,
      playerType: "app"
    };
    if (eps.length) {
      var sEps = [];
      for (var si = 0; si < pl.length; si++) {
        sEps.push({ title: eps[si].name, videoUrl: pl[si], episodeNumber: si + 1 });
      }
      result.videoUrl = pl[0];
      result.episodes = eps;
      result.seasons = [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }];
      result.episodeItems = childItems;
      result.childItems = childItems;
    } else {
      result.description = (cid ? ("番号：" + cid + "\n") : "") + "未找到播放地址";
    }
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) result.peoples = tax.peoples;
    if (tax.genreItems.length) result.genreItems = tax.genreItems;
    var relAll = parseCards(html);
    var rel = [];
    for (var ri = 0; ri < relAll.length; ri++) {
      if (relAll[ri].description !== cid) rel.push(relAll[ri]);
      if (rel.length >= 12) break;
    }
    if (rel.length) result.relatedItems = rel;
    return result;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

function isVideoFormat(url) {
  var low = String(url || "").toLowerCase();
  return low.indexOf(".m3u8") >= 0 || low.indexOf(".mp4") >= 0 || low.indexOf(".flv") >= 0 || low.indexOf(".ts") >= 0;
}

// unwrapLink：App 可能把集对象直接传给 loadResource，String(对象) 得 "[object Object]"，
// 递归从对象/字符串/数组里抠出链接字符串，优先 videoUrl（集对象自带可播地址）。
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
    var h = new URL(String(raw || "")).hostname.toLowerCase();
    var exact = [];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["lissav.vip"];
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
    var _hn = ["HOST", "BASE", "SITE", "JN_HOST", "HOST_URL", "BASE_URL", "SITE_URL", "DOMAIN", "ORIGIN", "SITE_HOST", "MAIN_URL", "WEB_HOST", "API_HOST", "HOSTNAME"];
    for (var _hi = 0; _hi < _hn.length; _hi++) {
      try {
        var _hv = eval("typeof " + _hn[_hi] + ' !== "undefined" ? ' + _hn[_hi] + " : ''");
        if (_hv && String(_hv).indexOf("http") === 0) { host = String(_hv); break; }
      } catch (e2) {}
    }
  } catch (e) {}
  if (!host) {
    // 认不出自家域名时：AVDB/API 链接一律当外站
    if (/avdb/i.test(raw)) return false;
    return true;
  }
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
      var _lk0 = String(it.link || it.id || "");
      var _tt0 = String(it.title || "");
      if (_lk0.indexOf("/empty") >= 0 || _tt0.indexOf("没有找到") >= 0 || _tt0.indexOf("没有相关") >= 0 || _tt0.toLowerCase().indexOf("not found") >= 0) continue;
      var lk = String(it.link || it.id || "");
      var tt = String(it.title || "") + " " + lk;
      var cc = subExtractCode(tt).toLowerCase().replace(/[-_]/g, "");
      if (cc && cc === normCode) { target = lk; break; }
      if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
    }
    if (!target) return [];
    var rows = [];
    try {
      var rr = await loadResourceOrig({ link: target });
      if (rr && rr.length) rows = rr;
    } catch (e2) {}
    if (!rows.length) {
      try {
        var dd = await loadDetail(target);
        rows = avdbRowsFromDetail(dd);
      } catch (e3) {}
    }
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
  var raw = unwrapLink(params);
  if (!raw) return [];
  if (!isVideoFormat(raw)) return [];
  return [{ name: "播放", url: raw, playerType: "app", customHeaders: { "User-Agent": UA, "Referer": HOST + "/" } }];
}
