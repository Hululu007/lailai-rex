// v1.0.3：AVDB 样式详情：分类小卡片 genreItems + 点按路由（D 组，只做分类）
// 聚合短剧 for REX (lai_juheduanju v1.0.0)
// 来源：mira-cat 蜘蛛 py_juheduanju，聚合短剧平台：橙果。
// v1.0.4（2026-12-05）：用户令删狂飙——站方 ai.dramarush.tv 已 302 跳 moetales.com 改做 AI 写真，站内无短剧。
// v1.0.5（2026-12-05）：加 91/黄果/禁果/野果四平台（与猫源聚合同步）。
// v1.0.6（2026-12-05）：加黄瓜短剧（hguadj.com，Nuxt + c-api，与猫源聚合同步）。
// v1.0.7（2026-12-05）：加爱果短剧（aigo.me，Next.js + /api/ui，与猫源聚合同步；未登录仅 2 分钟试看）。
// v1.0.8（2026-12-05）：加黑桃短剧（heitaodj.com，MacCMS，与猫源聚合同步；免费专区可播，其余分类多为会员剧，播放器页无 player_aaaa 时回空）。
// v1.0.12（2026-12-06）：补柚子/黄桃/AiPorn/AI淫航/AI小视频/AIHI 六平台（与猫源聚合 14 平台同步）。
// 分类与子站结构与蜘蛛原样一致（30 个分类条目）；多集走 episodes + loadResource(stream) 模式。
// 七星登录的 AES-128-ECB 加密为纯 JS 实现（已与 Node crypto 对拍一致），其余平台逻辑与蜘蛛等价。

function _jhCat(plat, platName, cat, catName) {
  return {
    title: platName + "·" + catName,
    functionName: "loadList",
    cacheDuration: 180,
    params: [
      { name: "plat", title: "平台", type: "constant", value: plat },
      { name: "cat", title: "分类", type: "constant", value: cat },
      { name: "page", title: "页码", type: "page", value: "1" }
    ]
  };
}

WidgetMetadata = {
  id: "lai_juheduanju",
  title: "聚合短剧",
  description: "聚合短剧：橙果、91、黄果、禁果、野果、黄瓜、爱果、黑桃、柚子、黄桃、AiPorn、AI淫航、AI小视频、AIHI，多集短剧，播放实时解析",
  author: "lai",
  version: "1.0.12",
  requiredVersion: "0.0.1",
  site: "https://chengguodj.com",
  detailCacheDuration: 180,
  modules: [
    _jhCat("chengguo", "橙果", "home", "首页推荐"),
    _jhCat("chengguo", "橙果", "rank", "排行榜"),
    _jhCat("chengguo", "橙果", "yuanchuang", "原创"),
    _jhCat("chengguo", "橙果", "mogai", "魔改"),
    _jhCat("chengguo", "橙果", "manju", "漫剧"),
    _jhCat("chengguo", "橙果", "zhenren", "真人"),
    _jhCat("chengguo", "橙果", "aiduanju", "AI短剧"),
    _jhCat("chengguo", "橙果", "browse", "全部"),
    _jhCat("jiuyi", "91成人短剧", "duanju", "成人短剧"),
    _jhCat("jiuyi", "91成人短剧", "manju", "成人漫剧"),
    _jhCat("jiuyi", "91成人短剧", "zhenrenju", "真人剧"),
    _jhCat("jiuyi", "91成人短剧", "shipin", "成人视频"),
    _jhCat("jiuyi", "91成人短剧", "paihang", "热播榜"),
    _jhCat("jiuyi", "91成人短剧", "biaoqian", "标签榜"),
    _jhCat("jiuyi", "91成人短剧", "biaoqian/ntr", "NTR"),
    _jhCat("jiuyi", "91成人短剧", "biaoqian/fancha", "反差"),
    _jhCat("jiuyi", "91成人短剧", "biaoqian/cabian", "擦边"),
    _jhCat("huangguo", "黄果短剧", "home", "首页"),
    _jhCat("huangguo", "黄果短剧", "ai-duanju", "AI成人短剧"),
    _jhCat("huangguo", "黄果短剧", "ai-manju", "AI成人漫剧"),
    _jhCat("huangguo", "黄果短剧", "ranks/hot", "排行榜"),
    _jhCat("huangguo", "黄果短剧", "topic:huangguoduanjuyuanchuang", "黄果原创爆款"),
    _jhCat("huangguo", "黄果短剧", "topic:hot-aiduanju", "精品高分AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:luanlun-aiduanju", "家庭伦理AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:paranormal-aiduanju", "灵异诡事AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:xiaoyuan-qingcun", "校园青春AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:aimori-chongsheng", "末世重生AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:baihe-nvtong", "百合女同AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:xiangcun-aichengren", "田园乡村AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:gufen-wuxiachuanyue", "古风穿越AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:xianxia-qihuanyaoxiai", "仙侠奇幻AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:tiancai-nantong", "天菜男同AI短剧"),
    _jhCat("huangguo", "黄果短剧", "topic:oumei-duanju", "欧美精选AI短剧"),
    _jhCat("jinguo", "禁果短剧", "heat", "热度"),
    _jhCat("jinguo", "禁果短剧", "latest", "最新"),
    _jhCat("jinguo", "禁果短剧", "landing", "首页推荐"),
    _jhCat("jinguo", "禁果短剧", "nav_all", "全部"),
    _jhCat("jinguo", "禁果短剧", "nav_original", "原创精品"),
    _jhCat("jinguo", "禁果短剧", "nav_single", "单体作品"),
    _jhCat("jinguo", "禁果短剧", "nav_anime", "动漫改编"),
    _jhCat("jinguo", "禁果短剧", "nav_movie", "影视改编"),
    _jhCat("jinguo", "禁果短剧", "len_multi", "多集"),
    _jhCat("jinguo", "禁果短剧", "len_single", "单集"),
    _jhCat("jinguo", "禁果短剧", "tag_mogai", "魔改"),
    _jhCat("jinguo", "禁果短剧", "tag_dushi", "都市"),
    _jhCat("jinguo", "禁果短剧", "tag_zhichang", "职场"),
    _jhCat("jinguo", "禁果短剧", "tag_qihuan", "奇幻"),
    _jhCat("jinguo", "禁果短剧", "tag_guzhuang", "古装"),
    _jhCat("jinguo", "禁果短剧", "tag_dongman", "动漫"),
    _jhCat("jinguo", "禁果短剧", "tag_tianchong", "甜宠"),
    _jhCat("jinguo", "禁果短剧", "tag_nuelian", "虐恋"),
    _jhCat("jinguo", "禁果短剧", "tag_chuanyue", "穿越"),
    _jhCat("yeguo", "野果短剧", "home", "首页推荐"),
    _jhCat("yeguo", "野果短剧", "rank", "排行榜"),
    _jhCat("yeguo", "野果短剧", "yuanchuang", "野果原创"),
    _jhCat("yeguo", "野果短剧", "zhenren", "真人短剧"),
    _jhCat("yeguo", "野果短剧", "mogai", "魔改漫剧"),
    _jhCat("yeguo", "野果短剧", "manju", "漫剧"),
    _jhCat("yeguo", "野果短剧", "aiduanju", "AI短剧"),
    _jhCat("yeguo", "野果短剧", "wanghong", "网红改编"),
    _jhCat("yeguo", "野果短剧", "jinji", "禁忌伦理"),
    _jhCat("yeguo", "野果短剧", "zhichang", "职场反差"),
    _jhCat("huanggua", "黄瓜短剧", "home", "首页推荐"),
    _jhCat("huanggua", "黄瓜短剧", "yuanchuang", "黄瓜原创"),
    _jhCat("huanggua", "黄瓜短剧", "ai-duanju", "AI成人短剧"),
    _jhCat("huanggua", "黄瓜短剧", "ai-manju", "AI成人漫剧"),
    _jhCat("huanggua", "黄瓜短剧", "mogai", "魔改短剧"),
    _jhCat("huanggua", "黄瓜短剧", "jingxuan", "精选好剧"),
    _jhCat("huanggua", "黄瓜短剧", "zhichang", "职场潜规则"),
    _jhCat("huanggua", "黄瓜短剧", "gufeng", "古风情事"),
    _jhCat("huanggua", "黄瓜短剧", "dushi", "都市深夜"),
    _jhCat("huanggua", "黄瓜短剧", "heidao", "黑道风云"),
    _jhCat("huanggua", "黄瓜短剧", "jinji", "禁忌之恋"),
    _jhCat("huanggua", "黄瓜短剧", "xiaoyuan", "校园青春"),
    _jhCat("huanggua", "黄瓜短剧", "chongsheng", "重生归来"),
    _jhCat("huanggua", "黄瓜短剧", "badong", "霸道总裁"),
    _jhCat("huanggua", "黄瓜短剧", "jinji-youxi", "禁忌游戏"),
    _jhCat("huanggua", "黄瓜短剧", "moshi", "末世降临"),
    _jhCat("huanggua", "黄瓜短剧", "luma", "绿帽NTR"),
    _jhCat("huanggua", "黄瓜短剧", "naodong", "脑洞魔改"),
    _jhCat("huanggua", "黄瓜短剧", "qianren", "前任来袭"),
    _jhCat("huanggua", "黄瓜短剧", "youmo", "幽默搞笑"),
    _jhCat("huanggua", "黄瓜短剧", "aiqing", "爱情三角恋"),
    _jhCat("huanggua", "黄瓜短剧", "xiuxian", "成人修仙"),
    _jhCat("huanggua", "黄瓜短剧", "jiedi", "姐弟恋情"),
    _jhCat("huanggua", "黄瓜短剧", "rengui", "人鬼情缘"),
    _jhCat("aiguo", "爱果短剧", "all", "全部"),
    _jhCat("aiguo", "爱果短剧", "2fabdc14-040d-4521-a384-01ff6739f263", "黄果短剧"),
    _jhCat("aiguo", "爱果短剧", "550d33e8-fc22-4d3e-9548-80426fa68718", "爱果原创"),
    _jhCat("aiguo", "爱果短剧", "6d650047-4b52-4099-8f32-3edac58526ee", "魔改短剧"),
    _jhCat("heitao", "黑桃短剧", "free", "免费专区"),
    _jhCat("heitao", "黑桃短剧", "1", "现代都市"),
    _jhCat("heitao", "黑桃短剧", "2", "古装传奇"),
    _jhCat("heitao", "黑桃短剧", "3", "仙侠玄幻"),
    _jhCat("heitao", "黑桃短剧", "4", "科幻脑洞"),
    _jhCat("heitao", "黑桃短剧", "5", "灵异悬疑"),
    _jhCat("heitao", "黑桃短剧", "6", "其他短剧"),
    _jhCat("youzi", "柚子短剧", "all", "全部短剧"),
    _jhCat("youzi", "柚子短剧", "g_cultivation", "修仙"),
    _jhCat("youzi", "柚子短剧", "g_wealthy-family", "豪门"),
    _jhCat("youzi", "柚子短剧", "g_urban", "都市"),
    _jhCat("youzi", "柚子短剧", "g_costume", "古装"),
    _jhCat("youzi", "柚子短剧", "g_family-ethics", "家庭伦理"),
    _jhCat("youzi", "柚子短剧", "g_martial-arts", "武侠"),
    _jhCat("youzi", "柚子短剧", "g_campus", "校园"),
    _jhCat("youzi", "柚子短剧", "t_romance", "情感"),
    _jhCat("youzi", "柚子短剧", "t_yu-jie", "御姐"),
    _jhCat("youzi", "柚子短剧", "t_ni-xi", "逆袭"),
    _jhCat("youzi", "柚子短剧", "t_tiao-jiao", "调教"),
    _jhCat("youzi", "柚子短剧", "t_shu-nu", "熟女"),
    _jhCat("youzi", "柚子短剧", "t_ren-qi", "人妻"),
    _jhCat("youzi", "柚子短剧", "t_hou-gong", "后宫"),
    _jhCat("youzi", "柚子短剧", "t_tou-qing", "偷情"),
    _jhCat("youzi", "柚子短剧", "t_qi-huan", "奇幻"),
    _jhCat("youzi", "柚子短剧", "t_xi-tong", "系统"),
    _jhCat("youzi", "柚子短剧", "t_nu-pu", "女仆"),
    _jhCat("youzi", "柚子短剧", "t_luo-li", "萝莉"),
    _jhCat("youzi", "柚子短剧", "t_lu-mao", "绿帽"),
    _jhCat("youzi", "柚子短剧", "t_xuan-yi", "悬疑"),
    _jhCat("youzi", "柚子短剧", "t_mu-zi", "母子"),
    _jhCat("youzi", "柚子短剧", "t_jiao-shi", "教师"),
    _jhCat("youzi", "柚子短剧", "t_apocalypse", "末日"),
    _jhCat("youzi", "柚子短剧", "t_chong-sheng", "重生"),
    _jhCat("youzi", "柚子短剧", "t_chuan-yue", "穿越"),
    _jhCat("youzi", "柚子短剧", "t_fu-nu", "父女"),
    _jhCat("youzi", "柚子短剧", "t_jie-di", "姐弟"),
    _jhCat("huangtao", "黄桃短剧", "ai-duanju", "AI短剧"),
    _jhCat("huangtao", "黄桃短剧", "ai-manju", "AI漫剧"),
    _jhCat("huangtao", "黄桃短剧", "ai-mogai", "AI魔改"),
    _jhCat("huangtao", "黄桃短剧", "ai-meinv", "AI美女"),
    _jhCat("aipornx", "AiPorn", "/aidj/anthurium/", "AI成人短剧"),
    _jhCat("aipornx", "AiPorn", "/aidj/camelia/", "AI成人漫剧"),
    _jhCat("aipornx", "AiPorn", "/aidj/daisy/", "AI换脸"),
    _jhCat("aipornx", "AiPorn", "/aidj/frangipani/", "AI魔改"),
    _jhCat("aiyinhang", "AI淫航", "/aidj/AIcrdj/", "AI成人短剧"),
    _jhCat("aiyinhang", "AI淫航", "/aidj/AIcrmj/", "AI成人漫剧"),
    _jhCat("aiyinhang", "AI淫航", "/aidj/AIhl/", "AI换脸"),
    _jhCat("aiyinhang", "AI淫航", "/aidj/AImg/", "AI魔改"),
    _jhCat("gice", "AI小视频", "/aidj/AIchengrenduanju/", "AI成人短剧"),
    _jhCat("gice", "AI小视频", "/aidj/AIchengrenmanju/", "AI成人漫剧"),
    _jhCat("aihi", "AIHI", "/vodtype/1/", "AI成人短剧"),
    _jhCat("aihi", "AIHI", "/vodtype/2/", "AI成人漫剧"),
    {
      id: "loadResource",
      title: "聚合短剧播放源",
      description: "播放时按平台实时解析单集地址",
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

var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36";
var TIMEOUT = 30000;

/* ---------------- 请求层（Widget.http） ----------------
   蜘蛛是 req + fetch 双通道（第一通道失败/空自动走第二通道），
   这里等价处理为：首次结果为空/异常时再试一次。 */
function _jhHasHeader(headers, name) {
  var n = name.toLowerCase();
  return Object.keys(headers || {}).some(function (k) { return k.toLowerCase() === n; });
}
async function httpGet(url, headers) {
  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var res = await Widget.http.get(url, { headers: headers || {}, timeout: TIMEOUT });
      var data = res && res.data != null ? res.data : "";
      if (typeof data === "string") { if (data) return data; }
      else if (data) return JSON.stringify(data);
    } catch (e) {}
  }
  return "";
}
async function httpGetJson(url, headers) {
  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var res = await Widget.http.get(url, { headers: headers || {}, timeout: TIMEOUT });
      var data = res && res.data != null ? res.data : null;
      if (data == null || data === "") continue;
      if (typeof data === "object") return data;
      try { return JSON.parse(String(data)); } catch (e) { return null; }
    } catch (e) {}
  }
  return null;
}
async function _jhPost(url, bodyText, headers) {
  if (!Widget.http || typeof Widget.http.post !== "function") return null;
  for (var attempt = 0; attempt < 2; attempt++) {
    try {
      var res = await Widget.http.post(url, bodyText, { headers: headers || {}, timeout: TIMEOUT });
      var data = res && res.data != null ? res.data : null;
      if (data == null || data === "") continue;
      if (typeof data === "object") return data;
      var s = String(data);
      try { return JSON.parse(s); } catch (e) { return s; }
    } catch (e) {}
  }
  return null;
}
async function httpPostJson(url, body, headers) {
  var h = {};
  var src = headers || {};
  Object.keys(src).forEach(function (k) { h[k] = src[k]; });
  if (!_jhHasHeader(h, "content-type")) h["Content-Type"] = "application/json";
  return _jhPost(url, JSON.stringify(body), h);
}
async function httpPostForm(url, formStr, headers) {
  var h = {};
  var src = headers || {};
  Object.keys(src).forEach(function (k) { h[k] = src[k]; });
  if (!_jhHasHeader(h, "content-type")) h["Content-Type"] = "application/x-www-form-urlencoded";
  return _jhPost(url, String(formStr), h);
}
function clean(s) { return String(s || "").replace(/<[^>]+>/g, "").trim(); }
function pick(o) {
  if (!o || typeof o !== "object") return "";
  for (var i = 1; i < arguments.length; i++) {
    var v = o[arguments[i]];
    if (v !== undefined && v !== null && String(v).trim() !== "") return String(v);
  }
  return "";
}

