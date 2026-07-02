import type { TarotCard, DrawnCard } from '../types';
import { majorArcana } from '../data/majorArcana';
import { minorArcana } from '../data/minorArcana';

export function getAllCards(): TarotCard[] {
  return [...majorArcana, ...minorArcana];
}

export function getCardById(id: number): TarotCard | undefined {
  return getAllCards().find(c => c.id === id);
}

export function shuffleDeck(cards: TarotCard[]): TarotCard[] {
  const deck = [...cards];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function drawCards(count: number, deck?: TarotCard[]): DrawnCard[] {
  const sourceDeck = deck || shuffleDeck(getAllCards());
  const shuffled = deck ? shuffleDeck(sourceDeck) : sourceDeck;
  return shuffled.slice(0, count).map((card, index) => ({
    card,
    isReversed: Math.random() > 0.5,
    position: index,
  }));
}

export function getReadingInterpretation(drawnCards: DrawnCard[], positionNames: { nameZh: string; description: string }[]): string[] {
  return drawnCards.map((dc, i) => {
    const pos = positionNames[i];
    const orientation = dc.isReversed ? '逆位' : '正位';
    const description = dc.isReversed ? dc.card.descriptionReversed : dc.card.description;
    return `【${pos.nameZh}】${dc.card.nameZh} ${orientation}\n${pos.description}\n\n${description}\n\n关键词：${(dc.isReversed ? dc.card.keywordsReversed : dc.card.keywords).join('、')}`;
  });
}
