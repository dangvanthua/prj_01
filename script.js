/**
 * 越南春节文化之旅 | Hành trình khám phá văn hóa Tết Việt
 * script.js - Hỗ trợ song ngữ (Tiếng Trung 100% / Tiếng Việt 100%), Phát âm Web Speech API, Flashcard 3D, Lì xì, Chấm điểm bài tập.
 */

// ==================== 1. TOÀN BỘ DỮ LIỆU ĐA NGÔN NGỮ (I18N) ====================
let currentLang = (() => {
  try {
    const s = localStorage.getItem('tet_culture_lang');
    if (s === 'vi' || s === 'zh') return s;
  } catch (e) {}
  return 'zh'; // Mặc định là 'zh' (Full Tiếng Trung) nếu chưa từng chọn
})();
let speechRate = 1.0;   // 1.0 = bình thường, 0.75 = chậm

const translations = {
  zh: {
    'nav.brand': '🌸 越南春节文化之旅',
    'nav.culture': '文化专题',
    'nav.s1': '01 · 春节概况',
    'nav.s2': '02 · 节前准备',
    'nav.s3': '03 · 除夕与新年',
    'nav.s4': '04 · 传统美食',
    'nav.s5': '05 · 地区特色',
    'nav.s6': '06 · 现代春节',
    'nav.s7': '中文学习',
    'nav.s8': '练习专区',
    'nav.s9': '🎮 互动游戏',

    'bar.label': '📖 学习与语音助手：',
    'bar.pinyin': '拼音标注',
    'bar.speedNormal': '🔈 正常语速',
    'bar.speedSlow': '🐢 慢速朗读 (0.75x)',
    'bar.hongbao': '🧧 抽取新年利是',
    'bar.tip': '💡 点击文中虚线词语可查词典发音，点击各专题卡片可看文化详解与口语例句',

    'hero.eyebrow': '越南传统民俗文化专题',
    'hero.title': '越南春节文化之旅',
    'hero.desc': '从腊月祭灶到除夕团圆，从方形绿粽到南北年花，系统认识越南最隆重的传统农历新年。',
    'hero.cdTitle': '距离下一届越南农历正月初一（2027丁未年）还有',
    'hero.cta1': '开始探索　↓',
    'hero.cta2': '进入中文学习区',

    'cd.d': '天',
    'cd.h': '时',
    'cd.m': '分',
    'cd.s': '秒',

    'common.listen': '🔊 朗读',
    'common.more': '🔍 查看文化详解与口语例句 →',

    's1.kicker': '第一部分 · 春节概况',
    's1.title': '越南春节概况与文化意义',
    's1.tts': '越南农历新年是越南一年之中最隆重、最具代表性的传统节日。它源于稻作农耕文明，象征辞旧迎新，也深刻承载着家庭团圆、敬祖感恩与祈求新年平安顺遂的精神价值。',
    's1.intro': '越南农历新年是越南一年之中最隆重、最具代表性的传统节日。它源于稻作农耕文明，象征<span class="kw" data-kw="辞旧迎新">辞旧迎新</span>，也深刻承载着<span class="kw" data-kw="团圆">家庭团圆</span>、<span class="kw" data-kw="祭祖">敬祖感恩</span>与祈求新年平安顺遂的精神价值。',
    's1.introPy': 'Yuènán nónglì xīnnián shì Yuènán yì nián zhī zhōng zuì lóngzhòng de chuántǒng jiérì, chéngzàizhe jiātíng tuányuán, jìngzǔ gǎn\'ēn yǔ cí jiù yíng xīn de měihǎo yuànwàng.',
    's1.stat1b': '农历正月初一',
    's1.stat1s': '越南传统新年的第一天',
    's1.stat2b': '阖家团圆',
    's1.stat2s': '游子返乡与亲人相聚的核心时刻',
    's1.stat3b': '饮水思源',
    's1.stat3s': '祭拜祖先、感恩根源的民族传统',
    's1.h3a': '越南春节在什么时候？',
    's1.pa': '越南春节依照<span class="kw" data-kw="农历">农历</span>推算，通常落在公历一月下旬至二月中旬之间（因河内采用东七区时间，个别年份的正月初一可能与东八区相差一天）。同时，越南十二生肖中以温和灵巧的“猫”代替“兔”，设有独特的<span class="kw" data-kw="猫年">猫年</span>与水牛生肖，展现出鲜明的本土文化色彩。',
    's1.paPy': 'Yuènán Chūnjié yīzhào nónglì tuīsuàn, tōngcháng luò zài gōnglì yīyuè xiàxún zhì èryuè zhōngxún zhījiān, shí\'èr shēngxiāo zhōng yǒu dútè de māonián.',
    's1.h3b': '越南春节有哪些核心意义？',
    's1.list': '<li><b>家庭团聚：</b>无论在外工作或求学，人们都会设法返乡，与家人共享岁末团年饭。</li><li><b>敬祖感恩：</b>清扫祭坛、敬献五果盘与传统佳肴，向历代祖先表达怀念与敬意。</li><li><b>祈福迎新：</b>告别旧岁烦恼，期盼新的一年风调雨顺、身体健康、学业与事业进步。</li>',
    's1.cap': '河内文庙新春期间，民众向传统书法先生求取吉祥春字',

    's2.kicker': '第二部分 · 节前准备',
    's2.title': '越南家庭的节前准备',
    's2.tts': '从农历腊月二十三祭灶神开始，越南各地便进入热闹的迎春准备阶段。家家户户清扫庭院、擦拭祖先祭坛、逛春花市、采办年货并围炉包粽子。',
    's2.intro': '从农历腊月二十三<span class="kw" data-kw="祭灶神">祭灶神</span>开始，越南各地便进入热闹的迎春准备阶段。家家户户清扫庭院、擦拭祖先祭坛、逛春花市、采办<span class="kw" data-kw="年货">年货</span>并围炉包粽子。',
    's2.introPy': 'Cóng nónglì làyuè èrshísān jì zàoshén kāishǐ, Yuènán jiājiāhùhù dǎsǎo fángwū, guàng chūnhuāshì, bàn niánhuò bìng bāo zòngzi.',
    's2.c1tag': '腊月廿三至岁末',
    's2.c1title': '祭灶神、扫墓与包粽子',
    's2.c1desc': '腊月二十三人们供奉鲤鱼送灶君上天禀报平安，随后前往先人墓地修整祭扫，并在除夕前围坐包方粽或圆筒粽，彻夜守火慢煮。',
    's2.c2tag': '打扫与年花装饰',
    's2.c2title': '整洁家居与桃花、黄梅、金桔',
    's2.c2desc': '家家户户彻底清扫房屋与祭坛以迎祥纳福；北方家庭偏爱粉红桃花，南方家庭钟情五瓣黄梅花，许多人家还摆放硕果累累的金桔树。',
    's2.c3tag': '采办年货与祭品',
    's2.c3title': '赶春集与摆设五果盘',
    's2.c3desc': '人们到热闹的春节集市选购蜜饯糖果、新衣、茶叶与年礼，并精心挑选五种寓意吉祥的鲜果摆成“五果盘”，供奉于祖先牌位前。',

    's3.kicker': '第三部分 · 除夕与新年习俗',
    's3.title': '除夕迎新与正月初一至初三习俗',
    's3.tts': '从除夕下午的岁末团年饭到新年伊始的冲地、拜年与寺庙祈福，越南春节礼俗处处体现着孝亲敬老与崇尚和睦的传统美德。',
    's3.intro': '从除夕下午的<span class="kw" data-kw="团年饭">岁末团年饭</span>到新年伊始的<span class="kw" data-kw="冲地">冲地</span>、<span class="kw" data-kw="拜年">拜年</span>与寺庙祈福，越南春节礼俗处处体现着孝亲敬老与崇尚和睦的传统美德。',
    's3.introPy': 'Cóng chúxī xiàwǔ de suìmò tuánniánfàn dào xīnnián chōngdì, bàinián yǔ sìmiào qífú, tǐxiànzhe xiàoqīn jìnglǎo de chuántǒng měidé.',
    's3.cap': '胡志明市新春文化街景：红金装点下的年节气氛与求字祈福人群',
    's3.h3a': '除夕下午与迎新之夜',
    's3.lista': '<li><b>岁末祭祖与团年饭：</b>除夕午后或傍晚，全家人先虔诚上香恭请祖先回家过年，随后围坐共享丰盛的团年饭。</li><li><b>子时迎新祭礼：</b>新旧年交替之际，许多家庭在庭院与室内设案祈福，恭迎新岁神灵护佑家宅平安。</li><li><b>守岁与新春采禄：</b>人们观赏烟花守岁迎新，部分民众会在新年零时后采摘象征生机的新芽嫩枝，寓意“采春禄”带回好运。</li>',
    's3.h3b': '正月初一至初三传统礼俗',
    's3.listb': '<li><b>新年“冲地”迎首客：</b>越南人相信正月初一第一位踏入家门的访客会影响全家一整年的运势，因此常邀请性情温和、家庭顺遂的亲友前来贺年。</li><li><b>初一拜父、初二拜母、初三拜师：</b>越南民间流传着“初一拜父方亲族，初二拜母方亲族，初三向老师贺年”的尊师重道传统。</li><li><b>派发利是红包与祝寿：</b>长辈给孩童派发<span class="kw" data-kw="利是红包">利是红包</span>祝愿健康聪慧，成年子女也向父母祖辈敬献红包祝贺长命百岁。</li><li><b>寺庙祈福与新春开笔：</b>人们前往寺庙或佛塔上香祈求国泰民安，学子与文人则在新年吉日动笔书写，祈愿学业精进。</li>',
    's3.note': '文化提示：越南民间讲究正月初一至初三言谈和气、不轻易扫地出门（以免扫走财气），不同地区和家庭的具体仪式会因地方风俗而有所差异。',

    's4.kicker': '第四部分 · 春节传统美食',
    's4.title': '越南春节代表性美食与寓意',
    's4.tts': '越南春节饮食既讲究色香味的调和，更寄托着五谷丰登、孝敬先人与苦尽甘来的文化哲理。北方与南方家庭各有特色年菜。',
    's4.intro': '越南春节饮食既讲究色香味的调和，更寄托着五谷丰登、孝敬先人与苦尽甘来的文化哲理。北方与南方家庭各有特色年菜。',
    's4.introPy': 'Yuènán Chūnjié yǐnshí jìtuōzhe wǔgǔ fēngdēng, xiàojìng xiānrén yǔ kǔjìn gānlái de wénhuà yùyì.',
    's4.f1title': '越南方粽',
    's4.f1desc': '北方最具代表性的春节主食，以翠绿<span class="kw" data-kw="柊叶">柊叶</span>包裹糯米、去皮绿豆和五花肉，扎成四方造型，象征广袤大地与对祖先养育之恩的感念。',
    's4.f2title': '越南圆筒粽',
    's4.f2desc': '盛行于越南中部与南部，采用柔韧的香蕉叶卷成修长圆柱形，既有绿豆猪肉咸馅，也有椰香芭蕉或紫米甜馅，切开如圆月般象征团圆美满。',
    's4.f3title': '南北特色年菜',
    's4.f3desc': '北方年席常见晶莹肉冻、越式扎肉、竹笋汤与解腻的腌葱头；南方家庭则少不了<span class="kw" data-kw="椰汁卤肉">椰汁卤肉炖鸭蛋</span>、寓意“苦尽甘来”的<span class="kw" data-kw="苦瓜酿肉汤">苦瓜酿肉汤</span>与爽脆腌荞头。',
    's4.f4title': '五果盘与春节蜜饯',
    's4.f4desc': '祭坛上供奉色彩缤纷的<span class="kw" data-kw="五果盘">五果盘</span>寄托五福临门；客厅茶几则摆满椰丝糖、姜片糖、糖莲子与红瓜子等传统蜜饯，配清茶热情款待拜年宾客。',

    's5.kicker': '第五部分 · 北中南地区特色',
    's5.title': '越南北部、中部与南部的春节风情',
    's5.tts': '越南地形狭长，南北气候迥异。各地在共享团圆祭祖精神的同时，在年花选择、五果盘搭配和节庆饮食上展现出鲜明的地域魅力。',
    's5.intro': '越南地形狭长，南北气候迥异。各地在共享团圆祭祖精神的同时，在年花选择、五果盘搭配和节庆饮食上展现出鲜明的地域魅力。',
    's5.introPy': 'Yuènán dìxíng xiácháng, nánběi qìhòu jiǒngyì, zài niánhuā, wǔguǒpán hé yǐnshí shàng gè jù dìqū tèsè.',
    's5.r1sub': '越南北部地区',
    's5.r1title': '绯红桃花与方粽年席',
    's5.r1desc': '北方新春常伴微寒细雨，家家偏爱摆放粉红或绛红<span class="kw" data-kw="桃花">桃花</span>及金桔盆栽。五果盘多以一梳青香蕉托起金黄柚子，年席讲究四碗四碟或六碗六碟，方粽与肉冻最具代表性。',
    's5.r2sub': '越南中部地区',
    's5.r2title': '古都礼韵与精致腌菜',
    's5.r2desc': '中部地区承袭顺化古都的雅致传统，宗祠与家庙祭祖礼仪尤为庄重。节庆餐桌常见紧实耐存的圆筒粽、鱼露浸猪肉、什锦腌菜及多款精巧宫廷风味糕点。',
    's5.r3sub': '越南南部地区',
    's5.r3title': '灿烂黄梅与谐音五果',
    's5.r3desc': '南方春节阳光明媚温暖，盛开的五瓣<span class="kw" data-kw="黄梅花">黄梅花</span>象征富贵吉祥。许多家庭依越语谐音选用番荔枝、椰子、木瓜和芒果摆设五果盘，寓意“祈求衣食丰足够用”，花街游人如织。',
    's5.note': '客观说明：上述地域特点为较具代表性的民间传统，并非绝对界限。随着当代交通便利与南北家庭通婚交融，在胡志明市也能欣赏北方空运桃花，河内家庭也常品尝南方风味年点。',

    's6.kicker': '第六部分 · 现代春节生活',
    's6.title': '当代越南人的春节新风貌',
    's6.tts': '随着现代城市生活与数字科技的发展，越南人庆祝春节的方式更加多元便捷，但重视亲情与珍视文化根脉的精神内核始终未变。',
    's6.intro': '随着现代城市生活与数字科技的发展，越南人庆祝春节的方式更加多元便捷，但重视亲情与珍视文化根脉的精神内核始终未变。',
    's6.introPy': 'Suízhe xiàndài shēnghuó de fāzhǎn, Yuènán rén qìngzhù Chūnjié de fāngshì gèngjiā duōyuán, dàn jiātíng tuányuán de héxīn shǐzhōng wèibiàn.',
    's6.list': '<li><b>浩荡春节返乡潮：</b>每年腊月下旬，大批在大城市打拼的青年与学子乘火车、客车或飞机返乡，只为赶上除夕团年饭。</li><li><b>云端拜年与电子红包：</b>人们通过视频通话向远在异乡或海外的亲友拜年，并用手机发送富有创意的电子利是红包。</li><li><b>穿传统奥黛拍照打卡：</b>越来越多越南青年身着鲜艳的传统服饰<span class="kw" data-kw="奥黛">奥黛</span>，相约春花市、阮惠花街或古寺拍摄新春纪念照。</li><li><b>先团聚后短途春游：</b>许多家庭在正月初一完成祭祖与拜年礼仪后，会在假期后半段安排海滨或高原短途家庭旅行。</li>',
    's6.note': '无论传播媒介如何演变，归家团聚、缅怀先人与期许美好新生活，依然是越南春节最温暖的文化底色。',
    's6.cap': '当代越南青年喜爱身穿传统奥黛走进春花街巷，展现传统与现代交融之美',

    's7.kicker': '第七部分 · 中文学习区',
    's7.title': '越南春节文化中文词汇与互动学习',
    's7.intro': '系统整理越南春节专有文化词汇、标准汉语拼音、释义与实用例句，支持语音朗读、三维闪卡记忆与新春利是祝福互动。',
    's7.viewTable': '📋 词汇表模式',
    's7.viewCard': '🗂️ 三维闪卡模式',
    's7.scrollHint': '👉 左右滑动查看完整词汇表、拼音与例句',
    's7.speakWord': '🔊 词语发音',
    's7.flipHint': '点击卡片翻转查看拼音、释义与例句',
    's7.speakSent': '🔊 朗读例句',
    's7.prevCard': '← 上一词',
    's7.nextCard': '下一词 →',
    's7.shuffle': '🔀 随机抽卡',

    'hb.title': '抽取越南新春利是 · 学说中文吉祥祝福语',
    'hb.envTitle': '新春利是红包',
    'hb.envSub': '点击红包抽取吉祥祝福',
    'hb.listen': '🔊 听拜年发音',
    'hb.copy': '📋 复制祝福语',
    'hb.again': '🎲 再抽一封',

    'quiz.title': '越南春节文化基础知识小测验',
    'quiz.desc': '完成以下八道选择题，检验你对越南春节传统习俗、饮食与地域文化的掌握程度。',
    'quiz.submit': '提交答案',
    'quiz.reset': '重新作答',

    's8.kicker': '第八部分 · 综合练习专区',
    's8.title': '越南春节中文表达综合练习',
    's8.intro': '通过选词填空、文化判断、词语释义配对与句子理解四类题型，全面巩固越南春节主题中文表达。提交后可查看逐题批改结果。',
    's8.submit': '提交全部练习',
    's8.reset': '清空重做',

    's9.kicker': '第九部分 · 课堂互动展示',
    's9.title': '翻牌猜图 · 揭秘越南春节',
    's9.intro': '专为课堂展示设计的互动游戏：挑选任意数字方块回答中文问题，答对即可揭开一角！谁先猜出神秘全景并说出中文名称即获胜！',
    'game.click': '点击答题揭秘',
    'game.prompt': '请在上方选择一个数字方块，开始回答问题！',
    'game.guess': '💡 揭晓答案',
    'game.reset': '🔄 重新开始',

    'footer.brand': '🌸 越南春节文化之旅',
    'footer.blessing': '恭祝大家新春愉快 · 阖家平安 · 万事如意！'
  },

  vi: {
    'nav.brand': '🌸 Văn Hóa Tết Việt',
    'nav.culture': 'Khám phá văn hóa',
    'nav.s1': '01 · Tổng quan Tết',
    'nav.s2': '02 · Chuẩn bị Tết',
    'nav.s3': '03 · Giao thừa & Năm mới',
    'nav.s4': '04 · Ẩm thực truyền thống',
    'nav.s5': '05 · Nét đẹp 3 miền',
    'nav.s6': '06 · Tết hiện đại',
    'nav.s7': 'Học tiếng Trung',
    'nav.s8': 'Luyện tập',
    'nav.s9': '🎮 Trò chơi',

    'bar.label': '📖 Hỗ trợ học tập & phát âm：',
    'bar.pinyin': 'Hiện Pinyin',
    'bar.speedNormal': '🔈 Tốc độ bình thường',
    'bar.speedSlow': '🐢 Đọc chậm (0.75x)',
    'bar.hongbao': '🧧 Rút bao lì xì Tết',
    'bar.tip': '💡 Nhấp vào từ có gạch chân nét đứt để tra từ điển & nghe đọc, nhấp thẻ chuyên đề để xem chi tiết',

    'hero.eyebrow': 'Chuyên đề văn hóa dân gian truyền thống Việt Nam',
    'hero.title': 'Hành Trình Văn Hóa Tết Việt',
    'hero.desc': 'Từ lễ cúng ông Táo đến bữa cơm tất niên, từ bánh chưng xanh đến hoa đào hoa mai, cùng khám phá ngày Tết Nguyên Đán thiêng liêng bằng tiếng Trung.',
    'hero.cdTitle': 'Đếm ngược đến mùng 1 Tết Đinh Mùi 2027 còn',
    'hero.cta1': 'Bắt đầu khám phá　↓',
    'hero.cta2': 'Góc học tiếng Trung',

    'cd.d': 'Ngày',
    'cd.h': 'Giờ',
    'cd.m': 'Phút',
    'cd.s': 'Giây',

    'common.listen': '🔊 Nghe đọc',
    'common.more': '🔍 Xem giải thích chi tiết & mẫu câu →',

    's1.kicker': 'Phần 01 · Tổng quan Tết',
    's1.title': 'Tổng quan Tết Nguyên Đán & Ý nghĩa văn hóa',
    's1.tts': 'Tết Nguyên Đán là ngày lễ truyền thống trọng đại và tiêu biểu nhất trong năm của người Việt Nam. Khởi nguồn từ nền văn minh lúa nước, Tết mang ý nghĩa tống cựu nghênh tân, đoàn tụ gia đình và tưởng nhớ tổ tiên.',
    's1.intro': 'Tết Nguyên Đán là ngày lễ truyền thống trọng đại và tiêu biểu nhất của Việt Nam. Khởi nguồn từ nền văn minh lúa nước, Tết tượng trưng cho việc <span class="kw" data-kw="辞旧迎新">tiễn năm cũ đón năm mới</span>, đồng thời mang ý nghĩa sâu sắc về <span class="kw" data-kw="团圆">đoàn tụ gia đình</span>, <span class="kw" data-kw="祭祖">uống nước nhớ nguồn</span> và cầu chúc cho năm mới bình an, hanh thông.',
    's1.introPy': 'Tết Nguyên Đán mang ý nghĩa đoàn viên, tưởng nhớ tổ tiên và ước vọng tươi sáng.',
    's1.stat1b': 'Mùng 1 tháng Giêng',
    's1.stat1s': 'Ngày đầu tiên của năm mới âm lịch',
    's1.stat2b': 'Đoàn tụ gia đình',
    's1.stat2s': 'Thời khắc thiêng liêng sum họp bên người thân',
    's1.stat3b': 'Uống nước nhớ nguồn',
    's1.stat3s': 'Cúng bái tổ tiên, biết ơn cội nguồn',
    's1.h3a': 'Tết diễn ra vào thời gian nào?',
    's1.pa': 'Tết Việt Nam tính theo <span class="kw" data-kw="农历">Âm lịch</span>, thường rơi vào khoảng cuối tháng 1 đến giữa tháng 2 Dương lịch. Đặc biệt trong 12 con giáp Việt Nam, con Mèo thay thế cho con Thỏ, tạo nên <span class="kw" data-kw="猫年">năm Mão</span> và hình tượng con Trâu nước độc đáo, đậm đà bản sắc nông nghiệp dân tộc.',
    's1.paPy': 'Tết tính theo âm lịch, 12 con giáp Việt Nam có năm con Mèo.',
    's1.h3b': 'Ý nghĩa cốt lõi của Tết Nguyên Đán?',
    's1.list': '<li><b>Đoàn viên gia đình:</b> Dù làm ăn hay học tập nơi xa, ai cũng mong ngóng trở về sum họp bên bữa cơm tất niên.</li><li><b>Tưởng nhớ tổ tiên:</b> Dọn dẹp bàn thờ, dâng mâm ngũ quả và mâm cỗ truyền thống bày tỏ lòng tri ân sâu sắc đến tiền nhân.</li><li><b>Cầu chúc may mắn:</b> Gác lại âu lo năm cũ, gửi gắm ước nguyện mưa thuận gió hòa, gia đạo bình an, sức khỏe dồi dào.</li>',
    's1.cap': 'Phố ông đồ tại Văn Miếu - Quốc Tử Giám Hà Nội, người dân xin chữ đầu xuân cầu may',

    's2.kicker': 'Phần 02 · Chuẩn bị Tết',
    's2.title': 'Các hoạt động chuẩn bị trước Tết',
    's2.tts': 'Từ ngày 23 tháng Chạp cúng ông Công ông Táo, không khí chuẩn bị đón Tết đã rộn ràng khắp muôn nơi. Mọi nhà quét dọn nhà cửa, lau dọn bàn thờ, đi chợ hoa xuân và quây quần gói bánh chưng.',
    's2.intro': 'Từ ngày 23 tháng Chạp <span class="kw" data-kw="祭灶神">cúng ông Công ông Táo</span>, không khí chuẩn bị Tết đã rộn rã khắp các nẻo đường. Các gia đình quét dọn nhà cửa, lau dọn bàn thờ tổ tiên, đi chợ hoa xuân, sắm <span class="kw" data-kw="年货">hàng Tết</span> và quây quần gói bánh chưng.',
    's2.introPy': 'Từ 23 tháng Chạp cúng ông Táo, chuẩn bị đón chào năm mới.',
    's2.c1tag': '23 tháng Chạp đến cuối năm',
    's2.c1title': 'Cúng Táo quân, tảo mộ và gói bánh',
    's2.c1desc': 'Ngày 23 tiễn Táo quân cưỡi cá chép chầu trời báo cáo việc trần gian; sau đó con cháu đi tảo mộ sửa sang mồ mả tổ tiên, và cùng nhau gói bánh chưng, bánh tét luộc thâu đêm.',
    's2.c2tag': 'Quét dọn & Hoa trang trí',
    's2.c2title': 'Dọn nhà đón Tết cùng Đào, Mai, Quất',
    's2.c2desc': 'Nhà cửa và bàn thờ được lau dọn tinh tươm để đón rước vượng khí. Miền Bắc chuộng sắc hồng hoa đào, miền Nam say mê hoa mai vàng rực rỡ, cùng những cây quất trĩu quả tượng trưng cho tài lộc.',
    's2.c3tag': 'Sắm Tết & Lễ vật cúng',
    's2.c3title': 'Đi chợ Tết và bày Mâm ngũ quả',
    's2.c3desc': 'Mọi người đi chợ hoa và chợ Tết mua sắm mứt bánh, quần áo mới, quà biếu; đồng thời chọn năm loại quả tươi ngon, mang ý nghĩa tốt lành để bày biện trang nghiêm lên mâm ngũ quả dâng gia tiên.',

    's3.kicker': 'Phần 03 · Giao thừa & Phong tục năm mới',
    's3.title': 'Đêm Giao thừa và phong tục Mùng 1 đến Mùng 3',
    's3.tts': 'Từ bữa cơm tất niên chiều 30 đến nghi lễ xông đất, chúc Tết và đi chùa cầu an, các phong tục Tết Việt Nam thể hiện lòng hiếu kính cha mẹ, tôn sư trọng đạo và sự hòa hiếu gắn kết cộng đồng.',
    's3.intro': 'Từ bữa cơm <span class="kw" data-kw="团年饭">tất niên chiều 30</span> đến thời khắc đón giao thừa, tục <span class="kw" data-kw="冲地">xông đất</span>, <span class="kw" data-kw="拜年">chúc Tết</span> và viếng cảnh chùa, phong tục Tết luôn tràn ngập nghĩa tình và lòng hiếu thảo.',
    's3.introPy': 'Phong tục tất niên, giao thừa, xông đất và chúc Tết đầu năm.',
    's3.cap': 'Phố ông đồ rực rỡ tại Nhà văn hóa Thanh niên TP. Hồ Chí Minh trong những ngày giáp Tết',
    's3.h3a': 'Chiều 30 Tết và Đêm Giao thừa',
    's3.lista': '<li><b>Lễ cúng tất niên và bữa cơm gia đình:</b> Chiều 30 Tết, các gia đình làm mâm cơm cúng mời gia tiên về ăn Tết, sau đó cả nhà quây quần sum vầy bên bữa cơm ấm cúng nhất trong năm.</li><li><b>Cúng Giao thừa (Trừ tịch):</b> Thời khắc chuyển giao giữa năm cũ và năm mới, người dân làm lễ tạ ơn trời đất và các vị thần linh cai quản năm cũ, nghênh đón vị tân thần cai quản năm mới.</li><li><b>Đón giao thừa và hái lộc:</b> Mọi người ngắm pháo hoa mừng năm mới; nhiều người đi lễ chùa xin cành lộc non tượng trưng cho may mắn, sinh chồi nảy lộc.</li>',
    's3.h3b': 'Phong tục Mùng 1 đến Mùng 3 Tết',
    's3.listb': '<li><b>Tục xông đất đầu năm:</b> Người đầu tiên bước vào chúc Tết gia đình sau giao thừa được xem là người đem lại vận may cả năm, do đó gia chủ thường mời người hợp tuổi, tính tình phóng khoáng.</li><li><b>Mùng 1 Tết Cha, Mùng 2 Tết Mẹ, Mùng 3 Tết Thầy:</b> Câu tục ngữ đúc kết nét đẹp văn hóa: mùng 1 chúc Tết bên nội, mùng 2 chúc Tết bên ngoại, mùng 3 tri ân công ơn dưỡng dục của thầy cô.</li><li><b>Mừng tuổi lì xì:</b> Người lớn phát <span class="kw" data-kw="利是红包">bao lì xì đỏ</span> mừng tuổi các cháu nhỏ kèm lời chúc ngoan ngoãn; con cháu cũng mừng tuổi ông bà, cha mẹ chúc thọ dài lâu.</li><li><b>Đi lễ chùa và khai bút đầu xuân:</b> Mọi người đi chùa cầu quốc thái dân an, giới học trò và người trí thức làm lễ khai bút đầu năm cầu học hành đỗ đạt.</li>',
    's3.note': 'Lưu ý văn hóa: Trong ba ngày Tết, mọi người kiêng quét nhà hất rác ra ngoài (tránh quét mất tài lộc), luôn giữ hòa khí, tránh to tiếng giận hờn để cả năm được vui vẻ, thuận hòa.',

    's4.kicker': 'Phần 04 · Ẩm thực truyền thống',
    's4.title': 'Món ăn tiêu biểu ngày Tết và ý nghĩa',
    's4.tts': 'Ẩm thực Tết Việt Nam không chỉ hài hòa hương vị âm dương mà còn gửi gắm triết lý tạ ơn đất trời, hiếu kính tổ tiên và hy vọng khổ nạn qua đi, ngọt bùi đọng lại.',
    's4.intro': 'Ẩm thực ngày Tết Việt Nam không chỉ hòa quyện ngũ vị đậm đà mà còn mang triết lý nông nghiệp sâu sắc: tri ân đất mẹ, hiếu thảo với cha ông và hy vọng năm mới sung túc, trọn vẹn.',
    's4.introPy': 'Bánh chưng, bánh tét, thịt kho, dưa kiệu mang đậm hồn quê Việt.',
    's4.f1title': 'Bánh chưng vuông',
    's4.f1desc': 'Linh hồn ngày Tết miền Bắc, gói bằng <span class="kw" data-kw="柊叶">lá dong</span> xanh mướt với nếp thơm, đậu xanh và thịt ba chỉ, hình vuông tượng trưng cho Mẹ Đất và lòng biết ơn cội nguồn.',
    's4.f2title': 'Bánh tét tròn',
    's4.f2desc': 'Đặc trưng của miền Trung và miền Nam, gói bằng lá chuối thành hình trụ dài tròn trịa, có cả nhân mặn thịt mỡ đậu xanh và nhân ngọt chuối sứ, tượng trưng cho sự bao bọc, đùm bọc yêu thương.',
    's4.f3title': 'Mâm cỗ mặn Bắc - Nam',
    's4.f3desc': 'Miền Bắc thanh tao với thịt đông, giò lụa, dưa hành muối; miền Nam đậm đà với <span class="kw" data-kw="椰汁卤肉">thịt kho tàu trứng vịt nước dừa</span>, canh <span class="kw" data-kw="苦瓜酿肉汤">khổ qua nhồi thịt</span> (mong nỗi khổ mau qua) và củ kiệu tôm khô.',
    's4.f4title': 'Mâm ngũ quả & Khay mứt Tết',
    's4.f4desc': 'Trên bàn thờ trang trọng <span class="kw" data-kw="五果盘">mâm ngũ quả</span> cầu ngũ phúc lâm môn; bàn tiếp khách đặt khay mứt gừng, mứt dừa, hạt dưa đỏ nhâm nhi cùng chén trà sen ngát hương.',

    's5.kicker': 'Phần 05 · Nét đẹp 3 miền',
    's5.title': 'Đặc trưng Tết ba miền Bắc - Trung - Nam',
    's5.tts': 'Dọc theo dải đất hình chữ S, khí hậu mỗi miền một khác, tạo nên bức tranh văn hóa Tết vừa thống nhất trong lòng tri ân tổ tiên, vừa phong phú đa dạng trong từng phong vị.',
    's5.intro': 'Dọc theo dải đất hình chữ S, điều kiện khí hậu và tập quán sinh hoạt tạo nên sự phong phú tuyệt vời cho ngày Tết ở mỗi vùng miền.',
    's5.introPy': 'Đào thắm đất Bắc, mai vàng phương Nam, nét thanh tao xứ Huế.',
    's5.r1sub': 'Miền Bắc Việt Nam',
    's5.r1title': 'Sắc thắm hoa đào và cỗ Tết cầu kỳ',
    's5.r1desc': 'Đón Tết trong tiết trời mưa xuân se lạnh, người miền Bắc chuộng cành <span class="kw" data-kw="桃花">hoa đào</span> phai hay đào bích cùng chậu quất xum xuê. Mâm ngũ quả chuộng nải chuối xanh đỡ quả bưởi vàng, mâm cỗ chuẩn mực 4 bát 4 đĩa với bánh chưng, thịt đông.',
    's5.r2sub': 'Miền Trung Việt Nam',
    's5.r2title': 'Gia phong xứ Huế và hương vị đậm đà',
    's5.r2desc': 'Kế thừa nét trang nhã kinh kỳ, lễ cúng tổ tiên tại nhà thờ họ miền Trung rất chuẩn mực, chu đáo. Bàn ăn luôn có đòn bánh tét dẻo quánh, thịt ngâm nước mắm, dưa món chua ngọt và các loại bánh in truyền thống.',
    's5.r3sub': 'Miền Nam Việt Nam',
    's5.r3title': 'Rực rỡ mai vàng và mâm quả cầu sung túc',
    's5.r3desc': 'Tết phương Nam ngập tràn nắng ấm, sắc <span class="kw" data-kw="黄梅花">mai vàng</span> 5 cánh mang ý nghĩa phát tài phú quý. Người dân chuộng bày mâm ngũ quả theo cách nói lái "Cầu - Dừa - Đủ - Xoài" (mãng cầu, dừa, đu đủ, xoài) mong năm mới đủ xài ấm no.',
    's5.note': 'Ghi chú: Sự phân chia vùng miền mang tính tham khảo văn hóa, hiện nay với sự giao thương thuận tiện, người dân miền Nam vẫn có thể chơi đào Bắc và người miền Bắc cũng thưởng thức hoa mai vàng rực rỡ.',

    's6.kicker': 'Phần 06 · Tết trong đời sống hiện đại',
    's6.title': 'Nét mới trong Tết của người Việt hôm nay',
    's6.tts': 'Cùng với nhịp sống đô thị và công nghệ số hóa, cách đón Tết của người Việt ngày nay có nhiều nét mới mẻ, tiện lợi nhưng tình thân gia đình vẫn là giá trị cốt lõi bền vững.',
    's6.intro': 'Cùng với sự phát triển của công nghệ và xã hội, người Việt đón Tết bằng nhiều phương thức tiện lợi hơn, nhưng tình cảm đoàn viên sum họp bên gia đình vẫn vẹn nguyên giá trị.',
    's6.introPy': 'Về quê ăn Tết, diện áo dài du xuân và chúc Tết thời 4.0.',
    's6.list': '<li><b>Những chuyến tàu xe về quê ăn Tết:</b> Cứ dịp cuối tháng Chạp, dòng người xa quê lại tất bật mua vé tàu, vé xe, vé máy bay để kịp về sum họp bên mâm cơm gia đình.</li><li><b>Chúc Tết và mừng tuổi thời công nghệ:</b> Gọi video trực tuyến gửi lời chúc đến người thân ở phương xa, gửi bao lì xì điện tử kèm thiệp chúc mừng ý nghĩa.</li><li><b>Di chuyển diện áo dài chụp ảnh xuân:</b> Giới trẻ ngày càng trân trọng quốc phục <span class="kw" data-kw="奥黛">áo dài</span> truyền thống, xúng xính dạo đường hoa, phố ông đồ ghi lại khoảnh khắc tươi vui.</li><li><b>Đoàn viên tại nhà kết hợp du xuân:</b> Sau khi hoàn thành nghĩa vụ cúng bái tổ tiên và chúc Tết họ hàng mùng 1-2, nhiều gia đình chọn đi du lịch ngắn ngày để nghỉ ngơi tái tạo năng lượng.</li>',
    's6.note': 'Dù thời gian và phương thức đón mừng có thay đổi, Tết vẫn là nhịp cầu thiêng liêng nhất đưa mỗi con người trở về với cội nguồn và người thân yêu.',
    's6.cap': 'Bạn trẻ Việt Nam duyên dáng trong tà áo dài truyền thống dạo phố xuân',

    's7.kicker': 'Phần 07 · Góc học tiếng Trung',
    's7.title': 'Từ vựng & Luyện học tiếng Trung chủ đề Tết Việt',
    's7.intro': 'Tổng hợp có hệ thống các thuật ngữ văn hóa Tết Việt Nam bằng tiếng Trung chuẩn xác, kèm Pinyin, nghĩa giải thích, phát âm chuẩn và các hoạt động tương tác.',
    's7.viewTable': '📋 Chế độ bảng từ',
    's7.viewCard': '🗂️ Chế độ thẻ lật 3D',
    's7.scrollHint': '👉 Vuốt sang phải để xem đầy đủ phiên âm, giải nghĩa & ví dụ',
    's7.speakWord': '🔊 Phát âm từ',
    's7.flipHint': 'Nhấp vào thẻ để lật xem Pinyin, giải nghĩa và câu ví dụ',
    's7.speakSent': '🔊 Nghe câu ví dụ',
    's7.prevCard': '← Từ trước',
    's7.nextCard': 'Từ sau →',
    's7.shuffle': '🔀 Đổi thẻ ngẫu nhiên',

    'hb.title': 'Rút Lì Xì Đầu Xuân · Học Câu Chúc Tết Tiếng Trung',
    'hb.envTitle': 'Bao Lì Xì Đỏ Mừng Xuân',
    'hb.envSub': 'Nhấp vào bao lì xì để mở lời chúc may mắn',
    'hb.listen': '🔊 Nghe phát âm câu chúc',
    'hb.copy': '📋 Sao chép câu chúc',
    'hb.again': '🎲 Rút phong bao khác',

    'quiz.title': 'Trắc nghiệm văn hóa Tết Việt Nam (8 câu)',
    'quiz.desc': 'Chọn đáp án đúng nhất để kiểm tra mức độ hiểu biết của bạn về phong tục, ẩm thực và văn hóa Tết truyền thống Việt Nam.',
    'quiz.submit': 'Nộp bài chấm điểm',
    'quiz.reset': 'Làm lại từ đầu',

    's8.kicker': 'Phần 08 · Trung tâm luyện tập',
    's8.title': 'Bài tập củng cố tiếng Trung chuyên đề Tết Việt',
    's8.intro': 'Gồm 4 dạng bài tập: Điền từ vào chỗ trống, Phán đoán Đúng/Sai, Ghép nối từ vựng và Đọc hiểu câu ngắn. Bấm nộp bài để xem điểm và sửa lỗi chi tiết.',
    's8.submit': 'Nộp toàn bộ bài tập',
    's8.reset': 'Làm lại tất cả',

    's9.kicker': 'Phần 09 · Trò chơi thuyết trình',
    's9.title': 'Lật Mảnh Ghép · Đoán Tranh Tết Việt',
    's9.intro': 'Trò chơi tương tác dành riêng cho buổi thuyết trình: Nhấp vào từng ô số để trả lời câu hỏi tiếng Trung, trả lời đúng mảnh ghép sẽ mở ra. Ai đoán được bức tranh đầu tiên sẽ chiến thắng!',
    'game.click': 'Bấm mở mảnh ghép',
    'game.prompt': 'Hãy chọn một ô số ở trên để bắt đầu trả lời câu hỏi!',
    'game.guess': '💡 Mở đáp án',
    'game.reset': '🔄 Chơi lại',

    'footer.brand': '🌸 Hành Trình Văn Hóa Tết Việt',
    'footer.blessing': 'Kính chúc năm mới an khang thịnh vượng · Vạn sự như ý!'
  }
};

