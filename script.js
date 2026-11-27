/**
 * 越南春节文化之旅 | Hành trình khám phá văn hóa Tết Việt
 * script.js - Hỗ trợ song ngữ (Tiếng Trung 100% / Tiếng Việt 100%), Phát âm Web Speech API,
 * Thời gian biểu Tết, 12 hoạt động, 14 món ăn, So sánh 3 miền, So sánh Tết Việt - Trung,
 * Từ vựng 30 từ & Flashcard 3D, Lì xì, Trắc nghiệm 10 câu, Bài tập tổng hợp & Trò chơi 6 mảnh ghép nâng cấp.
 */

// ==================== 1. TOÀN BỘ DỮ LIỆU ĐA NGÔN NGỮ (I18N) ====================
let currentLang = (() => {
  try {
    const s = localStorage.getItem('tet_culture_lang');
    if (s === 'vi' || s === 'zh') return s;
  } catch (e) {}
  return 'zh';
})();
let speechRate = 1.0; // 1.0 = bình thường, 0.75 = chậm

const translations = {
  zh: {
    'nav.brand': '🌸 越南春节文化之旅',
    'nav.culture': '文化专题',
    'nav.s1': '01 - 春节概况',
    'nav.s2': '02 - 节前准备',
    'nav.s3': '03 - 除夕与新年',
    'nav.s4': '04 - 传统美食',
    'nav.s5': '05 - 地区特色',
    'nav.s6': '06 - 现代春节',
    'nav.s7cmp': '07 - 越中对比',
    'nav.s7': '中文学习',
    'nav.s8': '练习专区',
    'nav.s9': '越中对比',
    'nav.s10': '🎮 互动游戏',

    'bar.pinyin': '拼音标注',
    'bar.speedNormal': '🔈 正常语速',
    'bar.speedSlow': '🐢 慢速朗读 (0.75x)',

    'hero.eyebrow': '越南传统民俗文化专题',
    'hero.title': '越南春节文化之旅',
    'hero.desc': '从腊月祭灶到除夕团圆，从方形绿粽到南北年花，系统认识越南最隆重的传统农历新年，并对比越中春节文化异同。',
    'hero.cdTitle': '距离下一届越南农历正月初一（2027丁未年）还有',
    'hero.cta1': '开始探索　↓',
    'hero.cta2': '越中春节对比',

    'cd.d': '天',
    'cd.h': '时',
    'cd.m': '分',
    'cd.s': '秒',

    'common.listen': '🔊 朗读',
    'common.more': '🔍 查看文化详解与口语例句 →',

    // Section 1
    's1.kicker': '第一部分 - 春节概况',
    's1.title': '越南春节概况与文化意义',
    's1.tts': '春节，越南语称为 Tết Nguyên Đán，是越南一年之中最隆重、最具代表性的传统节日。它源于稻作农耕文明，象征辞旧迎新，也深刻承载着家庭团圆、敬祖感恩与祈求新年平安顺遂的精神价值。',
    's1.intro': '春节，越南语称为 <b>Tết Nguyên Đán</b>（简称 Tết），是越南一年之中最隆重、最具代表性的传统节日。它源于稻作农耕文明，象征<span class="kw" data-kw="辞旧迎新">辞旧迎新</span>，也深刻承载着<span class="kw" data-kw="团圆">家庭团圆</span>、<span class="kw" data-kw="祭祖">敬祖感恩</span>与祈求新年平安顺遂的精神价值。',
    's1.introPy': 'Yuènán nónglì xīnnián (Tết Nguyên Đán) shì Yuènán yì nián zhī zhōng zuì lóngzhòng de chuántǒng jiérì, chéngzàizhe jiātíng tuányuán, jìngzǔ gǎn\'ēn yǔ cí jiù yíng xīn de měihǎo yuànwàng.',
    's1.stat1b': '农历正月初一',
    's1.stat1s': '越南传统新年的第一天，主庆期一般持续三天',
    's1.stat2b': '阖家团圆',
    's1.stat2s': '无论身在何处，游子竭力返乡与亲人团聚',
    's1.stat3b': '饮水思源',
    's1.stat3s': '祭拜祖先、尊敬长辈、感恩根源的民族传统',
    's1.h3a': '越南春节的名称、时间与独特历俗',
    's1.pa': '越南春节依照<span class="kw" data-kw="农历">农历</span>推算，正月初一通常落在公历一月下旬至二月中旬之间（因河内采用东七区时间，个别年份的正月初一可能与东八区相差一天）。越南语“Nguyên Đán”意为“岁之始、晨之初”。主要庆祝活动集中在正月初一至初三，而整体迎春氛围自腊月二十三祭灶神开始，可延续至正月十五。此外，越南十二生肖中以温和灵巧的“猫”代替“兔”，设有独特的<span class="kw" data-kw="猫年">猫年</span>与水牛生肖。',
    's1.paPy': 'Yuènán Chūnjié yīzhào nónglì tuīsuàn, tōngcháng luò zài gōnglì yīyuè xiàxún zhì èryuè zhōngxún zhījiān, zhǔyào qìngzhù huódòng chíxù sān tiān zuǒyòu.',
    's1.h3b': '越南春节有哪些核心意义？',
    's1.list': '<li><b>家庭团聚（Đoàn tụ gia đình）：</b>无论在外工作或求学，人们都会设法返乡，与家人共同置办年货、围坐共享岁末团年饭。</li><li><b>敬祖感恩（Tưởng nhớ tổ tiên）：</b>清扫祖先祭坛、敬献五果盘与传统佳肴，体现“饮水思源”的孝道与家族凝聚力。</li><li><b>辞旧迎新（Tống cựu nghênh tân）：</b>放下旧年的疲惫与遗憾，以洁净的环境与和气的心态迎接新一年的希望与好运。</li><li><b>社区交融与文化传承：</b>通过走亲访友、寺庙祈福、求春字和民俗节庆活动，维系邻里情谊并向年轻一代传递民族文化。</li>',
    's1.cap': '河内文庙新春期间，身着传统奥黛的书法先生（Ông đồ）铺红纸挥毫，民众围观求取吉祥春字',
    's1.tlTitle': '📅 越南春节完整时间轴（从节前到新春）',
    's1.tlSub': '循着时间脉络，一步步走进越南人从腊月廿三到正月新春的传统节庆节奏。',

    // Section 2
    's2.kicker': '第二部分 - 节前准备',
    's2.title': '越南家庭的节前准备',
    's2.tts': '从农历腊月二十三祭灶神开始，越南各地便进入热闹的迎春准备阶段。家家户户清扫庭院、擦拭祖先祭坛、逛年货花市、采办年货、准备鲜花并围炉包粽子。',
    's2.intro': '从农历腊月二十三<span class="kw" data-kw="祭灶神">祭灶神</span>开始，越南各地便进入热闹的迎春准备阶段。家家户户清扫庭院、擦拭祖先祭坛、<span class="kw" data-kw="逛年货花市">逛年货花市</span>、采办<span class="kw" data-kw="年货">年货</span>、准备鲜花并围炉包粽子。',
    's2.introPy': 'Cóng nónglì làyuè èrshísān jì zàoshén kāishǐ, Yuènán jiājiāhùhù dǎsǎo fángwū, guàng niánhuò huāshì, bàn niánhuò bìng bāo zòngzi.',
    's2.c1tag': '腊月廿三至岁末',
    's2.c1title': '祭灶神、扫墓与包粽子',
    's2.c1desc': '腊月二十三人们供奉活红鲤鱼送灶君上天禀报平安，随后前往先人墓地修整扫墓（Tảo mộ），并在除夕前全家围坐洗叶、淘米、包方粽或圆筒粽，彻夜守火慢煮十余小时。',
    's2.c2tag': '打扫与年花装饰',
    's2.c2title': '大扫除与桃花、黄梅、金桔',
    's2.c2desc': '家家户户彻底清扫房屋、擦拭祖先神坛并悬挂红灯笼与对联以除旧迎新；北方家庭偏爱粉红桃花，南方家庭钟情五瓣黄梅花，许多人家还摆放硕果累累的金桔树寓意富足多福。',
    's2.c3tag': '采办年货与祭品',
    's2.c3title': '逛春集花市与摆设五果盘',
    's2.c3desc': '人们走进热闹的春花市与年货集市，置办新衣、春节蜜饯、西瓜子、茶叶与拜年礼品，并精心挑选五种寓意吉祥的新鲜水果摆成“五果盘”，端正供奉于祖先牌位之前。',

    // Section 3
    's3.kicker': '第三部分 - 除夕与新年习俗',
    's3.title': '除夕迎新与正月初一至初三习俗',
    's3.tts': '从除夕下午的岁末团年饭与守岁祭拜，到新年伊始的冲地、拜年、新春求字与寺庙祈福，越南春节礼俗处处体现着孝亲敬老、尊师重道与崇尚和睦的传统美德。',
    's3.intro': '从除夕下午的<span class="kw" data-kw="团年饭">岁末团年饭</span>与守岁祭拜，到新年伊始的<span class="kw" data-kw="冲地">冲地</span>、<span class="kw" data-kw="拜年">拜年</span>、<span class="kw" data-kw="新春求字">新春求字</span>与寺庙祈福，越南春节礼俗处处体现着孝亲敬老、尊师重道与崇尚和睦的传统美德。',
    's3.introPy': 'Cóng chúxī xiàwǔ de suìmò tuánniánfàn dào xīnnián chōngdì, bàinián, xīnchūn qiúzì yǔ sìmiào qífú, tǐxiànzhe xiàoqīn jìnglǎo de chuántǒng měidé.',
    's3.cap': '除夕与新春佳节，越南三代同堂身着奥黛围坐年席（方粽、白切鸡、炸春卷、木鳖果糯米饭），长辈双手递出红封利是传递祝福',
    's3.h3a': '除夕下午与跨年守岁之夜',
    's3.lista': '<li><b>岁末祭祖与团圆宴（Cúng tất niên）：</b>除夕午后或傍晚，全家人准备丰盛年席上香恭请祖先回家过年，随后老少围坐共进一年中最温暖的年夜饭。</li><li><b>子时迎新祭礼（Cúng giao thừa）：</b>新旧年交替的子时前后，许多家庭分别在庭院（敬天地神灵、送旧迎新）与室内（敬家神与祖先）设案焚香祈福。</li><li><b>跨年守岁、看烟花与采禄（Đón giao thừa &amp; Hái lộc）：</b>人们观赏新年烟花、互道祝福，部分民众会在零时后前往寺庙祈福或采摘象征生机的新芽，寓意“讨吉利、带福回家”。</li>',
    's3.h3b': '正月初一至初三传统礼俗',
    's3.listb': '<li><b>新年“冲地”迎首客（Xông đất）：</b>越南人相信正月初一第一位踏入家门的访客会影响全家一整年的运势，因此常提前邀请合生肖、性情温和、生活顺遂的亲友前来贺年。</li><li><b>初一拜父、初二拜母、初三拜师：</b>越南民间流传着“Mùng 1 Tết Cha, Mùng 2 Tết Mẹ, Mùng 3 Tết Thầy”的俗语，彰显敬亲孝道与尊师重道的礼仪秩序。</li><li><b>派发压岁钱 / 利是红包与祝寿（Lì xì）：</b>长辈给孩童派发<span class="kw" data-kw="利是红包">利是红包</span>祝愿健康平安、学业进步，成年子女也向父母祖辈敬献红包祝贺长命百岁。</li><li><b>寺庙祈福、求签、新春求字与开笔：</b>人们前往寺庙烧香祈求国泰民安、求签讨吉，向书法先生求取“福、禄、寿、安、德”等春字，学子则在吉日开笔书写。</li>',
    's3.note': '文化提示与新春禁忌：越南民间讲究正月初一至初三言谈和气、忌讳争吵与打碎器物、不轻易向门外扫地倒垃圾（以免扫走财气），也不宜在年初借钱或讨债；具体做法因地区和家庭习惯而异。',
    's3.actTitle': '🏮 越南春节十二大传统活动（中越双语对照）',
    's3.actSub': '系统整理越南春节最具代表性的 12 项节庆活动表达，点击发音图标即可跟读练习。',

    // Section 4
    's4.kicker': '第四部分 - 春节传统美食',
    's4.title': '越南春节代表性美食与寓意',
    's4.tts': '越南春节饮食既讲究色香味与阴阳平衡的调和，更寄托着五谷丰登、孝敬先人与苦尽甘来的文化哲理。北方、中部与南方家庭各有特色年菜。',
    's4.intro': '越南春节饮食既讲究色香味与阴阳平衡的调和，更寄托着五谷丰登、孝敬先人与苦尽甘来的文化哲理。北方、中部与南方家庭各有特色年菜，不拘一格。',
    's4.introPy': 'Yuènán Chūnjié yǐnshí jìtuōzhe wǔgǔ fēngdēng, xiàojìng xiānrén yǔ kǔjìn gānlái de wénhuà yùyì.',
    's4.f1title': '越南方粽（Bánh chưng）',
    's4.f1desc': '北方最具代表性的春节主食，以翠绿<span class="kw" data-kw="柊叶">柊叶</span>包裹糯米、去皮绿豆和胡椒五花肉，扎成四方造型，象征广袤大地与对祖先养育之恩的感念。',
    's4.f2title': '越南圆筒粽（Bánh tét）',
    's4.f2desc': '盛行于越南中部与南部，采用柔韧的香蕉叶卷成修长圆柱形，既有绿豆猪肉咸馅，也有椰香芭蕉或紫米甜馅，切开如圆月般象征团圆美满、母爱包容。',
    's4.f3title': '南北特色年菜（Mâm cỗ mặn）',
    's4.f3desc': '北方年席常见<span class="kw" data-kw="猪头肉冻">猪头肉冻</span>、<span class="kw" data-kw="越式扎肉">越式扎肉</span>、<span class="kw" data-kw="木鳖果糯米饭">木鳖果糯米饭</span>、<span class="kw" data-kw="越南炸春卷">炸春卷</span>与<span class="kw" data-kw="腌大葱">腌大葱</span>；南方少不了<span class="kw" data-kw="红烧肉炖鸭蛋">红烧肉炖鸭蛋</span>、<span class="kw" data-kw="肉酿苦瓜汤">肉酿苦瓜汤</span>与<span class="kw" data-kw="腌藠头">腌藠头</span>。',
    's4.f4title': '春节蜜饯与待客茶点',
    's4.f4desc': '祭坛供奉色彩缤纷的<span class="kw" data-kw="五果盘">五果盘</span>与<span class="kw" data-kw="整只白切鸡">整只白切鸡</span>；客厅茶几摆满椰丝糖、姜片糖、糖莲子等<span class="kw" data-kw="春节蜜饯">春节蜜饯</span>，配红西瓜子、葵花籽与热清茶款待宾客。',
    's4.proverb': '📜 <b>越南经典年俗对联：</b>“肥肉、腌葱、红对联；春幡、鞭炮、绿方粽”（Thịt mỡ, dưa hành, câu đối đỏ / Cây nêu, tràng pháo, bánh chưng xanh）——寥寥数语勾勒出越南传统春节最深入人心的饮食与节庆意象。',
    's4.menuTitle': '🍽️ 越南春节十四道传统年菜（中越双语菜谱清单）',
    's4.menuSub': '完整收录越南春节餐桌与待客茶几上最具代表性的 14 道美食名称、拼音、流行地域与吉祥寓意。',

    // Section 5
    's5.kicker': '第五部分 - 北中南地区特色',
    's5.title': '越南北部、中部与南部的春节风情',
    's5.tts': '越南地形狭长，南北气候迥异。各地在共享家庭团圆与祭祖感恩精神的同时，在年花选择、五果盘搭配、节庆饮食和民俗礼仪上展现出鲜明的地域魅力。',
    's5.intro': '越南地形狭长，南北气候迥异。各地在共享家庭团圆与祭祖感恩精神的同时，在年花选择、五果盘搭配、节庆饮食和民俗礼仪上展现出鲜明的地域魅力。',
    's5.introPy': 'Yuènán dìxíng xiácháng, nánběi qìhòu jiǒngyì, zài niánhuā, wǔguǒpán hé yǐnshí shàng gè jù dìqū tèsè.',
    's5.r1sub': '越南北部地区 - Miền Bắc',
    's5.r1title': '绯红桃花与方粽年席',
    's5.r1desc': '北方新春常伴微寒细雨，家家偏爱摆放粉红或绛红<span class="kw" data-kw="桃花">桃花</span>及金桔盆栽。五果盘讲究五行五色，多以一梳青香蕉托起金黄柚子，年席常见四碗四碟或六碗六碟。',
    's5.r1meta': '<li><b>代表年花：</b>粉红桃花、绯红碧桃、金桔树</li><li><b>代表美食：</b>方粽、猪头肉冻、越式扎肉、腌大葱、炸春卷</li><li><b>五果盘：</b>青香蕉、金柚、佛手、柿子、柑橘</li>',
    's5.r2sub': '越南中部地区 - Miền Trung',
    's5.r2title': '古都礼韵与咸鲜腌菜',
    's5.r2desc': '中部地区承袭顺化古都的雅致传统，宗祠与家庙祭祖礼仪尤为庄重，南北年花兼收并蓄。因气候多变、讲究节俭耐存，菜肴风味偏重咸鲜香辣且注重精细摆盘。',
    's5.r2meta': '<li><b>代表年花：</b>黄梅花、桃花、万寿菊、大丽花</li><li><b>代表美食：</b>圆筒粽、鱼露浸猪肉、什锦腌菜、酸肉卷、宫廷糕点</li><li><b>五果盘：</b>不拘固定形式，选用当季鲜果虔诚供奉</li>',
    's5.r3sub': '越南南部地区 - Miền Nam',
    's5.r3title': '灿烂黄梅与谐音五果',
    's5.r3desc': '南方春节阳光明媚温暖，盛开的五瓣<span class="kw" data-kw="黄梅花">黄梅花</span>象征富贵吉祥。许多家庭依越语谐音选用番荔枝、椰子、木瓜和芒果摆设五果盘，寓意“祈求衣食丰足够用”，花街游人如织。',
    's5.r3meta': '<li><b>代表年花：</b>五瓣黄梅花、万寿菊、鸡冠花</li><li><b>代表美食：</b>圆筒粽、红烧肉炖鸭蛋、肉酿苦瓜汤、腌藠头配虾干</li><li><b>五果盘：</b>“Cầu - Dừa - Đủ - Xoài” 谐音祈福果盘</li>',
    's5.matrixTitle': '🗺️ 北 - 中 - 南三地春节文化特色一览',
    's5.note': '客观说明：上述地域特点为部分地区和许多家庭较具代表性的民间传统，并非全国统一的绝对规定。随着当代交通便利与南北交流交融，在胡志明市也能欣赏北方空运桃花，河内家庭也常品尝南方风味年点。',

    // Section 6
    's6.kicker': '第六部分 - 现代春节生活',
    's6.title': '当代越南人的春节新风貌',
    's6.tts': '随着现代城市生活与数字科技的发展，越南年轻人与家庭庆祝春节的方式更加多元便捷，但重视亲情、孝亲敬祖与珍视文化根脉的精神内核始终未变。',
    's6.intro': '随着现代城市生活与数字科技的发展，越南年轻人与家庭庆祝春节的方式更加多元便捷，但重视亲情、孝亲敬祖与珍视文化根脉的精神内核始终未变。',
    's6.introPy': 'Suízhe xiàndài shēnghuó de fāzhǎn, Yuènán rén qìngzhù Chūnjié de fāngshì gèngjiā duōyuán, dàn jiātíng tuányuán de héxīn shǐzhōng wèibiàn.',
    's6.list': '<li><b>浩荡春节返乡潮（Về quê ăn Tết）：</b>每年腊月下旬，大批在大城市工作和求学的青年乘火车、客车或飞机返乡，只为赶上除夕团圆饭。</li><li><b>社交媒体祝福、电子红包与线上节目：</b>人们通过 Zalo、Facebook 等平台发送祝福卡片与视频拜年，扫码派发创意电子红包，并在除夕夜围坐观看《灶君春晚（Táo Quân）》等线上喜剧与迎新节目。</li><li><b>穿传统奥黛逛花街打卡：</b>越来越多越南青年身着鲜艳典雅的传统服饰<span class="kw" data-kw="奥黛">奥黛</span>，相约阮惠花街、文庙书法街或古寺拍摄新春纪念照。</li><li><b>精致简捷年菜与家庭短途春游：</b>许多家庭将传统手艺与现代预订年菜相结合以减轻家务负担；在初一初二完成祭祖拜年后，全家安排海滨或高原短途旅行放松身心。</li>',
    's6.note': '无论传播媒介与生活方式如何演变，归家团聚、缅怀先人与期许美好新生活，依然是越南春节最温暖的文化底色。',
    's6.cap': '当代越南青年身着红黄翠绿传统奥黛漫步春花街巷拍照留念，展现传统与现代交融之美',
    's6.bal1Title': '✨ 与时俱进的新方式',
    's6.bal1Desc': '手机视频拜年、社交媒体祝福、创意电子红包、线上春晚直播、穿改良奥黛花街打卡，以及春节后半段的家庭短途出游。',
    's6.bal2Title': '🏮 历久弥新的核心价值',
    's6.bal2Desc': '游子归乡的团圆情结、除夕虔诚祭祖的感恩之心、尊老爱幼的拜年礼节，以及对新一年平安幸福的美好祈愿。',

    // Section 8 (Learn & Quiz)
    's7.kicker': '第八部分 - 中文学习与测验',
    's7.title': '越南春节文化中文词汇与互动学习',
    's7.intro': '系统整理 30 个越南春节专有文化、年菜与对比核心词汇，配有标准汉语拼音、中越释义与实用例句，支持语音朗读、三维闪卡记忆与新春利是祝福互动。',
    's7.viewTable': '📋 词汇表模式',
    's7.viewCard': '🗂️ 三维闪卡模式',
    's7.speakWord': '🔊 词语发音',
    's7.flipHint': '点击卡片翻转查看拼音、释义与例句',
    's7.speakSent': '🔊 朗读例句',
    's7.prevCard': '← 上一词',
    's7.nextCard': '下一词 →',
    's7.shuffle': '🔀 随机抽卡',

    'hb.title': '抽取越南新春利是 - 学说中文吉祥祝福语',
    'hb.envTitle': '新春利是红包',
    'hb.envSub': '点击红包抽取吉祥祝福',
    'hb.listen': '🔊 听拜年发音',
    'hb.copy': '📋 复制祝福语',
    'hb.again': '🎲 再抽一封',

    'quiz.title': '越南春节与越中文化对比小测验（13 题）',
    'quiz.desc': '完成以下十三道选择题（涵盖越南春节传统习俗、传统年菜、地域特色及越中春节文化对比），检验你的学习成果。',
    'quiz.submit': '提交答案',
    'quiz.reset': '重新作答',

    // Section 9 (Practice)
    's8.kicker': '第九部分 - 综合练习专区',
    's8.title': '越南春节中文表达综合练习',
    's8.intro': '通过选词填空、文化判断、词语释义配对与句子理解四类题型，全面巩固越南春节主题中文表达。提交后可查看逐题批改结果。',
    's8.submit': '提交全部练习',
    's8.reset': '清空重做',

    // Section 7: Vietnam vs China Comparison
    'cmp.kicker': '第七部分 - 越中春节文化对比',
    'cmp.title': '越南春节与中国春节文化对比',
    'cmp.tts': '越南春节与中国春节同属农历新年，都在正月初一迎接新年，象征家庭团圆与美好希望；但在节日时长、传统食物、传统服装、年花与具体习俗上各有特色。',
    'cmp.intro': '越南与中国同属东亚农历新年文化圈，同样以正月初一为岁首、重视家庭团圆与辞旧迎新；但两国在节日时长、传统美食、服饰花卉及具体习俗方面各具迷人特色。',
    'cmp.introPy': 'Yuènán Chūnjié yǔ Zhōngguó Chūnjié dōu zài nónglì zhēngyuè chūyī, xiàngzhēng tuányuán yǔ xìngfú, dàn zài shíwù, fúzhuāng, huāhuì hé xísú shàng gè yǒu tèsè.',
    'cmp.sameTag': '🤝 文化共鸣',
    'cmp.sameTitle': '两国的相同之处',
    'cmp.sameDesc': '均以农历正月初一迎接新年，注重打扫迎新、除夕围坐吃团圆饭、向长辈与亲友拜年、派发红封压岁钱，寄托对阖家平安与美好生活的共同向往。',
    'cmp.diffTag': '✨ 各具风采',
    'cmp.diffTitle': '两国的主要差异',
    'cmp.diffDesc': '中国春节常延续至正月十五，北方饺子、南方年糕汤圆、贴春联与红灯笼极具辨识度；越南春节主庆三天，以方粽与圆筒粽、北桃南黄梅、奥黛、祭祖供五果盘及“猫年”独树一帜。',
    'cmp.note': '跨文化趣味小知识：越南十二生肖中以“猫（Mão）”代替中国的“兔”，以“水牛（Sửu）”对应“牛”；此外由于越南采用东七区（UTC+7）而中国采用东八区（UTC+8），极少数年份两国正月初一的公历日期会相差一天。',

    // Section 10: Game
    's9.kicker': '第十部分 - 课堂互动展示',
    's9.title': '翻牌猜图 - 揭秘越南春节',
    's9.intro': '专为课堂展示打造的升级互动游戏：四张全新独家春节神秘图片严密隐藏在 6 块拼图之下！任选数字方块答对问题即可揭开一角，开启越少拼图猜中答案，星级越高！',
    'game.click': '点击答题揭秘',
    'game.prompt': '图片已完全遮蔽！请任选一块数字拼图回答问题，揭开线索。',
    'game.tryGuess': '🎯 立即猜图',
    'game.guess': '💡 揭晓答案',
    'game.reset': '🔄 重新开始',

    'footer.brand': '🌸 越南春节文化之旅',
    'footer.blessing': '恭祝大家新春愉快 - 阖家平安 - 万事如意！',
    'footer.credit': '胡志明市外语信息大学（HUFLIT） - 外语系汉语文专业 - 第五组专题研究项目'
  },

  vi: {
    'nav.brand': '🌸 Văn Hóa Tết Việt',
    'nav.culture': 'Khám phá văn hóa',
    'nav.s1': '01 - Tổng quan Tết',
    'nav.s2': '02 - Chuẩn bị Tết',
    'nav.s3': '03 - Giao thừa & Năm mới',
    'nav.s4': '04 - Ẩm thực truyền thống',
    'nav.s5': '05 - Nét đẹp 3 miền',
    'nav.s6': '06 - Tết hiện đại',
    'nav.s7cmp': '07 - So sánh Việt - Trung',
    'nav.s7': 'Học tiếng Trung',
    'nav.s8': 'Luyện tập',
    'nav.s9': 'So sánh Việt – Trung',
    'nav.s10': '🎮 Trò chơi',

    'bar.pinyin': 'Hiện Pinyin',
    'bar.speedNormal': '🔈 Tốc độ bình thường',
    'bar.speedSlow': '🐢 Đọc chậm (0.75x)',

    'hero.eyebrow': 'Chuyên đề văn hóa dân gian truyền thống Việt Nam',
    'hero.title': 'Hành Trình Văn Hóa Tết Việt',
    'hero.desc': 'Từ lễ cúng ông Táo đến bữa cơm tất niên, từ bánh chưng xanh đến hoa đào hoa mai, cùng khám phá sâu sắc Tết Nguyên Đán và so sánh Tết Việt – Tết Trung Quốc.',
    'hero.cdTitle': 'Đếm ngược đến mùng 1 Tết Đinh Mùi 2027 còn',
    'hero.cta1': 'Bắt đầu khám phá　↓',
    'hero.cta2': 'So sánh Tết Việt – Trung',

    'cd.d': 'Ngày',
    'cd.h': 'Giờ',
    'cd.m': 'Phút',
    'cd.s': 'Giây',

    'common.listen': '🔊 Nghe đọc',
    'common.more': '🔍 Xem giải thích chi tiết & mẫu câu →',

    // Section 1
    's1.kicker': 'Phần 01 - Tổng quan Tết',
    's1.title': 'Tổng quan Tết Nguyên Đán & Ý nghĩa văn hóa',
    's1.tts': 'Tết Nguyên Đán là ngày lễ truyền thống trọng đại và tiêu biểu nhất trong năm của người Việt Nam. Khởi nguồn từ nền văn minh lúa nước, Tết mang ý nghĩa tống cựu nghênh tân, đoàn tụ gia đình và tưởng nhớ tổ tiên.',
    's1.intro': 'Tết Nguyên Đán (gọi tắt là <b>Tết</b>) là ngày lễ truyền thống trọng đại và tiêu biểu nhất trong năm của người Việt Nam. Khởi nguồn từ nền văn minh lúa nước, Tết tượng trưng cho việc <span class="kw" data-kw="辞旧迎新">tiễn năm cũ đón năm mới</span>, đồng thời mang ý nghĩa sâu sắc về <span class="kw" data-kw="团圆">đoàn tụ gia đình</span>, <span class="kw" data-kw="祭祖">uống nước nhớ nguồn</span> và cầu chúc bình an.',
    's1.introPy': 'Tết Nguyên Đán mang ý nghĩa đoàn viên, tưởng nhớ tổ tiên và ước vọng tươi sáng.',
    's1.stat1b': 'Mùng 1 tháng Giêng',
    's1.stat1s': 'Ngày đầu năm mới âm lịch, lễ chính kéo dài khoảng 3 ngày',
    's1.stat2b': 'Đoàn tụ gia đình',
    's1.stat2s': 'Dù đi làm ăn hay học xa, ai cũng mong sum họp bên người thân',
    's1.stat3b': 'Uống nước nhớ nguồn',
    's1.stat3s': 'Thờ cúng tổ tiên, kính trọng bề trên và trân quý cội nguồn',
    's1.h3a': 'Tên gọi, thời gian và nét lịch pháp độc đáo của Tết Việt',
    's1.pa': 'Tết Việt Nam tính theo <span class="kw" data-kw="农历">Âm lịch</span>, thường rơi vào khoảng cuối tháng 1 đến giữa tháng 2 Dương lịch (do chênh lệch múi giờ UTC+7 so với UTC+8, một số ít năm mùng 1 Tết Việt có thể lệch 1 ngày). "Nguyên Đán" nghĩa là buổi sáng sớm đầu tiên của năm mới. Hoạt động đón Tết chính diễn ra trong 3 ngày mùng 1–3, nhưng không khí Tết rộn ràng từ 23 tháng Chạp đến Rằm tháng Giêng. Đặc biệt trong 12 con giáp Việt Nam có <span class="kw" data-kw="猫年">năm con Mèo</span> thay cho con Thỏ và hình tượng Trâu nước.',
    's1.paPy': 'Tết tính theo âm lịch, hoạt động chính kéo dài 3 ngày, 12 con giáp có năm con Mèo.',
    's1.h3b': 'Ý nghĩa cốt lõi của Tết Nguyên Đán?',
    's1.list': '<li><b>Đoàn tụ gia đình:</b> Dù làm ăn hay học tập nơi xa, mọi người đều cố gắng trở về quê nhà cùng chuẩn bị Tết và quây quần bên mâm cơm tất niên.</li><li><b>Tưởng nhớ tổ tiên:</b> Lau dọn bàn thờ, dâng mâm ngũ quả và mâm cỗ truyền thống bày tỏ đạo hiếu "uống nước nhớ nguồn".</li><li><b>Khép lại năm cũ, đón chào năm mới:</b> Gác lại những lo âu năm cũ để đón năm mới an khang, sức khỏe, học tập và công việc thuận lợi.</li><li><b>Gắn kết cộng đồng &amp; gìn giữ bản sắc:</b> Thăm hỏi họ hàng, đi chùa cầu an, xin chữ đầu xuân giúp truyền lại giá trị truyền thống cho thế hệ trẻ.</li>',
    's1.cap': 'Ông đồ trong trang phục áo dài khăn đóng viết chữ thư pháp trên giấy đỏ tại Văn Miếu - Quốc Tử Giám (Hà Nội) dịp đầu xuân',
    's1.tlTitle': '📅 Dòng thời gian Tết Việt Nam (Từ chuẩn bị đến du xuân)',
    's1.tlSub': 'Theo dõi trình tự thời gian các mốc sự kiện quan trọng từ 23 tháng Chạp đến những ngày đầu năm mới.',

    // Section 2
    's2.kicker': 'Phần 02 - Chuẩn bị Tết',
    's2.title': 'Các hoạt động chuẩn bị trước Tết',
    's2.tts': 'Từ ngày 23 tháng Chạp cúng ông Công ông Táo, không khí chuẩn bị đón Tết đã rộn ràng khắp muôn nơi. Mọi nhà quét dọn nhà cửa, lau dọn bàn thờ, đi chợ hoa xuân và quây quần gói bánh chưng.',
    's2.intro': 'Từ ngày 23 tháng Chạp <span class="kw" data-kw="祭灶神">cúng ông Công ông Táo</span>, không khí chuẩn bị Tết đã rộn rã khắp các nẻo đường. Các gia đình quét dọn nhà cửa, lau dọn bàn thờ tổ tiên, <span class="kw" data-kw="逛年货花市">đi chợ hoa Tết</span>, sắm <span class="kw" data-kw="年货">hàng Tết</span> và quây quần gói bánh chưng, bánh tét.',
    's2.introPy': 'Từ 23 tháng Chạp cúng ông Táo, dọn nhà, sắm Tết và gói bánh.',
    's2.c1tag': '23 tháng Chạp đến cuối năm',
    's2.c1title': 'Cúng Táo quân, tảo mộ và gói bánh',
    's2.c1desc': 'Ngày 23 cúng và thả cá chép đỏ tiễn ông Táo chầu trời; sau đó con cháu đi tảo mộ sửa sang phần mộ tổ tiên, rồi quây quần rửa lá, vo nếp gói bánh chưng, bánh tét canh bếp củi luộc thâu đêm.',
    's2.c2tag': 'Quét dọn & Hoa trang trí',
    's2.c2title': 'Dọn nhà đón Tết cùng Đào, Mai, Quất',
    's2.c2desc': 'Nhà cửa và bàn thờ tổ tiên được dọn dẹp sạch sẽ, trang trí câu đối, lồng đèn để đón sinh khí mới. Miền Bắc chuộng sắc hồng hoa đào, miền Nam mê mai vàng 5 cánh, nhiều nhà bày thêm cây quất trĩu quả.',
    's2.c3tag': 'Sắm Tết & Lễ vật cúng',
    's2.c3title': 'Đi chợ hoa Tết và bày Mâm ngũ quả',
    's2.c3desc': 'Mọi người đi chợ hoa, chợ Tết sắm quần áo mới, mứt Tết, hạt dưa, trà bánh và quà biếu; đồng thời chọn năm loại quả tươi ngon mang ngụ ý cát tường bày trang trọng lên bàn thờ tổ tiên.',

    // Section 3
    's3.kicker': 'Phần 03 - Giao thừa & Phong tục năm mới',
    's3.title': 'Đêm Giao thừa và phong tục Mùng 1 đến Mùng 3',
    's3.tts': 'Từ bữa cơm tất niên chiều 30 đến nghi lễ xông đất, chúc Tết, xin chữ đầu năm và đi chùa cầu an, các phong tục Tết Việt Nam thể hiện lòng hiếu kính cha mẹ, tôn sư trọng đạo và sự hòa hiếu.',
    's3.intro': 'Từ bữa cơm <span class="kw" data-kw="团年饭">tất niên chiều 30</span> và lễ cúng giao thừa đến tục <span class="kw" data-kw="冲地">xông đất</span>, <span class="kw" data-kw="拜年">chúc Tết</span>, <span class="kw" data-kw="新春求字">xin chữ đầu năm</span> và đi chùa cầu an, phong tục Tết luôn ngập tràn nghĩa tình.',
    's3.introPy': 'Phong tục tất niên, giao thừa, xông đất, chúc Tết và đi chùa đầu năm.',
    's3.cap': 'Gia đình Việt ba thế hệ trong tà áo dài quây quần bên mâm cỗ Tết (bánh chưng, gà luộc, nem rán, xôi gấc), ông bà trao phong bao lì xì đỏ chúc cháu nhỏ',
    's3.h3a': 'Chiều 30 Tết và Đêm Giao thừa',
    's3.lista': '<li><b>Lễ cúng tất niên &amp; chuẩn bị mâm cỗ:</b> Chiều cuối năm, gia đình bày mâm cơm cúng mời gia tiên về ăn Tết, sau đó cả nhà sum vầy thưởng thức bữa cơm đoàn viên ấm cúng nhất năm.</li><li><b>Cúng Giao thừa (trong nhà &amp; ngoài trời):</b> Thời khắc chuyển giao năm cũ sang năm mới, nhiều gia đình làm lễ cúng ngoài trời tiễn quan hành khiển cũ, đón vị thần mới và cúng gia tiên trong nhà.</li><li><b>Đón giao thừa, xem pháo hoa &amp; hái lộc:</b> Mọi người cùng đếm ngược ngắm pháo hoa, gửi lời chúc đầu xuân, nhiều người đi lễ chùa hái cành lộc non mang may mắn về nhà.</li>',
    's3.h3b': 'Phong tục Mùng 1 đến Mùng 3 Tết',
    's3.listb': '<li><b>Tục xông đất đầu năm:</b> Người đầu tiên bước vào nhà sau giao thừa được tin là ảnh hưởng đến vận may cả năm, nên gia chủ thường mời người hợp tuổi, tính tình xởi lởi, gia đạo thuận hòa.</li><li><b>Mùng 1 Tết Cha, Mùng 2 Tết Mẹ, Mùng 3 Tết Thầy:</b> Nét đẹp văn hóa đề cao đạo hiếu bên nội, bên ngoại và truyền thống tôn sư trọng đạo.</li><li><b>Mừng tuổi lì xì &amp; chúc thọ:</b> Người lớn trao <span class="kw" data-kw="利是红包">bao lì xì đỏ</span> chúc trẻ nhỏ khỏe mạnh, học giỏi; con cháu cũng mừng tuổi chúc thọ ông bà, cha mẹ.</li><li><b>Đi chùa cầu an, xin lộc, xin chữ &amp; khai bút:</b> Mọi người đi lễ chùa cầu bình an, xin chữ thư pháp ("Phúc, Lộc, Thọ, An, Đức") và học trò khai bút đầu xuân cầu đỗ đạt.</li>',
    's3.note': 'Lưu ý văn hóa & điều kiêng kỵ: Trong 3 ngày Tết, người Việt chú trọng lời ăn tiếng nói hòa nhã, tránh cãi vã hay làm vỡ bát đĩa, kiêng quét rác ra khỏi cửa ngày mùng 1 (tránh mất tài lộc) và hạn chế vay mượn đầu năm.',
    's3.actTitle': '🏮 12 Hoạt Động Truyền Thống Ngày Tết Việt Nam (Song ngữ Việt – Trung)',
    's3.actSub': 'Tổng hợp đầy đủ 12 hoạt động tiêu biểu dịp Tết kèm tiếng Trung, Pinyin và nút nghe phát âm chuẩn.',

    // Section 4
    's4.kicker': 'Phần 04 - Ẩm thực truyền thống',
    's4.title': 'Món ăn tiêu biểu ngày Tết và ý nghĩa',
    's4.tts': 'Ẩm thực Tết Việt Nam không chỉ hài hòa hương vị âm dương mà còn gửi gắm triết lý tạ ơn đất trời, hiếu kính tổ tiên và hy vọng khổ nạn qua đi, ngọt bùi đọng lại.',
    's4.intro': 'Ẩm thực ngày Tết Việt Nam hòa quyện hương vị đặc sắc từng vùng miền, đồng thời gửi gắm triết lý tạ ơn đất mẹ, hiếu kính tổ tiên và cầu chúc năm mới sung túc, trọn vẹn.',
    's4.introPy': 'Bánh chưng, bánh tét, thịt kho tàu, giò lụa, xôi gấc đậm hồn quê Việt.',
    's4.f1title': 'Bánh chưng vuông (方粽)',
    's4.f1desc': 'Linh hồn ngày Tết miền Bắc, gói bằng <span class="kw" data-kw="柊叶">lá dong</span> xanh mướt với nếp thơm, đậu xanh và thịt ba chỉ ướp tiêu, hình vuông tượng trưng cho Đất Mẹ và lòng biết ơn tổ tiên.',
    's4.f2title': 'Bánh tét tròn (圆筒粽)',
    's4.f2desc': 'Đặc trưng của miền Trung và miền Nam, gói bằng lá chuối thành đòn hình trụ dài, có cả nhân mặn đậu xanh thịt mỡ lẫn nhân ngọt chuối sứ, cắt lát tròn như vầng trăng biểu trưng sự đoàn viên.',
    's4.f3title': 'Mâm cỗ mặn Bắc – Nam (南北特色年菜)',
    's4.f3desc': 'Miền Bắc tinh tế với <span class="kw" data-kw="猪头肉冻">giò thủ / thịt đông</span>, <span class="kw" data-kw="越式扎肉">giò lụa</span>, <span class="kw" data-kw="木鳖果糯米饭">xôi gấc</span>, <span class="kw" data-kw="越南炸春卷">nem rán</span>, <span class="kw" data-kw="腌大葱">dưa hành</span>; miền Nam đậm đà <span class="kw" data-kw="红烧肉炖鸭蛋">thịt kho tàu</span>, <span class="kw" data-kw="肉酿苦瓜汤">canh khổ qua</span> và <span class="kw" data-kw="腌藠头">củ kiệu</span>.',
    's4.f4title': 'Khay mứt Tết & Trà đãi khách (茶点蜜饯)',
    's4.f4desc': 'Bàn thờ trang trọng bày <span class="kw" data-kw="五果盘">mâm ngũ quả</span> và <span class="kw" data-kw="整只白切鸡">gà luộc nguyên con</span>; bàn trà tiếp khách có đủ loại <span class="kw" data-kw="春节蜜饯">mứt Tết</span>, hạt dưa đỏ, hạt hướng dương thưởng thức cùng trà nóng.',
    's4.proverb': '📜 <b>Câu đối Tết kinh điển Việt Nam:</b> “Thịt mỡ, dưa hành, câu đối đỏ / Cây nêu, tràng pháo, bánh chưng xanh” — chỉ đôi dòng đã khắc họa trọn vẹn hương vị và không khí Tết cổ truyền dân tộc.',
    's4.menuTitle': '🍽️ Thực Đơn 14 Món Ăn Truyền Thống Ngày Tết (Song ngữ Việt – Trung)',
    's4.menuSub': 'Danh mục trọn vẹn 14 món mặn, món ăn kèm và mứt hạt đặc trưng ngày Tết Việt Nam kèm tên tiếng Trung, Pinyin và ý nghĩa.',

    // Section 5
    's5.kicker': 'Phần 05 - Nét đẹp 3 miền',
    's5.title': 'Đặc trưng Tết ba miền Bắc – Trung – Nam',
    's5.tts': 'Dọc theo dải đất hình chữ S, khí hậu mỗi miền một khác, tạo nên bức tranh văn hóa Tết vừa thống nhất trong lòng tri ân tổ tiên, vừa phong phú đa dạng trong từng phong vị.',
    's5.intro': 'Dọc theo dải đất hình chữ S, khí hậu và tập quán địa phương tạo nên những sắc thái Tết vừa thống nhất ở tinh thần đoàn viên, vừa đa dạng ở hoa chưng, mâm quả và món ăn.',
    's5.introPy': 'Đào thắm đất Bắc, nét thanh tao xứ Trung, mai vàng rực rỡ phương Nam.',
    's5.r1sub': 'Miền Bắc Việt Nam - 越南北部',
    's5.r1title': 'Sắc thắm hoa đào và cỗ Tết chuẩn mực',
    's5.r1desc': 'Đón Tết trong tiết trời mưa xuân se lạnh, nhiều gia đình miền Bắc chuộng <span class="kw" data-kw="桃花">hoa đào</span> thắm và cây quất. Mâm ngũ quả chuộng ngũ sắc (nải chuối xanh đỡ bưởi vàng), mâm cỗ truyền thống 4 bát 4 đĩa.',
    's5.r1meta': '<li><b>Hoa tiêu biểu:</b> Hoa đào phai, bích đào, cây quất cảnh</li><li><b>Món đặc trưng:</b> Bánh chưng, giò thủ, giò lụa, dưa hành, nem rán</li><li><b>Mâm ngũ quả:</b> Chuối xanh, bưởi vàng, phật thủ, hồng, quýt</li>',
    's5.r2sub': 'Miền Trung Việt Nam - 越南中部',
    's5.r2title': 'Gia phong cố đô và hương vị đậm đà',
    's5.r2desc': 'Kế thừa nét trang nhã xứ Huế, lễ cúng tại nhà thờ họ và gia đình miền Trung rất chu đáo, trang nghiêm. Ẩm thực thiên về vị mặn mà, bảo quản được lâu và trình bày tinh xảo.',
    's5.r2meta': '<li><b>Hoa tiêu biểu:</b> Cả hoa mai lẫn hoa đào, cúc vạn thọ, thược dược</li><li><b>Món đặc trưng:</b> Bánh tét, thịt ngâm nước mắm, dưa món, nem chua, bánh in</li><li><b>Mâm ngũ quả:</b> Linh hoạt theo trái cây mùa vụ, đề cao lòng thành kính</li>',
    's5.r3sub': 'Miền Nam Việt Nam - 越南南部',
    's5.r3title': 'Rực rỡ mai vàng và mâm quả cầu sung túc',
    's5.r3desc': 'Tết phương Nam chan hòa nắng ấm, sắc <span class="kw" data-kw="黄梅花">mai vàng</span> 5 cánh tượng trưng phú quý. Nhiều nhà bày mâm ngũ quả theo cách nói lái "Cầu – Dừa – Đủ – Xoài" cầu năm mới đủ đầy, đường hoa đông vui.',
    's5.r3meta': '<li><b>Hoa tiêu biểu:</b> Hoa mai vàng 5 cánh, cúc vạn thọ, mào gà</li><li><b>Món đặc trưng:</b> Bánh tét, thịt kho tàu trứng vịt, canh khổ qua, củ kiệu tôm khô</li><li><b>Mâm ngũ quả:</b> Mãng cầu, Dừa, Đu đủ, Xoài (cầu vừa đủ xài)</li>',
    's5.matrixTitle': '🗺️ Bảng đối chiếu nhanh Tết ba miền Bắc – Trung – Nam',
    's5.note': 'Ghi chú khách quan: Các nét đặc trưng trên phổ biến ở nhiều gia đình từng vùng miền chứ không phải quy định cứng nhắc. Ngày nay nhờ giao thương thuận tiện, người miền Nam vẫn chưng đào Bắc và người miền Bắc cũng yêu thích mai vàng.',

    // Section 6
    's6.kicker': 'Phần 06 - Tết trong đời sống hiện đại',
    's6.title': 'Nét mới trong Tết của người Việt hôm nay',
    's6.tts': 'Cùng với nhịp sống đô thị và công nghệ số hóa, cách đón Tết của người Việt ngày nay có nhiều nét mới mẻ, tiện lợi nhưng tình thân gia đình vẫn là giá trị cốt lõi bền vững.',
    's6.intro': 'Cùng với nhịp sống đô thị và mạng xã hội, giới trẻ và các gia đình Việt đón Tết linh hoạt, tiện lợi hơn, song tình thân đoàn viên và đạo lý nhớ nguồn vẫn vẹn nguyên.',
    's6.introPy': 'Về quê ăn Tết, chúc Tết trực tuyến, diện áo dài du xuân và du lịch ngắn ngày.',
    's6.list': '<li><b>Những chuyến xe, chuyến bay về quê ăn Tết:</b> Cuối tháng Chạp, hàng triệu người lao động và sinh viên tất bật đặt vé tàu, xe, máy bay để kịp đoàn tụ bên mâm cơm giao thừa.</li><li><b>Chúc Tết mạng xã hội, lì xì điện tử &amp; chương trình trực tuyến:</b> Mọi người gửi thiệp chúc mừng, gọi video qua Zalo/Facebook, lì xì chuyển khoản sáng tạo và xem Táo Quân, chương trình đón giao thừa trực tuyến.</li><li><b>Diện áo dài chụp ảnh đường hoa:</b> Giới trẻ hào hứng khoác lên mình tà <span class="kw" data-kw="奥黛">áo dài</span> truyền thống lẫn cách tân, dạo đường hoa Nguyễn Huệ, phố ông đồ lưu giữ khoảnh khắc xuân.</li><li><b>Cỗ Tết tinh gọn &amp; du xuân ngắn ngày:</b> Nhiều nhà kết hợp nấu truyền thống với đặt món tiện lợi; sau mùng 1–2 lễ nghĩa trọn vẹn, cả gia đình tổ chức chuyến du lịch biển hoặc cao nguyên đầu năm.</li>',
    's6.note': 'Dù phương tiện kết nối và hình thức đón mừng thay đổi theo thời đại, đoàn tụ gia đình và tưởng nhớ tổ tiên vẫn mãi là linh hồn của Tết Việt.',
    's6.cap': 'Các bạn trẻ Việt Nam rạng rỡ trong tà áo dài vàng, đỏ, xanh ngọc dạo đường hoa mai chụp ảnh lưu niệm ngày xuân',
    's6.bal1Title': '✨ Hình thức đổi mới hiện đại',
    's6.bal1Desc': 'Gọi video chúc Tết, thiệp mạng xã hội, lì xì điện tử, xem chương trình trực tuyến, chụp ảnh áo dài tại đường hoa và du lịch gia đình ngắn ngày.',
    's6.bal2Title': '🏮 Giá trị cốt lõi bất biến',
    's6.bal2Desc': 'Nỗi niềm hướng về quê nhà đoàn tụ, nén hương tri ân tổ tiên đêm giao thừa, lễ nghĩa kính trên nhường dưới và niềm tin vào năm mới tốt lành.',

    // Section 8 (Learn & Quiz)
    's7.kicker': 'Phần 08 - Góc học tiếng Trung & Trắc nghiệm',
    's7.title': 'Từ vựng & Luyện học tiếng Trung chủ đề Tết Việt',
    's7.intro': 'Hệ thống 30 từ vựng trọng tâm về phong tục, 14 món ăn truyền thống và giao lưu văn hóa Tết kèm Pinyin chuẩn, giải nghĩa, phát âm, thẻ lật 3D và rút lì xì câu chúc.',
    's7.viewTable': '📋 Chế độ bảng từ',
    's7.viewCard': '🗂️ Chế độ thẻ lật 3D',
    's7.speakWord': '🔊 Phát âm từ',
    's7.flipHint': 'Nhấp vào thẻ để lật xem Pinyin, giải nghĩa và câu ví dụ',
    's7.speakSent': '🔊 Nghe câu ví dụ',
    's7.prevCard': '← Từ trước',
    's7.nextCard': 'Từ sau →',
    's7.shuffle': '🔀 Đổi thẻ ngẫu nhiên',

    'hb.title': 'Rút Lì Xì Đầu Xuân - Học Câu Chúc Tết Tiếng Trung',
    'hb.envTitle': 'Bao Lì Xì Đỏ Mừng Xuân',
    'hb.envSub': 'Nhấp vào bao lì xì để mở lời chúc may mắn',
    'hb.listen': '🔊 Nghe phát âm câu chúc',
    'hb.copy': '📋 Sao chép câu chúc',
    'hb.again': '🎲 Rút phong bao khác',

    'quiz.title': 'Trắc nghiệm văn hóa Tết Việt & So sánh Việt - Trung (13 câu)',
    'quiz.desc': 'Hoàn thành 13 câu trắc nghiệm (gồm phong tục, ẩm thực 3 miền và 5 câu so sánh Tết Việt Nam - Tết Trung Quốc) để kiểm tra kiến thức.',
    'quiz.submit': 'Nộp bài chấm điểm',
    'quiz.reset': 'Làm lại từ đầu',

    // Section 9 (Practice)
    's8.kicker': 'Phần 09 - Trung tâm luyện tập',
    's8.title': 'Bài tập củng cố tiếng Trung chuyên đề Tết Việt',
    's8.intro': 'Gồm 4 dạng bài tập: Điền từ vào chỗ trống, Phán đoán Đúng/Sai, Ghép nghĩa từ vựng và Đọc hiểu ngữ cảnh. Bấm nộp bài để xem điểm và lời giải chi tiết.',
    's8.submit': 'Nộp toàn bộ bài tập',
    's8.reset': 'Làm lại tất cả',

    // Section 7: Vietnam vs China Comparison
    'cmp.kicker': 'Phần 07 - So sánh Tết Việt - Trung',
    'cmp.title': 'So sánh Tết Việt Nam và Tết Trung Quốc',
    'cmp.tts': 'Tết Việt Nam và Tết Trung Quốc đều bắt đầu vào mùng 1 tháng Giêng âm lịch, mang ý nghĩa đoàn tụ và hy vọng mới, nhưng khác biệt rõ rệt về thời lượng, món ăn, trang phục, loài hoa và phong tục.',
    'cmp.intro': 'Việt Nam và Trung Quốc cùng thuộc vòng văn hóa Tết Âm lịch Đông Á, đều đón mùng 1 tháng Giêng với tinh thần sum họp; nhưng hai nước sở hữu những nét bản sắc rất riêng về ẩm thực, trang phục, loài hoa và tập quán.',
    'cmp.introPy': 'So sánh 9 khía cạnh văn hóa tiêu biểu giữa Tết Trung Quốc và Tết Việt Nam.',
    'cmp.sameTag': '🤝 Điểm tương đồng',
    'cmp.sameTitle': 'Nét chung giữa hai nền văn hóa',
    'cmp.sameDesc': 'Đều đón Tết vào mùng 1 tháng Giêng Âm lịch, có tục dọn nhà đón xuân, bữa cơm đoàn viên đêm giao thừa, chúc Tết họ hàng, mừng tuổi phong bao lì xì đỏ và cầu chúc năm mới bình an hạnh phúc.',
    'cmp.diffTag': '✨ Điểm khác biệt nổi bật',
    'cmp.diffTitle': 'Bản sắc riêng của mỗi quốc gia',
    'cmp.diffDesc': 'Tết Trung Quốc thường kéo dài đến Rằm tháng Giêng (Tết Nguyên Tiêu), nổi bật với sủi cảo, bánh tổ, bánh trôi, câu đối và đèn lồng đỏ; Tết Việt Nam tập trung 3 ngày chính với bánh chưng bánh tét, hoa đào – hoa mai vàng, áo dài, cúng gia tiên mâm ngũ quả và năm con Mèo.',
    'cmp.note': 'Điều thú vị giao lưu văn hóa: Trong 12 con giáp, Việt Nam dùng con Mèo (Mão) thay cho con Thỏ của Trung Quốc và hình tượng Trâu nước thay cho Bò vàng; ngoài ra do chênh lệch múi giờ (UTC+7 và UTC+8), có những năm hiếm hoi mùng 1 Tết hai nước chênh nhau 1 ngày.',

    // Section 10: Game
    's9.kicker': 'Phần 10 - Trò chơi tương tác thuyết trình',
    's9.title': 'Lật Mảnh Ghép - Đoán Tranh Tết Việt',
    's9.intro': 'Phiên bản nâng cấp dành cho thuyết trình: 4 bức tranh Tết hoàn toàn mới (không trùng hình minh họa phía trên) được che kín 100% dưới 6 mảnh ghép! Trả lời đúng câu hỏi để mở từng mảnh ghép — đoán đúng càng sớm, số sao càng cao!',
    'game.click': 'Bấm trả lời mở ô',
    'game.prompt': 'Hình ảnh đã được che kín hoàn toàn! Hãy chọn 1 ô số để trả lời câu hỏi và mở manh mối.',
    'game.tryGuess': '🎯 Đoán tranh ngay',
    'game.guess': '💡 Mở đáp án',
    'game.reset': '🔄 Chơi lại',

    'footer.brand': '🌸 Hành Trình Văn Hóa Tết Việt',
    'footer.blessing': 'Kính chúc năm mới an khang thịnh vượng - Vạn sự như ý!',
    'footer.credit': 'Trường Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT) - Khoa Ngoại ngữ - Ngành Ngôn ngữ Trung Quốc - Nhóm 5'
  }
};

