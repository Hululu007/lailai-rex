// v1.0.19（2026-12-05，依据 https://www.javrate.com/ 现行站重写，基于远端 1.0.18；用户令，两边同步）：
// ① 分类重排：最新更新 / 無碼破解 / 大屁股 / 巨乳 / 日本A片 / 無碼A片 / 國產AV / 其余热门关键词
//    （無碼破解·大屁股·巨乳放最新更新后面，用户 06:04 令）；全部 601 个关键词做筛选（kw 枚举参数，
//    挂每个 loadList 条目下，站方 /keywords/movie 索引实测，见 KW_ALL）。
// ② 無碼破解改走 /api/hot 搜索（站方关键词页 57 部全是 2018 年有碼老片、内容不对；
//    搜索只回标题含【無碼破解】的真破解片，实测 5 部）；大屁股站方无此关键词，
//    改为 美臀+巨尻 合并（同页号两页串行取、交错合并、去重）。
// ③ 详情/搜索主路加 /api/hot（凭番号拿全量元数据+裸清单；直连先行、Worker POST 回落）。
// ④ 播放链保留 1.0.18 现行：播放页 config 的 apiSecret + 纯 JS SHA-256/HMAC 签名、
//    signature=base64(HMAC-SHA256(apiSecret, movieId|ts|sessionId))、POST /api/token/generate
//    （直连 + jpost 两腿）、集行走 jrrelay 中转（https://f4-sess-acme-a76e1.vercel.app/api/jrrelay）。
// ⑤ 顺带修两个真 bug：getHtml 只认 status 200（Worker 400 错误体不再被当 HTML 用）；
//    loadDetail 里 detailPath(link) 改 detailPath(rawLink)（卡片对象入参时 String(对象)="[object Object]"，详情恒坏）。
// v1.0.8：AVDB 样式详情：演员只取 JSON-LD actor 数组 + actress-swiper-link（/actor/list、/keywords/actress、/9gc2w7 导航一律排除）；分类只取 /keywords/movie/<名> 链接（/menu/* 导航排除，TAX_GENRE_RE 去掉 menu）；点按直接取演员/分类页（均已对真站页实测：演员页 20 条、分类页 32 条、搜索页 40 条）；genreItems 补 link；详情挂 data-photo-url 剧照（backdropPaths，上限 8）；补 loadList peopleId/genreId 与 loadDetail 裸名派发（裸名走搜索，演员 uuid 无法从名字构造）
// v1.0.7：AVDB 样式详情：peoples/genreItems + 点按路由
// JavRate for REX (lai_javrate v1.0.6)
// v1.0.6（2026-11-21，试探）：搜索源列表不收录 JavRate，模块侧声明与可见的 YesPorn 逐字相同，
// 原因不明；照 Pornhub/NJAV/JavTubs 的双声明写法补一个顶层 search 键，其余一字未动。
// v1.0.5（2026-11-09，基于 1.0.4；紧急回退修复）：1.0.4 越修越坏——详情不出选单且播不了
// （UMAN-017）。根因：1.0.4 照「link 只带 token、不带 videoUrl」写 seasons/episodeItems，
// 但 App 渲染的正是 my-rex 那套：seasons 里是 episodes（每集带 videoUrl）、episodeItems
// 每项带 videoUrl；REX 的 episodes 数组本身不被渲染。1.0.4 的 seasons 误用 episodeItems
// 键、episodeItems 又无 videoUrl，App 无可渲染、无可播，直接坏掉。
// 修法：照 my-rex（lai_juzi4k 1.0.4）结构——详情现取签名 master 构造三档变体地址，
// seasons[].episodes 与 episodeItems[] 每项都带 videoUrl（hls-relay 中转地址，ctx 带 payload
// 供 token 过期后自愈），REX episodes 数组同步保留作兼容；loadResource（unwrapLink + 变体
// 构造）保留作回落。注意：master 现取现用、token 仅 30 秒，点集宜在打开详情后尽快点。

