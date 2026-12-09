// X1Hub for REX (lai_x1hub v1.0.1)
// 2026-12-08 新增：KVS 站 www.x1hub.com。最新更新/破坏版/大屁股/巨乳/日本/中文/热门/高分
// + 分类/模特/标签枚举筛选卡；破坏版子分类用站方搜索 category_ids 真筛选（逐个验有结果）。
// 详情 flashvars 真实档位分集（tkhd 实测标线，只留 720p 及以上），get_file 点播现铸。
// 取数：直连→dfetch 中转→jina HTML，按解析结果验收。搜索分页走 KVS async 块。

var SITE = "https://www.x1hub.com";
var ZH = SITE;
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";
var CATS = [["日本", "japanese"], ["中文", "chinese"], ["亚洲", "asian"], ["大屁股", "big-ass"], ["巨乳", "big-tits"], ["业余", "amateur"], ["人妻", "milf"], ["熟女", "mature"], ["中出", "creampie"], ["肛交", "anal"], ["口交", "blowjob"], ["美女", "babe"], ["金发", "blonde"], ["捆绑", "bondage"], ["名人", "celebrity"], ["大学", "college"], ["合集", "compilation"], ["Cosplay", "cosplay"], ["绿帽", "cuckold"], ["射精", "cumshot"], ["黑人", "ebony"], ["恋足", "feet"], ["恋物", "fetish"], ["群交", "gangbang"], ["手淫", "handjob"], ["硬核", "hardcore"], ["动漫", "hentai"], ["跨种族", "interracial"], ["女同", "lesbian"], ["按摩", "massage"], ["自慰", "masturbation"], ["乱交", "orgy"], ["POV", "pov"], ["公共", "public"], ["浪漫", "romantic"], ["俄罗斯", "russian"], ["潮吹", "squirt"], ["青春18+", "teen"], ["三人行", "threesome"], ["复古", "vintage"], ["直播", "webcam"], ["ASMR", "asmr"], ["大屌", "big-dick"]];
var DCATS = [["全部", ""], ["日本", "26"], ["巨乳", "7"], ["人妻", "31"], ["熟女", "30"], ["中出", "15"], ["口交", "9"], ["绿帽", "16"], ["Cosplay", "14"], ["群交", "21"], ["潮吹", "37"], ["捆绑", "10"], ["按摩", "28"], ["肛交", "2"], ["大学", "12"], ["公共", "34"], ["女同", "27"], ["青春18+", "38"], ["恋物", "20"], ["硬核", "23"], ["中文", "87"], ["亚洲", "3"], ["手淫", "22"], ["名人", "11"], ["三人行", "39"], ["直播", "41"], ["合集", "13"], ["射精", "17"], ["恋足", "19"], ["ASMR", "42"], ["大屌", "6"], ["动漫", "24"], ["自慰", "29"]];
var TAGS = [["中出", "cc968b42e08b4d6c47127cda3cdb356b"], ["巨乳", "32397b639187c9b080fec8e84df9de96"], ["大屁股", "351a17f5e069848dd640482758828877"], ["巨尻", "230d452e9201bea56db3115db229daa0"], ["人妻", "d82f199413a28cea0c5c6ed2c5302cc8"], ["熟女", "889157bf585a8b7380141c025874d241"], ["素人", "17e89bdfde9ffb89b664d9a8b1ab894b"], ["无修正", "0c7cf2d7e1c24e296227d2d807e4c323"], ["FC2", "fc2"], ["无码", "uncensored"], ["JAV", "jav"], ["美少女", "07de9686a38535c5c2f3b6629f7b3780"], ["潮吹", "3562d993026fc64fba4cc82cdb0c9ab9"], ["美乳", "5aa4674cbda44d80f78d53b69dbe7e26"], ["爆乳", "408553dc5274fafee35533725baaca40"], ["大奶", "b7b6af56a843225ae47365d238ebb02c"], ["口交", "fb44c4c81239f503795f23169360011b"], ["肛交", "b3fa96fdfab5c2c96ad70cb16c6c4e66"], ["乱交", "1c1f38c00c2abaab28ca678dfe99af2c"], ["自慰", "d4dcdacb9f032afbe3195a924f0a1076"], ["按摩", "297537928de82dfbb4a78bdeeeef6bc6"], ["野外", "225e780f1d2954ab78d91c41fc5e3bbe"], ["露出", "e23e9ce7ae1de9d2fcac8c23e1996083"], ["无套", "54631d2d20c50e1d19c43228fcf546bb"], ["极品", "b0e4e4bb1830f3eef3d4661f6b84d5f4"], ["中文", "29d88b607c225af10f3d73181908be04"], ["日本", "japanese"], ["亚洲", "asian"], ["业余", "amateur"], ["自拍", "homemade"], ["PAWG", "pawg"], ["BBW", "bbw"], ["巨乳大奶", "big-boobs"], ["巨臀", "huge-ass"]];
var MODELS = [["向井藍", "d014534bc9db0960d5b828186353e36f"], ["二宮ひかり", "21ff3e297636a06b9ca9faaade019cff"], ["初川みなみ", "ef0d6df2dabbc91575e42eaf206a2824"], ["吉良りん", "1b2bcfa49a424c8fe8bff0f09bdb3062"], ["森ほたる", "e4de388257121a490559800faefc74d7"], ["南乃そら", "026c391fa117098f9d0d3ace2c5a36fb"], ["加藤あやの", "6df8c699b2c3993ae099f098e7980080"], ["中城葵", "3d362714a601ab35736e767067416971"], ["一条みお", "f8f78cc29ef7bfddbca76a48cec5e36f"], ["須崎美羽", "478c0d0104ca1cf98aad8959054d1441"], ["夏原唯", "6e0af1c06967d0ff8e3f9894250cd78a"], ["天上みさ", "9597c2dc48f7b3a33d5c5399ec8c977f"], ["本庄鈴 Honjou Suzu", "honjou-suzu"], ["岬ななみ", "d9c544fa3a833d4d3811b41a1843b1b8"], ["明里つむぎ", "4868cbe60ae4c3bf5268b9f46317b61c"], ["藤井いよな", "99fe1bde7133707b8e605f19ff1b8d82"], ["栗山莉緒", "6c18ab381cffbc61b54fb446cb518654"], ["優月心菜", "47ae0e04b894ea861fddfafd9c022d0e"], ["八乃つばさ", "d3bae463bc790705c584c47ae91b8943"], ["梓ヒカリ", "7c682c827d1e057cbf3b97efb4fa74ae"], ["天海つばさ", "3546d665aeddde5487bec5a52385aaa8"], ["エマ・ローレンス", "a8eb6f13b553735e70c5993f6bb911fb"], ["希崎ジェシカ", "38b5de2922df6c4f1375955738ecba61"], ["初音みのり", "4ac1ddfb8ed574a22a737765687eb9d3"], ["西宮ゆめ", "72abe4f870df8660cdb94ef525f0d433"], ["葵つかさ", "a39c7fac92b3c7a185d41d92c592d105"], ["石原莉奈", "f880e8d03db18aace0cae896eb527bc4"], ["西野翔", "7effa234fa672c4a81675f8f788be4b7"], ["桐嶋りの", "573120a8b82758ef4292daafb38e3161"], ["佐々木あき", "dcdd28c7a026839b918b537bb0e191dc"], ["笹本結愛", "009b488abda84626b50ef0f8ec46502a"], ["逢沢まりあ", "c8b3fc1a8a3e28239715475817d584a2"], ["最上りこ", "b703e1525d18ada0ec75380beb088e20"], ["桜木凛", "57352de1d60c502e4c5ae97c3ab1762c"], ["希美まゆ", "6038d176f9de535130f7da01f2a81f0d"], ["小野寺梨紗", "2a55be01be5dc3909b548d81c766d558"], ["夏目彩春", "fffba997c6e0824fd9ca4c09ec86a1be"], ["香椎りあ", "6b00cd690e62e290461b4f1668157e65"], ["川上奈々美", "e030bedecf9d019395ff17f10348fdbd"], ["八神さおり", "b82a1db9283f011ec2fd5ddc051416cf"], ["夏目あきら", "fac6fff5002aa7a0e2e862ee83d149b3"], ["ティア", "7201610ac36a6a6fcfc8055e555160fe"], ["小野夕子", "0db143187a3ef0d972c5d308444890ea"], ["椎名そら", "06213ed1ad204aeebaae44a17623c5df"], ["加美杏奈", "b7057f41f72fd3d92f674114a471f342"], ["有賀みなほ", "bb007f8c7938f68878a2a1cfbf81d60a"], ["小島みなみ", "82a4d442197da62d69987b59b2801b8b"], ["鈴木真夕", "3bfd474d83ff7fe914dbf7f251d86172"], ["岸えま", "6c1d0c9f5f2d27a5cb61956130adb409"], ["三尾めぐ", "3d99a11ec325c6f3359491b2688e65b6"], ["児玉れな", "bebb1b67a1de3ae336970f713f9ac113"], ["高比良いおり", "c6c3b1090c508986f3bfbfcf2c41f57b"], ["七瀬いおり", "82e13b73376a0175d60d8da3fea1ac5a"], ["米倉穂香", "e06b0a2d0eb10ea0318fa683d94d853a"], ["舞原聖", "7e01a52ca649b19a12b2658ae011abc6"], ["青木玲", "67637b7a901e1180a334ebbcb6091ac0"], ["木村穂乃香", "e16beab288f8b1afb79f7b660cf32c23"], ["宝生リリー", "ebdb80f554f02c14cb02a3c1041b58ba"], ["東条蒼", "6653a0dbcb04ca9e84d5d989309be71a"], ["星あんず", "2fdc75fcb000a2e1fcceda29b896625b"], ["羽生アリサ", "f238ce7e2f7f911758c01db65709e6ec"], ["美甘りか", "a9c9945d94919a069ccbe1012668f5f5"], ["伊織涼子", "83e632c3272a4303ff4313c2080da759"], ["山岸逢花", "e64e92de2c06749eebe6fefcb51e4a75"], ["櫻井まみ", "152855e5e01f320d442b06ce0e565387"], ["織田真子", "29f46327802724d72f2d75d56d711ab2"], ["東希美", "dd7192a950f66afcd192f6d8c7f03f7e"], ["美咲かんな", "af956def06925f495b172a9be81f3e67"], ["永野いち夏", "0fd5c50359fe7e2a3fa5adb33250c101"], ["奥田咲", "3038a2f9cf5d940173aac684574a1824"], ["miru", "miru"], ["ひなたまりん", "dbd28ea6d8e60dea0aa1f8db82cc0c4a"], ["三宮つばき", "8e74311718067ca95cdd8462f2018dee"], ["藤田こずえ", "e72955235cc3e7da42171d3c4fe72416"], ["安位カヲル", "0b1e392c18e23237788da58c31049b45"], ["香水じゅん", "96dd4e0bbc58a72e18bb048f21f074c8"], ["斎藤あみり", "7ced7a04b8663fb5a8001eeda79e4f58"], ["友田彩也香", "59d4b5a2394c9f38ad15ed729d072eac"], ["希咲アリス", "cbf0a7f9f285d0e54eac8c345fd17fe1"], ["天川そら", "f59f24343231c84ecfe5517c52289195"], ["天使もえ", "c1478d671abbfd0a8ca0c2cd04fa9bde"], ["吉岡ひより", "d8dfbd71c75500171983fc7b595d2d04"], ["枢木あおい", "98ea16bec6c1c6c8c79c0c4b01af64d6"], ["二葉エマ", "f20fb64f3e23a7612b10b12035c83be0"], ["大石紗季", "d039d367487c2521cd7ceee29b8c01b0"], ["桃園怜奈", "e3ec86ba50f79040c8ff489581280910"], ["広瀬なるみ", "c32678a082465852c4ebaee30205c20d"], ["岬さくら", "c35482f00e641a1a8de86fd19876a4dc"], ["壇凛沙", "7bed7a78b43f97c54c874b2aea8e1153"], ["日泉舞香", "b970260bb43e4fa4fc6c470a0ce587da"], ["辻さくら", "bf8c8c25b65178d600f3881d2b2ad1a3"], ["小野六花", "c013596481c53af474be22ea489f9043"], ["前田桃杏", "1c3a4b263210e122eab7fe7c08ea9758"], ["望月あられ", "02ed19627269636ac281d240de6ca4fa"], ["鈴木さとみ", "5df722ace347ffc031449d33c90f1125"], ["うららか麗", "9af480d2799b68d9b35b4c9090ed282b"], ["阿部乃みく", "3881f4dc8c07a8302615daa5ecde448a"], ["葉月レイラ", "4d380bc99a1c6e898d396a066f24c390"], ["凪沙ゆきの", "2804cc56ec8727e8400595292e068eea"], ["南みずき", "8d84b1f90c3c1575d0eab62dd6cd2b5e"], ["日下部加奈", "9ff0f01bf31936a38c0da393cfc4e9d5"], ["妃月るい", "db9f0e1edeeb0214adb5df266595c206"], ["有季なお", "0056da58983c314a7892b22504dc9015"], ["由愛可奈", "d750b5b2c6a1dfe48b5fec85e83285d9"], ["葉月シュリ", "f9cc55cae4af0ae90501bcd6eb575a41"], ["七瀬ひな", "8d39c08046ce1d0d6c1f9f7fcce6312d"], ["秋山祥子", "f54d37242f432ca8ad8cc61e83c3569f"], ["高杉麻里", "334bcc0efb9efe86263426ba10d8fbb7"], ["金城麗奈", "4c010c774c2ca3cd1255d13d9e124860"], ["黒崎みか", "7dd021f33e4266d56036e0962cb693e5"], ["咲々原リン", "06dffcbd1d26e5558e03cae654795c7a"], ["佐藤エル", "20f5107d357cb26b08b2a3d9d4e5d6a3"], ["加瀬ななほ", "ee2e958df862ab14a6f92ec4386716cc"], ["三咲美憂", "51ef718fa81abd5d4b7f383220000610"], ["三原ほのか", "6880045f4f6f88760546e427089c4e2f"], ["枢木みかん", "39ddb685fc31ed2c73c2e2c4ca5eb3d5"], ["成田つむぎ", "51b57a414197cdf483edadd43b0fba39"], ["倉多まお", "a7d515e68bd21a9b9054196bbf745d36"], ["黒咲しずく", "52dc509787a59366eab14c628a382c7b"], ["白坂有以", "b707521710ae6774131a2955469a3f91"], ["中条あおい", "1556827a831e35c86a7d7c9931300ff2"], ["朝田ひまり", "19263e0d45a97a136b96a9fe90875ee1"], ["香坂紗梨", "81547d652bf94965e3295a7ed9b42a9a"], ["愛音まりあ", "8f7894db0835ef05c11b2117ba0ada36"], ["唯月優花", "0bb3e3cb25b03e7f4c3aae49e8616824"], ["宮崎リン", "0a1bc80762cafff633aeb247c08c33f7"], ["愛花あゆみ", "483d72d9e3f151dab672623fd4616d98"], ["百瀬あすか", "fe267e99c91211e6b32dd08c2d1d16e0"], ["美島由紀", "00dc9486455e974fe5cc157f020e74a0"], ["架乃ゆら", "c84fd87860d1953134c9242ab3ee687f"], ["星宮一花", "1101d8804fb6edb21500dc65b938bdb4"], ["伊賀まこ", "0e75b50229b351667cf1a2ba3e2da77b"], ["鷲尾めい", "931f89ccaa588d4ed0f6a76ba7ba3e27"], ["乙白さやか", "cf2f72633723d79e714e53ff93900d01"], ["安齋らら", "93aac37742c816af5e8640f7381edfff"], ["潮美舞", "779207d4c0e653c6e542fff7f0d8ff52"], ["山崎水愛", "ec5d1ed32711b29db57c6f74696a6f44"], ["小宵こなん", "58424662994e24fbb117b8d491706f41"], ["唯井まひろ", "fd66198cb17683646995d449d984861a"], ["青木桃", "78c80819d17f69e069f2ffffc05e0956"], ["東凛", "e60711c773c5742797674076b50bb3e4"], ["夏木りん", "cea51cae3cafcd625c6f17fe9de99919"], ["八木奈々", "eb19b4339daed5b3f08121fcf5bbc5c7"], ["岩瀬りな", "0d2048c91bfd6d68900943820a0fd16f"], ["佐藤りこ", "8075ddffdcc017c8c400f7f99c48b2fd"], ["澁谷果歩", "8bb18bdcac65d9a2781fccb04658133d"], ["さとう愛理", "b6ef5aafc2509ca12c0ed5b1baecb47a"], ["小梅えな", "aa9d79df8a1ff0d8885190cc5c410d67"], ["凪澤詩音", "af8ca686bf6b24bda2e54b749f4e64ad"], ["羽咲みはる", "204b184fa964b2db48e2ff817c83e0b3"], ["市来まひろ", "4571c3aff862da35f82372f47d4bd0d1"], ["平井栞奈", "116534b10a290a3295bcaa2569069bae"], ["花宮あむ", "8952ef0df1138c6470995cfa01eab4b7"], ["北川エリカ", "a82a0356e167d27f93336237645f8695"], ["水城奈緒", "571186b648a0075bd26884126aeb9e40"], ["早川瀬里奈", "17518b40c488859118626b8be4ad4f53"], ["水谷心音", "27438bc1613b802c313028b61e43783f"], ["斉藤みゆ", "30e594ca79ff37f69741a6998c23b93d"], ["永井みひな", "4b0ec63f1707790f4c96bf5733eb287b"], ["乃木絢愛", "ae64e8229ccf44403b75415a4c0f3b29"], ["深月めい", "3a0c7495913ee99ca801b9e12da98c6f"], ["夜空あみ", "78dfb09de1d7b1ae9590b3069ad079c6"], ["白石みき", "f0a5ebf5a2bc2c1d7da627bb0d3b1c92"], ["葉風ゆりあ", "09458e67d4a244d0f7ef417a0a2e1be9"], ["仲村みう", "52b370c50372df27f429d64a22d4995d"], ["天音まひな", "f49221196f7ec39e67d4778a4598be0d"], ["和知すばる", "01a42627224abd13d418c0b9f3395faf"], ["来栖えいみ", "8d74df49c3685900b5c69283f5a509ed"], ["大槻みくる", "123e24da5e61a6157b4584fafbdc229a"], ["時田萌々", "17e5b1d8ded0138e7526618e1c738315"], ["塩見彩", "f72ed35609a7c1aa99eb2c5bd50e352f"], ["山口葉瑠", "42c5678796b8ce16e80d42cbce0d4ddf"], ["市川花音", "12118c22c48c11f7b7096310ddacdb51"], ["矢澤美々", "08c03dded4ff532bc7c98de9174a8831"], ["篠崎みお", "2392921057e86d6bffd085280a8eca58"], ["泉りおん", "784e8354e01bf0a74447a22ca8b7b52f"], ["若月みいな", "4cb92dead78bba5c8a440fe640b91187"], ["卯水咲流", "9105e0320edd2b4b14944a5a5938aa05"], ["なつめ愛莉", "81fa5f037b74ff450ac2eccd493c78a1"], ["笠木いちか", "63254b5abe22124ff950fe1ed57d69ff"], ["高瀬りな", "57407dbb6767f7408570cca38a234365"], ["藤波さとり", "14ae0fd995609dc05cd51bcac4000c14"], ["槙いずな", "47ad0eb147f537c3ef01ab5842e12123"], ["合原槻羽", "b52e43851c11200f294d81d82f94d21c"], ["八木あずさ", "7b82663b82be4f49274084f843d63c72"], ["小野さち子", "479877d6afd357687b5261d48008661d"], ["時田こずえ", "9941110269db067f390a7d7fe34f29dc"], ["中村知恵", "9942efdeaf2c59d7ba43d3a637df7168"], ["松坂美紀", "14509541ad771763632852f254e3df93"], ["葉月奈穂", "3de563cbc27d266d5bfba89d5fa75fc8"], ["松宮ひすい", "07c9f5de8aafde766293310a12c03589"], ["樋口みつは", "202372beba422c8f6c6a324e45e50908"], ["朝比奈ななせ", "38c0f285975657252484a54b7e59a5f3"], ["楓ふうあ", "c359208a6ba6655bbba26cce7e4edc07"], ["伊藤舞雪", "c41ec25b6ba43bf107f6a1f7b294a46d"], ["紺野みいな", "31b132461c5feae4a7ea97683c5195c1"], ["天野碧", "50d98e3eeff8e8b06f1773edefb80cc1"], ["安みなみ", "899f4b97ce4c9cb3b6b0fbf7e3ed68ad"], ["長嶋沙央梨", "10b403698960c1a4eb092eadf84c0d00"], ["一色桃子", "372824223826a14978be0ffd64abca8a"], ["野々浦暖", "9970a13e4d21aa4cf5287fc0d66da524"], ["乙葉カレン", "f672a7e321f48e856d362de8cf98f533"], ["香椎佳穂", "d1b2033ac1a454b7927c57b400123ceb"], ["川菜美鈴", "826abc07e76a1173743262eb8bf3dc61"], ["きみと歩実", "86411ab1093b51bd3bcc86ed2b9abb82"], ["天音ゆい", "aa598f48cb232ceb6508508a548a2b79"], ["日向なつ", "1e76db52f75a30be6cbf60c9a5a63647"], ["朝日りん", "c7fb41f1fe8a2fb4e863d2a34df4f490"], ["竹内夏希", "8abb1f8b7823ba27ba776a6c01eb06e4"], ["塚田詩織", "07b1d8a717c24145ebc64fb151f0c2c9"], ["葉月美音", "dd0f2864ad98ea942fab9cb2aa129d08"], ["栄川乃亜", "e6f96366417112298669e1296b95128e"], ["天然かのん", "53658c01664e343ab2a460cecb27e1de"], ["長瀬麻美", "0c19264145981ff7b1cd94dc8218760a"], ["篠崎かんな", "82cb128d0c3cf40a7c21814d17af2f21"], ["西村ニーナ", "4c6b12eca88073d47ad776b9accc75c9"], ["椎葉みくる", "bf2976c6b599ab30fca18236e1446f87"], ["平川琴菜", "baee7ff1c68f24cd48585681786a69e5"], ["小倉七海", "c34b124c8222b12b63af4e35c38064ca"], ["小川あさ美", "2b6f24ef333ae8e603f3ab2da73cf3f6"], ["麻里梨夏", "8170d850aa8748b28aca1fb766f789df"], ["若菜奈央", "46e5607fd94f6e2732c40882439466f4"], ["市原玲", "9d71f717311e5e5d4332639a33d15f38"], ["高橋りほ", "a9db2a3029534fce9a226a379a9431d9"], ["沖田杏梨", "2574b6bec8f83c814ff226097227981b"], ["夢見るぅ", "ae795cc6a293c0f71cfb2d0c8df8c47f"], ["永田莉雨", "d0a59584d5de9d91b607ea4cc37b0917"], ["竹内有紀", "aabb28cc23e55be067d3ff09070c7f51"], ["広瀬りおな", "ea611719f8fcbfe4ca0e62e4edb48273"], ["河合あすな", "da70ade7eb852617722fd1c8e8a05d29"], ["松岡すず", "cb39f1e0a7c568d720a6a3f3a21ea0a6"], ["泉あや", "22d5a73b452d7cc29385ab2f61dad051"], ["与田さくら", "8c9ef056fef5967d3d6fe35fc2395693"], ["香椎花乃", "938dcd4d0278d01fa624062cd1e8d97f"], ["永原なつき", "9c684843ca94ce15ddcb429c5732224f"], ["平岡愛", "334c6e29bfcda6797d1eb06046cd3713"], ["舞奈みく", "266790117bc8615a779e6d7d5f80f38c"], ["ジューン", "3cfca0e3dc4881db9c9a2880248fa0a7"], ["ラブジョイ", "866f143cd798c8e5a99a4e6b68de68a6"], ["笹倉杏", "88c2ad4ed9e8635c5acdede414dd1a45"], ["浅宮ちなつ", "33632cab9dd45615298ba86c6aeb5289"], ["美波こづえ", "83bc574379b4e2b4173325442dcff71e"], ["本田瞳", "1d3a84b9b83c995f4de0be3a57e72674"], ["土屋かなで", "582211076b3f5306f05ddddc0c287cdf"], ["星野ナミ", "a9e3b6a7d4738efb985d0234e551729c"], ["佐田茉莉子", "b2d1449f88e184755202615ee087783a"], ["石川澪", "e6faf2481a80972030f6a0630bc6b2fd"], ["明里ともか", "cda54ae5c0a63b5184966510aa5fb899"], ["奏美りおん", "92904ba4e35aa58483bbcdbfe85e2959"], ["美ノ嶋めぐり", "5febdc42663af97d64ff6b9d7824541e"], ["絢弓あん", "7164cbf755e665abb1b3530669a3df5b"], ["香澄せな", "ec75bda4b350f1e679f7ee3682f4c11e"], ["工藤りさ", "b62940fa6749198651b1a78971b351c8"], ["あず希", "d17fd0133313c7ad711ecf4ea9eb0a61"], ["真白ここ", "a8f601237069cc0b8e228f9455441e40"], ["花芽ありす", "cac124f222df6db3ee59a963f9b3f8b5"], ["乃木はるか", "66a2bca2afec2d4ba11776909820d12b"], ["西条沙羅", "bc495ea9a504f67e463d9113a1858e00"], ["花咲いあん", "8a2e7de6f6aa23c2384ed98ba3dec8e2"], ["千夏麗", "c06c375ed34df39be01e993253d3f572"], ["清野雫", "37482348c92f047d09980573660f7cea"], ["早美れむ", "7ffa2c0e38793e6791cddc8d7cc491a8"], ["あけみみう", "9f7712d5a1aac05a7e6552b788e5ffbb"], ["嗣永さゆみ", "c07b8558a1616724c69ca2b66993cb2c"], ["霧島レオナ", "d7fc224259c4c8d1e99ebe6180e49500"], ["愛瀬るか", "1beb5f84343c564dbd166e925482deb6"], ["森下美怜", "31b475e28674f10e3a5ce81abd350fb6"], ["今井麻衣", "394c3752bd6f5fe1b378d6df3374490c"], ["紺野ひかる", "d20154c1c8c5f404807badde3d8e349b"], ["原美織", "8abf116e4da75906227d0c48df27843d"], ["水谷あおい", "f058703d52c2490bca35dbf1a595a9dc"], ["黒川サリナ", "007e2a8318f4201fe5e1bd995759643e"], ["河合ののか", "dac6661d43204629d597254f0507f550"], ["平花", "61a2419cb5315e9e6309e054bdf6a9d3"], ["志田雪奈", "7fb2864d362379f966d699b915142c9c"], ["ふわり結愛", "78a2abefd6ea4b19852957ecbe7f1234"], ["西田カリナ", "7dde056d04f2ae86d2c1dd0d0cf963d5"], ["星仲ここみ", "48d54db136a4f36ada5a2a8c2a9ca732"], ["湊莉久", "0050fb28164350bb26e0718ca2e33165"], ["来栖みく", "8cda2eafbdf8589131558194db5c26d2"], ["かぐや凛", "e3abafa2e257797970ce7ce51dd509fb"], ["白咲颯夏", "822a8e3054afe1ca63aa0c8afc873fb8"], ["天晴乃愛", "8b0011e0c9816bbd4836c9a9f9b9de85"], ["辻本杏", "442900932e534d008b413790b3496ee7"], ["はるかみらい", "c3e507f5107e9c0455b363af2088af61"], ["穂高結花", "123bc3e390545eadbc43684c51d7849c"], ["綾瀬麻衣子", "75e1c1e084e1f46ac127d610b1205c26"], ["早見依桜", "0a64ad374092ad2eda27c8a8e9bddc34"], ["桜庭りおな", "11dd857ef6e3200bc9c3b39157814007"], ["たちばな日菜", "9a77b7e82f3e600d2980ca437793abad"], ["大場ゆい", "b0eca1e45bccb784414185547fc5200f"], ["夏希みなみ", "b5ebadc1028e37f752c9e5e56732e1fd"], ["鈴村あいり", "7b9e6b842f9ed5d01296d4e96442e38a"], ["優里なお", "d395a990f0227aa4a0661db38c4f9576"], ["優月まりな", "7b7498723d4dadc87ccdb3136d4b52eb"], ["綾波まこ", "8fbfcd7648bcc7ea070cecd711c10105"], ["工藤まなみ", "d45750aeccdbcbdee6688fb8a1f7c367"], ["ののか", "0de3a5f6433c29c28694bd18ca047e2b"], ["松ゆきの", "99ea044d58ff049dbc5372b60b38aa7a"], ["沖田里緒", "b284dcc5e2a6627ea9eda9430e9156d5"], ["高梨りの", "f5ff245e477901de57e6ed4abbfd5834"], ["希のぞみ", "7db462c6aac849f8bc18e8de65a17cce"], ["蒼井そら", "a53708d4aea1180bec29029ac493cabd"], ["初美りん", "c676de15f10185805a9e8e8ecac1524e"], ["浅見せな", "733967482ab4170486fb52179d3ef174"], ["佐倉ねね", "706bb25f1bb50fc356eea7607d2401fa"], ["ひなた澪", "f20255183a9ff71fdeec5ca8a86be330"], ["篠宮ゆり", "892447cfbd58166065d2d7fe36766dd9"], ["涼海みさ", "c91eba90472397b70b0db268761e8613"], ["上原花恋", "81f0849aab77e948d504b03233484435"], ["羽月希", "454c551098f6a434a3a4bff91a889263"], ["かなで自由", "39a68f18add49fbeaeb5227a8ba1cd3a"], ["玉木くるみ", "070fb9c16df11c3e24738fddb39aac45"], ["北川礼子", "0b332495cfde4ae7a92029a6f276e0a3"], ["新名あみん", "c47aee06d3bbc221024c03c3bf857877"], ["宇佐木あいか", "7743e4ae99b078e2f7811e1939edc0e9"], ["Kristen Scott", "kristen-scott"], ["小野琴弓", "207ce2f0a112af67f119a30663f38088"], ["成海美雨", "b73be37b4f67cebfea53854a6b6611b5"], ["河南実里", "c203db40a6de096b60f3c9e0e0b6f039"]];