// ==================== 2. DỮ LIỆU CHI TIẾT CÁC PHẦN TẾT THEO TÀI LIỆU MỚI ====================

// 2.1 Dòng thời gian Tết Việt Nam (Section 1)
const tetTimelineData = [
  {
    dateZh: '腊月廿三 (23 tháng Chạp)',
    dateVi: '23 tháng Chạp',
    titleZh: '祭灶神 - 放生红鲤鱼',
    titleVi: 'Cúng Ông Công Ông Táo',
    descZh: '准备供品与红鲤鱼恭送灶王爷上天禀报家事，标志着越南迎春准备正式拉开序幕。',
    descVi: 'Chuẩn bị lễ vật và thả cá chép đỏ tiễn Táo quân về trời, chính thức mở đầu mùa Tết.'
  },
  {
    dateZh: '腊月廿五至廿九',
    dateVi: '25 – 29 tháng Chạp',
    titleZh: '扫墓 - 大扫除 - 逛花市 - 包粽',
    titleVi: 'Tảo mộ - Dọn nhà - Chợ hoa - Gói bánh',
    descZh: '修整先人坟地、打扫装饰房屋、选购桃花黄梅金桔与年货，全家围炉包方粽或圆筒粽。',
    descVi: 'Đi tảo mộ tổ tiên, lau dọn trang trí nhà cửa, đi chợ hoa Tết và quây quần gói nấu bánh chưng, bánh tét.'
  },
  {
    dateZh: '除夕（腊月三十 / 廿九）',
    dateVi: 'Chiều & Đêm 30 Tết',
    titleZh: '祭祖团圆饭 - 守岁迎新',
    titleVi: 'Cúng Tất niên - Đón Giao thừa',
    descZh: '下午设丰盛团圆宴祭请祖先回家过年；子时内外双祭天地神灵，看烟花守岁迎新年。',
    descVi: 'Chiều cúng tất niên ăn cơm sum họp; nửa đêm cúng Giao thừa trong nhà ngoài trời, ngắm pháo hoa.'
  },
  {
    dateZh: '正月初一 (Mùng 1)',
    dateVi: 'Mùng 1 Tết (Tết Cha)',
    titleZh: '冲地迎首客 - 拜父方亲族',
    titleVi: 'Xông đất - Chúc Tết bên nội',
    descZh: '迎接新年第一位吉祥访客“冲地”，穿新衣与奥黛向父方长辈拜年、派发利是红包。',
    descVi: 'Đón người xông đất hợp tuổi, mặc áo mới và áo dài chúc Tết gia đình bên nội, mừng tuổi lì xì.'
  },
  {
    dateZh: '正月初二 (Mùng 2)',
    dateVi: 'Mùng 2 Tết (Tết Mẹ)',
    titleZh: '拜母方亲族 - 走亲访友',
    titleVi: 'Chúc Tết bên ngoại & họ hàng',
    descZh: '携礼拜访母方长辈与亲朋好友，围坐客厅品清茶、尝蜜饯瓜子，畅叙亲情友谊。',
    descVi: 'Về chúc Tết ông bà ngoại, thăm hỏi họ hàng bạn bè, thưởng trà ăn mứt và trò chuyện ấm áp.'
  },
  {
    dateZh: '正月初三至正月十五',
    dateVi: 'Mùng 3 – Rằm tháng Giêng',
    titleZh: '拜师 - 送祖 - 祈福踏青',
    titleVi: 'Tết Thầy - Hóa vàng - Du xuân',
    descZh: '初三向老师拜年并举行送祖烧纸仪礼（Lễ hóa vàng）；之后寺庙祈福、新春求字与踏青出游直至元宵。',
    descVi: 'Mùng 3 tri ân thầy cô và làm lễ hóa vàng tiễn tổ tiên; tiếp nối các hoạt động đi chùa, xin chữ, du xuân.'
  }
];