// ==================== 2. TỪ VỰNG CHUYÊN ĐỀ TẾT VIỆT BẰNG TIẾNG TRUNG ====================
const vocabData = [
  {
    id: 1,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '越南春节',
    py: 'Yuènán Chūnjié',
    meaningZh: '越南农历新年，越南一年之中最隆重且最具民族温情的传统节日',
    meaningVi: 'Tết Nguyên Đán Việt Nam, lễ hội cổ truyền lớn nhất trong năm',
    exZh: '越南春节是全家人团圆和祭拜祖先的重要节日。',
    exVi: 'Tết Việt Nam là dịp sum họp gia đình và cúng bái tổ tiên.'
  },
  {
    id: 2,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '辞旧迎新',
    py: 'cí jiù yíng xīn',
    meaningZh: '告别旧岁，迎接新年的美好开端',
    meaningVi: 'Tiễn năm cũ, đón chào năm mới',
    exZh: '家家户户打扫房间，寓意辞旧迎新。',
    exVi: 'Mọi nhà quét dọn phòng ốc với ngụ ý tiễn năm cũ đón năm mới.'
  },
  {
    id: 3,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '祭灶神',
    py: 'jì zàoshén',
    meaningZh: '农历腊月二十三祭拜灶王爷并放生鲤鱼的传统仪式',
    meaningVi: 'Cúng ông Công ông Táo ngày 23 tháng Chạp và thả cá chép',
    exZh: '腊月二十三，越南家庭有祭灶神和放生红鲤鱼的习俗。',
    exVi: 'Ngày 23 tháng Chạp, gia đình Việt có tục cúng ông Táo và thả cá chép.'
  },
  {
    id: 4,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '岁末团年饭',
    py: 'suìmò tuánniánfàn',
    meaningZh: '除夕下午全家人围坐共享的辞旧迎新团圆晚宴',
    meaningVi: 'Bữa cơm tất niên chiều cuối năm',
    exZh: '除夕傍晚，全家人聚在一起吃丰盛的岁末团年饭。',
    exVi: 'Chiều tối 30 Tết, cả nhà quây quần bên mâm cơm tất niên thịnh soạn.'
  },
  {
    id: 5,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '冲地',
    py: 'chōngdì',
    meaningZh: '农历正月初一第一位踏入家门拜年贺岁的重要访客',
    meaningVi: 'Tục xông đất đầu năm',
    exZh: '越南人非常看重新年第一位前来“冲地”的客人。',
    exVi: 'Người Việt Nam rất coi trọng người khách đầu tiên đến xông đất.'
  },
  {
    id: 6,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '拜年',
    py: 'bàinián',
    meaningZh: '初一到初三拜访长辈、亲戚与师长表达新年祝福',
    meaningVi: 'Chúc Tết đầu năm',
    exZh: '民间常说“初一拜父，初二拜母，初三拜师”。',
    exVi: 'Dân gian có câu: "Mùng 1 Tết Cha, mùng 2 Tết Mẹ, mùng 3 Tết Thầy".'
  },
  {
    id: 7,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '利是红包',
    py: 'lìshì hóngbāo',
    meaningZh: '长辈派发给晚辈的压岁钱，或晚辈敬献长辈的吉祥祝寿红包',
    meaningVi: 'Tiền lì xì đỏ may mắn đầu năm',
    exZh: '长辈给孩子们派发装在红封里的利是红包。',
    exVi: 'Người lớn mừng tuổi các cháu bằng phong bao lì xì đỏ thắm.'
  },
  {
    id: 8,
    cat: 'food',
    catZh: '节庆美食',
    catVi: 'Ẩm thực',
    zh: '方粽',
    py: 'fāngzòng',
    meaningZh: '越南北方代表性传统方形香粽，以柊叶包裹糯米、绿豆与猪肉',
    meaningVi: 'Bánh chưng xanh vuông vắn',
    exZh: '方粽外形呈方形，象征孕育生灵的广袤大地。',
    exVi: 'Bánh chưng có hình vuông, tượng trưng cho Đất Mẹ hiền từ.'
  },
  {
    id: 9,
    cat: 'food',
    catZh: '节庆美食',
    catVi: 'Ẩm thực',
    zh: '圆筒粽',
    py: 'yuántǒngzòng',
    meaningZh: '越南中南部代表性圆柱形香粽，以香蕉叶紧扎蒸煮制成',
    meaningVi: 'Bánh tét đòn tròn truyền thống',
    exZh: '南方家庭在除夕前常忙着包圆筒粽。',
    exVi: 'Các gia đình miền Nam thường bận rộn gói bánh tét trước Tết.'
  },
  {
    id: 10,
    cat: 'food',
    catZh: '节庆美食',
    catVi: 'Ẩm thực',
    zh: '椰汁卤肉炖鸭蛋',
    py: 'yēzhī lǔròu dùn yādàn',
    meaningZh: '越南南方春节最具代表性的传统节庆肉菜，以鲜椰汁炖煮五花肉与鸭蛋',
    meaningVi: 'Thịt kho tàu nấu nước dừa trứng vịt',
    exZh: '在南方年席上，总少不了一大锅香甜软糯的椰汁卤肉。',
    exVi: 'Trong mâm cỗ Tết miền Nam không thể thiếu nồi thịt kho tàu thơm béo.'
  },
  {
    id: 11,
    cat: 'food',
    catZh: '节庆美食',
    catVi: 'Ẩm thực',
    zh: '苦瓜酿肉汤',
    py: 'kǔguā niàngròu tāng',
    meaningZh: '苦瓜包肉清汤，取越语谐音“艰难痛苦快快过去”之新春吉意',
    meaningVi: 'Canh khổ qua nhồi thịt (cầu nỗi khổ qua đi)',
    exZh: '吃苦瓜酿肉汤寓意旧年的辛苦已经过去，好日子即将到来。',
    exVi: 'Ăn canh khổ qua với ý niệm nỗi cực năm cũ qua đi, điều lành sẽ tới.'
  },
  {
    id: 12,
    cat: 'food',
    catZh: '节庆美食',
    catVi: 'Ẩm thực',
    zh: '越式扎肉',
    py: 'Yuèshì zhāròu',
    meaningZh: '精选猪肉糜裹香蕉叶蒸熟切片的传统年节佳肴',
    meaningVi: 'Giò lụa thơm mềm',
    exZh: '年席上切上一盘雪白紧实的扎肉，搭配椒盐蘸料。',
    exVi: 'Cắt đĩa giò lụa trắng mịn chấm cùng muối tiêu trong mâm cơm Tết.'
  },
  {
    id: 13,
    cat: 'flower',
    catZh: '年花装饰',
    catVi: 'Hoa Tết',
    zh: '桃花',
    py: 'táohuā',
    meaningZh: '越南北方最受青睐的报春年花，寓意生机与辟邪吉祥',
    meaningVi: 'Hoa đào thắm miền Bắc',
    exZh: '北方家家户户在客厅正中摆放盛开的粉红桃花。',
    exVi: 'Mọi nhà ở miền Bắc đều chưng cành đào bích khoe sắc giữa phòng khách.'
  },
  {
    id: 14,
    cat: 'flower',
    catZh: '年花装饰',
    catVi: 'Hoa Tết',
    zh: '黄梅花',
    py: 'huángméihuā',
    meaningZh: '越南南方盛开的五瓣金黄梅花，象征富贵显达与繁荣',
    meaningVi: 'Hoa mai vàng rực rỡ miền Nam',
    exZh: '黄梅花在温暖阳光下绽放，带来浓厚的南方年味。',
    exVi: 'Hoa mai vàng khoe sắc dưới nắng ấm, mang đậm không khí Tết phương Nam.'
  },
  {
    id: 15,
    cat: 'flower',
    catZh: '年花装饰',
    catVi: 'Hoa Tết',
    zh: '金桔树',
    py: 'jīnjú shù',
    meaningZh: '结满金黄果实与绿叶的花木盆栽，寓意财源滚滚与多子多福',
    meaningVi: 'Cây quất / tắc trĩu quả',
    exZh: '很多人家摆放一盆挂满黄果的金桔树迎新年。',
    exVi: 'Nhiều gia đình chưng chậu quất trĩu quả vàng ươm mừng năm mới.'
  },
  {
    id: 16,
    cat: 'flower',
    catZh: '年花装饰',
    catVi: 'Hoa Tết',
    zh: '五果盘',
    py: 'wǔguǒpán',
    meaningZh: '由五种吉祥水果搭配而成、供奉于祖先神坛的祭祀果盘',
    meaningVi: 'Mâm ngũ quả trang trọng',
    exZh: '南方五果盘常选用番荔枝、椰子、木瓜与芒果。',
    exVi: 'Mâm ngũ quả miền Nam chuộng Mãng cầu, Dừa, Đu đủ và Xoài.'
  },
  {
    id: 17,
    cat: 'greetings',
    catZh: '吉祥祝语',
    catVi: 'Lời chúc',
    zh: '万事如意',
    py: 'wànshì rúyì',
    meaningZh: '祝愿新的一年万事顺心顺利，心想事成',
    meaningVi: 'Vạn sự như ý',
    exZh: '祝您在新的一年里身体健康，万事如意！',
    exVi: 'Chúc bạn năm mới dồi dào sức khỏe, vạn sự như ý!'
  },
  {
    id: 18,
    cat: 'greetings',
    catZh: '吉祥祝语',
    catVi: 'Lời chúc',
    zh: '阖家平安',
    py: 'héjiā píng\'ān',
    meaningZh: '祝愿全家老少平安顺遂、幸福吉祥',
    meaningVi: 'Cả nhà bình an',
    exZh: '春节送福，祝全家人幸福美满，阖家平安！',
    exVi: 'Chúc Tết đến toàn gia đình luôn hạnh phúc, bình an thịnh vượng!'
  },
  {
    id: 19,
    cat: 'greetings',
    catZh: '吉祥祝语',
    catVi: 'Lời chúc',
    zh: '学业进步',
    py: 'xuéyè jìnbù',
    meaningZh: '对学生与学子最诚挚的新春勉励祝福',
    meaningVi: 'Học nghiệp tiến bộ, học giỏi',
    exZh: '长辈常在利是封上写上“学业进步”送给晚辈。',
    exVi: 'Người lớn thường ghi câu chúc học hành tiến bộ tặng các cháu.'
  },
  {
    id: 20,
    cat: 'custom',
    catZh: '传统习俗',
    catVi: 'Phong tục',
    zh: '奥黛',
    py: 'Àodài',
    meaningZh: '越南传统民族长衫服饰，新春佳节男女老幼盛装出行',
    meaningVi: 'Áo dài truyền thống Việt Nam',
    exZh: '年轻人在春节期间穿上亮丽的传统奥黛去花市打卡拍照。',
    exVi: 'Các bạn trẻ mặc áo dài truyền thống rực rỡ đi dạo đường hoa chụp ảnh.'
  }
];

