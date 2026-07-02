import type { TarotCard as TarotCardType } from '../../types';
import TarotCard from '../Card/TarotCard';
import './CardGrid.css';

interface CardGridProps {
  cards: TarotCardType[];
  onCardClick: (card: TarotCardType) => void;
}

export default function CardGrid({ cards, onCardClick }: CardGridProps) {
  return (
    <div className="card-grid">
      {cards.map((card, index) => (
        <div
          key={card.id}
          className="card-grid-item"
          style={{ animationDelay: `${index * 0.03}s` }}
        >
          <TarotCard
            card={card}
            isRevealed
            onClick={() => onCardClick(card)}
            size="medium"
          />
        </div>
      ))}
      {cards.length === 0 && (
        <div className="card-grid-empty">
          <p>🔮 没有找到匹配的牌</p>
          <span>试试调整筛选条件</span>
        </div>
      )}
    </div>
  );
}
