import type { TarotCard } from '../types';

const suitInfo = {
  wands: { name: 'Wands', nameZh: '权杖', element: 'fire' as const, emoji: '🪄' },
  cups: { name: 'Cups', nameZh: '圣杯', element: 'water' as const, emoji: '🏆' },
  swords: { name: 'Swords', nameZh: '宝剑', element: 'air' as const, emoji: '⚔️' },
  pentacles: { name: 'Pentacles', nameZh: '星币', element: 'earth' as const, emoji: '🪙' },
};

const ranks: { number: number; name: string; nameZh: string }[] = [
  { number: 1, name: 'Ace', nameZh: '王牌' },
  { number: 2, name: 'Two', nameZh: '二' },
  { number: 3, name: 'Three', nameZh: '三' },
  { number: 4, name: 'Four', nameZh: '四' },
  { number: 5, name: 'Five', nameZh: '五' },
  { number: 6, name: 'Six', nameZh: '六' },
  { number: 7, name: 'Seven', nameZh: '七' },
  { number: 8, name: 'Eight', nameZh: '八' },
  { number: 9, name: 'Nine', nameZh: '九' },
  { number: 10, name: 'Ten', nameZh: '十' },
  { number: 11, name: 'Page', nameZh: '侍从' },
  { number: 12, name: 'Knight', nameZh: '骑士' },
  { number: 13, name: 'Queen', nameZh: '皇后' },
  { number: 14, name: 'King', nameZh: '国王' },
];

const aceDescriptions: Record<string, { desc: string; rev: string }> = {
  wands: { desc: '权杖王牌象征新灵感的火花和创造力的爆发。一个新的冒险或事业正在召唤你。抓住机遇，满怀热情地开始行动。', rev: '逆位的权杖王牌暗示延迟的开始或缺乏动力。热情消退，新的项目可能面临障碍。' },
  cups: { desc: '圣杯王牌代表新情感的涌现——新的爱情、深厚的友谊或灵性的觉醒。心扉敞开，让爱与喜悦流入你的生命。', rev: '逆位的圣杯王牌暗示情感上的空虚或压抑。新的感情机会被错过，或者情感表达受阻。' },
  swords: { desc: '宝剑王牌象征清晰的思维和新见解。真理之光穿透迷雾，你获得了新的理解和决策能力。用理智之剑斩断困惑。', rev: '逆位的宝剑王牌暗示思维混乱或错误决策。真理被掩盖，需要重新寻找清晰的方向。' },
  pentacles: { desc: '星币王牌代表新的物质机遇——新的工作、投资或财务增长的开始。种子已经播下，耐心培育，收获必将到来。', rev: '逆位的星币王牌暗示错失机会或财务上的挫折。计划被推迟，需要重新评估方向。' },
};