// ==================== 3. DỮ LIỆU ĐỐI THOẠI & CHI TIẾT MODAL ====================
const detailModalData = {
  prep1: {
    titleZh: '腊月二十三祭灶神与岁末包粽',
    titleVi: 'Lễ Cúng Ông Táo & Nấu Bánh Chưng',
    contentZh: `
      <p><b>文化背景：</b>农历腊月二十三，越南人准备纸衣、纸靴与三条活红鲤鱼供奉灶神，仪式后将鲤鱼放生江河，寓意送灶君骑鱼升天汇报家事。随后，全家开始大扫除、去先人坟地扫墓。</p>
      <p><b>重点词汇：</b></p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>灶神</b> (zàoshén) · 司命真君</span>
        <span class="modal-vocab-chip"><b>放生鲤鱼</b> (fàngshēng lǐyú) · 恭送升天</span>
        <span class="modal-vocab-chip"><b>扫墓</b> (sǎomù) · 慎终追远</span>
        <span class="modal-vocab-chip"><b>守炉煮粽</b> (shǒulú zhǔzòng) · 围炉待旦</span>
      </div>
      <p><b>实用口语例句：</b></p>
      <div class="modal-dialogue">
        “腊月二十三那天，我和家人一起到湖边放生小红鲤鱼，祈愿新年平安顺心。”
        <button type="button" class="tts-btn" onclick="speakText('腊月二十三那天，我和家人一起到湖边放生小红鲤鱼，祈愿新年平安顺心。')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Ý nghĩa văn hóa:</b> Ngày 23 tháng Chạp là ngày tiễn ông Táo về trời trên lưng cá chép đỏ. Sau ngày này, con cháu sum họp đi viếng mộ ông bà và chuẩn bị nguyên liệu gói bánh chưng bánh tét canh lửa thâu đêm.</p>
      <p><b>Từ vựng trọng tâm:</b></p>
      <div class="modal-vocab-list">
        <span class="modal-vocab-chip"><b>灶神</b> (zàoshén) - Ông Táo</span>
        <span class="modal-vocab-chip"><b>放生鲤鱼</b> (fàngshēng lǐyú) - Thả cá chép</span>
        <span class="modal-vocab-chip"><b>扫墓</b> (sǎomù) - Tảo mộ</span>
        <span class="modal-vocab-chip"><b>包粽子</b> (bāo zòngzi) - Gói bánh chưng</span>
      </div>
      <p><b>Mẫu câu khẩu ngữ tiếng Trung:</b></p>
      <div class="modal-dialogue">
        “腊月二十三那天，我和家人一起到湖边放生小红鲤鱼，祈愿新年平安顺心。”
        <br><small>Hôm 23 tháng Chạp, tôi cùng người thân ra hồ thả cá chép đỏ, cầu năm mới thuận hòa an yên.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Hôm 23 tháng Chạp, tôi cùng người thân ra hồ thả cá chép đỏ, cầu năm mới thuận hòa an yên.')">🔊 Nghe</button>
      </div>
    `
  },

  prep2: {
    titleZh: '春花市与家居装饰习俗',
    titleVi: 'Chợ Hoa Xuân & Nghệ Thuật Chưng Hoa Tết',
    contentZh: `
      <p><b>文化背景：</b>春节前夕，越南各大城市均设有热闹隆重的迎春花市。北方家庭视桃花为春天的象征，粉红花瓣寓意吉祥驱邪；南方炎热阳光下，灿烂的金黄梅花则是富贵富足的象征。</p>
      <p><b>实用口语例句：</b></p>
      <div class="modal-dialogue">
        “春节前逛春花市是越南人的传统习惯，北方人喜欢买桃花，南方人则选购黄梅花。”
        <button type="button" class="tts-btn" onclick="speakText('春节前逛春花市是越南人的传统习惯，北方人喜欢买桃花，南方人则选购黄梅花。')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Ý nghĩa văn hóa:</b> Chợ hoa Tết là linh hồn của những ngày giáp Tết. Người miền Bắc say đắm cành đào thắm trong mưa xuân, trong khi người miền Nam chọn chậu mai vàng nở đúng mùng một để rước lộc vào nhà.</p>
      <div class="modal-dialogue">
        “春节前逛春花市是越南人的传统习惯，北方人喜欢买桃花，南方人则选购黄梅花。”
        <br><small>Đi chợ hoa trước Tết là nếp sống quen thuộc, người phương Bắc chuộng hoa đào, người phương Nam sắm mai vàng.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Đi chợ hoa trước Tết là nếp sống quen thuộc, người phương Bắc chuộng hoa đào, người phương Nam sắm mai vàng.')">🔊 Nghe</button>
      </div>
    `
  },

  prep3: {
    titleZh: '五果盘摆设艺术与寓意',
    titleVi: 'Nghệ Thuật Bày Mâm Ngũ Quả Ngày Tết',
    contentZh: `
      <p><b>文化背景：</b>五果盘承载金、木、水、火、土五行调和与“福、禄、寿、康、宁”五福临门之意。南方家庭尤其注重美好祝愿，精选番荔枝、椰子、木瓜与芒果等吉祥水果，以越语谐音寄托“祈求衣食丰足够用”之新春愿景。</p>
      <div class="modal-dialogue">
        “五果盘摆在神坛正中央，不仅色彩鲜艳，而且表达了对风调雨顺和丰衣足食的美好祝愿。”
        <button type="button" class="tts-btn" onclick="speakText('五果盘摆在神坛正中央，不仅色彩鲜艳，而且表达了对风调雨顺和丰衣足食的美好祝愿。')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Ý nghĩa văn hóa:</b> Mâm ngũ quả dâng lên bàn thờ tượng trưng cho ngũ hành và ngũ phúc. Người miền Nam khéo léo dùng lối nói lái: Mãng cầu - Dừa - Đu đủ - Xoài để cầu mong một năm vừa đủ tiêu xài, ấm no.</p>
      <div class="modal-dialogue">
        “五果盘摆在神坛正中央，不仅色彩鲜艳，而且表达了对风调雨顺和丰衣足食的美好祝愿。”
        <br><small>Mâm ngũ quả ngự giữa bàn thờ, màu sắc rạng rỡ gửi gắm lời cầu cho mưa thuận gió hòa, cơm no áo ấm.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Mâm ngũ quả ngự giữa bàn thờ, màu sắc rạng rỡ gửi gắm lời cầu cho mưa thuận gió hòa, cơm no áo ấm.')">🔊 Nghe</button>
      </div>
    `
  },

  food1: {
    titleZh: '越南传统方粽的制作工艺与文化寓意',
    titleVi: 'Văn Hóa & Cách Chế Biến Bánh Chưng Xanh',
    contentZh: `
      <p><b>文化故事：</b>源于鸿庞氏王朝“郎僚孝亲”的神话传说。四方造型象征广袤大地，精选黄花糯米、脱皮绿豆、胡椒腌五花肉与翠绿柊叶经柴火慢煨10-12小时而成。</p>
      <div class="modal-dialogue">
        “在除夕夜全家人围坐在柴火炉边守候煮方粽，是越南人最温暖的童年记忆。”
        <button type="button" class="tts-btn" onclick="speakText('在除夕夜全家人围坐在柴火炉边守候煮方粽，是越南人最温暖的童年记忆。')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Ý nghĩa văn hóa:</b> Gắn liền với truyền thuyết Lang Liêu thời Hùng Vương. Hình vuông tượng trưng cho Đất, gói trọn tinh hoa lúa gạo đồng quê với nếp, đỗ xanh bùi bùi và thịt ba chỉ ngậy thơm luộc suốt mười tiếng.</p>
      <div class="modal-dialogue">
        “在除夕夜全家人围坐在柴火炉边守候煮方粽，是越南人最温暖的童年记忆。”
        <br><small>Đêm 30 cả nhà quây quần bên bếp củi canh nồi bánh chưng là ký ức ấu thơ êm đềm nhất của bao thế hệ.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Đêm 30 cả nhà quây quần bên bếp củi canh nồi bánh chưng là ký ức ấu thơ êm đềm nhất của bao thế hệ.')">🔊 Nghe</button>
      </div>
    `
  },

  food2: {
    titleZh: '越南传统圆筒粽的南国风情与节庆风味',
    titleVi: 'Hương Vị Bánh Tét Truyền Thống Phương Nam',
    contentZh: `
      <p><b>制作特色：</b>圆筒粽采用坚韧香蕉叶多层包裹，以竹篾细致扎紧成圆柱。不仅有绿豆咸肉，还有甜糯的蜜蕉馅、红豆馅以及三色紫米花粽，切片时呈规整圆月状。</p>
      <div class="modal-dialogue">
        “圆筒粽切成一片片圆形，圆润饱满，象征着阖家团圆与美满幸福。”
        <button type="button" class="tts-btn" onclick="speakText('圆筒粽切成一片片圆形，圆润饱满，象征着阖家团圆与美满幸福。')">🔊 听例句</button>
      </div>
    `,
    contentVi: `
      <p><b>Hương vị đặc sắc:</b> Bánh tét dùng lá chuối gói đòn dài, cắt bằng sợi lạt mỏng cho ra những khoanh bánh tròn trịa. Có nhân thịt mỡ đỗ xanh truyền thống, nhân chuối ngòn ngọt và đòn bánh tét ngũ sắc thơm lừng.</p>
      <div class="modal-dialogue">
        “圆筒粽切成一片片圆形，圆润饱满，象征着阖家团圆与美满幸福。”
        <br><small>Đòn bánh tét cắt ra từng lát tròn vành vạnh, tượng trưng cho gia đình sum họp và trọn vẹn yêu thương.</small>
        <button type="button" class="tts-btn" onclick="speakText('', 'Đòn bánh tét cắt ra từng lát tròn vành vạnh, tượng trưng cho gia đình sum họp và trọn vẹn yêu thương.')">🔊 Nghe</button>
      </div>
    `
  },

  food3: {
    titleZh: '越南南北年菜风味对比',
    titleVi: 'Mâm Cỗ Mặn Ngày Tết Hai Miền Nam - Bắc',
    contentZh: `
      <p><b>北味清雅：</b>北方春寒，年席以清爽温润为主，晶莹剔透的猪皮肉冻、白嫩扎肉、笋干排骨汤与醋浸白葱头相得益彰。</p>
      <p><b>南味浓郁：</b>南方阳光充沛，以整锅色泽金黄红亮的椰汁炖五花肉卤鸭蛋为主菜，搭配一碗微苦回甘的苦瓜肉汤和酸甜爽口腌荞头。</p>
    `,
    contentVi: `
      <p><b>Vị Bắc thanh tao:</b> Mâm cỗ phương Bắc trong tiết trời se lạnh luôn có đĩa thịt đông trong veo, giò lụa, canh măng miến dong ăn kèm dưa hành giòn cay dịu.</p>
      <p><b>Vị Nam đậm đà:</b> Phương Nam nắng ấm luôn hiện diện nồi thịt kho hột vịt óng ánh nước dừa xiêm, tô canh khổ qua thanh nhiệt giải ngấy và đĩa củ kiệu tôm khô.</p>
    `
  },

  food4: {
    titleZh: '春节蜜饯果盒与品茗礼仪',
    titleVi: 'Khay Mứt Tết & Nét Đẹp Đãi Trà Chúc Xuân',
    contentZh: `
      <p><b>茶点文化：</b>春节期间，客人进屋拜年，主人必先端出红金彩盒盛放的蜜饯与一壶滚烫香茶。椰丝糖甜而不腻、生姜片糖驱寒暖胃、糖莲子祝愿早生贵子，伴以红瓜子唠家常。</p>
    `,
    contentVi: `
      <p><b>Văn hóa đãi khách:</b> Khay mứt Tết gồm nhiều ngăn xinh xắn: mứt gừng ấm bụng, mứt dừa ngọt dịu, mứt hạt sen thanh khiết cùng đĩa hạt dưa đỏ tươi rôm rả chuyện trò bên tách trà đầu năm.</p>
    `
  },

  reg1: {
    titleZh: '北方春节：寒意中的一抹桃红',
    titleVi: 'Tết Miền Bắc: Mưa Xuân Lất Phất & Sắc Đào Thắm',
    contentZh: `<p>北方春节浸润在细雨与微寒中，人们围坐炉火取暖，品尝热腾腾的方粽，案头供奉粉红桃花，处处显露出古典而端庄的年节意蕴。</p>`,
    contentVi: `<p>Miền Bắc đón Tết giữa tiết trời mưa phùn se lạnh, gia đình quây quần sưởi ấm bên bếp lửa, thưởng thức bánh chưng xanh bên cành đào bích tươi tắn.</p>`
  },

  reg2: {
    titleZh: '中部春节：古都底蕴与精致礼俗',
    titleVi: 'Tết Miền Trung: Gia Phong Cố Đô & Sự Chăm Chút',
    contentZh: `<p>中部人民历经辛劳，春节更加珍惜家庭安宁。家祠祭礼一丝不苟，菜肴讲究刀工与咸鲜风味，充分展现出坚韧而优雅的地域性格。</p>`,
    contentVi: `<p>Người miền Trung trân quý những ngày đoàn tụ bình yên. Mâm cỗ dâng tổ tiên chu đáo tỉ mỉ, các món ăn đậm đà khó phai hương vị quê hương.</p>`
  },

  reg3: {
    titleZh: '南方春节：明媚日光与热情祈愿',
    titleVi: 'Tết Miền Nam: Nắng Vàng Rực Rỡ & Lòng Hiếu Khách',
    contentZh: `<p>南方春节如同灿烂的阳光般热情明朗。大街小巷梅花怒放，人人和颜悦色，拜年赠礼爽朗真诚，洋溢着对富庶新生的乐观向往。</p>`,
    contentVi: `<p>Tết phương Nam bừng sáng dưới ánh nắng chan hòa. Mai vàng rực rỡ, lòng người cởi mở, chân tình chúc nhau một năm mới thịnh vượng, an khang.</p>`
  }
};

