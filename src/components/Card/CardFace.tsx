import type { TarotCard } from '../../types';
import './CardFace.css';

interface CardFaceProps {
  card: TarotCard;
  isReversed: boolean;
}

export default function CardFace({ card, isReversed }: CardFaceProps) {
  const suitColors: Record<string, string> = {
    wands: '#e8734a',
    cups: '#4a90e8',
    swords: '#c9a84c',
    pentacles: '#4ac9a8',
  };

  const suitColor = card.suit ? suitColors[card.suit] : undefined;

  return (
    <div className={`card-face ${isReversed ? 'reversed' : ''}`}>
      <div className="card-face-bg" style={suitColor ? { background: `linear-gradient(180deg, ${suitColor}15 0%, #1a1a3e 40%, #1a1a3e 60%, ${suitColor}15 100%)` } : undefined} />

      {/* Title bar */}
      <div className="card-face-header">
        <span className="card-face-number">
          {card.arcana === 'major' ? (card.number === 0 ? '0' : romanNumeral(card.number)) : card.number}
        </span>
      </div>

      {/* Center emoji / symbol */}
      <div className="card-face-art">
        <span className="card-emoji">{card.emoji}</span>
        {card.arcana === 'major' && (
          <div className="card-major-symbol" />
        )}
        {card.arcana === 'minor' && card.number <= 10 && (
          <div className="card-minor-pips">
            {Array.from({ length: Math.min(card.number, 10) }, (_, i) => (
              <span key={i} className="pip" style={{ color: suitColor }}>{card.emoji}</span>
            ))}
          </div>
        )}
      </div>

      {/* Name */ }
      <div className="card-face-footer">
        <span className="card-face-name">{card.nameZh}</span>
        {card.suit && (
          <span className="card-face-suit" style={{ color: suitColor }}>
            {card.suit === 'wands' ? '权杖' : card.suit === 'cups' ? '圣杯' : card.suit === 'swords' ? '宝剑' : '星币'}
          </span>
        )}
      </div>

      {/* Element indicator */ }
      {card.element && (
        <div className="card-element">
          {card.element === 'fire' ? '🔥' : card.element === 'water' ? '💧' : card.element === 'air' ? '💨' : '🌿'}
        </div>
      )}
    </div>
  );
}

function romanNumeral(n: number): string {
  const romans = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
    'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  return romans[n] || String(n);
}