var CAT_OPTS = []; for (var _ci = 0; _ci < CATS.length; _ci++) CAT_OPTS.push({ title: CATS[_ci][0], value: CATS[_ci][1] });
var DCAT_OPTS = []; for (var _di = 0; _di < DCATS.length; _di++) DCAT_OPTS.push({ title: DCATS[_di][0], value: DCATS[_di][1] });
var TAG_OPTS = []; for (var _ti = 0; _ti < TAGS.length; _ti++) TAG_OPTS.push({ title: TAGS[_ti][0], value: TAGS[_ti][1] });
var MODEL_OPTS = []; for (var _mi = 0; _mi < MODELS.length; _mi++) MODEL_OPTS.push({ title: MODELS[_mi][0], value: MODELS[_mi][1] });
var CAT_BY_EN = { Amateur: "amateur", Anal: "anal", Asian: "asian", Asmr: "asmr", Babe: "babe", "Big Ass": "big-ass", "Big Dick": "big-dick", "Big Tits": "big-tits", Blonde: "blonde", Blowjob: "blowjob", Bondage: "bondage", Celebrity: "celebrity", Chinese: "chinese", "Chinese 中文": "chinese", College: "college", Compilation: "compilation", Cosplay: "cosplay", Creampie: "creampie", Cuckold: "cuckold", Cumshot: "cumshot", Ebony: "ebony", Feet: "feet", Fetish: "fetish", Gangbang: "gangbang", Handjob: "handjob", Hardcore: "hardcore", Hentai: "hentai", Interracial: "interracial", Japanese: "japanese", Lesbian: "lesbian", Massage: "massage", Masturbation: "masturbation", Mature: "mature", MILF: "milf", Orgy: "orgy", POV: "pov", Public: "public", Romantic: "romantic", Russian: "russian", Squirt: "squirt", "Teen (18+)": "teen", Threesome: "threesome", Vintage: "vintage", Webcam: "webcam" };
var MODEL_BY_NAME = {}; for (var _mn = 0; _mn < MODELS.length; _mn++) MODEL_BY_NAME[MODELS[_mn][0]] = MODELS[_mn][1];