// 2.2 Các bước chuẩn bị trước Tết (Section 2)
const prepStepsData = [
  {
    numZh: '步骤 01 - 祭灶与扫墓',
    numVi: 'Bước 01 - Cúng Ông Táo & Tảo mộ',
    titleZh: '腊月廿三放生鲤鱼、祭扫先人坟墓',
    titleVi: 'Thả cá chép 23 tháng Chạp & đi tảo mộ',
    descZh: '供奉三尾活红鲤鱼、纸帽纸靴送灶王爷上天禀报平安，随后全家修整先人墓地、拔草添土、焚香恭请祖先回家共度新春。',
    descVi: 'Chuẩn bị mũ áo giấy và 3 con cá chép đỏ sống thả xuống sông hồ tiễn Táo quân; sau đó con cháu sửa sang phần mộ, thắp hương mời ông bà về ăn Tết.'
  },
  {
    numZh: '步骤 02 - 大扫除与饰家',
    numVi: 'Bước 02 - Tổng vệ sinh & Trang trí',
    titleZh: '打扫房屋擦拭神坛、悬挂春联灯笼',
    titleVi: 'Dọn dẹp nhà cửa, lau bàn thờ & treo đèn',
    descZh: '彻底清扫庭院房间、擦亮铜香炉与祖先祭坛、换新香脚，寓意扫除旧年晦气、以洁净焕新的空间迎接新春福气。',
    descVi: 'Tổng vệ sinh toàn bộ nhà cửa, đánh bóng bộ lư đồng, bao sái bàn thờ tổ tiên và treo câu đối, đèn lồng để xua đi cũ kỹ, đón vượng khí.'
  },
  {
    numZh: '步骤 03 - 逛花市办年货',
    numVi: 'Bước 03 - Chợ hoa & Sắm Tết',
    titleZh: '选购桃花黄梅金桔与年节礼品',
    titleVi: 'Chọn Đào, Mai, Quất & mua sắm quà Tết',
    descZh: '逛河内广霸/日新花市或胡志明市平东码头水上花市，购置年花、奥黛新衣、春节蜜饯、西瓜子、葵花籽、名茶与利是红封。',
    descVi: 'Dạo chợ hoa Quảng Bá, Nhật Tân (miền Bắc) hay bến Bình Đông (miền Nam) chọn hoa Tết, sắm áo dài, mứt hạt, trà bánh, quà biếu và bao lì xì.'
  },
  {
    numZh: '步骤 04 - 包粽与摆果盘',
    numVi: 'Bước 04 - Gói bánh & Bày ngũ quả',
    titleZh: '围炉包方粽圆筒粽、供奉五果盘',
    titleVi: 'Quây quần gói nấu bánh & bày Mâm ngũ quả',
    descZh: '淘糯米、煮绿豆、腌五花肉，全家分工包方粽或圆筒粽并彻夜守炉慢煮 10–12 小时；同时挑选五种吉祥鲜果端正摆设于神坛。',
    descVi: 'Ngâm nếp, đồ đậu xanh, ướp thịt ba chỉ rồi cả nhà gói bánh chưng/bánh tét luộc 10–12 tiếng bên bếp lửa; chọn 5 loại quả tươi đẹp dâng gia tiên.'
  }
];

// 2.2b Bốn điều kiêng kỵ / lưu ý văn hóa ngày Tết (Section 3)
const tetTaboosData = [
  {
    titleZh: '🧹 初一忌向外扫地倒垃圾',
    titleVi: '🧹 Kiêng quét rác ra cửa mùng 1',
    descZh: '民间认为初一扫地出门会把财神与好运一同扫走，因此务必在除夕夜之前打扫完毕；若需清理可暂聚屋内角落。',
    descVi: 'Quan niệm dân gian cho rằng quét nhà hất rác ra ngoài ngày đầu năm sẽ quét mất tài lộc, nên mọi nhà hoàn tất dọn dẹp trước giao thừa.'
  },
  {
    titleZh: '🗣️ 忌口出恶言与发生争吵',
    titleVi: '🗣️ Giữ hòa khí, tránh cãi vã to tiếng',
    descZh: '新春伊始讲究笑脸迎人、互道“恭喜”“平安”等吉祥话，忌讳争执哭闹或说不吉利词语，祈愿全年和顺。',
    descVi: 'Đầu xuân mọi người luôn giữ thái độ vui vẻ, nói lời hay ý đẹp, kiêng cãi vã hay nặng lời để cả năm thuận hòa, êm ấm.'
  },
  {
    titleZh: '🍽️ 忌打碎碗碟杯具',
    titleVi: '🍽️ Tránh làm rơi vỡ bát đĩa, đồ đạc',
    descZh: '器物破碎谐音“分裂、破财”，人们在正月初一至初三取放餐具与茶杯格外小心，寓意全家团圆完整。',
    descVi: 'Đổ vỡ tượng trưng cho sự chia lìa, hao hụt; do đó ba ngày đầu năm mọi người rất cẩn trọng khi cầm nắm chén bát, ly tách.'
  },
  {
    titleZh: '💰 年初忌借钱、讨债与赊账',
    titleVi: '💰 Kiêng vay mượn, đòi nợ đầu năm',
    descZh: '越南家庭习惯在除夕前清还旧账，正月初一不向他人借钱也不上门催债，寓意新一年财源稳固、免于奔波。',
    descVi: 'Người Việt thường thanh toán xong nợ cũ trước giao thừa và tránh vay mượn hay đòi nợ ngày Tết để cả năm tài chính hanh thông.'
  }
];

// 2.3 12 Hoạt động truyền thống ngày Tết Việt - Trung (Theo bảng tài liệu mới - Section 3)
let currentActivityPhase = 'all';
const tetActivitiesData = [
  {
    phase: 'prep',
    phaseZh: '节前准备',
    phaseVi: 'Trước Tết',
    vi: 'Dọn dẹp nhà cửa đón Tết',
    zh: '打扫屋子迎新年',
    py: 'dǎsǎo wūzi yíng xīnnián',
    descZh: '清扫室内外并整理祖先祭坛，寓意辞旧迎新、纳吉迎祥。',
    descVi: 'Lau dọn toàn bộ nhà cửa và bàn thờ tổ tiên với ý nghĩa tống cựu nghênh tân.'
  },
  {
    phase: 'prep',
    phaseZh: '节前准备',
    phaseVi: 'Trước Tết',
    vi: 'Trang trí nhà cửa / chưng hoa ngày Tết',
    zh: '装饰房屋 / 摆年花',
    py: 'zhuāngshì fángwū / bǎi niánhuā',
    descZh: '悬挂红灯笼、对联，摆放桃花、黄梅花或金桔盆栽增添年味。',
    descVi: 'Treo đèn lồng, câu đối và chưng hoa đào, hoa mai vàng hoặc cây quất đón xuân.'
  },
  {
    phase: 'prep',
    phaseZh: '节前准备',
    phaseVi: 'Trước Tết',
    vi: 'Đi chợ hoa Tết',
    zh: '逛年货花市',
    py: 'guàng niánhuò huāshì',
    descZh: '岁末携家人漫步春花市，赏花拍照并选购鲜花与年货礼品。',
    descVi: 'Cùng gia đình dạo chợ hoa xuân cuối năm, ngắm hoa và mua sắm đồ Tết.'
  },
  {
    phase: 'prep',
    phaseZh: '节前准备',
    phaseVi: 'Trước Tết',
    vi: 'Gói bánh chưng / bánh tét',
    zh: '包方粽 / 包圆筒粽',
    py: 'bāo fāngzòng / bāo yuántǒngzòng',
    descZh: '全家人分工洗叶、裹馅、绑竹篾，彻夜守炉煮粽共话家常。',
    descVi: 'Cả nhà quây quần rửa lá, gói bánh chưng hoặc bánh tét và canh nồi bánh thâu đêm.'
  },
  {
    phase: 'eve',
    phaseZh: '除夕跨年',
    phaseVi: 'Đêm Giao thừa',
    vi: 'Nấu ăn ngày Tết / chuẩn bị mâm cỗ',
    zh: '做年夜饭 / 准备团圆宴',
    py: 'zuò niányèfàn / zhǔnbèi tuányuányàn',
    descZh: '精心烹制白切鸡、粽子、肉菜与汤品，筹备庄重丰盛的岁末年席。',
    descVi: 'Nấu các món truyền thống thịnh soạn dâng cúng tổ tiên và đãi cả gia đình.'
  },
  {
    phase: 'eve',
    phaseZh: '除夕跨年',
    phaseVi: 'Đêm Giao thừa',
    vi: 'Cúng gia tiên / cúng tất niên / cúng giao thừa',
    zh: '祭祖 / 祭除夕 / 守岁祭拜',
    py: 'jìzǔ / jì chúxī / shǒusuì jìbài',
    descZh: '虔诚焚香恭请祖先回家过年，并于除夕子时敬祭天地与家神。',
    descVi: 'Thành kính dâng hương mời ông bà về ăn Tết và làm lễ cúng giao thừa thiêng liêng.'
  },
  {
    phase: 'eve',
    phaseZh: '除夕跨年',
    phaseVi: 'Đêm Giao thừa',
    vi: 'Đón giao thừa / xem pháo hoa',
    zh: '跨年 / 看烟花',
    py: 'kuànián / kàn yānhuā',
    descZh: '在零点钟声敲响之际欣赏绚烂烟花，共同迈入充满希望的新一年。',
    descVi: 'Chào đón thời khắc chuyển giao năm mới và thưởng thức màn pháo hoa rực rỡ.'
  },
  {
    phase: 'newyear',
    phaseZh: '新春礼俗',
    phaseVi: 'Đầu năm mới',
    vi: 'Chúc Tết / mừng tuổi / lì xì',
    zh: '拜年 / 发压岁钱 / 发红包',
    py: 'bàinián / fā yāsuìqián / fā hóngbāo',
    descZh: '向长辈亲友互致新春祝福，并以红封利是传递健康平安与好运祝愿。',
    descVi: 'Gửi lời chúc an khang đến người thân và trao phong bao lì xì đỏ cầu may mắn.'
  },
  {
    phase: 'newyear',
    phaseZh: '新春礼俗',
    phaseVi: 'Đầu năm mới',
    vi: 'Đi chùa đầu năm / xin lộc / hái lộc',
    zh: '新春去寺庙祈福 / 求签 / 讨吉利',
    py: 'xīnchūn qù sìmiào qífú / qiúqiān / tǎo jílì',
    descZh: '新春赴古寺烧香礼佛，祈求家人平安顺遂，求签或讨吉祈福。',
    descVi: 'Viếng chùa đầu xuân lễ Phật, cầu bình an cho gia đình, xin xăm và hái lộc.'
  },
  {
    phase: 'newyear',
    phaseZh: '新春礼俗',
    phaseVi: 'Đầu năm mới',
    vi: 'Xin chữ đầu năm',
    zh: '新春求字',
    py: 'xīnchūn qiúzì',
    descZh: '前往文庙或书法街向书法先生求取“福、禄、寿、安、学”等墨宝春字。',
    descVi: 'Đến Văn Miếu hoặc phố ông đồ xin chữ thư pháp cát tường treo trong nhà đầu năm.'
  },
  {
    phase: 'newyear',
    phaseZh: '新春礼俗',
    phaseVi: 'Đầu năm mới',
    vi: 'Du xuân / đi chơi Tết',
    zh: '踏青 / 春节出游',
    py: 'tàqīng / chūnjié chūyóu',
    descZh: '身着新衣与奥黛游览花街、公园、庙会或与家人展开新春短途旅行。',
    descVi: 'Mặc áo dài, đồ mới dạo đường hoa, tham dự lễ hội xuân hoặc du lịch cùng người thân.'
  },
  {
    phase: 'newyear',
    phaseZh: '新春礼俗',
    phaseVi: 'Đầu năm mới',
    vi: 'Họp mặt gia đình / sum họp ngày Tết',
    zh: '家庭聚会 / 春节团圆',
    py: 'jiātíng jùhuì / chūnjié tuányuán',
    descZh: '三代同堂欢聚一堂，分享一年收获、畅谈梦想，感受浓浓亲情暖意。',
    descVi: 'Nhiều thế hệ sum vầy dưới mái nhà, sẻ chia niềm vui và gắn kết tình cảm gia đình.'
  }
];

// 2.4 14 Món ăn truyền thống ngày Tết Việt - Trung (Theo bảng tài liệu mới - Section 4)
let currentDishCat = 'all';
const tetDishesData = [
  {
    cat: 'main',
    vi: 'Bánh chưng',
    zh: '粽子（方粽）',
    py: 'zòngzi (fāngzòng)',
    regionZh: '北方代表',
    regionVi: 'Miền Bắc',
    descZh: '柊叶包糯米、绿豆与五花肉呈四方形，象征广袤大地与感恩祖先。',
    descVi: 'Gói lá dong hình vuông với nếp, đậu xanh, thịt ba chỉ; tượng trưng cho Đất Mẹ và đạo hiếu.'
  },
  {
    cat: 'main',
    vi: 'Bánh tét',
    zh: '粽子（圆筒粽）',
    py: 'zòngzi (yuántǒngzòng)',
    regionZh: '中南部代表',
    regionVi: 'Miền Trung & Nam',
    descZh: '香蕉叶裹成修长圆柱形，分咸馅与甜馅，切片圆润寓意阖家团圆。',
    descVi: 'Gói lá chuối hình trụ dài, có nhân mặn và nhân ngọt chuối; lát bánh tròn tượng trưng sum vầy.'
  },
  {
    cat: 'main',
    vi: 'Thịt kho tàu (thịt kho hột vịt)',
    zh: '红烧肉炖鸭蛋',
    py: 'hóngshāoròu dùn yādàn',
    regionZh: '南方代表',
    regionVi: 'Miền Nam',
    descZh: '鲜椰汁慢炖五花肉与整颗鸭蛋，方肉配圆蛋寓意“天圆地方、方圆和谐”。',
    descVi: 'Thịt ba chỉ cắt vuông kho nước dừa cùng trứng vịt tròn, tượng trưng vuông tròn hài hòa, sung túc.'
  },
  {
    cat: 'main',
    vi: 'Giò lụa (chả lụa)',
    zh: '越南扎肉',
    py: 'Yuènán zhāròu',
    regionZh: '全国通用',
    regionVi: 'Cả 3 miền',
    descZh: '精选鲜猪肉捶打成泥、香蕉叶扎紧蒸熟，切盘如花瓣寓意富裕吉祥。',
    descVi: 'Thịt lợn giã nhuyễn gói lá chuối luộc chín, thơm mịn, tượng trưng cho sự đủ đầy sang trọng.'
  },
  {
    cat: 'main',
    vi: 'Giò thủ (giò xào)',
    zh: '猪头肉冻',
    py: 'zhūtóuròu dòng',
    regionZh: '北方常见',
    regionVi: 'Miền Bắc & cả nước',
    descZh: '猪耳、猪舌与黑木耳、胡椒翻炒压实成型，口感脆爽咸香，佐腌大葱极佳。',
    descVi: 'Tai, mũi, lưỡi heo xào mộc nhĩ, tiêu thơm rồi ép chặt; giòn sần sật, ăn kèm dưa hành rất hợp.'
  },
  {
    cat: 'main',
    vi: 'Xôi gấc',
    zh: '木鳖果糯米饭',
    py: 'mùbiēguǒ nuòmǐfàn',
    regionZh: '全国通用',
    regionVi: 'Cả 3 miền',
    descZh: '以天然红润的木鳖果与糯米同蒸，色泽朱红喜庆，象征新年红红火火、鸿运当头。',
    descVi: 'Nếp đồ cùng quả gấc chín tạo màu đỏ son tự nhiên, biểu trưng cho may mắn và hỷ sự đầu năm.'
  },
  {
    cat: 'main',
    vi: 'Nem rán (chả giò)',
    zh: '越南炸春卷',
    py: 'Yuènán zhá chūnjuǎn',
    regionZh: '全国通用',
    regionVi: 'Cả 3 miền',
    descZh: '薄米纸裹猪肉、虾仁、粉丝与木耳炸至金黄酥脆，是越南年席不可或缺的经典菜。',
    descVi: 'Bánh tráng cuốn thịt, mộc nhĩ, miến, rau củ chiên vàng giòn rụm, chấm nước mắm chua ngọt.'
  },
  {
    cat: 'main',
    vi: 'Gà luộc nguyên con',
    zh: '整只白切鸡',
    py: 'zhěngzhī báiqiējī',
    regionZh: '祭祀必备',
    regionVi: 'Cúng lễ 3 miền',
    descZh: '祭祖与除夕神坛必备，鸡皮金黄油亮，常在鸡喙衔一朵红玫瑰，寓意新岁光明顺遂。',
    descVi: 'Món cúng quan trọng trên bàn thờ giao thừa và tất niên, da vàng óng mang ý nghĩa khởi đầu tốt đẹp.'
  },
  {
    cat: 'side',
    vi: 'Dưa hành muối',
    zh: '腌大葱',
    py: 'yān dàcōng',
    regionZh: '北方代表',
    regionVi: 'Miền Bắc',
    descZh: '酸爽微辛的传统腌葱头，素有“肥肉、腌葱、红对联”之谚，与方粽肉冻绝配解腻。',
    descVi: 'Hành củ muối chua cay dịu, đi vào câu đối "Thịt mỡ, dưa hành, câu đối đỏ", giúp chống ngấy ngày Tết.'
  },
  {
    cat: 'side',
    vi: 'Củ kiệu muối',
    zh: '腌藠头',
    py: 'yān jiàotóu',
    regionZh: '中南部代表',
    regionVi: 'Miền Trung & Nam',
    descZh: '洁白脆嫩的糖醋腌藠头，南方家庭常配虾干拌食，爽口开胃，是圆筒粽的最佳搭档。',
    descVi: 'Củ kiệu trắng giòn chua ngọt, miền Nam thường trộn cùng tôm khô ăn kèm bánh tét cực kỳ bắt vị.'
  },
  {
    cat: 'side',
    vi: 'Canh khổ qua nhồi thịt',
    zh: '肉酿苦瓜汤',
    py: 'ròu niàng kǔguā tāng',
    regionZh: '南方代表',
    regionVi: 'Miền Nam',
    descZh: '苦瓜酿猪肉木耳炖清汤，越语“khổ qua”谐音“苦去甘来”，寄托旧年辛劳尽去的吉愿。',
    descVi: 'Khổ qua nhồi thịt băm mộc nhĩ hầm mềm thanh mát, gửi gắm mong ước mọi nỗi khổ năm cũ sẽ qua đi.'
  },
  {
    cat: 'snack',
    vi: 'Mứt Tết',
    zh: '春节蜜饯',
    py: 'chūnjié mìjiàn',
    regionZh: '待客必备',
    regionVi: 'Khay bánh kẹo Tết',
    descZh: '包含椰丝糖、生姜片、糖莲子、冬瓜糖与胡萝卜糖等，色彩缤纷，配热茶热情款待宾客。',
    descVi: 'Đa dạng mứt dừa, mứt gừng, mứt hạt sen, mứt bí đao... đặt trong khay đẹp đãi khách bên tách trà nóng.'
  },
  {
    cat: 'snack',
    vi: 'Hạt dưa',
    zh: '西瓜子',
    py: 'xīguāzǐ',
    regionZh: '待客必备',
    regionVi: 'Khay hạt ngày Tết',
    descZh: '鲜红喜庆的炒西瓜子象征红火团圆，亲友拜年围坐嗑瓜子、唠家常气氛融洽。',
    descVi: 'Hạt dưa nhuộm đỏ tươi mang sắc xuân may mắn, rôm rả tiếng tách hạt trò chuyện ngày đầu năm.'
  },
  {
    cat: 'snack',
    vi: 'Hạt hướng dương',
    zh: '葵花籽',
    py: 'kuíhuāzǐ',
    regionZh: '待客必备',
    regionVi: 'Khay hạt ngày Tết',
    descZh: '香脆可口的炒葵花籽寓意向阳而生、蒸蒸日上，是现代与传统客厅茶几上的人气零嘴。',
    descVi: 'Hạt hướng dương rang thơm bùi, biểu tượng hướng về ánh sáng tươi mới, rất được ưa chuộng dịp Tết.'
  }
];

// 2.5 Ma trận so sánh 3 miền Bắc - Trung - Nam (Section 5)
const regionMatrixData = [
  {
    labelZh: '新春气候',
    labelVi: 'Khí hậu',
    northZh: '微寒常伴细雨，围炉氛围浓厚',
    northVi: 'Se lạnh, mưa phùn lất phất, ấm áp bên bếp lửa',
    centralZh: '凉爽偶有春雨，清雅宁静',
    centralVi: 'Mát mẻ xen lẫn chút se lạnh dịu nhẹ',
    southZh: '阳光明媚温暖，街头花繁叶茂',
    southVi: 'Nắng vàng rực rỡ, khô ráo thuận tiện du xuân'
  },
  {
    labelZh: '代表年花',
    labelVi: 'Hoa đặc trưng',
    northZh: '粉红/绛红桃花、金桔树',
    northVi: 'Hoa đào phai, bích đào, cây quất',
    centralZh: '桃花与黄梅花兼备，另有万寿菊',
    centralVi: 'Cả hoa mai và hoa đào, cúc vạn thọ',
    southZh: '五瓣金黄梅花、万寿菊',
    southVi: 'Hoa mai vàng 5 cánh, cúc vạn thọ'
  },
  {
    labelZh: '传统粽子',
    labelVi: 'Bánh truyền thống',
    northZh: '柊叶包裹的方形方粽（Bánh chưng）',
    northVi: 'Bánh chưng vuông gói lá dong',
    centralZh: '紧实耐存的圆筒粽（Bánh tét），部分地区也包方粽',
    centralVi: 'Bánh tét dẻo chắc (một số nơi gói cả bánh chưng)',
    southZh: '香蕉叶包裹的咸/甜圆筒粽（Bánh tét）',
    southVi: 'Bánh tét gói lá chuối (nhân mặn, nhân chuối ngọt)'
  },
  {
    labelZh: '特色年菜',
    labelVi: 'Món ăn nổi bật',
    northZh: '猪头肉冻、越式扎肉、竹笋汤、炸春卷、腌大葱',
    northVi: 'Giò thủ, thịt đông, giò lụa, canh măng, nem rán, dưa hành',
    centralZh: '鱼露浸猪肉、什锦腌菜、酸肉卷、宫廷风味糕点',
    centralVi: 'Thịt ngâm nước mắm, dưa món, nem chua, bánh in xứ Huế',
    southZh: '红烧肉炖鸭蛋、肉酿苦瓜汤、腌藠头配虾干',
    southVi: 'Thịt kho tàu trứng vịt, canh khổ qua, củ kiệu tôm khô'
  },
  {
    labelZh: '五果盘特色',
    labelVi: 'Mâm ngũ quả',
    northZh: '讲究五行配色：青香蕉托金柚，配佛手、柿子、柑橘',
    northVi: 'Theo ngũ hành: nải chuối xanh đỡ bưởi, phật thủ, hồng, quýt',
    centralZh: '不拘固定种类，以当季鲜果虔诚供奉祖先',
    centralVi: 'Linh hoạt theo sản vật địa phương, đề cao lòng thành',
    southZh: '越语谐音祈福：番荔枝、椰子、木瓜、芒果（祈求够用）',
    southVi: 'Nói lái "Cầu – Dừa – Đủ – Xoài" (cầu vừa đủ xài), tránh chuối'
  },
  {
    labelZh: '礼俗与节庆氛围',
    labelVi: 'Phong tục & Không khí',
    northZh: '讲究传统四碗四碟年席、文庙求字、初一冲地礼制严谨',
    northVi: 'Chuộng mâm cỗ 4 bát 4 đĩa chuẩn mực, xin chữ Văn Miếu, lễ nghi trang trọng',
    centralZh: '承袭古都家风，宗族家祠祭祖隆重，节俭重情义',
    centralVi: 'Đậm gia phong cố đô, cúng nhà thờ họ trang nghiêm, tình nghĩa sâu sắc',
    southZh: '花街夜市通宵热闹、拜年走动爽朗热情、喜穿奥黛出游',
    southVi: 'Đường hoa sôi động suốt đêm, chúc Tết cởi mở phóng khoáng, du xuân rộn ràng'
  }
];

// 2.6 Dữ liệu So sánh Tết Việt Nam & Tết Trung Quốc (9 hạng mục theo bảng tài liệu mới - Section 9)
let currentCompareCat = 'all';
const compareData = [
  {
    cat: 'basic',
    icon: '🗓️',
    itemZh: '时间与时长',
    itemVi: 'Thời gian',
    cnZh: '农历正月初一是春节，节日活动通常持续到正月十五（元宵节）。',
    cnVi: 'Mùng 1 tháng Giêng Âm lịch là ngày Tết; các hoạt động lễ hội thường kéo dài đến Rằm tháng Giêng (Tết Nguyên Tiêu).',
    vnZh: '农历正月初一是春节，主要庆祝活动一般持续三天左右（初一至初三）。',
    vnVi: 'Mùng 1 tháng Giêng Âm lịch là ngày Tết; các hoạt động ăn Tết chính thường tập trung trong khoảng 3 ngày (Mùng 1 – Mùng 3).'
  },
  {
    cat: 'basic',
    icon: '🏷️',
    itemZh: '节日名称',
    itemVi: 'Tên gọi ngày lễ',
    cnZh: '称为《春节》，民间也亲切地叫作《过年》。',
    cnVi: 'Gọi là “Xuân Tiết” (春节), trong dân gian còn gọi là “Quá Niên” (过年).',
    vnZh: '称为“春节”或“越南传统新年”（Tết Nguyên Đán），也简称《Tết》。',
    vnVi: 'Gọi là “Tết Nguyên Đán” hoặc “Tết cổ truyền”, thường gọi ngắn gọn là “Tết”.'
  },
  {
    cat: 'culture',
    icon: '🥟',
    itemZh: '传统食物',
    itemVi: 'Ẩm thực truyền thống',
    cnZh: '北方人喜欢吃饺子，南方人常吃年糕、汤圆和年节鱼肉菜肴。',
    cnVi: 'Người miền Bắc chuộng sủi cảo (bánh chẻo), người miền Nam hay ăn bánh tổ (niên cao) và bánh trôi (thang viên).',
    vnZh: '越南人主要吃方形粽子（Bánh chưng）和圆筒粽（Bánh tét），搭配卤肉炖鸭蛋、扎肉、腌大葱与腌藠头。',
    vnVi: 'Người Việt chủ yếu ăn bánh chưng vuông và bánh tét hình trụ, kèm thịt kho tàu, giò lụa, dưa hành, củ kiệu.'
  },
  {
    cat: 'culture',
    icon: '👘',
    itemZh: '传统服装',
    itemVi: 'Trang phục truyền thống',
    cnZh: '人们常穿红色的新衣服（或唐装、新中式服饰），寓意红火吉祥和好运。',
    cnVi: 'Mọi người thường mặc quần áo mới màu đỏ (hoặc Đường trang, trang phục truyền thống) tượng trưng may mắn, cát tường.',
    vnZh: '人们常穿越南传统民族服装，尤其是典雅飘逸的奥黛（Áo dài），也喜爱穿亮丽新衣。',
    vnVi: 'Người dân chuộng mặc quốc phục truyền thống, đặc biệt là tà Áo dài rực rỡ, đồng thời sắm quần áo mới du xuân.'
  },
  {
    cat: 'culture',
    icon: '🌸',
    itemZh: '传统花卉',
    itemVi: 'Hoa trưng bày ngày Tết',
    cnZh: '常见的春节花卉有梅花、水仙花、桃花、金桔和蝴蝶兰等。',
    cnVi: 'Các loài hoa Tết quen thuộc gồm hoa mai (mận), hoa thủy tiên, hoa đào, quất cảnh và lan hồ điệp.',
    vnZh: '地域特色鲜明：北方人喜爱粉红桃花与金桔树，南方人偏爱灿烂的五瓣黄梅花。',
    vnVi: 'Đậm nét vùng miền: miền Bắc ưa chuộng hoa đào thắm và cây quất, miền Nam yêu thích hoa mai vàng 5 cánh.'
  },
  {
    cat: 'custom',
    icon: '🏮',
    itemZh: '节日活动',
    itemVi: 'Hoạt động ngày lễ',
    cnZh: '人们贴春联、挂红灯笼、看春晚、放鞭炮烟花、拜年和发红包。',
    cnVi: 'Dán câu đối đỏ (xuân liên), treo đèn lồng đỏ, xem Xuân Vãn, đốt pháo hoa, chúc Tết và lì xì.',
    vnZh: '人们打扫房屋、祭灶神与祭祖、冲地迎首客、拜年、发红包、新春求字和去寺庙祈福。',
    vnVi: 'Dọn dẹp trang trí nhà cửa, cúng ông Táo & gia tiên, xông đất, chúc Tết, lì xì, xin chữ và đi chùa cầu an.'
  },
  {
    cat: 'custom',
    icon: '🍽️',
    itemZh: '家庭习俗',
    itemVi: 'Phong tục gia đình',
    cnZh: '除夕晚上，家人团聚一起吃丰盛的年夜饭、守岁，共迎新年的到来。',
    cnVi: 'Đêm Giao thừa, cả gia đình quây quần ăn bữa cơm tất niên thịnh soạn và thức đón năm mới (thủ tuế).',
    vnZh: '除夕下午或晚上，家人先举行庄重的祭祖仪式，随后围坐吃团圆饭，守岁迎接新年。',
    vnVi: 'Chiều hoặc tối 30 Tết, gia đình làm lễ cúng gia tiên trang nghiêm rồi cùng ăn bữa cơm đoàn viên đón năm mới.'
  },
  {
    cat: 'custom',
    icon: '🧧',
    itemZh: '红包习俗',
    itemVi: 'Phong tục lì xì',
    cnZh: '长辈给晚辈发压岁钱红包，祝愿他们健康、平安、学习进步。',
    cnVi: 'Người lớn mừng tuổi phong bao hồng bao cho con cháu, chúc sức khỏe, bình an và học hành tiến bộ.',
    vnZh: '长辈给晚辈发利是红包（Lì xì），成年晚辈也常向父母祖辈敬献祝寿红包，祝愿健康、平安、好运。',
    vnVi: 'Người lớn lì xì cho trẻ nhỏ và con cháu cũng mừng tuổi chúc thọ ông bà cha mẹ, cầu chúc sức khỏe, bình an, may mắn.'
  },
  {
    cat: 'custom',
    icon: '❤️',
    itemZh: '节日意义',
    itemVi: 'Ý nghĩa văn hóa',
    cnZh: '象征家庭团圆、幸福吉祥和新一年的美好希望。',
    cnVi: 'Tượng trưng cho sự đoàn viên gia đình, hạnh phúc cát tường và niềm hy vọng tốt đẹp cho năm mới.',
    vnZh: '象征家庭团圆、饮水思源、感恩祖先以及对新一年的美好期待。',
    vnVi: 'Tượng trưng cho đoàn tụ gia đình, đạo lý uống nước nhớ nguồn, tri ân tổ tiên và ước vọng tươi sáng cho năm mới.'
  }
];

