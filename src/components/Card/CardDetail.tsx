import { useEffect } from 'react';
import type { TarotCard as TarotCardType } from '../../types';
import TarotCard from './TarotCard';
import './CardDetail.css';

interface CardDetailProps {
  card: TarotCardType;
  onClose: () => void;
}

export default function CardDetail({ card, onClose }: CardDetailProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="card-detail-overlay" onClick={onClose}>
      <div className="card-detail-modal" onClick={e => e.stopPropagation()}>
        <button className="card-detail-close" onClick={onClose}>✕</button>

        <div className="card-detail-content">
          <div className="card-detail-visual">
            <TarotCard card={card} isRevealed size="large" />
          </div>

          <div className="card-detail-info">
            <h2 className="card-detail-title">
              {card.nameZh}
              <span className="card-detail-name-en">{card.name}</span>
            </h2>

            <div className="card-detail-meta">
              <span className="meta-tag">{card.arcana === 'major' ? '大阿卡纳' : '小阿卡纳'}</span>
              {card.suit && <span className="meta-tag suit-tag">
                {card.suit === 'wands' ? '🪄 权杖' : card.suit === 'cups' ? '🏆 圣杯' : card.suit === 'swords' ? '⚔️ 宝剑' : '🪙 星币'}
              </span>}
              {card.element && <span className="meta-tag element-tag">
                {card.element === 'fire' ? '🔥 火' : card.element === 'water' ? '💧 水' : card.element === 'air' ? '💨 风' : '🌿 土'}
              </span>}
            </div>

            <div className="card-detail-meaning">
              <h3>🔼 正位关键词</h3>
              <div className="keywords">
                {card.keywords.map(k => <span key={k} className="keyword">{k}</span>)}
              </div>
              <p className="meaning-text">{card.description}</p>
            </div>

            <div className="card-detail-meaning reversed-meaning">
              <h3>🔽 逆位关键词</h3>
              <div className="keywords">
                {card.keywordsReversed.map(k => <span key={k} className="keyword keyword-rev">{k}</span>)}
              </div>
              <p className="meaning-text">{card.descriptionReversed}</p>
            </div>

            <div className="card-detail-symbolism">
              <h3>🔮 象征意义</h3>
              <p>{card.symbolism}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
