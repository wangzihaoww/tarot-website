import type { TarotCard } from '../types';

export const majorArcana: TarotCard[] = [
  {
    id: 0, name: 'The Fool', nameZh: '愚者', arcana: 'major', number: 0,
    keywords: ['新的开始', '冒险', '天真', '自由', '无限可能'],
    keywordsReversed: ['鲁莽', '粗心', '犹豫不决', '愚蠢'],
    description: '愚者代表新的起点和无限可能。你正站在人生旅程的起点，充满好奇和勇气。这是冒险的时刻，跟随你的直觉，相信宇宙会引导你。不要过度计划，拥抱未知。',
    descriptionReversed: '逆位的愚者暗示你可能在做出鲁莽的决定，或者因为过度乐观而忽略了重要细节。需要停下来思考一下，避免轻率的行动。',
    element: 'air', symbolism: '悬崖边的旅人，肩扛行囊，身旁有小狗相伴，象征信任与直觉的旅程。',
    emoji: '🌟'
  },
  {
    id: 1, name: 'The Magician', nameZh: '魔术师', arcana: 'major', number: 1,
    keywords: ['创造力', '技能', '意志力', '自信', '显化'],
    keywordsReversed: ['欺骗', '操纵', '能力不足', '潜力未开发'],
    description: '魔术师拥有将想法变为现实的能力。你具备所有需要的工具和资源，只需集中意志，就能创造出奇迹。现在是行动的时候，运用你的技能和智慧。',
    descriptionReversed: '逆位的魔术师可能暗示你在滥用你的能力，或者面临技能不足的困境。要警惕欺骗和操纵，确保你的意图是纯粹的。',
    element: 'air', symbolism: '魔术师立于祭坛前，手持权杖指向天空，桌上有圣杯、宝剑、权杖和星币，象征四大元素的掌控。',
    emoji: '🪄'
  },
  {
    id: 2, name: 'The High Priestess', nameZh: '女祭司', arcana: 'major', number: 2,
    keywords: ['直觉', '潜意识', '神秘', '内在智慧', '静候'],
    keywordsReversed: ['压抑情感', '缺乏直觉', '秘密被揭露'],
    description: '女祭司守护着潜意识的奥秘。她邀请你向内探索，倾听内在的声音。答案不在外界，而在你心中。相信你的直觉，保持耐心，等待合适的时机。',
    descriptionReversed: '逆位的女祭司可能意味着你忽视了自己的直觉，或者有隐藏的秘密即将浮出水面。情感被压抑，需要寻找表达的方式。',
    element: 'water', symbolism: '女祭司端坐于两根柱子之间，手持卷轴，脚边有月亮，象征神秘知识和内在智慧。',
    emoji: '🌙'
  },
  {
    id: 3, name: 'The Empress', nameZh: '女皇', arcana: 'major', number: 3,
    keywords: ['丰饶', '母性', '自然', '创造力', '感官享受'],
    keywordsReversed: ['依赖', '创造力受阻', '情感匮乏', '忽视自我'],
    description: '女皇是大地的母亲，象征丰饶与创造。她鼓励你与自然连接，享受生活中的美好事物。创造力正在蓬勃发展，无论是艺术、事业还是孕育新生命。',
    descriptionReversed: '逆位的女皇提醒你关注自我照顾。你可能在过度付出中耗尽了自己，或者创造力受到了阻碍。需要找回内心的平衡。',
    element: 'earth', symbolism: '女皇坐在丰收的田野中，头戴星冠，周围环绕着成熟的麦穗和茂密的森林。',
    emoji: '👑'
  },
  {
    id: 4, name: 'The Emperor', nameZh: '皇帝', arcana: 'major', number: 4,
    keywords: ['权威', '结构', '稳定', '领导力', '秩序'],
    keywordsReversed: ['暴政', '滥用权力', '混乱', '缺乏纪律'],
    description: '皇帝代表秩序与权威。通过建立规则和结构，你能实现稳定和安全。现在是展现领导力的时候，勇敢承担责任，以理性和智慧引导自己和他人。',
    descriptionReversed: '逆位的皇帝可能暗示权力被滥用，或者面对过于僵化的体制。你可能感到失控，需要重新找回内在的秩序。',
    element: 'fire', symbolism: '皇帝端坐于石制王座，手持权杖和宝球，背景是险峻的山脉，象征稳固的权力。',
    emoji: '🏰'
  },
  {
    id: 5, name: 'The Hierophant', nameZh: '教皇', arcana: 'major', number: 5,
    keywords: ['传统', '信仰', '教育', '指引', '精神导师'],
    keywordsReversed: ['反叛', '打破传统', '教条主义', '不服从'],
    description: '教皇代表精神指引和传统智慧。你或许需要寻求导师的帮助，或从已有的知识体系中寻找答案。遵循已有的路径和仪式，它们会带给你安全感。',
    descriptionReversed: '逆位的教皇鼓励你打破传统，寻找自己的精神道路。不要盲从权威，质疑那些不再服务于你的规则和信念。',
    element: 'earth', symbolism: '教皇端坐于圣殿中，两位信徒跪于面前，手持三重十字架，象征精神权威与传承。',
    emoji: '⛪'
  },
  {
    id: 6, name: 'The Lovers', nameZh: '恋人', arcana: 'major', number: 6,
    keywords: ['爱情', '和谐', '选择', '价值观', '结合'],
    keywordsReversed: ['失衡', '分离', '错误选择', '价值观冲突'],
    description: '恋人牌不仅代表爱情关系，更代表重要的选择。你需要听从内心的声音，做出与价值观一致的决定。在关系中，追求真诚与和谐的连接。',
    descriptionReversed: '逆位的恋人暗示关系中的不和谐，或面临艰难的选择。价值观的冲突可能导致分离，需要深入沟通来修复裂痕。',
    element: 'air', symbolism: '天使拉斐尔祝福下方的男女，背景是伊甸园，象征纯真之爱与灵魂的选择。',
    emoji: '💕'
  },
  {
    id: 7, name: 'The Chariot', nameZh: '战车', arcana: 'major', number: 7,
    keywords: ['胜利', '意志力', '决心', '掌控', '前进'],
    keywordsReversed: ['失控', '失败', '攻击性', '方向迷失'],
    description: '战车代表通过意志力和决心取得的胜利。你已经掌握了控制权，正朝着目标全速前进。保持专注，克服内外障碍，成功就在前方。',
    descriptionReversed: '逆位的战车警示你正在失去控制。过于激进的态度可能导致失败，或者你正朝着错误的方向前进。停下来重新评估。',
    element: 'water', symbolism: '战士驾驭黑白双兽的战车，头戴星冠，身披铠甲，象征意志力驾驭对立力量。',
    emoji: '⚔️'
  },
  {
    id: 8, name: 'Strength', nameZh: '力量', arcana: 'major', number: 8,
    keywords: ['勇气', '耐心', '内在力量', '同情', '驯服'],
    keywordsReversed: ['软弱', '自我怀疑', '失控', '缺乏勇气'],
    description: '力量牌显示真正的力量来自内心，而非蛮力。运用耐心、勇气和同情心来克服挑战。你内心的温柔往往比外在的强硬更有力量。',
    descriptionReversed: '逆位的力量牌暗示你正在失去自信，感到脆弱和无力。内在的恐惧可能压倒了你的勇气。需要重新连接你的内在力量源泉。',
    element: 'fire', symbolism: '女子温柔地合上狮子的嘴，头上是无限符号，象征用温柔驯服野性，内在的无限力量。',
    emoji: '🦁'
  },
  {
    id: 9, name: 'The Hermit', nameZh: '隐者', arcana: 'major', number: 9,
    keywords: ['内省', '孤独', '智慧', '指引', '寻找真理'],
    keywordsReversed: ['孤立', '孤独', '逃避', '拒绝建议'],
    description: '隐者举起明灯照亮前路，邀请你暂时退隐，进行内省。独处不是孤独，而是寻找内在智慧的机会。在沉默和冥想中，你会找到答案。',
    descriptionReversed: '逆位的隐者警告过度的孤立。你可能在逃避社交或拒绝他人的帮助。独处变成了孤独，需要重新与外界连接。',
    element: 'earth', symbolism: '老者手提灯笼，拄着拐杖站立于雪山顶峰，象征在孤独中寻求真理之光。',
    emoji: '🏔️'
  },
  {
    id: 10, name: 'Wheel of Fortune', nameZh: '命运之轮', arcana: 'major', number: 10,
    keywords: ['命运', '转折点', '机遇', '循环', '幸运'],
    keywordsReversed: ['厄运', '抵抗改变', '失控', '坏循环'],
    description: '命运之轮在转动，带来不可避免的改变。好运正在靠近，新的循环即将开始。拥抱变化，顺应命运的流动，你正处在关键的转折点上。',
    descriptionReversed: '逆位的命运之轮提醒你，生命有起有落。你可能正经历低谷，但轮子还会转回来。不要抗拒改变，从中学习成长。',
    element: 'fire', symbolism: '巨大的轮盘上刻有神秘符号，四种生物围绕四周，象征命运的无常与宇宙的循环。',
    emoji: '🎡'
  },
  {
    id: 11, name: 'Justice', nameZh: '正义', arcana: 'major', number: 11,
    keywords: ['公正', '真相', '因果', '平衡', '责任'],
    keywordsReversed: ['不公', '偏见', '逃避责任', '不诚实'],
    description: '正义牌提醒你，每一个行动都有其后果。真相终将大白，公平会得到伸张。你需要做出公正的决定，为自己的选择负责。因果法则在运行。',
    descriptionReversed: '逆位的正义可能暗示不公平的待遇，或者你在逃避应负的责任。可能存在偏见和欺骗，需要重新审视事件的真相。',
    element: 'air', symbolism: '正义女神一手持剑一手持天平，端坐于正义殿堂，象征客观公正与因果业力。',
    emoji: '⚖️'
  },
  {
    id: 12, name: 'The Hanged Man', nameZh: '倒吊人', arcana: 'major', number: 12,
    keywords: ['牺牲', '放手', '新视角', '暂停', '臣服'],
    keywordsReversed: ['停滞', '无谓牺牲', '抗拒', '固执'],
    description: '倒吊人邀请你换个角度看世界。暂时的停滞并非坏事，这是反思和成长的时刻。心甘情愿地放手，接受当下的限制，你会获得深刻的洞察。',
    descriptionReversed: '逆位的倒吊人可能表示你在做无谓的牺牲，或者抗拒必要的暂停。固执己见只会延长痛苦，需要学会放手。',
    element: 'water', symbolism: '男子倒吊于T形十字架上，神情平静，头后有光环，象征通过牺牲和换位思考获得觉悟。',
    emoji: '🙃'
  },
  {
    id: 13, name: 'Death', nameZh: '死神', arcana: 'major', number: 13,
    keywords: ['转变', '结束', '新生', '放手', '蜕变'],
    keywordsReversed: ['拒绝改变', '停滞', '恐惧转变', '腐朽'],
    description: '死神牌并非真的死亡，而是深刻转变的象征。旧的事物必须结束，才能为新事物腾出空间。勇敢地放手，接受蜕变，新的生命正在孕育。',
    descriptionReversed: '逆位的死神表示你在抗拒必要的改变。紧抓过去不放只会导致停滞和痛苦。允许自己放下，转变的痛是暂时的。',
    element: 'water', symbolism: '骷髅骑士骑着白马踏过战场，远处太阳在两塔之间升起，象征死亡与重生的永恒循环。',
    emoji: '💀'
  },
  {
    id: 14, name: 'Temperance', nameZh: '节制', arcana: 'major', number: 14,
    keywords: ['平衡', '中庸', '耐心', '调和', '治愈'],
    keywordsReversed: ['极端', '失衡', '过度', '不协调'],
    description: '节制天使教导你中庸之道。通过平衡和调和，你能达成内在的和谐。不要走极端，寻找中间路线。耐心地融合你生活的各个面向，创造美好的炼金术。',
    descriptionReversed: '逆位的节制表示生活失去了平衡。你可能陷入极端行为或不健康的习惯中。需要重新找回节奏和调和。',
    element: 'fire', symbolism: '天使将水在两个杯子间调和倾倒，一脚踏水一脚踏地，象征在两个世界间寻求平衡。',
    emoji: '🕊️'
  },
  {
    id: 15, name: 'The Devil', nameZh: '恶魔', arcana: 'major', number: 15,
    keywords: ['束缚', '物质主义', '欲望', '成瘾', '阴影'],
    keywordsReversed: ['解脱', '释放', '觉醒', '摆脱束缚'],
    description: '恶魔牌揭示了你被什么样的锁链束缚——物质主义、成瘾、不健康的关系或自我限制的信念。面对你的阴影，承认束缚的存在是解脱的第一步。',
    descriptionReversed: '逆位的恶魔是好消息，表示你正在挣脱束缚。觉醒了的力量让你看清自己的锁链，并勇敢地选择自由。',
    element: 'earth', symbolism: '恶魔立于石座上，亚当和夏娃被锁链束缚却神情自若，象征物质欲望和自我的枷锁。',
    emoji: '😈'
  },
  {
    id: 16, name: 'The Tower', nameZh: '高塔', arcana: 'major', number: 16,
    keywords: ['突变', '觉醒', '崩塌', '启示', '解放'],
    keywordsReversed: ['避免灾难', '拒绝改变', '恐惧', '延迟崩塌'],
    description: '高塔的崩塌虽然令人震惊，但它拆除了虚假的结构。你建立在脆弱基础上的东西正在崩塌，为的是让你重新建造更坚固的城堡。闪电带来的启示虽然猛烈，但能让你看清真相。',
    descriptionReversed: '逆位的高塔可能意味着你正在勉强支撑即将崩塌的结构。拖延不可避免的改变只会让最终的崩塌更加痛苦。',
    element: 'fire', symbolism: '闪电击中高塔，火焰燃烧，两人从塔顶坠落，象征突如其来的变革和旧结构的崩塌。',
    emoji: '⚡'
  },
  {
    id: 17, name: 'The Star', nameZh: '星星', arcana: 'major', number: 17,
    keywords: ['希望', '信念', '治愈', '灵感', '宁静'],
    keywordsReversed: ['失望', '绝望', '缺乏信心', '迷失'],
    description: '经历高塔的崩塌后，星星带来了希望和治愈。宇宙正在向你传递爱和光明。保持信念，你的梦想是可能实现的。在宁静中接受灵感的浇灌。',
    descriptionReversed: '逆位的星星暗示你正失去希望和信心。可能感到迷失和失望，但请记住，星星的亮光从未消失——你只需要重新抬起头。',
    element: 'air', symbolism: '裸体女子单膝跪于池边，将两壶水倒入池中和大地，天上有八芒星闪耀，象征希望与灵性滋养。',
    emoji: '⭐'
  },
  {
    id: 18, name: 'The Moon', nameZh: '月亮', arcana: 'major', number: 18,
    keywords: ['幻觉', '恐惧', '潜意识', '直觉', '神秘'],
    keywordsReversed: ['恐惧消散', '真相揭露', '混乱解除', '清醒'],
    description: '月亮照亮了潜意识的黑暗领域。你可能感到迷茫和恐惧，但这些都是幻觉。深入你的潜意识，面对你的恐惧，月光会引导你穿越迷雾。',
    descriptionReversed: '逆位的月亮表示迷雾正在消散，真相逐渐浮现。恐惧和混乱开始减退，你正在获得清晰的视野。',
    element: 'water', symbolism: '月亮照耀下，狼和狗对月嚎叫，龙虾从水中爬出，远处有双塔之间的蜿蜒小径。',
    emoji: '🌕'
  },
  {
    id: 19, name: 'The Sun', nameZh: '太阳', arcana: 'major', number: 19,
    keywords: ['喜悦', '成功', '活力', '启蒙', '温暖'],
    keywordsReversed: ['暂时的挫折', '悲伤', '缺乏活力', '阴云'],
    description: '太阳是塔罗中最积极的牌之一。温暖、光明和成功照耀着你。享受当下的喜悦和活力，你正处在人生的灿烂时刻。与周围分享你的光和热。',
    descriptionReversed: '逆位的太阳仍带着温暖，只是暂时被云层遮挡。你的活力和喜悦受到了一些阻碍，但太阳终会重新照耀。',
    element: 'fire', symbolism: '大太阳照耀下，赤身的孩童骑着白马前行，向日葵绽放，象征纯真的喜悦和生命力。',
    emoji: '☀️'
  },
  {
    id: 20, name: 'Judgement', nameZh: '审判', arcana: 'major', number: 20,
    keywords: ['觉醒', '重生', '召唤', '反思', '宽恕'],
    keywordsReversed: ['自我怀疑', '拒绝召唤', '内疚', '无法释怀'],
    description: '审判天使吹响号角，召唤你觉醒和重生。是时候对过去进行清算和宽恕，回应内在的更高召唤。你正在经历一次深刻的灵性觉醒。',
    descriptionReversed: '逆位的审判表示你在逃避内心的召唤。内疚和自我怀疑可能阻碍了你的重生之路。学会宽恕自己。',
    element: 'fire', symbolism: '天使加百列吹响号角，死者从棺中复活，双臂张开迎接审判，象征灵性的觉醒与新生。',
    emoji: '📯'
  },
  {
    id: 21, name: 'The World', nameZh: '世界', arcana: 'major', number: 21,
    keywords: ['完成', '圆满', '成就', '整合', '旅程终点'],
    keywordsReversed: ['未完成', '延迟', '缺乏完整性', '未闭环'],
    description: '世界牌标志着一个完整周期的结束。你已经达成目标，实现了整合与圆满。庆祝你的成就，同时为新旅程做好准备。你是完整的，与宇宙合一的。',
    descriptionReversed: '逆位的世界暗示某件事尚未完成。你可能离成功只差一步之遥，却因为某些原因未能达成闭环。完成未了之事。',
    element: 'earth', symbolism: '裸身女子在月桂花环中舞蹈，四角有四圣兽守护，象征宇宙的完整与永恒的循环。',
    emoji: '🌍'
  }
];