// ==================== 4. DỮ LIỆU BÀI KIỂM TRA TRẮC NGHIỆM (8 CÂU) ====================
const quizQuestions = [
  {
    id: 'q1',
    qZh: '1. 越南春节主要按照什么历法推算？',
    qVi: '1. Tết Nguyên Đán Việt Nam được tính theo loại lịch nào?',
    optsZh: [
      { v: 'a', t: '公历（阳历）' },
      { v: 'b', t: '农历（阴历）' }
    ],
    optsVi: [
      { v: 'a', t: 'Dương lịch (Công lịch)' },
      { v: 'b', t: 'Âm lịch (Nông lịch)' }
    ],
    correct: 'b',
    expZh: '解析：越南春节依照传统农历推算，通常落在公历一月下旬至二月中旬之间。',
    expVi: 'Giải thích: Tết Việt Nam tính theo Âm lịch, thường rơi vào khoảng cuối tháng 1 đến giữa tháng 2 Dương lịch.'
  },
  {
    id: 'q2',
    qZh: '2. 越南民间在农历腊月二十三有何重要习俗？',
    qVi: '2. Ngày 23 tháng Chạp ở Việt Nam có phong tục quan trọng nào?',
    optsZh: [
      { v: 'a', t: '祭拜灶神并放生红鲤鱼' },
      { v: 'b', t: '通宵守岁观赏烟花' }
    ],
    optsVi: [
      { v: 'a', t: 'Cúng ông Công ông Táo và thả cá chép' },
      { v: 'b', t: 'Thức trắng đêm đón giao thừa ngắm pháo hoa' }
    ],
    correct: 'a',
    expZh: '解析：腊月二十三是灶神节，民间习惯准备供品并放生鲤鱼送灶王爷上天禀报。',
    expVi: 'Giải thích: Ngày 23 tháng Chạp là ngày cúng tiễn Táo quân cưỡi cá chép về trời báo cáo việc trần gian.'
  },
  {
    id: 'q3',
    qZh: '3. 越南北方春节最具代表性的传统节庆花卉是？',
    qVi: '3. Loài hoa đặc trưng tiêu biểu nhất của ngày Tết miền Bắc Việt Nam là gì?',
    optsZh: [
      { v: 'a', t: '桃花（粉红或绯红）' },
      { v: 'b', t: '向日葵' }
    ],
    optsVi: [
      { v: 'a', t: 'Hoa đào (hồng phai hoặc bích đào)' },
      { v: 'b', t: 'Hoa hướng dương' }
    ],
    correct: 'a',
    expZh: '解析：北方新春常伴微寒细雨，家庭偏爱摆放象征吉祥生机的桃花。',
    expVi: 'Giải thích: Miền Bắc se lạnh đón Tết cùng những cành đào thắm tượng trưng cho sinh sôi, may mắn.'
  },
  {
    id: 'q4',
    qZh: '4. “岁末团年饭”通常是指什么时候全家共进的晚餐？',
    qVi: '4. "Bữa cơm tất niên" thường diễn ra vào thời gian nào?',
    optsZh: [
      { v: 'a', t: '除夕下午或傍晚' },
      { v: 'b', t: '春节后的第一个周末' }
    ],
    optsVi: [
      { v: 'a', t: 'Chiều tối ngày 30 Tết (Đêm trừ tịch)' },
      { v: 'b', t: 'Cuối tuần đầu tiên sau kỳ nghỉ Tết' }
    ],
    correct: 'a',
    expZh: '解析：除夕下午，全家人祭请祖先回家过年后，共进辞旧迎新的团年饭。',
    expVi: 'Giải thích: Chiều 30 Tết sau khi làm lễ cúng gia tiên, cả nhà quây quần bên mâm cơm ấm cúng nhất năm.'
  },
  {
    id: 'q5',
    qZh: '5. 春节长辈向晚辈派发“利是红包”，主要寄托了什么心愿？',
    qVi: '5. Người lớn mừng tuổi bao lì xì đỏ cho con cháu mang ngụ ý gì?',
    optsZh: [
      { v: 'a', t: '希望孩子多去商场买玩具' },
      { v: 'b', t: '祝愿晚辈在新的一年健康平安、学业聪明' }
    ],
    optsVi: [
      { v: 'a', t: 'Mong muốn trẻ đi mua nhiều đồ chơi' },
      { v: 'b', t: 'Cầu chúc con cháu bình an, khỏe mạnh, học hành giỏi giang' }
    ],
    correct: 'b',
    expZh: '解析：红包不在于金额多少，而在红封寄托的吉祥辟邪与健康成长祝愿。',
    expVi: 'Giải thích: Ý nghĩa của phong bao lì xì là trao gửi may mắn, cầu chúc sức khỏe và chăm ngoan.'
  },
  {
    id: 'q6',
    qZh: '6. 越南南方春节家家户户最钟爱的年花是？',
    qVi: '6. Loài hoa được nhà nhà yêu mến chưng Tết ở miền Nam Việt Nam là gì?',
    optsZh: [
      { v: 'a', t: '黄梅花' },
      { v: 'b', t: '樱花' }
    ],
    optsVi: [
      { v: 'a', t: 'Hoa mai vàng' },
      { v: 'b', t: 'Hoa anh đào' }
    ],
    correct: 'a',
    expZh: '解析：南方阳光充足，五瓣金黄梅花象征富贵荣华与繁荣兴旺。',
    expVi: 'Giải thích: Miền Nam chan hòa nắng ấm, hoa mai vàng 5 cánh tượng trưng cho phú quý, phát tài.'
  },
  {
    id: 'q7',
    qZh: '7. 越南人在农历正月初一有“冲地迎首客”习俗，其含义是？',
    qVi: '7. Phong tục "xông đất" ngày Mùng 1 Tết ở Việt Nam có ý nghĩa gì?',
    optsZh: [
      { v: 'a', t: '新年首位访客的品行性格被认为会影响全家一年的运势' },
      { v: 'b', t: '大家一起到庭院翻土种地' }
    ],
    optsVi: [
      { v: 'a', t: 'Người đầu tiên bước vào chúc Tết sẽ đem lại may mắn cho gia chủ suốt cả năm' },
      { v: 'b', t: 'Cùng nhau ra vườn xới đất trồng cây' }
    ],
    correct: 'a',
    expZh: '解析：越南人非常重视正月初一进门的第一位客人，常邀请性格和顺的亲朋好友。',
    expVi: 'Giải thích: Người Việt tin rằng người xông đất hợp tuổi, tốt tính sẽ đem lại phúc lộc cho cả gia đình.'
  },
  {
    id: 'q8',
    qZh: '8. 越南北方与南方最具代表性的春节传统粽子分别是什么？',
    qVi: '8. Hai món bánh truyền thống tiêu biểu nhất của miền Bắc và miền Nam là gì?',
    optsZh: [
      { v: 'a', t: '汉堡包与比萨饼' },
      { v: 'b', t: '北方为传统方形方粽，南方多为传统圆柱形圆筒粽' }
    ],
    optsVi: [
      { v: 'a', t: 'Bánh mì kẹp và bánh pizza' },
      { v: 'b', t: 'Miền Bắc là Bánh chưng vuông, miền Nam là Bánh tét tròn' }
    ],
    correct: 'b',
    expZh: '解析：方形方粽包裹大地之恩，圆形圆筒粽寓意圆满包容，是越南春节不可或缺的灵魂美食。',
    expVi: 'Giải thích: Bánh chưng vuông vắn tượng trưng cho Đất, bánh tét tròn đầy bao bọc yêu thương.'
  }
];