// 关键词全表（2026-12-05 实测站方 /keywords/movie 索引，共 601 条）：
// 全部挂进每个 loadList 条目的 kw 枚举参数（KW_ENUM_OPTS），点选即进该关键词页。
// [path, name]：path 为 URL 里的关键词（原样），name 为显示名（31 条大小写/符号与 path 不同）。
// 站方没有“大屁股”关键词（只有 美臀/巨尻/臀控），大屁股分类见 CATS 的 merge（美臀+巨尻合并）。
var KW_ALL = [
  ["2泊3日", "2泊3日"],
  ["3p・4p", "3P・4P"],
  ["4k", "4K"],
  ["4小時以上作品", "4小時以上作品"],
  ["69", "69"],
  ["8小時以上作品", "8小時以上作品"],
  ["9頭身", "9頭身"],
  ["ai 重製版", "AI 重製版"],
  ["ai女優", "AI女優"],
  ["ai女友", "AI女友"],
  ["ai生成作品", "AI生成作品"],
  ["asmr顱內高潮", "ASMR顱內高潮"],
  ["av拍攝現場", "AV拍攝現場"],
  ["cosplay服飾", "COSPLAY服飾"],
  ["coser", "Coser"],
  ["cosplay", "Cosplay"],
  ["jk校服", "JK校服"],
  ["joi", "JOI"],
  ["j系", "J系"],
  ["ktv夜總會", "KTV夜總會"],
  ["m男・m女", "M男・M女"],
  ["ntr", "NTR"],
  ["ntr・寢取", "NTR・寢取"],
  ["office", "OFFICE"],
  ["ol", "OL"],
  ["ol・職場", "OL・職場"],
  ["ol套裝", "OL套裝"],
  ["sm", "SM"],
  ["showgirl", "ShowGirl"],
  ["s女", "S女"],
  ["一日戀人", "一日戀人"],
  ["一泊兩日", "一泊兩日"],
  ["一男多女", "一男多女"],
  ["丁字褲", "丁字褲"],
  ["三十路", "三十路"],
  ["上司女友・妻子", "上司女友・妻子"],
  ["上門家訪", "上門家訪"],
  ["上門推銷", "上門推銷"],
  ["上門福利", "上門福利"],
  ["上門輔導", "上門輔導"],
  ["下屬女友・妻子", "下屬女友・妻子"],
  ["不倫", "不倫"],
  ["不露臉", "不露臉"],
  ["中出", "中出"],
  ["中國服裝", "中國服裝"],
  ["中性", "中性"],
  ["中文字幕", "中文字幕"],
  ["中日合作", "中日合作"],
  ["主觀視角", "主觀視角"],
  ["乳交", "乳交"],
  ["乳液・精油", "乳液・精油"],
  ["乳釘、穿孔、乳環", "乳釘、穿孔、乳環"],
  ["亂交 • 群p", "亂交 • 群P"],
  ["亂倫", "亂倫"],
  ["二次元", "二次元"],
  ["二穴同入", "二穴同入"],
  ["五十路", "五十路"],
  ["人妻", "人妻"],
  ["人氣女優", "人氣女優"],
  ["仙人跳", "仙人跳"],
  ["企畫", "企畫"],
  ["作業服", "作業服"],
  ["便利商店", "便利商店"],
  ["保健室", "保健室"],
  ["倉庫", "倉庫"],
  ["健身房", "健身房"],
  ["偶像", "偶像"],
  ["偷拍・盜撮", "偷拍・盜撮"],
  ["偷窺", "偷窺"],
  ["催眠", "催眠"],
  ["傲嬌", "傲嬌"],
  ["元氣系", "元氣系"],
  ["兔女郎", "兔女郎"],
  ["入室侵犯", "入室侵犯"],
  ["內向", "內向"],
  ["內衣", "內衣"],
  ["兩女一男", "兩女一男"],
  ["兩男一女", "兩男一女"],
  ["兩男兩女", "兩男兩女"],
  ["公主", "公主"],
  ["公公・媳婦", "公公・媳婦"],
  ["公共場所", "公共場所"],
  ["公園", "公園"],
  ["公車癡漢", "公車癡漢"],
  ["公關禮服", "公關禮服"],
  ["共演作品", "共演作品"],
  ["其他職業", "其他職業"],
  ["凌辱", "凌辱"],
  ["出差", "出差"],
  ["出軌", "出軌"],
  ["出道作", "出道作"],
  ["出道作品", "出道作品"],
  ["刑具", "刑具"],
  ["制服", "制服"],
  ["制服控", "制服控"],
  ["刺青紋身", "刺青紋身"],
  ["剃毛", "剃毛"],
  ["前女友", "前女友"],
  ["剛毛", "剛毛"],
  ["加班", "加班"],
  ["勾引・誘惑", "勾引・誘惑"],
  ["包臀裙・緊身裙", "包臀裙・緊身裙"],
  ["即尺", "即尺"],
  ["即時插入", "即時插入"],
  ["原作改編", "原作改編"],
  ["厠所", "厠所"],
  ["反差", "反差"],
  ["叔叔・姪女", "叔叔・姪女"],
  ["叛逆少女", "叛逆少女"],
  ["口交", "口交"],
  ["口爆", "口爆"],
  ["口球", "口球"],
  ["口罩", "口罩"],
  ["古裝", "古裝"],
  ["古風", "古風"],
  ["可愛", "可愛"],
  ["台灣女優", "台灣女優"],
  ["各種職業", "各種職業"],
  ["合宿", "合宿"],
  ["同事女友・妻子", "同事女友・妻子"],
  ["同學", "同學"],
  ["同學會", "同學會"],
  ["名媛・貴婦", "名媛・貴婦"],
  ["吞精", "吞精"],
  ["和服・浴衣・喪服", "和服・浴衣・喪服"],
  ["咖啡店", "咖啡店"],
  ["唯美寫真", "唯美寫真"],
  ["啦啦隊女孩", "啦啦隊女孩"],
  ["喝尿", "喝尿"],
  ["喪夫", "喪夫"],
  ["喪女", "喪女"],
  ["單純娘", "單純娘"],
  ["單親母親", "單親母親"],
  ["單體作品", "單體作品"],
  ["嗑嗨", "嗑嗨"],
  ["四十路", "四十路"],
  ["回鄉", "回鄉"],
  ["國產", "國產"],
  ["國產女優", "國產女優"],
  ["圖書館", "圖書館"],
  ["團地妻", "團地妻"],
  ["在丈夫面前被操", "在丈夫面前被操"],
  ["地味", "地味"],
  ["地雷系", "地雷系"],
  ["坂道系", "坂道系"],
  ["垃圾屋", "垃圾屋"],
  ["外送妹", "外送妹"],
  ["外送茶・援交", "外送茶・援交"],
  ["多p", "多P"],
  ["大乳暈", "大乳暈"],
  ["大亂交", "大亂交"],
  ["大合輯", "大合輯"],
  ["大奶頭", "大奶頭"],
  ["大姐姐", "大姐姐"],
  ["大姐頭", "大姐頭"],
  ["大小姐", "大小姐"],
  ["大潮噴", "大潮噴"],
  ["大雞巴", "大雞巴"],
  ["奇幻", "奇幻"],
  ["奉仕", "奉仕"],
  ["女上位", "女上位"],
  ["女上司", "女上司"],
  ["女主持", "女主持"],
  ["女僕", "女僕"],
  ["女僕制服", "女僕制服"],
  ["女優", "女優"],
  ["女優訪談", "女優訪談"],
  ["女優面試", "女優面試"],
  ["女公關", "女公關"],
  ["女友・妻子", "女友・妻子"],
  ["女友妹妹", "女友妹妹"],
  ["女友姐姐", "女友姐姐"],
  ["女友閨蜜", "女友閨蜜"],
  ["女同事", "女同事"],
  ["女同性戀", "女同性戀"],
  ["女學生", "女學生"],
  ["女工", "女工"],
  ["女性spa", "女性SPA"],
  ["女性向", "女性向"],
  ["女扮男裝", "女扮男裝"],
  ["女搜查官", "女搜查官"],
  ["女教師", "女教師"],
  ["女業務", "女業務"],
  ["女王", "女王"],
  ["女王裝", "女王裝"],
  ["女神", "女神"],
  ["女秘書", "女秘書"],
  ["女租客", "女租客"],
  ["女賊", "女賊"],
  ["女醫", "女醫"],
  ["妄想奇特", "妄想奇特"],
  ["姐姐・妹妹", "姐姐・妹妹"],
  ["婚紗", "婚紗"],
  ["嫂嫂", "嫂嫂"],
  ["嬸嬸", "嬸嬸"],
  ["孕婦", "孕婦"],
  ["孫女・爺爺", "孫女・爺爺"],
  ["學園祭", "學園祭"],
  ["學姐・學妹", "學姐・學妹"],
  ["學校", "學校"],
  ["宅男・宅女", "宅男・宅女"],
  ["完全着衣", "完全着衣"],
  ["官能", "官能"],
  ["室友", "室友"],
  ["家庭主婦", "家庭主婦"],
  ["家庭教師", "家庭教師"],
  ["家政婦", "家政婦"],
  ["寢取", "寢取"],
  ["實寫化", "實寫化"],
  ["實習生", "實習生"],
  ["寫真偶像", "寫真偶像"],
  ["寸止", "寸止"],
  ["小三・情人", "小三・情人"],
  ["小動物系", "小動物系"],
  ["小姨・姑姑", "小姨・姑姑"],
  ["小姨子", "小姨子"],
  ["小惡魔", "小惡魔"],
  ["小隻馬", "小隻馬"],
  ["少女", "少女"],
  ["尾行", "尾行"],
  ["局部特寫", "局部特寫"],
  ["居酒屋", "居酒屋"],
  ["岳母", "岳母"],
  ["工廠", "工廠"],
  ["巨乳", "巨乳"],
  ["巨尻", "巨尻"],
  ["巫女", "巫女"],
  ["差旅・相部屋", "差旅・相部屋"],
  ["巴士", "巴士"],
  ["帳篷", "帳篷"],
  ["幼稚園老師", "幼稚園老師"],
  ["店員", "店員"],
  ["廚房", "廚房"],
  ["廢墟", "廢墟"],
  ["建築工地", "建築工地"],
  ["引退作品", "引退作品"],
  ["強姦", "強姦"],
  ["強姦・輪姦", "強姦・輪姦"],
  ["形象俱樂部", "形象俱樂部"],
  ["後入", "後入"],
  ["後宮系", "後宮系"],
  ["御姐控", "御姐控"],
  ["御姐系", "御姐系"],
  ["復仇", "復仇"],
  ["復活作", "復活作"],
  ["心機婊", "心機婊"],
  ["忍者", "忍者"],
  ["性愛娃娃", "性愛娃娃"],
  ["性愛教學", "性愛教學"],
  ["性感", "性感"],
  ["性感睡衣", "性感睡衣"],
  ["性虐癖", "性虐癖"],
  ["性騷擾", "性騷擾"],
  ["情趣內衣", "情趣內衣"],
  ["惡搞", "惡搞"],
  ["感謝祭", "感謝祭"],
  ["慾求不滿", "慾求不滿"],
  ["應召・援交", "應召・援交"],
  ["懲罰", "懲罰"],
  ["戀物癖", "戀物癖"],
  ["成人玩具", "成人玩具"],
  ["房屋仲介", "房屋仲介"],
  ["手指插入", "手指插入"],
  ["打屁股", "打屁股"],
  ["打手槍", "打手槍"],
  ["扶他", "扶他"],
  ["拉拉隊", "拉拉隊"],
  ["拘束・拷問", "拘束・拷問"],
  ["拜金女", "拜金女"],
  ["拳交", "拳交"],
  ["按摩・回春", "按摩・回春"],
  ["按摩小姐", "按摩小姐"],
  ["按摩棒", "按摩棒"],
  ["挑戰", "挑戰"],
  ["接吻", "接吻"],
  ["接待", "接待"],
  ["換妻", "換妻"],
  ["搜索官", "搜索官"],
  ["搞笑・模仿", "搞笑・模仿"],
  ["搭訕", "搭訕"],
  ["撿屍", "撿屍"],
  ["攝影會", "攝影會"],
  ["放尿", "放尿"],
  ["政客", "政客"],
  ["故事集", "故事集"],
  ["教室", "教室"],
  ["文系", "文系"],
  ["文藝女", "文藝女"],
  ["新娘", "新娘"],
  ["新婚妻子・幼妻", "新婚妻子・幼妻"],
  ["新聞播報", "新聞播報"],
  ["旅行", "旅行"],
  ["早漏", "早漏"],
  ["明星臉", "明星臉"],
  ["昭和系", "昭和系"],
  ["時間停止", "時間停止"],
  ["暗黑系", "暗黑系"],
  ["更衣室", "更衣室"],
  ["朋友女友・妻子", "朋友女友・妻子"],
  ["朋友母親", "朋友母親"],
  ["服務生", "服務生"],
  ["未亡人・寡婦", "未亡人・寡婦"],
  ["枕營業", "枕營業"],
  ["校園生活", "校園生活"],
  ["校花", "校花"],
  ["格鬥", "格鬥"],
  ["業餘", "業餘"],
  ["極上巨乳", "極上巨乳"],
  ["極上美人", "極上美人"],
  ["極品美人", "極品美人"],
  ["模特", "模特"],
  ["櫃台小姐", "櫃台小姐"],
  ["欠債肉償", "欠債肉償"],
  ["正太", "正太"],
  ["正太控", "正太控"],
  ["正統派", "正統派"],
  ["殘忍畫面", "殘忍畫面"],
  ["殺手", "殺手"],
  ["母女", "母女"],
  ["母子", "母子"],
  ["母親的朋友", "母親的朋友"],
  ["比基尼", "比基尼"],
  ["民國", "民國"],
  ["治愈系", "治愈系"],
  ["泡姫", "泡姫"],
  ["泡泡浴", "泡泡浴"],
  ["泡泡浴店", "泡泡浴店"],
  ["泡泡襪", "泡泡襪"],
  ["泰國女優", "泰國女優"],
  ["泳池", "泳池"],
  ["泳裝", "泳裝"],
  ["洗澡", "洗澡"],
  ["流汗", "流汗"],
  ["浴場", "浴場"],
  ["浴室", "浴室"],
  ["海灘", "海灘"],
  ["淫亂", "淫亂"],
  ["淫蕩・硬核", "淫蕩・硬核"],
  ["淫語", "淫語"],
  ["深喉", "深喉"],
  ["混血", "混血"],
  ["清楚系", "清楚系"],
  ["清純", "清純"],
  ["清純系", "清純系"],
  ["港區女子", "港區女子"],
  ["溫柔", "溫柔"],
  ["溫泉", "溫泉"],
  ["漫畫改編", "漫畫改編"],
  ["潛入", "潛入"],
  ["潮吹", "潮吹"],
  ["濕身", "濕身"],
  ["灌腸", "灌腸"],
  ["無做愛場面", "無做愛場面"],
  ["無毛", "無毛"],
  ["無碼破解", "無碼破解"],
  ["熟女", "熟女"],
  ["熱褲・超短褲", "熱褲・超短褲"],
  ["熱點改編", "熱點改編"],
  ["父女", "父女"],
  ["父親", "父親"],
  ["牛仔褲", "牛仔褲"],
  ["牛頭人", "牛頭人"],
  ["特效", "特效"],
  ["猥褻", "猥褻"],
  ["猥褻穿著", "猥褻穿著"],
  ["獵豔", "獵豔"],
  ["瑜珈·健身", "瑜珈·健身"],
  ["田舍", "田舍"],
  ["田舍娘", "田舍娘"],
  ["男女互換", "男女互換"],
  ["男娘", "男娘"],
  ["畫室", "畫室"],
  ["異世界", "異世界"],
  ["疫情", "疫情"],
  ["痴漢", "痴漢"],
  ["瘙癢", "瘙癢"],
  ["癡女", "癡女"],
  ["白人女優", "白人女優"],
  ["白人男優", "白人男優"],
  ["白眼失神", "白眼失神"],
  ["白絲", "白絲"],
  ["皮衣", "皮衣"],
  ["監獄", "監獄"],
  ["直播", "直播"],
  ["相親", "相親"],
  ["相部屋", "相部屋"],
  ["看房", "看房"],
  ["看板娘", "看板娘"],
  ["看病・住院", "看病・住院"],
  ["看護", "看護"],
  ["真人秀", "真人秀"],
  ["真實拍攝", "真實拍攝"],
  ["真空", "真空"],
  ["眼鏡", "眼鏡"],
  ["睡衣", "睡衣"],
  ["知性", "知性"],
  ["短裙・迷你裙", "短裙・迷你裙"],
  ["短髮", "短髮"],
  ["社團助理", "社團助理"],
  ["社工", "社工"],
  ["神待娘", "神待娘"],
  ["禁斷", "禁斷"],
  ["禁欲解除", "禁欲解除"],
  ["私人教練", "私人教練"],
  ["科幻", "科幻"],
  ["移籍作", "移籍作"],
  ["空姐", "空姐"],
  ["空姐制服", "空姐制服"],
  ["穿孔", "穿孔"],
  ["立場逆轉", "立場逆轉"],
  ["童顏", "童顏"],
  ["節日限定", "節日限定"],
  ["粉絲", "粉絲"],
  ["粘滑・溼滑", "粘滑・溼滑"],
  ["精選綜合", "精選綜合"],
  ["精選輯・合集", "精選輯・合集"],
  ["精靈・妖怪", "精靈・妖怪"],
  ["紀念作", "紀念作"],
  ["紀錄片", "紀錄片"],
  ["約會", "約會"],
  ["約炮", "約炮"],
  ["純愛・戀愛", "純愛・戀愛"],
  ["純慾系", "純慾系"],
  ["素人", "素人"],
  ["素人作品", "素人作品"],
  ["素股", "素股"],
  ["絕叫高潮", "絕叫高潮"],
  ["絕頂高潮", "絕頂高潮"],
  ["綁架・監禁", "綁架・監禁"],
  ["綜藝", "綜藝"],
  ["綠茶婊", "綠茶婊"],
  ["網襪", "網襪"],
  ["綺麗御姐", "綺麗御姐"],
  ["緊縛", "緊縛"],
  ["緊身衣", "緊身衣"],
  ["緊身褲", "緊身褲"],
  ["繪畫", "繪畫"],
  ["繼姐繼妹", "繼姐繼妹"],
  ["繼母・繼子", "繼母・繼子"],
  ["繼父・繼女", "繼父・繼女"],
  ["罪犯・逃犯", "罪犯・逃犯"],
  ["美乳", "美乳"],
  ["美人", "美人"],
  ["美人妻", "美人妻"],
  ["美容院・按摩店", "美容院・按摩店"],
  ["美少女", "美少女"],
  ["美少女戰士", "美少女戰士"],
  ["美少女電影", "美少女電影"],
  ["美脚・美腿", "美脚・美腿"],
  ["美腳", "美腳"],
  ["美臀", "美臀"],
  ["羞恥", "羞恥"],
  ["羞澀", "羞澀"],
  ["老太婆", "老太婆"],
  ["老師・學生", "老師・學生"],
  ["老闆娘", "老闆娘"],
  ["老頭子", "老頭子"],
  ["聖誕裝", "聖誕裝"],
  ["聚會・party", "聚會・PARTY"],
  ["聯動作品", "聯動作品"],
  ["職場", "職場"],
  ["肉便器", "肉便器"],
  ["肉感", "肉感"],
  ["肉絲", "肉絲"],
  ["肉食系", "肉食系"],
  ["肌肉", "肌肉"],
  ["肛交", "肛交"],
  ["背德", "背德"],
  ["胎尼", "胎尼"],
  ["胖女人", "胖女人"],
  ["胸控・戀乳癖", "胸控・戀乳癖"],
  ["脅迫", "脅迫"],
  ["脱糞", "脱糞"],
  ["膚黑", "膚黑"],
  ["臀控", "臀控"],
  ["自宅", "自宅"],
  ["自慰", "自慰"],
  ["自拍性愛", "自拍性愛"],
  ["臺日合作", "臺日合作"],
  ["舔腳", "舔腳"],
  ["舔舐", "舔舐"],
  ["舔陰", "舔陰"],
  ["舞娘", "舞娘"],
  ["舞蹈老師", "舞蹈老師"],
  ["色白", "色白"],
  ["色誘", "色誘"],
  ["苗條", "苗條"],
  ["若妻", "若妻"],
  ["草食系", "草食系"],
  ["荷官", "荷官"],
  ["蒙面・面罩", "蒙面・面罩"],
  ["蕩婦", "蕩婦"],
  ["藝人", "藝人"],
  ["蘿莉", "蘿莉"],
  ["蘿莉控", "蘿莉控"],
  ["處女", "處女"],
  ["處男", "處男"],
  ["蠟燭", "蠟燭"],
  ["蠻橫嬌羞", "蠻橫嬌羞"],
  ["街頭福利", "街頭福利"],
  ["表姐・表妹", "表姐・表妹"],
  ["裸體圍裙", "裸體圍裙"],
  ["角色扮演風俗店", "角色扮演風俗店"],
  ["解禁作", "解禁作"],
  ["計程車", "計程車"],
  ["記者", "記者"],
  ["誘騙女性", "誘騙女性"],
  ["調教", "調教"],
  ["謝罪", "謝罪"],
  ["警察制服", "警察制服"],
  ["護士", "護士"],
  ["護士制服", "護士制服"],
  ["護理", "護理"],
  ["變態", "變態"],
  ["豔遇", "豔遇"],
  ["豪放女", "豪放女"],
  ["貓耳裝飾", "貓耳裝飾"],
  ["貧乳", "貧乳"],
  ["買春", "買春"],
  ["賭博", "賭博"],
  ["賭場", "賭場"],
  ["賽車女郎", "賽車女郎"],
  ["走光", "走光"],
  ["超爆乳", "超爆乳"],
  ["超辣", "超辣"],
  ["超騷", "超騷"],
  ["超高顏值", "超高顏值"],
  ["足交", "足交"],
  ["足控・戀足癖", "足控・戀足癖"],
  ["跳舞", "跳舞"],
  ["跳蛋", "跳蛋"],
  ["身體塗鴉", "身體塗鴉"],
  ["車震", "車震"],
  ["輕熟女", "輕熟女"],
  ["輪姦", "輪姦"],
  ["辣妹-gal系", "辣妹-GAL系"],
  ["辱罵", "辱罵"],
  ["迷姦・睡姦", "迷姦・睡姦"],
  ["逆推", "逆推"],
  ["遊泳教練", "遊泳教練"],
  ["遊覽車導遊", "遊覽車導遊"],
  ["運動", "運動"],
  ["運動員", "運動員"],
  ["運動服裝", "運動服裝"],
  ["過膝襪・小腿襪", "過膝襪・小腿襪"],
  ["鄰居", "鄰居"],
  ["酒吧", "酒吧"],
  ["醉酒", "醉酒"],
  ["醫生製服", "醫生製服"],
  ["醫院・診所", "醫院・診所"],
  ["重口味", "重口味"],
  ["野外露天", "野外露天"],
  ["野性", "野性"],
  ["野戰", "野戰"],
  ["金主包養", "金主包養"],
  ["金髮", "金髮"],
  ["長身", "長身"],
  ["阿姨・侄子", "阿姨・侄子"],
  ["陰角系", "陰角系"],
  ["集體顏射", "集體顏射"],
  ["雙胞胎姐妹", "雙胞胎姐妹"],
  ["雙飛", "雙飛"],
  ["雙馬尾", "雙馬尾"],
  ["電子菸", "電子菸"],
  ["電影院", "電影院"],
  ["電車", "電車"],
  ["露出", "露出"],
  ["露營", "露營"],
  ["靈媒師・魔女", "靈媒師・魔女"],
  ["青梅竹馬", "青梅竹馬"],
  ["面試", "面試"],
  ["靴子", "靴子"],
  ["鞭打", "鞭打"],
  ["韓國女優", "韓國女優"],
  ["順從", "順從"],
  ["顏射", "顏射"],
  ["顏控", "顏控"],
  ["顏面騎乘", "顏面騎乘"],
  ["風俗娘", "風俗娘"],
  ["風俗店", "風俗店"],
  ["飛機上", "飛機上"],
  ["飯店", "飯店"],
  ["養女", "養女"],
  ["餐廳", "餐廳"],
  ["香港女優", "香港女優"],
  ["騎乗位", "騎乗位"],
  ["驚悚片", "驚悚片"],
  ["體操服", "體操服"],
  ["體育系", "體育系"],
  ["體育館", "體育館"],
  ["高利貸", "高利貸"],
  ["高跟鞋", "高跟鞋"],
  ["高顏值", "高顏值"],
  ["鬼畜・sm", "鬼畜・SM"],
  ["鬼畜片", "鬼畜片"],
  ["魔鬼系", "魔鬼系"],
  ["麻将", "麻将"],
  ["黑人男優", "黑人男優"],
  ["黑幫", "黑幫"],
  ["黑絲", "黑絲"],
  ["黑絲・肉絲", "黑絲・肉絲"]
];
var ACTORS = [["波多野结衣", "/actor/detail/016e83ea-b63e-4cf8-a748-7bb56c9bffce.html"], ["天馬唯", "/actor/detail/440d1a24-b2dd-413c-a52a-50cf0834bff5.html"], ["皆月光", "/actor/detail/0b04ad70-0270-41a0-9e55-2b80c6976d07.html"], ["美園和花", "/actor/detail/fec76bf7-8eb1-47c1-8ee2-405ffa28c8bb.html"], ["柏木小夏", "/actor/detail/fbd6ee54-8d58-4097-9f8e-1e7d80e6bdd4.html"], ["逢澤美優", "/actor/detail/87fd319c-32ec-4906-831c-239275ef8fcf.html"], ["北岡果林", "/actor/detail/515e6fe7-db4b-460a-a537-3778d9dbd7b1.html"], ["椿莉香", "/actor/detail/504ff1e9-c5f1-4fe8-a146-1a095ede95ca.html"], ["倉本菫", "/actor/detail/be3e9ac8-6292-4c18-9979-5a187e12dd73.html"], ["森澤佳奈", "/actor/detail/93acd093-8426-4f23-8ab7-e5d01e779640.html"], ["羽月乃蒼", "/actor/detail/64308d16-fbc8-4f76-bbcf-08bc08082b43.html"], ["北野未奈", "/actor/detail/176f9884-fa22-4a41-9ccd-4f0362a96252.html"], ["松本一香", "/actor/detail/c8a5534f-fc89-43c3-82b7-786f8283d036.html"], ["小野坂唯香", "/actor/detail/b989e5fa-8d6f-45eb-9ce8-47ec6c9e2ffd.html"], ["新村朱里", "/actor/detail/c5f75552-4a91-4712-aeff-70446bea92c1.html"], ["宍戸里帆", "/actor/detail/a2019727-1401-4dae-9f25-774e7db09c7f.html"], ["宮西光", "/actor/detail/a65c48be-cdc6-4734-b5e0-a0038f36db58.html"], ["木下日葵", "/actor/detail/d0c7d22d-523a-4674-811e-82e61dbfe013.html"], ["都月楓", "/actor/detail/e3473277-c3e3-44ec-ab65-ec478e2182e9.html"], ["虹村由美", "/actor/detail/8e042491-ab71-4ecc-8ac6-712b23104f9a.html"], ["美咲佳奈", "/actor/detail/975403e7-ec1c-4aa2-8466-db4b70ef5f0d.html"], ["末広純", "/actor/detail/e60efc02-f07f-4286-8297-f76be5129b20.html"], ["乙愛麗絲", "/actor/detail/5e08d44e-7c8b-494b-8004-a029ca8ae107.html"], ["由良佳奈", "/actor/detail/e288d7e6-198e-4e91-bb11-ea1c17a2737e.html"], ["沙月惠奈", "/actor/detail/5f16b823-f1dd-4a22-8e61-aabae4ac5d96.html"], ["彌生美月", "/actor/detail/69b3598d-c849-478d-85c1-741315e9c223.html"], ["森日向子", "/actor/detail/0088514c-2da9-45f1-bf62-3ff74b052edf.html"], ["小那海綾", "/actor/detail/4f2a90f9-e2ec-4bf9-ae6f-bbf34e940715.html"], ["胡桃櫻花", "/actor/detail/1d2c168e-46df-4306-ab42-b430381831dc.html"], ["五日市芽依", "/actor/detail/d74cd012-470c-43a1-8ec8-f9a93acaaf10.html"], ["小鳥遊渚", "/actor/detail/b387be67-c15d-4b9e-9e02-e85d955d80d6.html"], ["佳乃瑞穗", "/actor/detail/85d0f97c-2a6e-4dac-af84-604680a88d5c.html"], ["井上詩央里", "/actor/detail/e0cb7054-c913-4214-9213-cc8986eac9f3.html"], ["幸田希穗", "/actor/detail/56f4f4ea-820e-4574-8b4d-eb720c942b0a.html"]];
var ACTOR_ENUM_OPTS = [{ title: "全部", value: "" }];
for (var _ai = 0; _ai < ACTORS.length; _ai++) { ACTOR_ENUM_OPTS.push({ title: ACTORS[_ai][0], value: ACTORS[_ai][1] }); }
var KW_ENUM_OPTS = [{ title: "全部", value: "" }];
for (var _ki = 0; _ki < KW_ALL.length; _ki++) { KW_ENUM_OPTS.push({ title: KW_ALL[_ki][1], value: KW_ALL[_ki][0] }); }

