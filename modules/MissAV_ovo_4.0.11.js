// MissAV_ovo 4.0.2（2026-11-30）：4.0.1 真机仍播不了——截图坐实：MMKZ-168 的 1080P 分到了 missav-hls，
// 里面的原地址明明是 c-surrit.mrstcdn.store，本该走 Vercel。根因：master 播单那路（tracksFromMaster）拿到的是
// Worker 改写过的变体行（missav-hls…/m3u8?u=<c-surrit…>），playUrlFor 见到已包好的地址直接放行（防二次代理），
// c-surrit 就被留在了 missav-hls 上；而手机上只有 Vercel 能播。
// 用户令：播放全走 Vercel，missav.fans 也不留——本版 playUrlFor 只出 Vercel 地址（c.surrit / c-surrit / 其余
// 一律 Vercel /api/m3u8，r 一律 https://missav.live/，实测 200）；loadResource 直出也过 playUrlFor。
// missav-hls 只剩一处：tracksFromMaster 取 master 播单（Vercel 取 surrit.mrstcdn.store 直接 403，只有 Worker
// 能取，手机跟 302 能拿到内容——那是取播单，不是播放地址）。
// missav.fans 只剩一处：详情页取 fans 同码页（.live 详情直取被 CF 拦 403，jina 只回列表不回详情页；猫源详情
// 同样取 fans）。r 已改 .live，播放链上不再有 fans。
// 旧版路子：列表直取 missav.fans（fans 与 .live 列表对不上，内容不是最新），
// 封面 fourhoi 拼图（新片四hoi 缺图，封面全灭）。新版路子与猫源一致：
//   列表：Vercel /api/jina 现取 .live（不预扒，打开即最新）；失败回落 GitHub 数据文件，再回落直取 .live。
//   封面：d.surrit.com/<番号>/cover-t.jpg，走 missav-cover Worker 代理（实测 200）。
//   详情：先查已知播单/数据文件 m3u8，再取 fans 同码详情，packed JS 现解分档。
//   播放：surrit 走 missav-hls 中转；c.surrit.com / c-surrit.mrstcdn.store 走 Vercel /api/m3u8。
//   敏感标题只存番号（站方标题明确描写未成年人的，返回标题只留番号）。
// 分类与猫源一致（31 类）；女优/类型/发行商入口已加回（原 3.6.8 名单），列表一样走 jina 现取。
WidgetMetadata = {
    id: "Missav",
    title: "MissAV_ovo",
    author: "lai",
    description: "MissAV 视频聚合模块；4.0.2 播放全走 Vercel（r=missav.live），Worker 只取 master 播单",
    version: "4.0.11",
    requiredVersion: "0.0.1",
    site: "https://missav.live",
    modules: [
        { title: "新作上市", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm509/cn/release", enumOptions: [{ title: "新作上市", value: "dm509/cn/release" }] }] },
        { title: "无码流出", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm561/cn/uncensored-leak", enumOptions: [{ title: "无码流出", value: "dm561/cn/uncensored-leak" }] }] },
        { title: "中文字幕", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm265/cn/chinese-subtitle", enumOptions: [{ title: "中文字幕", value: "dm265/cn/chinese-subtitle" }] }] },
        { title: "巨乳", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "cn/genres/%E5%B7%A8%E4%B9%B3", enumOptions: [{ title: "巨乳", value: "cn/genres/%E5%B7%A8%E4%B9%B3" }] }] },
        { title: "大屁股", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "cn/genres/%E5%A4%A7%E5%B1%81%E8%82%A1", enumOptions: [{ title: "大屁股", value: "cn/genres/%E5%A4%A7%E5%B1%81%E8%82%A1" }] }] },
        { title: "VR", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm2091/cn/genres/VR", enumOptions: [{ title: "VR", value: "dm2091/cn/genres/VR" }] }] },
        { title: "今日热门", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm242/cn/today-hot", enumOptions: [{ title: "今日热门", value: "dm242/cn/today-hot" }] }] },
        { title: "本週热门", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm168/cn/weekly-hot", enumOptions: [{ title: "本週热门", value: "dm168/cn/weekly-hot" }] }] },
        { title: "本月热门", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm207/cn/monthly-hot", enumOptions: [{ title: "本月热门", value: "dm207/cn/monthly-hot" }] }] },
        { title: "SIRO", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm23/cn/siro", enumOptions: [{ title: "SIRO", value: "dm23/cn/siro" }] }] },
        { title: "LUXU", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm20/cn/luxu", enumOptions: [{ title: "LUXU", value: "dm20/cn/luxu" }] }] },
        { title: "GANA", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm17/cn/gana", enumOptions: [{ title: "GANA", value: "dm17/cn/gana" }] }] },
        { title: "PRESTIGE PREMIUM", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm14/cn/maan", enumOptions: [{ title: "PRESTIGE PREMIUM", value: "dm14/cn/maan" }] }] },
        { title: "S-CUTE", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm23/cn/scute", enumOptions: [{ title: "S-CUTE", value: "dm23/cn/scute" }] }] },
        { title: "ARA", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm19/cn/ara", enumOptions: [{ title: "ARA", value: "dm19/cn/ara" }] }] },
        { title: "FC2", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm95/cn/fc2", enumOptions: [{ title: "FC2", value: "dm95/cn/fc2" }] }] },
        { title: "HEYZO", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm628/cn/heyzo", enumOptions: [{ title: "HEYZO", value: "dm628/cn/heyzo" }] }] },
        { title: "东京热", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm29/cn/tokyohot", enumOptions: [{ title: "东京热", value: "dm29/cn/tokyohot" }] }] },
        { title: "一本道", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm58345/cn/1pondo", enumOptions: [{ title: "一本道", value: "dm58345/cn/1pondo" }] }] },
        { title: "Caribbeancom", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm124158/cn/caribbeancom", enumOptions: [{ title: "Caribbeancom", value: "dm124158/cn/caribbeancom" }] }] },
        { title: "Caribbeancompr", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm1442/cn/caribbeancompr", enumOptions: [{ title: "Caribbeancompr", value: "dm1442/cn/caribbeancompr" }] }] },
        { title: "10musume", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm58632/cn/10musume", enumOptions: [{ title: "10musume", value: "dm58632/cn/10musume" }] }] },
        { title: "pacopacomama", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm668/cn/pacopacomama", enumOptions: [{ title: "pacopacomama", value: "dm668/cn/pacopacomama" }] }] },
        { title: "Gachinco", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm135/cn/gachinco", enumOptions: [{ title: "Gachinco", value: "dm135/cn/gachinco" }] }] },
        { title: "XXX-AV", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm26/cn/xxxav", enumOptions: [{ title: "XXX-AV", value: "dm26/cn/xxxav" }] }] },
        { title: "人妻斩", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm24/cn/marriedslash", enumOptions: [{ title: "人妻斩", value: "dm24/cn/marriedslash" }] }] },
        { title: "Madonna", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm179/cn/madonna", enumOptions: [{ title: "Madonna", value: "dm179/cn/madonna" }] }] },
        { title: "Secret", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm18/cn/secret", enumOptions: [{ title: "Secret", value: "dm18/cn/secret" }] }] },
        { title: "SWEET", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm22/cn/sweet", enumOptions: [{ title: "SWEET", value: "dm22/cn/sweet" }] }] },
        { title: "MOODYZ", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm21/cn/moodyz", enumOptions: [{ title: "MOODYZ", value: "dm21/cn/moodyz" }] }] },
        { title: "S1", functionName: "loadList", type: "video", params: [{ name: "page", title: "页码", type: "page" }, { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm25/cn/s1", enumOptions: [{ title: "S1", value: "dm25/cn/s1" }] }] },
{
            title: "女优",
            functionName: "loadList",
            type: "video",
            params: [
                { name: "page", title: "页码", type: "page" },
                { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm179/cn/actresses/%E7%80%AC%E6%88%B8%E7%92%B0%E5%A5%88", enumOptions: [
                    { title: "瀬戸環奈", value: "dm179/cn/actresses/%E7%80%AC%E6%88%B8%E7%92%B0%E5%A5%88" },
                    { title: "逢泽みゆ", value: "dm179/cn/actresses/%E9%80%A2%E6%B2%A2%E3%81%BF%E3%82%86" },
                    { title: "河北彩花", value: "dm179/cn/actresses/%E6%B2%B3%E5%8C%97%E5%BD%A9%E8%8A%B1" },
                    { title: "松本一香", value: "dm179/cn/actresses/%E6%9D%BE%E6%9C%AC%E4%B8%80%E9%A6%99" },
                    { title: "美园和花", value: "dm179/cn/actresses/%E7%BE%8E%E5%9B%AD%E5%92%8C%E8%8A%B1" },
                    { title: "北冈果林", value: "dm179/cn/actresses/%E5%8C%97%E5%B2%A1%E6%9E%9C%E6%9E%97" },
                    { title: "柏木こなつ", value: "dm179/cn/actresses/%E6%9F%8F%E6%9C%A8%E3%81%93%E3%81%AA%E3%81%A4" },
                    { title: "浅野こころ", value: "dm179/cn/actresses/%E6%B5%85%E9%87%8E%E3%81%93%E3%81%93%E3%82%8D" },
                    { title: "北野未奈", value: "dm179/cn/actresses/%E5%8C%97%E9%87%8E%E6%9C%AA%E5%A5%88" },
                    { title: "清原みゆう", value: "dm179/cn/actresses/%E6%B8%85%E5%8E%9F%E3%81%BF%E3%82%86%E3%81%86" },
                    { title: "沙月惠奈", value: "dm179/cn/actresses/%E6%B2%99%E6%9C%88%E6%83%A0%E5%A5%88" },
                    { title: "miru", value: "dm179/cn/actresses/miru" },
                    { title: "七森莉莉", value: "dm179/cn/actresses/%E4%B8%83%E6%A3%AE%E8%8E%89%E8%8E%89" },
                    { title: "七濑爱丽丝", value: "dm179/cn/actresses/%E4%B8%83%E6%BF%91%E7%88%B1%E4%B8%BD%E4%B8%9D" },
                    { title: "鹫尾芽衣", value: "dm179/cn/actresses/%E9%B9%AB%E5%B0%BE%E8%8A%BD%E8%A1%A3" },
                    { title: "博多彩叶", value: "dm179/cn/actresses/%E5%8D%9A%E5%A4%9A%E5%BD%A9%E5%8F%B6" },
                    { title: "石川澪", value: "dm179/cn/actresses/%E7%9F%B3%E5%B7%9D%E6%BE%AA" },
                    { title: "白上咲花", value: "dm179/cn/actresses/%E7%99%BD%E4%B8%8A%E5%92%B2%E8%8A%B1" },
                    { title: "田野忧", value: "dm179/cn/actresses/%E7%94%B0%E9%87%8E%E5%BF%A7" },
                    { title: "未步なな", value: "dm179/cn/actresses/%E6%9C%AA%E6%AD%A5%E3%81%AA%E3%81%AA" },
                    { title: "村上悠华", value: "dm179/cn/actresses/%E6%9D%91%E4%B8%8A%E6%82%A0%E5%8D%8E" },
                    { title: "三田真铃", value: "dm179/cn/actresses/%E4%B8%89%E7%94%B0%E7%9C%9F%E9%93%83" },
                    { title: "八掛うみ", value: "dm179/cn/actresses/%E5%85%AB%E6%8E%9B%E3%81%86%E3%81%BF" },
                    { title: "初美なのか", value: "dm179/cn/actresses/%E5%88%9D%E7%BE%8E%E3%81%AA%E3%81%AE%E3%81%8B" },
                    { title: "宮下玲奈", value: "dm179/cn/actresses/%E5%AE%AE%E4%B8%8B%E7%8E%B2%E5%A5%88" },
                    { title: "新有菜", value: "dm58/actresses/%E6%A9%8B%E6%9C%AC%E6%9C%89%E8%8F%9C%20%28%E6%96%B0%E6%9C%89%E8%8F%9C%29" },
                    { title: "新木希空", value: "dm179/cn/actresses/%E6%96%B0%E6%9C%A8%E5%B8%8C%E7%A9%BA" },
                    { title: "明里つむぎ", value: "dm179/cn/actresses/%E6%98%8E%E9%87%8C%E3%81%A4%E3%82%80%E3%81%8E" },
                    { title: "本庄鈴", value: "dm179/cn/actresses/%E6%9C%AC%E5%BA%84%E9%88%B4" },
                    { title: "桃乃木かな", value: "dm179/cn/actresses/%E6%A1%83%E4%B9%83%E6%9C%A8%E3%81%8B%E3%81%AA" },
                    { title: "桜空もも", value: "dm179/cn/actresses/%E6%A1%9C%E7%A9%BA%E3%82%82%E3%82%82" },
                    { title: "楓ふうあ", value: "dm63/actresses/%E6%A5%93%E3%81%B5%E3%81%86%E3%81%82" },
                    { title: "楓可憐", value: "dm38/actresses/%E6%A5%93%E5%8F%AF%E6%86%90%20%28%E7%94%B0%E4%B8%AD%E6%AA%B8%E6%AA%AC%29" },
                    { title: "涼森れむ", value: "dm179/cn/actresses/%E6%B6%BC%E6%A3%AE%E3%82%8C%E3%82%80" },
                    { title: "瀧本雫葉", value: "dm179/cn/actresses/%E7%80%A7%E6%9C%AC%E9%9B%AB%E8%91%89" },
                    { title: "田中レモン", value: "dm179/cn/actresses/%E7%94%B0%E4%B8%AD%E3%83%AC%E3%83%A2%E3%83%B3" },
                    { title: "相沢みなみ", value: "dm179/cn/actresses/%E7%9B%B8%E6%B2%A2%E3%81%BF%E3%81%AA%E3%81%BF" },
                    { title: "神木麗", value: "dm179/cn/actresses/%E7%A5%9E%E6%9C%A8%E9%BA%97" },
                    { title: "美ノ嶋めぐり", value: "dm179/cn/actresses/%E7%BE%8E%E3%83%8E%E5%B6%8B%E3%82%81%E3%81%90%E3%82%8A" },
                    { title: "野々浦暖", value: "dm179/cn/actresses/%E9%87%8E%E3%80%85%E6%B5%A6%E6%9A%96" },
                    { title: "青空ひかり", value: "dm179/cn/actresses/%E9%9D%92%E7%A9%BA%E3%81%B2%E3%81%8B%E3%82%8A" },
                    { title: "三上悠亚", value: "dm179/cn/actresses/%E4%B8%89%E4%B8%8A%E6%82%A0%E4%BA%9A" },
                    { title: "榊原萌", value: "dm179/cn/actresses/%E6%A6%8A%E5%8E%9F%E8%90%8C" },
                    { title: "彩月七绪", value: "dm179/cn/actresses/%E5%BD%A9%E6%9C%88%E4%B8%83%E7%BB%AA" },
                    { title: "神宫寺奈绪", value: "dm179/cn/actresses/%E7%A5%9E%E5%AE%AB%E5%AF%BA%E5%A5%88%E7%BB%AA" },
                    { title: "有村のぞみ", value: "dm179/cn/actresses/%E6%9C%89%E6%9D%91%E3%81%AE%E3%81%9E%E3%81%BF" }
                ] },
                { name: "sort_by", title: "排序", type: "enumeration", value: "released_at", enumOptions: [
                    { title: "发行日期", value: "released_at" },
                    { title: "最近更新", value: "published_at" },
                    { title: "收藏数", value: "saved" },
                    { title: "今日浏览数", value: "today_views" },
                    { title: "本周浏览数", value: "weekly_views" },
                    { title: "本月浏览数", value: "monthly_views" },
                    { title: "总浏览数", value: "views" }
                ] }
            ]
        },
{
            title: "类型",
            functionName: "loadList",
            type: "video",
            params: [
                { name: "page", title: "页码", type: "page" },
                { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm96/cn/genres/%E9%AB%98%E6%B8%85", enumOptions: [
                    { title: "高清", value: "dm96/cn/genres/%E9%AB%98%E6%B8%85" },
                    { title: "独家", value: "dm139/cn/genres/%E7%8B%AC%E5%AE%B6" },
                    { title: "中出", value: "dm130/cn/genres/%E4%B8%AD%E5%87%BA" },
                    { title: "单体作品", value: "dm122/cn/genres/%E5%8D%95%E4%BD%93%E4%BD%9C%E5%93%81" },
                    { title: "巨乳", value: "dm120/cn/genres/%E5%B7%A8%E4%B9%B3" },
                    { title: "人妻", value: "dm77/cn/genres/%E4%BA%BA%E5%A6%BB" },
                    { title: "熟女", value: "dm118/cn/genres/%E7%86%9F%E5%A5%B3" },
                    { title: "素人", value: "dm123/cn/genres/%E7%B4%A0%E4%BA%BA" },
                    { title: "美少女", value: "dm437/cn/genres/%E7%BE%8E%E5%B0%91%E5%A5%B3" },
                    { title: "口交", value: "dm1301/cn/genres/%E5%8F%A3%E4%BA%A4" },
                    { title: "多人运动", value: "dm321/cn/genres/%E5%A4%9A%E4%BA%BA%E8%BF%90%E5%8A%A8" },
                    { title: "薄格", value: "dm76/cn/genres/%E8%96%84%E6%A0%BC" },
                    { title: "骑乘", value: "dm486/cn/genres/%E9%AA%91%E4%B9%98" },
                    { title: "痴女", value: "dm313/cn/genres/%E7%97%B4%E5%A5%B3" },
                    { title: "4小时以上", value: "dm738/cn/genres/4%E5%B0%8F%E6%97%B6%E4%BB%A5%E4%B8%8A" },
                    { title: "女高中生", value: "dm4448/cn/genres/%E5%A5%B3%E9%AB%98%E4%B8%AD%E7%94%9F" },
                    { title: "潮吹", value: "dm161/cn/genres/%E6%BD%AE%E5%90%B9" },
                    { title: "苗条", value: "dm757/cn/genres/%E8%8B%97%E6%9D%A1" },
                    { title: "自拍", value: "dm978/cn/genres/%E8%87%AA%E6%8B%8D" },
                    { title: "合集", value: "dm784/cn/genres/%E5%90%88%E9%9B%86" },
                    { title: "乳交", value: "dm594/cn/genres/%E4%B9%B3%E4%BA%A4" },
                    { title: "恋物癖", value: "dm117/cn/genres/%E6%81%8B%E7%89%A9%E7%99%96" },
                    { title: "美乳", value: "dm215/cn/genres/%E7%BE%8E%E4%B9%B3" },
                    { title: "NTR", value: "dm736/cn/genres/NTR" },
                    { title: "企划", value: "dm341/cn/genres/%E4%BC%81%E5%88%92" },
                    { title: "乱伦", value: "dm56/cn/genres/%E4%B9%B1%E4%BC%A6" },
                    { title: "搭讪", value: "dm292/cn/genres/%E6%90%AD%E8%AE%AA" },
                    { title: "颜射", value: "dm319/cn/genres/%E9%A2%9C%E5%B0%84" },
                    { title: "淫乱", value: "dm903/cn/genres/%E6%B7%AB%E4%B9%B1" },
                    { title: "偷拍", value: "dm516/cn/genres/%E5%81%B7%E6%8B%8D" },
                    { title: "剧情", value: "dm98/cn/genres/%E5%89%A7%E6%83%85" },
                    { title: "自慰", value: "dm7606/cn/genres/%E8%87%AA%E6%85%B0" },
                    { title: "4K", value: "dm55/cn/genres/4K" },
                    { title: "手淫", value: "dm94/cn/genres/%E6%89%8B%E6%B7%AB" },
                    { title: "姐姐", value: "dm793/cn/genres/%E5%A7%90%E5%A7%90" },
                    { title: "羞辱", value: "dm161/cn/genres/%E7%BE%9E%E8%BE%B1" }
                ] },
                { name: "sort_by", title: "排序", type: "enumeration", value: "released_at", enumOptions: [
                    { title: "发行日期", value: "released_at" },
                    { title: "最近更新", value: "published_at" },
                    { title: "收藏数", value: "saved" },
                    { title: "今日浏览数", value: "today_views" },
                    { title: "本周浏览数", value: "weekly_views" },
                    { title: "本月浏览数", value: "monthly_views" },
                    { title: "总浏览数", value: "views" }
                ] }
            ]
        },
{
            title: "发行商",
            functionName: "loadList",
            type: "video",
            params: [
                { name: "page", title: "页码", type: "page" },
                { name: "endpoint", title: "endpoint", type: "enumeration", value: "dm825/cn/makers/Moody%27s", enumOptions: [
                    { title: "Moody's", value: "dm825/cn/makers/Moody%27s" },
                    { title: "Prestige", value: "dm825/cn/makers/Prestige" },
                    { title: "Madonna", value: "dm825/cn/makers/Madonna" },
                    { title: "S1", value: "dm825/cn/makers/S1" },
                    { title: "SOD", value: "dm825/cn/makers/SOD" },
                    { title: "IdeaPocket", value: "dm825/cn/makers/IdeaPocket" },
                    { title: "Attackers", value: "dm825/cn/makers/Attackers" },
                    { title: "Glory Quest", value: "dm825/cn/makers/Glory%20Quest" },
                    { title: "ビッグモーカル", value: "dm825/cn/makers/%E3%83%93%E3%83%83%E3%82%B0%E3%83%A2%E3%83%BC%E3%82%AB%E3%83%AB" },
                    { title: "NATURAL HIGH", value: "dm825/cn/makers/NATURAL%20HIGH" },
                    { title: "Wanz Factory", value: "dm825/cn/makers/Wanz%20Factory" },
                    { title: "Takara Visual", value: "dm825/cn/makers/Takara%20Visual" },
                    { title: "Fc2", value: "dm825/cn/makers/Fc2" },
                    { title: "Premium", value: "dm825/cn/makers/Premium" },
                    { title: "Fitch", value: "dm825/cn/makers/Fitch" },
                    { title: "VENUS", value: "dm825/cn/makers/VENUS" },
                    { title: "DEEP'S", value: "dm825/cn/makers/DEEP%27S" },
                    { title: "本中", value: "dm825/cn/makers/%E6%9C%AC%E4%B8%AD" },
                    { title: "Hunter", value: "dm825/cn/makers/Hunter" },
                    { title: "溜池ゴロー", value: "dm825/cn/makers/%E6%BA%9C%E6%B1%A0%E3%82%B4%E3%83%AD%E3%83%BC" },
                    { title: "TMA", value: "dm825/cn/makers/TMA" },
                    { title: "センタービレッジ", value: "dm825/cn/makers/%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E3%83%93%E3%83%AC%E3%83%83%E3%82%B8" },
                    { title: "Das", value: "dm825/cn/makers/Das" },
                    { title: "Waap Entertainment", value: "dm825/cn/makers/Waap%20Entertainment" },
                    { title: "Crystal-Eizou", value: "dm825/cn/makers/Crystal-Eizou" },
                    { title: "kawaii", value: "dm825/cn/makers/kawaii" },
                    { title: "ゴーゴーズ", value: "dm825/cn/makers/%E3%82%B4%E3%83%BC%E3%82%B4%E3%83%BC%E3%82%BA" },
                    { title: "プラネットプラス", value: "dm825/cn/makers/%E3%83%97%E3%83%A9%E3%83%8D%E3%83%83%E3%83%88%E3%83%97%E3%83%A9%E3%82%B9" },
                    { title: "OPPAI", value: "dm825/cn/makers/OPPAI" },
                    { title: "STAR PARADISE", value: "dm825/cn/makers/STAR%20PARADISE" },
                    { title: "E-BODY", value: "dm825/cn/makers/E-BODY" },
                    { title: "セレブの友", value: "dm825/cn/makers/%E3%82%BB%E3%83%AC%E3%83%96%E3%81%AE%E5%8F%8B" },
                    { title: "ドグマ", value: "dm825/cn/makers/%E3%83%89%E3%82%B0%E3%83%9E" },
                    { title: "Alice Japan", value: "dm825/cn/makers/Alice%20Japan" },
                    { title: "KM Produce", value: "dm825/cn/makers/KM%20Produce" },
                    { title: "桃太郎映像出版", value: "dm825/cn/makers/%E6%A1%83%E5%A4%AA%E9%83%8E%E6%98%A0%E5%83%8F%E5%87%BA%E7%89%88" }
                ] },
                { name: "sort_by", title: "排序", type: "enumeration", value: "released_at", enumOptions: [
                    { title: "发行日期", value: "released_at" },
                    { title: "最近更新", value: "published_at" },
                    { title: "收藏数", value: "saved" },
                    { title: "今日浏览数", value: "today_views" },
                    { title: "本周浏览数", value: "weekly_views" },
                    { title: "本月浏览数", value: "monthly_views" },
                    { title: "总浏览数", value: "views" }
                ] }
            ]
        },
        { title: "🔍 搜索视频", functionName: "searchList", type: "video", params: [{ name: "keyword", title: "关键词", type: "input", value: "", description: "可留空，留空显示新作上市" }, { name: "page", title: "页码", type: "page" }] },
        { id: "loadResource", title: "MissAV 播放源", description: "按猫源 MissAV 现铸版现解分档播单供给播放", functionName: "loadResource", type: "stream", cacheDuration: 0, params: [] }
    ],
    search: {
        title: "🌐 全局搜索",
        functionName: "searchGlobal",
        params: [
            { name: "keyword", title: "关键词", type: "input", description: "搜索的关键词", value: "" },
            { name: "page", title: "页码", type: "page", value: "1" }
        ]
    }
};

const HOST = "https://missav.live";
const HOST_FANS = "https://missav.fans";
const LIVE_API = "https://missav-cover-vercel-acme-a76e1.vercel.app/api/jina";
const VERCEL_HLS = "https://missav-cover-vercel-acme-a76e1.vercel.app";
const MISSAV_FETCH = "https://missav-fetch.li768435813.workers.dev";
const MISSAV_HLS = "https://missav-hls.li768435813.workers.dev";
const COVER_PROXY = "https://missav-cover.li768435813.workers.dev/?u=";
const DATA_URL = "https://raw.githubusercontent.com/lailai0001/mira-cat/main/data/missav-live.json";
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
const M3U8_MAP = {
    "saba-996": "https://c.surrit.com/2a572447-f785-43b6-8d1f-9132f161ba56/720p/video.m3u8"
};
const HEADERS = {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Referer": HOST + "/",
    "Connection": "keep-alive"
};

function cleanText(s) { return String(s || "").replace(/\s+/g, " ").trim(); }

function buildStatusItem(id, title, subTitle) {
    return { id: id, type: "text", title: title, subTitle: subTitle || "" };
}

function buildPlayHeaders(referer) {
    return {
        "Referer": referer || (HOST + "/"),
        "User-Agent": UA,
        "Origin": HOST
    };
}

function absUrl(u, base) {
    u = String(u || "").trim();
    if (!u) return "";
    if (/^https?:\/\//i.test(u)) return u;
    if (u.indexOf("//") === 0) return "https:" + u;
    var b = base || HOST;
    return b + (u.charAt(0) === "/" ? u : "/" + u);
}

// 2026-12-12 用户令：标题番号在前、简介在后，一眼看到番号。
// 敏感标题只存番号：站方标题明确描写未成年人的，返回标题只留番号。
function safeTitle(title, code) {
    var t = cleanText(title);
    var c = String(code || "").trim().toUpperCase();
    if (/高中生|未成年|初中生|小学生|幼女|萝莉|ロリ|未满|未滿/i.test(t)) return c || t;
    if (!c) return t;
    if (!t) return c;
    if (t.toUpperCase().indexOf(c) === 0) return t;
    return c + " " + t;
}

// 封面：可预测的 d.surrit.com/<番号>/cover-t.jpg，走 missav-cover Worker 代理。
function coverUrlFor(code) {
    var c = String(code || "").toLowerCase().trim();
    if (!c) return "";
    return COVER_PROXY + encodeURIComponent("https://d.surrit.com/" + c + "/cover-t.jpg");
}

// 详情页 og:image 的封面：d.surrit/surrit/c.surrit 一律回 fourhoi 再包 Worker（猫源同款）。
function fixCover(u) {
    u = String(u || "").trim();
    if (!u) return "";
    u = u.replace(/^https:\/\/d\.surrit\.mrstcdn\.store\//i, "https://fourhoi.mrstcdn.store/");
    u = u.replace(/^https:\/\/surrit\.mrstcdn\.store\//i, "https://fourhoi.mrstcdn.store/");
    u = u.replace(/^https:\/\/c\.surrit\.mrstcdn\.store\//i, "https://fourhoi.mrstcdn.store/");
    if (!/^https:\/\/fourhoi\.mrstcdn\.store\//i.test(u)) return u;
    return COVER_PROXY + encodeURIComponent(u);
}

// 已经包过代理的播放地址原样返回，不再二次代理（Vercel 地址再进 missav-hls 就播不了）。
function isProxiedPlayUrl(u) {
    var s = String(u || "");
    return s.indexOf("missav-hls.li768435813.workers.dev/m3u8") >= 0 ||
        s.indexOf("missav-cover-vercel-acme-a76e1.vercel.app/api/m3u8") >= 0 ||
        s.indexOf("missav-cover-vercel-acme-a76e1.vercel.app/api/seg") >= 0;
}

// 拆包：已包好的代理地址（missav-hls /m3u8?u=、Vercel /api/m3u8?u=）取 u= 里的原地址，最多拆 3 层；
// 不是代理地址就原样返回。分路只认原地址 host，不认外包装。
// 4.0.4（2026-11-30）：4.0.3 的归一在 AVDB 里没生效——App 传来的是 Vercel
// 重写后的 base64 形式地址（截图里就是这种），unwrap 只做 decodeURIComponent、
// 解不开 base64，母域内链原样返回，还是死的。本版 unwrap 加纯 JS base64 解码
// （不依赖 atob），拆出原地址后再归一；其余一字不动，主模块自己页面不受影响。
function unwrapProxiedPlayUrl(url) {
    var s = String(url || "");
    for (var i = 0; i < 3; i++) {
        if (!isProxiedPlayUrl(s)) break;
        var m = s.match(/\/(?:m3u8|api\/m3u8)\?u=([^&]*)/);
        if (!m) break;
        try { s = decodeURIComponent(m[1]); } catch (e) { break; }
        if (!/^https?:\/\//i.test(s) && /^[A-Za-z0-9+/=_-]{16,}$/.test(s)) {
            var dec = b64DecodeToString(s);
            if (/^https?:\/\//i.test(dec)) s = dec;
        }
    }
    return s;
}

// base64 解码（纯 JS，不依赖 atob）：Vercel 返回的播单会把 u= 重写成 base64 形式。
function b64DecodeToString(s) {
    var t = String(s || "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/=]/g, "");
    while (t.length % 4) t += "=";
    if (!t) return "";
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    var out = "";
    for (var i = 0; i < t.length; i += 4) {
        var a = chars.indexOf(t.charAt(i)), b = chars.indexOf(t.charAt(i + 1));
        var c = t.charAt(i + 2) === "=" ? 0 : chars.indexOf(t.charAt(i + 2));
        var d = t.charAt(i + 3) === "=" ? 0 : chars.indexOf(t.charAt(i + 3));
        if (a < 0 || b < 0 || c < 0 || d < 0) return "";
        var n = (a << 18) | (b << 12) | (c << 6) | d;
        out += String.fromCharCode((n >> 16) & 255, (n >> 8) & 255, n & 255);
    }
    if (t.slice(-2) === "==") out = out.slice(0, -2);
    else if (t.slice(-1) === "=") out = out.slice(0, -1);
    return out;
}

// 播放地址：猫源 MissAV 的 playUrlFor 原样（不传详情地址当 r，r 按 host 固定；Worker 不拼 r）。
// 4.0.3：播放地址的 surrit host 一律归一到 c-surrit——Vercel 取母域变体/播单直接 403
// （实测 16B），c-surrit 同 UUID 同路径则 200。packer 变体与 Worker 改写后的 master
// 变体都可能是母域，不归一就是死行（AVDB 详情页截图坐实：选中的 MissAV_ovo 行内链
// 是母域 720p 变体）。只改播放地址；取播单仍走 Worker + 母域 master。
function playUrlFor(url) {
    var u = unwrapProxiedPlayUrl(url);
    try {
        var uh = new URL(u).hostname.toLowerCase();
        if (uh === "surrit.mrstcdn.store") u = u.replace(/^https:\/\/surrit\.mrstcdn\.store\//i, "https://c-surrit.mrstcdn.store/");
    } catch (e) {}
    var host = "";
    try { host = new URL(u).hostname.toLowerCase(); } catch (e) { host = ""; }
    if (host === "c.surrit.com" || host.endsWith(".c.surrit.com")) {
        return VERCEL_HLS + "/api/m3u8?u=" + encodeURIComponent(u) + "&r=" + encodeURIComponent("https://missav.live/");
    }
    // 其余一律 Vercel（c-surrit / 其他 host 都是这路；missav-hls 当播放地址在手机上播不了，不再出 Worker 播放地址）。
    return VERCEL_HLS + "/api/m3u8?u=" + encodeURIComponent(u) + "&r=" + encodeURIComponent("https://missav.live/");
}

// ---- AVDB 回落：从标题/简介提番号（stream 同款）----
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
// 无码档位：流出/破解/无码/去码/减码 > 有码（与 JAV 聚合同口径）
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
    var lk = unwrapLink(params);
    if (lk) {
        var c2 = codeFromDetailUrl(lk) || subExtractCode(lk);
        if (c2) return c2;
    }
    return "";
}
function codeFromDetailUrl(u) {
    var m = String(u || "").match(/\/cn\/([a-z0-9-]+)/i);
    if (!m) return "";
    return m[1].toLowerCase().replace(/-chinese-subtitle$/, "").replace(/-uncensored-leak$/, "");
}

function isCloudflareChallengeHtml(html) {
    var raw = String(html || "");
    if (!raw) return false;
    if (raw.indexOf("Just a moment...") >= 0) return true;
    if (raw.indexOf("Attention Required") >= 0) return true;
    return false;
}

function isRealHtml(t) {
    if (!t || typeof t !== "string") return false;
    if (isCloudflareChallengeHtml(t)) return false;
    if (t.length < 1000) return false;
    return true;
}

function parseJsonText(t) {
    try { return JSON.parse(typeof t === "string" ? t : JSON.stringify(t || "")); } catch (e) { return null; }
}

async function httpGetText(url, headers, timeout) {
    try {
        var res = await Widget.http.get(url, { headers: headers || HEADERS, timeout: timeout || 25000 });
        var data = res && res.data;
        return typeof data === "string" ? data : (data ? JSON.stringify(data) : "");
    } catch (e) { return ""; }
}

// GitHub 数据文件（现铸失败时的回落快照，10 分钟缓存）。
var _dataCache = null;
var _dataCacheAt = 0;
async function fetchLiveData() {
    var now = Date.now();
    if (_dataCache && now - _dataCacheAt < 10 * 60 * 1000) return _dataCache;
    var t = await httpGetText(DATA_URL, { "User-Agent": UA }, 15000);
    var j = parseJsonText(t);
    if (j && j.lists) { _dataCache = j; _dataCacheAt = now; return j; }
    return _dataCache;
}

// 分类 id -> 数据文件里的 list key（猫源同款映射）。
function listKeyForId(id) {
    var s = String(id || "").toLowerCase();
    if (s.indexOf("uncensored-leak") >= 0) return "uncensored-leak";
    if (s.indexOf("chinese-subtitle") >= 0) return "chinese-subtitle";
    if (s.indexOf("today-hot") >= 0) return "today-hot";
    if (s.indexOf("weekly-hot") >= 0) return "weekly-hot";
    if (s.indexOf("monthly-hot") >= 0) return "monthly-hot";
    var m = s.match(/\/genres\/([^\/\?]+)/);
    if (m) {
        try { return "genre-" + decodeURIComponent(m[1]); } catch (e) { return "genre-" + m[1]; }
    }
    var m2 = s.match(/\/cn\/([^\/\?]+)$/);
    if (m2) {
        var slug = m2[1];
        try { slug = decodeURIComponent(slug); } catch (e) {}
        if (slug && slug !== "release") return "studio-" + slug;
    }
    return "release";
}

function itemsFromJinaList(jlist) {
    var out = [];
    var seen = {};
    for (var i = 0; i < (jlist || []).length; i++) {
        var it = jlist[i] || {};
        var c = String(it.code || "").toLowerCase();
        if (!c || seen[c]) continue;
        seen[c] = 1;
        var detail = it.detail || (HOST + "/cn/" + c);
        out.push({
            id: detail,
            type: "link",
            title: safeTitle(it.title || it.code || c, c),
            coverUrl: it.cover ? (COVER_PROXY + encodeURIComponent(it.cover)) : coverUrlFor(c),
            detailPoster: it.cover ? (COVER_PROXY + encodeURIComponent(it.cover)) : coverUrlFor(c),
            link: detail,
            description: "番号: " + c.toUpperCase(),
            customHeaders: HEADERS
        });
    }
    return out;
}

// 现铸列表：Vercel + jina 现取 .live；失败回落数据文件；再失败直取 .live 解析卡片。
var LIVE_LIST_CACHE = {};
async function fetchLiveList(endpoint, page) {
    var cacheKey = String(endpoint || "") + "|" + page;
    var hit = LIVE_LIST_CACHE[cacheKey];
    if (hit && Date.now() - hit.ts < 180000 && hit.items && hit.items.length) return hit.items;
    var items = await fetchLiveListInner(endpoint, page);
    if (items && items.length) {
        LIVE_LIST_CACHE[cacheKey] = { ts: Date.now(), items: items };
        var keys = Object.keys(LIVE_LIST_CACHE);
        if (keys.length > 60) delete LIVE_LIST_CACHE[keys[0]];
        // 预取下一页（36 条不变）：滑到下一页时直接命中缓存，不再等 jina
        var nextKey = String(endpoint || "") + "|" + (page + 1);
        if (!LIVE_LIST_CACHE[nextKey]) {
            fetchLiveListInner(endpoint, page + 1).then(function (ni) {
                if (ni && ni.length) LIVE_LIST_CACHE[nextKey] = { ts: Date.now(), items: ni };
            }).catch(function () {});
        }
    }
    return items;
}
async function fetchLiveListInner(endpoint, page) {
    var path = "/" + String(endpoint || "").replace(/^\/+/, "");
    // 每滑 36 条（4.0.5）：API 每页只回 12 条，App 第 N 页并行取 API
    // 第 3N-2、3N-1、3N 页合并去重。三腿并行，总耗时取最慢一腿。
    try {
        var apiPages = [page * 3 - 2, page * 3 - 1, page * 3];
        var rs = await Promise.all(apiPages.map(async function (ap) {
            try {
                var t = await httpGetText(LIVE_API + "?p=" + encodeURIComponent(path) + "&page=" + ap, HEADERS, 25000);
                return parseJsonText(t);
            } catch (e) { return null; }
        }));
        var seen = {};
        var merged = [];
        for (var i = 0; i < rs.length; i++) {
            var j = rs[i];
            if (j && Array.isArray(j.list)) {
                for (var k = 0; k < j.list.length; k++) {
                    var it = j.list[k] || {};
                    var c = String(it.code || "").toLowerCase();
                    if (!c || seen[c]) continue;
                    seen[c] = 1;
                    merged.push(it);
                }
            }
        }
        if (merged.length) return itemsFromJinaList(merged);
    } catch (e) {}
    // 女优/发行商/系列在数据文件里没有快照：回落到新作列表就是错内容，直接跳过。
    var isTaxNoData = /\/(actresses?|makers?|series)\//i.test(endpoint);
    var data = isTaxNoData ? null : await fetchLiveData();
    if (data && data.lists) {
        var key = listKeyForId(endpoint);
        var arr = data.lists[key] || data.lists.release || [];
        var perPage = 36;
        var slice = arr.slice((page - 1) * perPage, page * perPage);
        if (slice.length) return itemsFromJinaList(slice.map(function (it) {
            return { code: it.code, title: it.title, detail: it.detail };
        }));
    }
    var html = await httpGetText(HOST + path + (page > 1 ? "?page=" + page : ""), HEADERS, 20000);
    if (isRealHtml(html)) return parseCards(html, HOST);
    return [];
}

// 直取 .live 列表页解析（兜底）：.thumbnail 卡片，封面按番号可预测地址，不吃站方 img。
function parseCards(html, host) {
    var out = [];
    if (!html || isCloudflareChallengeHtml(html)) return out;
    try {
        var $ = Widget.html.load(html);
        var cards = $("div[class*='thumbnail']").toArray();
        for (var i = 0; i < cards.length; i++) {
            var el = $(cards[i]);
            var href = el.find("a").first().attr("href") || el.find(".text-secondary").attr("href") || "";
            var title = cleanText(el.find(".text-secondary").text());
            if (!href || !title) continue;
            var detail = absUrl(href, host);
            var code = codeFromDetailUrl(detail);
            out.push({
                id: detail,
                type: "link",
                title: safeTitle(title, code),
                coverUrl: coverUrlFor(code),
                detailPoster: coverUrlFor(code),
                link: detail,
                description: code ? ("番号: " + code.toUpperCase()) : "",
                customHeaders: HEADERS
            });
        }
    } catch (e) {}
    return out;
}

async function loadRecentUpdates(params) {
    params = params || {};
    return loadList({ endpoint: "dm509/cn/release", page: params.page || 1 });
}

// 全覆盖派发（123AV 3.2.4 同款）：App 点 peoples/genreItems 可能调 loadList 传
// peopleId/genreId（完整 URL 或裸名），也可能把 id 放在 url/link/href/value 任一键下。
// 女优/分类/发行商页本身干净，直接现取该页即是该实体的全部作品。
async function loadList(params) {
    params = params || {};
    var page = Math.max(1, parseInt(params.page, 10) || 1);
    var pid = String(params.peopleId || params.people || params.actor || params.actorId || "").trim();
    var gid = String(params.genreId || params.genre || params.category || "").trim();
    var raw = String(params.url || params.link || params.href || params.value || params.id || "").trim();
    var key = pid || gid || raw;
    if (key) {
        // 3.6.8 的 peoples/genreItems id 就是 cn/actresses/... 这种相对路径（带 cn/），
        // 直接当 endpoint 用；完整 URL 只去 host；裸名才拼 cn/actresses/ 或 cn/genres/。
        var taxPath = "";
        if (/^(cn\/|dm\d+\/)/.test(key)) {
            taxPath = taxPathOf(key);
        } else if (/^https?:\/\//i.test(key)) {
            taxPath = taxPathOf(key);
        } else {
            var isG = !!gid || /^\/?(genres?|tags?|categor(?:y|ies)|makers?|series)\//i.test(key);
            taxPath = "cn/" + (isG ? "genres/" : "actresses/") + encodeURIComponent(key.replace(/^\/?(actresses?|genres?|tags?|categor(?:y|ies)|makers?|series)\//i, ""));
        }
        try {
            var taxList = await fetchLiveList(taxPath, page);
            if (taxList.length) return taxList;
            return [buildStatusItem("empty", "暂无数据", "该演员/分类暂无作品")];
        } catch (e) {
            return [buildStatusItem("err", "加载失败", e && e.message ? e.message : "分类页请求失败")];
        }
    }
    var endpoint = params.endpoint || "dm509/cn/release";
    try {
        var list = await fetchLiveList(endpoint, page);
        if (list.length) return list;
        return [buildStatusItem("empty", "暂无数据", "现铸列表与数据文件都取不到，请稍后重试")];
    } catch (e) {
        return [buildStatusItem("err", "加载失败", e && e.message ? e.message : "分类页请求失败")];
    }
}

async function searchList(params) {
    params = params || {};
    var page = Math.max(1, parseInt(params.page, 10) || 1);
    var keyword = String(params.keyword || "").trim();
    if (!keyword) return loadRecentUpdates({ page: page });
    return searchGlobal({ keyword: keyword, page: page });
}

async function searchGlobal(params) {
    params = params || {};
    var page = Math.max(1, parseInt(params.page, 10) || 1);
    var keyword = String(params.keyword || "").trim();
    if (!keyword) return loadRecentUpdates({ page: page });
    // 先搜数据文件（番号直接命中）。
    var data = await fetchLiveData();
    if (data && data.lists) {
        var q = keyword.toLowerCase();
        var seen = {};
        var hits = [];
        var keys = Object.keys(data.lists);
        for (var ki = 0; ki < keys.length; ki++) {
            var arr = data.lists[keys[ki]] || [];
            for (var i = 0; i < arr.length; i++) {
                var c = String(arr[i].code || "").toLowerCase();
                var t = String(arr[i].title || "").toLowerCase();
                if (!c || seen[c]) continue;
                if (c.indexOf(q) >= 0 || t.indexOf(q) >= 0) {
                    seen[c] = 1;
                    hits.push({ code: c, title: arr[i].title, detail: arr[i].detail });
                }
            }
        }
        if (hits.length) return itemsFromJinaList(hits);
    }
    // 再走 jina 现搜 .live。
    try {
        var t = await httpGetText(LIVE_API + "?p=" + encodeURIComponent("/cn/search/" + keyword) + "&page=" + page, HEADERS, 25000);
        var j = parseJsonText(t);
        if (j && Array.isArray(j.list) && j.list.length) return itemsFromJinaList(j.list);
    } catch (e) {}
    return [buildStatusItem("empty", "没有找到相关视频", "搜“" + keyword + "”暂无结果")];
}

// Dean Edwards packer 解包（详情页 packed JS 用，猫源同款）。
function unpackPacked(src) {
    var m = String(src || "").match(/eval\s*\(\s*function\s*\(\s*p\s*,\s*a\s*,\s*c\s*,\s*k\s*,\s*e\s*,\s*d\s*\)[\s\S]+?\}\s*\(\s*'([\s\S]+?)'\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*'([\s\S]+?)'[\s\S]+?\)/);
    if (!m) return "";
    var p = m[1];
    var a = parseInt(m[2], 10);
    var c = parseInt(m[3], 10);
    var k = m[4].split("|");
    var enc = function (n) { return (n < a ? "" : enc(Math.floor(n / a))) + ((n = n % a) > 35 ? String.fromCharCode(n + 29) : n.toString(36)); };
    for (var i = c - 1; i >= 0; i--) {
        var key = enc(i);
        if (k[i] !== undefined && k[i] !== "") p = p.split(new RegExp("\\b" + key + "\\b", "g")).join(k[i]);
    }
    return p;
}

// 从详情页 packed JS 解出 m3u8 分档（只取分档 video.m3u8，不取 master）。
// 档位两种写法：旧 720p/video.m3u8；新 1280x720/video.m3u8。
function extractTracks(html) {
    var up = unpackPacked(html || "");
    if (!up) return [];
    var urls = up.match(/https?:\/\/[^\s'"<>]+\.m3u8/g) || [];
    var seen = {};
    var out = [];
    var sizeMap = { "1920x1080": "1080p", "1280x720": "720p", "842x480": "480p", "640x360": "360p", "3840x2160": "2160p" };
    for (var i = 0; i < urls.length; i++) {
        var u = urls[i];
        var m = u.match(/\/(1080p|720p|480p|360p|2160p|1920x1080|1280x720|842x480|640x360|3840x2160)\/video\.m3u8$/);
        if (!m) continue;
        var res = sizeMap[m[1]] || m[1];
        if (seen[res]) continue;
        seen[res] = 1;
        out.push({ res: res, url: u });
    }
    var order = { "2160p": 0, "1080p": 1, "720p": 2, "480p": 3, "360p": 4 };
    out.sort(function (a, b) { return (order[a.res] === undefined ? 9 : order[a.res]) - (order[b.res] === undefined ? 9 : order[b.res]); });
    return out;
}

// 详情回落：取 fans 同码详情页（.live 直取被 CF 拦时用；fans 手机 req 能通）。
async function fetchFansDetail(path, code) {
    var paths = [path];
    if (code) {
        var plain = "/cn/" + String(code).toLowerCase();
        if (plain !== path) paths.push(plain);
    }
    for (var i = 0; i < paths.length; i++) {
        var p = paths[i];
        var t = await httpGetText(HOST_FANS + p, HEADERS, 20000);
        if (isRealHtml(t)) return t;
        var t2 = await httpGetText(MISSAV_FETCH + "/?u=" + encodeURIComponent(HOST_FANS + p), HEADERS, 20000);
        if (isRealHtml(t2)) return t2;
    }
    return "";
}

function unwrapLink(v) {
    var depth = 0;
    while (v != null && depth < 6) {
        if (typeof v === "string") return v;
        if (typeof v !== "object") return "";
        if (Array.isArray(v)) { v = v.length ? v[0] : ""; depth++; continue; }
        if (typeof v.link === "string" && v.link) return v.link;
        if (typeof v.videoUrl === "string" && v.videoUrl) return v.videoUrl;
        if (typeof v.id === "string" && v.id) return v.id;
        if (typeof v.url === "string" && v.url) return v.url;
        if (v.item) { v = v.item; depth++; continue; }
        return "";
    }
    return "";
}

// 现解一条详情的播放分档：[{name:"720p", url}]，url 已按 host 包好 Vercel/missav-hls。
async function resolveTracks(detailUrl) {
    var code = codeFromDetailUrl(detailUrl);
    var known = (code && M3U8_MAP[code]) || "";
    if (known) return [{ name: "720p", url: playUrlFor(known) }];
    if (code) {
        var data = await fetchLiveData();
        var m3u8 = data && data.m3u8 ? data.m3u8[code] : "";
        if (m3u8) return [{ name: "720p", url: playUrlFor(m3u8) }];
    }
    var path = detailUrl;
    var hp = detailUrl.indexOf("://");
    if (hp >= 0) {
        var slash = detailUrl.indexOf("/", hp + 3);
        path = slash >= 0 ? detailUrl.slice(slash) : "/";
    }
    var html = await fetchFansDetail(path, code);
    if (!html) {
        var t = await httpGetText(HOST + path, HEADERS, 20000);
        if (isRealHtml(t)) html = t;
    }
    var tracks = extractTracks(html || "");
    var out = [];
    for (var i = 0; i < tracks.length; i++) {
        out.push({ name: tracks[i].res, url: playUrlFor(tracks[i].url) });
    }
    return out;
}

// 详情页元数据（AVDB 样式：团队/演员/分类/发行日期/系列，fans 详情 DOM 现取；取不到只留空，不编造）。
// 团队 = 发行商（makers）+ 系列；点按后走 loadDetail 分类分支，出该发行商/系列的全部作品。
var TAX_ACTRESS_RE = /\/actress(?:es)?\//i;
var TAX_GENRE_RE = /\/(genres?|tags?|categor(?:y|ies)|labels?|makers?|series)\//i;
var TAX_NAV_NAME_RE = /^(genres?|tags?|categor(?:y|ies)|actress(es)?|actors?|stars?|makers?|series|all|全部|分类|演员|标签|女优|题材|片商|系列)$/i;
var TAX_NAV_SLUG_RE = /^(ranking|rank|排行榜|排行|index|all|list|top|hot|new|saved)$/i;

// 分类路径保留 cn/ 前缀（3.6.8 的 peoples/genreItems id 就是 cn/actresses/... 这种相对路径）。
// jina 只认 /cn/...，去掉 cn/ 会报 {"error":"bad p"}，再回落到新作列表，点开就不是对应内容。
function taxPathOf(u) {
    var s = String(u || "").replace(/^https?:\/\/[^/]+\//, "").replace(/^\/+/, "").split("?")[0].replace(/\/$/, "");
    if (!s) return "";
    if (/^(cn\/|dm\d+\/)/.test(s)) return s;
    if (/^(actresses?|genres?|tags?|categor(?:y|ies)|makers?|series)\//i.test(s)) return "cn/" + s;
    return s;
}

function parseDetailMeta(html, detailUrl, code) {
    var meta = { title: "", cover: "", actors: [], genreItems: [], makers: [], releaseDate: "", seriesName: "", html: html || "" };
    if (!html) return meta;
    try {
        var $ = Widget.html.load(html);
        meta.title = cleanText($('meta[property="og:title"]').attr("content") || $("title").text());
        var ogImg = $('meta[property="og:image"]').attr("content") || $('meta[name="twitter:image"]').attr("content") || "";
        meta.cover = fixCover(absUrl(ogImg, HOST_FANS));
        var seenP = {};
        var seenG = {};
        var seenM = {};
        var pushActor = function (name, href) {
            if (!name || seenP[name]) return;
            seenP[name] = 1;
            meta.actors.push({ name: name, avatar: "", link: absUrl(href, HOST_FANS), id: taxPathOf(href) });
        };
        var pushGenre = function (name, href) {
            if (!name || seenG[name]) return;
            seenG[name] = 1;
            meta.genreItems.push({ id: taxPathOf(href), title: name, link: absUrl(href, HOST_FANS) });
        };
        var pushMaker = function (name, href) {
            if (!name || seenM[name]) return;
            seenM[name] = 1;
            var item = { id: taxPathOf(href), title: name, link: absUrl(href, HOST_FANS) };
            meta.makers.push(item);
            pushGenre(name, href);
        };
        $("[class*='text-secondary']").each(function (_, el) {
            var row = $(el);
            var label = cleanText(row.find("span").first().text());
            if (/发行日期/.test(label)) {
                meta.releaseDate = cleanText(row.text().replace(label, ""));
            }
            if (/系列/.test(label)) {
                row.find('a[href*="/series/"]').each(function (_, aEl) {
                    var a = $(aEl);
                    var name = cleanText(a.text());
                    if (name) { meta.seriesName = name; pushGenre(name, a.attr("href") || ""); }
                });
            }
            if (/发行商|片商|制作商|厂商/.test(label)) {
                row.find('a[href*="/makers/"]').each(function (_, aEl) {
                    var a = $(aEl);
                    pushMaker(cleanText(a.text()), a.attr("href") || "");
                });
            }
            if (/女优|演员|出演/.test(label)) {
                row.find('a[href*="/actresses/"], a[href*="actresses"]').each(function (_, aEl) {
                    var a = $(aEl);
                    pushActor(cleanText(a.text()), a.attr("href") || "");
                });
            }
            if (/类型|类别|分类|题材|标籤|标签/.test(label)) {
                row.find('a[href*="/genres/"]').each(function (_, gEl) {
                    var g = $(gEl);
                    pushGenre(cleanText(g.text()), g.attr("href") || "");
                });
            }
        });
        // 全页扫演员链接兜底（有的片女优不在标 label 的行里），排除排行/导航。
        $("a[href*='/actresses/']").each(function (_, aEl) {
            var a = $(aEl);
            var name = cleanText(a.text());
            var href = a.attr("href") || "";
            if (!name || name.length > 40 || TAX_NAV_NAME_RE.test(name)) return;
            if (/排行|排行榜|Ranking/i.test(name)) return;
            var slug = (href.split("/").pop() || "").split("?")[0];
            try { slug = decodeURIComponent(slug); } catch (e) {}
            if (TAX_NAV_SLUG_RE.test(slug)) return;
            pushActor(name, href);
        });
    } catch (e) {}
    return meta;
}

// 相似作品：详情页底部的 .thumbnail 卡片（排除本片），封面按番号可预测地址。
function extractRelatedItems(html, currentLink) {
    var out = [];
    if (!html) return out;
    var currentCode = codeFromDetailUrl(currentLink);
    var seen = {};
    seen[currentCode] = 1;
    try {
        var $ = Widget.html.load(html);
        var cards = $("div[class*='thumbnail']").toArray();
        for (var i = 0; i < cards.length; i++) {
            var el = $(cards[i]);
            var href = el.find("a").first().attr("href") || el.find(".text-secondary").attr("href") || "";
            if (!href) continue;
            var detail = absUrl(href, HOST_FANS);
            var code = codeFromDetailUrl(detail);
            if (!code || seen[code]) continue;
            seen[code] = 1;
            var title = cleanText(el.find(".text-secondary").text());
            out.push({
                id: detail,
                type: "link",
                title: safeTitle(title || code.toUpperCase(), code),
                coverUrl: coverUrlFor(code),
                detailPoster: coverUrlFor(code),
                posterPath: coverUrlFor(code),
                backdropPath: coverUrlFor(code),
                image: coverUrlFor(code),
                link: detail,
                description: "番号: " + code.toUpperCase(),
                customHeaders: HEADERS
            });
        }
    } catch (e) {}
    return out;
}

// 主清单回落：packed 里没有分档时，从详情页找 surrit UUID 拼主清单，现解析 variant 分档。
async function tracksFromMaster(html, detailUrl) {
    var out = [];
    var text = String(html || "");
    var m = text.match(/https?:\/\/(?:surrit|c-surrit|c\.surrit)\.[^\/\s"'<>]+\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i);
    var uuid = m ? m[1] : "";
    if (!uuid) {
        var m2 = text.match(/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i);
        uuid = m2 ? m2[1] : "";
    }
    if (!uuid) return out;
    var master = "https://surrit.mrstcdn.store/" + uuid + "/playlist.m3u8";
    // 取播单仍走 missav-hls Worker：Vercel 取 surrit.mrstcdn.store 直接 403，只有 Worker 能取（手机跟 302 拿内容）。
    var body = await httpGetText(MISSAV_HLS + "/m3u8?u=" + encodeURIComponent(master), {}, 15000);
    if (!body || body.indexOf("#EXTM3U") < 0) return out;
    var lines = body.split(/\r?\n/);
    var seen = {};
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (line.indexOf("#EXT-X-STREAM-INF") !== 0) continue;
        var next = (lines[i + 1] || "").trim();
        if (!next || next.charAt(0) === "#") continue;
        var hm = line.match(/RESOLUTION=\d+x(\d+)/i);
        var h = hm ? parseInt(hm[1], 10) : 0;
        var name = h >= 2160 ? "2160p" : h >= 1080 ? "1080p" : h >= 720 ? "720p" : h >= 480 ? "480p" : h >= 360 ? "360p" : "";
        if (!name || seen[name]) continue;
        seen[name] = 1;
        var abs = next;
        if (!/^https?:\/\//i.test(abs)) abs = "https://surrit.mrstcdn.store/" + uuid + "/" + next.replace(/^\/+/, "");
        out.push({ name: name, url: playUrlFor(abs) });
    }
    var order = { "2160p": 0, "1080p": 1, "720p": 2, "480p": 3, "360p": 4 };
    out.sort(function (a, b) { return (order[a.name] === undefined ? 9 : order[a.name]) - (order[b.name] === undefined ? 9 : order[b.name]); });
    return out;
}

// 取详情页 HTML 一次（fans 直连 + Worker 回落，再回落 .live），供解析与现解共用。
async function fetchDetailHtml(detailUrl, code) {
    var path = detailUrl;
    var hp = detailUrl.indexOf("://");
    if (hp >= 0) {
        var slash = detailUrl.indexOf("/", hp + 3);
        path = slash >= 0 ? detailUrl.slice(slash) : "/";
    }
    var html = await fetchFansDetail(path, code);
    if (html) return html;
    var t = await httpGetText(HOST + path, HEADERS, 20000);
    if (isRealHtml(t)) return t;
    return "";
}

async function loadDetail(link) {
    try {
        link = unwrapLink(link);
        if (!link) return { id: "err", type: "url", title: "解析失败", description: "链接为空", link: "" };
        // 裸名兜底：App 点演员/分类可能只传名字，不带 URL。
        if (!/^https?:\/\//i.test(link) && link.indexOf("/") < 0 && !/^[a-z]{2,12}-\d/i.test(link)) {
            var bareName = link;
            var bareWorks = await loadList({ peopleId: bareName, page: 1 });
            if (Array.isArray(bareWorks) && bareWorks.some(function (w) { return w && w.id !== "err" && w.id !== "empty"; })) {
                var realBare = bareWorks.filter(function (w) { return w && w.id !== "err" && w.id !== "empty"; });
                return { id: link, type: "detail", mediaType: "movie", title: bareName, link: link, description: "演员 · 共 " + realBare.length + " 部作品", videoUrl: "", childItems: [], relatedItems: realBare };
            }
            var bareWorksG = await loadList({ genreId: bareName, page: 1 });
            if (Array.isArray(bareWorksG) && bareWorksG.some(function (w) { return w && w.id !== "err" && w.id !== "empty"; })) {
                var realBareG = bareWorksG.filter(function (w) { return w && w.id !== "err" && w.id !== "empty"; });
                return { id: link, type: "detail", mediaType: "movie", title: bareName, link: link, description: "分类 · 共 " + realBareG.length + " 部作品", videoUrl: "", childItems: [], relatedItems: realBareG };
            }
        }
        var detailUrl = absUrl(link);
        var code = codeFromDetailUrl(detailUrl);
        // AVDB 样式：点按演员/分类/发行商/系列 → 打开该实体的全部影片。
        if (TAX_ACTRESS_RE.test(detailUrl) || TAX_GENRE_RE.test(detailUrl)) {
            var taxPath = taxPathOf(detailUrl);
            var works = await fetchLiveList(taxPath, 1);
            var realWorks = works.filter(function (w) { return w && w.id !== "err" && w.id !== "empty"; });
            var isActress = TAX_ACTRESS_RE.test(detailUrl);
            var slug = "";
            try { slug = decodeURIComponent((taxPath.split("/").pop() || "").split("?")[0]); } catch (e) { slug = taxPath.split("/").pop() || ""; }
            return {
                id: detailUrl,
                type: "detail",
                mediaType: "movie",
                title: slug || (isActress ? "演员" : "分类"),
                link: detailUrl,
                description: (isActress ? "演员" : "分类") + " · 共 " + realWorks.length + " 部作品",
                videoUrl: "",
                childItems: [],
                relatedItems: realWorks.length ? realWorks : works
            };
        }
        var tracks = [];
        var known = (code && M3U8_MAP[code]) || "";
        if (known) {
            tracks = [{ name: "720p", url: playUrlFor(known) }];
        } else if (code) {
            var data = await fetchLiveData();
            var m3u8 = data && data.m3u8 ? data.m3u8[code] : "";
            if (m3u8) tracks = [{ name: "720p", url: playUrlFor(m3u8) }];
        }
        var html = await fetchDetailHtml(detailUrl, code);
        if (!tracks.length) {
            var found = extractTracks(html || "");
            for (var fi = 0; fi < found.length; fi++) {
                tracks.push({ name: found[fi].res, url: playUrlFor(found[fi].url) });
            }
        }
        if (!tracks.length) {
            try { tracks = await tracksFromMaster(html || "", detailUrl); } catch (e) {}
        }
        if (!tracks.length) return { id: detailUrl, type: "url", title: "解析失败", description: "详情页已打开，但没有找到可播放地址", link: detailUrl };
        var meta = parseDetailMeta(html, detailUrl, code);
        var title = safeTitle(meta.title, code) || (code ? code.toUpperCase() : "MissAV");
        var poster = meta.cover || coverUrlFor(code);
        // 剧照 + 预告（JavTrailers，DMM/MGStage 图库；没有就只留封面，不编造）。
        var dvdId = "";
        try { dvdId = extractDvdIdFromMissAv(Widget.html.load(html || ""), detailUrl); } catch (e) {}
        var jtMeta = dvdId ? await fetchJavTrailersMeta(dvdId) : { backdropPath: "", backdropPaths: [] };
        var trailerUrl = await buildJavTrailersUrl(title);
        var trailers = [];
        if (trailerUrl) {
            var trailerCover = buildTrailerCoverUrl(title) || poster;
            trailers.push({ coverUrl: trailerCover, posterPath: trailerCover, backdropPath: trailerCover, image: trailerCover, thumbnail: trailerCover, url: trailerUrl });
        }
        var backdropPaths = [];
        if (jtMeta.backdropPath) backdropPaths.push(jtMeta.backdropPath);
        if (jtMeta.backdropPaths && jtMeta.backdropPaths.length) backdropPaths = backdropPaths.concat(jtMeta.backdropPaths);
        // 相似作品：详情页 DOM 卡片；没有就用第一个分类/发行商的列表顶上。
        var relatedItems = extractRelatedItems(html, detailUrl);
        if (!relatedItems.length) {
            var fb = (meta.genreItems[0] && meta.genreItems[0].link) || (meta.makers[0] && meta.makers[0].link) || "";
            if (fb) {
                try {
                    var fbList = await fetchLiveList(taxPathOf(fb), 1);
                    relatedItems = fbList.filter(function (w) { return codeFromDetailUrl(w.id) !== code; }).slice(0, 12);
                } catch (e) {}
            }
        }
        var resEps = [];
        var resSEps = [];
        var resItems = [];
        for (var vi = 0; vi < tracks.length; vi++) {
            var rr = tracks[vi];
            var grade = rr.name.toUpperCase();
            var resName = (code ? code.toUpperCase() : "MISSAV") + " - " + grade;
            resEps.push({ name: resName, link: rr.url });
            resSEps.push({ title: grade, videoUrl: rr.url, episodeNumber: vi + 1 });
            resItems.push({ id: rr.url, type: "url", title: resName, name: grade, mediaType: "movie", seasonNumber: 1, episodeNumber: vi + 1, videoUrl: rr.url, link: rr.url, posterPath: poster, coverUrl: poster, playerType: "system" });
        }
        var descParts = [];
        if (code) descParts.push("番号: " + code.toUpperCase());
        if (meta.releaseDate) descParts.push("发行日期: " + meta.releaseDate);
        if (meta.makers.length) descParts.push("发行商: " + meta.makers.map(function (m) { return m.title; }).join("、"));
        if (meta.seriesName) descParts.push("系列: " + meta.seriesName);
        var item = {
            id: detailUrl,
            type: "detail",
            title: title,
            link: detailUrl,
            description: descParts.join(" | "),
            videoUrl: tracks[0].url,
            actors: meta.actors,
            mediaType: "movie",
            playerType: "system",
            coverUrl: poster,
            posterPath: poster,
            detailPoster: poster,
            backdropPath: jtMeta.backdropPath || poster,
            image: jtMeta.backdropPath || poster,
            backdropPaths: backdropPaths,
            trailers: trailers,
            relatedItems: relatedItems,
            customHeaders: { "User-Agent": UA, "Referer": HOST + "/", "Origin": HOST }
        };
        if (meta.actors.length) item.peoples = meta.actors.map(function (a) { return { id: a.id || a.link, title: a.name, name: a.name, link: a.link, role: "演员", avatar: a.avatar || "" }; });
        if (meta.genreItems.length) item.genreItems = meta.genreItems;
        if (meta.makers.length) item.makers = meta.makers;
        if (resSEps.length) {
            item.episodes = resEps;
            item.seasons = [{ seasonNumber: 1, title: "正片", name: "正片", episodes: resSEps }];
            item.episodeItems = resItems;
            item.childItems = resItems;
        }
        return item;
    } catch (e) {
        return { id: String(unwrapLink(link) || "err"), type: "url", title: "请求错误", description: e && e.message ? e.message : "详情页请求失败", link: String(unwrapLink(link) || "") };
    }
}

// 现成播放地址：原始 m3u8 直链，或已包过 Vercel / missav-hls 代理的地址（.m3u8 藏在编码后的 u 参数里）。
function isReadyPlayUrl(s) {
    if (typeof s !== "string" || !s) return false;
    if (isProxiedPlayUrl(s)) return true;
    return /\.m3u8/i.test(s);
}
// 自家流判定：已包代理（Vercel / missav-hls）或 surrit 系 host。AVDB 等外来条目
// 自带的 m3u8 不是 MissAV 的流，拿 Vercel 包了也播不了（4.0.6 在 AVDB 里
// “有行播不出”就是它：外来 m3u8 被当现成播放地址直出）。
function isOwnPlayUrl(u) {
    var s = String(u || "");
    if (isProxiedPlayUrl(s)) return true;
    try {
        var h = new URL(s).hostname.toLowerCase();
        return h === "surrit.mrstcdn.store" || h === "c-surrit.mrstcdn.store" || h === "c.surrit.com" || h.endsWith(".c.surrit.com") || h.endsWith(".mrstcdn.store");
    } catch (e) { return false; }
}

// 猫源式 id 拆包：档位名$详情地址@@播放地址 —— @@ 后就是现成播放地址，离线直出，不重解；
// 旧格式 详情地址@@档位名（@@ 后不是地址）则取 @@ 前的详情地址走重解。
function splitPlayId(raw) {
    var s = String(raw || "");
    var at = s.indexOf("@@");
    if (at >= 0) {
        var after = s.slice(at + 2);
        if (/^https?:\/\//i.test(after) || /\.m3u8/i.test(after)) return after;
        return s.slice(0, at);
    }
    if (s.indexOf("$") >= 0) {
        var last = s.split("$").pop();
        if (/^https?:\/\//i.test(last) || /\.m3u8/i.test(last)) return last;
    }
    return s;
}

function playHeaders() {
    return { "User-Agent": UA, "Referer": HOST + "/", "Origin": HOST };
}

// 播放源解析（123AV 3.2.4 骨架）：现成播放地址离线直出；否则 loadDetail 重解取分集地址。
async function loadResource(params) {
    var raw = unwrapLink(params);
    if (!raw && params && typeof params === "object") raw = String(params.videoUrl || params.url || params.id || "");
    if (raw) {
        raw = splitPlayId(raw);
        if (raw && isReadyPlayUrl(raw)) {
            if (isOwnPlayUrl(raw)) {
                return [{ name: "播放", url: playUrlFor(raw), playerType: "system", customHeaders: playHeaders() }];
            }
            // 外来 m3u8（AVDB 自带流）：不直出、也不当详情页解，落到下面 AVDB 回落现搜现解。
        } else if (raw) {
            try {
                var d = await loadDetail(raw);
                var items = (d && d.episodeItems) || [];
                var out = [];
                for (var i = 0; i < items.length; i++) {
                    if (items[i].videoUrl) out.push({ name: items[i].name || items[i].title || "播放", url: playUrlFor(items[i].videoUrl), playerType: "system", customHeaders: playHeaders() });
                }
                if (out.length) return out;
            } catch (e) {}
        }
    }
    // AVDB 回落（4.0.6）：链接不是自家详情页时，提番号现搜现解，无码优先。
    // 自家入口（自家链接）走上面原逻辑，不受影响。
    try {
        var code = codeFromParams(params);
        if (!code) return [];
        var hits = await searchList({ keyword: code, page: 1 });
        var target = null;
        var normCode = code.toLowerCase().replace(/[-_]/g, "");
        for (var h = 0; h < (hits || []).length; h++) {
            var it = hits[h] || {};
            if (it.id === "err" || it.id === "empty" || it.id === "tip") continue;
            var lk = String(it.link || it.id || "");
            var tt = String(it.title || "") + " " + lk;
            var cc = (codeFromDetailUrl(lk) || subExtractCode(tt) || "").toLowerCase().replace(/[-_]/g, "");
            if (cc && cc === normCode) { target = lk; break; }
            if (!target && tt.toLowerCase().indexOf(code.toLowerCase()) >= 0) target = lk;
        }
        if (!target) return [];
        var dd = await loadDetail(target);
        var eps = (dd && dd.episodeItems) || [];
        var rows = [];
        for (var j = 0; j < eps.length; j++) {
            if (eps[j].videoUrl) rows.push({ name: eps[j].name || eps[j].title || "播放", url: playUrlFor(eps[j].videoUrl), playerType: "system", customHeaders: playHeaders() });
        }
        rows.sort(function (a, b) { return avdbTierOf(b.name) - avdbTierOf(a.name); });
        return rows;
    } catch (e) {
        return [];
    }
}

// ---------- JavTrailers 剧照/预告（自 3.6.8 同款栈移植，未改逻辑）----------
// 详情页剧照：MissAV 详情页本身没有剧照，剧照走 JavTrailers（DMM/MGStage 图库）。
// 预告：buildJavTrailersUrl(title) 取 javtrailers 预告 m3u8/mp4。
function normalizeText(v) { return cleanText(v); }

const JAVTRAILERS_URL_CACHE = {};
const JAVTRAILERS_URL_PROMISE_CACHE = {};
const JAVTRAILERS_FETCH_TIMEOUT_MS = 1200;
const JAVTRAILERS_MGSTAGE_PREFIXES = new Set(["ABF", "ABW", "JUFE", "MAAN", "PPT", "SIRO", "LUXU", "GANA", "ABP", "CHN"]);

function parseJavCodeParts(title) {
    const raw = String(title || "").toUpperCase();
    const match = raw.match(/\b([A-Z0-9]+)-?(\d{2,5})\b/);
    if (!match) return null;
    const prefix = match[1];
    const prefixLower = prefix.toLowerCase();
    const number5 = match[2].padStart(5, "0");
    const numericContentPrefixMap = {
        WSA: "2",
        // FALENO 厂牌系列：Content ID 带数字前缀 1
        FSDSS: "1", FCDSS: "1", FNS: "1", FTHTD: "1",
        FALENO: "1", FGAN: "1", FSNF: "1", FLAV: "1",
        // MGStage/Prestige 系：Content ID 带数字前缀 118
        ABP: "118", CHN: "118",
        // SOD Create 系：Content ID 带数字前缀 1
        STARS: "1", STAR: "1", START: "1",
        // SOD Create 其他系列
        SODS: "1",
        // REbecca 系：Content ID 带前缀 h_346
        REBD: "h_346", REBDB: "h_346", GSHRB: "h_346"
    };
    const numericContentPrefix = numericContentPrefixMap[prefix] || "";
    return {
        prefix,
        prefixLower,
        number: match[2],
        number3: match[2].padStart(3, "0"),
        number5,
        code: `${numericContentPrefix}${prefixLower}${number5}`,
        plainCode: `${prefixLower}${number5}`
    };
}

function buildJavTrailersFallbackUrl(title) {
    const parts = parseJavCodeParts(title);
    if (!parts) return "";
    const first = parts.code[0];
    const folder = parts.code.slice(0, 3);
    return `https://media.javtrailers.com/hlsvideo/freepv/${first}/${folder}/${parts.code}/playlist.m3u8`;
}

function isJavTrailersMgstageTitle(title) {
    const parts = parseJavCodeParts(title);
    return !!parts && JAVTRAILERS_MGSTAGE_PREFIXES.has(parts.prefix);
}

function shouldFetchJavTrailersPage(title) {
    const parts = parseJavCodeParts(title);
    if (!parts) return false;
    return isJavTrailersMgstageTitle(title) || parts.prefix.includes("VR");
}

function buildJavTrailersPageIds(title) {
    const parts = parseJavCodeParts(title);
    if (!parts) return [];

    const ids = [];
    if (JAVTRAILERS_MGSTAGE_PREFIXES.has(parts.prefix)) {
        ids.push(`118${parts.prefixLower}${parts.number5}`);
    }
    ids.push(parts.code);

    return ids.filter((id, index, arr) => id && arr.indexOf(id) === index);
}

function extractJavTrailersMediaUrl(html) {
    if (!html || isCloudflareChallengeHtml(html)) return "";
    const source = String(html);
    const mediaMatches = source.match(/https:\/\/media\.javtrailers\.com\/[^"'\\\s<]+?(?:\.m3u8|\.mp4)/g);
    if (mediaMatches && mediaMatches.length > 0) return mediaMatches[0];
    const mgstageMatches = source.match(/https:\/\/sample\.mgstage\.com\/[^"'\\\s<]+?\.mp4/g);
    if (mgstageMatches && mgstageMatches.length > 0) return mgstageMatches[0];
    const dmmMatches = source.match(/https:\/\/cc3001\.dmm\.co\.jp\/[^"'\\\s<]+?(?:\.m3u8|\.mp4)/g);
    return dmmMatches && dmmMatches.length > 0 ? dmmMatches[0] : "";
}

function fetchJavTrailersPageUrl(pageId) {
    return Widget.http.get(`https://javtrailers.com/video/${pageId}`, { headers: HEADERS })
        .then((res) => extractJavTrailersMediaUrl(res.data))
        .catch(() => "");
}

async function buildJavTrailersUrl(title) {
    const parts = parseJavCodeParts(title);
    if (!parts) return "";
    if (Object.prototype.hasOwnProperty.call(JAVTRAILERS_URL_CACHE, parts.code)) return JAVTRAILERS_URL_CACHE[parts.code];

    const fallbackUrl = buildJavTrailersFallbackUrl(title);
    const isMgstage = isJavTrailersMgstageTitle(title);
    if (!shouldFetchJavTrailersPage(title)) {
        JAVTRAILERS_URL_CACHE[parts.code] = fallbackUrl;
        return fallbackUrl;
    }

    if (!JAVTRAILERS_URL_PROMISE_CACHE[parts.code]) {
        const pageIds = buildJavTrailersPageIds(title);
        JAVTRAILERS_URL_PROMISE_CACHE[parts.code] = Promise.all(pageIds.map((pageId) => fetchJavTrailersPageUrl(pageId)))
            .then((urls) => urls.find(Boolean) || (isMgstage ? "" : fallbackUrl))
            .then((url) => {
                if (url || !isMgstage) JAVTRAILERS_URL_CACHE[parts.code] = url;
                return url;
            });
    }

    try {
        if (isMgstage) return await JAVTRAILERS_URL_PROMISE_CACHE[parts.code];
        return await Promise.race([
            JAVTRAILERS_URL_PROMISE_CACHE[parts.code],
            new Promise((resolve) => setTimeout(() => resolve(fallbackUrl), JAVTRAILERS_FETCH_TIMEOUT_MS))
        ]);
    } catch (e) {
        return isMgstage ? "" : fallbackUrl;
    }
}

function buildTrailerCoverUrl(title) {
    const parts = parseJavCodeParts(title);
    if (!parts) return "";

    const mgstageCoverPrefixes = new Set(["ABF", "ABW", "JUFE", "SQTE"]);
    if (mgstageCoverPrefixes.has(parts.prefix)) {
        return `https://image.mgstage.com/images/prestige/${parts.prefixLower}/${parts.number3}/pb_e_${parts.prefixLower}-${parts.number3}.jpg`;
    }

    return `https://pics.dmm.co.jp/digital/video/${parts.code}/${parts.code}pl.jpg`;
}

function extractVideoId(href) {
    if (!href) return "";
    const cleanHref = href.split('#')[0].split('?')[0];
    const slug = cleanHref.split('/').pop() || "";
    return slug.replace(/-(uncensored-leak|chinese-subtitle)$/, "").toUpperCase();
}


const JAVTRAILERS_GALLERY_BASE_URL = "https://javtrailers.com";

const JAVTRAILERS_GALLERY_HEADERS = {
    "User-Agent": HEADERS["User-Agent"],
    "Accept": HEADERS["Accept"],
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Referer": "https://javtrailers.com/",
    "Connection": "keep-alive"
};

function resolveJavTrailersUrl(path) {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `${JAVTRAILERS_GALLERY_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function cleanDvdId(raw) {
    return normalizeText(raw)
        .replace(/-UNCENSORED-LEAK$/i, "")
        .replace(/-CHINESE-SUBTITLE$/i, "")
        .replace(/_UNCENSORED_LEAK$/i, "")
        .replace(/_CHINESE_SUBTITLE$/i, "")
        .replace(/\s+/g, "")
        .trim();
}

function extractDvdIdFromMissAv($, link) {
    let dvdId = "";
    const labels = ["番号", "品番", "DVD ID"].map(l => normalizeText(l).replace(/[：:]/g, "").trim());
    $('.text-secondary').each((_, el) => {
        if (dvdId) return;
        const $row = $(el);
        const label = normalizeText($row.find('span').first().text()).replace(/[：:]/g, "").trim();
        if (labels.includes(label)) {
            const text = normalizeText($row.find("span.font-medium").first().text());
            if (text) dvdId = text;
        }
    });
    if (!dvdId) {
        const slug = String(link || "").split("?")[0].split("/").filter(Boolean).pop() || "";
        dvdId = slug;
    }
    return cleanDvdId(dvdId);
}

function normalizeDvdIdForSearch(dvdId) {
    const clean = cleanDvdId(dvdId).toUpperCase();
    const m = clean.match(/^([A-Z]+)[-_ ]*0*(\d+)$/);
    if (m) return `${m[1].toLowerCase()}-${parseInt(m[2], 10)}`;
    return clean.replace(/_/g, "-").replace(/\s+/g, "-").toLowerCase();
}

function normalizeDvdIdForCompare(dvdId) {
    const clean = cleanDvdId(dvdId).toUpperCase();
    const m = clean.match(/([A-Z]+)[-_ ]*0*(\d+)/);
    if (m) return `${m[1]}${parseInt(m[2], 10)}`;
    return clean.replace(/[^A-Z0-9]/g, "");
}

function buildDmmContentIdFromDvdId(dvdId) {
    const clean = cleanDvdId(dvdId).toLowerCase();
    const m = clean.match(/^([a-z]+)[-_ ]*0*(\d+)$/i);
    if (!m) return clean.replace(/[^a-z0-9]/gi, "");
    const prefix = m[1].toLowerCase();
    const number = String(parseInt(m[2], 10)).padStart(5, "0");
    return `${prefix}${number}`;
}

function buildDmmGallery(contentId, count = 10) {
    const id = String(contentId || "").toLowerCase().trim();
    if (!id) return [];
    const results = [];
    for (let i = 1; i <= count; i++) {
        results.push(`https://pics.dmm.co.jp/digital/video/${id}/${id}jp-${i}.jpg`);
    }
    return results;
}

function buildMgstageGalleryFromDvdId(dvdId, count = 10) {
    const clean = cleanDvdId(dvdId).toLowerCase();
    const m = clean.match(/^([a-z]+)[-_ ]*0*(\d+)$/i);
    if (!m) return [];
    const prefix = m[1].toLowerCase();
    const number = String(parseInt(m[2], 10));
    const dvdDash = `${prefix}-${number}`;
    const results = [];
    for (let i = 1; i <= count; i++) {
        results.push(`https://image.mgstage.com/images/prestige/${prefix}/${number}/cap_e_${i}_${dvdDash}.jpg`);
    }
    return results;
}

function buildMgstageGalleryFromHtmlOrDvdId(html, dvdId, count = 10) {
    const raw = String(html || "")
        .replace(/\\\//g, "/")
        .replace(/&amp;/g, "&")
        .replace(/\\u002F/g, "/");
    const urls = [];
    const seen = new Set();
    const pushUrl = (url) => {
        const clean = normalizeImageUrl(url);
        if (!clean || seen.has(clean)) return;
        seen.add(clean);
        urls.push(clean);
    };
    const coverMatch = raw.match(/https?:\/\/image\.mgstage\.com\/images\/([^"'\\\s<>]+?)\/([a-z]+)\/(\d+)\/pf_o\d+_([a-z]+-\d+)\.(?:jpg|jpeg|webp|png)/i);
    if (coverMatch) {
        const maker = coverMatch[1];
        const prefix = coverMatch[2].toLowerCase();
        const number = coverMatch[3];
        const dvdDash = coverMatch[4].toLowerCase();
        for (let i = 1; i <= count; i++) {
            pushUrl(`https://image.mgstage.com/images/${maker}/${prefix}/${number}/cap_e_${i}_${dvdDash}.jpg`);
        }
        return urls;
    }
    return buildMgstageGalleryFromDvdId(dvdId, count);
}

function extractCompareIdsFromText(text) {
    const raw = String(text || "");
    const ids = [];
    const seen = new Set();
    const patterns = [
        /([a-z]{2,12})[-_\s\/]*0*(\d{2,6})/gi,
        /(\d+)([a-z]{2,12})0*(\d{2,6})/gi
    ];
    patterns.forEach((pattern) => {
        let match;
        while ((match = pattern.exec(raw)) !== null) {
            let prefix = "", num = "";
            if (match.length === 3) { prefix = match[1]; num = match[2]; }
            else if (match.length === 4) { prefix = match[2]; num = match[3]; }
            if (!prefix || !num) continue;
            const id = `${prefix.toUpperCase()}${parseInt(num, 10)}`;
            if (!seen.has(id)) { seen.add(id); ids.push(id); }
        }
    });
    return ids;
}

function imageUrlMatchesDvd(url, dvdId, contentId) {
    const target = normalizeDvdIdForCompare(dvdId);
    const contentCompare = normalizeDvdIdForCompare(contentId);
    const candidates = extractCompareIdsFromText(url);
    if (!target && !contentCompare) return true;
    return candidates.some((candidate) => {
        return (
            candidate === target ||
            candidate === contentCompare ||
            target.includes(candidate) ||
            candidate.includes(target) ||
            contentCompare.includes(candidate) ||
            candidate.includes(contentCompare)
        );
    });
}

function normalizeImageUrl(url) {
    if (!url) return "";
    let clean = String(url)
        .replace(/\\\//g, "/")
        .replace(/&amp;/g, "&")
        .trim();
    if (!clean || clean.startsWith("data:")) return "";
    if (clean.startsWith("//")) clean = `https:${clean}`;
    return resolveJavTrailersUrl(clean);
}

function sortGalleryUrls(urls) {
    return urls.sort((a, b) => {
        const getIndex = (url) => {
            const patterns = [
                /jp-(\d+)\./i,
                /cap_e_(\d+)_/i,
                /cap_e_(\d+)\./i,
                /cap_(\d+)_/i,
                /-(\d+)\.(?:jpg|jpeg|webp|png)/i
            ];
            for (const pattern of patterns) {
                const m = url.match(pattern);
                if (m && m[1]) return parseInt(m[1], 10);
            }
            return 9999;
        };
        return getIndex(a) - getIndex(b);
    });
}

function extractGalleryImagesFromSwiper($, dvdId, contentId) {
    const urls = [];
    const seen = new Set();
    const pushUrl = (url) => {
        const clean = normalizeImageUrl(url);
        if (!clean || seen.has(clean)) return;
        if (!imageUrlMatchesDvd(clean, dvdId, contentId)) return;
        seen.add(clean);
        urls.push(clean);
    };
    $(".swiper-wrapper .swiper-slide.image-container img, .swiper-wrapper .swiper-slide img").each((_, el) => {
        const $img = $(el);
        pushUrl($img.attr("src") || "");
        pushUrl($img.attr("data-src") || "");
        pushUrl($img.attr("data-original") || "");
        pushUrl($img.attr("data-lazy") || "");
    });
    return sortGalleryUrls(urls);
}

function extractGalleryImagesFromRawHtml(html, dvdId, contentId) {
    const normalized = String(html || "")
        .replace(/\\\//g, "/")
        .replace(/&amp;/g, "&")
        .replace(/\\u002F/g, "/");
    const urls = [];
    const seen = new Set();
    const pushUrl = (url) => {
        const clean = normalizeImageUrl(url);
        if (!clean || seen.has(clean)) return;
        if (!imageUrlMatchesDvd(clean, dvdId, contentId)) return;
        seen.add(clean);
        urls.push(clean);
    };
    const patterns = [
        /https?:\/\/pics\.dmm\.co\.jp\/digital\/video\/[^"'\\\s<>]+?\/[^"'\\\s<>]+?jp-\d+\.(?:jpg|jpeg|webp|png)/gi,
        /https?:\/\/image\.mgstage\.com\/images\/[^"'\\\s<>]+?\/cap_e_\d+_[^"'\\\s<>]+?\.(?:jpg|jpeg|webp|png)/gi,
        /https?:\/\/image\.mgstage\.com\/images\/[^"'\\\s<>]+?\/pf_o\d+_[^"'\\\s<>]+?\.(?:jpg|jpeg|webp|png)/gi,
        /src=["']([^"']*cap_e_\d+_[^"']+\.(?:jpg|jpeg|webp|png))["']/gi,
        /src=["']([^"']*pf_o\d+_[^"']+\.(?:jpg|jpeg|webp|png))["']/gi,
        /src=["']([^"']*jp-\d+\.(?:jpg|jpeg|webp|png))["']/gi
    ];
    patterns.forEach((pattern) => {
        let match;
        while ((match = pattern.exec(normalized)) !== null) {
            pushUrl(match[1] || match[0]);
        }
    });
    return sortGalleryUrls(urls);
}

function isMgstageCoverOnlyImage(url) {
    return /image\.mgstage\.com\/images\/.+?\/pf_o\d+_/i.test(String(url || ""));
}

function isLikelyDmmContentId(contentId) {
    const id = String(contentId || "").toLowerCase().trim();
    return /^(?:\d+)?[a-z]+0\d{4,5}$/i.test(id);
}

function isDmmSourceHtml(html) {
    const raw = String(html || "").toLowerCase();
    return raw.includes("pics.dmm.co.jp") || raw.includes("al.fanza.co.jp") || raw.includes("fanza");
}

function isMgstageSourceHtml(html) {
    const raw = String(html || "").toLowerCase();
    return raw.includes("image.mgstage.com") || raw.includes("mgstage.nihonjav.com") || raw.includes("mgstage");
}

function extractDmmGalleryFromHtml(html, contentId, dvdId) {
    const $ = Widget.html.load(html);
    const swiperImages = extractGalleryImagesFromSwiper($, dvdId, contentId);
    if (swiperImages.length) return swiperImages;
    const rawImages = extractGalleryImagesFromRawHtml(html, dvdId, contentId);
    const isMgstage = isMgstageSourceHtml(html);
    const rawHasRealGallery = rawImages.some((url) => {
        if (isMgstageCoverOnlyImage(url)) return false;
        return /cap_e_\d+_/i.test(url) || /jp-\d+\./i.test(url);
    });
    if (rawImages.length && (!isMgstage || rawHasRealGallery)) return rawImages;
    const finalId = String(contentId || "").toLowerCase().trim();
    if (isDmmSourceHtml(html) && isLikelyDmmContentId(finalId)) return buildDmmGallery(finalId, 10);
    if (isMgstage) return buildMgstageGalleryFromHtmlOrDvdId(html, dvdId, 10);
    return [];
}

function buildDmmBackdropFromContentId(contentId) {
    const id = String(contentId || "").toLowerCase().trim();
    if (!id) return "";
    return `https://pics.dmm.co.jp/digital/video/${id}/${id}pl.jpg`;
}

function buildMgstageBackdropFromDvdId(dvdId, maker = "prestige") {
    const clean = cleanDvdId(dvdId).toLowerCase();
    const m = clean.match(/^([a-z]+)[-_ ]*0*(\d+)$/i);
    if (!m) return "";
    const prefix = m[1].toLowerCase();
    const number = String(parseInt(m[2], 10));
    const dvdDash = `${prefix}-${number}`;
    return `https://image.mgstage.com/images/${maker}/${prefix}/${number}/pb_e_${dvdDash}.jpg`;
}

function extractJavTrailersBackdropPath($, html, contentId, dvdId) {
    const raw = String(html || "")
        .replace(/\\\//g, "/")
        .replace(/&amp;/g, "&")
        .replace(/\\u002F/g, "/");
    const mgstagePbMatch = raw.match(/https?:\/\/image\.mgstage\.com\/images\/[^"'\\\s<>]+?\/pb_e_[^"'\\\s<>]+?\.(?:jpg|jpeg|webp|png)/i);
    if (mgstagePbMatch && mgstagePbMatch[0]) return normalizeImageUrl(mgstagePbMatch[0]);
    const dmmPlMatch = raw.match(/https?:\/\/pics\.dmm\.co\.jp\/digital\/video\/[^"'\\\s<>]+?\/[^"'\\\s<>]+?pl\.(?:jpg|jpeg|webp|png)/i);
    if (dmmPlMatch && dmmPlMatch[0]) return normalizeImageUrl(dmmPlMatch[0]);
    const mgstagePfMatch = raw.match(/https?:\/\/image\.mgstage\.com\/images\/([^"'\\\s<>]+?)\/([a-z]+)\/(\d+)\/pf_o\d+_([a-z]+-\d+)\.(?:jpg|jpeg|webp|png)/i);
    if (mgstagePfMatch) {
        const maker = mgstagePfMatch[1], prefix = mgstagePfMatch[2].toLowerCase(), number = mgstagePfMatch[3], dvdDash = mgstagePfMatch[4].toLowerCase();
        return `https://image.mgstage.com/images/${maker}/${prefix}/${number}/pb_e_${dvdDash}.jpg`;
    }
    const dvdClean = cleanDvdId(dvdId).toLowerCase();
    const dvdPrefixMatch = dvdClean.match(/^([a-z]+)[-_ ]*0*(\d+)$/i);
    const dvdPrefix = dvdPrefixMatch ? dvdPrefixMatch[1].toLowerCase() : "";
    if (dvdPrefix === "abf") {
        const mgstageBackdrop = buildMgstageBackdropFromDvdId(dvdId, "prestige");
        if (mgstageBackdrop) return mgstageBackdrop;
    }
    const finalId = String(contentId || "").toLowerCase().trim();
    if (isLikelyDmmContentId(finalId)) return buildDmmBackdropFromContentId(finalId);
    return "";
}

function scoreJavTrailersSearchResult($, $a, targetCompareId) {
    const href = resolveJavTrailersUrl($a.attr("href") || "");
    const text = normalizeText($a.text());
    const nearbyText = normalizeText($a.closest("div,li,article,section").text());
    const slug = href.split("/").filter(Boolean).pop() || "";
    const candidates = [text, nearbyText, slug];
    let bestScore = 0;
    candidates.forEach((candidate) => {
        const compare = normalizeDvdIdForCompare(candidate);
        if (!compare) return;

        // 只接受严格番号匹配，避免 IPZZ-014 误命中 IPZZ-149、
        // IPZZ-008 误命中 IPZZ-828 这类前缀包含错误。
        if (compare === targetCompareId) {
            bestScore = Math.max(bestScore, 100);
        }
    });
    if (href.includes("/video/")) bestScore += 10;
    return { href, slug, contentId: slug.toLowerCase(), score: bestScore };
}

async function findJavTrailersDetailUrl(dvdId) {
    const searchKeyword = normalizeDvdIdForSearch(dvdId);
    const targetCompareId = normalizeDvdIdForCompare(dvdId);
    if (!searchKeyword || !targetCompareId) return "";
    const searchUrl = `${JAVTRAILERS_GALLERY_BASE_URL}/search/${encodeURIComponent(searchKeyword)}`;
    try {
        const res = await Widget.http.get(searchUrl, { headers: JAVTRAILERS_GALLERY_HEADERS, timeout: 2500 });
        const html = res.data || "";
        const $ = Widget.html.load(html);
        const candidates = [];
        $('a[href*="/video/"]').each((_, el) => {
            const $a = $(el);
            const result = scoreJavTrailersSearchResult($, $a, targetCompareId);
            if (result.href) candidates.push(result);
        });
        candidates.sort((a, b) => b.score - a.score);
        if (candidates.length && candidates[0].score >= 60) return candidates[0].href;
        const directPattern = /href=["']([^"']*\/video\/([a-z0-9_]+)[^"']*)["']/gi;
        let match;
        while ((match = directPattern.exec(html)) !== null) {
            const href = resolveJavTrailersUrl(match[1]), slug = match[2] || "";
            if (normalizeDvdIdForCompare(slug) === targetCompareId) return href;
        }
        return "";
    } catch (e) {
        console.log(`[JavTrailers] search failed: ${e.message}`);
        return "";
    }
}

function extractJavTrailersContentId($, html, detailUrl) {
    const text = normalizeText($("body").text());
    const urlMatch = String(detailUrl || "").match(/\/video\/([a-z0-9_]+)/i);
    if (urlMatch && urlMatch[1]) return urlMatch[1].toLowerCase();
    const contentIdMatch = text.match(/Content\s*ID\s*:?\s*([a-z0-9_]+)/i);
    if (contentIdMatch && contentIdMatch[1]) return contentIdMatch[1].toLowerCase();
    const imageMatch = String(html || "").match(/pics\.dmm\.co\.jp\/digital\/video\/([a-z0-9_]+)\//i);
    if (imageMatch && imageMatch[1]) return imageMatch[1].toLowerCase();
    return "";
}

async function fetchJavTrailersMeta(dvdId) {
    const empty = { detailUrl: "", contentId: "", backdropPath: "", backdropPaths: [], trailers: [] };
    if (!dvdId) return empty;

    const buildFallbackBackdropPath = (contentId, dvdId) => {
        const dvdClean = cleanDvdId(dvdId).toLowerCase();
        const dvdPrefixMatch = dvdClean.match(/^([a-z]+)[-_ ]*0*(\d+)$/i);
        const dvdPrefix = dvdPrefixMatch ? dvdPrefixMatch[1].toLowerCase() : "";
        if (dvdPrefix === "abf") {
            const mgstageBackdrop = buildMgstageBackdropFromDvdId(dvdId, "prestige");
            if (mgstageBackdrop) return mgstageBackdrop;
        }
        const finalId = String(contentId || "").toLowerCase().trim();
        if (isLikelyDmmContentId(finalId)) return buildDmmBackdropFromContentId(finalId);
        return "";
    };

    try {
        const detailUrl = await findJavTrailersDetailUrl(dvdId);
        if (!detailUrl) {
            const expectedContentId = buildDmmContentIdFromDvdId(dvdId);
            const fallbackBackdropPath =
                buildFallbackBackdropPath(expectedContentId, dvdId) ||
                buildDmmBackdropFromContentId(expectedContentId);

            const fallbackBackdropPaths = isLikelyDmmContentId(expectedContentId)
                ? buildDmmGallery(expectedContentId, 10)
                : [];

            return {
                detailUrl: "",
                contentId: expectedContentId || "",
                backdropPath: fallbackBackdropPath || "",
                backdropPaths: fallbackBackdropPaths,
                trailers: []
            };
        }
        const res = await Widget.http.get(detailUrl, {
            headers: { ...JAVTRAILERS_GALLERY_HEADERS, "Referer": `${JAVTRAILERS_GALLERY_BASE_URL}/` },
            timeout: 2500
        });
        const html = res.data || "";
        const $ = Widget.html.load(html);
        const contentId = extractJavTrailersContentId($, html, detailUrl);
        const expectedContentId = buildDmmContentIdFromDvdId(dvdId);

        // JavTrailers 搜索可能把 IPZZ-014 误命中成 IPZZ-149，
        // 或把 IPZZ-008 误命中成 IPZZ-828。
        // 如果详情页 contentId 和当前 dvdId 推导出的 contentId 不一致，
        // 就不要继续信任这个 JavTrailers 页面，直接回退到当前番号自己的图。
        // 注意：ABF-123 在 JavTrailers 上 contentId=118abf00123（带存储前缀），
        // 而 buildDmmContentIdFromDvdId 返回 abf00123，所以要去掉前缀再比较。
        const stripStoragePrefix = (s) => String(s || "").toLowerCase().replace(/^\d+/, "");
        const dvdCleanPrefixM = cleanDvdId(dvdId).match(/^([a-z]+)/i);
        const dvdCleanPrefix = dvdCleanPrefixM ? dvdCleanPrefixM[1].toLowerCase() : "";
        if (
            contentId &&
            expectedContentId &&
            stripStoragePrefix(contentId) !== stripStoragePrefix(expectedContentId)
        ) {
            const expectedContentIdClean = expectedContentId.toLowerCase().trim();
            const isMgstageFallback = dvdCleanPrefix && JAVTRAILERS_MGSTAGE_PREFIXES.has(dvdCleanPrefix.toUpperCase());

            const fallbackBackdropPath = isMgstageFallback
                ? buildMgstageBackdropFromDvdId(dvdId, "prestige")
                : buildDmmBackdropFromContentId(expectedContentIdClean);

            const fallbackBackdropPaths = isMgstageFallback
                ? buildMgstageGalleryFromDvdId(dvdId, 10)
                : isLikelyDmmContentId(expectedContentIdClean)
                    ? buildDmmGallery(expectedContentIdClean, 10)
                    : [];

            return {
                detailUrl: "",
                contentId: expectedContentId,
                backdropPath: fallbackBackdropPath || "",
                backdropPaths: fallbackBackdropPaths,
                trailers: []
            };
        }

        let backdropPath = extractJavTrailersBackdropPath($, html, contentId, dvdId);
        if (!backdropPath) backdropPath = buildFallbackBackdropPath(contentId, dvdId);

        const backdropPaths = extractDmmGalleryFromHtml(html, contentId, dvdId);

        return {
            detailUrl,
            contentId,
            backdropPath,
            backdropPaths,
            trailers: []
        };
    } catch (e) {
        console.log(`[JavTrailers] detail failed: ${e.message}`);
        const fallbackBackdropPath = buildFallbackBackdropPath("", dvdId);
        if (fallbackBackdropPath) return { detailUrl: "", contentId: "", backdropPath: fallbackBackdropPath, backdropPaths: [], trailers: [] };
        return empty;
    }
}