// ==================== 5. DỮ LIỆU BÀI TẬP TỔNG HỢP (PHẦN 08) ====================
const practiceData = {
  fill: [
    {
      qZh: '1. 春节是全家人团聚的日子，除夕夜大家围坐在一起吃________。',
      qVi: '1. Tết là dịp đoàn tụ gia đình, chiều 30 mọi người quây quần ăn ________.',
      options: ['岁末团年饭', '桃花', '压岁钱'],
      ans: '岁末团年饭'
    },
    {
      qZh: '2. 春节前夕，家家户户打扫庭院房间，寓意________迎接新年。',
      qVi: '2. Trước Tết, mọi nhà quét dọn tinh tươm, ngụ ý ________ đón chào năm mới.',
      options: ['辞旧迎新', '长途旅游', '参加考试'],
      ans: '辞旧迎新'
    },
    {
      qZh: '3. 农历腊月二十三，越南家庭有供奉红鲤鱼、恭送________的习俗。',
      qVi: '3. Ngày 23 tháng Chạp âm lịch, người Việt có tục thả cá chép tiễn ________.',
      options: ['灶神', '客人', '祖先'],
      ans: '灶神'
    },
    {
      qZh: '4. 正月初一到初三，人们走亲访友，向长辈与老师________。',
      qVi: '4. Mùng 1 đến mùng 3, mọi người thăm hỏi họ hàng và ________ người lớn, thầy cô.',
      options: ['拜年', '扫地', '开工'],
      ans: '拜年'
    },
    {
      qZh: '5. 在越南南方，茶几上常摆放盛有番荔枝、椰子、木瓜与芒果的________。',
      qVi: '5. Ở miền Nam, trên bàn thường bày mâm mãng cầu, dừa, đu đủ, xoài gọi là ________.',
      options: ['五果盘', '年货箱', '茶具套'],
      ans: '五果盘'
    }
  ],

  tf: [
    {
      qZh: '1. 越南春节的日期是依照农历（阴历）来计算推算的。',
      qVi: '1. Ngày Tết Nguyên Đán của Việt Nam được tính theo Âm lịch.',
      optionsZh: ['正确', '错误'],
      optionsVi: ['Đúng', 'Sai'],
      ans: '正确'
    },
    {
      qZh: '2. 越南北方和南方在春节所摆设的花卉与年菜完全没有任何差异。',
      qVi: '2. Hoa chưng Tết và mâm cỗ Tết ở miền Bắc và miền Nam hoàn toàn giống hệt nhau.',
      optionsZh: ['正确', '错误'],
      optionsVi: ['Đúng', 'Sai'],
      ans: '错误'
    },
    {
      qZh: '3. 越南传统方粽以柊叶包裹糯米、绿豆与猪肉，呈四方形。',
      qVi: '3. Bánh chưng gói bằng lá dong, bên trong có gạo nếp, đỗ xanh và thịt lợn, hình vuông.',
      optionsZh: ['正确', '错误'],
      optionsVi: ['Đúng', 'Sai'],
      ans: '正确'
    },
    {
      qZh: '4. 现代越南年轻人在春节完全不保留穿奥黛拍照或给亲友拜年的习俗。',
      qVi: '4. Giới trẻ Việt Nam hiện đại không còn giữ thói quen mặc áo dài chụp ảnh hay chúc Tết.',
      optionsZh: ['正确', '错误'],
      optionsVi: ['Đúng', 'Sai'],
      ans: '错误'
    },
    {
      qZh: '5. 春节所承载的家庭团圆、敬祖感恩是越南民族永恒的核心价值观。',
      qVi: '5. Tinh thần đoàn viên gia đình và biết ơn tổ tiên là giá trị cốt lõi bất biến của Tết Việt.',
      optionsZh: ['正确', '错误'],
      optionsVi: ['Đúng', 'Sai'],
      ans: '正确'
    }
  ],

  match: [
    {
      word: '团圆',
      qZh: '1. “团圆” (tuányuán) 在春节语境中的核心含义是：',
      qVi: '1. Nghĩa tiếng Việt của từ “团圆” (tuányuán) là:',
      optionsZh: ['全家相聚，共享天伦', '外出远行，游历名胜', '商场购物，购置家具'],
      optionsVi: ['đoàn tụ, sum họp', 'cúng tổ tiên', 'chúc Tết'],
      ansZh: '全家相聚，共享天伦',
      ansVi: 'đoàn tụ, sum họp'
    },
    {
      word: '祭祖',
      qZh: '2. “祭祖” (jìzǔ) 的核心文化行为与心愿是：',
      qVi: '2. Nghĩa tiếng Việt của từ “祭祖” (jìzǔ) là:',
      optionsZh: ['虔诚设案，缅怀先人', '购买新衣，走访友人', '外出聚餐，游览春景'],
      optionsVi: ['cúng bái tổ tiên', 'tiền lì xì', 'bữa cơm tất niên'],
      ansZh: '虔诚设案，缅怀先人',
      ansVi: 'cúng bái tổ tiên'
    },
    {
      word: '冲地',
      qZh: '3. “冲地” (chōngdì) 是指正月初一的什么传统习俗：',
      qVi: '3. Nghĩa tiếng Việt của từ “冲地” (chōngdì) là:',
      optionsZh: ['迎接新年的第一位贺岁访客', '清扫房屋庭院，清除尘垢', '乘船前往江河放生红鲤鱼'],
      optionsVi: ['xông đất đầu năm', 'quét dọn nhà cửa', 'đi chợ hoa'],
      ansZh: '迎接新年的第一位贺岁访客',
      ansVi: 'xông đất đầu năm'
    },
    {
      word: '利是红包',
      qZh: '4. “利是红包” (lìshì hóngbāo) 在春节期间象征着：',
      qVi: '4. Nghĩa tiếng Việt của từ “利是红包” là:',
      optionsZh: ['健康平安与吉祥好运的祝愿', '商业往来的货款与薪酬结算', '节日借贷与金钱交易'],
      optionsVi: ['phong bao lì xì đỏ', 'hoa đào', 'mâm ngũ quả'],
      ansZh: '健康平安与吉祥好运的祝愿',
      ansVi: 'phong bao lì xì đỏ'
    },
    {
      word: '方粽',
      qZh: '5. “方粽” (fāngzòng) 的主要原料与外形特征是：',
      qVi: '5. Nghĩa tiếng Việt của từ “方粽” (fāngzòng) là:',
      optionsZh: ['以柊叶包裹糯米绿豆猪肉呈四方形', '以面粉烘烤的面包配果酱', '以鲜鱼与海鲜制作的清蒸糕点'],
      optionsVi: ['Bánh chưng xanh vuông', 'Bánh tét', 'Mứt gừng'],
      ansZh: '以柊叶包裹糯米绿豆猪肉呈四方形',
      ansVi: 'Bánh chưng xanh vuông'
    }
  ],

  reading: [
    {
      qZh: '1. “临近春节，在外工作和求学的人们纷纷踏上返乡之路。”这句话表达了：',
      qVi: '1. Câu trên diễn đạt ý nghĩa gì?',
      optionsZh: ['人们渴望回家与家人团圆相聚', '人们准备去异国他乡工作'],
      optionsVi: ['Mọi người mong mỏi trở về sum họp cùng gia đình', 'Mọi người chuẩn bị ra nước ngoài làm việc'],
      ans: '人们渴望回家与家人团圆相聚'
    },
    {
      qZh: '2. “祝您在新的一年里阖家平安，万事如意，学业精进！”这是一句：',
      qVi: '2. Câu trên thuộc thể loại nào?',
      optionsZh: ['新春吉祥祝福语', '商业促销广告'],
      optionsVi: ['Lời chúc mừng năm mới tốt lành', 'Mẩu quảng cáo mua sắm'],
      ans: '新春吉祥祝福语'
    },
    {
      qZh: '3. “北方偏爱绯红桃花，南方钟爱灿烂黄梅，各地习俗各具风采。”说明了：',
      qVi: '3. Câu trên thể hiện điều gì?',
      optionsZh: ['越南南北地区具有丰富多彩的地域民俗特色', '越南各地的春节没有任何区别'],
      optionsVi: ['Văn hóa Tết Việt Nam phong phú, đậm đà bản sắc vùng miền', 'Tết ở khắp nơi trên đất nước không hề có khác biệt'],
      ans: '越南南北地区具有丰富多彩的地域民俗特色'
    }
  ]
};