WidgetMetadata = {
  id: "lai_javrate",
  title: "JavRate",
  description: "JavRate（javrate.com）：最新更新/無碼破解/热门/热门A片/AV女优/大屁股/巨乳 + 日本A片/無碼A片/國產AV + 601 关键词筛选，详情出 1080p/720p/自适应三集，点集直接播对应变体",
  author: "lai",
  version: "1.0.21",
  requiredVersion: "0.0.1",
  site: "https://www.javrate.com",
  detailCacheDuration: 180,
  modules: [
    { title: "搜索", functionName: "search", cacheDuration: 60, params: [{ name: "keyword", title: "关键词", type: "input" }, { name: "page", title: "页码", type: "page" }] },
    { title: "最新更新", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "new" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "無碼破解", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_wumapojie" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "热门", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "hot" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "热门A片", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "best" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "AV女优", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "actors" }, { name: "actor", title: "AV女优", type: "enumeration", value: "", enumOptions: ACTOR_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_dapigu" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_juru" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "日本A片", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "menu_censored" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "無碼A片", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "menu_uncensored" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "國產AV", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "menu_chinese" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "美臀", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_meitun" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "中文字幕", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_zhongwen" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "4K", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_4k" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "制服", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_zhifu" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "人妻", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_renqi" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "熟女", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_shunv" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "女教師", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_nvjiaoshi" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "護士", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_hushi" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "空姐", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_kongjie" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] },
    { title: "OL", functionName: "loadList", cacheDuration: 180, params: [{ name: "cat", title: "分类", type: "constant", value: "kw_ol" }, { name: "kw", title: "关键词筛选", type: "enumeration", value: "", enumOptions: KW_ENUM_OPTS }, { name: "page", title: "页码", type: "page", value: "1" }] }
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

var HOST = "https://www.javrate.com";
var RELAY = "https://javrate.li768435813.workers.dev";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";

// 分类表照抄猫源 CATS：3 菜单 + 14 关键词
var CATS = [
  { id: "kw_wumapojie", name: "無碼破解", kind: "path", path: "/movie/demosaic" },
  { id: "hot", name: "热门", kind: "path", path: "/movie/new/3-2-{page}/" },
  { id: "best", name: "热门A片", kind: "path", path: "/best" },
  { id: "actors", name: "AV女优", kind: "actors", path: "/actor/list" },
  { id: "kw_dapigu", name: "大屁股", kind: "merge", path: "大屁股", parts: ["美臀", "巨尻"] },
  { id: "kw_juru", name: "巨乳", kind: "kw", path: "巨乳" },
  { id: "menu_censored", name: "日本A片", kind: "menu", path: "censored" },
  { id: "menu_uncensored", name: "無碼A片", kind: "menu", path: "uncensored" },
  { id: "menu_chinese", name: "國產AV", kind: "menu", path: "chinese" },
  { id: "kw_meitun", name: "美臀", kind: "kw", path: "美臀" },
  { id: "kw_zhongwen", name: "中文字幕", kind: "kw", path: "中文字幕" },
  { id: "kw_4k", name: "4K", kind: "kw", path: "4k" },
  { id: "kw_zhifu", name: "制服", kind: "kw", path: "制服" },
  { id: "kw_renqi", name: "人妻", kind: "kw", path: "人妻" },
  { id: "kw_shunv", name: "熟女", kind: "kw", path: "熟女" },
  { id: "kw_nvjiaoshi", name: "女教師", kind: "kw", path: "女教師" },
  { id: "kw_hushi", name: "護士", kind: "kw", path: "護士" },
  { id: "kw_kongjie", name: "空姐", kind: "kw", path: "空姐" },
  { id: "kw_ol", name: "OL", kind: "kw", path: "ol" }
];

function t(v) {
  return String(v == null ? "" : v).trim();
}

function unescapeHtml(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 10)); })
    .replace(/&#x([0-9A-Fa-f]+);/g, function (m, n) { return String.fromCharCode(parseInt(n, 16)); });
}

