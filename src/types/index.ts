export type Arcana = 'major' | 'minor';
export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Element = 'fire' | 'water' | 'air' | 'earth';
export type ReadingType = 'single' | 'three-card' | 'celtic-cross';

export interface TarotCard {
  id: number;
  name: string;
  nameZh: string;
  arcana: Arcana;
  suit?: Suit;
  number: number;
  keywords: string[];
  keywordsReversed: string[];
  description: string;
  descriptionReversed: string;
  element?: Element;
  symbolism: string;
  emoji: string;
}

export interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  position: number;
}

export interface SpreadPosition {
  name: string;
  nameZh: string;
  description: string;
}

export interface SpreadConfig {
  type: ReadingType;
  name: string;
  nameZh: string;
  description: string;
  cardCount: number;
  positions: SpreadPosition[];
}