WidgetMetadata = {
  id: "lai_x1hub",
  title: "X1Hub",
  description: "X1Hub：破坏版/大屁股/巨乳/日本/中文 + 分类/模特/标签筛选，720p 及以上清晰度可选",
  author: "lai",
  version: "1.0.1",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新更新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "latest" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "破坏版", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "decensored" },
      { name: "dcat", title: "分类", type: "enumeration", value: "", enumOptions: DCAT_OPTS },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "大屁股", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "bigass" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "巨乳", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "bigtits" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "日本", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "japanese" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "中文", functionName: "loadList", cacheDuration: 180, params: [
      { name: "kind", title: "类型", type: "constant", value: "chinese" },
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
  return ZH + "/" + u;
}
async function fetchOnce(url, referer, jinaHtml) {
  var headers = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" };
  if (referer) headers.Referer = referer;
  if (jinaHtml) headers["x-respond-with"] = "html";
  if (String(url).indexOf("mode=async") >= 0) headers["X-Requested-With"] = "XMLHttpRequest";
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
  var out = [];
  var seen = {};
  var re = /<a\s+[^>]*href="((?:https:\/\/www\.x1hub\.com)?\/videos\/\d+\/[^"]+)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var durl = absUrl(m[1]);
    if (seen[durl]) continue;
    var tag = m[0];
    var win = html.slice(m.index, m.index + 2600);
    var titleM = tag.match(/title="([^"]*)"/i) || win.match(/<img[^>]+alt="([^"]*)"/i);
    var imgTag = (win.match(/<img[^>]+>/i) || [])[0] || "";
    var pic = (imgTag.match(/data-original="(https:[^"]+)"/i) || imgTag.match(/data-src="(https:[^"]+)"/i) || imgTag.match(/data-webp="(https:[^"]+)"/i) || imgTag.match(/src="(https:[^"]+)"/i) || [])[1] || "";
    seen[durl] = true;
    out.push({
      id: durl, type: "url",
      title: clean(titleM ? titleM[1] : "") || clean(durl.split("/").filter(Boolean).pop().replace(/-/g, " ")),
      posterPath: pic, coverUrl: pic, backdropPath: pic,
      link: durl, description: "", mediaType: "movie"
    });
  }
  return out;
}
function searchUrl(term, page, categoryId) {
  var q = encodeURIComponent(term);
  var cid = t(categoryId);
  if (page <= 1 && !cid) return ZH + "/search/" + q + "/";
  return ZH + "/search/" + q + "/?mode=async&function=get_block&block_id=list_videos_videos_list_search_result&from_videos=" + page + "&from_albums=" + page + (cid ? "&category_ids=" + encodeURIComponent(cid) : "");
}
function normSearchTerm(wd) {
  var s = t(wd);
  if (/^(破坏版|破壊版|破壞版|破坏|破壊|破壞|破壞破|破壊破|破坏破)$/.test(s)) return "破壞版";
  return s;
}
function listUrl(kind, page, params) {
  var p = page > 1 ? page + "/" : "";
  if (kind === "decensored") return searchUrl("破壞版", page, params.dcat);
  if (kind === "bigass") return ZH + "/categories/big-ass/" + p;
  if (kind === "bigtits") return ZH + "/categories/big-tits/" + p;
  if (kind === "japanese") return ZH + "/categories/japanese/" + p;
  if (kind === "chinese") return ZH + "/categories/chinese/" + p;
  if (kind === "popular") return ZH + "/most-popular/" + p;
  if (kind === "toprated") return ZH + "/top-rated/" + p;
  if (kind === "cats") return ZH + "/categories/" + (t(params.cat) || CATS[0][1]) + "/" + p;
  if (kind === "models") return ZH + "/models/" + (t(params.model) || MODELS[0][1]) + "/" + p;
  if (kind === "tags") return ZH + "/tags/" + (t(params.tag) || TAGS[0][1]) + "/" + p;
  return ZH + "/latest-updates/" + p;
}
async function loadList(params) {
  params = params || {};
  var taxId = String(params.peopleId || params.genreId || params.url || params.link || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (taxId && /\/(categories|models|tags)\//.test(taxId)) {
    var tlist = await fetchParsed(taxId.split("?")[0].replace(/\/$/, "") + "/" + (page > 1 ? page + "/" : ""), parseCards);
    return tlist || [];
  }
  if (taxId && taxId.indexOf("/search/") >= 0) {
    var term = decodeURIComponent((taxId.match(/\/search\/([^/]+)/) || [])[1] || "");
    var slist = await fetchParsed(searchUrl(normSearchTerm(term), page, ""), parseCards);
    return slist || [];
  }
  var kind = t(params.kind || "latest");
  var url = listUrl(kind, page, params);
  var list = await fetchParsed(url, parseCards);
  list = list || [];
  if (kind === "decensored" && list.length) {
    var marked = list.filter(function (it) { return /破[坏壊壞]/.test(it.title || ""); });
    if (marked.length) list = marked;
  }
  return list;
}
async function search(params) {
  params = params || {};
  var wd = normSearchTerm(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var list = await fetchParsed(searchUrl(wd, page, ""), parseCards);
  return list || [];
}
function fvVal(html, key) {
  var m = html.match(new RegExp(key + ":\\s*'([^']*)'"));
  return m ? m[1] : "";
}
function kvsKey(license) {
  var d = String(license || "");
  if (d.length < 10) return "";
  var f = "";
  for (var g = 1; g < d.length; g++) { var n = parseInt(d[g], 10); f += n ? n : 1; }
  var j = parseInt(f.length / 2, 10);
  var k = parseInt(f.substring(0, j + 1), 10);
  var l = parseInt(f.substring(j), 10);
  var gg = Math.abs(l - k); f = gg; gg = Math.abs(k - l); f += gg; f *= 2; f = "" + f;
  var out = "";
  for (var a = 0; a < j + 1; a++) for (var h = 1; h <= 4; h++) { var nn = parseInt(d[a + h], 10) + parseInt(f[a], 10); if (nn >= 10) nn -= 10; out += nn; }
  return out;
}
function kvsDecode(url, license) {
  if (!/^function\//.test(url)) return url;
  var g = url.replace(/^function\//, "").split("/");
  var key = kvsKey(license);
  if (!key || !g[6]) return g.slice(1).join("/");
  var h = g[6].substring(0, 32);
  var j0 = h;
  for (var k = h.length - 1; k >= 0; k--) {
    var l = k;
    for (var m = k; m < key.length; m++) l += parseInt(key[m], 10);
    while (l >= h.length) l -= h.length;
    var n = "";
    for (var o = 0; o < h.length; o++) n += o === k ? h[l] : o === l ? h[k] : h[o];
    h = n;
  }
  g[6] = g[6].replace(j0, h);
  g.splice(0, 1);
  return g.join("/");
}
async function probeTkhd(url, referer) {
  try {
    var r = await Widget.http.get(url, { headers: { "User-Agent": UA, Referer: referer, Range: "bytes=0-262143" }, timeout: 10000 });
    var data = r && r.data;
    if (!data) return 0;
    var b;
    if (typeof data === "string") { b = new Uint8Array(data.length); for (var i = 0; i < data.length; i++) b[i] = data.charCodeAt(i) & 255; }
    else b = new Uint8Array(data);
    var best = 0;
    for (var i2 = 0; i2 + 8 < b.length; i2++) {
      if (b[i2] === 0x74 && b[i2 + 1] === 0x6b && b[i2 + 2] === 0x68 && b[i2 + 3] === 0x64) {
        var ver = b[i2 + 4];
        var wOff = ver === 1 ? i2 + 4 + 88 : i2 + 4 + 76;
        if (wOff + 8 <= b.length) {
          var w = ((b[wOff] << 24) | (b[wOff + 1] << 16) | (b[wOff + 2] << 8) | b[wOff + 3]) / 65536;
          var h = ((b[wOff + 4] << 24) | (b[wOff + 5] << 16) | (b[wOff + 6] << 8) | b[wOff + 7]) / 65536;
          if (w > 0 && h > 0 && h < 5000) best = Math.max(best, Math.round(h));
        }
      }
    }
    return best;
  } catch (e) { return 0; }
}
async function loadDetail(link) {
  var durl = String(link || "");
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return h.indexOf("video_url") >= 0 ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "X1Hub", link: durl, mediaType: "movie",
      episodeItems: [] };
  }
  var name = clean(fvVal(html, "video_title")) || clean((html.match(/<title>([^<]+)/i) || [])[1] || "X1Hub");
  name = name.replace(/\s*-\s*❤️️?\s*X1HUB\s*❤️️?\s*$/i, "").trim();
  var pic = absUrl(fvVal(html, "preview_url") || (html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var lic = fvVal(html, "license_code");
  var cands = [];
  var pushU = function (u) { u = absUrl(kvsDecode(u, lic)); if (u && /\.mp4/i.test(u) && cands.indexOf(u) < 0) cands.push(u); };
  pushU(fvVal(html, "video_url"));
  for (var i = 1; i <= 4; i++) pushU(fvVal(html, "video_alt_url" + (i === 1 ? "" : i)));
  pushU(fvVal(html, "event_reporting2"));
  var lines = [];
  var seenFile = {};
  for (var ci = 0; ci < cands.length; ci++) {
    var u = cands[ci];
    var fn = (u.match(/\/([^/]+\.mp4)/i) || [])[1] || u;
    if (seenFile[fn]) continue;
    seenFile[fn] = true;
    var pm = u.match(/_(\d{3,4})p\.mp4/i);
    var realH = await probeTkhd(u, durl);
    var hh = realH || (pm ? parseInt(pm[1], 10) : 0);
    lines.push({ label: hh ? hh + "p" : "原画", h: hh, url: u });
  }
  var hi = lines.filter(function (l) { return l.h >= 720; });
  var use = hi.length ? hi : lines.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
  use.sort(function (a, b) { return b.h - a.h; });
  var episodes = use.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": ZH + "/" } };
  });
  var genreItems = [];
  var gseen = {};
  var catNames = t(fvVal(html, "video_categories")).split(",").map(function (x) { return clean(x); }).filter(Boolean);
  for (var gi = 0; gi < catNames.length; gi++) {
    var en = catNames[gi];
    var slug = CAT_BY_EN[en];
    var zhName = slug ? (CAT_OPTS.filter(function (o) { return o.value === slug; })[0] || {}).title || en : en;
    if (gseen[zhName]) continue;
    gseen[zhName] = true;
    genreItems.push({ id: slug ? ZH + "/categories/" + slug + "/" : en, title: zhName, link: slug ? ZH + "/categories/" + slug + "/" : ZH + "/search/" + encodeURIComponent(en) + "/" });
  }
  var peoples = [];
  var modelNames = t(fvVal(html, "video_models")).split(",").map(function (x) { return clean(x); }).filter(Boolean);
  for (var pi = 0; pi < modelNames.length; pi++) {
    var mn = modelNames[pi];
    var mslug = MODEL_BY_NAME[mn];
    peoples.push({ id: mslug ? ZH + "/models/" + mslug + "/" : mn, title: mn, name: mn, link: mslug ? ZH + "/models/" + mslug + "/" : ZH + "/search/" + encodeURIComponent(mn) + "/", role: "演员" });
  }
  var ret = { id: durl, type: "detail", title: name, posterPath: pic, coverUrl: pic, backdropPath: pic,
    description: name, link: durl, mediaType: "movie", episodeItems: episodes };
  if (genreItems.length) ret.genreItems = genreItems;
  if (peoples.length) ret.peoples = peoples;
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