function cleanLabel(s) {
  return unescapeHtml(String(s || "").replace(/<[^>]+>/g, ""))
    .replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").replace(/[$#]/g, "").trim();
}

function cleanText(s) {
  return unescapeHtml(String(s || "").replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ").trim();
}

function absUrl(u, host) {
  u = t(u);
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.charAt(0) === "/") return host + u;
  return u;
}

function normUrl(u) {
  var s = t(u);
  if (!s) return "";
  s = s.replace(/^(https?:)\/([^/])/, "$1//$2");
  return s;
}

// 纯 JS base64url（REX 沙箱无 Buffer/btoa 保证）：先手动 UTF-8 编码再查表
var B64CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function utf8Bytes(s) {
  var bytes = [];
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 128) {
      bytes.push(c);
    } else if (c < 2048) {
      bytes.push(192 | (c >> 6), 128 | (c & 63));
    } else if (c >= 55296 && c < 57344 && i + 1 < s.length) {
      var c2 = s.charCodeAt(i + 1);
      if (c2 >= 56320 && c2 < 57344) {
        var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
        bytes.push(240 | (cp >> 18), 128 | ((cp >> 12) & 63), 128 | ((cp >> 6) & 63), 128 | (cp & 63));
        i++;
      } else {
        bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
      }
    } else {
      bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
  }
  return bytes;
}
function b64url(str) {
  var bytes = utf8Bytes(String(str));
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var b0 = bytes[i];
    var b1 = (i + 1 < bytes.length) ? bytes[i + 1] : 0;
    var b2 = (i + 2 < bytes.length) ? bytes[i + 2] : 0;
    out += B64CHARS.charAt(b0 >> 2);
    out += B64CHARS.charAt(((b0 & 3) << 4) | (b1 >> 4));
    out += (i + 1 < bytes.length) ? B64CHARS.charAt(((b1 & 15) << 2) | (b2 >> 6)) : "=";
    out += (i + 2 < bytes.length) ? B64CHARS.charAt(b2 & 63) : "=";
  }
  return out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function viaWorker(url) {
  return RELAY + "/f/" + b64url(url);
}

// hls-relay 中转（与 818 relay 同构的通用 HLS 中转；须用户部署为 hls-relay.li768435813.workers.dev）。
// 密钥 HLS_RELAY_KEY 须与 Worker 里的常量一致（部署时可改，改完模块同步改）。
// 注意：本文件的 RELAY 是 javrate 取数 Worker（/f/ 拉站方页面），与 hls-relay 是两个 Worker。
var HLS_RELAY = "https://hls-relay.li768435813.workers.dev";
var HLS_RELAY_KEY = "lai-hls-1";
function hlsRelayCtx(o) {
  o = o || {};
  o.k = HLS_RELAY_KEY;
  return b64url(JSON.stringify(o));
}
// ctx：r=Referer，jr=payload（token 过期时 relay 用它重取 player v2 自愈）
function hlsRelayPlaylistUrl(streamUrl, ctxObj) {
  var o = ctxObj || {};
  return "https://javrate.li768435813.workers.dev/m3u8?u=" + b64url(streamUrl) + "&p=" + b64url(o.jr || "") + "&r=" + b64url(o.r || (HOST + "/"));
}