// ==================== 6. DỮ LIỆU LÌ XÌ MAY MẮN ====================
const hongbaoGifts = [
  {
    targetZh: '全家与长辈适用',
    targetVi: 'Dành chúc ông bà, cha mẹ',
    idiomZh: '阖家平安 · 万事如意',
    idiomVi: 'Hợp Gia Bình An · Vạn Sự Như Ý',
    py: 'Héjiā píng\'ān · Wànshì rúyì',
    meaningZh: '祝愿全家老少健康平安，一切心愿皆能顺遂如意。',
    meaningVi: 'Chúc cả nhà dồi dào sức khỏe, bình an và mọi việc đều thuận lợi.',
    greetZh: '祝爷爷奶奶、爸爸妈妈新春快乐，身体健康，阖家平安！',
    greetVi: 'Chúc ông bà, cha mẹ năm mới vui vẻ, sức khỏe dồi dào, gia đình an khang!'
  },
  {
    targetZh: '学生与青年适用',
    targetVi: 'Dành chúc học sinh, sinh viên',
    idiomZh: '学业进步 · 金榜题名',
    idiomVi: 'Học Nghiệp Tiến Bộ · Kim Bảng Đề Danh',
    py: 'Xuéyè jìnbù · Jīnbǎng tímíng',
    meaningZh: '祝愿在求学道路上不断精进，考试取得优异佳绩。',
    meaningVi: 'Chúc việc học ngày càng tiến bộ, thi cử đỗ đạt như ý.',
    greetZh: '新的一年祝你学业进步，天天开心，诸事顺意！',
    greetVi: 'Năm mới chúc bạn học hành tiến bộ, mỗi ngày đều vui tươi, vạn sự hanh thông!'
  },
  {
    targetZh: '职场与事业适用',
    targetVi: 'Dành chúc công việc, sự nghiệp',
    idiomZh: '大展宏图 · 步步高升',
    idiomVi: 'Đại Triển Hồng Đồ · Bộ Bộ Cao Thăng',
    py: 'Dàzhǎn hóngtú · Bùbù gāoshēng',
    meaningZh: '祝愿在事业上施展才华抱负，工作蒸蒸日上。',
    meaningVi: 'Chúc sự nghiệp phát triển rực rỡ, công danh ngày càng thăng tiến.',
    greetZh: '祝你在新的一年里工作顺利，事业大展宏图，步步高升！',
    greetVi: 'Chúc bạn năm mới công việc suôn sẻ, sự nghiệp thăng hoa, gặt hái thành công!'
  },
  {
    targetZh: '新春通用祝福',
    targetVi: 'Lời chúc thịnh vượng đầu năm',
    idiomZh: '辞旧迎新 · 吉星高照',
    idiomVi: 'Từ Cựu Nghênh Tân · Cát Tinh Cao Chiếu',
    py: 'Cí jiù yíng xīn · Jíxīng gāozhào',
    meaningZh: '告别旧年烦恼，迎来新岁祥瑞，福运连绵不断。',
    meaningVi: 'Khép lại năm cũ, đón chào năm mới muôn điều may mắn và phúc lộc.',
    greetZh: '祝大家新年大吉，辞旧迎新，吉星高照，笑口常开！',
    greetVi: 'Chúc mọi người năm mới đại cát, vạn điều như ý, luôn ngập tràn tiếng cười!'
  },
  {
    targetZh: '经商朋友适用',
    targetVi: 'Dành chúc kinh doanh, buôn bán',
    idiomZh: '生意兴隆 · 财源广进',
    idiomVi: 'Sinh Ý Hưng Long · Tài Nguyên Quảng Tiến',
    py: 'Shēngyì xīnglóng · Cáiyuán guǎngjìn',
    meaningZh: '祝愿买卖兴旺红火，四方来财，财运亨通。',
    meaningVi: 'Chúc kinh doanh hồng phát, buôn may bán đắt, tài lộc dồi dào.',
    greetZh: '新春之际，祝您的店铺生意兴隆，财源广进，万象更新！',
    greetVi: 'Đầu xuân năm mới, chúc cửa hàng mua may bán đắt, tài lộc hanh thông!'
  }
];