// ==================== 3. TỪ VỰNG CHUYÊN ĐỀ TẾT VIỆT (30 TỪ) ====================
const vocabData = [
  { id: 1, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '越南春节', py: 'Yuènán Chūnjié', meaningZh: '越南农历新年，一年之中最隆重且最具温情的传统节日', meaningVi: 'Tết Nguyên Đán Việt Nam, lễ hội cổ truyền lớn nhất trong năm', exZh: '越南春节是全家人团圆和祭拜祖先的重要节日。', exVi: 'Tết Việt Nam là dịp sum họp gia đình và cúng bái tổ tiên.' },
  { id: 2, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '辞旧迎新', py: 'cí jiù yíng xīn', meaningZh: '告别旧岁，迎接新年的美好开端', meaningVi: 'Tiễn năm cũ, đón chào năm mới', exZh: '家家户户打扫屋子，寓意辞旧迎新。', exVi: 'Mọi nhà quét dọn nhà cửa với ngụ ý tiễn năm cũ đón năm mới.' },
  { id: 3, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '祭灶神', py: 'jì zàoshén', meaningZh: '农历腊月二十三祭拜灶王爷并放生红鲤鱼的传统仪式', meaningVi: 'Cúng ông Công ông Táo ngày 23 tháng Chạp và thả cá chép', exZh: '腊月二十三，越南家庭有祭灶神和放生红鲤鱼的习俗。', exVi: 'Ngày 23 tháng Chạp, gia đình Việt có tục cúng ông Táo và thả cá chép.' },
  { id: 4, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '祭祖', py: 'jìzǔ', meaningZh: '虔诚设案供奉佳肴与香火，缅怀感恩历代祖先', meaningVi: 'Thờ cúng tổ tiên (Cúng gia tiên)', exZh: '除夕下午，全家人先举行祭祖仪式再吃团圆饭。', exVi: 'Chiều 30 Tết, cả nhà làm lễ cúng gia tiên trước khi ăn cơm đoàn viên.' },
  { id: 5, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '岁末团年饭', py: 'suìmò tuánniánfàn', meaningZh: '除夕下午或傍晚全家人围坐共享的团圆晚宴', meaningVi: 'Bữa cơm tất niên cuối năm', exZh: '无论工作多忙，大家都盼望回家吃一顿岁末团年饭。', exVi: 'Dù bận rộn đến đâu, ai cũng mong về nhà ăn bữa cơm tất niên.' },
  { id: 6, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '冲地', py: 'chōngdì', meaningZh: '农历正月初一第一位踏入家门拜年贺岁的重要访客', meaningVi: 'Tục xông đất đầu năm', exZh: '越南人非常看重新年第一位前来“冲地”的客人。', exVi: 'Người Việt Nam rất coi trọng người khách đầu tiên đến xông đất.' },
  { id: 7, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '拜年', py: 'bàinián', meaningZh: '初一至初三拜访长辈、亲戚与师长表达新春祝福', meaningVi: 'Chúc Tết đầu năm', exZh: '民间常说“初一拜父，初二拜母，初三拜师”。', exVi: 'Dân gian có câu: "Mùng 1 Tết Cha, mùng 2 Tết Mẹ, mùng 3 Tết Thầy".' },
  { id: 8, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '利是红包', py: 'lìshì hóngbāo', meaningZh: '春节派发的压岁钱红包，寄托平安健康与好运祝愿', meaningVi: 'Bao lì xì đỏ may mắn đầu năm', exZh: '长辈给孩子们派发装在红封里的利是红包。', exVi: 'Người lớn mừng tuổi các cháu bằng phong bao lì xì đỏ thắm.' },
  { id: 9, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '逛年货花市', py: 'guàng niánhuò huāshì', meaningZh: '春节前夕游览春花市场，采购鲜花与各类年货', meaningVi: 'Đi chợ hoa Tết', exZh: '腊月底和家人一起逛年货花市非常有年味。', exVi: 'Cuối tháng Chạp cùng gia đình đi chợ hoa Tết rất rộn ràng.' },
  { id: 10, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '新春求字', py: 'xīnchūn qiúzì', meaningZh: '春节期间向书法先生求取吉祥春字挂于家中祈福', meaningVi: 'Xin chữ đầu năm', exZh: '许多学生在新年去文庙新春求字，祈求学业进步。', exVi: 'Nhiều học sinh đến Văn Miếu xin chữ đầu năm cầu học hành tiến bộ.' },
  { id: 11, cat: 'custom', catZh: '传统习俗', catVi: 'Phong tục', zh: '奥黛', py: 'Àodài', meaningZh: '越南传统民族长衫服饰，新春佳节人们喜穿奥黛出游', meaningVi: 'Áo dài truyền thống Việt Nam', exZh: '年轻人在春节期间穿上亮丽的传统奥黛去花街拍照。', exVi: 'Giới trẻ mặc áo dài truyền thống rực rỡ đi dạo đường hoa chụp ảnh.' },
  { id: 12, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '方粽', py: 'fāngzòng', meaningZh: '越南北方代表性方形香粽（Bánh chưng），象征大地与感恩', meaningVi: 'Bánh chưng vuông gói lá dong', exZh: '方粽以翠绿柊叶包裹糯米、绿豆与五花肉制成。', exVi: 'Bánh chưng gói bằng lá dong với gạo nếp, đậu xanh và thịt ba chỉ.' },
  { id: 13, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '圆筒粽', py: 'yuántǒngzòng', meaningZh: '越南中南部代表性圆柱形香粽（Bánh tét），切片象征团圆', meaningVi: 'Bánh tét đòn tròn gói lá chuối', exZh: '南方家庭在除夕前常全家围坐一起包圆筒粽。', exVi: 'Các gia đình miền Nam thường quây quần gói bánh tét trước Tết.' },
  { id: 14, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '红烧肉炖鸭蛋', py: 'hóngshāoròu dùn yādàn', meaningZh: '越南南方经典年菜（Thịt kho tàu），以椰汁炖五花肉与鸭蛋', meaningVi: 'Thịt kho tàu (thịt kho hột vịt)', exZh: '在南方年席上，总少不了一锅香甜软糯的红烧肉炖鸭蛋。', exVi: 'Mâm cơm Tết miền Nam không thể thiếu nồi thịt kho tàu nước dừa.' },
  { id: 15, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '肉酿苦瓜汤', py: 'ròu niàng kǔguā tāng', meaningZh: '南方吉祥清汤（Canh khổ qua），谐音“苦尽甘来”', meaningVi: 'Canh khổ qua nhồi thịt', exZh: '吃肉酿苦瓜汤寓意旧年的辛苦已经过去，好运即将到来。', exVi: 'Ăn canh khổ qua mong mọi vất vả năm cũ qua đi, điều lành sẽ tới.' },
  { id: 16, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '越式扎肉', py: 'Yuèshì zhāròu', meaningZh: '传统年节猪肉糕（Giò lụa），以香蕉叶紧扎蒸熟切片', meaningVi: 'Giò lụa (chả lụa)', exZh: '年席上切上一盘雪白紧实的越式扎肉，鲜香爽口。', exVi: 'Đĩa giò lụa trắng mịn thơm ngon không thể thiếu trong mâm cỗ Tết.' },
  { id: 17, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '猪头肉冻', py: 'zhūtóuròu dòng', meaningZh: '北方特色凉菜（Giò thủ），以猪耳木耳炒制压实而成', meaningVi: 'Giò thủ (giò xào)', exZh: '口感脆爽的猪头肉冻配上腌大葱，十分解腻开胃。', exVi: 'Giò thủ giòn thơm ăn cùng dưa hành muối rất vừa miệng.' },
  { id: 18, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '木鳖果糯米饭', py: 'mùbiēguǒ nuòmǐfàn', meaningZh: '鲜红喜庆的年节糯米饭（Xôi gấc），寓意新年红火吉祥', meaningVi: 'Xôi gấc đỏ may mắn', exZh: '祭祖盘里的一盘木鳖果糯米饭寄托着新年红红火火的祝愿。', exVi: 'Đĩa xôi gấc đỏ thắm trên mâm cúng cầu chúc năm mới may mắn.' },
  { id: 19, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '越南炸春卷', py: 'Yuènán zhá chūnjuǎn', meaningZh: '金黄酥脆的年席名菜（Nem rán / Chả giò），外酥里鲜', meaningVi: 'Nem rán (chả giò)', exZh: '刚出锅的越南炸春卷金黄酥脆，深受大人孩子喜爱。', exVi: 'Nem rán vừa chiên xong vàng giòn, cả người lớn và trẻ nhỏ đều thích.' },
  { id: 20, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '腌大葱', py: 'yān dàcōng', meaningZh: '北方春节佐餐腌菜（Dưa hành muối），酸脆解腻', meaningVi: 'Dưa hành muối', exZh: '越南北方吃方粽时，常常搭配酸爽的腌大葱。', exVi: 'Người miền Bắc ăn bánh chưng thường kèm thêm dưa hành muối.' },
  { id: 21, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '腌藠头', py: 'yān jiàotóu', meaningZh: '中南部糖醋腌菜（Củ kiệu muối），爽脆甘甜', meaningVi: 'Củ kiệu muối', exZh: '南方人喜欢用腌藠头配虾干，和圆筒粽一起享用。', exVi: 'Người miền Nam thích ăn củ kiệu tôm khô kèm bánh tét.' },
  { id: 22, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '整只白切鸡', py: 'zhěngzhī báiqiējī', meaningZh: '除夕祭祀必备全鸡（Gà luộc nguyên con），色泽金黄吉庆', meaningVi: 'Gà luộc nguyên con', exZh: '除夕祭坛上常供奉一只色泽金黄的整只白切鸡。', exVi: 'Trên mâm cúng giao thừa thường có con gà luộc nguyên con da vàng óng.' },
  { id: 23, cat: 'food', catZh: '节庆美食', catVi: 'Ẩm thực', zh: '春节蜜饯', py: 'chūnjié mìjiàn', meaningZh: '椰丝、姜片、莲子等各色年节糖果（Mứt Tết），待客必备', meaningVi: 'Mứt Tết truyền thống', exZh: '客人来拜年时，主人会端出热茶、西瓜子和春节蜜饯。', exVi: 'Khách đến chúc Tết được gia chủ mời trà nóng, hạt dưa và mứt Tết.' },
  { id: 24, cat: 'flower', catZh: '年花装饰', catVi: 'Hoa Tết', zh: '桃花', py: 'táohuā', meaningZh: '越南北方最受青睐的报春年花，寓意生机与辟邪吉祥', meaningVi: 'Hoa đào thắm miền Bắc', exZh: '北方家家户户在客厅摆放盛开的粉红桃花迎春。', exVi: 'Mọi nhà ở miền Bắc đều chưng cành đào thắm trong phòng khách.' },
  { id: 25, cat: 'flower', catZh: '年花装饰', catVi: 'Hoa Tết', zh: '黄梅花', py: 'huángméihuā', meaningZh: '越南南方盛开的五瓣金黄梅花，象征富贵繁荣', meaningVi: 'Hoa mai vàng rực rỡ miền Nam', exZh: '黄梅花在温暖阳光下绽放，带来浓厚的南方年味。', exVi: 'Hoa mai vàng nở rộ dưới nắng ấm, mang đậm sắc xuân phương Nam.' },
  { id: 26, cat: 'flower', catZh: '年花装饰', catVi: 'Hoa Tết', zh: '金桔树', py: 'jīnjú shù', meaningZh: '结满金黄果实的年节盆栽，寓意财源滚滚与多子多福', meaningVi: 'Cây quất / tắc cảnh trĩu quả', exZh: '许多家庭在门口摆放一盆挂满果实的金桔树。', exVi: 'Nhiều gia đình bày chậu quất trĩu quả vàng ươm trước hiên nhà.' },
  { id: 27, cat: 'flower', catZh: '年花装饰', catVi: 'Hoa Tết', zh: '五果盘', py: 'wǔguǒpán', meaningZh: '由五种吉祥水果摆设而成、供奉于祖先神坛的祭祀果盘', meaningVi: 'Mâm ngũ quả trang trọng', exZh: '南方五果盘常选用番荔枝、椰子、木瓜与芒果。', exVi: 'Mâm ngũ quả miền Nam chuộng Mãng cầu, Dừa, Đu đủ và Xoài.' },
  { id: 28, cat: 'greetings', catZh: '吉祥祝语', catVi: 'Lời chúc', zh: '万事如意', py: 'wànshì rúyì', meaningZh: '祝愿新的一年万事顺心顺利，心想事成', meaningVi: 'Vạn sự như ý', exZh: '祝您在新的一年里身体健康，万事如意！', exVi: 'Chúc bạn năm mới dồi dào sức khỏe, vạn sự như ý!' },
  { id: 29, cat: 'greetings', catZh: '吉祥祝语', catVi: 'Lời chúc', zh: '阖家平安', py: 'héjiā píng\'ān', meaningZh: '祝愿全家老少平安顺遂、幸福吉祥', meaningVi: 'Cả nhà bình an (Hợp gia bình an)', exZh: '春节送福，祝全家人幸福美满，阖家平安！', exVi: 'Đầu xuân chúc toàn gia đình hạnh phúc, bình an thịnh vượng!' },
  { id: 30, cat: 'greetings', catZh: '吉祥祝语', catVi: 'Lời chúc', zh: '学业进步', py: 'xuéyè jìnbù', meaningZh: '对学生与青年学子最诚挚的新春勉励祝福', meaningVi: 'Học nghiệp tiến bộ, học hành giỏi giang', exZh: '长辈常在红包上写着“学业进步”送给孩子们。', exVi: 'Người lớn thường chúc các cháu nhỏ năm mới học hành tiến bộ.' }
];

// Từ điển bổ sung cho các từ khóa gạch chân trong bài
const extraKwDict = {
  '团圆': { zh: '团圆', py: 'tuányuán', meaningZh: '家人欢聚在一起，共享天伦之乐', meaningVi: 'Đoàn tụ, sum họp gia đình', exZh: '春节最重要的意义就是家庭团圆。', exVi: 'Ý nghĩa quan trọng nhất của ngày Tết là đoàn tụ gia đình.' },
  '农历': { zh: '农历', py: 'nónglì', meaningZh: '阴阳合历的传统历法，越南与中国的春节皆据此推算', meaningVi: 'Âm lịch (Nông lịch)', exZh: '越南春节是按照农历正月初一来计算的。', exVi: 'Tết Nguyên Đán Việt Nam được tính theo mùng 1 tháng Giêng Âm lịch.' },
  '猫年': { zh: '猫年', py: 'māonián', meaningZh: '越南十二生肖中特有的生肖年份（对应中国兔年）', meaningVi: 'Năm Mão (Con Mèo) trong 12 con giáp Việt Nam', exZh: '越南十二生肖用“猫”代替“兔”，因此有独特的猫年。', exVi: 'Trong 12 con giáp Việt Nam, con Mèo thay thế cho con Thỏ.' },
  '年货': { zh: '年货', py: 'niánhuò', meaningZh: '春节前采购的食品、蜜饯、鲜花、新衣与拜年礼品', meaningVi: 'Hàng hóa, đồ dùng sắm cho dịp Tết', exZh: '临近春节，大家忙着逛市场置办年货。', exVi: 'Cận Tết, mọi người bận rộn đi chợ mua sắm đồ Tết.' },
  '柊叶': { zh: '柊叶', py: 'zhōngyè', meaningZh: '越南北方包方粽专用的宽大翠绿植物叶（Lá dong），煮后清香四溢', meaningVi: 'Lá dong xanh chuyên dùng gói bánh chưng', exZh: '用翠绿的柊叶包方粽，煮熟后糯米会染上清香的绿色。', exVi: 'Gói bánh chưng bằng lá dong xanh giúp bánh thơm dịu và có màu xanh đẹp mắt.' },
  '椰汁卤肉': { zh: '红烧肉炖鸭蛋', py: 'hóngshāoròu dùn yādàn', meaningZh: '越南南方春节名菜 Thịt kho tàu，以鲜椰汁炖煮五花肉与鸭蛋', meaningVi: 'Thịt kho tàu trứng vịt nấu nước dừa', exZh: '红烧肉炖鸭蛋是南方年夜饭桌上的主角。', exVi: 'Thịt kho tàu là món chính không thể thiếu trong mâm cơm miền Nam.' },
  '苦瓜酿肉汤': { zh: '肉酿苦瓜汤', py: 'ròu niàng kǔguā tāng', meaningZh: '越语谐音“苦尽甘来”的南方春节清汤', meaningVi: 'Canh khổ qua nhồi thịt', exZh: '南方家庭除夕常煮一锅肉酿苦瓜汤祈愿新岁顺心。', exVi: 'Gia đình miền Nam thường nấu canh khổ qua cầu mọi nỗi khổ năm cũ qua đi.' }
};