// v1.0.4 unwrapLink：REX 运行时把集对象直接传给 loadResource，String(对象) 得
// "[object Object]"，1.0.1 即因此解析不到地址。递归从对象/字符串/数组里抠出链接字符串。
function unwrapLink(v) {
  var depth = 0;
  while (v != null && depth < 6) {
    if (typeof v === "string") return t(v);
    if (typeof v !== "object") return "";
    if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
    if (typeof v.link === "string" && v.link) return t(v.link);
    if (typeof v.id === "string" && v.id) return t(v.id);
    if (typeof v.url === "string" && v.url) return t(v.url);
    if (v.item) { v = v.item; depth++; continue; }
    if (v.link) { v = v.link; depth++; continue; }
    if (v.id) { v = v.id; depth++; continue; }
    if (v.url) { v = v.url; depth++; continue; }
    return "";
  }
  return "";
}

// v1.0.4：从签名 master 构造指定档位变体地址。master 如
// https://cloud-warm-7.avking.xyz/20261025/<guid>/playlist.m3u8?token=…&expires=…，
// 变体为相对路径 1080p/video.m3u8、720p/video.m3u8，继承同一套 token 查询串。
// 自适应（auto）直接回 master 本身。
var JR_RELAY = "https://f4-sess-acme-a76e1.vercel.app/api/jrrelay";
function jrRelayUrl(payload, h) {
  return JR_RELAY + "?payload=" + encodeURIComponent(payload) + "&h=" + h;
}

function variantUrl(master, height) {
  var m = String(master || "");
  if (!m) return "";
  if (height === "auto" || !height) return m;
  var mm = m.match(/^(https:\/\/[^?]+\/)playlist\.m3u8(\?.*)?$/);
  if (!mm) return m;
  return mm[1] + height + "/video.m3u8" + (mm[2] || "");
}

function isChallengeHtml(html) {
  if (!html) return false;
  return /Just a moment|Attention Required|challenges\.cloudflare\.com|cf-ray|cf-challenge/i.test(html);
}

// 取数：直连先行（REX 客户端常能过蜘蛛过不了的验证），直连失败/挑战页时走 Worker /f/ 腿兜底
async function getHtml(path) {
  var url = t(path);
  if (url.indexOf("//") === 0) url = "https:" + url;
  else if (url.charAt(0) === "/") url = HOST + url;
  var headers = {
    "User-Agent": UA,
    "Referer": HOST + "/",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
  };
  var legDefs = [
    { u: url, h: headers },
    { u: viaWorker(url), h: headers },
    { u: "https://r.jina.ai/" + url, h: { "User-Agent": UA, "x-respond-with": "html" } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/jfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } }
  ];
  function tryLeg(d) {
    return (async function () {
      try {
        var res = await Widget.http.get(d.u, { headers: d.h, timeout: 25000 });
        var body = res && res.data != null ? String(res.data) : "";
        if (res && res.status != null && res.status !== 200) return "";
        return body && body.length > 500 && !isChallengeHtml(body) ? body : "";
      } catch (e) { return ""; }
    })();
  }
  function scoreBody(b) {
    if (!b) return -1;
    var sc = b.length;
    if (/payload|player\/v2|avking/.test(b)) sc += 1000000;
    return sc;
  }
  for (var round = 0; round < 2; round++) {
    var settled = await Promise.all(legDefs.map(function (d) { return Promise.resolve(tryLeg(d)).then(function (v) { return v; }).catch(function () { return ""; }); }));
    var best = "";
    for (var i = 0; i < settled.length; i++) if (scoreBody(settled[i]) > scoreBody(best)) best = settled[i];
    if (best && scoreBody(best) >= 1000000) return best;
    if (best && round === 1) return best;
    if (round === 0) await new Promise(function (r) { setTimeout(r, 1500); });
  }
  return "";
}

// 本站卡片是“图链 + 文链”多个 <a> 共用同一 /movie/detail/<uuid>.html，按 URL 合并图与标题（照抄猫源）
function extractPic(inner) {
  var attrs = ["data-original", "data-src", "src"];
  for (var ai = 0; ai < attrs.length; ai++) {
    var re = new RegExp(attrs[ai] + "=['\"]([^'\"]+)['\"]", "i");
    var m = inner.match(re);
    if (m) {
      var cand = t(m[1]);
      if (cand) {
        var low = cand.toLowerCase();
        if (low.indexOf("loading.jpg") >= 0 || low.indexOf("loading.png") >= 0 ||
            low.indexOf("placeholder") >= 0 || low.indexOf("default") >= 0) continue;
        return cand;
      }
    }
  }
  return "";
}

function parseCards(html, host) {
  var body = String(html || "");
  // v1.0.3 翻页修：带主列表的页（菜单/关键词/搜索）除 mgn-grid 外还有推荐栏（<div class="right">），
  // 栏内约 9-12 条每页都出现，致跨页重复；只解析 mgn-grid（无 mgn-grid 的页如 /movie/new 保持原样全页解析）。
  var gi = body.indexOf('<div class="mgn-grid');
  if (gi >= 0) {
    var ge = body.indexOf('<div class="right">', gi);
    if (ge < 0) ge = body.indexOf("pagination-wrapper", gi);
    if (ge > gi) body = body.slice(gi, ge);
  }
  var byUrl = {};
  var order = [];
  var re = /<a[^>]+href=["'](\/movie\/detail\/[^"']+\.html)["'][^>]*>([\s\S]*?)<\/a>/g;
  var m;
  while ((m = re.exec(body))) {
    var vUrl = t(m[1]);
    var inner = m[2];
    var it = byUrl[vUrl];
    if (!it) {
      it = { id: vUrl, type: "url", title: "", posterPath: "", coverUrl: "", backdropPath: "", link: vUrl, description: "", mediaType: "movie" };
      byUrl[vUrl] = it;
      order.push(vUrl);
    }
    var pic = extractPic(inner);
    if (pic && !it.posterPath) {
      var full = normUrl(pic.indexOf("http") === 0 ? pic : absUrl(pic, host));
      it.posterPath = full;
      it.coverUrl = full;
      it.backdropPath = full;
    }
    var txt = cleanLabel(inner);
    if (txt && txt.length > 2 && txt.length > it.title.length) it.title = txt;
    if (!it.title || it.title.length < 3) {
      var altM = inner.match(/alt=["']([^"']+)["']/i);
      if (altM) {
        var altTxt = cleanLabel(altM[1]).replace(/\s*封面\s*$/, "");
        if (altTxt && altTxt.length > it.title.length) it.title = altTxt;
      }
    }
    var durM = inner.match(/(\d{1,2}:\d{2}(?::\d{2})?)/);
    if (durM && !it.description) it.description = durM[1];
  }
  var out = [];
  for (var i = 0; i < order.length; i++) {
    var item = byUrl[order[i]];
    if (item.posterPath || item.title) {
      if (!item.title) item.title = "精彩视频";
      out.push(item);
    }
  }
  return out;
}

function emptyItem(msg) {
  return [{ id: "empty", type: "url", title: msg || "没有找到相关内容" }];
}

function findCat(catId) {
  for (var i = 0; i < CATS.length; i++) {
    if (CATS[i].id === catId) return CATS[i];
  }
  return null;
}

function catUrl(cat, page) {
  if (cat.kind === "path" || cat.kind === "actors") {
    if (cat.path.indexOf("{page}") >= 0) return cat.path.replace("{page}", String(page));
    return page <= 1 ? cat.path : (cat.path + "/1-2-" + page);
  }
  if (cat.kind === "menu") {
    return page <= 1 ? ("/menu/" + cat.path) : ("/menu/" + cat.path + "/5-2-" + page);
  }
  var base = "/keywords/movie/" + encodeURIComponent(cat.path);
  return page <= 1 ? base : (base + "?page=" + page + "&moviesort=5");
}

// v1.0.19：/api/hot 取数——Widget.http.post 直连先行、Worker POST 回落。
// 站方只拦 HTML 不拦 /api/（/api/hot POST 直连通、回全量影片对象）。
async function postApiHot(keyword) {
  var q = encodeURIComponent(t(keyword));
  var url = HOST + "/api/hot?q=" + q;
  var headers = {
    "User-Agent": UA,
    "Referer": HOST + "/",
    "Content-Type": "application/json",
    "Accept": "application/json"
  };
  var legs = [url, RELAY + "/api/hot?q=" + q];
  for (var i = 0; i < legs.length; i++) {
    try {
      if (!Widget.http || typeof Widget.http.post !== "function") break;
      var res = await Widget.http.post(legs[i], "", { headers: headers });
      var raw = res && res.data != null ? String(res.data) : "";
      if (!raw) continue;
      var j = null;
      try { j = JSON.parse(raw); } catch (e) { j = null; }
      var movies = (j && j.data && Array.isArray(j.data.movies)) ? j.data.movies : [];
      if (movies.length) return movies;
    } catch (e) { /* 下一腿 */ }
  }
  return [];
}

function hotPick(movies, kw) {
  var upKw = t(kw).toUpperCase();
  for (var i = 0; i < movies.length; i++) {
    if (t(movies[i].code).toUpperCase() === upKw) return movies[i];
  }
  for (var j = 0; j < movies.length; j++) {
    if (t(movies[j].id) === t(kw)) return movies[j];
  }
  return movies.length ? movies[0] : null;
}

