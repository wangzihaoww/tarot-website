import type { SpreadConfig } from '../types';

export const spreads: SpreadConfig[] = [
  {
    type: 'single',
    name: 'Single Card',
    nameZh: '每日一牌',
    description: '抽一张牌，获取当天的指引和能量提示。适合日常反思和冥想。',
    cardCount: 1,
    positions: [
      { name: 'Today\'s Energy', nameZh: '今日能量', description: '今天围绕你的核心能量和主题' }
    ]
  },
  {
    type: 'three-card',
    name: 'Three Card Spread',
    nameZh: '三张牌阵',
    description: '经典的三张牌阵，揭示过去的影响、现在的状况和未来的可能。',
    cardCount: 3,
    positions: [
      { name: 'Past', nameZh: '过去', description: '影响当前状况的过去事件或模式' },
      { name: 'Present', nameZh: '现在', description: '当前的核心状况或挑战' },
      { name: 'Future', nameZh: '未来', description: '基于当前路径的可能发展方向' }
    ]
  },
  {
    type: 'celtic-cross',
    name: 'Celtic Cross',
    nameZh: '凯尔特十字',
    description: '最全面的塔罗牌阵，从十个维度深度解读你的问题，揭示隐藏的影响和可能的结果。',
    cardCount: 10,
    positions: [
      { name: 'Present', nameZh: '现状', description: '当前状况的核心' },
      { name: 'Challenge', nameZh: '挑战', description: '横跨在你面前的挑战或障碍' },
      { name: 'Past', nameZh: '过去', description: '影响现状的过去基础' },
      { name: 'Future', nameZh: '近期未来', description: '即将到来的近期影响' },
      { name: 'Above', nameZh: '目标', description: '你意识层面的目标或期望' },
      { name: 'Below', nameZh: '潜意识', description: '潜意识中的深层驱动力' },
      { name: 'Advice', nameZh: '建议', description: '你在这个情况中的角色和建议' },
      { name: 'Environment', nameZh: '环境', description: '外部环境和他人的影响' },
      { name: 'Hopes & Fears', nameZh: '希望与恐惧', description: '你的希望、恐惧和内在期望' },
      { name: 'Outcome', nameZh: '结果', description: '按照当前路径发展的最终结果' }
    ]
  }
];