// ==================== 4. DỮ LIỆU HỘP THOẠI CHI TIẾT (MODAL DIALOGUE - CHUYÊN SÂU) ====================
const detailModalData = {
  prep1: {
    titleZh: '腊月二十三祭灶神、扫墓与岁末包粽',
    titleVi: 'Lễ Cúng Ông Táo, Tảo Mộ & Gói Bánh Chưng',
    contentZh: `
      <p><b>文化背景：</b>农历腊月二十三是越南“送灶神日（Tết Ông Công Ông Táo）”。人们准备纸帽、纸靴与三条活红鲤鱼设案供奉，随后将鲤鱼放归江河湖泊，寓意送灶君骑鲤鱼升天向玉皇大帝禀报一年家事平安。此后各家前往先人坟地除草修整、上香扫墓（Tảo mộ），恭请祖先回家过年。</p>
      <p><b>围炉包粽仪式：</b>腊月廿八至除夕，三代同堂围坐草席，分工洗擦翠绿柊叶、淘洗黄花糯米、蒸捣去皮绿豆、以黑胡椒鱼露腌制五花肉，再以竹篾紧扎成方粽或圆筒粽，架起柴火大锅慢煮 10 至 12 小时，家人轮流添柴闲话家常，这是越南春节最富人情味的画面。</p>
      <p><b>重点词汇：</b></p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>祭灶神</b> (jì zàoshén) - Cúng ông Táo</span>
        <span class="modal-vocab-chip"><b>放生鲤鱼</b> (fàngshēng lǐyú) - Thả cá chép</span>
        <span class="modal-vocab-chip"><b>扫墓</b> (sǎomù) - Tảo mộ</span>
        <span class="modal-vocab-chip"><b>包方粽</b> (bāo fāngzòng) - Gói bánh chưng</span>
      </div>
      <p><b>实用口语例句：</b></p>
      <div class="modal-dialogue">
        “腊月二十三那天，我和家人一起到湖边放生小红鲤鱼，祈愿新年平安顺心。”
        <button type="button" class="tts-btn" onclick="speakText('腊月二十三那天，我和家人一起到湖边放生小红鲤鱼，祈愿新年平安顺心。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Bối cảnh văn hóa:</b> Ngày 23 tháng Chạp là lễ tiễn Ông Công Ông Táo chầu trời. Các gia đình chuẩn bị mũ áo giấy và ba con cá chép đỏ sống, sau khi cúng liền mang thả nhẹ nhàng xuống ao hồ, sông suối. Kế tiếp là tục tảo mộ cuối năm: con cháu cùng dọn cỏ, sơn sửa phần mộ và thắp hương mời tổ tiên về đón Tết.</p>
      <p><b>Không khí gói và nấu bánh:</b> Từ 27–29 tháng Chạp, nhiều thế hệ cùng ngồi quanh chiếu cói rửa lá dong, vo gạo nếp, đồ đậu xanh và ướp thịt ba chỉ tiêu thơm. Đêm canh nồi bánh chưng đỏ lửa suốt 10–12 tiếng chính là ký ức đoàn viên ấm áp nhất.</p>
      <p><b>Từ vựng trọng tâm:</b></p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>祭灶神</b> (jì zàoshén) - Cúng ông Táo</span>
        <span class="modal-vocab-chip"><b>放生鲤鱼</b> (fàngshēng lǐyú) - Thả cá chép</span>
        <span class="modal-vocab-chip"><b>扫墓</b> (sǎomù) - Tảo mộ</span>
        <span class="modal-vocab-chip"><b>包粽子</b> (bāo zòngzi) - Gói bánh chưng/tét</span>
      </div>
      <p><b>Mẫu câu khẩu ngữ tiếng Trung:</b></p>
      <div class="modal-dialogue">
        “腊月二十三那天，我和家人一起到湖边放生小红鲤鱼，祈愿新年平安顺心。”
        <br><small>Hôm 23 tháng Chạp, tôi cùng người thân ra hồ thả cá chép đỏ, cầu năm mới thuận hòa bình an.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Hôm 23 tháng Chạp, tôi cùng người thân ra hồ thả cá chép đỏ, cầu năm mới thuận hòa bình an.')">🔊 Nghe</button>
      </div>
    `
  },
  prep2: {
    titleZh: '大扫除、逛花市与年花装饰艺术',
    titleVi: 'Dọn Nhà Đón Tết, Chợ Hoa Xuân & Nghệ Thuật Chưng Hoa',
    contentZh: `
      <p><b>文化背景：</b>节前大扫除（Dọn dẹp nhà cửa）不仅是清洁居住环境，更承载“扫除旧岁尘埃晦气、迎纳新岁吉祥瑞气”的民俗心理。擦拭祖先祭坛与铜香炉尤为庄重。</p>
      <p><b>三大报春花木寓意：</b></p>
      <ul class="list" style="margin:6px 0 12px">
        <li><b>北方桃花（Hoa đào）：</b>粉红或绛红花瓣在细雨春寒中绽放，象征生机勃勃、辟邪护宅与家庭和睦。</li>
        <li><b>南方黄梅花（Hoa mai vàng）：</b>五瓣金黄象征富贵荣华、顺遂兴旺，盛开于正月初一被视为全年好运之兆。</li>
        <li><b>金桔树盆栽（Cây quất）：</b>枝头同时兼具绿叶、白花、青果与金果，寓意世代昌隆、财源滚滚。</li>
      </ul>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>打扫屋子</b> (dǎsǎo wūzi) - Dọn nhà</span>
        <span class="modal-vocab-chip"><b>桃花</b> (táohuā) - Hoa đào</span>
        <span class="modal-vocab-chip"><b>黄梅花</b> (huángméihuā) - Hoa mai vàng</span>
        <span class="modal-vocab-chip"><b>金桔树</b> (jīnjú shù) - Cây quất cảnh</span>
      </div>
      <div class="modal-dialogue">
        “春节前逛年货花市是越南人的传统习惯，北方人喜欢买桃花，南方人则选购黄梅花。”
        <button type="button" class="tts-btn" onclick="speakText('春节前逛年货花市是越南人的传统习惯，北方人喜欢买桃花，南方人则选购黄梅花。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Bối cảnh văn hóa:</b> Dọn dẹp nhà cửa trước Tết mang ý nghĩa gột rửa những điều cũ kỹ, chuẩn bị không gian tinh tươm đón sinh khí năm mới. Đặc biệt việc lau dọn bàn thờ, bộ lư đồng được thực hiện rất cẩn trọng.</p>
      <p><b>Ý nghĩa ba loài hoa – cây cảnh tiêu biểu:</b></p>
      <ul class="list" style="margin:6px 0 12px">
        <li><b>Hoa đào (miền Bắc):</b> Sắc hồng thắm tượng trưng cho sinh sôi nảy nở, trừ tà đón bình an và gia đạo hòa thuận.</li>
        <li><b>Hoa mai vàng (miền Nam):</b> Năm cánh vàng rực tượng trưng cho phú quý, thịnh vượng; mai nở đúng sáng mùng 1 là điềm đại cát.</li>
        <li><b>Cây quất cảnh:</b> Hội tụ đủ lá xanh, lộc non, hoa trắng và quả chín vàng tượng trưng cho sung túc, tài lộc viên mãn.</li>
      </ul>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>打扫屋子</b> (dǎsǎo wūzi) - Dọn nhà</span>
        <span class="modal-vocab-chip"><b>桃花</b> (táohuā) - Hoa đào</span>
        <span class="modal-vocab-chip"><b>黄梅花</b> (huángméihuā) - Hoa mai vàng</span>
        <span class="modal-vocab-chip"><b>金桔树</b> (jīnjú shù) - Cây quất cảnh</span>
      </div>
      <div class="modal-dialogue">
        “春节前逛年货花市是越南人的传统习惯，北方人喜欢买桃花，南方人则选购黄梅花。”
        <br><small>Đi chợ hoa trước Tết là nếp sống quen thuộc, người miền Bắc chuộng hoa đào, người miền Nam sắm mai vàng.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Đi chợ hoa trước Tết là nếp sống quen thuộc, người miền Bắc chuộng hoa đào, người miền Nam sắm mai vàng.')">🔊 Nghe</button>
      </div>
    `
  },
  prep3: {
    titleZh: '五果盘摆设艺术与南北寓意差异',
    titleVi: 'Nghệ Thuật Bày Mâm Ngũ Quả & Khác Biệt Bắc – Nam',
    contentZh: `
      <p><b>五行与五福哲学：</b>五果盘（Mâm ngũ quả）庄重摆放在祖先祭坛中央，由五种不同色彩的新鲜水果构成，既呼应东亚“金、木、水、火、土”五行相生哲学，也寄托“福、禄、寿、康、宁”五福临门与感恩天地恩赐的心意。</p>
      <p><b>南北巧妙讲究：</b></p>
      <ul class="list" style="margin:6px 0 12px">
        <li><b>北方五果盘：</b>常以一梳弯曲向上的青香蕉如手掌般托起金黄大柚子，再点缀红柿、橘子、佛手，讲究五色均衡稳重。</li>
        <li><b>南方五果盘：</b>善用越语谐音，精选番荔枝（Cầu）、椰子（Dừa）、木瓜（Đủ）、芒果（Xoài）并可配无花果（Sung），连读寓意“祈求衣食丰足、充裕有余”，多避选谐音“受挫”的香蕉或“隐忍”的橙子。</li>
      </ul>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>五果盘</b> (wǔguǒpán) - Mâm ngũ quả</span>
        <span class="modal-vocab-chip"><b>逛年货花市</b> (guàng niánhuò huāshì) - Đi chợ hoa</span>
        <span class="modal-vocab-chip"><b>祭品</b> (jìpǐn) - Lễ vật cúng</span>
      </div>
      <div class="modal-dialogue">
        “五果盘摆在神坛正中央，不仅色彩鲜艳，而且表达了对风调雨顺和丰衣足食的美好祝愿。”
        <button type="button" class="tts-btn" onclick="speakText('五果盘摆在神坛正中央，不仅色彩鲜艳，而且表达了对风调雨顺和丰衣足食的美好祝愿。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Triết lý Ngũ hành &amp; Ngũ phúc:</b> Mâm ngũ quả dâng trang trọng trên bàn thờ tổ tiên hội tụ 5 màu sắc tượng trưng cho Ngũ hành (Kim – Mộc – Thủy – Hỏa – Thổ) và Ngũ phúc (Phú – Quý – Thọ – Khang – Ninh), thể hiện tấm lòng thành kính với tiền nhân.</p>
      <p><b>Nét tinh tế khác nhau giữa các miền:</b></p>
      <ul class="list" style="margin:6px 0 12px">
        <li><b>Miền Bắc:</b> Chuộng nải chuối xanh xòe cong như bàn tay nâng đỡ quả bưởi vàng ở giữa, xen kẽ hồng đỏ, quýt cam, phật thủ cân đối hài hòa.</li>
        <li><b>Miền Nam:</b> Dùng lối nói lái giàu ý nghĩa: Mãng cầu – Dừa – Đu đủ – Xoài (thêm Sung thành "Cầu sung vừa đủ xài"), thường kiêng chuối ("chúi nhủi") và cam ("quýt làm cam chịu").</li>
      </ul>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>五果盘</b> (wǔguǒpán) - Mâm ngũ quả</span>
        <span class="modal-vocab-chip"><b>逛年货花市</b> (guàng niánhuò huāshì) - Đi chợ hoa</span>
        <span class="modal-vocab-chip"><b>祭品</b> (jìpǐn) - Lễ vật cúng</span>
      </div>
      <div class="modal-dialogue">
        “五果盘摆在神坛正中央，不仅色彩鲜艳，而且表达了对风调雨顺和丰衣足食的美好祝愿。”
        <br><small>Mâm ngũ quả ngự giữa bàn thờ, màu sắc rạng rỡ gửi gắm lời cầu mưa thuận gió hòa, cơm no áo ấm.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Mâm ngũ quả ngự giữa bàn thờ, màu sắc rạng rỡ gửi gắm lời cầu mưa thuận gió hòa, cơm no áo ấm.')">🔊 Nghe</button>
      </div>
    `
  },
  food1: {
    titleZh: '越南传统方粽（Bánh chưng）传说与制作工艺',
    titleVi: 'Truyền Thuyết & Nghệ Thuật Gói Bánh Chưng Xanh',
    contentZh: `
      <p><b>历史传说：</b>相传在第六代雄王时期，王子郎僚（Lang Liêu）以稻作农耕最质朴的糯米、绿豆与猪肉创制方形“方粽”（象征大地）与圆形“糍粑”（Bánh giầy，象征苍天），因饱含敬天孝亲之意获雄王赞赏并传位，方粽从此成为越南春节的灵魂主食。</p>
      <p><b>工艺与吃法：</b>精选黄花糯米浸泡一夜、去皮绿豆蒸熟压泥、五花肉以黑胡椒与鱼露腌入味，外裹四层翠绿柊叶（Lá dong），用竹篾呈“井”字扎紧，柴火慢煮 10–12 小时。切开呈米绿、豆黄、肉香三层，常搭配酸爽腌大葱（Dưa hành）解腻，也可煎至外皮酥脆食用。</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>方粽</b> (fāngzòng) - Bánh chưng</span>
        <span class="modal-vocab-chip"><b>柊叶</b> (zhōngyè) - Lá dong</span>
        <span class="modal-vocab-chip"><b>腌大葱</b> (yān dàcōng) - Dưa hành</span>
      </div>
      <div class="modal-dialogue">
        “在除夕夜全家人围坐在柴火炉边守候煮方粽，是越南人最温暖的童年记忆。”
        <button type="button" class="tts-btn" onclick="speakText('在除夕夜全家人围坐在柴火炉边守候煮方粽，是越南人最温暖的童年记忆。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Truyền thuyết lịch sử:</b> Gắn liền với sự tích hoàng tử Lang Liêu thời Hùng Vương thứ 6 dâng Bánh chưng hình vuông (tượng trưng cho Đất) và Bánh giầy hình tròn (tượng trưng cho Trời), kết tinh hạt ngọc của nền văn minh lúa nước và đạo hiếu uống nước nhớ nguồn.</p>
      <p><b>Nguyên liệu &amp; thưởng thức:</b> Gạo nếp cái hoa vàng, đậu xanh đồ mịn, thịt ba chỉ ướp tiêu mặn mà gói chặt trong lá dong xanh bằng lạt giang, luộc bếp củi 10–12 tiếng. Bánh ăn ngon nhất cùng dưa hành muối chua giòn hoặc rán vàng ruộm ngày mùng 4–5.</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>方粽</b> (fāngzòng) - Bánh chưng</span>
        <span class="modal-vocab-chip"><b>柊叶</b> (zhōngyè) - Lá dong</span>
        <span class="modal-vocab-chip"><b>腌大葱</b> (yān dàcōng) - Dưa hành</span>
      </div>
      <div class="modal-dialogue">
        “在除夕夜全家人围坐在柴火炉边守候煮方粽，是越南人最温暖的童年记忆。”
        <br><small>Đêm 30 cả nhà quây quần bên bếp củi canh nồi bánh chưng là ký ức ấu thơ êm đềm nhất của bao thế hệ.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Đêm 30 cả nhà quây quần bên bếp củi canh nồi bánh chưng là ký ức ấu thơ êm đềm nhất của bao thế hệ.')">🔊 Nghe</button>
      </div>
    `
  },
  food2: {
    titleZh: '越南传统圆筒粽（Bánh tét）南国风情',
    titleVi: 'Hương Vị & Ý Nghĩa Bánh Tét Miền Trung – Nam',
    contentZh: `
      <p><b>文化寓意：</b>圆筒粽盛行于越南中部与南部，采用热带常见的柔韧香蕉叶层层包裹、以竹篾一圈圈紧扎成修长圆柱，象征母亲怀抱与亲情紧密相连。食用时直接用细竹线绕切，形成规整圆润的切片，寓意阖家团圆、圆满和谐。</p>
      <p><b>丰富口味：</b>除了经典的绿豆五花肉咸蛋黄咸馅，南部湄公河三角洲还擅长制作红芭蕉甜馅圆筒粽、紫叶香米五色粽（Bánh tét lá cẩm）与黑豆椰浆粽，搭配糖醋腌藠头配虾干（Củ kiệu tôm khô）风味绝佳。</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>圆筒粽</b> (yuántǒngzòng) - Bánh tét</span>
        <span class="modal-vocab-chip"><b>腌藠头</b> (yān jiàotóu) - Củ kiệu</span>
        <span class="modal-vocab-chip"><b>香蕉叶</b> (xiāngjiāoyè) - Lá chuối</span>
      </div>
      <div class="modal-dialogue">
        “圆筒粽切成一片片圆形，圆润饱满，象征着阖家团圆与美满幸福。”
        <button type="button" class="tts-btn" onclick="speakText('圆筒粽切成一片片圆形，圆润饱满，象征着阖家团圆与美满幸福。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Ý nghĩa văn hóa:</b> Phổ biến từ miền Trung vào miền Nam, bánh tét dùng lá chuối tươi gói thành đòn trụ dài, buộc lạt đều đặn tượng trưng cho sự bao bọc, gắn kết bền chặt. Khi ăn dùng chính sợi lạt cắt thành khoanh tròn đầy biểu trưng cho sum họp viên mãn.</p>
      <p><b>Sự đa dạng hương vị:</b> Ngoài nhân đậu xanh thịt mỡ trứng muối mặn mà, miền Tây Nam Bộ còn nổi tiếng với bánh tét nhân chuối sứ đỏ au, bánh tét lá cẩm sắc tím quyến rũ và bánh tét đậu đen nước cốt dừa, ăn kèm củ kiệu tôm khô cực kỳ bắt vị.</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>圆筒粽</b> (yuántǒngzòng) - Bánh tét</span>
        <span class="modal-vocab-chip"><b>腌藠头</b> (yān jiàotóu) - Củ kiệu</span>
        <span class="modal-vocab-chip"><b>香蕉叶</b> (xiāngjiāoyè) - Lá chuối</span>
      </div>
      <div class="modal-dialogue">
        “圆筒粽切成一片片圆形，圆润饱满，象征着阖家团圆与美满幸福。”
        <br><small>Đòn bánh tét cắt ra từng lát tròn vành vạnh, tượng trưng cho gia đình sum họp và trọn vẹn yêu thương.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Đòn bánh tét cắt ra từng lát tròn vành vạnh, tượng trưng cho gia đình sum họp và trọn vẹn yêu thương.')">🔊 Nghe</button>
      </div>
    `
  },
  food3: {
    titleZh: '越南南北特色年菜与饮食哲学',
    titleVi: 'Mâm Cỗ Mặn Ngày Tết Hai Miền & Triết Lý Ẩm Thực',
    contentZh: `
      <p><b>北方年席（清雅均衡）：</b>北方新春微寒，传统讲究“四碗四碟”或“六碗六碟”的对称礼制：包含晶莹脆爽的猪头肉冻（Giò thủ）、雪白细嫩的越式扎肉（Giò lụa）、鲜红喜庆的木鳖果糯米饭（Xôi gấc）、金黄酥脆的越南炸春卷（Nem rán）、整只白切鸡（Gà luộc）与解腻腌大葱。</p>
      <p><b>南方年席（浓郁吉庆）：</b>南方家庭习惯在除夕前炖煮一大锅红烧肉炖鸭蛋（Thịt kho tàu）——大方块五花肉配圆滚滚的整颗鸭蛋，暗合“天圆地方、方圆和谐”；再配一碗寓意“苦去甘来”的肉酿苦瓜汤（Canh khổ qua）和爽脆腌藠头，既美味又耐存。</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>红烧肉炖鸭蛋</b> (hóngshāoròu dùn yādàn) - Thịt kho tàu</span>
        <span class="modal-vocab-chip"><b>肉酿苦瓜汤</b> (ròu niàng kǔguā tāng) - Canh khổ qua</span>
        <span class="modal-vocab-chip"><b>木鳖果糯米饭</b> (mùbiēguǒ nuòmǐfàn) - Xôi gấc</span>
        <span class="modal-vocab-chip"><b>越南炸春卷</b> (Yuènán zhá chūnjuǎn) - Nem rán</span>
      </div>
      <div class="modal-dialogue">
        “在南方春节餐桌上，红烧肉炖鸭蛋配肉酿苦瓜汤是家家户户最熟悉的团圆味道。”
        <button type="button" class="tts-btn" onclick="speakText('在南方春节餐桌上，红烧肉炖鸭蛋配肉酿苦瓜汤是家家户户最熟悉的团圆味道。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Mâm cỗ miền Bắc (Chuẩn mực, thanh tao):</b> Trong tiết trời se lạnh, mâm cỗ truyền thống chuộng bố cục cân đối 4 bát 4 đĩa gồm bánh chưng, giò thủ (giò xào), giò lụa, xôi gấc đỏ tươi, nem rán giòn rụm, gà luộc nguyên con và dưa hành muối.</p>
      <p><b>Mâm cỗ miền Nam (Đậm đà, gửi gắm ước vọng):</b> Nổi bật với nồi thịt kho tàu nước dừa xiêm (miếng thịt vuông kết hợp trứng vịt tròn ngụ ý vuông tròn sung túc), tô canh khổ qua nhồi thịt cầu mọi vất vả năm cũ qua đi và đĩa củ kiệu tôm khô chua ngọt.</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>红烧肉炖鸭蛋</b> (hóngshāoròu dùn yādàn) - Thịt kho tàu</span>
        <span class="modal-vocab-chip"><b>肉酿苦瓜汤</b> (ròu niàng kǔguā tāng) - Canh khổ qua</span>
        <span class="modal-vocab-chip"><b>木鳖果糯米饭</b> (mùbiēguǒ nuòmǐfàn) - Xôi gấc</span>
        <span class="modal-vocab-chip"><b>越南炸春卷</b> (Yuènán zhá chūnjuǎn) - Nem rán</span>
      </div>
      <div class="modal-dialogue">
        “在南方春节餐桌上，红烧肉炖鸭蛋配肉酿苦瓜汤是家家户户最熟悉的团圆味道。”
        <br><small>Trên bàn ăn Tết miền Nam, thịt kho tàu ăn cùng canh khổ qua là hương vị đoàn viên thân thuộc nhất.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Trên bàn ăn Tết miền Nam, thịt kho tàu ăn cùng canh khổ qua là hương vị đoàn viên thân thuộc nhất.')">🔊 Nghe</button>
      </div>
    `
  },
  food4: {
    titleZh: '春节蜜饯果盒、瓜子与品茗待客礼仪',
    titleVi: 'Khay Mứt Tết, Hạt Dưa & Nét Đẹp Đãi Trà Đầu Xuân',
    contentZh: `
      <p><b>待客茶点文化：</b>在越南，客厅茶几上的红金漆器多格蜜饯盒（Khay mứt Tết）是春节好客之道的象征。每逢亲友上门拜年，主人必先奉上一杯清香滚烫的莲花绿茶，并打开果盒分享甜美茶点，寓意新的一年生活甜蜜温馨、宾主融洽。</p>
      <p><b>每款蜜饯的吉祥寓意：</b>五彩椰丝糖（Mứt dừa）象征团聚幸福，微辣生姜片糖（Mứt gừng）暖胃驱寒、寓意情谊温暖，糖莲子（Mứt hạt sen）寄托人丁兴旺，鲜红西瓜子（Hạt dưa）与香脆葵花籽（Hạt hướng dương）则象征红火向阳、笑声不断。</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>春节蜜饯</b> (chūnjié mìjiàn) - Mứt Tết</span>
        <span class="modal-vocab-chip"><b>西瓜子</b> (xīguāzǐ) - Hạt dưa</span>
        <span class="modal-vocab-chip"><b>葵花籽</b> (kuíhuāzǐ) - Hạt hướng dương</span>
      </div>
      <div class="modal-dialogue">
        “客人来家里拜年时，主人会端出热茶、春节蜜饯、西瓜子和葵花籽热情款待。”
        <button type="button" class="tts-btn" onclick="speakText('客人来家里拜年时，主人会端出热茶、春节蜜饯、西瓜子和葵花籽热情款待。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Nét đẹp đãi khách ngày xuân:</b> Khay mứt Tết đặt giữa bàn trà phòng khách là biểu tượng của lòng hiếu khách người Việt. Khách đến chúc Tết bao giờ cũng được rót chén trà sen nóng hổi, nhâm nhi vị ngọt thanh của mứt và rôm rả trò chuyện đầu năm.</p>
      <p><b>Ý nghĩa từng thức quà trong khay:</b> Mứt dừa nhiều màu biểu trưng cho sum vầy ngọt ngào, mứt gừng cay ấm giữ ấm tình thân, mứt hạt sen cầu con cháu đề huề, còn hạt dưa đỏ tươi và hạt hướng dương mang lại sắc xuân rộn ràng may mắn.</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>春节蜜饯</b> (chūnjié mìjiàn) - Mứt Tết</span>
        <span class="modal-vocab-chip"><b>西瓜子</b> (xīguāzǐ) - Hạt dưa</span>
        <span class="modal-vocab-chip"><b>葵花籽</b> (kuíhuāzǐ) - Hạt hướng dương</span>
      </div>
      <div class="modal-dialogue">
        “客人来家里拜年时，主人会端出热茶、春节蜜饯、西瓜子和葵花籽热情款待。”
        <br><small>Khi khách đến chúc Tết, gia chủ luôn mời trà nóng cùng mứt Tết, hạt dưa và hạt hướng dương.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Khi khách đến chúc Tết, gia chủ luôn mời trà nóng cùng mứt Tết, hạt dưa và hạt hướng dương.')">🔊 Nghe</button>
      </div>
    `
  },
  reg1: {
    titleZh: '越南北部春节深度解析：桃红细雨与端庄礼制',
    titleVi: 'Chi Tiết Tết Miền Bắc: Sắc Đào Thắm & Nét Cổ Truyền Trang Trọng',
    contentZh: `
      <p><b>气候与年味：</b>北部红河三角洲春节正值冬末春初，常伴微寒细雨（Mưa phùn），使得家中的绯红碧桃、炉火煮方粽和滚烫绿茶显得格外温暖诗意。</p>
      <p><b>礼俗与饮食亮点：</b>河内文庙新春求字、花市赏桃（日新桃村、广霸花市）历史悠久；年席遵循传统“四碗四碟”礼仪，方粽、猪头肉冻、越式扎肉、笋干排骨汤、炸春卷与腌大葱相辅相成；五果盘必以青香蕉托起金柚体现五行和谐。</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>桃花</b> (táohuā) - Hoa đào</span>
        <span class="modal-vocab-chip"><b>方粽</b> (fāngzòng) - Bánh chưng</span>
        <span class="modal-vocab-chip"><b>猪头肉冻</b> (zhūtóuròu dòng) - Giò thủ</span>
        <span class="modal-vocab-chip"><b>腌大葱</b> (yān dàcōng) - Dưa hành</span>
      </div>
      <div class="modal-dialogue">
        “在微寒的越南北方春节，客厅里一枝盛开的粉红桃花和一盘热方粽最能体现年味。”
        <button type="button" class="tts-btn" onclick="speakText('在微寒的越南北方春节，客厅里一枝盛开的粉红桃花和一盘热方粽最能体现年味。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Khí hậu &amp; không khí xuân:</b> Đồng bằng sông Hồng đón Tết trong tiết trời se lạnh kèm mưa phùn lất phất, khiến sắc hồng hoa đào, ánh lửa nấu bánh chưng và chén trà nóng trở nên ấm cúng, trầm mặc đầy chất thơ.</p>
      <p><b>Điểm nhấn phong tục &amp; ẩm thực:</b> Nổi bật với tục xin chữ ông đồ tại Văn Miếu, chợ đào Nhật Tân – Quảng Bá; mâm cỗ truyền thống chuẩn mực 4 bát 4 đĩa gồm bánh chưng, giò thủ, thịt đông, giò lụa, canh măng, nem rán và dưa hành; mâm ngũ quả tuân theo ngũ hành.</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>桃花</b> (táohuā) - Hoa đào</span>
        <span class="modal-vocab-chip"><b>方粽</b> (fāngzòng) - Bánh chưng</span>
        <span class="modal-vocab-chip"><b>猪头肉冻</b> (zhūtóuròu dòng) - Giò thủ</span>
        <span class="modal-vocab-chip"><b>腌大葱</b> (yān dàcōng) - Dưa hành</span>
      </div>
      <div class="modal-dialogue">
        “在微寒的越南北方春节，客厅里一枝盛开的粉红桃花和一盘热方粽最能体现年味。”
        <br><small>Giữa tiết trời se lạnh miền Bắc, cành đào thắm trong phòng khách và đĩa bánh chưng xanh làm nên hồn Tết.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Giữa tiết trời se lạnh miền Bắc, cành đào thắm trong phòng khách và đĩa bánh chưng xanh làm nên hồn Tết.')">🔊 Nghe</button>
      </div>
    `
  },
  reg2: {
    titleZh: '越南中部春节深度解析：古都雅韵与精致风味',
    titleVi: 'Chi Tiết Tết Miền Trung: Gia Phong Cố Đô & Ẩm Thực Tinh Tế',
    contentZh: `
      <p><b>历史底蕴：</b>中部以古都顺化为文化中心，深受宫廷礼仪与宗族家风熏陶。春节期间各家族宗祠（Nhà thờ họ）祭祖庄严肃穆，既珍视传统规矩，也凝聚着中部人民勤劳节俭、团结互助的精神。</p>
      <p><b>饮食与花果特色：</b>中部连接南北，桃花与黄梅花兼而有之；五果盘不强求特定谐音，重在以当季鲜果表露诚心。菜肴讲究小碟精致与耐存咸鲜，以紧实圆筒粽、鱼露浸猪肉（Thịt ngâm nước mắm）、什锦腌菜（Dưa món）、顺化酸肉卷及宫廷印糕最为著名。</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>宗祠祭祖</b> (zōngcí jìzǔ) - Cúng nhà thờ họ</span>
        <span class="modal-vocab-chip"><b>圆筒粽</b> (yuántǒngzòng) - Bánh tét</span>
        <span class="modal-vocab-chip"><b>什锦腌菜</b> (shíjǐn yāncài) - Dưa món</span>
      </div>
      <div class="modal-dialogue">
        “越南中部承袭顺化古都传统，春节祭祖礼仪庄重，年菜风味咸鲜精致。”
        <button type="button" class="tts-btn" onclick="speakText('越南中部承袭顺化古都传统，春节祭祖礼仪庄重，年菜风味咸鲜精致。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Chiều sâu văn hóa cố đô:</b> Chịu ảnh hưởng sâu sắc từ văn hóa cung đình Huế và nếp gia phong truyền thống, Tết miền Trung đề cao lễ cúng gia tiên tại nhà thờ họ rất chu đáo, trang nghiêm và đậm nghĩa tình gắn kết.</p>
      <p><b>Đặc trưng hoa quả &amp; ẩm thực:</b> Nằm ở dải đất giao thoa, miền Trung chưng cả hoa mai lẫn hoa đào, mâm ngũ quả linh hoạt theo sản vật địa phương. Ẩm thực chia nhiều đĩa nhỏ tinh tế, vị mặn mà dễ bảo quản như bánh tét, thịt ngâm nước mắm, dưa món, nem chua và bánh in xứ Huế.</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>宗祠祭祖</b> (zōngcí jìzǔ) - Cúng nhà thờ họ</span>
        <span class="modal-vocab-chip"><b>圆筒粽</b> (yuántǒngzòng) - Bánh tét</span>
        <span class="modal-vocab-chip"><b>什锦腌菜</b> (shíjǐn yāncài) - Dưa món</span>
      </div>
      <div class="modal-dialogue">
        “越南中部承袭顺化古都传统，春节祭祖礼仪庄重，年菜风味咸鲜精致。”
        <br><small>Miền Trung kế thừa nét truyền thống cố đô Huế, lễ cúng tổ tiên trang trọng và các món ăn đậm đà tinh tế.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Miền Trung kế thừa nét truyền thống cố đô Huế, lễ cúng tổ tiên trang trọng và các món ăn đậm đà tinh tế.')">🔊 Nghe</button>
      </div>
    `
  },
  reg3: {
    titleZh: '越南南部春节深度解析：灿烂黄梅与热情花街',
    titleVi: 'Chi Tiết Tết Miền Nam: Mai Vàng Rực Rỡ & Phóng Khoáng Phương Nam',
    contentZh: `
      <p><b>明媚年景：</b>南部胡志明市与湄公河三角洲春节正值旱季，阳光充足温暖。家家门前五瓣金黄梅花怒放，胡志明市阮惠花街与平东码头水上花市游人如织，处处洋溢着热情开朗的南国春意。</p>
      <p><b>饮食与谐音五果：</b>南方家庭必炖一大锅红烧肉炖鸭蛋（Thịt kho tàu），配一碗寓意“苦尽甘来”的肉酿苦瓜汤（Canh khổ qua）、圆筒粽与腌藠头虾干；五果盘妙用越语谐音“Cầu – Dừa – Đủ – Xoài”（番荔枝、椰子、木瓜、芒果），表达对新一年衣食丰足、轻松顺遂的乐观祈愿。</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>黄梅花</b> (huángméihuā) - Hoa mai vàng</span>
        <span class="modal-vocab-chip"><b>红烧肉炖鸭蛋</b> (hóngshāoròu dùn yādàn) - Thịt kho tàu</span>
        <span class="modal-vocab-chip"><b>肉酿苦瓜汤</b> (ròu niàng kǔguā tāng) - Canh khổ qua</span>
        <span class="modal-vocab-chip"><b>腌藠头</b> (yān jiàotóu) - Củ kiệu</span>
      </div>
      <div class="modal-dialogue">
        “南方春节阳光明媚，人们喜欢在黄梅盛开的花街穿奥黛拍照，家中常吃红烧肉炖鸭蛋和圆筒粽。”
        <button type="button" class="tts-btn" onclick="speakText('南方春节阳光明媚，人们喜欢在黄梅盛开的花街穿奥黛拍照，家中常吃红烧肉炖鸭蛋和圆筒粽。', '')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Sắc xuân rực rỡ nắng vàng:</b> TP. Hồ Chí Minh và Đồng bằng sông Cửu Long đón Tết giữa mùa khô nắng ấm. Hoa mai vàng 5 cánh nở rộ trước sân nhà, chợ hoa trên bến dưới thuyền Bến Bình Đông và đường hoa Nguyễn Huệ tưng bừng rộn rã suốt những ngày xuân.</p>
      <p><b>Ẩm thực &amp; mâm ngũ quả nói lái:</b> Bữa cơm Tết không thể thiếu nồi thịt kho tàu nước dừa, canh khổ qua nhồi thịt, đòn bánh tét và củ kiệu tôm khô. Mâm ngũ quả "Cầu – Dừa – Đủ – Xoài" thể hiện tính cách lạc quan, phóng khoáng và cầu mong một năm ấm no đủ đầy.</p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>黄梅花</b> (huángméihuā) - Hoa mai vàng</span>
        <span class="modal-vocab-chip"><b>红烧肉炖鸭蛋</b> (hóngshāoròu dùn yādàn) - Thịt kho tàu</span>
        <span class="modal-vocab-chip"><b>肉酿苦瓜汤</b> (ròu niàng kǔguā tāng) - Canh khổ qua</span>
        <span class="modal-vocab-chip"><b>腌藠头</b> (yān jiàotóu) - Củ kiệu</span>
      </div>
      <div class="modal-dialogue">
        “南方春节阳光明媚，人们喜欢在黄梅盛开的花街穿奥黛拍照，家中常吃红烧肉炖鸭蛋和圆筒粽。”
        <br><small>Tết miền Nam tràn ngập nắng ấm, mọi người thích diện áo dài dạo đường hoa mai, ăn thịt kho tàu và bánh tét.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Tết miền Nam tràn ngập nắng ấm, mọi người thích diện áo dài dạo đường hoa mai, ăn thịt kho tàu và bánh tét.')">🔊 Nghe</button>
      </div>
    `
  }
};