function hotMoviesToList(movies) {
  var out = [];
  for (var i = 0; i < (movies || []).length; i++) {
    var mv = movies[i];
    if (!mv || !mv.id) continue;
    var pic = t(mv.coverUrl || mv.coverUrl_Medium || mv.coverUrl_Thumb);
    out.push({ id: "/movie/detail/" + mv.id + ".html", type: "url", title: t(mv.title || mv.code || "精彩视频"), posterPath: pic, coverUrl: pic, backdropPath: pic, link: "/movie/detail/" + mv.id + ".html", description: t(mv.code), mediaType: "movie" });
  }
  return out;
}

function hotBare(mv) {
  if (!mv) return "";
  var cps = Array.isArray(mv.cloudPlayList) ? mv.cloudPlayList : [];
  var cp = null;
  for (var i = 0; i < cps.length; i++) { if (cps[i] && cps[i].m3U8Url) { cp = cps[i]; break; } }
  if (!cp && cps.length) cp = cps[0];
  var bare = (cp && cp.m3U8Url) || mv.m3U8Url || "";
  return (bare && String(bare).indexOf(".m3u8") >= 0) ? String(bare) : "";
}

async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  if (taxId && (/\/actor\/detail\//i.test(taxId) || /\/keywords\/movie\//i.test(taxId))) {
    try { var td = await taxRoute(taxId); return td.relatedItems || []; } catch (e) { return []; }
  }
  var catId = t(params.cat || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  // v1.0.19：筛选小卡片选中的关键词（kw 参数，值为关键词 path），选中即进该关键词页。
  var selActor = t(params.actor || "");
  if (selActor) {
    try { var ah = await getHtml(selActor); var al = parseCards(ah, HOST); return al.length ? al : emptyItem(); } catch (e) { return emptyItem(); }
  }
  var selKw = t(params.kw || "");
  if (selKw) {
    try {
      var html = await getHtml(catUrl({ kind: "kw", path: selKw }, page));
      var list = parseCards(html, HOST);
      return list.length ? list : emptyItem();
    } catch (e) {
      return [{ id: "err", type: "url", title: "载入失败: " + String((e && e.message) || e).slice(0, 50) }];
    }
  }
  try {
    var path = "";
    if (!catId || catId === "new") {
      // v1.0.3 翻页修：原代码漏带 page 参数，第 2 页总回同样 60 条；站方 /movie/new?page=2 回 40 条新内容。
      path = page <= 1 ? "/movie/new" : ("/movie/new?page=" + page);
    } else {
      var cat = findCat(catId);
      if (!cat) return emptyItem();
      // v1.0.19：無碼破解改走 /api/hot 搜索（站方关键词页 57 部全是 2018 年有碼老片，内容不对；
      // 搜索只回标题含【無碼破解】的真破解片，实测 5 部，无翻页）。
      if (cat.kind === "hot") {
        var movies = await postApiHot(cat.path);
        var hotList = hotMoviesToList(movies);
        return hotList.length ? hotList : emptyItem();
      }
      // v1.0.19：大屁股 = 美臀 + 巨尻合并（站方无“大屁股”关键词）；同页号两页串行取、交错合并、去重。
      if (cat.kind === "merge") {
        var parts = Array.isArray(cat.parts) ? cat.parts : [];
        var merged = [];
        var seen = {};
        var perPart = [];
        for (var pi = 0; pi < parts.length; pi++) {
          try {
            var ph = await getHtml(catUrl({ kind: "kw", path: parts[pi] }, page));
            perPart.push(parseCards(ph, HOST));
          } catch (e) { perPart.push([]); }
        }
        var maxLen = 0;
        for (var qi = 0; qi < perPart.length; qi++) { if (perPart[qi].length > maxLen) maxLen = perPart[qi].length; }
        for (var ii = 0; ii < maxLen; ii++) {
          for (var jj = 0; jj < perPart.length; jj++) {
            var it = perPart[jj][ii];
            if (it && it.id && !seen[it.id]) { seen[it.id] = 1; merged.push(it); }
          }
        }
        return merged.length ? merged : emptyItem();
      }
      path = catUrl(cat, page);
    }
    var html = await getHtml(path);
    // v1.0.3 翻页修：页内 totalPages 是站方总页数，超页不再返重复内容（如中文字幕 totalPages=1，第 2 页应为空）。
    var tpM = String(html || "").match(/totalPages:\s*(\d+)/);
    if (tpM && page > parseInt(tpM[1], 10)) return emptyItem();
    var list = parseCards(html, HOST);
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

async function search(params) {
  params = params || {};
  var wd = pickKeyword(params);
  if (!wd) return [{ id: "tip", type: "url", title: "输入关键词后搜索" }];
  // v1.0.19：搜索主路 /api/hot（按标题/番号搜片，返回全量影片对象；不认 uuid，q=uuid 回 0 条）。
  // 搜不到或失败时回落站方 /search/ 页。
  try {
    var movies = await postApiHot(wd);
    var hotList = hotMoviesToList(movies);
    if (hotList.length) return hotList;
  } catch (e) { /* 回落 */ }
  try {
    var html = await getHtml("/search/" + encodeURIComponent(wd));
    var list = parseCards(html, HOST);
    return list.length ? list : emptyItem();
  } catch (e) {
    return [{ id: "err", type: "url", title: "搜索失败: " + String((e && e.message) || e).slice(0, 50) }];
  }
}

function extractPayload(html) {
  var m = String(html || "").match(/\/player\/v2\?payload=([^"'&]+)/);
  return m ? m[1] : "";
}

function extractLd(html, key) {
  var m = String(html || "").match(new RegExp('"' + key + '":\\s*"([^"]+)"'));
  return m ? unescapeHtml(m[1]) : "";
}

function detailPath(link) {
  var s = t(link);
  if (!s) return "";
  var m = s.match(/\/movie\/detail\/[^"'?#]+\.html/);
  if (m) return m[0];
  return s;
}

// ---- AVDB 样式详情：演员/分类（点按出对应全部内容）----
var TAX_ACTRESS_RE = /\/actress(?:es)?\/|\/actors?\/|\/star\/|\/stars\/|\/performer\/|\/models?\/|\/pornstars?\/|\/idols?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|keywords\/movie)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|category|actress(es)?|actors?|stars?|star|performers?|models?|pornstars?|makers?|labels?|studios?|all|全部|分类|演员|标签|女优|题材|片商)$/i;

function taxRealWorks(works) {
  var out = [];
  for (var i = 0; i < works.length; i++) {
    var w = works[i];
    if (w && w.id !== "err" && w.id !== "err_cf" && w.id !== "empty" && w.id !== "tip" && w.id !== "supjav-diag-parse" && String(w.id || "").indexOf("supjav-diag") !== 0) out.push(w);
  }
  return out;
}

// v1.0.8：演员只取 JSON-LD actor 数组（权威）+ actress-swiper-link 锚点；
// 分类只取 /keywords/movie/<名> 链接（# 标签与普通关键词同形）；
// /menu/*、/actor/list/*、/keywords/actress/*、/9gc2w7/* 全是导航，一律排除。
function extractTaxonomyFromHtml(html) {
  var peoples = [];
  var genreItems = [];
  var seenP = {};
  var seenG = {};
  var ld = String(html || "").match(/"actor"\s*:\s*\[([\s\S]*?)\]/);
  if (ld) {
    var reLd = /"name"\s*:\s*"([^"]+)"[^}]*"url"\s*:\s*"([^"]+)"/g;
    var mLd;
    while ((mLd = reLd.exec(ld[1])) !== null) {
      var nm = mLd[1];
      var uLd = mLd[2];
      if (!nm || seenP[uLd]) continue;
      seenP[uLd] = 1;
      peoples.push({ id: uLd, title: nm, name: nm, link: uLd, role: "演员" });
    }
  }
  var reSw = /<a[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/gi;
  var mSw;
  while ((mSw = reSw.exec(html)) !== null) {
    var tagSw = mSw[0];
    if (tagSw.indexOf("actress-swiper-link") < 0) continue;
    var hrefSw = mSw[1] || "";
    var absSw = absUrl(hrefSw, HOST);
    if (!/^https?:\/\//i.test(absSw) || seenP[absSw]) continue;
    var nmM = tagSw.match(/data-actress-name\s*=\s*["']([^"']+)["']/);
    var nmSw = nmM ? nmM[1] : (peoples.length ? peoples[0].title : "");
    if (!nmSw) continue;
    seenP[absSw] = 1;
    peoples.push({ id: absSw, title: nmSw, name: nmSw, link: absSw, role: "演员" });
  }
  var reKw = /<a[^>]*href\s*=\s*["'](\/keywords\/movie\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  var mKw;
  while ((mKw = reKw.exec(html)) !== null) {
    var gname = cleanLabel(mKw[2]).replace(/^#/, "").trim();
    if (!gname || gname.length > 40 || seenG[gname]) continue;
    var gabs = absUrl(mKw[1], HOST);
    seenG[gname] = 1;
    if (genreItems.length < 20) genreItems.push({ id: gabs, title: gname, link: gabs });
  }
  return { peoples: peoples, genreItems: genreItems };
}

// v1.0.8：点按直接取演员/分类页（getHtml + parseCards，已实测演员页 20 条、分类页 32 条）；
// CATS 只有 17 个条目（如顏控不在表里），只作回落；最后才走搜索。
// 演员页 URL 是 uuid，标题取点按对象传来的 hintTitle，没有时取页 <title> 首段。
async function taxBareName(name) {
  var works = [];
  try { works = await search({ keyword: name }); } catch (e) { works = []; }
  if (!Array.isArray(works)) works = [];
  var real = taxRealWorks(works);
  return { id: "search:" + name, type: "detail", mediaType: "movie", title: name, link: "search:" + name, description: "搜索 · 共 " + real.length + " 部作品", videoUrl: "", childItems: [], relatedItems: real.length ? real : works };
}
async function taxRoute(url, hintTitle) {
  var isActress = /\/actor\/detail\//i.test(url);
  var slug = "";
  try { slug = decodeURIComponent((String(url).split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop() || "")); } catch (_) { slug = ""; }
  var works = [];
  var pageTitle = "";
  try {
    var html = await getHtml(url);
    if (html) {
      works = parseCards(html, HOST);
      var tm = html.match(/<title>([\s\S]*?)<\/title>/i);
      if (tm) pageTitle = cleanLabel(tm[1]).split("|")[0].split("/")[0].trim();
    }
  } catch (_) { works = []; }
  if (!Array.isArray(works)) works = [];
  var realWorks = taxRealWorks(works);
  if (!realWorks.length) {
    try {
      var catId = "";
      var mm = url.match(/\/menu\/([^/?#]+)/);
      var km = url.match(/\/keywords\/movie\/([^/?#]+)/);
      var want = "";
      if (mm) want = mm[1];
      if (km) { try { want = decodeURIComponent(km[1]); } catch (_) { want = km[1]; } }
      for (var ci = 0; ci < CATS.length; ci++) { if (CATS[ci].path === want) { catId = CATS[ci].id; break; } }
      if (catId) {
        var lw = await loadList({ cat: catId, page: 1 });
        if (Array.isArray(lw)) { works = lw; realWorks = taxRealWorks(lw); }
      }
    } catch (_) {}
  }
  if (!realWorks.length && slug) {
    try {
      var sw = await search({ keyword: slug.replace(/-/g, " ") });
      if (Array.isArray(sw)) { works = sw; realWorks = taxRealWorks(sw); }
    } catch (_) {}
  }
  var title = hintTitle || (isActress ? pageTitle : slug) || slug || (isActress ? "演员" : "分类");
  return {
    id: url,
    type: "detail",
    mediaType: "movie",
    title: title,
    link: url,
    description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
    videoUrl: "",
    childItems: [],
    relatedItems: realWorks.length ? realWorks : works
  };
}

async function loadDetail(link) {
  try {
    var inObj = (link && typeof link === "object") ? link : null;
    var rawLink = unwrapLink(link);
    if (!rawLink) rawLink = t(link);
    if (rawLink && rawLink.indexOf("http") !== 0 && rawLink.indexOf("/") < 0 && rawLink.indexOf(":") < 0) {
      return await taxBareName(rawLink);
    }
    if (TAX_ACTRESS_RE.test(rawLink) || TAX_GENRE_RE.test(rawLink)) {
      return await taxRoute(rawLink, inObj ? inObj.title : null);
    }
    var path = detailPath(rawLink);
    if (!path) return { id: "err", type: "url", title: "解析失败", description: "链接为空" };
    var durl = path.indexOf("http") === 0 ? path : HOST + path;
    var html = await getHtml(path);
    // v1.0.19：HTML 腿失败时，凭卡片标题里的番号走 /api/hot 拿全量元数据+裸清单出详情
    // （站方 HTML 被 CF 拦时兜底；集仍为懒解析，loadResource 内现铸签名 master）。
    if (!html) {
      var hintCode = "";
      var hintTitle = inObj ? t(inObj.title) : "";
      var codeM = hintTitle.match(/([A-Z]{2,6}-[0-9]{3,6}(?:-[0-9]{2,3})?|[A-Z]{2,6}[0-9]{6,8}(?:_[0-9]{3})?)/i);
      if (codeM) hintCode = codeM[1].toUpperCase();
      if (hintCode) {
        try {
          var movies = await postApiHot(hintCode);
          var mv = hotPick(movies, hintCode);
          if (mv) {
            var bare = hotBare(mv);
            var actors = [];
            if (Array.isArray(mv.actors)) {
              for (var ai = 0; ai < mv.actors.length; ai++) { if (mv.actors[ai] && mv.actors[ai].displayName) actors.push(mv.actors[ai].displayName); }
            }
            var kws = [];
            if (Array.isArray(mv.keywords)) {
              for (var ki = 0; ki < mv.keywords.length && kws.length < 20; ki++) { if (mv.keywords[ki] && mv.keywords[ki].keywordName) kws.push(mv.keywords[ki].keywordName); }
            }
            var desc = t(mv.description);
            if (actors.length) desc = (desc ? desc + "\n" : "") + "出演：" + actors.join("、");
            if (kws.length) desc = (desc ? desc + "\n" : "") + "标签：" + kws.join("、");
            var pic = t(mv.coverUrl || mv.coverUrl_Medium || mv.coverUrl_Thumb);
            var epLink = durl + "@@" + (bare || "");
            var hotResult = {
              id: durl, type: "detail", title: t(mv.title || hintTitle || "精彩视频"),
              name: t(mv.title || hintTitle || "精彩视频"),
              description: (hintCode ? hintCode : "") + (desc ? "\n" + desc : "") || "JavRate",
              mediaType: "movie", link: durl, coverUrl: pic, posterPath: pic, backdropPath: pic, playerType: "app",
              episodes: [{ name: "正片", link: epLink }],
              episodeItems: [{ id: epLink, title: t(mv.title || "正片"), name: "正片", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, link: epLink }],
              childItems: []
            };
            hotResult.childItems = hotResult.episodeItems;
            if (actors.length) {
              hotResult.peoples = [];
              for (var pi2 = 0; pi2 < actors.length; pi2++) hotResult.peoples.push({ id: actors[pi2], title: actors[pi2], name: actors[pi2], link: actors[pi2], role: "演员" });
            }
            if (kws.length) {
              hotResult.genreItems = [];
              for (var gi2 = 0; gi2 < kws.length; gi2++) hotResult.genreItems.push({ id: HOST + "/keywords/movie/" + encodeURIComponent(kws[gi2]), title: kws[gi2], link: HOST + "/keywords/movie/" + encodeURIComponent(kws[gi2]) });
            }
            return hotResult;
          }
        } catch (e) { /* 回落报错 */ }
      }
      return { id: durl, type: "url", title: "详情获取失败", description: "页面无返回" };
    }
    var mainTitle = extractLd(html, "name");
    if (!mainTitle) {
      var tM = html.match(/<title>(.*?)<\/title>/i);
      if (tM) mainTitle = cleanLabel(tM[1]).replace(/\s*\|\s*Javrate\s*$/i, "").trim();
    }
    if (!mainTitle) mainTitle = "精彩视频";
    // 封面：详情页 _m.webp 大图优先，退回 JSON-LD thumbnailUrl，均为 picture.avking.xyz 直链
    var posterPic = "";
    var mPosters = html.match(/https:\/\/picture\.avking\.xyz[^"' \s<>]+?_m\.webp/g);
    if (mPosters && mPosters.length) posterPic = mPosters[0];
    if (!posterPic) posterPic = extractLd(html, "thumbnailUrl");
    if (!posterPic) {
      var ogM = html.match(/property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
      if (ogM) posterPic = normUrl(t(ogM[1]));
    }
    var desc = extractLd(html, "description");
    var code = extractLd(html, "value");
    var payload = extractPayload(html);
    var result = {
      id: durl,
      type: "detail",
      title: mainTitle,
      name: mainTitle,
      description: desc || "JavRate",
      mediaType: "movie",
      link: durl,
      coverUrl: posterPic,
      posterPath: posterPic,
      backdropPath: posterPic,
      playerType: "app"
    };
    if (code) result.description = (code ? code : "") + (desc ? "\n" + desc : "");
    if (payload) {
      // v1.0.5（照 my-rex 结构）：详情现取签名 master 构造三档变体地址，seasons[].episodes
      // 与 episodeItems[] 每项都带 videoUrl（hls-relay 中转地址，ctx 带 payload 供自愈），
      // REX episodes 数组同步保留作兼容。App 渲染的正是 seasons/episodes + episodeItems
      // 这套；REX episodes 数组本身不被渲染。master 现取现用、token 仅 30 秒。
      var epBase = durl + "@@" + payload;
      var master = "";
      try { master = await resolveSignedMaster(durl, payload); } catch (e) { master = ""; }
      if (!master) master = "relay";
      if (master) {
        var resNames = ["1080p", "720p"];
        var resKeys = ["1080p", "720p"];
        var eps = [];
        var sEps = [];
        var items = [];
        var playHdrs = { "User-Agent": UA, "Referer": HOST + "/" };
        for (var ri = 0; ri < resNames.length; ri++) {
          var epLink = epBase + "@@" + resKeys[ri];
          // 变体/分片行是裸地址，token 必须逐请求贴：直出必 403（2026-12-03 实证）。
          // 集里带 jrrelay 中转地址（单次调用内现铸+贴 token 取片，已实测分片通）。
          var rowUrl = jrRelayUrl(payload, resKeys[ri].replace("p", ""));
          var directOk = true;
          eps.push({ name: resNames[ri], link: epLink, videoUrl: rowUrl });
          sEps.push({ title: resNames[ri], link: epLink, videoUrl: rowUrl, episodeNumber: ri + 1 });
          items.push({ id: epLink, type: "url", title: mainTitle + " " + resNames[ri], name: resNames[ri], mediaType: "movie", seasonNumber: 1, episodeNumber: ri + 1, link: epLink, videoUrl: rowUrl, posterPath: posterPic, coverUrl: posterPic, backdropPath: posterPic, playerType: directOk ? "system" : "app", customHeaders: playHdrs });
        }
        result.episodes = eps;
        result.seasons = [{ seasonNumber: 1, title: "正片", name: "正片", episodes: sEps }];
        result.episodeItems = items;
        result.childItems = items;
      } else {
        var epLink = epBase;
        result.episodes = [{ name: "正片", link: epLink }];
        result.episodeItems = [{ id: epLink, title: mainTitle + " 正片", name: "正片", mediaType: "movie", seasonNumber: 1, episodeNumber: 1, link: epLink }];
        result.childItems = result.episodeItems;
      }
    }
    var tax = extractTaxonomyFromHtml(html);
    if (tax.peoples.length) result.peoples = tax.peoples;
    if (tax.genreItems.length) result.genreItems = tax.genreItems;
    var stills = [];
    var reSt = /data-photo-url="([^"]+_l\.webp)"/g;
    var mSt;
    while ((mSt = reSt.exec(html)) !== null) {
      if (stills.indexOf(mSt[1]) < 0) stills.push(mSt[1]);
      if (stills.length >= 8) break;
    }
    if (stills.length) result.backdropPaths = stills;
    return result;
  } catch (e) {
    return { id: String(link || "err"), type: "url", title: "请求错误", description: String((e && e.message) || e) };
  }
}

// 播放：现取 player v2 抽签名 master（cloud-*.avking.xyz…playlist.m3u8…token=…）
// 播放页取数：直连腿单独先行（token 绑铸造出口 IP，只有手机直连铸的 token 手机能播；
// 竞速让中转腿抢赢会铸出绑中转 IP 的死 token）。直连失败才依次走中转腿。
async function getPlayerHtml(payload) {
  var url = HOST + "/player/v2?payload=" + encodeURIComponent(payload);
  var headers = {
    "User-Agent": UA,
    "Referer": HOST + "/",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"
  };
  var legs = [
    { u: url, h: headers },
    { u: viaWorker(url), h: headers },
    { u: "https://r.jina.ai/" + url, h: { "User-Agent": UA, "x-respond-with": "html" } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/jfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } },
    { u: "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=" + encodeURIComponent(url), h: { "User-Agent": UA } }
  ];
  for (var i = 0; i < legs.length; i++) {
    try {
      var res = await Widget.http.get(legs[i].u, { headers: legs[i].h, timeout: 20000 });
      var body = res && res.data != null ? String(res.data) : "";
      if (res && res.status != null && res.status !== 200) continue;
      if (body && body.length > 500 && !isChallengeHtml(body) && /avking\.xyz/.test(body)) return body;
    } catch (e) {}
  }
  return "";
}


// ---- 纯 JS SHA-256 + HMAC（REX 沙箱无 crypto；/api/token/generate 签名用）----
function jrSha256(bytes) {
  var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var msg = bytes.slice();
  var bitLen = msg.length * 8;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  msg.push(0, 0, 0, 0, (bitLen >>> 24) & 255, (bitLen >>> 16) & 255, (bitLen >>> 8) & 255, bitLen & 255);
  function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
  for (var off = 0; off < msg.length; off += 64) {
    var w = new Array(64);
    for (var i = 0; i < 16; i++) w[i] = (msg[off + i * 4] << 24) | (msg[off + i * 4 + 1] << 16) | (msg[off + i * 4 + 2] << 8) | msg[off + i * 4 + 3];
    for (var i2 = 16; i2 < 64; i2++) {
      var s0 = rr(w[i2 - 15], 7) ^ rr(w[i2 - 15], 18) ^ (w[i2 - 15] >>> 3);
      var s1 = rr(w[i2 - 2], 17) ^ rr(w[i2 - 2], 19) ^ (w[i2 - 2] >>> 10);
      w[i2] = (w[i2 - 16] + s0 + w[i2 - 7] + s1) | 0;
    }
    var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (var t = 0; t < 64; t++) {
      var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + K[t] + w[t]) | 0;
      var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  var out = [];
  for (var j = 0; j < 8; j++) out.push((H[j] >>> 24) & 255, (H[j] >>> 16) & 255, (H[j] >>> 8) & 255, H[j] & 255);
  return out;
}
function jrStrBytes(s) {
  var out = [];
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c < 128) out.push(c);
    else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
    else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
  }
  return out;
}
function jrB64(bytes) {
  var T = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var out = "";
  for (var i = 0; i < bytes.length; i += 3) {
    var a = bytes[i], b = i + 1 < bytes.length ? bytes[i + 1] : 0, c = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += T[a >> 2] + T[((a & 3) << 4) | (b >> 4)] + (i + 1 < bytes.length ? T[((b & 15) << 2) | (c >> 6)] : "=") + (i + 2 < bytes.length ? T[c & 63] : "=");
  }
  return out;
}
function jrHmacB64(keyStr, msgStr) {
  var key = jrStrBytes(keyStr);
  if (key.length > 64) key = jrSha256(key);
  while (key.length < 64) key.push(0);
  var ipad = key.map(function (b) { return b ^ 0x36; });
  var opad = key.map(function (b) { return b ^ 0x5c; });
  return jrB64(jrSha256(opad.concat(jrSha256(ipad.concat(jrStrBytes(msgStr))))));
}
function extractPlayerCfg(html) {
  function get(k) {
    // sessionId 是 var 赋值式（var sessionId = '...'），其余冒号式：两种都认
    var m = html.match(new RegExp(k + "\\s*[:=]\\s*'([^']+)'")) || html.match(new RegExp(k + "\\s*[:=]\\s*(\\d+)"));
    return m ? m[1] : "";
  }
  var cfg = {
    sessionId: get("sessionId"), movieId: get("movieId"), guidId: get("guidId"),
    apiSecret: get("apiSecret"), apiSecretIssuedAt: get("apiSecretIssuedAt"),
    initialSignedUrl: get("initialSignedUrl")
  };
  return (cfg.sessionId && cfg.movieId && cfg.guidId && cfg.apiSecret) ? cfg : null;
}
async function mintTokenApi(cfg, playerUrl) {
  var ts = Math.floor(Date.now() / 1000);
  var signature = jrHmacB64(cfg.apiSecret, cfg.movieId + "|" + ts + "|" + cfg.sessionId);
  var body = JSON.stringify({
    sessionId: cfg.sessionId, movieId: cfg.movieId, guidId: cfg.guidId,
    apiSecretIssuedAt: parseInt(cfg.apiSecretIssuedAt, 10) || ts,
    timestamp: ts, url: playerUrl, signature: signature
  });
  function parseTok(res) {
    if (!res) return null;
    var raw = res.data != null ? String(res.data) : "";
    var j = null;
    try { j = JSON.parse(raw); } catch (e) { j = null; }
    var d = j && j.data;
    return (d && d.token) ? { token: String(d.token), tokenPath: String(d.tokenPath || ""), expires: parseInt(d.expires, 10) || (ts + 30) } : null;
  }
  try {
    var r = await Widget.http.post(HOST + "/api/token/generate", body, {
      headers: { "User-Agent": UA, "Referer": playerUrl, "Origin": HOST, "Content-Type": "application/json", "Accept": "application/json" },
      timeout: 15000
    });
    var tok = parseTok(r);
    if (tok) return tok;
  } catch (e) {}
  try {
    var r2 = await Widget.http.post("https://f4-sess-acme-a76e1.vercel.app/api/jpost?u=" + encodeURIComponent(HOST + "/api/token/generate"), body, {
      headers: { "User-Agent": UA, "Content-Type": "application/json", "x-json": "1", "x-ref": playerUrl },
      timeout: 15000
    });
    var tok2 = parseTok(r2);
    if (tok2) return tok2;
  } catch (e) {}
  return null;
}

async function resolveSignedMaster(durl, payload) {
  var playerHtml = await getPlayerHtml(payload);
  if (!playerHtml) return "";
  var found = [];
  var re = /https:\/\/cloud-[a-z0-9-]+\.avking\.xyz[^"' \s<>]+?playlist\.m3u8[^"' \s<>]*/g;
  var m;
  while ((m = re.exec(playerHtml)) !== null) {
    var u = unescapeHtml(m[0]);
    if (u.indexOf("token=") >= 0 && found.indexOf(u) < 0) found.push(u);
  }
  if (!found.length) return "";
  // 页面 token 绑取页出口 IP: 用 config apiSecret 在手机侧现铸新 token 替换
  // (2026-12-03 /api/token/generate 实测协议; 中转腿取页时不现铸分片必 403)。
  var cfg = extractPlayerCfg(playerHtml);
  if (cfg) {
    var playerUrl = HOST + "/player/v2?payload=" + encodeURIComponent(payload);
    var tok = await mintTokenApi(cfg, playerUrl);
    if (tok) {
      var base = (cfg.initialSignedUrl && cfg.initialSignedUrl.indexOf("playlist.m3u8") >= 0)
        ? unescapeHtml(cfg.initialSignedUrl) : found[0];
      var tpM = base.match(/[?&]token_path=([^&]+)/);
      var tp = tpM ? tpM[1] : (tok.tokenPath || "");
      return base.split("?")[0] + "?token=" + encodeURIComponent(tok.token) + "&expires=" + tok.expires + (tp ? "&token_path=" + tp : "");
    }
  }
  return found[0];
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
    var exact = ["javrate.li768435813.workers.dev", "hls-relay.li768435813.workers.dev"];
    for (var i = 0; i < exact.length; i++) { if (h === exact[i]) return true; }
    var suffix = ["javrate.com"];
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
  // v1.0.4：先 unwrapLink（App 可能把集对象直接传参），再按 @@ 切段。
  // 集链接形态：<详情地址>@@<payload>@@<1080p|720p|auto>；兼容旧单集 <详情地址>@@<payload>（默认自适应）。
  var raw = unwrapLink(params);
  if (!raw && params && typeof params === "object") {
    raw = unwrapLink(params.link) || unwrapLink(params.url) || unwrapLink(params.id) || unwrapLink(params.item);
  }
  if (!raw) return [];
  var parts = raw.split("@@");
  var durl = parts[0] || "";
  var payload = parts[1] || "";
  var want = parts[2] || "auto";
  if (!payload) {
    // 兼容直接传 payload
    payload = durl;
    durl = "";
    want = "auto";
  }
  if (!payload) return [];
  var target = "";
  try { target = await resolveSignedMaster(durl, payload); } catch (e) { target = ""; }
  if (!target) {
    try {
      var html2 = await getHtml(durl || HOST + "/");
      var p2 = html2 ? extractPayload(html2) : "";
      if (p2 && p2 !== payload) target = await resolveSignedMaster(durl, p2);
    } catch (e) {}
  }
  // 拿不到签名 master 就返回空，让 App 明确显示无播放地址（已知裸 contentUrl 直接取 403，返回它只会让播放器空转）。
  if (!target) return [];
  // 1.0.14：签名 token 与取 player 页的出口 IP 绑定，Worker 中转出口不一致必 502；
  // 改直出签名变体地址（设备取页与播放同 IP），先设备侧验播单，验不过再回落中转行。
  if (want === "auto") want = "1080p";
  // 变体/分片裸地址须逐请求贴 token：走 jrrelay（单次调用现铸+取片）。
  return [{ name: want, url: jrRelayUrl(payload, want.replace("p", "")), playerType: "system", customHeaders: { "User-Agent": UA } }];
}