const courtDescriptions: Record<string, Record<string, { desc: string; rev: string }>> = {
  Page: {
    wands: { desc: '权杖侍从象征年轻的热情和探索精神。你正怀抱着新想法，准备踏上冒险之旅。保持好奇心和学习的热情。', rev: '逆位的权杖侍从暗示方向不明或热情消退。计划缺乏成熟的思考，容易半途而废。' },
    cups: { desc: '圣杯侍从代表情感上的新消息或创意灵感。一个浪漫的机会或艺术项目正在靠近。用开放的心去感受和创造。', rev: '逆位的圣杯侍从暗示情感上的不成熟或创意受阻。内心过于敏感或逃避现实的情感。' },
    swords: { desc: '宝剑侍从代表智力上的好奇和寻求真相。你在收集信息，为未来的决策做准备。保持警觉和客观的观察力。', rev: '逆位的宝剑侍从暗示流言蜚语或思维上的懒惰。可能听到不实的信息，需要仔细甄别。' },
    pentacles: { desc: '星币侍从代表学习和实践新技能。这是一个扎实的起点，专注学习能带来未来的物质回报。脚踏实地，步步前行。', rev: '逆位的星币侍从暗示学习上的障碍或缺乏专注。计划被打乱，需要重新规划学习方向。' },
  },
  Knight: {
    wands: { desc: '权杖骑士充满激情和行动力。你正以极大的能量追求目标。迅速行动，但别忘记在热情中保持方向感。', rev: '逆位的权杖骑士暗示冲动和缺乏耐心。热情过于旺盛导致鲁莽行事，需要放慢脚步。' },
    cups: { desc: '圣杯骑士优雅地带来情感上的邀请或好消息。浪漫和创造力正以迷人的方式向你走来。优雅地回应这情感的邀约。', rev: '逆位的圣杯骑士暗示情感上的欺骗或失望。过于理想化的期待导致幻灭。' },
    swords: { desc: '宝剑骑士是敏捷的思想者和行动者。你正以极快的速度推进事务。果断行动，但注意不要因速度而忽视细节。', rev: '逆位的宝剑骑士暗示冲动的决定或攻击性行为。缺乏策略的行动可能导致失败。' },
    pentacles: { desc: '星币骑士是踏实可靠的工作者。你在稳步推进长期目标，耐心和毅力是你最大的资产。坚持不懈终有回报。', rev: '逆位的星币骑士暗示停滞不前或缺乏动力。过于保守导致机会错失，或对工作漠不关心。' },
  },
  Queen: {
    wands: { desc: '权杖皇后自信而温暖，充满生命活力。你正展现出领导力和魅力，同时保持温暖的心。用你的热情感染周围的人。', rev: '逆位的权杖皇后暗示自信过剩变成霸道，或热情被嫉妒取代。需要平衡自我表达和对他人的尊重。' },
    cups: { desc: '圣杯皇后是情感和直觉的大师。你以深切的同情心和理解力关怀他人。信任你的情感智慧，用爱的力量治愈。', rev: '逆位的圣杯皇后暗示情感上的依赖或过度敏感。需要建立健康的情感边界。' },
    swords: { desc: '宝剑皇后具有敏锐的智慧和清晰的判断力。你能理性地分析复杂情况，做出公正的决定。运用你的智力洞察真相。', rev: '逆位的宝剑皇后暗示冷酷的判断或思维上的偏见。可能过于苛刻或封闭自己的情感。' },
    pentacles: { desc: '星币皇后是务实和滋养的典范。你善于创造温暖舒适的环境，同时管理好物质资源。用实际的行动照顾自己和他人。', rev: '逆位的星币皇后暗示财务上的不安全或过度物质主义。需要在物质和精神间寻找平衡。' },
  },
  King: {
    wands: { desc: '权杖国王是远见卓识的领导者。你拥有成熟的经验和坚定的意志，能够将愿景转化为现实。果断行动，以勇气引领他人。', rev: '逆位的权杖国王暗示专制或过高的期望。领导力变成了压制，需要学会倾听和放权。' },
    cups: { desc: '圣杯国王是情感上的大师，兼具同理心和情感控制力。你能在情感风暴中保持平静，用智慧和慈悲引导他人。', rev: '逆位的圣杯国王暗示情感操纵或情绪失控。内在的平静被打破，需要用理智控制情绪波动。' },
    swords: { desc: '宝剑国王代表最高的智力和权威。你以清晰的逻辑和丰富的经验做出公正决策。用你的智慧为更大的善服务。', rev: '逆位的宝剑国王暗示权力的滥用或冷酷的判断。理智变成了无情的工具，需要加入同理心。' },
    pentacles: { desc: '星币国王是物质世界的成功者。你通过勤奋和智慧积累了财富和地位。享受你的成就，同时慷慨分享你的资源。', rev: '逆位的星币国王暗示贪婪或物质上的失败。过度追求财富导致其他生活领域的失衡。' },
  },
};

export const minorArcana: TarotCard[] = [];

let idCounter = 22;