// ==================== 5. BÀI KIỂM TRA TRẮC NGHIỆM (10 CÂU) ====================
const quizQuestions = [
  {
    id: 'q1',
    qZh: '1. 越南春节主要按照什么历法推算？',
    qVi: '1. Tết Nguyên Đán Việt Nam được tính theo loại lịch nào?',
    optsZh: [{ v: 'a', t: '公历（阳历）' }, { v: 'b', t: '农历（阴历）' }],
    optsVi: [{ v: 'a', t: 'Dương lịch (Công lịch)' }, { v: 'b', t: 'Âm lịch (Nông lịch)' }],
    correct: 'b',
    expZh: '解析：越南春节依照传统农历正月初一推算，通常落在公历一月下旬至二月中旬之间。',
    expVi: 'Giải thích: Tết Việt Nam tính theo mùng 1 tháng Giêng Âm lịch, thường rơi vào cuối tháng 1 đến giữa tháng 2 Dương lịch.'
  },
  {
    id: 'q2',
    qZh: '2. 越南民间在农历腊月二十三有何重要习俗？',
    qVi: '2. Ngày 23 tháng Chạp ở Việt Nam có phong tục quan trọng nào?',
    optsZh: [{ v: 'a', t: '祭拜灶神并放生红鲤鱼' }, { v: 'b', t: '通宵守岁观赏烟花' }],
    optsVi: [{ v: 'a', t: 'Cúng ông Công ông Táo và thả cá chép đỏ' }, { v: 'b', t: 'Thức trắng đêm đón giao thừa ngắm pháo hoa' }],
    correct: 'a',
    expZh: '解析：腊月二十三是祭灶神日，民间供奉并放生鲤鱼送灶君上天禀报平安。',
    expVi: 'Giải thích: Ngày 23 tháng Chạp cúng và thả cá chép tiễn ông Công ông Táo chầu trời.'
  },
  {
    id: 'q3',
    qZh: '3. 越南北方与南方春节最具代表性的传统年花分别是？',
    qVi: '3. Hai loài hoa Tết tiêu biểu nhất của miền Bắc và miền Nam Việt Nam lần lượt là?',
    optsZh: [{ v: 'a', t: '北方桃花，南方黄梅花' }, { v: 'b', t: '北方水仙，南方樱花' }],
    optsVi: [{ v: 'a', t: 'Miền Bắc hoa đào, miền Nam hoa mai vàng' }, { v: 'b', t: 'Miền Bắc hoa thủy tiên, miền Nam hoa anh đào' }],
    correct: 'a',
    expZh: '解析：北方春寒偏爱粉红桃花，南方温暖钟情五瓣金黄梅花。',
    expVi: 'Giải thích: Miền Bắc se lạnh chuộng hoa đào thắm, miền Nam nắng ấm chuộng hoa mai vàng 5 cánh.'
  },
  {
    id: 'q4',
    qZh: '4. “岁末团年饭”通常是指什么时候全家共进的团圆宴？',
    qVi: '4. "Bữa cơm tất niên" thường diễn ra vào thời điểm nào?',
    optsZh: [{ v: 'a', t: '除夕下午或傍晚' }, { v: 'b', t: '春节后的第一个周末' }],
    optsVi: [{ v: 'a', t: 'Chiều hoặc tối ngày 30 Tết' }, { v: 'b', t: 'Cuối tuần đầu tiên sau kỳ nghỉ Tết' }],
    correct: 'a',
    expZh: '解析：除夕下午或傍晚，全家人祭祖之后共进辞旧迎新的岁末团年饭。',
    expVi: 'Giải thích: Chiều tối cuối năm sau lễ cúng gia tiên, cả nhà sum vầy ăn bữa cơm tất niên.'
  },
  {
    id: 'q5',
    qZh: '5. 下列哪道越南传统年菜在越语中寓意“过去的辛苦快快过去”？',
    qVi: '5. Món ăn truyền thống nào mang ngụ ý "mọi nỗi khổ năm cũ sẽ qua đi"?',
    optsZh: [{ v: 'a', t: '肉酿苦瓜汤（Canh khổ qua nhồi thịt）' }, { v: 'b', t: '木鳖果糯米饭（Xôi gấc）' }],
    optsVi: [{ v: 'a', t: 'Canh khổ qua nhồi thịt' }, { v: 'b', t: 'Xôi gấc' }],
    correct: 'a',
    expZh: '解析：越语“khổ qua”谐音“苦过去”，因此南方家庭春节常吃肉酿苦瓜汤祈愿苦尽甘来。',
    expVi: 'Giải thích: "Khổ qua" mang ý nghĩa nỗi khổ đi qua, niềm vui mới sẽ đến.'
  },
  {
    id: 'q6',
    qZh: '6. 越南春节年席上色泽鲜红喜庆、寓意鸿运当头的糯米主食是？',
    qVi: '6. Món xôi có màu đỏ son tự nhiên tượng trưng cho may mắn trên mâm cỗ Tết Việt là?',
    optsZh: [{ v: 'a', t: '木鳖果糯米饭（Xôi gấc）' }, { v: 'b', t: '腌藠头（Củ kiệu muối）' }],
    optsVi: [{ v: 'a', t: 'Xôi gấc' }, { v: 'b', t: 'Củ kiệu muối' }],
    correct: 'a',
    expZh: '解析：木鳖果糯米饭天然红润，象征新的一年红红火火、吉祥如意。',
    expVi: 'Giải thích: Xôi gấc có màu đỏ tự nhiên từ quả gấc, tượng trưng cho vận đỏ và tài lộc.'
  },
  {
    id: 'q7',
    qZh: '7. 越南人在农历正月初一的“冲地（Xông đất）”习俗是指什么？',
    qVi: '7. Phong tục "xông đất" ngày Mùng 1 Tết ở Việt Nam có ý nghĩa gì?',
    optsZh: [{ v: 'a', t: '新年首位进门访客被认为会影响全家一整年的运势' }, { v: 'b', t: '大家一起到庭院翻土种花' }],
    optsVi: [{ v: 'a', t: 'Vị khách đầu tiên bước vào nhà sau giao thừa mang lại vận may cho cả năm' }, { v: 'b', t: 'Cả nhà cùng ra sân cuốc đất trồng hoa' }],
    correct: 'a',
    expZh: '解析：越南家庭常提前邀请合生肖、性格和顺的亲友于大年初一前来冲地贺岁。',
    expVi: 'Giải thích: Gia chủ thường mời người hợp tuổi, tính tình xởi lởi đến xông đất đầu năm.'
  },
  {
    id: 'q8',
    qZh: '8. 越南北方与中南部最具代表性的春节传统粽子分别是什么？',
    qVi: '8. Hai loại bánh truyền thống tiêu biểu của miền Bắc và miền Trung – Nam là?',
    optsZh: [{ v: 'a', t: '北方为方形方粽（Bánh chưng），中南部多为圆筒粽（Bánh tét）' }, { v: 'b', t: '北方吃饺子，南方只吃月饼' }],
    optsVi: [{ v: 'a', t: 'Miền Bắc là Bánh chưng vuông, miền Trung – Nam là Bánh tét tròn' }, { v: 'b', t: 'Miền Bắc ăn sủi cảo, miền Nam ăn bánh trung thu' }],
    correct: 'a',
    expZh: '解析：方形方粽包裹大地之恩，圆柱形圆筒粽切开圆润寓意团圆美满。',
    expVi: 'Giải thích: Bánh chưng vuông tượng trưng cho Đất, bánh tét tròn đầy tượng trưng sự sum họp.'
  },
  {
    id: 'q9',
    qZh: '9. 对比中国春节与越南春节的传统主食，下列说法正确的是？',
    qVi: '9. So sánh món ăn truyền thống giữa Tết Trung Quốc và Tết Việt Nam, nhận định nào đúng?',
    optsZh: [{ v: 'a', t: '中国北方常吃饺子、南方吃年糕汤圆；越南主要吃方粽与圆筒粽' }, { v: 'b', t: '中越两国春节传统主食完全相同，都不吃粽子' }],
    optsVi: [{ v: 'a', t: 'Trung Quốc chuộng sủi cảo (Bắc), bánh tổ & bánh trôi (Nam); Việt Nam chủ yếu ăn bánh chưng, bánh tét' }, { v: 'b', t: 'Hai nước có món ăn truyền thống hoàn toàn giống hệt nhau' }],
    correct: 'a',
    expZh: '解析：中越同过农历新年，但传统年节主食各有鲜明本土特色。',
    expVi: 'Giải thích: Đây là điểm khác biệt ẩm thực tiêu biểu giữa Tết Trung Quốc và Tết Việt Nam.'
  },
  {
    id: 'q10',
    qZh: '10. 在越南与中国春节对比中，越南十二生肖有何独特之处？',
    qVi: '10. So với Trung Quốc, 12 con giáp Việt Nam có điểm độc đáo nào?',
    optsZh: [{ v: 'a', t: '越南以“猫（猫年）”代替“兔”' }, { v: 'b', t: '越南没有龙年与虎年' }],
    optsVi: [{ v: 'a', t: 'Việt Nam dùng con Mèo (năm Mão) thay cho con Thỏ' }, { v: 'b', t: 'Việt Nam không có năm Thìn và năm Dần' }],
    correct: 'a',
    expZh: '解析：越南十二生肖以灵巧的“猫”代替“兔”，并以“水牛”对应“牛”，体现稻作文化特色。',
    expVi: 'Giải thích: 12 con giáp Việt Nam có năm con Mèo thay con Thỏ và hình tượng Trâu nước.'
  },
  {
    id: 'q11',
    qZh: '11. 对比中国春节与越南春节的庆祝时长，下列说法正确的是？',
    qVi: '11. So sánh thời lượng lễ hội giữa Tết Trung Quốc và Tết Việt Nam, nhận định nào đúng?',
    optsZh: [
      { v: 'a', t: '中国春节活动通常持续到正月十五（元宵节），越南主要庆祝活动一般持续三天左右' },
      { v: 'b', t: '中国春节只在除夕庆祝一天，越南春节主庆期长达整整一个月' }
    ],
    optsVi: [
      { v: 'a', t: 'Hoạt động Tết Trung Quốc thường kéo dài đến Rằm tháng Giêng (Tết Nguyên Tiêu), còn Tết Việt Nam tập trung khoảng 3 ngày chính' },
      { v: 'b', t: 'Trung Quốc chỉ ăn Tết đúng đêm giao thừa, còn Việt Nam nghỉ lễ chính tròn 1 tháng' }
    ],
    correct: 'a',
    expZh: '解析：中越同在农历正月初一迎春，但中国春节活动常延续至正月十五元宵节，越南主要庆祝活动一般集中在初一至初三三天左右。',
    expVi: 'Giải thích: Cả hai nước đón giao thừa mùng 1 tháng Giêng, nhưng Tết Trung Quốc thường kéo dài tới Rằm tháng Giêng, còn Tết Việt Nam tập trung 3 ngày chính.'
  },
  {
    id: 'q12',
    qZh: '12. 在春节传统服装方面，中国与越南各自最具代表性的穿着是？',
    qVi: '12. Về trang phục truyền thống ngày Tết, nét đặc trưng của Trung Quốc và Việt Nam lần lượt là?',
    optsZh: [
      { v: 'a', t: '中国人春节忌穿红色衣服，越南人只穿深色西装' },
      { v: 'b', t: '中国人常穿寓意吉祥的红色新衣或中式服饰，越南人常穿传统奥黛（Áo dài）及新衣' }
    ],
    optsVi: [
      { v: 'a', t: 'Người Trung Quốc kiêng mặc màu đỏ, người Việt Nam chỉ mặc vest tối màu' },
      { v: 'b', t: 'Người Trung Quốc chuộng mặc đồ mới màu đỏ hoặc trang phục truyền thống, người Việt yêu thích mặc Áo dài và quần áo mới' }
    ],
    correct: 'b',
    expZh: '解析：中国春节偏爱喜庆吉祥的红色新衣与中式服饰；越南人则钟爱典雅亮丽的国服奥黛（Áo dài）及新衣迎春。',
    expVi: 'Giải thích: Người Trung Quốc thích sắc đỏ may mắn, còn người Việt tự hào diện tà Áo dài truyền thống du xuân.'
  },
  {
    id: 'q13',
    qZh: '13. 关于中国春节与越南春节在传统花卉和节庆活动上的对比，正确的是？',
    qVi: '13. Nhận định nào đúng khi so sánh hoa Tết và hoạt động giữa Trung Quốc và Việt Nam?',
    optsZh: [
      { v: 'a', t: '中国常见梅花、水仙花、贴春联与挂红灯笼；越南则突出北桃南黄梅、祭祖、冲地与寺庙祈福' },
      { v: 'b', t: '中国春节没有发红包习俗，越南春节没有除夕吃团圆饭习俗' }
    ],
    optsVi: [
      { v: 'a', t: 'Trung Quốc quen thuộc hoa mai (mận), thủy tiên, dán câu đối, treo đèn lồng; Việt Nam nổi bật hoa đào - mai vàng, cúng gia tiên, xông đất và đi chùa' },
      { v: 'b', t: 'Trung Quốc không có tục lì xì, Việt Nam không có bữa cơm tất niên đoàn viên' }
    ],
    correct: 'a',
    expZh: '解析：中越均重视除夕团圆饭与发红包，同时中国以贴春联、挂红灯笼、梅花水仙见长，越南则以北桃南黄梅、祭祖供五果盘、冲地与寺庙祈福独具特色。',
    expVi: 'Giải thích: Hai nước đều ăn cơm tất niên và lì xì, song khác biệt rõ nét ở loài hoa chưng Tết và các nghi lễ truyền thống đặc trưng.'
  }
];

// ==================== 6. BÀI TẬP TỔNG HỢP (PHẦN 08) ====================
const practiceData = {
  fill: [
    { qZh: '1. 春节是全家人团聚的日子，除夕大家围坐在一起吃________。', qVi: '1. Tết là dịp đoàn tụ gia đình, chiều 30 mọi người quây quần ăn ________.', options: ['岁末团年饭', '桃花', '压岁钱'], ans: '岁末团年饭' },
    { qZh: '2. 春节前夕，家家户户打扫屋子迎新年，寓意________。', qVi: '2. Trước Tết, mọi nhà quét dọn nhà cửa đón năm mới, ngụ ý ________.', options: ['辞旧迎新', '长途旅游', '参加考试'], ans: '辞旧迎新' },
    { qZh: '3. 农历腊月二十三，越南家庭有供奉红鲤鱼、恭送________的习俗。', qVi: '3. Ngày 23 tháng Chạp âm lịch, người Việt có tục thả cá chép tiễn ________.', options: ['灶神', '客人', '书法先生'], ans: '灶神' },
    { qZh: '4. 正月初一到初三，人们走亲访友，向长辈与老师________。', qVi: '4. Mùng 1 đến mùng 3, mọi người thăm hỏi họ hàng và ________ người lớn, thầy cô.', options: ['拜年', '扫地', '开工'], ans: '拜年' },
    { qZh: '5. 越南南方家庭常在祖先祭坛上摆设盛有番荔枝、椰子、木瓜与芒果的________。', qVi: '5. Ở miền Nam, trên bàn thờ thường bày mãng cầu, dừa, đu đủ, xoài gọi là ________.', options: ['五果盘', '年货箱', '茶具套'], ans: '五果盘' }
  ],
  tf: [
    { qZh: '1. 越南春节与中国春节一样，都是以农历正月初一作为新年的第一天。', qVi: '1. Giống như Tết Trung Quốc, Tết Việt Nam cũng lấy mùng 1 tháng Giêng Âm lịch làm ngày đầu năm.', optionsZh: ['正确', '错误'], optionsVi: ['Đúng', 'Sai'], ansZh: '正确', ansVi: 'Đúng' },
    { qZh: '2. 越南北方和南方在春节摆设的花卉与年菜完全没有任何差异。', qVi: '2. Hoa chưng Tết và mâm cỗ Tết ở miền Bắc và miền Nam hoàn toàn giống hệt nhau.', optionsZh: ['正确', '错误'], optionsVi: ['Đúng', 'Sai'], ansZh: '错误', ansVi: 'Sai' },
    { qZh: '3. 越南传统方粽以柊叶包裹糯米、绿豆与五花肉，呈四方形。', qVi: '3. Bánh chưng gói bằng lá dong, bên trong có gạo nếp, đậu xanh và thịt ba chỉ, hình vuông.', optionsZh: ['正确', '错误'], optionsVi: ['Đúng', 'Sai'], ansZh: '正确', ansVi: 'Đúng' },
    { qZh: '4. 在中越春节对比中，越南人春节主要吃饺子，中国人主要吃圆筒粽。', qVi: '4. Khi so sánh Tết Việt – Trung, người Việt chủ yếu ăn sủi cảo còn người Trung Quốc chủ yếu ăn bánh tét.', optionsZh: ['正确', '错误'], optionsVi: ['Đúng', 'Sai'], ansZh: '错误', ansVi: 'Sai' },
    { qZh: '5. 家庭团圆、敬祖感恩与祈求新岁平安是越南春节永恒的核心价值观。', qVi: '5. Đoàn tụ gia đình, tri ân tổ tiên và cầu chúc bình an là giá trị cốt lõi bền vững của Tết Việt.', optionsZh: ['正确', '错误'], optionsVi: ['Đúng', 'Sai'], ansZh: '正确', ansVi: 'Đúng' }
  ],
  match: [
    { qZh: '1. “团圆” (tuányuán) 在春节语境中的核心含义是：', qVi: '1. Nghĩa tiếng Việt của từ “团圆” (tuányuán) là:', optionsZh: ['全家相聚，共享天伦', '外出远行，游历名胜', '商场购物，购置家具'], optionsVi: ['đoàn tụ, sum họp gia đình', 'cúng tổ tiên', 'chúc Tết'], ansZh: '全家相聚，共享天伦', ansVi: 'đoàn tụ, sum họp gia đình' },
    { qZh: '2. “红烧肉炖鸭蛋” (hóngshāoròu dùn yādàn) 对应的越南传统年菜是：', qVi: '2. Tên tiếng Việt của món “红烧肉炖鸭蛋” là:', optionsZh: ['Thịt kho tàu（椰汁卤肉炖鸭蛋）', 'Xôi gấc（木鳖果糯米饭）', 'Dưa hành（腌大葱）'], optionsVi: ['Thịt kho tàu (thịt kho hột vịt)', 'Xôi gấc', 'Dưa hành muối'], ansZh: 'Thịt kho tàu（椰汁卤肉炖鸭蛋）', ansVi: 'Thịt kho tàu (thịt kho hột vịt)' },
    { qZh: '3. “冲地” (chōngdì) 是指正月初一的哪项传统习俗：', qVi: '3. Nghĩa tiếng Việt của từ “冲地” (chōngdì) là:', optionsZh: ['迎接新年第一位进门的吉祥访客', '清扫房屋庭院，清除尘垢', '前往湖边放生红鲤鱼'], optionsVi: ['tục xông đất đầu năm', 'quét dọn nhà cửa', 'đi chợ hoa'], ansZh: '迎接新年第一位进门的吉祥访客', ansVi: 'tục xông đất đầu năm' },
    { qZh: '4. “木鳖果糯米饭” (mùbiēguǒ nuòmǐfàn) 对应的越南美食是：', qVi: '4. Tên tiếng Việt của món “木鳖果糯米饭” là:', optionsZh: ['Xôi gấc（寓意红火吉祥的糯米饭）', 'Giò lụa（越式扎肉）', 'Mứt Tết（春节蜜饯）'], optionsVi: ['Xôi gấc', 'Giò lụa', 'Mứt Tết'], ansZh: 'Xôi gấc（寓意红火吉祥的糯米饭）', ansVi: 'Xôi gấc' },
    { qZh: '5. “新春求字” (xīnchūn qiúzì) 对应的越南传统活动是：', qVi: '5. Hoạt động tiếng Việt tương ứng với “新春求字” là:', optionsZh: ['Xin chữ đầu năm（向书法先生求春字）', 'Đi chợ hoa（逛花市）', 'Hái lộc（采春禄）'], optionsVi: ['Xin chữ đầu năm', 'Đi chợ hoa Tết', 'Hái lộc đầu xuân'], ansZh: 'Xin chữ đầu năm（向书法先生求春字）', ansVi: 'Xin chữ đầu năm' }
  ],
  reading: [
    {
      qZh: '1. “临近春节，在外工作和求学的人们纷纷踏上返乡之路。”这句话表达了：',
      qVi: '1. “临近春节，在外工作和求学的人们纷纷踏上返乡之路。” — Câu tiếng Trung trên diễn đạt điều gì?',
      optionsZh: ['人们渴望回家与家人团圆相聚', '人们准备去异国他乡工作'],
      optionsVi: ['Mọi người mong mỏi trở về quê sum họp cùng gia đình', 'Mọi người chuẩn bị đi làm việc ở nước ngoài'],
      ansZh: '人们渴望回家与家人团圆相聚',
      ansVi: 'Mọi người mong mỏi trở về quê sum họp cùng gia đình'
    },
    {
      qZh: '2. “祝您在新的一年里阖家平安，万事如意，学业精进！”这是一句：',
      qVi: '2. “祝您在新的一年里阖家平安，万事如意，学业精进！” — Câu trên thuộc loại câu nào?',
      optionsZh: ['新春吉祥祝福语', '商业促销广告'],
      optionsVi: ['Lời chúc mừng năm mới tốt lành', 'Mẩu quảng cáo mua sắm'],
      ansZh: '新春吉祥祝福语',
      ansVi: 'Lời chúc mừng năm mới tốt lành'
    },
    {
      qZh: '3. “中国春节活动常持续至正月十五，而越南春节主要庆祝活动一般持续三天左右。”说明了：',
      qVi: '3. “中国春节活动常持续至正月十五，而越南春节主要庆祝活动一般持续三天左右。” — Câu trên nói về điều gì?',
      optionsZh: ['越中两国春节在主要庆祝时长上存在差异', '越南春节不在农历正月初一庆祝'],
      optionsVi: ['Sự khác biệt về thời lượng hoạt động chính giữa Tết Trung Quốc và Tết Việt Nam', 'Tết Việt Nam không diễn ra vào mùng 1 tháng Giêng'],
      ansZh: '越中两国春节在主要庆祝时长上存在差异',
      ansVi: 'Sự khác biệt về thời lượng hoạt động chính giữa Tết Trung Quốc và Tết Việt Nam'
    }
  ]
};

// ==================== 7. DỮ LIỆU LÌ XÌ MAY MẮN ====================
const hongbaoGifts = [
  { targetZh: '全家与长辈适用', targetVi: 'Dành chúc ông bà, cha mẹ', idiomZh: '阖家平安 - 万事如意', idiomVi: 'Hợp Gia Bình An - Vạn Sự Như Ý', py: 'Héjiā píng\'ān - Wànshì rúyì', meaningZh: '祝愿全家老少健康平安，一切心愿皆能顺遂如意。', meaningVi: 'Chúc cả nhà dồi dào sức khỏe, bình an và mọi việc đều thuận lợi.', greetZh: '祝爷爷奶奶、爸爸妈妈新春快乐，身体健康，阖家平安！', greetVi: 'Chúc ông bà, cha mẹ năm mới vui vẻ, sức khỏe dồi dào, gia đình an khang!' },
  { targetZh: '学生与青年适用', targetVi: 'Dành chúc học sinh, sinh viên', idiomZh: '学业进步 - 金榜题名', idiomVi: 'Học Nghiệp Tiến Bộ - Kim Bảng Đề Danh', py: 'Xuéyè jìnbù - Jīnbǎng tímíng', meaningZh: '祝愿在求学道路上不断精进，考试取得优异佳绩。', meaningVi: 'Chúc việc học ngày càng tiến bộ, thi cử đỗ đạt như ý.', greetZh: '新的一年祝你学业进步，天天开心，诸事顺意！', greetVi: 'Năm mới chúc bạn học hành tiến bộ, mỗi ngày đều vui tươi, vạn sự hanh thông!' },
  { targetZh: '职场与事业适用', targetVi: 'Dành chúc công việc, sự nghiệp', idiomZh: '大展宏图 - 步步高升', idiomVi: 'Đại Triển Hồng Đồ - Bộ Bộ Cao Thăng', py: 'Dàzhǎn hóngtú - Bùbù gāoshēng', meaningZh: '祝愿在事业上施展才华抱负，工作蒸蒸日上。', meaningVi: 'Chúc sự nghiệp phát triển rực rỡ, công danh ngày càng thăng tiến.', greetZh: '祝你在新的一年里工作顺利，事业大展宏图，步步高升！', greetVi: 'Chúc bạn năm mới công việc suôn sẻ, sự nghiệp thăng hoa, gặt hái thành công!' },
  { targetZh: '新春通用祝福', targetVi: 'Lời chúc thịnh vượng đầu năm', idiomZh: '辞旧迎新 - 吉星高照', idiomVi: 'Từ Cựu Nghênh Tân - Cát Tinh Cao Chiếu', py: 'Cí jiù yíng xīn - Jíxīng gāozhào', meaningZh: '告别旧年烦恼，迎来新岁祥瑞，福运连绵不断。', meaningVi: 'Khép lại năm cũ, đón chào năm mới muôn điều may mắn và phúc lộc.', greetZh: '祝大家新年大吉，辞旧迎新，吉星高照，笑口常开！', greetVi: 'Chúc mọi người năm mới đại cát, vạn điều như ý, luôn ngập tràn tiếng cười!' },
  { targetZh: '经商朋友适用', targetVi: 'Dành chúc kinh doanh, buôn bán', idiomZh: '生意兴隆 - 财源广进', idiomVi: 'Sinh Ý Hưng Long - Tài Nguyên Quảng Tiến', py: 'Shēngyì xīnglóng - Cáiyuán guǎngjìn', meaningZh: '祝愿买卖兴旺红火，四方来财，财运亨通。', meaningVi: 'Chúc kinh doanh hồng phát, buôn may bán đắt, tài lộc dồi dào.', greetZh: '新春之际，祝您的店铺生意兴隆，财源广进，万象更新！', greetVi: 'Đầu xuân năm mới, chúc cửa hàng mua may bán đắt, tài lộc hanh thông!' }
];

// ==================== 8. ĐỔI NGÔN NGỮ & RENDER CÁC KHU VỰC ĐỘNG ====================
function setLanguage(lang) {
  currentLang = lang;
  try {
    localStorage.setItem('tet_culture_lang', lang);
  } catch (e) {}

  document.documentElement.lang = (lang === 'zh') ? 'zh-CN' : 'vi';

  const btnZh = document.getElementById('langZh');
  const btnVi = document.getElementById('langVi');
  if (btnZh) btnZh.classList.toggle('active', lang === 'zh');
  if (btnVi) btnVi.classList.toggle('active', lang === 'vi');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  const cdTitle = document.getElementById('cdTitle');
  if (cdTitle) cdTitle.textContent = translations[lang]['hero.cdTitle'];

  const btnSpeed = document.getElementById('btnSpeed');
  if (btnSpeed) {
    btnSpeed.textContent = (speechRate === 1.0) ? translations[lang]['bar.speedNormal'] : translations[lang]['bar.speedSlow'];
  }

  const vocabSearch = document.getElementById('vocabSearch');
  if (vocabSearch) {
    vocabSearch.placeholder = (lang === 'zh') ? '搜索词语或拼音……' : 'Tìm kiếm từ vựng hoặc Pinyin...';
  }

  // Render tất cả khu vực động
  renderTimeline();
  renderPrepSteps();
  renderTetTaboos();
  renderActivityFilters();
  renderActivities();
  renderDishFilters();
  renderDishes();
  renderRegionMatrix();
  renderVocabFilters();
  renderVocab();
  updateFlashcardUI();
  updateHongbaoUI();
  renderBasicQuiz();
  renderPractice();
  renderCompareFilters();
  renderCompareSection();
  updateGameLanguage();
  bindKeywordClicks();
}

function renderTimeline() {
  const wrap = document.getElementById('tetTimeline');
  if (!wrap) return;
  wrap.innerHTML = tetTimelineData.map(item => `
    <div class="tl-card">
      <span class="tl-date">${currentLang === 'zh' ? item.dateZh : item.dateVi}</span>
      <h4>${currentLang === 'zh' ? item.titleZh : item.titleVi}</h4>
      <p>${currentLang === 'zh' ? item.descZh : item.descVi}</p>
    </div>
  `).join('');
}

function renderPrepSteps() {
  const wrap = document.getElementById('prepStepsGrid');
  if (!wrap) return;
  wrap.innerHTML = prepStepsData.map(step => `
    <div class="prep-step-card">
      <span class="prep-step-num">${currentLang === 'zh' ? step.numZh : step.numVi}</span>
      <h4>${currentLang === 'zh' ? step.titleZh : step.titleVi}</h4>
      <p>${currentLang === 'zh' ? step.descZh : step.descVi}</p>
    </div>
  `).join('');
}

function renderTetTaboos() {
  const wrap = document.getElementById('tetTaboosGrid');
  if (!wrap) return;
  wrap.innerHTML = tetTaboosData.map(item => `
    <div class="taboo-card">
      <strong>${currentLang === 'zh' ? item.titleZh : item.titleVi}</strong>
      ${currentLang === 'zh' ? item.descZh : item.descVi}
    </div>
  `).join('');
}

function renderActivityFilters() {
  const wrap = document.getElementById('activityFilters');
  if (!wrap) return;
  const tabs = [
    { key: 'all', zh: `全部活动 (${tetActivitiesData.length})`, vi: `Tất cả (${tetActivitiesData.length})` },
    { key: 'prep', zh: '节前准备', vi: 'Trước Tết' },
    { key: 'eve', zh: '除夕跨年', vi: 'Đêm Giao thừa' },
    { key: 'newyear', zh: '新春礼俗', vi: 'Đầu năm mới' }
  ];
  wrap.innerHTML = tabs.map(t => `
    <button type="button" class="filter-btn ${currentActivityPhase === t.key ? 'active' : ''}" onclick="setActivityPhase('${t.key}')">
      ${currentLang === 'zh' ? t.zh : t.vi}
    </button>
  `).join('');
}

function setActivityPhase(phase) {
  currentActivityPhase = phase;
  renderActivityFilters();
  renderActivities();
}

function renderActivities() {
  const wrap = document.getElementById('activitiesGrid');
  if (!wrap) return;
  const list = tetActivitiesData
    .map((item, idx) => ({ ...item, _idx: idx }))
    .filter(item => currentActivityPhase === 'all' || item.phase === currentActivityPhase);

  wrap.innerHTML = list.map(item => `
    <div class="act-card">
      <div class="act-top">
        <span class="act-phase">${currentLang === 'zh' ? item.phaseZh : item.phaseVi}</span>
        <button type="button" class="tts-btn" onclick="speakActivity(${item._idx})" title="发音">🔊</button>
      </div>
      <div class="act-zh">${item.zh}</div>
      <div class="act-py">${item.py}</div>
      <div class="act-vi">${item.vi}</div>
      <div class="act-desc">${currentLang === 'zh' ? item.descZh : item.descVi}</div>
    </div>
  `).join('');
}

function speakActivity(idx) {
  const item = tetActivitiesData[idx];
  if (!item) return;
  speakText(item.zh, item.vi);
}

function renderDishFilters() {
  const wrap = document.getElementById('dishFilters');
  if (!wrap) return;
  const tabs = [
    { key: 'all', zh: `全部美食 (${tetDishesData.length})`, vi: `Tất cả (${tetDishesData.length})` },
    { key: 'main', zh: '主食与肉菜', vi: 'Món chính & bánh' },
    { key: 'side', zh: '汤品与腌菜', vi: 'Canh & dưa muối' },
    { key: 'snack', zh: '蜜饯与茶点', vi: 'Mứt & hạt đãi khách' }
  ];
  wrap.innerHTML = tabs.map(t => `
    <button type="button" class="filter-btn ${currentDishCat === t.key ? 'active' : ''}" onclick="setDishCat('${t.key}')">
      ${currentLang === 'zh' ? t.zh : t.vi}
    </button>
  `).join('');
}

function setDishCat(cat) {
  currentDishCat = cat;
  renderDishFilters();
  renderDishes();
}

function renderDishes() {
  const wrap = document.getElementById('dishesGrid');
  if (!wrap) return;
  const list = tetDishesData
    .map((item, idx) => ({ ...item, _idx: idx }))
    .filter(item => currentDishCat === 'all' || item.cat === currentDishCat);

  wrap.innerHTML = list.map(item => `
    <div class="dish-card">
      <div class="dish-head">
        <div class="dish-title-wrap">
          <span class="dish-zh">${item.zh}</span>
          <span class="dish-vi">${item.vi}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
          <span class="dish-region">${currentLang === 'zh' ? item.regionZh : item.regionVi}</span>
          <button type="button" class="tts-btn" style="margin-left:0" onclick="speakDish(${item._idx})" title="发音">🔊</button>
        </div>
      </div>
      <div class="dish-py">${item.py}</div>
      <div class="dish-desc">${currentLang === 'zh' ? item.descZh : item.descVi}</div>
    </div>
  `).join('');
}

function speakDish(idx) {
  const item = tetDishesData[idx];
  if (!item) return;
  speakText(item.zh, item.vi);
}

