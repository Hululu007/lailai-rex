// HornyLeak for REX (lai_hornyleak v1.0.0)
// 2026-12-08 新增（猫源 py_hornyleak 已真机确认分类/播放后同步）：hornyleak.tv KVS 站。
// 最新/热门/高分 + 分类/模特/标签筛选枚举（站方真实分类枚举）；
// 播放链：详情 → /embed/<id> → hdplayer.gives/embed/<code> → HLS 主单真实档位，
// 变体直出；hdplayer 主单令牌绑定铸造出口，整链同一出口（直连链优先，中转链兜底）。

var SITE = "https://www.hornyleak.tv";
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
var DFETCH = "https://f4-sess-acme-a76e1.vercel.app/api/dfetch?u=";

WidgetMetadata = {
  id: "lai_hornyleak",
  title: "HornyLeak",
  description: "HornyLeak：最新/热门/高分 + 分类/模特/标签筛选，HLS 真实档位可选",
  author: "lai",
  version: "1.0.2",
  requiredVersion: "0.0.1",
  site: SITE,
  detailCacheDuration: 180,
  modules: [
    { title: "最新", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "分类", type: "constant", value: "/latest-updates/" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "今日热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "分类", type: "constant", value: "/most-popular/?sort_by=video_viewed_today" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "本周热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "分类", type: "constant", value: "/most-popular/?sort_by=video_viewed_week" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "本月热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "分类", type: "constant", value: "/most-popular/?sort_by=video_viewed_month" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "热门", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "分类", type: "constant", value: "/most-popular/" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "高分", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "分类", type: "constant", value: "/top-rated/" },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "分类", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "分类", type: "enumeration", value: "/categories/asian/", enumOptions: [ { title: "Riding", value: "/categories/riding/" }, { title: "Dildo", value: "/categories/dildo/" }, { title: "BlowJob", value: "/categories/blowjob/" }, { title: "Asian", value: "/categories/asian/" }, { title: "ANAL", value: "/categories/anal/" }, { title: "MASTURBATION", value: "/categories/masturbation/" }, { title: "DoggyStyle", value: "/categories/doggystyle/" }, { title: "Sex", value: "/categories/sex/" }, { title: "Threesome", value: "/categories/threesome/" }, { title: "BBC", value: "/categories/bbc/" }, { title: "Foursome", value: "/categories/foursome/" }, { title: "Try On Haul", value: "/categories/try-on-haul/" } ] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "模特", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "模特", type: "enumeration", value: "/models/comatozze-porn/", enumOptions: [ { title: "Comatozze", value: "/models/comatozze-porn/" }, { title: "Gattouz0", value: "/models/gattouz0-videos/" }, { title: "Johnny Sins", value: "/models/johnny-sins-porn/" }, { title: "sophieraiin", value: "/models/sophieraiin/" }, { title: "Mia Malkova", value: "/models/mia-malkova-porn/" }, { title: "Bonnie Blue", value: "/models/bonnie-blue/" }, { title: "Alanna Pow", value: "/models/alanna-pow-porn/" }, { title: "Lena The Plug", value: "/models/lena-the-plug/" }, { title: "Tru Kait", value: "/models/tru-kait/" }, { title: "Secret Therapy", value: "/models/secret-therapy/" }, { title: "Arikytsya", value: "/models/arikytsya/" }, { title: "Ellaalexandraxo", value: "/models/ellaalexandraxo/" }, { title: "Lillian Phillips", value: "/models/lillian-phillips/" }, { title: "Iris Rodriguez", value: "/models/iris-rodriguez/" }, { title: "Frances Bentley", value: "/models/frances-bentley/" }, { title: "Ruth Lee", value: "/models/ruth-lee/" }, { title: "Sky Bri", value: "/models/sky-bri-porn/" }, { title: "Lexis Wilson", value: "/models/lexis-wilson/" }, { title: "Sisi Rose", value: "/models/sisi-rose/" }, { title: "Caryn Beaumont", value: "/models/caryn-beaumont/" }, { title: "Madiiitay", value: "/models/madiiitay/" }, { title: "Girthmasterr", value: "/models/girthmasterr/" }, { title: "Raissa Bellini", value: "/models/raissa-bellini-porn/" }, { title: "SsamiBaby", value: "/models/ssamibaby/" }, { title: "Elly Clutch", value: "/models/elly-clutch-porn/" }, { title: "Dan Dangler", value: "/models/dan-dangler/" }, { title: "Auhneesh Nicole", value: "/models/auhneesh-nicole/" }, { title: "Hannah Jo", value: "/models/hannah-jo/" }, { title: "Isabelle Eleanore", value: "/models/isabelle-eleanore/" }, { title: "Emily Black", value: "/models/emily-black/" }, { title: "Holly Brougham", value: "/models/holly-brougham/" }, { title: "Brenda Trindade", value: "/models/brenda-trindade/" }, { title: "Melissa Stratton", value: "/models/melissa-stratton/" }, { title: "Jadeteen", value: "/models/jadeteen/" }, { title: "Elina Lizz", value: "/models/elina-lizz/" }, { title: "Yasmina Khan", value: "/models/yasmina-khan/" }, { title: "Kali Roses", value: "/models/kali-roses/" }, { title: "Angela White", value: "/models/angela-white/" }, { title: "Seo Ahn", value: "/models/seo-ahn/" }, { title: "Melztube", value: "/models/melztube/" }, { title: "Dainty Wilder", value: "/models/dainty-wilder/" }, { title: "Autumn Falls", value: "/models/autumn-falls/" }, { title: "Vanessa Bohorquez", value: "/models/vanessa-bohorquez/" }, { title: "Camilla Araujo", value: "/models/camilla-araujo/" }, { title: "Mia Monroe", value: "/models/mia-monroe/" }, { title: "Martina Smeraldi", value: "/models/martina-smeraldi/" }, { title: "Steffy Moreno", value: "/models/steffy-moreno/" }, { title: "Brattygbaby", value: "/models/brattygbaby/" }, { title: "JackAndJill", value: "/models/jackandjill/" }, { title: "Jakara Mitchell", value: "/models/jakara-mitchell/" }, { title: "Queen Kalin", value: "/models/queen-kalin/" }, { title: "Bearuby", value: "/models/bearuby/" }, { title: "Anna Ralphs", value: "/models/anna-ralphs/" }, { title: "Kayley Gunner", value: "/models/kayley-gunner/" }, { title: "Reislin", value: "/models/reislin/" }, { title: "Vivian Taylor", value: "/models/vivian-taylor/" }, { title: "Rebecca McLeod", value: "/models/rebecca-mcleod/" }, { title: "Tanababyxo", value: "/models/tanababyxo/" }, { title: "Yunadoll", value: "/models/yunadoll/" }, { title: "Alyx Star", value: "/models/alyx-star/" }, { title: "Gracewearslace", value: "/models/gracewearslace/" }, { title: "Autumren", value: "/models/autumren/" }, { title: "Okichloeo", value: "/models/okichloeo/" }, { title: "Emily Rinaudo", value: "/models/emily-rinaudo/" }, { title: "Bronwin Aurora", value: "/models/bronwin-aurora/" }, { title: "Violet Myers", value: "/models/violet-myers/" }, { title: "Lilkittylee", value: "/models/lilkittylee-porn/" }, { title: "Cassie Lenoir", value: "/models/cassie-lenoir/" }, { title: "Rosie Rider", value: "/models/rosie-rider/" }, { title: "Angel Youngs", value: "/models/angel-youngs/" }, { title: "AnissaMiller", value: "/models/anissamiller/" }, { title: "Mia Melano", value: "/models/mia-melano/" }, { title: "Briellah", value: "/models/briellah/" }, { title: "Madison Moores", value: "/models/madison-moores/" }, { title: "Sweetie Fox", value: "/models/sweetie-fox/" }, { title: "ScarlettKissesXO", value: "/models/scarlettkissesxo/" }, { title: "Skylar Blue", value: "/models/skylar-blue/" }, { title: "Utahjaz", value: "/models/utahjaz/" }, { title: "SolaZola", value: "/models/solazola/" }, { title: "Minitinah02", value: "/models/minitinah02/" }, { title: "Olivia Mae", value: "/models/olivia-mae/" }, { title: "Jameliz", value: "/models/jameliz/" }, { title: "Tameeka Kerr", value: "/models/tameeka-kerr/" }, { title: "Ruby Grant", value: "/models/ruby-grant/" }, { title: "Zoeneli", value: "/models/zoeneli/" }, { title: "Zoey Di Giacomo", value: "/models/zoey-di-giacomo/" }, { title: "Princess Emily", value: "/models/princess-emily/" }, { title: "Sofia Rodriguez", value: "/models/sofia-rodriguez/" }, { title: "Alaska Clarke", value: "/models/alaska-clarke/" }, { title: "JadehubX", value: "/models/jadehubx/" }, { title: "Lucy Mochi", value: "/models/lucy-mochi/" }, { title: "Kate Kuray", value: "/models/kate-kuray/" }, { title: "Kikikattan", value: "/models/kikikattan/" }, { title: "Blondeadobo", value: "/models/blondeadobo/" }, { title: "Skylarmaexo", value: "/models/skylarmaexo/" }, { title: "Abella Danger", value: "/models/abella-danger/" }, { title: "Eden Ivy", value: "/models/eden-ivy/" }, { title: "Lil Milk", value: "/models/lil-milk/" }, { title: "Lena Paul", value: "/models/lena-paul/" }, { title: "Nefernik", value: "/models/nefernik/" }, { title: "Sophia Isabella", value: "/models/sophia-isabella/" }, { title: "Ashley Aoky", value: "/models/ashley-aoky/" }, { title: "Littlepolishangel", value: "/models/littlepolishangel/" }, { title: "Lela Sohna", value: "/models/lela-sohna/" }, { title: "Callmeslooo", value: "/models/callmeslooo/" }, { title: "Bunny Umi", value: "/models/bunny-umi/" }, { title: "Koda Monroe", value: "/models/koda-monroe/" }, { title: "Hope Heaven", value: "/models/hope-heaven/" }, { title: "Ariana Van X", value: "/models/ariana-van-x/" }, { title: "Cocoyogi", value: "/models/cocoyogi/" }, { title: "Lu2hot", value: "/models/lu2hot/" }, { title: "Hazey Haley", value: "/models/hazey-haley/" }, { title: "Lanah Cherry", value: "/models/lanah-cherry/" }, { title: "Hailey Rose", value: "/models/hailey-rose/" }, { title: "Amber Ajami", value: "/models/amber-ajami/" }, { title: "Leolulu", value: "/models/leolulu/" }, { title: "Cam Nair", value: "/models/cam-nair/" }, { title: "Sharnaxo", value: "/models/sharnaxo/" }, { title: "Katiana Kay", value: "/models/katiana-kay/" }, { title: "Daniela Antury", value: "/models/daniela-antury/" }, { title: "Ambie Bambii", value: "/models/ambie-bambii/" }, { title: "Ava Nicks", value: "/models/ava-nicks/" }, { title: "Bambi Brooks", value: "/models/bambi-brooks/" }, { title: "Csblondebombshell", value: "/models/csblondebombshell/" }, { title: "Mizukawa Sumire", value: "/models/mizukawa-sumire/" }, { title: "Ellie Nova", value: "/models/ellie-nova/" }, { title: "Louisa Rain", value: "/models/louisa-rain/" }, { title: "Savannah Bond", value: "/models/savannah-bond/" }, { title: "Lia Engel", value: "/models/lia-engel/" }, { title: "Breckie Hill", value: "/models/breckie-hill/" }, { title: "Agatha Vega", value: "/models/agatha-vega/" }, { title: "Mia Bailey", value: "/models/mia-bailey/" }, { title: "Lana Rhoades", value: "/models/lana-rhoades/" }, { title: "Ava Amira", value: "/models/ava-amira/" }, { title: "Wett Melons", value: "/models/wett-melons/" }, { title: "Halli N Lover", value: "/models/halli-n-lover/" }, { title: "Rose Hart", value: "/models/rose-hart/" }, { title: "La Petite Ange", value: "/models/la-petite-ange/" }, { title: "Sara Diamante", value: "/models/sara-diamante/" }, { title: "Badgirl Sandra", value: "/models/badgirl-sandra/" }, { title: "Layladeline", value: "/models/layladeline/" }, { title: "Powerpufgalz", value: "/models/powerpufgalz/" }, { title: "Rikakodesu", value: "/models/rikakodesu/" }, { title: "Kelsi Monroe", value: "/models/kelsi-monroe/" }, { title: "Madison_Skyy", value: "/models/madison-skyy/" }, { title: "Shay Bri", value: "/models/shay-bri/" }, { title: "Fallonlovexo", value: "/models/fallonlovexo/" }, { title: "Stella Violet", value: "/models/stella-violet/" }, { title: "Khloe Knowles", value: "/models/khloe-knowles/" }, { title: "Kazumi", value: "/models/kazumi/" }, { title: "Bryce Adams", value: "/models/bryce-adams/" }, { title: "Therealbrittfit", value: "/models/therealbrittfit/" }, { title: "Maddie Wren", value: "/models/maddie-wren/" }, { title: "Sophie Rain", value: "/models/sophie-rain/" }, { title: "Jessenia Rebecca", value: "/models/jessenia-rebecca/" }, { title: "Mayseeds", value: "/models/mayseeds/" }, { title: "McKinley Richardson", value: "/models/mckinley-richardson/" }, { title: "Camila Elle", value: "/models/camila-elle/" }, { title: "Daisy Drew", value: "/models/daisy-drew/" }, { title: "Alpha Luke", value: "/models/alpha-luke/" }, { title: "Waifumiia", value: "/models/waifumiia/" }, { title: "Lilylanes", value: "/models/lilylanes/" }, { title: "Blake Blossom", value: "/models/blake-blossom/" }, { title: "Jasminx", value: "/models/jasminx/" }, { title: "Erin Mia James", value: "/models/erin-mia-james/" }, { title: "Toni Camille", value: "/models/toni-camille/" }, { title: "Trippie Bri", value: "/models/trippie-bri/" }, { title: "Cassie2Sassy", value: "/models/cassie2sassy/" }, { title: "Willow Ryder", value: "/models/willow-ryder/" }, { title: "Anastangel", value: "/models/anastangel/" }, { title: "Lilbabymj", value: "/models/lilbabymj/" }, { title: "Angie Faith", value: "/models/angie-faith/" }, { title: "Hot4lexi", value: "/models/hot4lexi/" }, { title: "Julia Lyn", value: "/models/julia-lyn/" }, { title: "Dani Day", value: "/models/dani-day/" }, { title: "Cherry Lace", value: "/models/cherry-lace/" }, { title: "Piper Rockelle", value: "/models/piper-rockelle/" }, { title: "Gabbie Carter", value: "/models/gabbie-carter/" }, { title: "Meagan Moore", value: "/models/meagan-moore/" }, { title: "Lila Geller", value: "/models/lila-geller/" }, { title: "Lily Alcott", value: "/models/lily-alcott/" }, { title: "Tami Tsunami", value: "/models/tami-tsunami/" }, { title: "Kathleen Glawe", value: "/models/kathleen-glawe/" }, { title: "EmilyRayxo", value: "/models/emilyrayxo/" }, { title: "Thatyoungblonde", value: "/models/thatyoungblonde/" }, { title: "Hayley Davies", value: "/models/hayley-davies/" }, { title: "Eva Elfie", value: "/models/eva-elfie/" }, { title: "Riley Reid", value: "/models/riley-reid/" }, { title: "Elle Brooke", value: "/models/elle-brooke/" }, { title: "Michelle Rabbit", value: "/models/michelle-rabbit/" }, { title: "Jessy Ren", value: "/models/jessy-ren/" }, { title: "Carolina Guerrero", value: "/models/carolina-guerrero/" }, { title: "Lilahanne", value: "/models/lilahanne/" }, { title: "Morgpie", value: "/models/morgpie/" }, { title: "MewSlut", value: "/models/mewslut/" }, { title: "Salarrea", value: "/models/salarrea/" }, { title: "Sara Retali", value: "/models/sara-retali/" }, { title: "Emma Lvxx", value: "/models/emma-lvxx/" }, { title: "Karol Rosado", value: "/models/karol-rosado/" }, { title: "Desiree Desire", value: "/models/desiree-desire/" }, { title: "Joseydaniels", value: "/models/joseydaniels/" }, { title: "Starrysigh", value: "/models/starrysigh/" }, { title: "Itsmecat", value: "/models/itsmecat/" }, { title: "Izzy Green", value: "/models/izzy-green/" }, { title: "Brandy Renee", value: "/models/brandy-renee/" }, { title: "Vega Thompson", value: "/models/vega-thompson/" }, { title: "Mckinzie Valdez", value: "/models/mckinzie-valdez/" }, { title: "Veronica Perasso", value: "/models/veronica-perasso/" }, { title: "Melody Marks", value: "/models/melody-marks/" }, { title: "Lexis Star", value: "/models/lexis-star/" }, { title: "Aeries Steele", value: "/models/aeries-steele/" }, { title: "Alina Lopez", value: "/models/alina-lopez/" }, { title: "Nora Rose", value: "/models/nora-rose/" }, { title: "Miss Lexa", value: "/models/miss-lexa/" }, { title: "Stefanie Knight", value: "/models/stefanie-knight/" }, { title: "Nany Palacio", value: "/models/nany-palacio/" }, { title: "Mikaela Testa", value: "/models/mikaela-testa/" }, { title: "Zoey Uso", value: "/models/zoey-uso/" }, { title: "Kbbaby", value: "/models/kbbaby/" }, { title: "Shirley Musk", value: "/models/shirley-musk/" }, { title: "Chloe Wildd", value: "/models/chloe-wildd/" }, { title: "Madison Ivy", value: "/models/madison-ivy/" }, { title: "Kandjbaby", value: "/models/kandjbaby/" }, { title: "Nacre Victoire", value: "/models/nacre-victoire/" }, { title: "Hentaileah", value: "/models/hentaileah/" }, { title: "Corinna Kopf", value: "/models/corinna-kopf-porn/" }, { title: "Lola Cheeks", value: "/models/lola-cheeks/" }, { title: "Gal Ritchie", value: "/models/gal-ritchie/" }, { title: "Rosaline Dawnx", value: "/models/rosaline-dawnx/" }, { title: "Violet Grey", value: "/models/violet-grey/" }, { title: "Emma Spice", value: "/models/emma-spice/" }, { title: "Chloe Lamb", value: "/models/chloe-lamb/" }, { title: "Graciebon", value: "/models/graciebon/" }, { title: "Ruivaisabel", value: "/models/ruivaisabel/" }, { title: "Arizona Sky", value: "/models/arizona-sky/" }, { title: "Mckenzi Mason", value: "/models/mckenzi-mason/" }, { title: "Cynthia Abramson", value: "/models/cynthia-abramson/" }, { title: "KittieBabyXXX", value: "/models/kittiebabyxxx/" }, { title: "Kaelee Rene", value: "/models/kaelee-rene/" }, { title: "Ema Karter", value: "/models/ema-karter/" }, { title: "MsSethi", value: "/models/mssethi/" }, { title: "Karli Mergenthaler", value: "/models/karli-mergenthaler/" }, { title: "Monica.Minx", value: "/models/monica-minx/" }, { title: "GuessWhoX2", value: "/models/guesswhox2/" }, { title: "Eimigirl", value: "/models/eimigirl/" }, { title: "Poppi Louiz", value: "/models/poppi-louiz/" }, { title: "Vietbunny", value: "/models/vietbunny/" }, { title: "Belle Olivia", value: "/models/belle-olivia/" }, { title: "Hanna Miller", value: "/models/hanna-miller/" }, { title: "Mymyglows", value: "/models/mymyglows/" }, { title: "Amouranth", value: "/models/amouranth/" }, { title: "Kattedoll", value: "/models/kattedoll/" }, { title: "Chloe Chevalier", value: "/models/chloe-chevalier/" }, { title: "Anya Matusevich", value: "/models/anya-matusevich/" }, { title: "Luna Lovekiss", value: "/models/luna-lovekiss/" }, { title: "Nala Fitness", value: "/models/nala-fitness/" }, { title: "Roxie Sinner", value: "/models/roxie-sinner/" }, { title: "TheIvoryFox", value: "/models/theivoryfox/" }, { title: "Sarah Henderson", value: "/models/sarah-henderson/" }, { title: "Abigaiil Morris", value: "/models/abigaiil-morris/" }, { title: "Rosaline Dawn", value: "/models/rosaline-dawn/" }, { title: "Lia Lin", value: "/models/lia-lin/" }, { title: "Sabrina Cortez", value: "/models/sabrina-cortez/" }, { title: "Molly Little", value: "/models/molly-little/" }, { title: "Vivienne Vo", value: "/models/vivienne-vo/" }, { title: "Paige Insco", value: "/models/paige-insco/" }, { title: "Darla Pursley", value: "/models/darla-pursley/" }, { title: "Puertorican Lexy", value: "/models/puertorican-lexy/" }, { title: "Chloe Yummy", value: "/models/chloe-yummy/" }, { title: "Lov3lychick", value: "/models/lov3lychick/" }, { title: "Kassie Walls", value: "/models/kassie-walls/" }, { title: "Arabella Mia", value: "/models/arabella-mia/" }, { title: "Anjessiee", value: "/models/anjessiee/" }, { title: "Rossa Vaxx", value: "/models/rossa-vaxx/" }, { title: "Kinsley Wyatt", value: "/models/kinsley-wyatt/" }, { title: "Naomi Soraya", value: "/models/naomi-soraya/" }, { title: "Chloe Surreal", value: "/models/chloe-surreal/" }, { title: "Anna Arango", value: "/models/anna-arango/" }, { title: "Hirawme", value: "/models/hirawme/" }, { title: "Lilou Danero", value: "/models/lilou-danero/" }, { title: "Taylor Banks", value: "/models/taylor-banks/" }, { title: "Rissa May", value: "/models/rissa-may/" }, { title: "Amber Marie", value: "/models/amber-marie/" }, { title: "TrixieBoo21", value: "/models/trixieboo21/" }, { title: "MilaMuse", value: "/models/milamuse/" }, { title: "Lacamilacruzz", value: "/models/lacamilacruzz/" }, { title: "Tyler Idol", value: "/models/tyler-idol/" }, { title: "Ellie Leen", value: "/models/ellie-leen/" }, { title: "AndreasPrivate", value: "/models/andreasprivate/" }, { title: "Kera Bear", value: "/models/kera-bear/" }, { title: "Maddie Price", value: "/models/maddie-price/" }, { title: "BlondeMauiGirl", value: "/models/blondemauigirl/" }, { title: "MiniLilly", value: "/models/minililly/" }, { title: "Jules Ari", value: "/models/jules-ari/" }, { title: "Lovely_Megan20", value: "/models/lovely-megan20/" }, { title: "Brunnettebaby", value: "/models/brunnettebaby/" }, { title: "Veronica Diaz", value: "/models/veronica-diaz/" }, { title: "Ester Muniz", value: "/models/ester-muniz/" }, { title: "ForestFaye", value: "/models/forestfaye/" }, { title: "Beatrice Segreti", value: "/models/beatrice-segreti/" }, { title: "Angelbaexo", value: "/models/angelbaexo/" }, { title: "Melanie Marie", value: "/models/melanie-marie/" }, { title: "Hooneyydeww", value: "/models/hooneyydeww/" }, { title: "Effycutiexx", value: "/models/effycutiexx/" }, { title: "Ava_delightt", value: "/models/ava-delightt/" }, { title: "Veronica Grace", value: "/models/veronica-grace/" }, { title: "Bunny Una", value: "/models/bunny-una/" }, { title: "LaSirena69", value: "/models/lasirena69/" }, { title: "HelloLimoon", value: "/models/hellolimoon/" }, { title: "Rita Faez", value: "/models/rita-faez/" }, { title: "Keniamusicr", value: "/models/keniamusicr/" }, { title: "Demon Mika", value: "/models/demon-mika/" }, { title: "Chloe Amour", value: "/models/chloe-amour/" }, { title: "Oliviamaebae", value: "/models/oliviamaebae/" }, { title: "Honeyy Brooks", value: "/models/honeyy-brooks/" }, { title: "MsLunaRose", value: "/models/mslunarose/" }, { title: "Annabella Sinclair", value: "/models/annabella-sinclair/" }, { title: "Love Lilah", value: "/models/love-lilah/" }, { title: "Bbyxcherryvip", value: "/models/bbyxcherryvip/" }, { title: "Urfavbellabby", value: "/models/urfavbellabby/" } ] },
      { name: "page", title: "页码", type: "page", value: "1" } ] },
    { title: "标签", functionName: "loadList", cacheDuration: 180, params: [
      { name: "path", title: "标签", type: "enumeration", value: "/tags/big-ass/", enumOptions: [ { title: "Amateur", value: "/tags/amateur/" }, { title: "Backshots", value: "/tags/backshots/" }, { title: "Balcony", value: "/tags/balcony/" }, { title: "Bathroom", value: "/tags/bathroom/" }, { title: "BBC", value: "/tags/bbc/" }, { title: "Bdsm", value: "/tags/bdsm/" }, { title: "Beach", value: "/tags/beach/" }, { title: "Big Ass", value: "/tags/big-ass/" }, { title: "Big Boobs", value: "/tags/big-boobs/" }, { title: "Bikini", value: "/tags/bikini/" }, { title: "Blonde", value: "/tags/blonde/" }, { title: "Blowketing", value: "/tags/blowketing/" }, { title: "British", value: "/tags/british/" }, { title: "Brunette", value: "/tags/brunette/" }, { title: "BWC", value: "/tags/bwc/" }, { title: "Car", value: "/tags/car/" }, { title: "Casting", value: "/tags/casting/" }, { title: "Cheating", value: "/tags/cheating/" }, { title: "Cosplay", value: "/tags/cosplay/" }, { title: "Couch", value: "/tags/couch/" }, { title: "Couple Swap", value: "/tags/couple-swap/" }, { title: "Creampie", value: "/tags/creampie/" }, { title: "Cuckold", value: "/tags/cuckold/" }, { title: "Cum In Face", value: "/tags/cum-in-face/" }, { title: "Cum In Mouth", value: "/tags/cum-in-mouth/" }, { title: "Cum on Ass", value: "/tags/cum-on-ass/" }, { title: "Cum on Boobs", value: "/tags/cum-on-boobs/" }, { title: "Cumshot", value: "/tags/cumshot/" }, { title: "Curly", value: "/tags/curly/" }, { title: "Delivery", value: "/tags/delivery/" }, { title: "Double Penetration", value: "/tags/double-penetration/" }, { title: "Dress", value: "/tags/dress/" }, { title: "Face Fucking", value: "/tags/face-fucking/" }, { title: "Fishnet", value: "/tags/fishnet/" }, { title: "Footjob", value: "/tags/footjob/" }, { title: "Free Use", value: "/tags/free-use/" }, { title: "Gangbang", value: "/tags/gangbang/" }, { title: "Glasses", value: "/tags/glasses/" }, { title: "Gta 6", value: "/tags/gta-6/" }, { title: "Gym", value: "/tags/gym/" }, { title: "Hotel", value: "/tags/hotel/" }, { title: "Housewife", value: "/tags/housewife/" }, { title: "Interview", value: "/tags/interview/" }, { title: "Italian", value: "/tags/italian/" }, { title: "Jacuzzi", value: "/tags/jacuzzi/" }, { title: "Kitchen", value: "/tags/kitchen/" }, { title: "Latex", value: "/tags/latex/" }, { title: "Latina", value: "/tags/latina/" }, { title: "Lingerie", value: "/tags/lingerie/" }, { title: "Maid", value: "/tags/maid/" }, { title: "Massage", value: "/tags/massage/" }, { title: "Milf", value: "/tags/milf/" }, { title: "Mirror", value: "/tags/mirror/" }, { title: "Missionary", value: "/tags/missionary/" }, { title: "Moaning", value: "/tags/moaning/" }, { title: "Neighbor", value: "/tags/neighbor/" }, { title: "Nurse", value: "/tags/nurse/" }, { title: "Oily", value: "/tags/oily/" }, { title: "Omegle", value: "/tags/omegle/" }, { title: "OmeTV", value: "/tags/ometv/" }, { title: "Orgy", value: "/tags/orgy/" }, { title: "Outdoor", value: "/tags/outdoor/" }, { title: "PAWG", value: "/tags/pawg/" }, { title: "Petite", value: "/tags/petite/" }, { title: "Poolside", value: "/tags/poolside/" }, { title: "POV", value: "/tags/pov/" }, { title: "Public", value: "/tags/public/" }, { title: "Redhead", value: "/tags/redhead/" }, { title: "Restrained", value: "/tags/restrained/" }, { title: "Sauna", value: "/tags/sauna/" }, { title: "Secretary", value: "/tags/secretary/" }, { title: "Shower", value: "/tags/shower/" }, { title: "Side Fuck", value: "/tags/side-fuck/" }, { title: "Skirt", value: "/tags/skirt/" }, { title: "Solo", value: "/tags/solo/" }, { title: "Squirt", value: "/tags/squirt/" }, { title: "Standing", value: "/tags/standing/" }, { title: "Stepbro", value: "/tags/stepbro/" }, { title: "Stepdad", value: "/tags/stepdad/" }, { title: "Stepmom", value: "/tags/stepmom/" }, { title: "Stepsister", value: "/tags/stepsister/" }, { title: "Stepson", value: "/tags/stepson/" }, { title: "Stockings", value: "/tags/stockings/" }, { title: "Stranger", value: "/tags/stranger/" }, { title: "Swedish", value: "/tags/swedish/" }, { title: "Tan Lines", value: "/tags/tan-lines/" }, { title: "Tattooed", value: "/tags/tattooed/" }, { title: "Teacher", value: "/tags/teacher/" }, { title: "Teen", value: "/tags/teen/" }, { title: "Tits Fuck", value: "/tags/tits-fuck/" }, { title: "Vacation", value: "/tags/vacation/" }, { title: "Yoga", value: "/tags/yoga/" } ] },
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
  var headers = { "User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9" };
  if (referer) headers.Referer = referer;
  if (jinaHtml) headers["x-respond-with"] = "html";
  var res = await Widget.http.get(url, { headers: headers, timeout: 20000 });
  return bodyOf(res);
}
function parseOk(parsed) { return Array.isArray(parsed) ? parsed.length > 0 : !!parsed; }
async function fetchParsed(url, parser) {
  var legs = [
    function () { return fetchOnce(url, SITE + "/"); },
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
    if (parseOk(parsed)) return parsed;
  }
  return last;
}
function parseCards(html) {
  var list = [];
  var seen = {};
  var re = /<a[^>]+href="(https:\/\/www\.hornyleak\.tv\/video\/\d+\/[^"]+)"[^>]*>/gi;
  var m;
  while ((m = re.exec(html)) !== null) {
    var id = m[1];
    if (seen[id]) continue;
    var win = html.slice(m.index, m.index + 2600);
    var title = clean((m[0].match(/title="([^"]+)"/i) || [])[1] || (win.match(/<img[^>]+alt="([^"]+)"/i) || [])[1] || "");
    if (!title) continue;
    var imgTag = (win.match(/<img[^>]+>/i) || [])[0] || "";
    var pic = (imgTag.match(/src="(https:[^"]+)"/i) || imgTag.match(/data-webp="([^"]+)"/i) || imgTag.match(/data-original="([^"]+)"/i) || [])[1] || "";
    if (/\/contents\/models\//i.test(pic)) pic = "";
    seen[id] = true;
    list.push({ id: id, type: "url", title: title, posterPath: absUrl(pic), coverUrl: absUrl(pic), backdropPath: absUrl(pic), link: id, description: "", mediaType: "movie" });
  }
  return list;
}
async function loadList(params) {
  params = params || {};
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  var path = t(params.path || "/latest-updates/");
  if (/^https?:\/\//i.test(path)) path = path.replace(/^https?:\/\/[^/]+/, "");
  var q = path.indexOf("?");
  var url = q >= 0
    ? SITE + path.slice(0, q) + (page > 1 ? page + "/" : "") + path.slice(q)
    : SITE + path + (page > 1 ? page + "/" : "");
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
async function search(params) {
  params = params || {};
  var wd = t(params.keyword || params.wd || "");
  var page = Math.max(1, parseInt(params.page, 10) || 1);
  if (!wd) return [];
  var url = SITE + "/search/" + encodeURIComponent(wd) + "/" + (page > 1 ? page + "/" : "");
  var list = await fetchParsed(url, parseCards);
  return list || [];
}
function resolveUrl(rel, base) {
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
function parseMasterLines(mt, master) {
  if (!mt || mt.indexOf("#EXTM3U") < 0) return null;
  var ml = mt.split("\n");
  var vars = [];
  for (var i = 0; i < ml.length; i++) {
    var mm = ml[i].match(/RESOLUTION=(\d+)x(\d+)/i);
    var nl = (ml[i + 1] || "").trim();
    if (nl && nl.charAt(0) !== "#") vars.push({ w: mm ? parseInt(mm[1], 10) : 0, h: mm ? parseInt(mm[2], 10) : 0, url: resolveUrl(nl, master) });
  }
  if (vars.length) {
    var hi = vars.filter(function (v) { return v.h >= 720; });
    var use = hi.length ? hi : vars.slice().sort(function (a, b) { return b.h - a.h; }).slice(0, 1);
    use.sort(function (a, b) { return b.h - a.h; });
    return use.map(function (v) { return { label: v.w && v.h && v.w < v.h ? v.w + "x" + v.h + "竖屏" : (v.h ? v.h + "p" : "HLS"), url: v.url }; });
  }
  return [{ label: "HLS", url: master }];
}
async function playChain(vid, viaRelay) {
  async function get(url, parser) {
    var html = "";
    try {
      html = viaRelay ? await fetchOnce(DFETCH + encodeURIComponent(url), "") : await fetchOnce(url, SITE + "/");
    } catch (e) { html = ""; }
    if (!html) return null;
    try { var p = parser(html); return parseOk(p) ? p : null; } catch (e) { return null; }
  }
  var emb = await get(SITE + "/embed/" + vid, function (h) { return h.indexOf("hdplayer") >= 0 ? h : null; });
  var hd = emb ? (emb.match(/https:\/\/hdplayer\.gives\/embed\/[A-Za-z0-9]+/) || [])[0] : "";
  if (!hd) return null;
  var ph = await get(hd, function (h) { return h.indexOf("sources") >= 0 ? h : null; });
  var master = ph ? (ph.match(/file\s*:\s*"(https:[^"]+)"/) || [])[1] : "";
  if (!master) return null;
  var mt = "";
  try {
    var mr = viaRelay
      ? await Widget.http.get(DFETCH + encodeURIComponent(master), { headers: { "User-Agent": UA }, timeout: 12000 })
      : await Widget.http.get(master, { headers: { "User-Agent": UA, Referer: hd }, timeout: 10000 });
    mt = bodyOf(mr);
  } catch (e) { mt = ""; }
  return parseMasterLines(mt, master) || [{ label: "HLS", url: master }];
}
async function loadDetail(link) {
  var durl = String((link && typeof link === "object") ? (link.link || link.id || "") : (link || ""));
  if (durl.indexOf("http") !== 0) durl = absUrl(durl);
  var html = await fetchParsed(durl, function (h) { return (h.indexOf("embed/") >= 0 || h.indexOf("og:title") >= 0) ? h : null; });
  if (!html) {
    return { id: durl, type: "detail", title: "HornyLeak", link: durl, mediaType: "movie", episodeItems: [] };
  }
  var name = clean((html.match(/og:title" content="([^"]+)"/i) || [])[1] || (html.match(/<title>([^<]+)/i) || [])[1] || "HornyLeak");
  var pic = absUrl((html.match(/og:image" content="([^"]+)"/i) || [])[1] || "");
  var vid = (durl.match(/\/video\/(\d+)\//) || [])[1] || "";
  var lines = [];
  if (vid) lines = (await playChain(vid, false)) || (await playChain(vid, true)) || [];
  var episodes = lines.map(function (l) {
    return { id: durl + "@@" + l.label, type: "url", title: l.label, videoUrl: l.url, playerType: "system",
      customHeaders: { "User-Agent": UA, "Referer": "https://hdplayer.gives/" } };
  });
  // scope taxonomy anchors to the info block (related-video cards carry their own anchors)
  var infoHtml = html;
  var relIdx = infoHtml.search(/Related Videos|list_videos_related/i);
  if (relIdx > 0) infoHtml = infoHtml.slice(0, relIdx);
  var genreItems = [];
  var gseen = {};
  var gre = /<a[^>]+href="(?:https:\/\/www\.hornyleak\.tv)?\/(categories|tags)\/([a-z0-9-]+)\/"[^>]*>([^<]{1,40})</gi;
  var gm;
  while ((gm = gre.exec(infoHtml)) !== null) {
    var gkey = gm[1] + "/" + gm[2];
    if (gseen[gkey]) continue;
    gseen[gkey] = true;
    var gtitle = clean(gm[3]) || gm[2].replace(/-/g, " ");
    genreItems.push({ id: SITE + "/" + gkey + "/", title: gtitle, link: SITE + "/" + gkey + "/" });
  }
  var peoples = [];
  var pseen = {};
  var pre = /<a[^>]+href="(?:https:\/\/www\.hornyleak\.tv)?\/models\/([a-z0-9-]+)\/"[^>]*>([^<]{1,40})</gi;
  var pm;
  while ((pm = pre.exec(infoHtml)) !== null) {
    if (/^\d+$/.test(pm[1]) || pseen[pm[1]]) continue;
    pseen[pm[1]] = true;
    var pname = clean(pm[2]) || pm[1].replace(/-/g, " ");
    peoples.push({ id: SITE + "/models/" + pm[1] + "/", title: pname, name: pname, link: SITE + "/models/" + pm[1] + "/", role: "演员" });
  }
  var related = parseCards(html).filter(function (it) { return it.id !== durl; }).slice(0, 12);
  var ret = { id: durl, type: "detail", title: name, posterPath: pic, coverUrl: pic, backdropPath: pic,
    description: name, link: durl, mediaType: "movie", episodeItems: episodes };
  if (pic) ret.backdropPaths = [pic];
  if (genreItems.length) ret.genreItems = genreItems;
  if (peoples.length) ret.peoples = peoples;
  if (related.length) ret.relatedItems = related;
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