(Object.keys(suitInfo) as Array<keyof typeof suitInfo>).forEach((suitKey) => {
  const suit = suitInfo[suitKey];

  ranks.forEach((rank) => {
    const fullName = `${rank.name} of ${suit.name}`;
    const fullNameZh = `${suit.nameZh}${rank.nameZh}`;
    let description = '';
    let descriptionReversed = '';
    let keywords: string[] = [];
    let keywordsReversed: string[] = [];

    if (rank.number === 1) {
      const aceDesc = aceDescriptions[suitKey];
      description = aceDesc.desc;
      descriptionReversed = aceDesc.rev;
      keywords = ['新开始', '潜力', '礼物', '种子'];
      keywordsReversed = ['错失机会', '延迟', '空虚'];
    } else if (rank.number <= 10) {
      const numKeywords: Record<string, string[][]> = {
        wands: [['规划', '决定'], ['展望', '扩张'], ['庆祝', '和谐'], ['冲突', '竞争'], ['胜利', '认可'], ['防御', '坚持'], ['快速行动', '消息'], ['韧性', '负重'], ['完成', '责任']],
        cups: [['连接', '选择'], ['庆祝', '友谊'], ['沉思', '冷漠'], ['失落', '遗憾'], ['回忆', '怀旧'], ['幻想', '选择'], ['迷茫', '逃避'], ['满足', '离开'], ['情感满足', '喜悦']],
        swords: [['僵局', '选择'], ['心碎', '悲伤'], ['休养', '撤退'], ['失败', '接纳'], ['失败心态', '逃避'], ['过渡', '放下'], ['策略', '欺骗'], ['束缚', '限制'], ['焦虑', '噩梦']],
        pentacles: [['平衡', '适应'], ['团队合作', '规划'], ['技能', '合作'], ['守财', '安全'], ['困难', '担忧'], ['慷慨', '分享'], ['耐心', '评估'], ['勤奋', '精进'], ['收获', '享受']],
      };
      const numKeywordsRev: Record<string, string[][]> = {
        wands: [['缺乏规划', '犹豫'], ['过度扩张', '挫折'], ['缺乏合作', '失败'], ['冲突升级', '内斗'], ['失败', '认输'], ['压力过大', '屈服'], ['慌乱', '延迟'], ['负担过重', '放弃'], ['未完成', '疲惫']],
        cups: [['失衡', '犹豫'], ['过度放纵', '八卦'], ['过度沉思', '重返社会'], ['抓住不放', '新的希望'], ['活在过去', '向前看'], ['缺乏想象', '现实选择'], ['清醒', '找到方向'], ['停滞', '不敢追寻'], ['不满足', '空虚']],
        swords: [['无法决定', '信息不足'], ['恢复', '释放痛苦'], ['无法休息', '重新投入'], ['复活', '新的希望'], ['振作', '寻求帮助'], ['抗拒改变', '停滞'], ['诚实', '真相暴露'], ['自我限制', '释放'], ['恐惧消散', '希望出现']],
        pentacles: [['失衡', '过度支出'], ['不协调', '财务问题'], ['技能不足', '平庸'], ['挥霍', '财务焦虑'], ['恢复', '重拾信心'], ['吝啬', '拒绝分享'], ['不耐烦', '投资失败'], ['缺乏动力', '低质量'], ['收成不佳', '财务损失']],
      };
      keywords = numKeywords[suitKey]?.[rank.number - 2] ?? ['变化', '成长'];
      keywordsReversed = numKeywordsRev[suitKey]?.[rank.number - 2] ?? ['停滞', '阻碍'];
      description = `${fullNameZh}代表${keywords.join('和')}的能量。这张牌邀请你在这个阶段运用${suit.nameZh}的智慧。`;
      descriptionReversed = `逆位的${fullNameZh}暗示${keywordsReversed.join('与')}的挑战。需要重新审视当前的状况，寻找平衡。`;
    } else {
      const courtDesc = courtDescriptions[rank.name]?.[suitKey];
      description = courtDesc?.desc || `${fullNameZh}代表一种成熟的人格特质和能量。`;
      descriptionReversed = courtDesc?.rev || `逆位的${fullNameZh}暗示这种能量的负面表现。`;
      keywords = rank.name === 'Page' ? ['好奇', '新消息', '学习'] : rank.name === 'Knight' ? ['行动', '追求', '冒险'] : rank.name === 'Queen' ? ['成熟', '滋养', '智慧'] : ['权威', '掌控', '成就'];
      keywordsReversed = ['不成熟', '失衡', '极端'];
    }

    minorArcana.push({
      id: idCounter++,
      name: fullName,
      nameZh: fullNameZh,
      arcana: 'minor',
      suit: suitKey,
      number: rank.number,
      keywords,
      keywordsReversed,
      description,
      descriptionReversed,
      element: suit.element,
      symbolism: `${suit.nameZh}花色(${suit.element}元素)，数字${rank.number}。${rank.nameZh}。`,
      emoji: suit.emoji,
    });
  });
});