function renderRegionMatrix() {
  const wrap = document.getElementById('regionMatrixWrap');
  if (!wrap) return;
  const thItem = currentLang === 'zh' ? '对比维度' : 'Tiêu chí';
  const thN = currentLang === 'zh' ? '🌸 越南北部' : '🌸 Miền Bắc';
  const thC = currentLang === 'zh' ? '🏯 越南中部' : '🏯 Miền Trung';
  const thS = currentLang === 'zh' ? '🌼 越南南部' : '🌼 Miền Nam';

  wrap.innerHTML = `
    <div class="region-matrix-scroll">
      <table class="region-matrix-table">
        <thead>
          <tr>
            <th>${thItem}</th>
            <th>${thN}</th>
            <th>${thC}</th>
            <th>${thS}</th>
          </tr>
        </thead>
        <tbody>
          ${regionMatrixData.map(r => `
            <tr>
              <td>${currentLang === 'zh' ? r.labelZh : r.labelVi}</td>
              <td>${currentLang === 'zh' ? r.northZh : r.northVi}</td>
              <td>${currentLang === 'zh' ? r.centralZh : r.centralVi}</td>
              <td>${currentLang === 'zh' ? r.southZh : r.southVi}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ==================== 8.1 RENDER PHẦN 09: SO SÁNH TẾT VIỆT NAM & TẾT TRUNG QUỐC ====================
function renderCompareFilters() {
  const wrap = document.getElementById('compareFilters');
  if (!wrap) return;
  const tabs = [
    { key: 'all', zh: `全部对比 (${compareData.length} 项)`, vi: `Tất cả (${compareData.length} mục)` },
    { key: 'basic', zh: '时间与名称', vi: 'Thời gian & Tên gọi' },
    { key: 'culture', zh: '美食、服饰与花卉', vi: 'Ẩm thực, Trang phục & Hoa' },
    { key: 'custom', zh: '活动、习俗与意义', vi: 'Hoạt động, Phong tục & Ý nghĩa' }
  ];
  wrap.innerHTML = tabs.map(t => `
    <button type="button" class="filter-btn ${currentCompareCat === t.key ? 'active' : ''}" onclick="setCompareCat('${t.key}')">
      ${currentLang === 'zh' ? t.zh : t.vi}
    </button>
  `).join('');
}

function setCompareCat(cat) {
  currentCompareCat = cat;
  renderCompareFilters();
  renderCompareSection();
}

function renderCompareSection() {
  const thead = document.getElementById('compareThead');
  const tbody = document.getElementById('compareTbody');
  const mobileWrap = document.getElementById('compareMobileList');
  if (!thead || !tbody || !mobileWrap) return;

  if (currentLang === 'zh') {
    thead.innerHTML = `
      <th>比较项目</th>
      <th>🇨🇳 中国春节</th>
      <th>🇻🇳 越南春节</th>
    `;
  } else {
    thead.innerHTML = `
      <th>Hạng mục so sánh</th>
      <th>🇨🇳 Tết Trung Quốc</th>
      <th>🇻🇳 Tết Việt Nam</th>
    `;
  }

  const list = compareData.filter(item => currentCompareCat === 'all' || item.cat === currentCompareCat);

  tbody.innerHTML = list.map(row => `
    <tr>
      <td><span class="cmp-item-icon">${row.icon}</span>${currentLang === 'zh' ? row.itemZh : row.itemVi}</td>
      <td>${currentLang === 'zh' ? row.cnZh : row.cnVi}</td>
      <td>${currentLang === 'zh' ? row.vnZh : row.vnVi}</td>
    </tr>
  `).join('');

  mobileWrap.innerHTML = list.map(row => `
    <div class="cmp-mobile-card">
      <div class="cmp-mobile-head">${row.icon} ${currentLang === 'zh' ? row.itemZh : row.itemVi}</div>
      <div class="cmp-mobile-body">
        <div class="cmp-mobile-side">
          <strong>🇨🇳 ${currentLang === 'zh' ? '中国春节' : 'Tết Trung Quốc'}</strong>
          ${currentLang === 'zh' ? row.cnZh : row.cnVi}
        </div>
        <div class="cmp-mobile-side vn-side">
          <strong>🇻🇳 ${currentLang === 'zh' ? '越南春节' : 'Tết Việt Nam'}</strong>
          ${currentLang === 'zh' ? row.vnZh : row.vnVi}
        </div>
      </div>
    </div>
  `).join('');
}

// ==================== 9. PHÁT ÂM, PINYIN & ĐẾM NGƯỢC ====================
function togglePinyin() {
  document.body.classList.toggle('show-pinyin');
  const btn = document.getElementById('btnPinyin');
  if (btn) btn.classList.toggle('active', document.body.classList.contains('show-pinyin'));
}

function toggleSpeechRate() {
  speechRate = (speechRate === 1.0) ? 0.75 : 1.0;
  const btn = document.getElementById('btnSpeed');
  if (btn) {
    btn.textContent = (speechRate === 1.0) ? translations[currentLang]['bar.speedNormal'] : translations[currentLang]['bar.speedSlow'];
  }
}

function speakText(textZh, textVi) {
  if (!('speechSynthesis' in window)) {
    alert(currentLang === 'zh' ? '当前浏览器不支持语音合成功能。' : 'Trình duyệt hiện tại chưa hỗ trợ phát âm.');
    return;
  }
  window.speechSynthesis.cancel();

  const isVi = (currentLang === 'vi');
  const textToSpeak = isVi ? (textVi || textZh) : (textZh || textVi);
  if (!textToSpeak) return;

  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  utterance.lang = isVi ? 'vi-VN' : 'zh-CN';
  utterance.rate = speechRate;

  const voices = window.speechSynthesis.getVoices();
  if (isVi) {
    const viVoice = voices.find(v => v.lang === 'vi-VN' || v.lang.startsWith('vi'));
    if (viVoice) utterance.voice = viVoice;
  } else {
    const zhVoice = voices.find(v => v.lang === 'zh-CN' || v.lang.startsWith('zh'));
    if (zhVoice) utterance.voice = zhVoice;
  }

  window.speechSynthesis.speak(utterance);
}

function speakKey(key) {
  const textZh = translations.zh ? translations.zh[key] : '';
  const textVi = translations.vi ? translations.vi[key] : '';
  speakText(textZh, textVi);
}

function initCountdown() {
  const targetTime = new Date('2027-02-06T00:00:00+07:00').getTime();
  function update() {
    const now = Date.now();
    const diff = targetTime - now;
    const dEl = document.getElementById('cdDays');
    if (!dEl) return;
    if (diff <= 0) {
      dEl.textContent = '00';
      document.getElementById('cdHours').textContent = '00';
      document.getElementById('cdMins').textContent = '00';
      document.getElementById('cdSecs').textContent = '00';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    dEl.textContent = String(d).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}

// ==================== 10. TỪ ĐIỂN TỪ KHÓA NỔI (KEYWORD POPOVER) ====================
function bindKeywordClicks() {
  document.querySelectorAll('.kw').forEach(el => {
    el.onclick = (e) => {
      e.stopPropagation();
      const kw = el.getAttribute('data-kw');
      showKwPopover(kw, el);
    };
  });
}

function showKwPopover(kwText, targetEl) {
  const pop = document.getElementById('kwPopover');
  if (!pop) return;

  const item =
    vocabData.find(v => v.zh === kwText) ||
    extraKwDict[kwText] ||
    vocabData.find(v => v.zh.includes(kwText) || kwText.includes(v.zh)) || {
      zh: kwText,
      py: '',
      meaningZh: '越南春节文化专有词汇',
      meaningVi: 'Từ vựng văn hóa Tết cổ truyền Việt Nam',
      exZh: `在越南春节期间，人们非常重视${kwText}。`,
      exVi: `Trong dịp Tết Việt, người dân rất coi trọng ${kwText}.`
    };

  document.getElementById('kwWord').textContent = item.zh;
  document.getElementById('kwPy').textContent = item.py || '';
  document.getElementById('kwMeaning').textContent = (currentLang === 'zh') ? item.meaningZh : item.meaningVi;
  document.getElementById('kwEx').textContent = (currentLang === 'zh') ? item.exZh : item.exVi;

  const btn = document.getElementById('kwSpeakBtn');
  btn.onclick = () => speakText(item.zh + '。' + item.exZh, item.meaningVi + '. ' + item.exVi);

  // Định vị theo viewport vì .kw-popover là position: fixed
  const rect = targetEl.getBoundingClientRect();
  let left = rect.left;
  let top = rect.bottom + 8;

  if (left + 310 > window.innerWidth) {
    left = window.innerWidth - 316;
  }
  if (left < 10) left = 10;

  if (top + 190 > window.innerHeight && rect.top > 200) {
    top = rect.top - 180;
  }
  if (top < 72) top = 72;

  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
  pop.classList.add('open');
}

function closeKwPopover() {
  const pop = document.getElementById('kwPopover');
  if (pop) pop.classList.remove('open');
}

document.addEventListener('click', (e) => {
  const pop = document.getElementById('kwPopover');
  if (pop && !pop.contains(e.target) && !e.target.classList.contains('kw')) {
    pop.classList.remove('open');
  }
});

// ==================== 11. HỘP THOẠI CHI TIẾT (MODAL DIALOGUE) ====================
function openDetailModal(key) {
  const data = detailModalData[key];
  if (!data) return;
  const modal = document.getElementById('detailModal');
  document.getElementById('modalTitle').textContent = (currentLang === 'zh') ? data.titleZh : data.titleVi;
  document.getElementById('modalBody').innerHTML = (currentLang === 'zh') ? data.contentZh : data.contentVi;
  modal.classList.add('open');
}

function closeDetailModal() {
  const modal = document.getElementById('detailModal');
  if (modal) modal.classList.remove('open');
}

// ==================== 12. PHẦN 07: TỪ VỰNG (30 TỪ) & FLASHCARD 3D ====================
let currentCategory = 'all';
let currentFlashcardIndex = 0;
let learnedVocabIds = (() => {
  try {
    return JSON.parse(localStorage.getItem('learned_tet_vocab') || '[]');
  } catch (e) {
    return [];
  }
})();

function getCategories() {
  return [
    { key: 'all', zh: `全部词汇 (${vocabData.length})`, vi: `Tất cả (${vocabData.length})` },
    { key: 'custom', zh: '传统习俗', vi: 'Phong tục' },
    { key: 'food', zh: '节庆美食', vi: 'Ẩm thực' },
    { key: 'flower', zh: '年花装饰', vi: 'Hoa Tết' },
    { key: 'greetings', zh: '吉祥祝语', vi: 'Lời chúc' }
  ];
}

function renderVocabFilters() {
  const wrap = document.getElementById('vocabCatFilters');
  if (!wrap) return;
  const cats = getCategories();
  wrap.innerHTML = cats.map(c => `
    <button type="button" class="filter-btn ${currentCategory === c.key ? 'active' : ''}" onclick="setVocabCat('${c.key}')">
      ${currentLang === 'zh' ? c.zh : c.vi}
    </button>
  `).join('');
}

function setVocabCat(cat) {
  currentCategory = cat;
  renderVocabFilters();
  renderVocab();
  currentFlashcardIndex = 0;
  updateFlashcardUI();
}

function getFilteredVocab() {
  const searchInput = document.getElementById('vocabSearch');
  const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
  return vocabData.filter(v => {
    const matchCat = (currentCategory === 'all' || v.cat === currentCategory);
    const matchSearch = !q || (
      v.zh.toLowerCase().includes(q) ||
      v.py.toLowerCase().includes(q) ||
      v.meaningZh.toLowerCase().includes(q) ||
      v.meaningVi.toLowerCase().includes(q)
    );
    return matchCat && matchSearch;
  });
}

function speakVocabItem(id, sentenceMode) {
  const item = vocabData.find(v => v.id === id);
  if (!item) return;
  if (sentenceMode) {
    speakText(item.exZh, item.exVi);
  } else {
    speakText(item.zh, item.meaningVi);
  }
}

function renderVocab() {
  const tbody = document.getElementById('vocabTbody');
  const thead = document.getElementById('vocabThead');
  const mobileList = document.getElementById('vocabMobileList');
  if (!tbody || !thead) return;

  if (currentLang === 'zh') {
    thead.innerHTML = `
      <th>中文词语</th>
      <th>汉语拼音</th>
      <th>文化释义</th>
      <th>实用例句与发音</th>
      <th>学习状态</th>
    `;
  } else {
    thead.innerHTML = `
      <th>Từ vựng tiếng Trung</th>
      <th>Pinyin</th>
      <th>Ý nghĩa văn hóa</th>
      <th>Ví dụ &amp; Phát âm</th>
      <th>Trạng thái học</th>
    `;
  }

  const list = getFilteredVocab();

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:24px">${currentLang === 'zh' ? '没有找到相关词汇' : 'Không tìm thấy từ vựng phù hợp'}</td></tr>`;
  } else {
    tbody.innerHTML = list.map(item => {
      const isLearned = learnedVocabIds.includes(item.id);
      return `
        <tr class="${isLearned ? 'learned-row' : ''}">
          <td>
            <b>${item.zh}</b>
            <button type="button" class="tts-btn" onclick="speakVocabItem(${item.id}, false)" title="发音">🔊</button>
          </td>
          <td style="color:var(--red);font-weight:600">${item.py}</td>
          <td>${currentLang === 'zh' ? item.meaningZh : item.meaningVi}</td>
          <td>
            <div class="vocab-ex">${currentLang === 'zh' ? item.exZh : item.exVi}</div>
            <button type="button" class="tts-btn" style="margin-top:4px;margin-left:0" onclick="speakVocabItem(${item.id}, true)">🔊 ${currentLang === 'zh' ? '听例句' : 'Nghe ví dụ'}</button>
          </td>
          <td>
            <button type="button" class="check-learned ${isLearned ? 'done' : ''}" onclick="toggleLearned(${item.id})">
              ${isLearned ? (currentLang === 'zh' ? '✓ 已掌握' : '✓ Đã thuộc') : (currentLang === 'zh' ? '+ 标为掌握' : '+ Đánh dấu')}
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  if (mobileList) {
    if (list.length === 0) {
      mobileList.innerHTML = `<div style="text-align:center;padding:24px;color:var(--muted)">${currentLang === 'zh' ? '没有找到相关词汇' : 'Không tìm thấy từ vựng phù hợp'}</div>`;
    } else {
      mobileList.innerHTML = list.map(item => {
        const isLearned = learnedVocabIds.includes(item.id);
        return `
          <div class="vocab-mobile-card ${isLearned ? 'learned' : ''}">
            <div class="vm-top">
              <div class="vm-word-group">
                <span class="vm-word">${item.zh}</span>
                <span class="vm-py">${item.py}</span>
                <button type="button" class="tts-btn" onclick="speakVocabItem(${item.id}, false)" title="发音">🔊</button>
              </div>
              <button type="button" class="check-learned ${isLearned ? 'done' : ''}" onclick="toggleLearned(${item.id})">
                ${isLearned ? (currentLang === 'zh' ? '✓ 已掌握' : '✓ Đã thuộc') : (currentLang === 'zh' ? '+ 掌握' : '+ Học')}
              </button>
            </div>
            <div class="vm-meaning">
              <b>${currentLang === 'zh' ? '文化释义：' : 'Giải nghĩa:'}</b>
              ${currentLang === 'zh' ? item.meaningZh : item.meaningVi}
            </div>
            <div class="vm-example">
              <div class="vm-ex-text">${currentLang === 'zh' ? item.exZh : item.exVi}</div>
              <button type="button" class="tts-btn" onclick="speakVocabItem(${item.id}, true)">🔊 ${currentLang === 'zh' ? '听例句' : 'Nghe'}</button>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  const statEl = document.getElementById('masteryStat');
  if (statEl) {
    statEl.textContent = (currentLang === 'zh')
      ? `已掌握：${learnedVocabIds.length} / ${vocabData.length}`
      : `Đã thuộc: ${learnedVocabIds.length} / ${vocabData.length}`;
  }
}

function toggleLearned(id) {
  if (learnedVocabIds.includes(id)) {
    learnedVocabIds = learnedVocabIds.filter(x => x !== id);
  } else {
    learnedVocabIds.push(id);
  }
  try {
    localStorage.setItem('learned_tet_vocab', JSON.stringify(learnedVocabIds));
  } catch (e) {}
  renderVocab();
  updateFlashcardUI();
}

function switchVocabView(mode) {
  const tableWrap = document.getElementById('vocabTableWrap');
  const cardPanel = document.getElementById('flashcardPanel');
  const btnTable = document.getElementById('viewTableBtn');
  const btnCard = document.getElementById('viewCardBtn');

  if (mode === 'table') {
    tableWrap.style.display = 'block';
    cardPanel.classList.remove('active');
    btnTable.classList.add('active');
    btnCard.classList.remove('active');
  } else {
    tableWrap.style.display = 'none';
    cardPanel.classList.add('active');
    btnTable.classList.remove('active');
    btnCard.classList.add('active');
    updateFlashcardUI();
  }
}

function updateFlashcardUI() {
  const list = getFilteredVocab();
  if (list.length === 0) return;
  if (currentFlashcardIndex >= list.length) currentFlashcardIndex = 0;

  const item = list[currentFlashcardIndex];
  const card = document.getElementById('fcCard');
  if (card) card.classList.remove('flipped');

  document.getElementById('fcCat').textContent = (currentLang === 'zh') ? item.catZh : item.catVi;
  document.getElementById('fcWord').textContent = item.zh;
  document.getElementById('fcPy').textContent = item.py;
  document.getElementById('fcMeaning').textContent = (currentLang === 'zh') ? item.meaningZh : item.meaningVi;
  document.getElementById('fcSentence').textContent = (currentLang === 'zh') ? item.exZh : item.exVi;
  document.getElementById('fcIndex').textContent = `${currentFlashcardIndex + 1} / ${list.length}`;

  const isLearned = learnedVocabIds.includes(item.id);
  const markBtn = document.getElementById('fcMarkBtn');
  if (markBtn) {
    markBtn.classList.toggle('active', isLearned);
    markBtn.textContent = isLearned
      ? (currentLang === 'zh' ? '✓ 已掌握' : '✓ Đã thuộc')
      : (currentLang === 'zh' ? '+ 标记掌握' : '+ Đánh dấu');
  }
}

function flipFlashcard() {
  const card = document.getElementById('fcCard');
  if (card) card.classList.toggle('flipped');
}

function moveFlashcard(step) {
  const list = getFilteredVocab();
  if (list.length === 0) return;
  currentFlashcardIndex = (currentFlashcardIndex + step + list.length) % list.length;
  updateFlashcardUI();
}

function shuffleFlashcards() {
  const list = getFilteredVocab();
  if (list.length <= 1) return;
  let next = currentFlashcardIndex;
  while (next === currentFlashcardIndex) {
    next = Math.floor(Math.random() * list.length);
  }
  currentFlashcardIndex = next;
  updateFlashcardUI();
}

function speakCurrentCard(sentenceMode) {
  const list = getFilteredVocab();
  if (list.length === 0) return;
  const item = list[currentFlashcardIndex];
  speakVocabItem(item.id, sentenceMode);
}

function toggleCurrentCardLearned() {
  const list = getFilteredVocab();
  if (list.length === 0) return;
  toggleLearned(list[currentFlashcardIndex].id);
}

// ==================== 13. RÚT LÌ XÌ MAY MẮN ====================
let currentHongbaoIndex = 0;

function updateHongbaoUI() {
  const gift = hongbaoGifts[currentHongbaoIndex];
  if (!gift) return;
  const target = document.getElementById('hbTarget');
  if (!target) return;
  target.textContent = (currentLang === 'zh') ? gift.targetZh : gift.targetVi;
  document.getElementById('hbIdiom').textContent = (currentLang === 'zh') ? gift.idiomZh : gift.idiomVi;
  document.getElementById('hbPy').textContent = gift.py;
  document.getElementById('hbMeaning').textContent = (currentLang === 'zh') ? gift.meaningZh : gift.meaningVi;
  document.getElementById('hbGreet').textContent = (currentLang === 'zh')
    ? ('实用拜年句：' + gift.greetZh)
    : ('Mẫu câu chúc Tết: ' + gift.greetVi);
}

function drawHongbao() {
  const env = document.getElementById('hbEnvelope');
  if (env) {
    env.classList.remove('shaking');
    void env.offsetWidth;
    env.classList.add('shaking');
  }
  let next = Math.floor(Math.random() * hongbaoGifts.length);
  if (next === currentHongbaoIndex) {
    next = (next + 1) % hongbaoGifts.length;
  }
  currentHongbaoIndex = next;
  updateHongbaoUI();
  speakHongbao();
}

function speakHongbao() {
  const gift = hongbaoGifts[currentHongbaoIndex];
  speakText(gift.idiomZh + '。' + gift.greetZh, gift.idiomVi + '. ' + gift.greetVi);
}

function copyHongbao() {
  const gift = hongbaoGifts[currentHongbaoIndex];
  const text = (currentLang === 'zh')
    ? `${gift.idiomZh} (${gift.py}) - ${gift.greetZh}`
    : `${gift.idiomVi} - ${gift.greetVi}`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById('hbCopyBtn');
      const oldText = btn.textContent;
      btn.textContent = (currentLang === 'zh') ? '✓ 已复制！' : '✓ Đã sao chép!';
      setTimeout(() => { btn.textContent = oldText; }, 1800);
    });
  }
}

// ==================== 14. BÀI KIỂM TRA TRẮC NGHIỆM (10 CÂU) ====================
function renderBasicQuiz() {
  const container = document.getElementById('basicQuizQuestions');
  if (!container) return;

  container.innerHTML = quizQuestions.map(q => {
    const qText = (currentLang === 'zh') ? q.qZh : q.qVi;
    const opts = (currentLang === 'zh') ? q.optsZh : q.optsVi;
    return `
      <div class="question-block" id="block_${q.id}">
        <div class="question">${qText}</div>
        ${opts.map(opt => `
          <label class="option" id="opt_${q.id}_${opt.v}">
            <input type="radio" name="${q.id}" value="${opt.v}">
            ${opt.t}
          </label>
        `).join('')}
        <div class="q-explain" id="exp_${q.id}">
          ${currentLang === 'zh' ? q.expZh : q.expVi}
        </div>
      </div>
    `;
  }).join('');
}

function gradeBasic() {
  let score = 0;
  let answered = 0;
  const total = quizQuestions.length;

  quizQuestions.forEach(q => {
    const selected = document.querySelector(`input[name="${q.id}"]:checked`);
    const expEl = document.getElementById(`exp_${q.id}`);

    document.querySelectorAll(`label[id^="opt_${q.id}_"]`).forEach(l => {
      l.classList.remove('correct-opt', 'wrong-opt');
    });

    if (selected) {
      answered++;
      if (selected.value === q.correct) {
        score++;
        document.getElementById(`opt_${q.id}_${selected.value}`).classList.add('correct-opt');
      } else {
        document.getElementById(`opt_${q.id}_${selected.value}`).classList.add('wrong-opt');
        document.getElementById(`opt_${q.id}_${q.correct}`).classList.add('correct-opt');
      }
      if (expEl) expEl.classList.add('visible');
    }
  });

  const out = document.getElementById('basic-result');
  if (answered < total) {
    out.textContent = (currentLang === 'zh')
      ? `你已回答 ${answered}/${total} 题，请完成所有题目后再提交。`
      : `Bạn đã trả lời ${answered}/${total} câu, vui lòng hoàn thành tất cả các câu trước khi nộp bài.`;
    out.style.color = 'var(--red)';
    return;
  }

  const passLine = Math.ceil(total * 0.75);
  out.style.color = 'var(--green)';
  if (currentLang === 'zh') {
    out.textContent = `测验成绩：${score} / ${total} 分！${score === total ? '太棒了！全部回答正确，你已经熟练掌握了越南春节及越中对比文化！' : score >= passLine ? '表现优异！继续复习错题，巩固文化知识！' : '再接再厉，建议重读各章节后再挑战一次！'}`;
  } else {
    out.textContent = `Kết quả: ${score} / ${total} điểm! ${score === total ? 'Xuất sắc! Bạn đã trả lời chính xác tất cả các câu hỏi văn hóa Tết & so sánh Việt - Trung!' : score >= passLine ? 'Làm bài rất tốt! Hãy xem lại các câu giải thích để nhớ lâu hơn.' : 'Hãy đọc lại nội dung các phần và thử làm lại nhé!'}`;
  }
}

function resetBasic() {
  document.querySelectorAll('#basicQuiz input[type="radio"]').forEach(i => { i.checked = false; });
  document.querySelectorAll('.q-explain').forEach(e => e.classList.remove('visible'));
  document.querySelectorAll('.option').forEach(o => o.classList.remove('correct-opt', 'wrong-opt'));
  const out = document.getElementById('basic-result');
  if (out) out.textContent = '';
}

// ==================== 15. TRUNG TÂM LUYỆN TẬP TỔNG HỢP (PHẦN 08) ====================
function renderPractice() {
  const grid = document.getElementById('practiceGrid');
  if (!grid) return;

  const card1 = `
    <div class="practice-card">
      <h3>${currentLang === 'zh' ? '练习一：文化词汇选词填空' : 'Bài 1: Điền từ vào chỗ trống'}</h3>
      <p>${currentLang === 'zh' ? '从下拉菜单中选出最恰当的节日专有表达。' : 'Chọn từ ngữ phù hợp nhất để hoàn thành câu.'}</p>
      ${practiceData.fill.map((item, idx) => `
        <div class="practice-q">
          ${currentLang === 'zh' ? item.qZh : item.qVi}<br>
          <select id="p_fill_${idx}">
            <option value="">${currentLang === 'zh' ? '-- 请选择词语 --' : '-- Chọn đáp án --'}</option>
            ${item.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
          </select>
          <span class="field-hint" id="hint_fill_${idx}"></span>
        </div>
      `).join('')}
    </div>
  `;

  const card2 = `
    <div class="practice-card">
      <h3>${currentLang === 'zh' ? '练习二：民俗常识判断正误' : 'Bài 2: Phán đoán Đúng / Sai'}</h3>
      <p>${currentLang === 'zh' ? '判断下列说法是否符合越南及越中春节文化常识。' : 'Xác định các nhận định sau là Đúng hay Sai.'}</p>
      ${practiceData.tf.map((item, idx) => `
        <div class="practice-q">
          ${currentLang === 'zh' ? item.qZh : item.qVi}<br>
          <select id="p_tf_${idx}">
            <option value="">${currentLang === 'zh' ? '-- 请判断 --' : '-- Chọn Đúng/Sai --'}</option>
            ${(currentLang === 'zh' ? item.optionsZh : item.optionsVi).map(opt => `<option value="${opt}">${opt}</option>`).join('')}
          </select>
          <span class="field-hint" id="hint_tf_${idx}"></span>
        </div>
      `).join('')}
    </div>
  `;

  const card3 = `
    <div class="practice-card">
      <h3>${currentLang === 'zh' ? '练习三：重点词汇释义配对' : 'Bài 3: Ghép nghĩa từ vựng'}</h3>
      <p>${currentLang === 'zh' ? '为中文核心词汇选择最贴切的文化含义阐释。' : 'Chọn lời giải thích tiếng Việt chuẩn xác nhất cho từ vựng.'}</p>
      ${practiceData.match.map((item, idx) => `
        <div class="practice-q">
          ${currentLang === 'zh' ? item.qZh : item.qVi}<br>
          <select id="p_match_${idx}">
            <option value="">${currentLang === 'zh' ? '-- 请选择释义 --' : '-- Chọn giải nghĩa --'}</option>
            ${(currentLang === 'zh' ? item.optionsZh : item.optionsVi).map(opt => `<option value="${opt}">${opt}</option>`).join('')}
          </select>
          <span class="field-hint" id="hint_match_${idx}"></span>
        </div>
      `).join('')}
    </div>
  `;

  const card4 = `
    <div class="practice-card">
      <h3>${currentLang === 'zh' ? '练习四：文化语境句子理解' : 'Bài 4: Đọc hiểu ngữ cảnh'}</h3>
      <p>${currentLang === 'zh' ? '阅读文化例句，选择最恰当的含义阐释。' : 'Đọc câu văn tiếng Trung và chọn lời diễn giải chính xác nhất.'}</p>
      ${practiceData.reading.map((item, idx) => `
        <div class="practice-q">
          ${currentLang === 'zh' ? item.qZh : item.qVi}<br>
          <select id="p_reading_${idx}">
            <option value="">${currentLang === 'zh' ? '-- 请选择解释 --' : '-- Chọn diễn giải --'}</option>
            ${(currentLang === 'zh' ? item.optionsZh : item.optionsVi).map(opt => `<option value="${opt}">${opt}</option>`).join('')}
          </select>
          <span class="field-hint" id="hint_reading_${idx}"></span>
        </div>
      `).join('')}
    </div>
  `;

  grid.innerHTML = card1 + card2 + card3 + card4;
}

function gradePractice() {
  let total = 0;
  let correct = 0;
  let answered = 0;

  function evaluateGroup(prefix, list, ansKey) {
    list.forEach((item, idx) => {
      total++;
      const select = document.getElementById(`${prefix}_${idx}`);
      const hint = document.getElementById(`hint_${prefix.replace('p_', '')}_${idx}`);
      const val = select ? select.value : '';

      select.classList.remove('correct-field', 'wrong-field');
      hint.textContent = '';

      if (val) {
        answered++;
        const target = item[ansKey] || item.ans;
        if (val === target) {
          correct++;
          select.classList.add('correct-field');
        } else {
          select.classList.add('wrong-field');
          hint.textContent = (currentLang === 'zh')
            ? `正确答案：${target}`
            : `Đáp án đúng: ${target}`;
        }
      }
    });
  }

  evaluateGroup('p_fill', practiceData.fill, 'ans');
  evaluateGroup('p_tf', practiceData.tf, (currentLang === 'zh') ? 'ansZh' : 'ansVi');
  evaluateGroup('p_match', practiceData.match, (currentLang === 'zh') ? 'ansZh' : 'ansVi');
  evaluateGroup('p_reading', practiceData.reading, (currentLang === 'zh') ? 'ansZh' : 'ansVi');

  const out = document.getElementById('practice-result');
  if (answered < total) {
    out.textContent = (currentLang === 'zh')
      ? `你已完成 ${answered}/${total} 题，请完成所有练习后再提交。`
      : `Bạn đã làm ${answered}/${total} câu, vui lòng hoàn thành tất cả trước khi nộp bài.`;
    out.style.color = 'var(--red)';
    return;
  }

  const percent = Math.round((correct / total) * 100);
  out.style.color = 'var(--green)';
  if (currentLang === 'zh') {
    out.textContent = `综合练习成绩：${correct} / ${total} 题正确（正确率 ${percent}%）！${percent === 100 ? '太出色了！满分通关！' : percent >= 80 ? '成绩优秀，掌握得非常扎实！' : '不错，针对标红题目复习后再做一次会更好！'}`;
  } else {
    out.textContent = `Kết quả luyện tập: Đúng ${correct} / ${total} câu (${percent}%)! ${percent === 100 ? 'Tuyệt vời! Bạn đã đạt điểm tối đa!' : percent >= 80 ? 'Kết quả rất tốt, nắm vững kiến thức trọng tâm!' : 'Hãy xem lại các đáp án được tô đỏ để hoàn thiện hơn nhé!'}`;
  }
}

function resetPractice() {
  document.querySelectorAll('#practice select').forEach(s => {
    s.value = '';
    s.classList.remove('correct-field', 'wrong-field');
  });
  document.querySelectorAll('.field-hint').forEach(h => { h.textContent = ''; });
  const out = document.getElementById('practice-result');
  if (out) out.textContent = '';
}

// ==================== 16. PHẦN 10: TRÒ CHƠI LẬT MẢNH GHÉP NÂNG CẤP (4 VÒNG - 6 Ô - ẢNH ĐỘC QUYỀN) ====================
const gameRounds = [
  {
    id: 0,
    nameZh: '越南新春舞狮（Múa lân đón Tết）',
    nameVi: 'Múa lân đón Tết (越南新春舞狮)',
    descZh: '每逢新春佳节，热闹喜庆的舞狮队伴随铿锵锣鼓走上街头拜年采青，寓意驱邪纳福、生机勃勃。',
    descVi: 'Mỗi dịp Tết đến xuân về, tiếng trống lân rộn ràng cùng điệu múa lân đặc sắc mang lại không khí tưng bừng và chúc phúc cát tường.',
    img: 'images/game-lion-dance.jpg',
    guessChoicesZh: ['越南春节水上花市', '越南新春舞狮（Múa lân）', '河内文庙新春求字', '除夕围炉煮方粽'],
    guessChoicesVi: ['Chợ hoa trên sông ngày Tết', 'Múa lân đón Tết (越南新春舞狮)', 'Xin chữ đầu năm tại Văn Miếu', 'Nồi nấu bánh chưng đêm giao thừa'],
    correctGuessIdx: 1,
    questions: [
      {
        qZh: '1. 越南春节的主要庆祝活动一般持续多长时间？',
        qVi: '1. Các hoạt động đón Tết chính tại Việt Nam thường kéo dài khoảng bao lâu?',
        optionsZh: ['仅除夕一天', '一般持续三天左右（初一至初三）', '必须持续整整一个月'],
        optionsVi: ['Chỉ duy nhất đêm giao thừa', 'Thường kéo dài khoảng 3 ngày (Mùng 1 – Mùng 3)', 'Bắt buộc kéo dài tròn 1 tháng'],
        correct: 1
      },
      {
        qZh: '2. 越南民间俗语说“初一拜父，初二拜母，初三拜……”？',
        qVi: '2. Câu tục ngữ Việt Nam nói: "Mùng 1 Tết Cha, mùng 2 Tết Mẹ, mùng 3 Tết..."?',
        optionsZh: ['拜邻里', '拜朋友', '拜老师'],
        optionsVi: ['Tết Hàng xóm', 'Tết Bạn bè', 'Tết Thầy'],
        correct: 2
      },
      {
        qZh: '3. 在越南十二生肖文化中，用哪种动物代替了中国的“兔”？',
        qVi: '3. Trong 12 con giáp Việt Nam, con vật nào thay thế cho con Thỏ của Trung Quốc?',
        optionsZh: ['猫（猫年）', '鹿（鹿年）', '羊（羊年）'],
        optionsVi: ['Con Mèo (năm Mão)', 'Con Hươu', 'Con Dê'],
        correct: 0
      },
      {
        qZh: '4. 下列哪项是中国春节极具代表性的活动，在越中对比中被重点提及？',
        qVi: '4. Hoạt động nào đặc trưng cho Tết Trung Quốc trong bảng so sánh Việt – Trung?',
        optionsZh: ['初一冲地与采春禄', '贴春联、挂红灯笼、北方吃饺子', '摆设“Cầu – Dừa – Đủ – Xoài”五果盘'],
        optionsVi: ['Tục xông đất và hái lộc', 'Dán câu đối đỏ, treo đèn lồng đỏ, miền Bắc ăn sủi cảo', 'Bày mâm ngũ quả "Cầu – Dừa – Đủ – Xoài"'],
        correct: 1
      },
      {
        qZh: '5. 越南春节传统服饰中，最受男女老幼喜爱的民族长衫叫什么？',
        qVi: '5. Quốc phục truyền thống được người Việt yêu thích mặc dịp Tết là gì?',
        optionsZh: ['和服', '韩服', '奥黛（Áo dài）'],
        optionsVi: ['Kimono', 'Hanbok', 'Áo dài truyền thống'],
        correct: 2
      },
      {
        qZh: '6. 越南语活动 “Du xuân / đi chơi Tết” 对应的中文表达是？',
        qVi: '6. Hoạt động "Du xuân / đi chơi Tết" tương ứng với cụm từ tiếng Trung nào?',
        optionsZh: ['踏青 / 春节出游', '打扫屋子迎新年', '包方粽 / 包圆筒粽'],
        optionsVi: ['踏青 / 春节出游', '打扫屋子迎新年', '包方粽 / 包圆筒粽'],
        correct: 0
      }
    ]
  },
  {
    id: 1,
    nameZh: '腊月廿三放生红鲤鱼祭灶神（Thả cá chép tiễn Ông Táo）',
    nameVi: 'Thả cá chép đỏ tiễn Ông Công Ông Táo (23 tháng Chạp)',
    descZh: '农历腊月二十三，越南家家户户祭拜灶神并将鲜红鲤鱼放归江河湖泊，恭送灶君骑鲤升天禀报平安。',
    descVi: 'Ngày 23 tháng Chạp, người Việt làm lễ cúng và thả cá chép đỏ xuống ao hồ, sông ngòi tiễn Táo quân về trời cầu chúc bình an.',
    img: 'images/game-carp-release.jpg',
    guessChoicesZh: ['新春逛年货花市', '大年初一冲地迎首客', '腊月廿三放生红鲤鱼祭灶神', '越南南方五果盘'],
    guessChoicesVi: ['Đi chợ hoa Tết cuối năm', 'Tục xông đất sáng mùng 1', 'Thả cá chép đỏ tiễn Ông Công Ông Táo', 'Bày mâm ngũ quả miền Nam'],
    correctGuessIdx: 2,
    questions: [
      {
        qZh: '1. 越南家庭通常在农历哪一天举行“祭灶神”仪式？',
        qVi: '1. Lễ cúng Ông Công Ông Táo ở Việt Nam diễn ra vào ngày nào âm lịch?',
        optionsZh: ['腊月十五', '腊月二十三', '正月初五'],
        optionsVi: ['Rằm tháng Chạp', 'Ngày 23 tháng Chạp', 'Mùng 5 tháng Giêng'],
        correct: 1
      },
      {
        qZh: '2. 越南春节十四道传统年菜中，“Xôi gấc” 的中文菜名是？',
        qVi: '2. Trong thực đơn 14 món Tết, "Xôi gấc" dịch sang tiếng Trung là gì?',
        optionsZh: ['木鳖果糯米饭', '越南扎肉', '整只白切鸡'],
        optionsVi: ['木鳖果糯米饭 (Xôi gấc)', '越南扎肉 (Giò lụa)', '整只白切鸡 (Gà luộc)'],
        correct: 0
      },
      {
        qZh: '3. 越南南方传统年菜 “Thịt kho tàu (thịt kho hột vịt)” 对应的中文名是？',
        qVi: '3. Món "Thịt kho tàu (thịt kho hột vịt)" tương ứng với tên tiếng Trung nào?',
        optionsZh: ['猪头肉冻', '越南炸春卷', '红烧肉炖鸭蛋'],
        optionsVi: ['猪头肉冻', '越南炸春卷', '红烧肉炖鸭蛋'],
        correct: 2
      },
      {
        qZh: '4. 越南人在大年初一至初三的传统禁忌之一是？',
        qVi: '4. Một trong những điều kiêng kỵ dân gian ngày mùng 1 Tết Việt là gì?',
        optionsZh: ['不轻易向门外扫地倒垃圾，以免扫走财气', '不能穿红色或黄色的新衣服', '不能向长辈说吉祥祝福语'],
        optionsVi: ['Kiêng quét rác hất ra khỏi cửa vì sợ mất tài lộc', 'Không được mặc quần áo mới màu đỏ hoặc vàng', 'Không được chúc Tết người lớn tuổi'],
        correct: 0
      },
      {
        qZh: '5. 越南活动 “Đi chùa đầu năm / xin lộc” 的中文表达是？',
        qVi: '5. Hoạt động "Đi chùa đầu năm / xin lộc" dịch sang tiếng Trung là?',
        optionsZh: ['逛年货花市', '新春去寺庙祈福 / 求签', '准备团圆宴'],
        optionsVi: ['逛年货花市', '新春去寺庙祈福 / 求签', '准备团圆宴'],
        correct: 1
      },
      {
        qZh: '6. 中国春节常见的传统花卉中，不包含下列哪一组？',
        qVi: '6. Nhóm hoa nào KHÔNG phải là hoa Tết đặc trưng của Trung Quốc được nêu trong bài?',
        optionsZh: ['梅花、水仙花、桃花', '金桔与蝴蝶兰', '仙人掌与蒲公英'],
        optionsVi: ['Hoa mai (mận), thủy tiên, hoa đào', 'Quất cảnh và lan hồ điệp', 'Cây xương rồng và bồ công anh'],
        correct: 2
      }
    ]
  },
  {
    id: 2,
    nameZh: '越南新春金桔树盆栽（Cây quất cảnh ngày Tết）',
    nameVi: 'Cây quất / tắc cảnh ngày Tết (新春金桔树)',
    descZh: '硕果累累、绿叶繁茂的金桔树盆栽挂上喜庆红封与流苏，象征新的一年财源广进、丰收兴旺与多子多福。',
    descVi: 'Chậu quất cảnh xanh tươi trĩu quả vàng cam treo phong bao lì xì đỏ tượng trưng cho tài lộc dồi dào, sung túc và may mắn.',
    img: 'images/game-kumquat-tree.jpg',
    guessChoicesZh: ['越南新春金桔树盆栽', '越南南方五瓣黄梅花', '胡志明市阮惠花街', '春节蜜饯茶点果盘'],
    guessChoicesVi: ['Cây quất cảnh ngày Tết (新春金桔树)', 'Cây hoa mai vàng 5 cánh', 'Đường hoa Nguyễn Huệ TP.HCM', 'Khay mứt Tết đãi khách'],
    correctGuessIdx: 0,
    questions: [
      {
        qZh: '1. 越南北方春节最具代表性的两种报春花木是？',
        qVi: '1. Hai loại hoa/cây cảnh đặc trưng nhất ngày Tết miền Bắc Việt Nam là?',
        optionsZh: ['桃花与金桔树', '向日葵与薰衣草', '莲花与枫树'],
        optionsVi: ['Hoa đào và cây quất cảnh', 'Hoa hướng dương và oải hương', 'Hoa sen và cây phong'],
        correct: 0
      },
      {
        qZh: '2. 越南南方家庭摆设五果盘常取越语谐音“Cầu – Dừa – Đủ – Xoài”，不包含哪种水果？',
        qVi: '2. Mâm ngũ quả miền Nam "Cầu – Dừa – Đủ – Xoài" KHÔNG bao gồm loại quả nào?',
        optionsZh: ['番荔枝与椰子', '青香蕉（Chuối）', '木瓜与芒果'],
        optionsVi: ['Mãng cầu và Dừa', 'Chuối xanh', 'Đu đủ và Xoài'],
        correct: 1
      },
      {
        qZh: '3. 越南春节待客茶几上的 “Hạt dưa” 和 “Hạt hướng dương” 分别是？',
        qVi: '3. Hai loại hạt đãi khách "Hạt dưa" và "Hạt hướng dương" tiếng Trung là gì?',
        optionsZh: ['核桃与开心果', '花生与腰果', '西瓜子与葵花籽'],
        optionsVi: ['Hạt óc chó & hạt dẻ cười', 'Lạc & hạt điều', '西瓜子 (Hạt dưa) & 葵花籽 (Hạt hướng dương)'],
        correct: 2
      },
      {
        qZh: '4. 越式凉菜 “Giò thủ (giò xào)” 的中文菜名是？',
        qVi: '4. Món "Giò thủ (giò xào)" được dịch sang tiếng Trung là gì?',
        optionsZh: ['肉酿苦瓜汤', '猪头肉冻', '腌大葱'],
        optionsVi: ['肉酿苦瓜汤', '猪头肉冻', '腌大葱'],
        correct: 1
      },
      {
        qZh: '5. 关于越南与中国的春节红包习俗，下列哪项说法更准确？',
        qVi: '5. Nhận định nào chính xác về phong tục lì xì ngày Tết?',
        optionsZh: ['红包主要承载健康平安、好运与学业进步的美好祝愿', '红包只能装硬币不能装纸币', '只有朋友之间发红包，长辈不给晚辈发'],
        optionsVi: ['Phong bao lì xì gửi gắm lời chúc sức khỏe, bình an, may mắn và học giỏi', 'Bao lì xì chỉ được đựng tiền xu', 'Chỉ bạn bè mới lì xì nhau, người lớn không mừng tuổi trẻ nhỏ'],
        correct: 0
      },
      {
        qZh: '6. 越南中部（如顺化地区）春节饮食的典型风味特点是？',
        qVi: '6. Đặc trưng ẩm thực Tết miền Trung (như xứ Huế) là gì?',
        optionsZh: ['只吃冰凉甜点，不吃咸菜', '全部改吃西式快餐', '咸鲜精致、注重耐存，常见圆筒粽、鱼露浸猪肉与什锦腌菜'],
        optionsVi: ['Chỉ ăn đồ ngọt lạnh', 'Chuyển hoàn toàn sang đồ ăn nhanh phương Tây', 'Đậm đà tinh tế, giữ được lâu với bánh tét, thịt ngâm nước mắm, dưa món'],
        correct: 2
      }
    ]
  },
  {
    id: 3,
    nameZh: '除夕围炉煮方粽（Nồi nấu bánh chưng đêm giao thừa）',
    nameVi: 'Nồi nấu bánh chưng đêm giao thừa (除夕围炉煮方粽)',
    descZh: '除夕夜幕降临，越南家庭在庭院柴火炉旁彻夜守候大铁锅慢煮翠绿方粽，烟火袅袅、欢声笑语，是越南人最温暖的年味记忆。',
    descVi: 'Đêm cuối năm bên ánh lửa bập bùng canh nồi bánh chưng xanh nghi ngút khói giữa sân nhà là ký ức đoàn viên ấm áp nhất của Tết Việt.',
    img: 'images/game-banh-chung-pot.jpg',
    guessChoicesZh: ['大年初一寺庙烧香祈福', '越南南方红烧肉炖鸭蛋', '除夕跨年广场看烟花', '除夕围炉煮方粽（Nồi bánh chưng）'],
    guessChoicesVi: ['Đi lễ chùa cầu an sáng mùng 1', 'Nồi thịt kho tàu nước dừa miền Nam', 'Xem pháo hoa đêm giao thừa', 'Nồi nấu bánh chưng đêm giao thừa (除夕围炉煮方粽)'],
    correctGuessIdx: 3,
    questions: [
      {
        qZh: '1. 越南北方传统方粽（Bánh chưng）通常使用哪种翠绿植物叶包裹？',
        qVi: '1. Bánh chưng vuông truyền thống miền Bắc thường được gói bằng loại lá nào?',
        optionsZh: ['荷叶', '柊叶（Lá dong）', '松针叶'],
        optionsVi: ['Lá sen', 'Lá dong (柊叶)', 'Lá thông'],
        correct: 1
      },
      {
        qZh: '2. 越南传统方粽呈四方形，在文化传说中象征着什么？',
        qVi: '2. Hình vuông của chiếc bánh chưng tượng trưng cho điều gì?',
        optionsZh: ['广袤大地与对祖先养育之恩的感念', '高耸雪山与海洋', '现代高楼大厦'],
        optionsVi: ['Đất Mẹ bao la và lòng biết ơn tổ tiên', 'Núi tuyết và đại dương', 'Những tòa nhà cao tầng hiện đại'],
        correct: 0
      },
      {
        qZh: '3. 越南语 “Dưa hành muối” 与 “Củ kiệu muối” 对应的中文分别是？',
        qVi: '3. "Dưa hành muối" và "Củ kiệu muối" trong tiếng Trung lần lượt là?',
        optionsZh: ['炸春卷与白切鸡', '腌大葱与腌藠头', '方粽与圆筒粽'],
        optionsVi: ['炸春卷 và 白切鸡', '腌大葱 và 腌藠头', '方粽 và 圆筒粽'],
        correct: 1
      },
      {
        qZh: '4. 越南活动 “Cúng gia tiên / cúng tất niên” 对应的中文表达是？',
        qVi: '4. Cụm từ "Cúng gia tiên / cúng tất niên" dịch sang tiếng Trung là?',
        optionsZh: ['跨年 / 看烟花', '踏青 / 春节出游', '祭祖 / 祭除夕'],
        optionsVi: ['跨年 / 看烟花', '踏青 / 春节出游', '祭祖 / 祭除夕'],
        correct: 2
      },
      {
        qZh: '5. 当代越南年轻人庆祝春节的新风尚包括哪些？',
        qVi: '5. Đâu là nét mới trong cách đón Tết của giới trẻ Việt Nam hiện đại?',
        optionsZh: ['社交媒体祝福、电子红包、穿奥黛打卡花街与短途家庭春游', '彻底取消返乡团圆与除夕年夜饭', '只在夏天庆祝春节'],
        optionsVi: ['Chúc Tết qua mạng xã hội, lì xì điện tử, mặc áo dài chụp ảnh đường hoa và du lịch ngắn ngày', 'Bỏ hẳn việc về quê sum họp và bữa cơm tất niên', 'Chỉ đón Tết vào mùa hè'],
        correct: 0
      },
      {
        qZh: '6. 中国春节与越南春节在核心意义上的最大共同点是？',
        qVi: '6. Điểm tương đồng cốt lõi nhất về ý nghĩa giữa Tết Trung Quốc và Tết Việt Nam là gì?',
        optionsZh: ['都只为商家促销举办', '都象征家庭团圆、辞旧迎新与对新一年美好生活的期盼', '都完全不讲究家庭聚餐'],
        optionsVi: ['Chỉ mang mục đích khuyến mãi thương mại', 'Đều tượng trưng cho đoàn tụ gia đình, tiễn năm cũ đón năm mới và ước vọng tốt đẹp', 'Đều không có bữa cơm sum họp gia đình'],
        correct: 1
      }
    ]
  }
];

const GAME_TILE_COUNT = 6;
let currentGameRound = 0;
let revealedTiles = [false, false, false, false, false, false];
let gameRoundSolved = false;
let gameLastStars = 0;

// Tải trước ảnh vào bộ nhớ đệm (không gắn vào DOM cho tới khi mở ô đầu tiên!)
function preloadGameImages() {
  gameRounds.forEach(r => {
    const pre = new Image();
    pre.src = r.img;
  });
}

function playSuccessChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
      gain.gain.setValueAtTime(0.22, ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.3);
      osc.start(ctx.currentTime + i * 0.08);
      osc.stop(ctx.currentTime + i * 0.08 + 0.35);
    });
  } catch (e) {}
}