// ==================== 7. DỮ LIỆU CHÂN TRANG: THÀNH VIÊN VÀ TÀI LIỆU ====================
const teamMembers = [
  { name: 'TRẦN THỊ THỦY NGỌC', id: '23DH741295', roleZh: '项目统筹与协调', roleVi: 'Nhóm trưởng & Điều phối' },
  { name: 'NGUYỄN THỊ HỒNG HƯƠNG', id: '22DH742640', roleZh: '网页设计与制作', roleVi: 'Thiết kế & Lập trình web' },
  { name: 'HỒ NHẬT THÀNH', id: '23DH742988', roleZh: '中文内容编写', roleVi: 'Biên soạn nội dung tiếng Trung' },
  { name: 'TRƯƠNG KIM THƯ', id: '23DH743023', roleZh: '资料收集与整理', roleVi: 'Thu thập & Nghiên cứu tư liệu' },
  { name: 'PHẠM HOÀNG NGỌC ANH', id: '22DH740075', roleZh: '语言校对与测试', roleVi: 'Hiệu đính & Kiểm thử ngôn ngữ' }
];

const referencesData = [
  'Vietnam National Authority of Tourism. A traveller’s guide to Tet holiday. (vietnam.travel)',
  'Vietnam National Authority of Tourism. Tet: Tradition, Reunion & Taste. (vietnam.travel)',
  'Vietnam National Authority of Tourism. Worship of Ancestor Custom in Vietnam.',
  'Vietnam National Authority of Tourism. Lễ tết. Việt Nam – Đất nước Con người.',
  'Vietnam Government Portal. Spirit of Viet Nam consecrated in traditional Tet customs.',
  'Vietnam News Agency (VNA). Lunar New Year – biggest traditional holiday in Viet Nam.'
];

// ==================== 8. CÁC HÀM XỬ LÝ GIAO DIỆN & ĐỔI NGÔN NGỮ ====================

// Đặt ngôn ngữ (100% tiếng Trung hoặc 100% tiếng Việt)
function setLanguage(lang) {
  currentLang = lang;
  try {
    localStorage.setItem('tet_culture_lang', lang);
  } catch (e) {}

  document.documentElement.lang = (lang === 'zh') ? 'zh-CN' : 'vi';

  // Cập nhật trạng thái nút chuyển đổi
  document.getElementById('langZh').classList.toggle('active', lang === 'zh');
  document.getElementById('langVi').classList.toggle('active', lang === 'vi');

  // Cập nhật các phần tử mang data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Cập nhật các phần tử mang data-i18n-html
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Cập nhật tiêu đề đếm ngược
  const cdTitle = document.getElementById('cdTitle');
  if (cdTitle) cdTitle.textContent = translations[lang]['hero.cdTitle'];

  // Cập nhật nút tốc độ đọc
  const btnSpeed = document.getElementById('btnSpeed');
  if (btnSpeed) {
    btnSpeed.textContent = (speechRate === 1.0) ? translations[lang]['bar.speedNormal'] : translations[lang]['bar.speedSlow'];
  }

  // Tái hiển thị các khu vực động
  renderVocabFilters();
  renderVocab();
  updateFlashcardUI();
  renderBasicQuiz();
  renderPractice();
  renderFooter();
  bindKeywordClicks();
}

// Bật/tắt hiển thị dòng Pinyin
function togglePinyin() {
  document.body.classList.toggle('show-pinyin');
  const btn = document.getElementById('btnPinyin');
  const active = document.body.classList.contains('show-pinyin');
  btn.classList.toggle('active', active);
}

// Bật/tắt tốc độ đọc (1.0x vs 0.75x)
function toggleSpeechRate() {
  speechRate = (speechRate === 1.0) ? 0.75 : 1.0;
  const btn = document.getElementById('btnSpeed');
  btn.textContent = (speechRate === 1.0) ? translations[currentLang]['bar.speedNormal'] : translations[currentLang]['bar.speedSlow'];
}

// Phát âm Web Speech API (tự động nhận diện zh-CN hoặc vi-VN theo chế độ ngôn ngữ đang chọn)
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

  // Cố gắng chọn voice tự nhiên theo ngôn ngữ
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

