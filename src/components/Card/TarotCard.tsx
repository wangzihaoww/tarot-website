import type { TarotCard as TarotCardType } from '../../types';
import CardBack from './CardBack';
import CardFace from './CardFace';
import './TarotCard.css';

interface TarotCardProps {
  card: TarotCardType;
  isRevealed?: boolean;
  isReversed?: boolean;
  onClick?: () => void;
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

export default function TarotCard({
  card,
  isRevealed = true,
  isReversed = false,
  onClick,
  className = '',
  size = 'medium',
}: TarotCardProps) {
  return (
    <div
      className={`tarot-card ${size} ${onClick ? 'clickable' : ''} ${className}`}
      onClick={onClick}
    >
      <div className={`card-inner ${isRevealed ? 'revealed' : ''}`}>
        <div className="card-front">
          <CardFace card={card} isReversed={isReversed} />
        </div>
        <div className="card-back">
          <CardBack />
        </div>
      </div>
    </div>
  );
}