function initGame() {
  preloadGameImages();
  switchGameRound(0);
}

// Đảm bảo chỉ gán src và hiện ảnh ngay lúc mở ô đầu tiên hoặc mở đáp án
function ensureSecretImageReady() {
  const img = document.getElementById('gameSecretImg');
  const round = gameRounds[currentGameRound];
  if (!img || !round) return;
  if (img.getAttribute('data-loaded-round') !== String(currentGameRound)) {
    img.src = round.img;
    img.alt = (currentLang === 'zh') ? round.nameZh : round.nameVi;
    img.setAttribute('data-loaded-round', String(currentGameRound));
  }
  img.classList.remove('is-hidden');
}

function updateGameProgressPill() {
  const pill = document.getElementById('gameProgressPill');
  if (!pill) return;
  const count = revealedTiles.filter(Boolean).length;
  pill.textContent = (currentLang === 'zh')
    ? `已揭开：${count} / ${GAME_TILE_COUNT} 块`
    : `Đã mở: ${count} / ${GAME_TILE_COUNT} mảnh`;
}

function updateGameLanguage() {
  const totalRounds = gameRounds.length;
  const badge = document.getElementById('gameRoundBadge');
  if (badge) {
    badge.textContent = (currentLang === 'zh')
      ? `第 ${currentGameRound + 1} 关 / 共 ${totalRounds} 关`
      : `Vòng ${currentGameRound + 1} / ${totalRounds} vòng`;
  }

  for (let i = 0; i < totalRounds; i++) {
    const btn = document.getElementById(`btnRound${i}`);
    if (btn) {
      btn.textContent = (currentLang === 'zh') ? `第 ${i + 1} 关` : `Vòng ${i + 1}`;
      btn.classList.toggle('active', i === currentGameRound);
    }
  }

  updateGameProgressPill();

  const status = document.getElementById('gameStatusText');
  if (!status) return;
  const round = gameRounds[currentGameRound];
  const count = revealedTiles.filter(Boolean).length;

  if (gameRoundSolved) {
    const starText = gameLastStars > 0 ? ('⭐'.repeat(gameLastStars) + ' ') : '';
    status.innerHTML = (currentLang === 'zh')
      ? `🎉 ${starText}揭晓答案：<b>${round.nameZh}</b>！${round.descZh}`
      : `🎉 ${starText}Đáp án chính xác: <b>${round.nameVi}</b>! ${round.descVi}`;
    status.style.color = 'var(--red)';
  } else if (count === 0) {
    status.textContent = translations[currentLang]['game.prompt'];
    status.style.color = 'var(--deep)';
  } else {
    status.textContent = (currentLang === 'zh')
      ? `太棒了！已揭开 ${count} / ${GAME_TILE_COUNT} 块拼图。猜出来了吗？可点击“立即猜图”抢答！`
      : `Tuyệt vời! Đã mở ${count} / ${GAME_TILE_COUNT} mảnh ghép. Bạn đoán ra chưa? Hãy bấm "Đoán tranh ngay"!`;
    status.style.color = 'var(--green)';
  }
}

function switchGameRound(idx) {
  currentGameRound = idx;
  revealedTiles = Array(GAME_TILE_COUNT).fill(false);
  gameRoundSolved = false;
  gameLastStars = 0;

  const grid = document.getElementById('gameGrid');
  const img = document.getElementById('gameSecretImg');

  // Bước 1: Tắt animation để 6 mảnh ghép đóng kín tức thì (0ms)
  if (grid) grid.classList.add('no-anim');

  // Bước 2: Ẩn hoàn toàn và xóa src ảnh cũ để tuyệt đối không lộ ảnh mới lúc chuyển vòng
  if (img) {
    img.classList.add('is-hidden');
    img.removeAttribute('src');
    img.removeAttribute('data-loaded-round');
    img.alt = '';
  }

  // Bước 3: Khôi phục cả 6 mảnh che 100% kín mít
  for (let i = 0; i < GAME_TILE_COUNT; i++) {
    const tile = document.getElementById(`tile_${i}`);
    if (tile) tile.classList.remove('revealed');
  }

  // Bước 4: Ép reflow rồi bật lại animation cho lần lật kế tiếp
  if (grid) {
    void grid.offsetWidth;
    grid.classList.remove('no-anim');
  }

  updateGameLanguage();
}

function clickTile(tileIdx) {
  if (revealedTiles[tileIdx] || gameRoundSolved) return;
  const round = gameRounds[currentGameRound];
  const qData = round.questions[tileIdx];
  if (!qData) return;

  const modal = document.getElementById('gameModal');
  const title = document.getElementById('gameModalTitle');
  const body = document.getElementById('gameModalBody');

  const qText = (currentLang === 'zh') ? qData.qZh : qData.qVi;
  const opts = (currentLang === 'zh') ? qData.optionsZh : qData.optionsVi;

  title.textContent = (currentLang === 'zh')
    ? `第 ${tileIdx + 1} 块拼图挑战`
    : `Thử thách mảnh ghép số ${tileIdx + 1}`;

  body.innerHTML = `
    <div style="font-size:16px;font-weight:700;color:var(--deep);margin-bottom:14px">
      ${qText}
      <button type="button" class="tts-btn" onclick="speakGameQuestion(${currentGameRound}, ${tileIdx})">🔊 ${currentLang === 'zh' ? '朗读' : 'Nghe'}</button>
    </div>
    <div class="game-options-list">
      ${opts.map((opt, oIdx) => `
        <button type="button" class="game-opt-btn" onclick="answerTileQuestion(${tileIdx}, ${oIdx}, this)">
          ${String.fromCharCode(65 + oIdx)}. ${opt}
        </button>
      `).join('')}
    </div>
    <div id="gameAnswerFeedback" style="font-size:13.5px;font-weight:700;margin-top:8px"></div>
  `;

  modal.classList.add('open');
  speakGameQuestion(currentGameRound, tileIdx);
}

function speakGameQuestion(roundIdx, tileIdx) {
  const q = gameRounds[roundIdx] && gameRounds[roundIdx].questions[tileIdx];
  if (q) speakText(q.qZh, q.qVi);
}

function closeGameModal() {
  const modal = document.getElementById('gameModal');
  if (modal) modal.classList.remove('open');
}

function answerTileQuestion(tileIdx, optionIdx, btnEl) {
  const round = gameRounds[currentGameRound];
  const qData = round.questions[tileIdx];
  const fb = document.getElementById('gameAnswerFeedback');

  if (optionIdx === qData.correct) {
    if (btnEl) {
      btnEl.style.background = '#e7f5e8';
      btnEl.style.borderColor = 'var(--green)';
      btnEl.style.color = '#244b26';
    }
    fb.style.color = 'var(--green)';
    fb.textContent = (currentLang === 'zh') ? '✓ 回答正确！拼图正在揭开……' : '✓ Chính xác! Mảnh ghép đang mở ra……';
    playSuccessChime();

    // Khóa các nút để tránh bấm lặp
    document.querySelectorAll('#gameModalBody .game-opt-btn').forEach(b => { b.disabled = true; });

    setTimeout(() => {
      closeGameModal();
      revealTile(tileIdx);
    }, 650);
  } else {
    if (btnEl) {
      btnEl.style.background = '#fde8e8';
      btnEl.style.borderColor = 'var(--red)';
    }
    fb.style.color = 'var(--red)';
    fb.textContent = (currentLang === 'zh') ? '✗ 回答不太准确，再仔细思考一下哦！' : '✗ Chưa chính xác, hãy suy nghĩ thêm và chọn lại nhé!';
  }
}

function revealTile(tileIdx) {
  // Chỉ nạp và bật lớp ảnh đúng thời điểm mở ô, khi 5 ô còn lại vẫn che kín 100%
  ensureSecretImageReady();

  revealedTiles[tileIdx] = true;
  const tile = document.getElementById(`tile_${tileIdx}`);
  if (tile) tile.classList.add('revealed');

  const count = revealedTiles.filter(Boolean).length;
  updateGameProgressPill();

  if (count === GAME_TILE_COUNT) {
    revealGameAnswer(1);
  } else {
    updateGameLanguage();
  }
}

// Cho phép người chơi đoán đáp án sớm sau khi đã mở vài mảnh ghép
function openGuessModal() {
  if (gameRoundSolved) return;
  const opened = revealedTiles.filter(Boolean).length;
  const round = gameRounds[currentGameRound];
  const choices = (currentLang === 'zh') ? round.guessChoicesZh : round.guessChoicesVi;

  const modal = document.getElementById('gameModal');
  const title = document.getElementById('gameModalTitle');
  const body = document.getElementById('gameModalBody');

  title.textContent = (currentLang === 'zh')
    ? `🎯 抢答猜图（当前已揭开 ${opened}/${GAME_TILE_COUNT} 块）`
    : `🎯 Đoán tranh nhanh (Đã mở ${opened}/${GAME_TILE_COUNT} mảnh)`;

  const tip = opened === 0
    ? (currentLang === 'zh' ? '提示：你还没有揭开任何拼图哦，也可以直接凭直觉挑战，或先翻开 1–2 块获取线索！' : 'Gợi ý: Bạn chưa mở mảnh ghép nào! Có thể đoán thử hoặc quay lại mở 1–2 ô lấy manh mối trước.')
    : (currentLang === 'zh' ? '请根据已露出的拼图线索，选出这幅神秘春节画面的准确名称：' : 'Dựa vào các mảnh ghép đã mở, hãy chọn tên chính xác của bức tranh Tết bí ẩn:');

  body.innerHTML = `
    <p style="margin-top:0;color:var(--muted);font-size:14px">${tip}</p>
    <div class="game-options-list">
      ${choices.map((c, idx) => `
        <button type="button" class="game-opt-btn" onclick="submitFinalGuess(${idx}, this)">
          ${String.fromCharCode(65 + idx)}. ${c}
        </button>
      `).join('')}
    </div>
    <div id="gameAnswerFeedback" style="font-size:13.5px;font-weight:700;margin-top:8px"></div>
  `;

  modal.classList.add('open');
}

function submitFinalGuess(choiceIdx, btnEl) {
  const round = gameRounds[currentGameRound];
  const fb = document.getElementById('gameAnswerFeedback');
  const opened = revealedTiles.filter(Boolean).length;

  if (choiceIdx === round.correctGuessIdx) {
    const stars = opened <= 2 ? 3 : opened <= 4 ? 2 : 1;
    if (btnEl) {
      btnEl.style.background = '#e7f5e8';
      btnEl.style.borderColor = 'var(--green)';
      btnEl.style.color = '#244b26';
    }
    fb.style.color = 'var(--green)';
    fb.textContent = (currentLang === 'zh')
      ? `🎉 恭喜猜中！获得 ${'⭐'.repeat(stars)} 评价，正在揭晓完整画面……`
      : `🎉 Chính xác tuyệt đối! Đạt ${'⭐'.repeat(stars)}, đang mở toàn bộ bức tranh……`;
    document.querySelectorAll('#gameModalBody .game-opt-btn').forEach(b => { b.disabled = true; });
    playSuccessChime();
    setTimeout(() => {
      closeGameModal();
      revealGameAnswer(stars);
    }, 750);
  } else {
    if (btnEl) {
      btnEl.style.background = '#fde8e8';
      btnEl.style.borderColor = 'var(--red)';
    }
    fb.style.color = 'var(--red)';
    fb.textContent = (currentLang === 'zh')
      ? '✗ 还没猜对哦！再多翻开一两块拼图观察细节吧！'
      : '✗ Chưa đúng rồi! Hãy mở thêm 1–2 mảnh ghép để quan sát kỹ hơn nhé!';
  }
}

function revealGameAnswer(stars = 0) {
  ensureSecretImageReady();
  gameRoundSolved = true;
  gameLastStars = stars;

  for (let i = 0; i < GAME_TILE_COUNT; i++) {
    revealedTiles[i] = true;
    const tile = document.getElementById(`tile_${i}`);
    if (tile) tile.classList.add('revealed');
  }

  const round = gameRounds[currentGameRound];
  playSuccessChime();
  updateGameLanguage();
  speakText(round.nameZh + '。' + round.descZh, round.nameVi + '. ' + round.descVi);
}

function resetCurrentGameRound() {
  switchGameRound(currentGameRound);
}

// ==================== 17. SỰ KIỆN THANH CUỘN & MENU DI ĐỘNG ====================
function initScrollAndNav() {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  const backTop = document.getElementById('backTop');
  const progressBar = document.getElementById('scrollProgress');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = nav.classList.toggle('open');
      menuBtn.textContent = isOpen ? '✕' : '☰';
      menuBtn.setAttribute('aria-expanded', isOpen);
    });

    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menuBtn) {
        nav.classList.remove('open');
        menuBtn.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const sections = document.querySelectorAll('section[id], main#home');
  const navLinks = document.querySelectorAll('.nav a');

  window.addEventListener('scroll', () => {
    const st = window.scrollY;
    const dh = document.documentElement.scrollHeight - window.innerHeight;
    const progress = dh > 0 ? (st / dh) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';

    if (backTop) {
      backTop.classList.toggle('show', st > 400);
    }

    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      if (st >= top) currentId = sec.getAttribute('id');
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

// ==================== 18. KHỞI TẠO TOÀN BỘ KHI TRANG TẢI XONG ====================
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initScrollAndNav();
  initGame();
  setLanguage(currentLang);
});