/* ---------------- 纯 JS 工具：utf8 / base64 / AES-128-ECB ---------------- */
function utf8Bytes(str) {
  var out = [];
  var s = String(str);
  for (var i = 0; i < s.length; i++) {
    var cp = s.charCodeAt(i);
    if (cp < 0x80) out.push(cp);
    else if (cp < 0x800) out.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp >= 0xd800 && cp <= 0xdbff && i + 1 < s.length) {
      var lo = s.charCodeAt(++i);
      var c = 0x10000 + ((cp - 0xd800) << 10) + (lo - 0xdc00);
      out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    } else out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
  }
  return out;
}
var _B64C = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function b64Encode(bytes) {
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var a = bytes[i], b = bytes[i + 1], c = bytes[i + 2];
    out += _B64C[a >> 2] + _B64C[((a & 3) << 4) | ((b || 0) >> 4)];
    out += (b === undefined) ? "=" : _B64C[((b & 15) << 2) | ((c || 0) >> 6)];
    out += (c === undefined) ? "=" : _B64C[c & 63];
  }
  return out;
}
function b64UrlEncode(bytes) {
  return b64Encode(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
var _SBOX = [
  0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
  0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
  0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
  0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
  0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
  0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
  0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
  0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
  0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
  0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
  0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
  0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
  0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
  0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
  0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
  0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
];
var _RCON = [1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
function _aesExpandKey(key) {
  var w = key.slice(0);
  for (var i = 4; i < 44; i++) {
    var t = w.slice((i - 1) * 4, i * 4);
    if (i % 4 === 0) t = [_SBOX[t[1]] ^ _RCON[i / 4 - 1], _SBOX[t[2]], _SBOX[t[3]], _SBOX[t[0]]];
    for (var j = 0; j < 4; j++) w[i * 4 + j] = w[(i - 4) * 4 + j] ^ t[j];
  }
  return w;
}
function _xtime(a) { return ((a << 1) & 0xff) ^ ((a & 0x80) ? 0x1b : 0); }
function _aesEncryptBlock(w, input) {
  var s = input.slice(0);
  var i, r, c;
  for (i = 0; i < 16; i++) s[i] ^= w[i];
  for (var round = 1; round <= 10; round++) {
    for (i = 0; i < 16; i++) s[i] = _SBOX[s[i]];
    var t = s.slice(0);
    for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) s[c * 4 + r] = t[((c + r) % 4) * 4 + r];
    if (round < 10) {
      for (c = 0; c < 4; c++) {
        var a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
        s[c * 4] = _xtime(a0) ^ (_xtime(a1) ^ a1) ^ a2 ^ a3;
        s[c * 4 + 1] = a0 ^ _xtime(a1) ^ (_xtime(a2) ^ a2) ^ a3;
        s[c * 4 + 2] = a0 ^ a1 ^ _xtime(a2) ^ (_xtime(a3) ^ a3);
        s[c * 4 + 3] = (_xtime(a0) ^ a0) ^ a1 ^ a2 ^ _xtime(a3);
      }
    }
    for (i = 0; i < 16; i++) s[i] ^= w[round * 16 + i];
  }
  return s;
}
function aesEcbB64(keyStr, text) {
  var w = _aesExpandKey(utf8Bytes(keyStr).slice(0, 16));
  var data = utf8Bytes(text);
  var pad = 16 - (data.length % 16);
  for (var i = 0; i < pad; i++) data.push(pad);
  var out = [];
  for (var off = 0; off < data.length; off += 16) {
    var enc = _aesEncryptBlock(w, data.slice(off, off + 16));
    for (var j = 0; j < enc.length; j++) out.push(enc[j]);
  }
  return b64Encode(out);
}
/* ---------------- AES-128-CBC 解密（纯 JS，供野果 API 用） ---------------- */
var _INV_SBOX = (function () {
  var inv = [];
  for (var i = 0; i < 256; i++) inv[_SBOX[i]] = i;
  return inv;
})();
function _gfMul(a, b) {
  var r = 0;
  while (b) {
    if (b & 1) r ^= a;
    a = _xtime(a);
    b >>= 1;
  }
  return r;
}
function _aesDecryptBlock(w, input) {
  var s = input.slice(0);
  var i, r, c;
  for (i = 0; i < 16; i++) s[i] ^= w[160 + i];
  for (var round = 9; round >= 1; round--) {
    var t = s.slice(0);
    for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) s[c * 4 + r] = t[((c - r + 4) % 4) * 4 + r];
    for (i = 0; i < 16; i++) s[i] = _INV_SBOX[s[i]];
    for (i = 0; i < 16; i++) s[i] ^= w[round * 16 + i];
    for (c = 0; c < 4; c++) {
      var a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
      s[c * 4] = _gfMul(a0, 14) ^ _gfMul(a1, 11) ^ _gfMul(a2, 13) ^ _gfMul(a3, 9);
      s[c * 4 + 1] = _gfMul(a0, 9) ^ _gfMul(a1, 14) ^ _gfMul(a2, 11) ^ _gfMul(a3, 13);
      s[c * 4 + 2] = _gfMul(a0, 13) ^ _gfMul(a1, 9) ^ _gfMul(a2, 14) ^ _gfMul(a3, 11);
      s[c * 4 + 3] = _gfMul(a0, 11) ^ _gfMul(a1, 13) ^ _gfMul(a2, 9) ^ _gfMul(a3, 14);
    }
  }
  var t2 = s.slice(0);
  for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) s[c * 4 + r] = t2[((c - r + 4) % 4) * 4 + r];
  for (i = 0; i < 16; i++) s[i] = _INV_SBOX[s[i]];
  for (i = 0; i < 16; i++) s[i] ^= w[i];
  return s;
}
function b64ToBytes(b64) {
  var clean = String(b64 || "").replace(/[^A-Za-z0-9+/=]/g, "");
  var out = [];
  var i = 0;
  while (i < clean.length) {
    var e1 = _B64C.indexOf(clean.charAt(i++));
    var e2 = _B64C.indexOf(clean.charAt(i++));
    var e3 = _B64C.indexOf(clean.charAt(i++));
    var e4 = _B64C.indexOf(clean.charAt(i++));
    var n = (e1 << 18) | (e2 << 12) | ((e3 & 63) << 6) | (e4 & 63);
    out.push((n >> 16) & 255);
    if (e3 !== 64 && clean.charAt(i - 2) !== "=") out.push((n >> 8) & 255);
    if (e4 !== 64 && clean.charAt(i - 1) !== "=") out.push(n & 255);
  }
  return out;
}
function bytesToUtf8(bytes) {
  var out = "";
  var i = 0;
  while (i < bytes.length) {
    var c = bytes[i++];
    if (c < 0x80) out += String.fromCharCode(c);
    else if (c >= 0xc0 && c < 0xe0) out += String.fromCharCode(((c & 0x1f) << 6) | (bytes[i++] & 0x3f));
    else if (c >= 0xe0 && c < 0xf0) out += String.fromCharCode(((c & 0x0f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f));
    else {
      var cp = ((c & 0x07) << 18) | ((bytes[i++] & 0x3f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
      cp -= 0x10000;
      out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
    }
  }
  return out;
}
function aesCbcDecryptB64(keyStr, ivStr, b64) {
  var w = _aesExpandKey(utf8Bytes(keyStr).slice(0, 16));
  var iv = utf8Bytes(ivStr).slice(0, 16);
  var data = b64ToBytes(b64);
  if (!data.length || data.length % 16 !== 0) return "";
  var out = [];
  var prev = iv;
  for (var off = 0; off < data.length; off += 16) {
    var block = data.slice(off, off + 16);
    var dec = _aesDecryptBlock(w, block);
    for (var i = 0; i < 16; i++) out.push(dec[i] ^ prev[i]);
    prev = block;
  }
  var pad = out.length ? out[out.length - 1] : 0;
  if (pad > 0 && pad <= 16) out = out.slice(0, out.length - pad);
  return bytesToUtf8(out);
}

/* ================= 平台: 橙果 ================= */
var CG_SITE = "https://chengguodj.com";
var CG_CATS = [
  { type_id: "home", type_name: "首页推荐" },
  { type_id: "rank", type_name: "排行榜" },
  { type_id: "yuanchuang", type_name: "原创" },
  { type_id: "mogai", type_name: "魔改" },
  { type_id: "manju", type_name: "漫剧" },
  { type_id: "zhenren", type_name: "真人" },
  { type_id: "aiduanju", type_name: "AI短剧" },
  { type_id: "browse", type_name: "全部" }
];
function cgHeaders() { return { "User-Agent": UA, "Referer": CG_SITE + "/", "Accept-Language": "zh-CN,zh;q=0.9" }; }
function cgProxyPic(u) {
  var s = String(u || "").replace(/\\u002F/g, "/").replace(/\\\//g, "/").trim();
  if (!s) return "";
  if (s.indexOf("http") !== 0) s = CG_SITE + (s.charAt(0) === "/" ? s : "/" + s);
  try { return CG_SITE + "/_img/" + b64UrlEncode(utf8Bytes(s)); }
  catch (e) { return s; }
}
function cgResolve(arr, v) {
  if (typeof v === "number" && v >= 0 && v < arr.length && typeof arr[v] !== "object") return arr[v];
  return v;
}
function cgParseList(html) {
  var vods = [];
  var seen = {};
  var m = String(html || "").match(/<script[^>]+id=["']__NUXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/);
  if (!m) return vods;
  try {
    var arr = JSON.parse(m[1].trim());
    for (var ii = 0; ii < arr.length; ii++) {
      var item = arr[ii];
      if (!item || typeof item !== "object" || !("title" in item)) continue;
      var title = cgResolve(arr, item.title);
      if (!title || typeof title !== "string") continue;
      var slug = cgResolve(arr, item.slug);
      if (!slug || typeof slug !== "string") continue;
      if (seen[slug]) continue;
      seen[slug] = 1;
      var pic = "";
      var cov = item.cover;
      if (typeof cov === "number") cov = arr[cov];
      if (cov && typeof cov === "object") {
        var u = cgResolve(arr, cov.url) || cgResolve(arr, cov.fallback_url);
        if (u && typeof u === "string") pic = cgProxyPic(u);
      }
      var eps = cgResolve(arr, item.total_episode_count || item.published_episode_count || item.latest_episode_number);
      vods.push({ vod_id: "chengguo:" + slug, vod_name: title, vod_pic: pic, vod_remarks: eps ? (eps + "集") : "" });
    }
  } catch (e) {}
  return vods;
}
/* 排行榜：首页 NUXT_DATA 里 home 对象的 hot.items（站方 /rank 路由已 404）。 */
function cgParseHomeRank(html) {
  var vods = [];
  var seen = {};
  var m = String(html || "").match(/<script[^>]+id=["']__NUXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/);
  if (!m) return vods;
  try {
    var arr = JSON.parse(m[1].trim());
    var homeObj = null;
    for (var i = 0; i < arr.length; i++) {
      var o = arr[i];
      if (o && typeof o === "object" && ("hot" in o) && ("featured" in o)) { homeObj = o; break; }
    }
    if (!homeObj) return vods;
    /* hot 是下标引用（指向对象），须用 arr[下标] 直接解；cgResolve 只解指向原始值的下标。 */
    var hot = homeObj.hot;
    if (typeof hot === "number") hot = arr[hot];
    if (!hot || typeof hot !== "object") return vods;
    var hotItems = hot.items;
    if (typeof hotItems === "number") hotItems = arr[hotItems];
    if (!Array.isArray(hotItems)) return vods;
    for (var j = 0; j < hotItems.length; j++) {
      var item = hotItems[j];
      if (typeof item === "number") item = arr[item];
      if (!item || typeof item !== "object") continue;
      var title = cgResolve(arr, item.title);
      if (!title || typeof title !== "string") continue;
      var slug = cgResolve(arr, item.slug);
      if (!slug || typeof slug !== "string" || seen[slug]) continue;
      seen[slug] = 1;
      var pic = "";
      var cov = item.cover;
      if (typeof cov === "number") cov = arr[cov];
      if (cov && typeof cov === "object") {
        var u = cgResolve(arr, cov.url) || cgResolve(arr, cov.fallback_url);
        if (u && typeof u === "string") pic = cgProxyPic(u);
      }
      var eps = cgResolve(arr, item.total_episode_count || item.published_episode_count || item.latest_episode_number);
      vods.push({ vod_id: "chengguo:" + slug, vod_name: title, vod_pic: pic, vod_remarks: eps ? (eps + "集") : "" });
    }
  } catch (e) {}
  return vods;
}
var cg = {
  cats: CG_CATS,
  list: async function (cat, page) {
    var ch = cat || "yuanchuang";
    /* 首页推荐 / 排行榜：站方 /home、/rank 路由已 404，内容在首页 NUXT_DATA 里（单页，无翻页）。 */
    if (ch === "home" || ch === "rank") {
      if (page > 1) return { list: [], hasMore: false };
      var homeHtml = await httpGet(CG_SITE + "/", cgHeaders());
      if (ch === "rank") return { list: cgParseHomeRank(homeHtml), hasMore: false };
      return { list: cgParseList(homeHtml), hasMore: false };
    }
    /* 频道分类：SSR 真分页（/{cat} 与 /{cat}/page-{n}）。旧 cgApiList 走 chengguodj.com/api/v1/channels/ 明文 POST，站方早已不认，P2+ 恒空，已废弃。 */
    var url = page <= 1 ? CG_SITE + "/" + ch : CG_SITE + "/" + ch + "/page-" + page;
    var html = await httpGet(url, cgHeaders());
    var list = cgParseList(html);
    return { list: list, hasMore: list.length >= 12 };
  },
  search: async function (wd) {
    var html = await httpGet(CG_SITE + "/search?q=" + encodeURIComponent(wd), cgHeaders());
    return cgParseList(html);
  },
  detail: async function (slug) {
    var html = await httpGet(CG_SITE + "/drama/" + encodeURIComponent(slug), cgHeaders());
    if (!html) return null;
    var name = "";
    var tm = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (tm) name = clean(tm[1]);
    if (!name) { var t2 = html.match(/<title>([^<]+)<\/title>/i); if (t2) name = t2[1].split("-")[0].trim(); }
    var desc = "";
    var dm = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (dm) desc = dm[1].trim();
    var pic = "";
    var pm = html.match(/(?:z-image-loader-url|data-cover-fb|data-src|src)="([^"]+)"/i);
    if (pm) pic = cgProxyPic(pm[1]);
    var labels = {};
    var esc = slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var re = new RegExp('<a\\b[^>]*href="/play/' + esc + '/(\\d+)"[^>]*>([\\s\\S]*?)</a>', "gi");
    var m;
    while ((m = re.exec(html))) {
      var n = parseInt(m[1], 10);
      if (n > 0 && !labels[n]) labels[n] = clean(m[2]) || ("第" + n + "集");
    }
    var keys = Object.keys(labels).map(Number).sort(function (a, b) { return a - b; });
    if (!keys.length) return null;
    var eps = keys.map(function (n) { return { no: n, name: labels[n], url: "chengguo://" + slug + "/" + n }; });
    return { name: name || slug, pic: pic, desc: desc, eps: eps };
  },
  play: async function (slug, no) {
    var html = await httpGet(CG_SITE + "/play/" + encodeURIComponent(slug) + "/" + no, cgHeaders());
    if (!html) return "";
    html = html.replace(/\\u0026/g, "&").replace(/\\u002F/g, "/").replace(/\\\//g, "/");
    var m = html.match(/https?:\/\/[^\s"'\\]{10,300}\.m3u8[^\s"'\\]{0,200}/i);
    return m ? m[0] : "";
  }
};


/* ================= 平台: 91成人短剧（91crdjai.com） ================= */
var JY_HOST = "https://91crdjai.com";
var JY_FETCH = "https://duanju91-fetch.li768435813.workers.dev";
var JY_BAGUA = "https://bagua-img-proxy.li768435813.workers.dev";
var JY_HG = "https://huangguo-cover.li768435813.workers.dev";
var JY_RELAY = "https://javsb-relay.li768435813.workers.dev/";
function jyHeaders(referer) {
  return { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9", "Referer": referer || JY_HOST + "/" };
}
function jyProxyCover(url) {
  var u = String(url || "").trim();
  if (!u || u.indexOf("http") !== 0) return u;
  if (/pic\.[a-z0-9]+\.(cn|com)/i.test(u)) return "https://51chigua.li768435813.workers.dev/img?url=" + encodeURIComponent(u);
  return JY_BAGUA + "/img?url=" + encodeURIComponent(u);
}
function jyIsRealPage(text) {
  if (!text || text.length < 100) return false;
  try {
    var j = JSON.parse(text);
    if (j && typeof j === "object") {
      if (typeof j.type === "string" && j.type.indexOf("developers.cloudflare.com") !== -1) return false;
      if (j.status != null || j.data != null || j.items != null) return true;
      return false;
    }
  } catch (e) {}
  if (text.length < 500) return false;
  if (/error code:|Just a moment/i.test(text)) return false;
  var tm = text.match(/<title>([\s\S]*?)<\/title>/i);
  if (tm && /^(Page not found|Attention Required|Error)/i.test(tm[1].trim())) return false;
  if (text.indexOf("<a ") < 0 && text.indexOf("<a>") < 0) return false;
  return true;
}
async function jyFetchHtml(url, referer) {
  if (JY_FETCH) {
    try {
      var html = await httpGet(JY_FETCH + "/?u=" + encodeURIComponent(url), jyHeaders(referer));
      if (jyIsRealPage(html)) return html;
    } catch (e) {}
  }
  try { return await httpGet(url, jyHeaders(referer)); } catch (e) { return ""; }
}
async function jyPostJson(url, postHeaders) {
  if (JY_FETCH) {
    try {
      var r1 = await _jhPost(JY_FETCH + "/?u=" + encodeURIComponent(url), "{}", postHeaders);
      if (r1 && typeof r1 === "object") return r1;
    } catch (e) {}
  }
  try {
    var r2 = await _jhPost(url, "{}", postHeaders);
    return r2;
  } catch (e) { return null; }
}
function jyParseList(html) {
  var items = [];
  if (!html) return items;
  var seen = {};
  var cardRe = /<a[^>]*\bclass\s*=\s*["'][^"']*\bcard\b[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi;
  var m;
  while ((m = cardRe.exec(html))) {
    var tag = m[0], block = m[1];
    var hm = tag.match(/href\s*=\s*["']([^"']+)["']/i);
    if (!hm) continue;
    var p = String(hm[1]).trim();
    var seg = p.split("/").filter(function (x) { return x; });
    if (seg.length < 2) continue;
    var channel = seg[0], vid = seg[1];
    if (seen[vid]) continue;
    var title = "";
    var attrs = ["data-track-item-name", "alt", "title"];
    for (var ai = 0; ai < attrs.length; ai++) {
      var tm = (tag + block).match(new RegExp(attrs[ai] + "\\s*=\\s*[\"']([^\"']*)[\"']", "i"));
      if (tm && String(tm[1]).trim()) { title = String(tm[1]).trim(); break; }
    }
    if (!title) {
      var tm2 = block.match(/<span[^>]*class="[^"]*p-title[^"]*"[^>]*>([\s\S]*?)<\/span>/);
      if (tm2) title = clean(tm2[1]);
    }
    if (!title) title = vid;
    var cover = "";
    var cattrs = ["data-original", "data-src", "data-echo", "data-url"];
    for (var ci = 0; ci < cattrs.length; ci++) {
      var im = block.match(new RegExp(cattrs[ci] + "\\s*=\\s*[\"']([^\"']+)[\"']", "i"));
      if (im) { cover = String(im[1]).trim(); break; }
    }
    if (!cover) {
      var im2 = block.match(/<img[^>]*src\s*=\s*["']([^"']+)["']/i);
      if (im2) cover = String(im2[1]).trim();
    }
    var low = cover.toLowerCase();
    if (low.indexOf("data:") !== -1 || low.indexOf("load.gif") !== -1 || low.indexOf("loading.gif") !== -1 || low.indexOf("placeholder") !== -1) cover = "";
    if (cover.indexOf("//") === 0) cover = "https:" + cover;
    else if (cover.charAt(0) === "/") cover = JY_HOST + cover;
    var remarks = "";
    var rm = block.match(/<span[^>]*class="[^"]*(?:badge|eps-flag)[^"]*"[^>]*>([\s\S]*?)<\/span>/);
    if (rm) remarks = clean(rm[1]);
    seen[vid] = 1;
    items.push({ vod_id: "jiuyi:" + channel + "|" + p, vod_name: title, vod_pic: jyProxyCover(cover), vod_remarks: remarks });
  }
  return items;
}
async function jyRelayM3u8(m3u8Url) {
  if (!/\.m3u8/i.test(m3u8Url)) return "";
  try {
    var relayUrl = JY_RELAY + "hls?url=" + encodeURIComponent(m3u8Url);
    var t = await httpGet(relayUrl, jyHeaders(""));
    if (String(t || "").indexOf("#EXTM3U") !== -1) return relayUrl;
  } catch (e) {}
  return "";
}
var JY_CATS = [
  { type_id: "duanju", type_name: "成人短剧" },
  { type_id: "manju", type_name: "成人漫剧" },
  { type_id: "zhenrenju", type_name: "真人剧" },
  { type_id: "shipin", type_name: "成人视频" },
  { type_id: "paihang", type_name: "热播榜" },
  { type_id: "biaoqian", type_name: "标签榜" },
  { type_id: "biaoqian/ntr", type_name: "NTR" },
  { type_id: "biaoqian/fancha", type_name: "反差" },
  { type_id: "biaoqian/cabian", type_name: "擦边" }
];
var jy = {
  cats: JY_CATS,
  list: async function (cat, page) {
    var tid = cat || "duanju";
    var url = page > 1 ? JY_HOST + "/" + tid + "/page/" + page + "/" : JY_HOST + "/" + tid + "/";
    var html = await jyFetchHtml(url, JY_HOST + "/");
    var list = jyParseList(html);
    var pagecount = page + (list.length ? 1 : 0);
    var mx = 1;
    var re = /\/page\/(\d+)\//g;
    var mm;
    while ((mm = re.exec(html))) { var v = parseInt(mm[1], 10); if (v > mx) mx = v; }
    if (mx > 1) pagecount = mx;
    return { list: list, hasMore: page < pagecount, pagecount: pagecount };
  },
  search: async function (wd) {
    if (!wd) return [];
    var html = await jyFetchHtml(JY_HOST + "/search/?q=" + encodeURIComponent(wd));
    return jyParseList(html);
  },
  detail: async function (vid) {
    var path = String(vid || "");
    var bar = path.indexOf("|");
    if (bar >= 0) path = path.slice(bar + 1);
    var url = path.indexOf("http") === 0 ? path : JY_HOST + path;
    var html = await jyFetchHtml(url, JY_HOST + "/");
    if (!html) return null;
    var title = "";
    var tm = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if (tm) title = clean(tm[1]);
    if (!title) { tm = html.match(/<title>([\s\S]*?)<\/title>/); if (tm) title = String(tm[1]).split(/[-_|]/)[0].trim(); }
    var pic = "";
    var pattrs = ["data-original", "data-src", "data-echo", "data-url"];
    for (var pi = 0; pi < pattrs.length; pi++) {
      var pm = html.match(new RegExp(pattrs[pi] + "\\s*=\\s*[\"']([^\"']+\\.(?:jpg|jpeg|png|webp)[^\"']*)[\"']", "i"));
      if (pm) { pic = String(pm[1]).trim(); break; }
    }
    if (!pic) { var pm2 = html.match(/<meta[^>]+og:image[^>]+content=["']([^"']+)["']/i); if (pm2) pic = String(pm2[1]).trim(); }
    if (pic.indexOf("//") === 0) pic = "https:" + pic;
    else if (pic.charAt(0) === "/") pic = JY_HOST + pic;
    var intro = "";
    var pats = [/<meta[^>]+og:description[^>]+content=["']([^"']*)["']/i, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i];
    for (var di = 0; di < pats.length; di++) {
      var im = html.match(pats[di]);
      if (im && String(im[1]).trim()) { intro = String(im[1]).trim(); break; }
    }
    var eps = [];
    var seen = {};
    var basePath = path.replace(/\/$/, "");
    var epRe = /href=["']([^"']+)["'][^>]*>\s*(\d+)\s*</g;
    var em;
    while ((em = epRe.exec(html))) {
      var href = String(em[1]).trim();
      var epNo = String(em[2]).trim();
      if (basePath && href.indexOf(basePath) !== -1) {
        if (href.charAt(0) === "/") href = JY_HOST + href;
        if (seen[href]) continue;
        seen[href] = 1;
        eps.push({ no: parseInt(epNo, 10) || eps.length + 1, name: "第" + epNo + "集", url: "jiuyi://" + href.replace(/^https?:\/\/[^/]+/, "") });
      }
    }
    if (!eps.length) {
      var pmRe = /href=["']([^"']*(?:\/play\/|-\d+-\d+\.html)[^"']*)["']/g;
      while ((em = pmRe.exec(html))) {
        var href2 = String(em[1]).trim();
        if (href2.charAt(0) === "/") href2 = JY_HOST + href2;
        else if (href2.indexOf("http") !== 0) continue;
        if (seen[href2]) continue;
        seen[href2] = 1;
        eps.push({ no: eps.length + 1, name: "播放", url: "jiuyi://" + href2.replace(/^https?:\/\/[^/]+/, "") });
      }
    }
    if (!eps.length) return null;
    return { name: title || vid, pic: jyProxyCover(pic), desc: intro, eps: eps };
  },
  play: async function (vid, no) {
    var raw = String(vid || "");
    if (raw.indexOf("http") !== 0) raw = JY_HOST + (raw.charAt(0) === "/" ? raw : "/" + raw);
    if (no && !/\/\d+\/?$/.test(raw)) raw = raw.replace(/\/$/, "") + "/" + no + "/";
    if (/\.(m3u8|mp4|flv|ts)(\?|$)/i.test(raw)) {
      if (/\.m3u8/i.test(raw) && JY_FETCH) return JY_FETCH + "/playlist.m3u8?u=" + encodeURIComponent(raw);
      var relay0 = await jyRelayM3u8(raw);
      return relay0 || raw;
    }
    var apiM = raw.match(/\/[^/]+\/(\d+)-[^/]+\/(\d+)\/?/);
    if (apiM && JY_FETCH) return JY_FETCH + "/play.m3u8?series=" + apiM[1] + "&ep=" + apiM[2];
    if (apiM) {
      var apiUrl = JY_HOST + "/api/videos/" + apiM[1] + "/episodes/" + apiM[2] + "/playback";
      var j = await jyPostJson(apiUrl, { "Content-Type": "application/json", "Accept": "application/json", "User-Agent": UA, "Referer": raw });
      var main = j && j.status === 1 && j.data && j.data.streams && j.data.streams.main;
      if (main) {
        var m3u8Url = String(main).replace(/\\u0026/g, "&");
        if (m3u8Url.indexOf("//") === 0) m3u8Url = "https:" + m3u8Url;
        if (/\.m3u8/i.test(m3u8Url) && JY_FETCH) return JY_FETCH + "/playlist.m3u8?u=" + encodeURIComponent(m3u8Url);
        var relay1 = await jyRelayM3u8(m3u8Url);
        return relay1 || m3u8Url;
      }
    }
    var html = await jyFetchHtml(raw, JY_HOST + "/");
    if (!html) return "";
    var m3u8 = "";
    var m = html.match(/"current"\s*:\s*\{[^{}]*"src"\s*:\s*"([^"]+)"/);
    if (m) m3u8 = m[1].replace(/\\\//g, "/").replace(/\\u0026/g, "&");
    if (!m3u8) {
      var um = html.match(/(https?:\/\/[^\s"'<>\\]+?\.(?:m3u8|mp4)[^\s"'<>\\]*)/);
      if (um) m3u8 = um[1];
    }
    if (!m3u8) return "";
    if (m3u8.indexOf("//") === 0) m3u8 = "https:" + m3u8;
    else if (m3u8.charAt(0) === "/") m3u8 = JY_HOST + m3u8;
    if (/\.m3u8/i.test(m3u8) && JY_FETCH) return JY_FETCH + "/playlist.m3u8?u=" + encodeURIComponent(m3u8);
    var relay2 = await jyRelayM3u8(m3u8);
    return relay2 || m3u8;
  }
};


/* ================= 平台: 黄果短剧（huangguoai.com） ================= */
var HG_HOST = "https://huangguoai.com";
var HG_IMG = "https://51chigua.li768435813.workers.dev/img?url=";
var HG_RELAY = "https://duanju91-fetch.li768435813.workers.dev/";
function hgHeaders(referer) {
  return { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9", "Referer": referer || HG_HOST + "/" };
}
function hgAbsUrl(u) {
  u = String(u || "").trim();
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return HG_HOST + u;
  return u;
}
function hgProxyCover(u) {
  var abs = hgAbsUrl(u);
  if (!abs) return "";
  if (/workers\.dev/i.test(abs)) return abs;
  if (/pic\.[a-z0-9]+\.(cn|com)/i.test(abs)) return HG_IMG + encodeURIComponent(abs);
  return abs;
}
function hgDecodeEnt(v) {
  return String(v || "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
}
async function hgGetHtml(url, referer) {
  try { return await httpGet(url, hgHeaders(referer)); } catch (e) { return ""; }
}
async function hgGetJson(url) {
  try {
    var h = hgHeaders();
    h["Accept"] = "application/json, text/plain, */*";
    return await httpGetJson(url, h);
  } catch (e) { return null; }
}
function hgMetaContent(html, name) {
  if (!html) return "";
  var m = html.match(new RegExp('<meta[^>]+(?:property|name)=["\']' + name + '["\'][^>]*content=["\']([^"\']*)["\']', "i"));
  if (m) return hgDecodeEnt(m[1]).trim();
  m = html.match(new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']', "i"));
  return m ? hgDecodeEnt(m[1]).trim() : "";
}
function hgParseInitialData(html) {
  if (!html) return null;
  var m = html.match(/id="videoInitialData"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  try { return JSON.parse(m[1]); } catch (e) { return null; }
}
function hgExtractTrackId(block) {
  var m = block.match(/data-track-id="(\d+)"/);
  if (m) return m[1];
  m = block.match(/href="[^"]*\/(?:video|detail)\/(\d+)\/?"/);
  return m ? m[1] : "";
}
function hgCleanTitle(v) { return clean(String(v || "").replace(/<span\b[^>]*\bsr-only\b[^>]*>[\s\S]*?<\/span>/gi, "")); }
function hgExtractCardTitle(block) {
  var m = block.match(/data-track-title="([^"]*)"/);
  if (m) return hgDecodeEnt(m[1]).trim();
  m = block.match(/hg-(?:drama-card|rank-item)__title[^>]*>([\s\S]*?)<\/(?:a|h2)>/);
  if (m) { var t = hgCleanTitle(m[1]); if (t) return t; }
  m = block.match(/<a[^>]+href="[^"]*\/(?:video|detail)\/\d+\/?"[^>]*>([\s\S]*?)<\/a>/);
  return m ? hgCleanTitle(m[1]) : "";
}
function hgParseCardBlock(block) {
  var id = hgExtractTrackId(block);
  if (!id) return null;
  var imgM = block.match(/data-src="([^"]+)"/) || block.match(/src="([^"]+)"/);
  var title = hgExtractCardTitle(block);
  if (!title) return null;
  var epBaseM = block.match(/data-ep-base="([^"]*)"/);
  var epSpanM = block.match(/hg-drama-card__episode[^>]*>([\s\S]*?)<\/span>/);
  var scoreSpanM = block.match(/hg-drama-card__score[^>]*>([\s\S]*?)<\/span>/);
  var epBase = epBaseM ? hgDecodeEnt(epBaseM[1]).trim() : (epSpanM ? clean(epSpanM[1]) : "");
  var score = scoreSpanM ? clean(scoreSpanM[1]) : "";
  var remarks = epBase && score ? epBase + " · " + score : (epBase || score);
  return { vod_id: "huangguo:" + id, vod_name: title, vod_pic: hgProxyCover(imgM ? imgM[1] : ""), vod_remarks: remarks };
}
function hgParseCards(html, parseAll) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var gridRe = /<div\s+class="[^"]*\bhg-card-grid\b[^"]*"[^>]*>/g;
  var starts = [];
  var m;
  while ((m = gridRe.exec(html)) !== null) starts.push(m.index + m[0].length);
  if (!starts.length) return out;
  var n = parseAll ? starts.length : Math.min(1, starts.length);
  for (var i = 0; i < n; i++) {
    var segEnd = i + 1 < starts.length ? starts[i + 1] : html.length;
    var seg = html.slice(starts[i], segEnd);
    var cardRe = /<div\s+class="[^"]*\bhg-drama-card\b[^"]*"[^>]*>/g;
    var cstarts = [];
    var cm;
    while ((cm = cardRe.exec(seg)) !== null) cstarts.push(cm.index);
    for (var j = 0; j < cstarts.length; j++) {
      var cEnd = j + 1 < cstarts.length ? cstarts[j + 1] : seg.length;
      try {
        var card = hgParseCardBlock(seg.slice(cstarts[j], cEnd));
        if (!card || seen[card.vod_id]) continue;
        seen[card.vod_id] = 1;
        out.push(card);
      } catch (e) {}
    }
  }
  return out;
}
function hgParseRankList(html) {
  var out = [];
  var seen = {};
  if (!html) return out;
  var listM = html.match(/<div\s+class="[^"]*\bhg-rank-list\b[^"]*"[^>]*>/);
  var body = html.slice(listM ? listM.index + listM[0].length : 0);
  var itemRe = /<div\s+class="[^"]*\bhg-rank-item\b[^"]*"[^>]*>/g;
  var starts = [];
  var m;
  while ((m = itemRe.exec(body)) !== null) starts.push(m.index);
  for (var i = 0; i < starts.length; i++) {
    var seg = body.slice(starts[i], i + 1 < starts.length ? starts[i + 1] : body.length);
    try {
      var id = hgExtractTrackId(seg);
      if (!id || seen[id]) continue;
      var imgM = seg.match(/data-src="([^"]+)"/) || seg.match(/src="([^"]+)"/);
      var title = hgExtractCardTitle(seg);
      if (!title) continue;
      seen[id] = 1;
      var tagsM = seg.match(/hg-rank-item__tags[^>]*>([\s\S]*?)<\/div>/);
      out.push({ vod_id: "huangguo:" + id, vod_name: title, vod_pic: hgProxyCover(imgM ? imgM[1] : ""), vod_remarks: tagsM ? clean(tagsM[1]) : "" });
    } catch (e) {}
  }
  return out;
}
function hgParseApiItem(item) {
  if (!item || !item.id) return null;
  var parts = [];
  var epCount = parseInt(item.episode_count, 10) || parseInt(item.total_episodes, 10) || 0;
  if (epCount > 0) parts.push((item.is_finished ? "全" : "更新至") + epCount + "集");
  if (item.score) parts.push(String(item.score) + "分");
  if (Array.isArray(item.tags) && item.tags.length) parts.push(item.tags.join("·"));
  return { vod_id: "huangguo:" + String(item.id), vod_name: String(item.title || ""), vod_pic: hgProxyCover(item.cover || ""), vod_remarks: parts.join(" · ") };
}
async function hgRelayM3u8(m3u8Url) {
  if (!/\.m3u8/i.test(m3u8Url)) return "";
  try {
    var relayUrl = HG_RELAY + "playlist.m3u8?u=" + encodeURIComponent(m3u8Url);
    var t = await httpGet(relayUrl, { "User-Agent": UA });
    if (String(t || "").indexOf("#EXTM3U") !== -1) return relayUrl;
  } catch (e) {}
  return "";
}
var HG_CATS = [
  { type_id: "home", type_name: "首页" },
  { type_id: "ai-duanju", type_name: "AI成人短剧" },
  { type_id: "ai-manju", type_name: "AI成人漫剧" },
  { type_id: "ranks/hot", type_name: "排行榜" },
  { type_id: "topic:huangguoduanjuyuanchuang", type_name: "黄果原创爆款" },
  { type_id: "topic:hot-aiduanju", type_name: "精品高分AI短剧" },
  { type_id: "topic:luanlun-aiduanju", type_name: "家庭伦理AI短剧" },
  { type_id: "topic:paranormal-aiduanju", type_name: "灵异诡事AI短剧" },
  { type_id: "topic:xiaoyuan-qingcun", type_name: "校园青春AI短剧" },
  { type_id: "topic:aimori-chongsheng", type_name: "末世重生AI短剧" },
  { type_id: "topic:baihe-nvtong", type_name: "百合女同AI短剧" },
  { type_id: "topic:xiangcun-aichengren", type_name: "田园乡村AI短剧" },
  { type_id: "topic:gufen-wuxiachuanyue", type_name: "古风穿越AI短剧" },
  { type_id: "topic:xianxia-qihuanyaoxiai", type_name: "仙侠奇幻AI短剧" },
  { type_id: "topic:tiancai-nantong", type_name: "天菜男同AI短剧" },
  { type_id: "topic:oumei-duanju", type_name: "欧美精选AI短剧" }
];
var hg = {
  cats: HG_CATS,
  list: async function (cat, page) {
    var tid = String(cat || "home").replace(/^\//, "");
    if (tid === "home") {
      if (page === 1) {
        var html = await hgGetHtml(HG_HOST + "/");
        var list = hgParseCards(html, true);
        return { list: list, hasMore: true, pagecount: 99 };
      }
      var hj = await hgGetJson(HG_HOST + "/api/videos/category/ai-duanju?page=" + (page - 1));
      if (hj && hj.data && Array.isArray(hj.data.items)) {
        var list2 = hj.data.items.map(function (d) { return hgParseApiItem(d); }).filter(function (x) { return x; });
        var pages = parseInt(hj.data.pagination && hj.data.pagination.pages, 10);
        return { list: list2, hasMore: page < (pages > 0 ? pages + 1 : page + 1), pagecount: pages > 0 ? pages + 1 : page + 1 };
      }
      return { list: [], hasMore: false, pagecount: page };
    }
    if (tid.indexOf("rank") !== -1) {
      var html2 = await hgGetHtml(HG_HOST + "/" + tid + "/");
      var list3 = hgParseRankList(html2);
      return { list: list3, hasMore: false, pagecount: 1 };
    }
    if (tid.indexOf("topic:") === 0) {
      var slug = tid.slice(6);
      var tj = await hgGetJson(HG_HOST + "/api/topics/" + slug + "?page=" + page);
      var vids = tj && tj.data && tj.data.videos;
      if (vids && Array.isArray(vids.items)) {
        var list4 = vids.items.map(function (d) { return hgParseApiItem(d); }).filter(function (x) { return x; });
        var pages2 = parseInt(vids.pagination && vids.pagination.pages, 10);
        return { list: list4, hasMore: page < (pages2 > 0 ? pages2 : page + 1), pagecount: pages2 > 0 ? pages2 : page + 1 };
      }
      return { list: [], hasMore: false, pagecount: 1 };
    }
    var json = await hgGetJson(HG_HOST + "/api/videos/category/" + tid + "?page=" + page);
    if (json && json.data && Array.isArray(json.data.items)) {
      var list5 = json.data.items.map(function (d) { return hgParseApiItem(d); }).filter(function (x) { return x; });
      var pages3 = parseInt(json.data.pagination && json.data.pagination.pages, 10);
      return { list: list5, hasMore: page < (pages3 > 0 ? pages3 : page + 1), pagecount: pages3 > 0 ? pages3 : page + 1 };
    }
    var html3 = await hgGetHtml(HG_HOST + "/" + tid + "/" + (page > 1 ? page + "/" : ""));
    var list6 = hgParseCards(html3, false);
    return { list: list6, hasMore: list6.length >= 30, pagecount: list6.length < 30 ? page : page + 1 };
  },
  search: async function (wd) {
    if (!wd) return [];
    var html = await hgGetHtml(HG_HOST + "/search/video/" + encodeURIComponent(wd) + "/");
    return hgParseCards(html, false);
  },
  detail: async function (vid) {
    var id = String(vid || "").trim();
    var bar = id.indexOf(":");
    if (bar >= 0) id = id.slice(bar + 1);
    if (!id) return null;
    var pageUrl = HG_HOST + "/video/" + id + "/";
    var html = await hgGetHtml(pageUrl);
    if (!html) return null;
    var j = hgParseInitialData(html);
    var title = j && j.title ? String(j.title).trim() : "";
    if (!title) title = hgMetaContent(html, "og:title").replace(/\s*-\s*黄果短剧\s*$/, "");
    var pic = (j && (j.coverSrc || j.posterSrc)) || "";
    if (!pic) pic = hgMetaContent(html, "og:image");
    var content = (j && j.description) || hgMetaContent(html, "og:description");
    var epMap = {};
    var maxEp = 0;
    var aRe = /<a\b[^>]*class="[^"]*\bhg-web-play__ep\b[^"]*"[^>]*>/g;
    var am;
    while ((am = aRe.exec(html)) !== null) {
      var tag = am[0];
      var hrefM = tag.match(/href="([^"]+)"/);
      var epM = tag.match(/data-ep-id="(\d+)"/);
      if (!hrefM || !epM) continue;
      var n = parseInt(epM[1], 10);
      epMap[n] = hgAbsUrl(hrefM[1]);
      if (n > maxEp) maxEp = n;
    }
    var srcKeys = j && j.epPlaySrcs ? Object.keys(j.epPlaySrcs) : [];
    for (var si = 0; si < srcKeys.length; si++) { var sn = parseInt(srcKeys[si], 10); if (sn > maxEp) maxEp = sn; }
    var trackKeys = j && j.trackingEpisodes ? Object.keys(j.trackingEpisodes) : [];
    for (var ti = 0; ti < trackKeys.length; ti++) { var tn = parseInt(trackKeys[ti], 10); if (tn > maxEp) maxEp = tn; }
    if (maxEp < 1) maxEp = 1;
    if (!epMap[1]) epMap[1] = pageUrl;
    for (var n2 = 2; n2 <= maxEp; n2++) {
      if (!epMap[n2]) epMap[n2] = HG_HOST + "/video/" + id + "/ep-" + n2 + "/";
    }
    var keys = Object.keys(epMap).map(Number).sort(function (a, b) { return a - b; });
    var eps = keys.map(function (n) { return { no: n, name: "第" + n + "集", url: "huangguo://" + epMap[n].replace(/^https?:\/\/[^/]+/, "") }; });
    return { name: title || ("黄果短剧 " + id), pic: hgProxyCover(pic), desc: content, eps: eps };
  },
  play: async function (vid, no) {
    var raw = String(vid || "");
    if (raw.indexOf("http") !== 0) raw = HG_HOST + (raw.charAt(0) === "/" ? raw : "/" + raw);
    if (no && !/\/ep-\d+\/?$/.test(raw) && !/\/video\/\d+\/ep-/.test(raw)) {
      var m0 = raw.match(/\/video\/(\d+)\/?$/);
      if (m0 && no > 1) raw = HG_HOST + "/video/" + m0[1] + "/ep-" + no + "/";
    }
    if (/\/video\/\d+$/.test(raw)) raw += "/";
    var pageUrl = raw;
    var url = "";
    try {
      var m = pageUrl.match(/\/video\/(\d+)\/(?:ep-(\d+)\/)?/);
      if (m) {
        var v = m[1];
        var ep = m[2] ? parseInt(m[2], 10) : 1;
        var apiUrl = HG_HOST + "/api/videos/" + v + "/episodes/" + ep + "/playback";
        var res = await _jhPost(apiUrl, "{}", { "User-Agent": UA, "Accept": "application/json, text/plain, */*", "Content-Type": "application/json", "Referer": HG_HOST + "/video/" + v + "/" });
        var d = res;
        var main = d && d.data && d.data.streams && d.data.streams.main;
        if (typeof main === "string" && main) url = main.replace(/\\u0026/g, "&").replace(/\\\//g, "/").trim();
      }
    } catch (e) {}
    if (!url) {
      try {
        var html = await hgGetHtml(pageUrl, HG_HOST + "/");
        var j = hgParseInitialData(html);
        if (j) url = j.videoSrc || (j.epPlaySrcs && j.ep ? j.epPlaySrcs[String(j.ep)] : "") || j.previewSrc || j.videoSrcHevc || "";
        if (!url) { var m2 = html.match(/"videoSrc"\s*:\s*"([^"]+)"/); if (m2) url = m2[1]; }
        url = String(url || "").replace(/\\u0026/g, "&").replace(/\\\//g, "/").replace(/&amp;/g, "&").trim();
      } catch (e2) {}
    }
    if (!/^https?:\/\//i.test(url)) return "";
    var relay = await hgRelayM3u8(url);
    return relay || url;
  }
};


/* ================= 平台: 禁果短剧（jinguoduanju.app） ================= */
var JG_API = "https://jinguoduanju.app";
var JG_FETCH = "https://jinguo-fetch.li768435813.workers.dev";
var JG_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15";
var jgToken = "";
var jgDeviceId = "";
function jgT(v) { return String(v == null ? "" : v).trim(); }
function jgRandDevice() {
  var hex = "0123456789abcdef";
  var out = "";
  for (var i = 0; i < 32; i++) out += hex[(Math.random() * 16) | 0];
  return out;
}
async function jgPostVia(leg, path, body) {
  var base = leg === 1 ? JG_FETCH : JG_API;
  var headers = { "Accept": "application/json", "Content-Type": "application/json", "User-Agent": JG_UA, "Referer": JG_API + "/", "Origin": JG_API };
  try {
    var r = await _jhPost(base + "/api/v1" + path, JSON.stringify(body), headers);
    if (!r || typeof r !== "object") return null;
    return r;
  } catch (e) { return null; }
}
async function jgGetVia(leg, path, query, token) {
  var base = leg === 1 ? JG_FETCH : JG_API;
  var url = base + "/api/v1" + path;
  var qs = [];
  var keys = Object.keys(query || {});
  for (var i = 0; i < keys.length; i++) {
    var v = query[keys[i]];
    if (v == null || v === "") continue;
    qs.push(encodeURIComponent(keys[i]) + "=" + encodeURIComponent(String(v)));
  }
  if (qs.length) url += "?" + qs.join("&");
  var headers = { "Accept": "application/json", "User-Agent": JG_UA, "Referer": JG_API + "/", "Origin": JG_API, "Authorization": "Bearer " + token };
  try {
    var r = await httpGetJson(url, headers);
    return r;
  } catch (e) { return null; }
}
async function jgEnsureToken() {
  if (jgToken) return jgToken;
  if (!jgDeviceId) jgDeviceId = jgRandDevice();
  var body = { deviceId: "h5:" + jgDeviceId, channelCode: "", attributionToken: "" };
  var d = await jgPostVia(0, "/auth/device", body);
  if (!d) d = await jgPostVia(1, "/auth/device", body);
  jgToken = d && d.token ? String(d.token) : "";
  if (!jgToken) throw new Error("设备登录失败");
  return jgToken;
}
async function jgApiGet(path, query) {
  await jgEnsureToken();
  var d = await jgGetVia(0, path, query, jgToken);
  if (!d) d = await jgGetVia(1, path, query, jgToken);
  if (d === "__HTTP401__" || (d && d.status === 401)) {
    jgToken = "";
    return jgApiGet(path, query);
  }
  return d;
}
var JG_CATS = [
  { type_id: "heat", type_name: "热度" },
  { type_id: "latest", type_name: "最新" },
  { type_id: "landing", type_name: "首页推荐" },
  { type_id: "nav_all", type_name: "全部" },
  { type_id: "nav_original", type_name: "原创精品" },
  { type_id: "nav_single", type_name: "单体作品" },
  { type_id: "nav_anime", type_name: "动漫改编" },
  { type_id: "nav_movie", type_name: "影视改编" },
  { type_id: "len_multi", type_name: "多集" },
  { type_id: "len_single", type_name: "单集" },
  { type_id: "tag_mogai", type_name: "魔改" },
  { type_id: "tag_dushi", type_name: "都市" },
  { type_id: "tag_zhichang", type_name: "职场" },
  { type_id: "tag_qihuan", type_name: "奇幻" },
  { type_id: "tag_guzhuang", type_name: "古装" },
  { type_id: "tag_dongman", type_name: "动漫" },
  { type_id: "tag_tianchong", type_name: "甜宠" },
  { type_id: "tag_nuelian", type_name: "虐恋" },
  { type_id: "tag_chuanyue", type_name: "穿越" }
];
var JG_CAT_QUERY = {
  heat: { sort: "heat" },
  latest: { sort: "latest" },
  landing: null,
  nav_all: { sort: "latest", navigationId: 2 },
  nav_original: { sort: "latest", navigationId: 7 },
  nav_single: { sort: "latest", navigationId: 3 },
  nav_anime: { sort: "latest", navigationId: 6 },
  nav_movie: { sort: "latest", navigationId: 5 },
  len_multi: { sort: "latest", length: "multi" },
  len_single: { sort: "latest", length: "single" },
  tag_mogai: { sort: "latest", _tagFilter: "魔改" },
  tag_dushi: { sort: "latest", _tagFilter: "都市" },
  tag_zhichang: { sort: "latest", _tagFilter: "职场" },
  tag_qihuan: { sort: "latest", _tagFilter: "奇幻" },
  tag_guzhuang: { sort: "latest", _tagFilter: "古装" },
  tag_dongman: { sort: "latest", _tagFilter: "动漫" },
  tag_tianchong: { sort: "latest", _tagFilter: "甜宠" },
  tag_nuelian: { sort: "latest", _tagFilter: "虐恋" },
  tag_chuanyue: { sort: "latest", _tagFilter: "穿越" }
};
function jgToVod(it) {
  if (!it || !it.id) return null;
  var cover = it.coverUrl || it.cover || "";
  if (cover && !/^https?:\/\//i.test(cover)) cover = JG_API + (cover.charAt(0) === "/" ? cover : "/" + cover);
  var ep = it.episodeCount || "";
  var remark = ep ? "全" + ep + "集" : "";
  var tags = Array.isArray(it.tags) ? it.tags.join(" · ") : "";
  if (tags) remark = remark ? remark + " · " + tags : tags;
  return { vod_id: "jinguo:" + it.id, vod_name: jgT(it.title) || String(it.id), vod_pic: cover, vod_remarks: remark };
}
var jg = {
  cats: JG_CATS,
  list: async function (cat, page) {
    var tid = cat || "latest";
    page = Math.max(1, parseInt(page, 10) || 1);
    if (tid === "landing") {
      var data = await jgApiGet("/landing", {});
      var list = (data && data.dramas) || [];
      var PS = 24;
      var sliced = list.slice((page - 1) * PS, page * PS);
      return { list: sliced.map(jgToVod).filter(function (x) { return x; }), hasMore: list.length > page * PS, pagecount: page };
    }
    var q = {};
    var src = JG_CAT_QUERY[tid] || { sort: "latest" };
    var sk = Object.keys(src);
    for (var i = 0; i < sk.length; i++) q[sk[i]] = src[sk[i]];
    var tagFilter = q._tagFilter || "";
    delete q._tagFilter;
    var list2 = await jgApiGet("/dramas", q);
    if (!Array.isArray(list2)) list2 = [];
    if (tagFilter) list2 = list2.filter(function (it) { return Array.isArray(it.tags) && it.tags.some(function (x) { return String(x) === tagFilter; }); });
    var PS2 = 24;
    var sliced2 = list2.slice((page - 1) * PS2, page * PS2);
    return { list: sliced2.map(jgToVod).filter(function (x) { return x; }), hasMore: list2.length > page * PS2, pagecount: list2.length > page * PS2 ? page + 1 : page };
  },
  search: async function (wd) {
    if (!wd) return [];
    var list = await jgApiGet("/dramas", { sort: "latest", q: wd });
    if (!Array.isArray(list)) list = [];
    return list.slice(0, 24).map(jgToVod).filter(function (x) { return x; });
  },
  detail: async function (vid) {
    var id = String(vid || "").trim();
    var bar = id.indexOf(":");
    if (bar >= 0) id = id.slice(bar + 1);
    if (!id) return null;
    var data = await jgApiGet("/dramas/" + encodeURIComponent(id), {});
    var drama = (data && data.drama) || {};
    var eps = (data && data.episodes) || [];
    var cover = drama.coverUrl || "";
    if (cover && !/^https?:\/\//i.test(cover)) cover = JG_API + (cover.charAt(0) === "/" ? cover : "/" + cover);
    var tags = Array.isArray(drama.tags) ? drama.tags.join(" · ") : "";
    var out = eps.map(function (ep, i) {
      var n = ep.number || i + 1;
      var epId = ep.id || "";
      var title = jgT(ep.title || "第" + n + "集");
      return { no: n, name: title, url: "jinguo://" + id + "/" + n + "@" + epId, clarity: String(epId) };
    });
    if (!out.length) out.push({ no: 1, name: "第1集", url: "jinguo://" + id + "/1@", clarity: "" });
    return { name: jgT(drama.title) || id, pic: cover, desc: tags, eps: out };
  },
  play: async function (vid, no, clarity) {
    var episodeId = jgT(clarity);
    if (!episodeId) {
      var data = await jgApiGet("/dramas/" + encodeURIComponent(vid), {});
      var eps = (data && data.episodes) || [];
      for (var i = 0; i < eps.length; i++) {
        if (String(eps[i].number) === String(no) || String(eps[i].id) === String(no)) { episodeId = jgT(eps[i].id); break; }
      }
      if (!episodeId && eps.length) episodeId = jgT(eps[0].id);
    }
    if (!episodeId) return "";
    var playData = await jgApiGet("/episodes/" + encodeURIComponent(episodeId) + "/play", {});
    return jgT(playData && playData.videoUrl);
  }
};


/* ================= 平台: 野果短剧（yeguodj.com） ================= */
var YG_API = "https://yeguodj.com/api.php";
var YG_FETCH = "https://yeguo-fetch.li768435813.workers.dev/api.php";
var YG_SITE = "https://yeguodj.com";
var YG_BAGUA = "https://bagua-img-proxy.li768435813.workers.dev";
var YG_51 = "https://51chigua.li768435813.workers.dev";
var YG_RELAY = "https://javsb-relay.li768435813.workers.dev/m3u8?u=";
var YG_KEY = "2acf7e91e9864673";
var YG_IV = "1c29882d3ddfcfd6";
function ygT(v) { return String(v == null ? "" : v).trim(); }
async function ygApiPostOnce(base, path, body) {
  var url = base + path;
  var headers = { "Accept": "application/json, text/plain, */*", "Content-Type": "application/json", "User-Agent": UA, "Referer": YG_SITE + "/", "Origin": YG_SITE };
  var d = await _jhPost(url, JSON.stringify(body || {}), headers);
  if (!d || typeof d !== "object") throw new Error("空响应: " + path);
  if (typeof d.data === "string" && d.data.length > 20) {
    var plain = aesCbcDecryptB64(YG_KEY, YG_IV, d.data);
    d.data = JSON.parse(plain);
  }
  return d;
}
async function ygApiPost(path, body) {
  var bases = [YG_API, YG_FETCH];
  var lastErr = null;
  for (var i = 0; i < bases.length; i++) {
    try { return await ygApiPostOnce(bases[i], path, body); }
    catch (e) { lastErr = e; if (e && /解密失败/.test(String(e.message || ""))) throw e; }
  }
  throw lastErr || new Error("请求失败: " + path);
}
function ygUnwrap(d) {
  if (!d) return {};
  var x = d.data != null ? d.data : d;
  if (x && x.data != null && typeof x.data === "object") return x.data;
  return x;
}
function ygShrinkCover(u) {
  if (!u) return "";
  return "https://images.weserv.nl/?url=" + encodeURIComponent(u) + "&w=400&q=75&output=jpg";
}
function ygProxiedCover(url) {
  url = ygT(url);
  if (!url) return "";
  if (/pic\.sugfew\.cn|pic\.jtzatly\.cn/i.test(url)) return ygShrinkCover(YG_BAGUA + "/img?url=" + encodeURIComponent(url));
  if (/pic\.nihmcl\.cn|pic\.hdhwqx\.cn|pic\.biacea\.cn|pic\.vojggi\.cn/i.test(url)) return ygShrinkCover(YG_51 + "/img?url=" + encodeURIComponent(url));
  return url;
}
function ygToVod(it) {
  if (!it) return null;
  var id = ygT(it.video_id != null ? it.video_id : it.id);
  if (!id || !/^\d+$/.test(id)) return null;
  var title = ygT(it.title || it.video_title || it.name);
  if (!title) return null;
  var ep = it.episode_count || it.episodes || "";
  var remark = ep ? "更新至" + ep + "集" : ygT(it.update_status || "");
  return { vod_id: "yeguo:" + id, vod_name: title, vod_pic: ygProxiedCover(ygT(it.cover || it.cover_img || it.pic || "")), vod_remarks: remark };
}
function ygListFrom(data) {
  var inner = ygUnwrap({ data: data });
  var arr = (inner && inner.list) || (inner && inner.top_list) || (Array.isArray(inner) ? inner : []);
  var out = [];
  var seen = {};
  for (var i = 0; i < arr.length; i++) {
    var v = ygToVod(arr[i]);
    if (!v || seen[v.vod_id]) continue;
    seen[v.vod_id] = 1;
    out.push(v);
  }
  return out;
}
var YG_CATS = [
  { type_id: "home", type_name: "首页推荐" },
  { type_id: "rank", type_name: "排行榜" },
  { type_id: "yuanchuang", type_name: "野果原创" },
  { type_id: "zhenren", type_name: "真人短剧" },
  { type_id: "mogai", type_name: "魔改漫剧" },
  { type_id: "manju", type_name: "漫剧" },
  { type_id: "aiduanju", type_name: "AI短剧" },
  { type_id: "wanghong", type_name: "网红改编" },
  { type_id: "jinji", type_name: "禁忌伦理" },
  { type_id: "zhichang", type_name: "职场反差" }
];
var yg = {
  cats: YG_CATS,
  list: async function (cat, page) {
    var id = cat || "home";
    page = Math.max(1, parseInt(page, 10) || 1);
    var d;
    if (id === "home") {
      if (page > 1) {
        d = await ygApiPost("/api/theater/exploreList", { page: page - 1, limit: 24 });
        var list = ygListFrom(d.data);
        return { list: list, hasMore: list.length >= 24, pagecount: list.length ? page + 1 : page };
      }
      d = await ygApiPost("/api/home/homePage", {});
      var inner = ygUnwrap(d);
      var list2 = (inner && inner.top_list) || [];
      var mods = (inner && inner.modules && inner.modules.list) || [];
      for (var mi = 0; mi < mods.length; mi++) {
        if (mods[mi] && Array.isArray(mods[mi].list)) list2 = list2.concat(mods[mi].list);
        else if (mods[mi] && (mods[mi].video_id || mods[mi].id)) list2.push(mods[mi]);
      }
      return { list: ygListFrom({ list: list2 }), hasMore: true, pagecount: page + 1 };
    } else if (id === "rank") {
      d = await ygApiPost("/api/theater/videoRank", { page: page, limit: 24 });
    } else if (id === "yuanchuang") {
      d = await ygApiPost("/api/theater/exploreList", { page: page, limit: 24, theme: 7 });
    } else if (id === "zhenren") {
      d = await ygApiPost("/api/theater/exploreList", { page: page, limit: 24, theme: 8 });
    } else if (id === "mogai") {
      d = await ygApiPost("/api/theater/exploreList", { page: page, limit: 24, theme: 9 });
    } else if (id === "wanghong") {
      d = await ygApiPost("/api/theater/exploreList", { page: page, limit: 24, theme: 10 });
    } else if (id === "jinji") {
      d = await ygApiPost("/api/theater/exploreList", { page: page, limit: 24, setting: 23 });
    } else if (id === "zhichang") {
      d = await ygApiPost("/api/theater/exploreList", { page: page, limit: 24, setting: 24 });
    } else {
      d = await ygApiPost("/api/theater/exploreList", { page: page, limit: 24 });
    }
    var list3 = ygListFrom(d.data);
    return { list: list3, hasMore: list3.length >= 24, pagecount: list3.length ? page + 1 : page };
  },
  search: async function (wd) {
    if (!wd) return [];
    var d = await ygApiPost("/api/search/result", { keyword: wd, page: 1, tab: "video" });
    return ygListFrom(d.data);
  },
  detail: async function (vid) {
    var id = String(vid || "").trim();
    var bar = id.indexOf(":");
    if (bar >= 0) id = id.slice(bar + 1);
    id = id.split("||")[0].split(":")[0];
    if (!id || !/^\d+$/.test(id)) return null;
    var d = await ygApiPost("/api/playlet/detail", { video_id: Number(id), id: Number(id), episode_id: "0", related_limit: "0" });
    var info = ygUnwrap(d);
    if (info.video_id == null && info.data) info = info.data;
    var title = ygT(info.title || id);
    var cover = ygProxiedCover(ygT(info.cover || info.cover_img || ""));
    var eps = Array.isArray(info.episodes) ? info.episodes : [];
    var seen = {};
    var epItems = [];
    for (var i = 0; i < eps.length; i++) {
      var ep = eps[i];
      if (!ep) continue;
      var eid = ygT(ep.id || ep.episode_id || "");
      var n = Number(ep.sort || ep.episode || 0) || 0;
      if (!eid || !/^\d+$/.test(eid) || n < 1 || seen[eid]) continue;
      seen[eid] = 1;
      epItems.push({ n: n, eid: eid, title: ygT(ep.title || "第" + n + "集") });
    }
    epItems.sort(function (a, b) { return a.n - b.n; });
    if (!epItems.length) return null;
    return { name: title, pic: cover, desc: ygT(info.description || info.intro || ""), eps: epItems.map(function (e) { return { no: e.n, name: e.title, url: "yeguo://" + id + "/" + e.n + "@" + e.eid, clarity: String(e.eid) }; }) };
  },
  play: async function (vid, no, clarity) {
    var episodeId = ygT(clarity);
    if (!episodeId) {
      var d = await ygApiPost("/api/playlet/detail", { video_id: Number(vid), id: Number(vid), episode_id: "0", related_limit: "0" });
      var info = ygUnwrap(d);
      if (info.video_id == null && info.data) info = info.data;
      var eps = Array.isArray(info.episodes) ? info.episodes : [];
      for (var i = 0; i < eps.length; i++) {
        var n = Number(eps[i].sort || eps[i].episode || 0) || 0;
        if (n === Number(no)) { episodeId = ygT(eps[i].id || eps[i].episode_id || ""); break; }
      }
      if (!episodeId && eps.length) episodeId = ygT(eps[0].id || eps[0].episode_id || "");
    }
    if (!episodeId) return "";
    var d2 = await ygApiPost("/api/playlet/play", { video_id: Number(vid) || vid, playlet_id: Number(vid) || vid, episode_id: Number(episodeId) || episodeId });
    var info2 = ygUnwrap(d2);
    if (info2.video_url == null && info2.data) info2 = info2.data;
    var url = ygT(info2.video_url || info2.video_url_h265 || "");
    if (!url) return "";
    return /\.m3u8/i.test(url) ? YG_RELAY + encodeURIComponent(url) : url;
  }
};


/* ================= 平台: 黄瓜短剧（hguadj.com，Nuxt + c-api） ================= */
var HGU_API = "https://www.hguadj.com/c-api";
var HGU_SITE = "https://www.hguadj.com";
function hguT(v) { return String(v == null ? "" : v).trim(); }
async function hguGet(path) {
  var d = await httpGetJson(HGU_API + path, { "Accept": "application/json", "Referer": HGU_SITE + "/", "User-Agent": UA });
  if (!d || d.code !== 0) throw new Error("黄瓜接口失败: " + path + " code=" + (d && d.code));
  return d.data;
}
async function hguPost(path, body) {
  var d = await httpPostJson(HGU_API + path, body || {}, { "Accept": "application/json", "Referer": HGU_SITE + "/", "User-Agent": UA });
  if (!d || d.code !== 0) throw new Error("黄瓜接口失败: " + path + " code=" + (d && d.code));
  return d.data;
}
function hguCover(u) {
  u = hguT(u);
  if (!u) return "";
  if (u.charAt(0) === "/") return HGU_SITE + u;
  return u;
}
function hguToVod(it) {
  if (!it) return null;
  var card = it.card || it;
  var id = card.contentId != null ? String(card.contentId) : String(it.contentId || "");
  if (!id || !/^\d+$/.test(id)) return null;
  var title = hguT(card.title);
  if (!title) return null;
  var ep = card.episodeCount || "";
  var remark = ep ? "更新至" + ep + "集" : hguT(card.updateStatus || "");
  return { vod_id: "huanggua:" + id, vod_name: title, vod_pic: hguCover(hguT(card.coverUrl || "")), vod_remarks: remark };
}
function hguListFrom(items) {
  var out = [];
  var seen = {};
  for (var i = 0; i < (items || []).length; i++) {
    var v = hguToVod(items[i]);
    if (!v || seen[v.vod_id]) continue;
    seen[v.vod_id] = 1;
    out.push(v);
  }
  return out;
}
var HGU_CATS = [
  { type_id: "home", type_name: "首页推荐" },
  { type_id: "yuanchuang", type_name: "黄瓜原创" },
  { type_id: "ai-duanju", type_name: "AI成人短剧" },
  { type_id: "ai-manju", type_name: "AI成人漫剧" },
  { type_id: "mogai", type_name: "魔改短剧" },
  { type_id: "jingxuan", type_name: "精选好剧" },
  { type_id: "zhichang", type_name: "职场潜规则" },
  { type_id: "gufeng", type_name: "古风情事" },
  { type_id: "dushi", type_name: "都市深夜" },
  { type_id: "heidao", type_name: "黑道风云" },
  { type_id: "jinji", type_name: "禁忌之恋" },
  { type_id: "xiaoyuan", type_name: "校园青春" },
  { type_id: "chongsheng", type_name: "重生归来" },
  { type_id: "badong", type_name: "霸道总裁" },
  { type_id: "jinji-youxi", type_name: "禁忌游戏" },
  { type_id: "moshi", type_name: "末世降临" },
  { type_id: "luma", type_name: "绿帽NTR" },
  { type_id: "naodong", type_name: "脑洞魔改" },
  { type_id: "qianren", type_name: "前任来袭" },
  { type_id: "youmo", type_name: "幽默搞笑" },
  { type_id: "aiqing", type_name: "爱情三角恋" },
  { type_id: "xiuxian", type_name: "成人修仙" },
  { type_id: "jiedi", type_name: "姐弟恋情" },
  { type_id: "rengui", type_name: "人鬼情缘" }
];
var HGU_COLLS = {
  yuanchuang: [50, 286], "ai-duanju": [44, 348], "ai-manju": [45, 349], mogai: [48, 321],
  jingxuan: [41, 173], zhichang: [41, 251], gufeng: [41, 318], dushi: [41, 319],
  heidao: [41, 320], jinji: [41, 333], xiaoyuan: [41, 334], chongsheng: [41, 335],
  badong: [41, 336], "jinji-youxi": [41, 337], moshi: [41, 338], luma: [41, 340],
  naodong: [41, 341], qianren: [41, 342], youmo: [41, 343], aiqing: [41, 344],
  xiuxian: [41, 345], jiedi: [41, 346], rengui: [41, 347]
};
var hgu = {
  cats: HGU_CATS,
  list: async function (cat, page) {
    var id = cat || "home";
    page = Math.max(1, parseInt(page, 10) || 1);
    if (id === "home") {
      var d = await hguPost("/home/category", { category_id: "all", page: page, page_size: 24 });
      var list = hguListFrom(d.items || []);
      return { list: list, hasMore: d.hasMore === true, pagecount: list.length ? page + 1 : page };
    }
    var coll = HGU_COLLS[id];
    if (!coll) return { list: [], hasMore: false, pagecount: page };
    if (page > 1) return { list: [], hasMore: false, pagecount: page };
    var d2 = await hguPost("/v1/page-config/list", { pageKey: "home", menuId: coll[0], collectionId: coll[1], sort: "hot", cursor: "", pageSize: 24 });
    var list2 = hguListFrom(d2.items || []);
    return { list: list2, hasMore: false, pagecount: 1 };
  },
  search: async function (wd) {
    return [];
  },
  detail: async function (vid) {
    var id = String(vid || "").trim().split(":").pop().split("||")[0].split(":")[0];
    if (!id || !/^\d+$/.test(id)) return null;
    var d = await hguGet("/v1/videos/" + id);
    var detail = d.detail || {};
    var title = hguT(detail.title || id);
    var cover = hguCover(hguT(detail.coverUrl || ""));
    var eps = Array.isArray(d.episodes) ? d.episodes : [];
    var seen = {};
    var epItems = [];
    for (var i = 0; i < eps.length; i++) {
      var ep = eps[i];
      if (!ep) continue;
      var eid = hguT(ep.episodeId || "");
      var n = Number(ep.index || 0) || 0;
      if (!eid || !/^\d+$/.test(eid) || n < 1 || seen[eid]) continue;
      seen[eid] = 1;
      epItems.push({ n: n, eid: eid, title: hguT(ep.title || "第" + n + "集") });
    }
    epItems.sort(function (a, b) { return a.n - b.n; });
    if (!epItems.length) return null;
    return { name: title, pic: cover, desc: hguT(detail.description || ""), eps: epItems.map(function (e) { return { no: e.n, name: e.title, url: "huanggua://" + id + "/" + e.n + "@" + e.eid, clarity: String(e.eid) }; }) };
  },
  play: async function (vid, no, clarity) {
    var episodeId = hguT(clarity);
    if (!episodeId) {
      var d = await hguGet("/v1/videos/" + vid);
      var eps = Array.isArray(d.episodes) ? d.episodes : [];
      for (var i = 0; i < eps.length; i++) {
        if (Number(eps[i].index || 0) === Number(no)) { episodeId = hguT(eps[i].episodeId || ""); break; }
      }
      if (!episodeId && eps.length) episodeId = hguT(eps[0].episodeId || "");
    }
    if (!episodeId) return "";
    var d2 = await hguGet("/v1/videos/" + vid + "/play?episodeId=" + episodeId);
    return hguT(d2.playUrl || d2.url || "");
  }
};


/* ================= 平台: 爱果短剧（aigo.me，Next.js + /api/ui） ================= */
var AG_API = "https://aigo.me/api/ui";
var AG_SITE = "https://aigo.me";
function agT(v) { return String(v == null ? "" : v).trim(); }
async function agGet(path) {
  return await httpGetJson(AG_API + path, { "Accept": "application/json", "Referer": AG_SITE + "/", "User-Agent": UA });
}
async function agPost(path, body) {
  return await httpPostJson(AG_API + path, body || {}, { "Accept": "application/json", "Referer": AG_SITE + "/", "User-Agent": UA });
}
function agToVod(it) {
  if (!it) return null;
  var id = agT(it.id || "");
  if (!id) return null;
  var title = agT(it.title);
  if (!title) return null;
  var ep = it.episodeCount || it.publishedEpisodeCount || "";
  var remark = ep ? "更新至" + ep + "集" : "";
  return { vod_id: "aiguo:" + id, vod_name: title, vod_pic: agT(it.coverUrl || it.coverThumbUrl || ""), vod_remarks: remark };
}
function agListFrom(items) {
  var out = [];
  var seen = {};
  for (var i = 0; i < (items || []).length; i++) {
    var v = agToVod(items[i]);
    if (!v || seen[v.vod_id]) continue;
    seen[v.vod_id] = 1;
    out.push(v);
  }
  return out;
}
var AG_CATS = [
  { type_id: "all", type_name: "全部" },
  { type_id: "2fabdc14-040d-4521-a384-01ff6739f263", type_name: "黄果短剧" },
  { type_id: "550d33e8-fc22-4d3e-9548-80426fa68718", type_name: "爱果原创" },
  { type_id: "6d650047-4b52-4099-8f32-3edac58526ee", type_name: "魔改短剧" }
];
var ag = {
  cats: AG_CATS,
  list: async function (cat, page) {
    var id = cat || "all";
    page = Math.max(1, parseInt(page, 10) || 1);
    var q = id === "all" ? "" : "&categoryId=" + encodeURIComponent(id);
    var d = await agGet("/catalog/dramas?page=" + page + "&limit=24" + q);
    var items = Array.isArray(d) ? d : (d && Array.isArray(d.data) ? d.data : []);
    var list = agListFrom(items);
    return { list: list, hasMore: list.length >= 24, pagecount: list.length ? page + 1 : page };
  },
  search: async function (wd) {
    var d = await agGet("/catalog/dramas?page=1&limit=24&keyword=" + encodeURIComponent(wd || ""));
    var items = Array.isArray(d) ? d : (d && Array.isArray(d.data) ? d.data : []);
    return agListFrom(items).slice(0, 20);
  },
  detail: async function (vid) {
    var id = String(vid || "").trim().split(":").pop();
    if (!id) return null;
    var d = await agGet("/catalog/dramas/" + encodeURIComponent(id));
    var info = (d && d.data) || d || {};
    var title = agT(info.title || id);
    var cover = agT(info.coverUrl || info.coverThumbUrl || "");
    var eps = await agGet("/catalog/dramas/" + encodeURIComponent(id) + "/episodes");
    var epList = Array.isArray(eps) ? eps : (eps && Array.isArray(eps.data) ? eps.data : []);
    var seen = {};
    var epItems = [];
    for (var i = 0; i < epList.length; i++) {
      var ep = epList[i];
      if (!ep) continue;
      var eid = agT(ep.id || "");
      var n = Number(ep.episodeNumber || 0) || 0;
      if (!eid || n < 1 || seen[eid]) continue;
      seen[eid] = 1;
      epItems.push({ n: n, eid: eid, title: agT(ep.title || "第" + n + "集") });
    }
    epItems.sort(function (a, b) { return a.n - b.n; });
    if (!epItems.length) return null;
    return { name: title, pic: cover, desc: agT(info.description || ""), eps: epItems.map(function (e) { return { no: e.n, name: e.title, url: "aiguo://" + id + "/" + e.n + "@" + e.eid, clarity: String(e.eid) }; }) };
  },
  play: async function (vid, no, clarity) {
    var episodeId = agT(clarity);
    if (!episodeId) {
      var eps = await agGet("/catalog/dramas/" + encodeURIComponent(vid) + "/episodes");
      var epList = Array.isArray(eps) ? eps : (eps && Array.isArray(eps.data) ? eps.data : []);
      for (var i = 0; i < epList.length; i++) {
        if (Number(epList[i].episodeNumber || 0) === Number(no)) { episodeId = agT(epList[i].id || ""); break; }
      }
      if (!episodeId && epList.length) episodeId = agT(epList[0].id || "");
    }
    if (!episodeId) return "";
    var key = "ag-" + Date.now() + "-" + Math.floor(Math.random() * 100000);
    var d = await httpPostJson(AG_API + "/episodes/" + encodeURIComponent(episodeId) + "/playback", {}, { "Accept": "application/json", "Content-Type": "application/json", "Referer": AG_SITE + "/", "User-Agent": UA, "Idempotency-Key": key });
    var info = (d && d.data) || d || {};
    return agT(info.playUrl || info.url || info.playbackUrl || info.videoUrl || "");
  }
};

// 黑桃短剧（heitaodj.com，MacCMS）：播放器页带年龄 cookie 后回 player_aaaa JSON，
// url 字段即 play.djqiepian.app 的 m3u8；会员剧播放器页无 player_aaaa，play 回空。
// m3u8 为 AES-128 加密（key.key 相对路径），播放器直接播 m3u8 即可。
var HT_SITE = "https://heitaodj.com";
var HT_HEADERS = { "Referer": HT_SITE + "/", "User-Agent": UA, "Cookie": "heitao_age_confirmed=1" };
function htT(v) { return String(v == null ? "" : v).trim(); }
function htListFrom(html) {
  var out = [];
  var seen = {};
  var re = /<a class="thumb" href="\/index\.php\/vod\/detail\/id\/(\d+)\.html" title="([^"]+)"[^>]*>\s*<img[^>]+src="([^"]+)"/g;
  var m;
  while ((m = re.exec(html)) !== null) {
    var id = m[1];
    if (seen[id]) continue;
    seen[id] = 1;
    out.push({ vod_id: "heitao:" + id, vod_name: htT(m[2]), vod_pic: htT(m[3]), vod_remarks: "" });
  }
  return out;
}
var HT_CATS = [
  { type_id: "free", type_name: "免费专区" },
  { type_id: "1", type_name: "现代都市" },
  { type_id: "2", type_name: "古装传奇" },
  { type_id: "3", type_name: "仙侠玄幻" },
  { type_id: "4", type_name: "科幻脑洞" },
  { type_id: "5", type_name: "灵异悬疑" },
  { type_id: "6", type_name: "其他短剧" }
];
var ht = {
  cats: HT_CATS,
  list: async function (cat, page) {
    var id = cat || "free";
    page = Math.max(1, parseInt(page, 10) || 1);
    var url;
    if (id === "free") {
      url = page <= 1 ? HT_SITE + "/index.php/vod/free.html" : HT_SITE + "/index.php/vod/free/page/" + page + ".html";
    } else {
      url = page <= 1
        ? HT_SITE + "/index.php/vod/type/id/" + id + ".html"
        : HT_SITE + "/index.php/vod/type/id/" + id + "/page/" + page + ".html";
    }
    var html = await httpGet(url, HT_HEADERS);
    var list = htListFrom(html || "");
    return { list: list, hasMore: list.length >= 20, pagecount: list.length ? page + 1 : page };
  },
  search: async function (wd) {
    var html = await httpGet(HT_SITE + "/index.php/vod/search.html?wd=" + encodeURIComponent(wd || ""), HT_HEADERS);
    return htListFrom(html || "").slice(0, 20);
  },
  detail: async function (vid) {
    var id = String(vid || "").trim().split(":").pop();
    if (!id) return null;
    var html = await httpGet(HT_SITE + "/index.php/vod/detail/id/" + id + ".html", HT_HEADERS);
    if (!html) return null;
    var title = "";
    var tm = html.match(/<title>([^<]*)<\/title>/i);
    if (tm) title = htT(tm[1]).replace(/\s*-\s*黑桃短剧\s*$/i, "").split(" - ")[0];
    if (!title) title = id;
    var cover = "";
    var cm = html.match(/og:image[^>]+content="([^"]+)"/i);
    if (cm) cover = htT(cm[1]);
    var seen = {};
    var epItems = [];
    var re = /\/index\.php\/vod\/play\/id\/(\d+)\/sid\/(\d+)\/nid\/(\d+)\.html/g;
    var m;
    while ((m = re.exec(html)) !== null) {
      var nid = parseInt(m[3], 10) || 0;
      if (nid < 1 || seen[nid]) continue;
      seen[nid] = 1;
      epItems.push({ n: nid, sid: m[2] });
    }
    epItems.sort(function (a, b) { return a.n - b.n; });
    if (!epItems.length) return null;
    return { name: title, pic: cover, desc: "", eps: epItems.map(function (e) { return { no: e.n, name: "第" + e.n + "集", url: "heitao://" + id + "/" + e.n }; }) };
  },
  play: async function (vid, no, clarity) {
    var id = String(vid || "").trim().split(":").pop();
    var nid = Math.max(1, parseInt(no, 10) || 1);
    if (!id) return "";
    var html = await httpGet(HT_SITE + "/index.php/vod/player/id/" + id + "/nid/" + nid + "/sid/1.html", HT_HEADERS);
    if (!html) return "";
    // player_aaaa 里的 URL 是 JSON 转义过的 https:\/\/play.djqiepian.app\/...，须先去转义。
    var m = html.match(/"url"\s*:\s*"(https?:[^"]+)"/);
    if (!m) return "";
    return htT(m[1]).replace(/\\\//g, "/");
  }
};

// 柚子短剧（youzidj.com，SSR）：播放走 youzidj-fetch Worker /play?vid=（同独立柚子 REX 1.0.6 链）。
var YZ_SITE = "https://youzidj.com";
var YZ_FETCH = "https://youzidj-fetch.li768435813.workers.dev";
var YZ_GENRES = [["cultivation", "修仙"], ["wealthy-family", "豪门"], ["urban", "都市"], ["costume", "古装"], ["family-ethics", "家庭伦理"], ["martial-arts", "武侠"], ["campus", "校园"]];
var YZ_TAGS = [["romance", "情感"], ["yu-jie", "御姐"], ["ni-xi", "逆袭"], ["tiao-jiao", "调教"], ["shu-nu", "熟女"], ["ren-qi", "人妻"], ["hou-gong", "后宫"], ["tou-qing", "偷情"], ["qi-huan", "奇幻"], ["xi-tong", "系统"], ["nu-pu", "女仆"], ["luo-li", "萝莉"], ["lu-mao", "绿帽"], ["xuan-yi", "悬疑"], ["mu-zi", "母子"], ["jiao-shi", "教师"], ["apocalypse", "末日"], ["chong-sheng", "重生"], ["chuan-yue", "穿越"], ["fu-nu", "父女"], ["jie-di", "姐弟"]];
function yzT(v) { return String(v == null ? "" : v).trim(); }
function yzParseCards(html) {
  var list = [];
  var seen = {};
  var re = /\/dramas\/([a-z0-9-]+)\//g;
  var m;
  html = String(html || "");
  while ((m = re.exec(html)) !== null) {
    var slug = m[1];
    if (seen[slug]) continue;
    var seg = html.slice(Math.max(0, m.index - 1200), m.index + 1200);
    if (seg.indexOf("drama-card") < 0) continue;
    var imgM = seg.match(/<img[^>]+src="([^"]+)"/);
    var altM = seg.match(/alt="([^"]+)"/);
    var titleM = seg.match(/class="[^"]*title[^"]*"[^>]*>([^<]+)</);
    var epM = seg.match(/更新至\s*\d+\s*集|全\s*\d+\s*集/);
    seen[slug] = 1;
    var pic = imgM ? imgM[1] : "";
    if (pic && pic.indexOf("http") !== 0) pic = YZ_SITE + pic;
    list.push({ vod_id: "youzi:" + slug, vod_name: clean(altM ? altM[1] : (titleM ? titleM[1] : slug)), vod_pic: pic, vod_remarks: epM ? epM[0] : "" });
    if (list.length >= 24) break;
  }
  return list;
}
function yzLdEpisodes(html) {
  var out = { name: "", pic: "", desc: "", eps: [] };
  var ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  var lm;
  while ((lm = ldRe.exec(String(html || ""))) !== null) {
    try {
      var d = JSON.parse(lm[1]);
      var items = Array.isArray(d) ? d : [d];
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it && (it["@type"] === "TVSeason" || it.episode)) {
          if (it.name) out.name = it.name;
          if (it.description) out.desc = it.description;
          var img = typeof it.image === "string" ? it.image : (it.image && it.image.url);
          if (img) out.pic = img;
          var eps = it.episode || [];
          for (var j = 0; j < eps.length; j++) {
            var no = parseInt(eps[j].episodeNumber, 10) || (out.eps.length + 1);
            out.eps.push({ no: no, url: eps[j].url || "" });
          }
        }
      }
    } catch (e) {}
  }
  return out;
}
var yz = {
  cats: [{ type_id: "all", type_name: "全部短剧" }]
    .concat(YZ_GENRES.map(function (g) { return { type_id: "g_" + g[0], type_name: g[1] }; }))
    .concat(YZ_TAGS.map(function (g) { return { type_id: "t_" + g[0], type_name: g[1] }; })),
  list: async function (cat, page) {
    page = Math.max(1, parseInt(page, 10) || 1);
    var base = "/dramas/";
    if (cat && cat.indexOf("g_") === 0) base = "/dramas/category/" + cat.slice(2) + "/";
    else if (cat && cat.indexOf("t_") === 0) base = "/tags/" + cat.slice(2) + "/";
    var html = await httpGet(YZ_SITE + base + (page > 1 ? "page/" + page + "/" : ""), { "User-Agent": UA, "Referer": YZ_SITE + "/" });
    var list = yzParseCards(html);
    return { list: list, hasMore: list.length >= 24, pagecount: list.length ? page + 1 : page };
  },
  search: async function (wd) {
    var html = await httpGet(YZ_SITE + "/search/?q=" + encodeURIComponent(wd || ""), { "User-Agent": UA, "Referer": YZ_SITE + "/" });
    return yzParseCards(html).slice(0, 20);
  },
  detail: async function (vid) {
    var slug = String(vid || "").trim().split(":").pop();
    if (!slug) return null;
    var html = await httpGet(YZ_SITE + "/dramas/" + slug + "/", { "User-Agent": UA, "Referer": YZ_SITE + "/" });
    if (!html) return null;
    var ld = yzLdEpisodes(html);
    var eps = ld.eps.map(function (e) { return { no: e.no, name: "第" + e.no + "集", url: "youzi://" + slug + "/" + e.no }; });
    if (!eps.length) {
      var epSet = {};
      var epRe = /\/episode-(\d+)\//g;
      var em;
      while ((em = epRe.exec(html)) !== null) epSet[parseInt(em[1], 10)] = 1;
      var nums = Object.keys(epSet).map(Number).sort(function (a, b) { return a - b; });
      for (var i = 0; i < nums.length; i++) eps.push({ no: nums[i], name: "第" + nums[i] + "集", url: "youzi://" + slug + "/" + nums[i] });
    }
    if (!eps.length) {
      var totalM = html.match(/共\s*(\d+)\s*集|更新至\s*(\d+)\s*集/);
      var total = totalM ? parseInt(totalM[1] || totalM[2], 10) : 1;
      for (var k = 1; k <= total; k++) eps.push({ no: k, name: "第" + k + "集", url: "youzi://" + slug + "/" + k });
    }
    var name = ld.name;
    if (!name) {
      var tm = html.match(/<title>([^<]+)<\/title>/);
      name = tm ? clean(tm[1]).replace(/\s*[-|].*$/, "") : slug;
    }
    var pic = ld.pic || "";
    if (pic && pic.indexOf("http") !== 0) pic = YZ_SITE + pic;
    return { name: name, pic: pic, desc: ld.desc || "", eps: eps };
  },
  play: async function (vid, no) {
    var slug = String(vid || "").trim().split(":").pop();
    no = Math.max(1, parseInt(no, 10) || 1);
    if (!slug) return "";
    var html = await httpGet(YZ_SITE + "/dramas/" + slug + "/", { "User-Agent": UA, "Referer": YZ_SITE + "/" });
    var ld = yzLdEpisodes(html);
    var epUrl = "";
    for (var i = 0; i < ld.eps.length; i++) if (ld.eps[i].no === no && ld.eps[i].url) epUrl = ld.eps[i].url;
    if (!epUrl) epUrl = YZ_SITE + "/dramas/" + slug + "/season-1/episode-" + no + "/";
    if (epUrl.indexOf("http") !== 0) epUrl = YZ_SITE + epUrl;
    var epHtml = await httpGet(epUrl, { "User-Agent": UA, "Referer": YZ_SITE + "/dramas/" + slug + "/" });
    var vm = String(epHtml || "").match(/data-video="([^"]+)"/);
    if (!vm) return "";
    return YZ_FETCH + "/play?vid=" + encodeURIComponent(vm[1]);
  }
};

// 黄桃短剧（aihuangdou.com）：播放 POST /api/edge/request 桥接 playback，body 内层 base64 用纯 JS 编码。
var HD_SITE = "https://aihuangdou.com";
function hdCover(pic) {
  pic = String(pic || "");
  if (pic && pic.indexOf("pic.elcvgx.com") >= 0) return "https://51chigua.li768435813.workers.dev/img?url=" + encodeURIComponent(pic);
  return pic;
}
function hdParseCards(html) {
  var list = [];
  var seen = {};
  var re = /\/drama\/(\d+)\//g;
  var m;
  html = String(html || "");
  while ((m = re.exec(html)) !== null) {
    if (seen[m[1]]) continue;
    var seg = html.slice(Math.max(0, m.index - 1500), m.index + 1500);
    if (seg.indexOf("drama-card") < 0 && seg.indexOf("<article") < 0 && seg.indexOf("card") < 0) continue;
    var imgM = seg.match(/<img[^>]+(?:data-src|src)="([^"]+)"/);
    var altM = seg.match(/alt="([^"]+)"/);
    var epM = seg.match(/更新至\s*\d+\s*集|全\s*\d+\s*集|共\s*\d+\s*集/);
    seen[m[1]] = 1;
    list.push({ vod_id: "huangtao:" + m[1], vod_name: clean(altM ? altM[1] : m[1]), vod_pic: hdCover(imgM ? imgM[1] : ""), vod_remarks: epM ? epM[0] : "" });
    if (list.length >= 24) break;
  }
  return list;
}
var hd = {
  cats: [
    { type_id: "ai-duanju", type_name: "AI短剧" },
    { type_id: "ai-manju", type_name: "AI漫剧" },
    { type_id: "ai-mogai", type_name: "AI魔改" },
    { type_id: "ai-meinv", type_name: "AI美女" }
  ],
  list: async function (cat, page) {
    page = Math.max(1, parseInt(page, 10) || 1);
    var html = await httpGet(HD_SITE + "/" + cat + "/" + (page > 1 ? "page/" + page + "/" : ""), { "User-Agent": UA, "Referer": HD_SITE + "/" });
    var list = hdParseCards(html);
    return { list: list, hasMore: list.length >= 12, pagecount: list.length ? page + 1 : page };
  },
  search: async function (wd) {
    var html = await httpGet(HD_SITE + "/search/?q=" + encodeURIComponent(wd || ""), { "User-Agent": UA, "Referer": HD_SITE + "/" });
    return hdParseCards(html).slice(0, 20);
  },
  detail: async function (vid) {
    var id = String(vid || "").trim().split(":").pop();
    if (!id) return null;
    var html = await httpGet(HD_SITE + "/drama/" + id + "/", { "User-Agent": UA, "Referer": HD_SITE + "/" });
    if (!html) return null;
    var tm = html.match(/<title>([^<]+)<\/title>/);
    var name = tm ? clean(tm[1]).replace(/\s*[-|].*$/, "") : id;
    var coverM = html.match(/property="og:image" content="([^"]+)"/);
    var totalM = html.match(/data-total="(\d+)"/) || html.match(/共\s*(\d+)\s*集/);
    var total = totalM ? parseInt(totalM[1], 10) : 1;
    var eps = [];
    for (var i = 1; i <= total; i++) eps.push({ no: i, name: "第" + i + "集", url: "huangtao://" + id + "/" + i });
    return { name: name, pic: hdCover(coverM ? coverM[1] : ""), desc: "", eps: eps };
  },
  play: async function (vid, no) {
    var id = String(vid || "").trim().split(":").pop();
    no = Math.max(1, parseInt(no, 10) || 1);
    if (!id) return "";
    var body = { method: "POST", path: "/api/videos/" + id + "/episodes/" + no + "/playback", body: b64Encode(utf8Bytes("{}")), content_type: "application/json" };
    var r = await httpPostJson(HD_SITE + "/api/edge/request", body, { "User-Agent": UA, "Referer": HD_SITE + "/video/" + id + "/" });
    var d = r && r.data ? r.data : r;
    var streams = d && d.streams;
    return streams ? (streams.main || streams.preview || "") : "";
  }
};

// MacCMS 黄果模板四站（AiPorn/AI淫航/AI小视频/AIHI）：播放页取 server_session 后调
// /huangguo.php?ac=play，Cookie 从 Widget.http 响应头 set-cookie 手工传递。
function hgtCover(site, pic) {
  pic = String(pic || "");
  if (!pic) return "";
  if (pic.indexOf("http") !== 0) pic = site + (pic.charAt(0) === "/" ? pic : "/" + pic);
  if (/pic\.(elcvgx|adjykj|vojggi|ollkqg|nihmcl|hdhwqx|biacea)\.com/.test(pic)) return "https://51chigua.li768435813.workers.dev/img?url=" + encodeURIComponent(pic);
  return pic;
}
async function hgtGetFull(url, headers) {
  try {
    var res = await Widget.http.get(url, { headers: headers || {}, timeout: TIMEOUT });
    var text = res && res.data != null ? String(res.data) : "";
    var cookie = "";
    try {
      var h = (res && res.headers) || {};
      var raw = h["set-cookie"] || h["Set-Cookie"];
      var arr = Array.isArray(raw) ? raw : (raw ? [raw] : []);
      var pairs = [];
      for (var i = 0; i < arr.length; i++) {
        var parts = String(arr[i]).split(";;");
        for (var j = 0; j < parts.length; j++) {
          var nv = parts[j].split(";")[0].trim();
          if (nv && nv.indexOf("=") >= 0 && pairs.indexOf(nv) < 0) pairs.push(nv);
        }
      }
      cookie = pairs.join("; ");
    } catch (e) {}
    return { text: text, cookie: cookie };
  } catch (e) {
    return { text: "", cookie: "" };
  }
}
function hgPlat(cfg) {
  function parseCards(html) {
    var list = [];
    var seen = {};
    var re = new RegExp(cfg.detailRe, "g");
    var m;
    html = String(html || "");
    while ((m = re.exec(html)) !== null) {
      if (seen[m[1]]) continue;
      var seg = html.slice(Math.max(0, m.index - 900), m.index + 900);
      var imgM = seg.match(/<img[^>]+(?:data-src|src)="([^"]+)"/);
      var altM = seg.match(/alt="([^"]+)"/);
      var epM = seg.match(/更新至\s*\d+\s*集|全\s*\d+\s*集/);
      seen[m[1]] = 1;
      list.push({ vod_id: cfg.key + ":" + m[1], vod_name: clean(altM ? altM[1] : m[1]), vod_pic: hgtCover(cfg.site, imgM ? imgM[1] : ""), vod_remarks: epM ? epM[0] : "" });
      if (list.length >= 36) break;
    }
    return list;
  }
  return {
    cats: cfg.cats,
    list: async function (cat, page) {
      page = Math.max(1, parseInt(page, 10) || 1);
      var html = await httpGet(cfg.site + cat + (page > 1 ? "page/" + page + "/" : ""), { "User-Agent": UA, "Referer": cfg.site + "/" });
      var list = parseCards(html);
      return { list: list, hasMore: list.length >= 24, pagecount: list.length ? page + 1 : page };
    },
    search: async function (wd) {
      var html = await httpGet(cfg.site + cfg.searchPath + encodeURIComponent(wd || "") + "/", { "User-Agent": UA, "Referer": cfg.site + "/" });
      return parseCards(html).slice(0, 20);
    },
    detail: async function (vid) {
      var id = String(vid || "").trim().split(":").pop();
      if (!id) return null;
      var html = await httpGet(cfg.site + cfg.detailPath + id + "/", { "User-Agent": UA, "Referer": cfg.site + "/" });
      if (!html) return null;
      var tm = html.match(/<title>([^<]+)<\/title>/);
      var name = tm ? clean(tm[1]).replace(/\s*[-|].*$/, "").replace(/在线观看.*$/, "") : id;
      var coverM = html.match(/property="og:image" content="([^"]+)"/) || html.match(/<img[^>]+src="([^"]+upload[^"]+)"/);
      var epRe = new RegExp(cfg.playRe, "g");
      var epSet = {};
      var em;
      while ((em = epRe.exec(html)) !== null) epSet[parseInt(em[2], 10)] = 1;
      var nums = Object.keys(epSet).map(Number);
      var total = nums.length ? Math.max.apply(null, nums) : 1;
      var eps = [];
      for (var i = 1; i <= total; i++) eps.push({ no: i, name: "第" + i + "集", url: cfg.key + "://" + id + "/" + i });
      return { name: name, pic: hgtCover(cfg.site, coverM ? coverM[1] : ""), desc: "", eps: eps };
    },
    play: async function (vid, no) {
      var id = String(vid || "").trim().split(":").pop();
      no = Math.max(1, parseInt(no, 10) || 1);
      if (!id) return "";
      var playPage = cfg.site + cfg.playPath + id + "-1-" + no + "/";
      var got = await hgtGetFull(playPage, { "User-Agent": UA, "Referer": cfg.site + cfg.detailPath + id + "/" });
      var html = got.text;
      if (!html) return "";
      var pd = html.match(/player_data\s*=\s*(\{[\s\S]*?\})\s*;?\s*<\/script>/);
      if (!pd) return "";
      var pj = null;
      try { pj = JSON.parse(pd[1]); } catch (e) { return ""; }
      var parts = String(pj.url || "").split("|");
      if (!parts[0]) return "";
      var api = cfg.site + "/huangguo.php?ac=play&id=" + encodeURIComponent(parts[0]) + "&ep=" + encodeURIComponent(parts[1] || no);
      var headers = { "User-Agent": UA, "Referer": cfg.site + "/static/player/huangguo.html?url=" + encodeURIComponent(pj.url), "X-Requested-With": "XMLHttpRequest" };
      if (got.cookie) headers["Cookie"] = got.cookie;
      var d = await httpGetJson(api, headers);
      if (d && d.code == 1 && d.url) return String(d.url).indexOf("http") === 0 ? d.url : cfg.site + d.url;
      return "";
    }
  };
}
var apx = hgPlat({
  key: "aipornx", site: "https://www.aipornx.cc",
  cats: [
    { type_id: "/aidj/anthurium/", type_name: "AI成人短剧" },
    { type_id: "/aidj/camelia/", type_name: "AI成人漫剧" },
    { type_id: "/aidj/daisy/", type_name: "AI换脸" },
    { type_id: "/aidj/frangipani/", type_name: "AI魔改" }
  ],
  detailRe: "/detail/(\\d+)/", detailPath: "/detail/", playPath: "/play/", playRe: "/play/(\\d+)-1-(\\d+)/", searchPath: "/search/"
});
var yhk = hgPlat({
  key: "aiyinhang", site: "https://www.aiyinhangko.buzz",
  cats: [
    { type_id: "/aidj/AIcrdj/", type_name: "AI成人短剧" },
    { type_id: "/aidj/AIcrmj/", type_name: "AI成人漫剧" },
    { type_id: "/aidj/AIhl/", type_name: "AI换脸" },
    { type_id: "/aidj/AImg/", type_name: "AI魔改" }
  ],
  detailRe: "/detail/(\\d+)/", detailPath: "/detail/", playPath: "/play/", playRe: "/play/(\\d+)-1-(\\d+)/", searchPath: "/search/"
});
var gic = hgPlat({
  key: "gice", site: "https://giceicehit.aisxp.buzz",
  cats: [
    { type_id: "/aidj/AIchengrenduanju/", type_name: "AI成人短剧" },
    { type_id: "/aidj/AIchengrenmanju/", type_name: "AI成人漫剧" }
  ],
  detailRe: "/detail/(\\d+)/", detailPath: "/detail/", playPath: "/play/", playRe: "/play/(\\d+)-1-(\\d+)/", searchPath: "/search/"
});
var aih = hgPlat({
  key: "aihi", site: "https://aihi.cc",
  cats: [
    { type_id: "/vodtype/1/", type_name: "AI成人短剧" },
    { type_id: "/vodtype/2/", type_name: "AI成人漫剧" }
  ],
  detailRe: "/voddetail/(\\d+)/", detailPath: "/voddetail/", playPath: "/vodplay/", playRe: "/vodplay/(\\d+)-1-(\\d+)/", searchPath: "/vodsearch/"
});

var PLATS = { chengguo: cg, jiuyi: jy, huangguo: hg, jinguo: jg, yeguo: yg, huanggua: hgu, aiguo: ag, heitao: ht, youzi: yz, huangtao: hd, aipornx: apx, aiyinhang: yhk, gice: gic, aihi: aih };
var PLAT_NAMES = { chengguo: "橙果", jiuyi: "91成人短剧", huangguo: "黄果短剧", jinguo: "禁果短剧", yeguo: "野果短剧", huanggua: "黄瓜短剧", aiguo: "爱果短剧", heitao: "黑桃短剧", youzi: "柚子短剧", huangtao: "黄桃短剧", aipornx: "AiPorn", aiyinhang: "AI淫航", gice: "AI小视频", aihi: "AIHI" };
function splitId(id) {
  var s = String(id || "");
  var i = s.indexOf(":");
  if (i > 0 && PLATS[s.slice(0, i)]) return [s.slice(0, i), s.slice(i + 1)];
  return ["chengguo", s];
}
function parseEpToken(tok) {
  var m = String(tok || "").replace(/\/+$/, "").match(/^([a-z0-9_]+):\/\/(.+)$/);
  if (!m || !PLATS[m[1]]) return null;
  var rest = m[2];
  if (m[1] === "huangguo") {
    var em = rest.match(/\/ep-(\d+)\/?$/);
    return { plat: m[1], vid: rest, no: em ? parseInt(em[1], 10) : 1, clarity: "" };
  }
  var cut = rest.lastIndexOf("/");
  if (cut <= 0) return null;
  var seg = rest.slice(cut + 1);
  var at = seg.indexOf("@");
  var no = parseInt(at >= 0 ? seg.slice(0, at) : seg, 10);
  if (!no) return null;
  var clarity = "";
  if (at >= 0) { try { clarity = decodeURIComponent(seg.slice(at + 1)); } catch (e) { clarity = seg.slice(at + 1); } }
  return { plat: m[1], vid: rest.slice(0, cut), no: no, clarity: clarity };
}
var PLAY_UA_HEADERS = {
  chengguo: { "Referer": CG_SITE + "/", "User-Agent": UA },
  jiuyi: { "Referer": JY_HOST + "/", "User-Agent": UA },
  huangguo: { "Referer": HG_HOST + "/", "User-Agent": UA },
  jinguo: { "Referer": JG_API + "/", "User-Agent": JG_UA },
  yeguo: { "Referer": YG_SITE + "/", "User-Agent": UA },
  huanggua: { "Referer": HGU_SITE + "/", "User-Agent": UA },
  aiguo: { "Referer": AG_SITE + "/", "User-Agent": UA },
  heitao: { "Referer": HT_SITE + "/", "User-Agent": UA },
  youzi: { "Referer": YZ_SITE + "/", "User-Agent": UA },
  huangtao: { "Referer": HD_SITE + "/", "User-Agent": UA },
  aipornx: { "Referer": "https://www.aipornx.cc/", "User-Agent": UA },
  aiyinhang: { "Referer": "https://www.aiyinhangko.buzz/", "User-Agent": UA },
  gice: { "Referer": "https://giceicehit.aisxp.buzz/", "User-Agent": UA },
  aihi: { "Referer": "https://aihi.cc/", "User-Agent": UA },
};

function _jhToCard(v) {
  return {
    id: v.vod_id,
    type: "url",
    title: v.vod_name,
    posterUrl: v.vod_pic || "",
    posterPath: v.vod_pic || "",
    coverUrl: v.vod_pic || "",
    backdropPath: v.vod_pic || "",
    remark: v.vod_remarks || "",
    description: v.vod_content || "",
    link: v.vod_id
  };
}

async function loadList(params) {
  params = params || {};
  var plat = String(params.plat || "chengguo");
  if (!PLATS[plat]) plat = "chengguo";
  var p = PLATS[plat];
  var cats = p.cats;
  var cat = String(params.cat || cats[0].type_id);
  var valid = false;
  for (var i = 0; i < cats.length; i++) if (cats[i].type_id === cat) valid = true;
  if (!valid) cat = cats[0].type_id;
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  try {
    var r = await p.list(cat, page);
    var list = (r && r.list) || [];
    if (!list.length) return [{ id: "empty", type: "url", title: "没有更多内容" }];
    return list.map(_jhToCard);
  } catch (e) {
    var msg = String((e && e.message) || e);
    return [{ id: "err", type: "url", title: "载入失败: " + msg.slice(0, 50), description: msg }];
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
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  var keys = ["chengguo", "jiuyi", "huangguo", "jinguo", "yeguo", "heitao", "youzi", "huangtao", "aipornx", "aiyinhang", "gice", "aihi"];
  var results = await Promise.all(keys.map(async function (k) {
    try {
      var r = await PLATS[k].search(wd);
      return (r || []).slice(0, 10);
    } catch (e) { return []; }
  }));
  var out = [];
  var seen = {};
  for (var i = 0; i < results.length; i++) {
    for (var j = 0; j < results[i].length; j++) {
      var c = results[i][j];
      if (c && !seen[c.vod_id]) { seen[c.vod_id] = 1; out.push(_jhToCard(c)); }
    }
  }
  return out.length ? out.slice(0, 60) : [{ id: "empty", type: "url", title: "没有找到相关短剧" }];
}

async function loadDetail(link) {
  var ref = String(link || "");
  // AVDB 样式：点按分类小卡片（tag:<名>）→ 跨平台搜索该标签名。
  if (ref.indexOf("tag:") === 0) {
    var tagName = ref.slice(4);
    var tagWorks = [];
    try { tagWorks = await search({ keyword: tagName }); } catch (e) { tagWorks = []; }
    if (!Array.isArray(tagWorks)) tagWorks = [];
    var tagReal = tagWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip"; });
    return {
      id: ref,
      type: "detail",
      mediaType: "tv",
      title: tagName,
      link: ref,
      description: "分类 · 共 " + tagReal.length + " 部作品",
      videoUrl: "",
      childItems: [],
      relatedItems: tagReal.length ? tagReal : tagWorks
    };
  }
  var parts = splitId(ref);
  var pkey = parts[0], vid = parts[1];
  if (!vid) return { id: ref, type: "url", title: "参数错误", link: ref };
  var d = null;
  try { d = await PLATS[pkey].detail(vid); } catch (e) {}
  if (!d || !d.eps || !d.eps.length) {
    return { id: ref, type: "url", title: "加载失败", description: "未取到剧集列表", link: ref };
  }
  var episodes = d.eps.map(function (ep) {
    var e = { name: ep.name, id: ep.url, link: ep.url };
    if (ep.clarity) e.clarity = ep.clarity;
    return e;
  });
  var cover = d.pic || "";
  var genreItems = [];
  if (d && Array.isArray(d.tags)) {
    for (var gi = 0; gi < d.tags.length && genreItems.length < 20; gi++) {
      var gname = String(d.tags[gi] || "").trim();
      if (!gname || gname.length > 40) continue;
      genreItems.push({ id: "tag:" + gname, title: gname });
    }
  }
  var ret = {
    id: ref,
    type: "url",
    title: d.name || vid,
    posterUrl: cover,
    posterPath: cover,
    coverUrl: cover,
    backdropPath: cover,
    description: d.desc || "",
    remark: "共" + d.eps.length + "集",
    episodes: episodes,
    link: ref
  };
  if (genreItems.length) ret.genreItems = genreItems;
  return ret;
}

// stream 模块：
// - 传入单集 token（plat://vid/no）时只解析该集
// - 传入整剧引用（plat:vid）时逐集解析，连续 3 集失败即停
async function loadResource(params) {
  params = params || {};
  var raw = params.link || params.url || params.id || "";
  try {
    var ep = parseEpToken(raw);
    if (ep) {
      var one = "";
      try { one = await PLATS[ep.plat].play(ep.vid, ep.no, ep.clarity); } catch (e) {}
      if (!one) return [];
      return [{
        name: "第" + ep.no + "集",
        url: one,
        playerType: "app",
        customHeaders: PLAY_UA_HEADERS[ep.plat] || { "User-Agent": UA }
      }];
    }
    var parts = splitId(raw);
    var pkey = parts[0], vid = parts[1];
    if (!vid) return [];
    var d = null;
    try { d = await PLATS[pkey].detail(vid); } catch (e) {}
    if (!d || !d.eps || !d.eps.length) return [];
    var out = [];
    var misses = 0;
    for (var i = 0; i < d.eps.length; i++) {
      var e2 = d.eps[i];
      var url = "";
      try { url = await PLATS[pkey].play(vid, e2.no, e2.clarity); } catch (e3) {}
      if (!url) {
        misses++;
        if (misses >= 3) break;
        continue;
      }
      misses = 0;
      out.push({
        name: e2.name,
        description: d.name || "",
        url: url,
        playerType: "app",
        customHeaders: PLAY_UA_HEADERS[pkey] || { "User-Agent": UA }
      });
    }
    return out;
  } catch (e) {
    return [];
  }
}