// ==================== 9. ĐỒNG HỒ ĐẾM NGƯỢC ĐẾN TẾT NGUYÊN ĐÁN 2027 ====================
function initCountdown() {
  // Mùng 1 Tết Đinh Mùi: 06/02/2027 Dương lịch (00:00:00 UTC+7)
  const targetTime = new Date('2027-02-06T00:00:00+07:00').getTime();

  function update() {
    const now = new Date().getTime();
    const diff = targetTime - now;

    if (diff <= 0) {
      document.getElementById('cdDays').textContent = '00';
      document.getElementById('cdHours').textContent = '00';
      document.getElementById('cdMins').textContent = '00';
      document.getElementById('cdSecs').textContent = '00';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent = String(d).padStart(2, '0');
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
  const item = vocabData.find(v => v.zh.includes(kwText) || kwText.includes(v.zh)) || {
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

  // Vị trí hiển thị
  const rect = targetEl.getBoundingClientRect();
  let left = rect.left;
  let top = rect.bottom + window.scrollY + 8;

  if (left + 310 > window.innerWidth) {
    left = window.innerWidth - 320;
  }
  if (left < 10) left = 10;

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
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');

  title.textContent = (currentLang === 'zh') ? data.titleZh : data.titleVi;
  body.innerHTML = (currentLang === 'zh') ? data.contentZh : data.contentVi;

  modal.classList.add('open');
}

function closeDetailModal() {
  const modal = document.getElementById('detailModal');
  if (modal) modal.classList.remove('open');
}

// ==================== 12. PHẦN 07: QUẢN LÝ TỪ VỰNG & FLASHCARD 3D ====================
let currentCategory = 'all';
let currentFlashcardIndex = 0;
let learnedVocabIds = JSON.parse(localStorage.getItem('learned_tet_vocab') || '[]');

function getCategories() {
  return [
    { key: 'all', zh: '全部词汇 (20)', vi: 'Tất cả (20)' },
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

function renderVocab() {
  const tbody = document.getElementById('vocabTbody');
  const thead = document.getElementById('vocabThead');
  const mobileList = document.getElementById('vocabMobileList');
  if (!tbody || !thead) return;

  // Cập nhật tiêu đề bảng theo ngôn ngữ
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
      <th>Ví dụ & Phát âm</th>
      <th>Trạng thái học</th>
    `;
  }

  const list = getFilteredVocab();

  // 1. Bảng biểu truyền thống trên màn hình lớn (Desktop Table)
  tbody.innerHTML = list.map(item => {
    const isLearned = learnedVocabIds.includes(item.id);
    return `
      <tr class="${isLearned ? 'learned-row' : ''}">
        <td>
          <b>${item.zh}</b>
          <button type="button" class="tts-btn" onclick="speakText('${item.zh}', '${item.meaningVi}')" title="发音">🔊</button>
        </td>
        <td style="color:var(--red);font-weight:600">${item.py}</td>
        <td>${currentLang === 'zh' ? item.meaningZh : item.meaningVi}</td>
        <td>
          <div class="vocab-ex">${currentLang === 'zh' ? item.exZh : item.exVi}</div>
          <button type="button" class="tts-btn" style="margin-top:4px" onclick="speakText('${item.exZh}', '${item.exVi}')">🔊 ${currentLang === 'zh' ? '听例句' : 'Nghe ví dụ'}</button>
        </td>
        <td>
          <button type="button" class="check-learned ${isLearned ? 'done' : ''}" onclick="toggleLearned(${item.id})">
            ${isLearned ? (currentLang === 'zh' ? '✓ 已掌握' : '✓ Đã thuộc') : (currentLang === 'zh' ? '+ 标为掌握' : '+ Đánh dấu')}
          </button>
        </td>
      </tr>
    `;
  }).join('');

  // 2. Thẻ từ vựng di động trên màn hình nhỏ (Mobile Cards - Thay thế hoàn toàn bảng)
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
                <button type="button" class="tts-btn" onclick="speakText('${item.zh}', '${item.meaningVi}')" title="发音">🔊</button>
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
              <button type="button" class="tts-btn" onclick="speakText('${item.exZh}', '${item.exVi}')">🔊 ${currentLang === 'zh' ? '听例句' : 'Nghe'}</button>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // Thống kê số từ đã thuộc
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
  localStorage.setItem('learned_tet_vocab', JSON.stringify(learnedVocabIds));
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
    markBtn.textContent = isLearned ? (currentLang === 'zh' ? '✓ 已掌握' : '✓ Đã thuộc') : (currentLang === 'zh' ? '+ 标记掌握' : '+ Đánh dấu');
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
  if (sentenceMode) {
    speakText(item.exZh, item.exVi);
  } else {
    speakText(item.zh, item.meaningVi);
  }
}

function toggleCurrentCardLearned() {
  const list = getFilteredVocab();
  if (list.length === 0) return;
  const item = list[currentFlashcardIndex];
  toggleLearned(item.id);
}

// ==================== 13. RÚT LÌ XÌ MAY MẮN ====================
let currentHongbaoIndex = 0;

function drawHongbao() {
  const env = document.getElementById('hbEnvelope');
  if (env) {
    env.classList.remove('shaking');
    void env.offsetWidth; // trigger reflow
    env.classList.add('shaking');
  }

  let next = Math.floor(Math.random() * hongbaoGifts.length);
  if (next === currentHongbaoIndex) {
    next = (next + 1) % hongbaoGifts.length;
  }
  currentHongbaoIndex = next;
  const gift = hongbaoGifts[currentHongbaoIndex];

  document.getElementById('hbTarget').textContent = (currentLang === 'zh') ? gift.targetZh : gift.targetVi;
  document.getElementById('hbIdiom').textContent = (currentLang === 'zh') ? gift.idiomZh : gift.idiomVi;
  document.getElementById('hbPy').textContent = gift.py;
  document.getElementById('hbMeaning').textContent = (currentLang === 'zh') ? gift.meaningZh : gift.meaningVi;
  document.getElementById('hbGreet').textContent = (currentLang === 'zh') ? ('实用拜年句：' + gift.greetZh) : ('Mẫu câu chúc Tết: ' + gift.greetVi);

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

  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('hbCopyBtn');
    const oldText = btn.textContent;
    btn.textContent = (currentLang === 'zh') ? '✓ 已复制！' : '✓ Đã sao chép!';
    setTimeout(() => { btn.textContent = oldText; }, 1800);
  });
}

function scrollToHongbao() {
  const area = document.getElementById('hongbaoArea');
  if (area) {
    area.scrollIntoView({ behavior: 'smooth' });
    drawHongbao();
  }
}

// ==================== 14. PHẦN 07: BÀI KIỂM TRA TRẮC NGHIỆM (8 CÂU) ====================
function renderBasicQuiz() {
  const container = document.getElementById('basicQuizQuestions');
  if (!container) return;

  container.innerHTML = quizQuestions.map((q, idx) => {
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

  quizQuestions.forEach(q => {
    const selected = document.querySelector(`input[name="${q.id}"]:checked`);
    const expEl = document.getElementById(`exp_${q.id}`);

    // Xóa màu cũ
    document.querySelectorAll(`label[id^="opt_${q.id}_"]`).forEach(l => {
      l.classList.remove('correct-opt', 'wrong-opt');
    });

    if (selected) {
      answered++;
      const isRight = (selected.value === q.correct);
      if (isRight) {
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
  if (answered < quizQuestions.length) {
    out.textContent = (currentLang === 'zh')
      ? `你已回答 ${answered}/8 题，请完成所有题目后再提交。`
      : `Bạn đã trả lời ${answered}/8 câu, vui lòng hoàn thành tất cả các câu trước khi nộp bài.`;
    out.style.color = 'var(--red)';
    return;
  }

  out.style.color = 'var(--green)';
  if (currentLang === 'zh') {
    out.textContent = `测验成绩：${score} / 8 分！${score === 8 ? '太棒了！全部回答正确，你已经完全掌握了越南春节核心文化！' : score >= 6 ? '表现优异！继续复习错题，巩固文化知识！' : '再接再厉，建议重读各章节后再挑战一次！'}`;
  } else {
    out.textContent = `Kết quả: ${score} / 8 điểm! ${score === 8 ? 'Xuất sắc! Bạn đã trả lời chính xác tất cả các câu hỏi văn hóa Tết!' : score >= 6 ? 'Làm bài rất tốt! Hãy xem lại các câu giải thích để nhớ lâu hơn.' : 'Hãy đọc lại nội dung các phần và thử làm lại nhé!'}`;
  }
}

function resetBasic() {
  document.querySelectorAll('#basicQuiz input[type="radio"]').forEach(i => i.checked = false);
  document.querySelectorAll('.q-explain').forEach(e => e.classList.remove('visible'));
  document.querySelectorAll('.option').forEach(o => o.classList.remove('correct-opt', 'wrong-opt'));
  const out = document.getElementById('basic-result');
  if (out) out.textContent = '';
}

// ==================== 15. PHẦN 08: TRUNG TÂM LUYỆN TẬP TỔNG HỢP ====================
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
      <p>${currentLang === 'zh' ? '判断下列说法是否符合越南春节传统。' : 'Xác định các nhận định sau là Đúng hay Sai.'}</p>
      ${practiceData.tf.map((item, idx) => `
        <div class="practice-q">
          ${currentLang === 'zh' ? item.qZh : item.qVi}<br>
          <select id="p_tf_${idx}">
            <option value="">${currentLang === 'zh' ? '-- 请判断 --' : '-- Chọn Đúng/Sai --'}</option>
            ${(currentLang === 'zh' ? item.optionsZh : item.optionsVi).map((opt, oIdx) => `
              <option value="${item.optionsZh[oIdx]}">${opt}</option>
            `).join('')}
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
      <p>${currentLang === 'zh' ? '阅读文化例句，选择最恰当的含义阐释。' : 'Đọc câu văn và chọn lời diễn giải chính xác nhất.'}</p>
      ${practiceData.reading.map((item, idx) => `
        <div class="practice-q">
          ${currentLang === 'zh' ? item.qZh : item.qVi}<br>
          <select id="p_reading_${idx}">
            <option value="">${currentLang === 'zh' ? '-- 请选择解释 --' : '-- Chọn diễn giải --'}</option>
            ${(currentLang === 'zh' ? item.optionsZh : item.optionsVi).map((opt, oIdx) => `
              <option value="${item.optionsZh[oIdx]}">${opt}</option>
            `).join('')}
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
  evaluateGroup('p_tf', practiceData.tf, (currentLang === 'zh') ? 'ansZh' : 'ans');
  evaluateGroup('p_match', practiceData.match, (currentLang === 'zh') ? 'ansZh' : 'ansVi');
  evaluateGroup('p_reading', practiceData.reading, 'ans');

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
  document.querySelectorAll('.field-hint').forEach(h => h.textContent = '');
  const out = document.getElementById('practice-result');
  if (out) out.textContent = '';
}

// ==================== 16. CHÂN TRANG ====================
function renderFooter() {
  // Footer đã được rút gọn thanh lịch
}

// ==================== 17. 课堂互动展示 · 翻牌猜图游戏 (PICTURE PUZZLE GAME) ====================
const gameRounds = [
  {
    id: 0,
    nameZh: '越南传统方粽',
    nameVi: 'Bánh chưng xanh vuông vắn',
    descZh: '北方传统方粽，以翠绿柊叶包裹糯米、绿豆与猪肉，象征广袤大地与养育之恩。',
    descVi: 'Món bánh truyền thống hình vuông gói bằng lá dong, tượng trưng cho Đất Mẹ và lòng biết ơn tổ tiên.',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Banh_chung_vuong.jpg/960px-Banh_chung_vuong.jpg',
    questions: [
      {
        qZh: '1. 农历腊月二十三，越南民间有什么重要习俗？',
        qVi: '1. Ngày 23 tháng Chạp ở Việt Nam có phong tục quan trọng nào?',
        optionsZh: ['供奉红鲤鱼、恭送灶神升天', '通宵守岁放鞭炮'],
        optionsVi: ['Thả cá chép tiễn ông Táo về trời', 'Thức trắng đêm đốt pháo'],
        correct: 0
      },
      {
        qZh: '2. 越南民间流传正月初一到初三的传统是：“初一拜父，初二拜母，初三拜...”？',
        qVi: '2. Câu tục ngữ: "Mùng 1 Tết Cha, mùng 2 Tết Mẹ, mùng 3 Tết..."?',
        optionsZh: ['老师', '朋友'],
        optionsVi: ['Thầy', 'Bạn bè'],
        correct: 0
      },
      {
        qZh: '3. 长辈向晚辈派发装在红封里的“利是红包”，主要寄托了什么心愿？',
        qVi: '3. Người lớn mừng tuổi bao lì xì đỏ cho con cháu mang ngụ ý gì?',
        optionsZh: ['祝愿健康平安、学业聪明', '鼓励孩子去商场买玩具'],
        optionsVi: ['Cầu chúc sức khỏe bình an, học hành giỏi giang', 'Khuyến khích con đi mua đồ chơi'],
        correct: 0
      },
      {
        qZh: '4. 越南春节主要按照哪一种历法进行推算？',
        qVi: '4. Tết Nguyên Đán Việt Nam được tính theo loại lịch nào?',
        optionsZh: ['传统农历（阴历）', '国际公历（阳历）'],
        optionsVi: ['Âm lịch (Nông lịch)', 'Dương lịch (Công lịch)'],
        correct: 0
      }
    ]
  },
  {
    id: 1,
    nameZh: '新春粉红桃花',
    nameVi: 'Sắc hoa đào thắm ngày Tết',
    descZh: '越南北方最喜爱的报春年花，粉红花瓣为新春带来勃勃生机与吉祥。',
    descVi: 'Sắc hoa biểu tượng của mùa xuân miền Bắc, mang lại sinh khí và may mắn cho năm mới.',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Hoa_%C4%91%C3%A0o.JPG/960px-Hoa_%C4%91%C3%A0o.JPG',
    questions: [
      {
        qZh: '1. 越南北方在春节期间家家户户最喜爱摆放什么花？',
        qVi: '1. Loài hoa đặc trưng ngày Tết miền Bắc Việt Nam là gì?',
        optionsZh: ['桃花', '菊花'],
        optionsVi: ['Hoa đào', 'Hoa cúc'],
        correct: 0
      },
      {
        qZh: '2. 越南南方在春节期间盛开的金黄色年花叫什么？',
        qVi: '2. Loài hoa vàng rực rỡ đặc trưng miền Nam ngày Tết là gì?',
        optionsZh: ['黄梅花', '郁金香'],
        optionsVi: ['Hoa mai vàng', 'Hoa tulip'],
        correct: 0
      },
      {
        qZh: '3. 在越南十二生肖文化中，用什么动物代替了兔子？',
        qVi: '3. Trong 12 con giáp Việt Nam, con giáp nào thay thế cho con Thỏ?',
        optionsZh: ['猫（猫年）', '羊（羊年）'],
        optionsVi: ['Con Mèo (năm Mão)', 'Con Dê (năm Mùi)'],
        correct: 0
      },
      {
        qZh: '4. 除夕傍晚，全家人聚在一起吃的辞旧迎新晚宴叫什么？',
        qVi: '4. Chiều tối 30 Tết, cả nhà sum họp ăn bữa cơm gì?',
        optionsZh: ['岁末团年饭', '清晨早点'],
        optionsVi: ['Bữa cơm tất niên chiều 30 Tết', 'Bữa điểm tâm sáng'],
        correct: 0
      }
    ]
  },
  {
    id: 2,
    nameZh: '文庙书法先生与新春求字',
    nameVi: 'Phố ông đồ & Phong tục xin chữ đầu xuân',
    descZh: '越南人民在新春前往文庙向书法家求取吉祥汉字，祈愿学业进步、家庭平安。',
    descVi: 'Người dân xin chữ đầu xuân tại Văn Miếu, gửi gắm ước nguyện học hành tấn tới, gia đạo bình an.',
    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Ong_do_Van_Mieu.JPG/960px-Ong_do_Van_Mieu.JPG',
    questions: [
      {
        qZh: '1. 正月初一第一位走进家门的客人，越南民间称作什么？',
        qVi: '1. Vị khách đầu tiên bước vào chúc Tết gia đình được gọi là gì?',
        optionsZh: ['冲地迎首客', '扫地出门'],
        optionsVi: ['Xông đất đầu năm', 'Quét nhà'],
        correct: 0
      },
      {
        qZh: '2. 哪一种传统菜肴在越语中取谐音“过去的艰难困苦快快过去”？',
        qVi: '2. Món ăn truyền thống nào mang ngụ ý "nỗi khổ cực mau qua"?',
        optionsZh: ['苦瓜酿肉汤', '炸薯条'],
        optionsVi: ['Canh khổ qua nhồi thịt', 'Khoai tây chiên'],
        correct: 0
      },
      {
        qZh: '3. 年轻人在春节期间喜爱穿什么传统服饰去花市打卡拍照？',
        qVi: '3. Giới trẻ thích mặc trang phục truyền thống nào đi dạo đường hoa?',
        optionsZh: ['传统奥黛', '厚重羽绒服'],
        optionsVi: ['Áo dài truyền thống', 'Áo khoác lông vũ'],
        correct: 0
      },
      {
        qZh: '4. 春节前夕家家户户打扫庭院擦拭神坛，寓意着什么？',
        qVi: '4. Trước Tết mọi nhà quét dọn nhà cửa, bàn thờ mang ý nghĩa gì?',
        optionsZh: ['辞旧迎新，除旧纳吉', '准备搬迁新家'],
        optionsVi: ['Tiễn năm cũ, đón chào năm mới may mắn', 'Chuẩn bị dọn nhà đi nơi khác'],
        correct: 0
      }
    ]
  }
];

let currentGameRound = 0;
let revealedTiles = [false, false, false, false];

function playSuccessChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
      gain.gain.setValueAtTime(0.25, ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.3);
      osc.start(ctx.currentTime + i * 0.08);
      osc.stop(ctx.currentTime + i * 0.08 + 0.35);
    });
  } catch(e) {}
}

function initGame() {
  switchGameRound(0);
}

function switchGameRound(idx) {
  currentGameRound = idx;
  revealedTiles = [false, false, false, false];
  const round = gameRounds[currentGameRound];

  // Cập nhật ảnh nền bí mật
  const img = document.getElementById('gameSecretImg');
  if (img) img.src = round.img;

  // Cập nhật nhãn vòng chơi
  const badge = document.getElementById('gameRoundBadge');
  if (badge) {
    badge.textContent = (currentLang === 'zh')
      ? `第 ${currentGameRound + 1} 轮 / 共 3 轮`
      : `Vòng ${currentGameRound + 1} / 3 vòng`;
  }

  // Cập nhật nút active
  for (let i = 0; i < 3; i++) {
    const btn = document.getElementById(`btnRound${i}`);
    if (btn) btn.classList.toggle('active', i === currentGameRound);
  }

  // Khôi phục trạng thái 4 mảnh ghép
  for (let i = 0; i < 4; i++) {
    const tile = document.getElementById(`tile_${i}`);
    if (tile) tile.classList.remove('revealed');
  }

  const status = document.getElementById('gameStatusText');
  if (status) {
    status.textContent = (currentLang === 'zh')
      ? '请在上方选择一个数字方块，开始回答问题！'
      : 'Hãy chọn một ô số ở trên để bắt đầu trả lời câu hỏi!';
    status.style.color = 'var(--deep)';
  }
}

function clickTile(tileIdx) {
  if (revealedTiles[tileIdx]) return;
  const round = gameRounds[currentGameRound];
  const qData = round.questions[tileIdx];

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
      <button type="button" class="tts-btn" onclick="speakText('${qData.qZh}', '${qData.qVi}')">🔊 ${currentLang === 'zh' ? '朗读' : 'Nghe'}</button>
    </div>
    <div class="game-options-list">
      ${opts.map((opt, oIdx) => `
        <button type="button" class="game-opt-btn" onclick="answerTileQuestion(${tileIdx}, ${oIdx})">
          ${String.fromCharCode(65 + oIdx)}. ${opt}
        </button>
      `).join('')}
    </div>
    <div id="gameAnswerFeedback" style="font-size:13.5px;font-weight:700;margin-top:6px"></div>
  `;

  modal.classList.add('open');
  // Đọc câu hỏi
  speakText(qData.qZh, qData.qVi);
}

function closeGameModal() {
  const modal = document.getElementById('gameModal');
  if (modal) modal.classList.remove('open');
}

function answerTileQuestion(tileIdx, optionIdx) {
  const round = gameRounds[currentGameRound];
  const qData = round.questions[tileIdx];
  const fb = document.getElementById('gameAnswerFeedback');

  if (optionIdx === qData.correct) {
    // Đúng!
    fb.style.color = 'var(--green)';
    fb.textContent = (currentLang === 'zh') ? '✓ 回答正确！拼图正在揭开……' : '✓ Chính xác! Mảnh ghép đang mở ra……';
    playSuccessChime();

    setTimeout(() => {
      closeGameModal();
      revealTile(tileIdx);
    }, 800);
  } else {
    // Sai!
    fb.style.color = 'var(--red)';
    fb.textContent = (currentLang === 'zh') ? '✗ 回答错误，再思考一下哦！' : '✗ Chưa chính xác, hãy suy nghĩ thêm nhé!';
  }
}

function revealTile(tileIdx) {
  revealedTiles[tileIdx] = true;
  const tile = document.getElementById(`tile_${tileIdx}`);
  if (tile) tile.classList.add('revealed');

  const status = document.getElementById('gameStatusText');
  const count = revealedTiles.filter(Boolean).length;

  if (count === 4) {
    revealGameAnswer();
  } else {
    if (status) {
      status.textContent = (currentLang === 'zh')
        ? `太棒了！已揭开 ${count} / 4 块拼图。有同学猜出是什么了吗？`
        : `Tuyệt vời! Đã mở ${count} / 4 mảnh ghép. Đã ai đoán ra bức tranh chưa?`;
      status.style.color = 'var(--green)';
    }
  }
}

function revealGameAnswer() {
  // Lật mở toàn bộ 4 mảnh
  for (let i = 0; i < 4; i++) {
    revealedTiles[i] = true;
    const tile = document.getElementById(`tile_${i}`);
    if (tile) tile.classList.add('revealed');
  }

  const round = gameRounds[currentGameRound];
  playSuccessChime();

  const status = document.getElementById('gameStatusText');
  if (status) {
    status.innerHTML = (currentLang === 'zh')
      ? `🎉 揭晓答案：<b>${round.nameZh}</b>！${round.descZh}`
      : `🎉 Đáp án chính xác: <b>${round.nameVi}</b>! ${round.descVi}`;
    status.style.color = 'var(--red)';
  }

  // Phát âm tên bức tranh
  speakText(round.nameZh + '。' + round.descZh, round.nameVi + '. ' + round.descVi);
}

function resetCurrentGameRound() {
  switchGameRound(currentGameRound);
}

// ==================== 18. SỰ KIỆN THANH CUỘN & MENU DI ĐỘNG ====================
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

    // Nhấp ra ngoài menu để tự động đóng trên di động
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menuBtn) {
        nav.classList.remove('open');
        menuBtn.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Scroll Progress Bar & ScrollSpy
  const sections = document.querySelectorAll('section[id], main#home');
  const navLinks = document.querySelectorAll('.nav a');

  window.addEventListener('scroll', () => {
    const st = window.scrollY;
    const dh = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (st / dh) * 100;
    if (progressBar) progressBar.style.width = progress + '%';

    // Nút về đầu trang
    if (backTop) {
      if (st > 400) {
        backTop.classList.add('show');
      } else {
        backTop.classList.remove('show');
      }
    }

    // ScrollSpy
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

// ==================== 19. KHỞI TẠO TOÀN BỘ KHI TRANG TẢI XONG ====================
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initScrollAndNav();
  initGame();
  setLanguage(currentLang); // Khởi tạo giữ nguyên ngôn ngữ đã lưu từ localStorage
});
