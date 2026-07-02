import { useState, useCallback } from 'react';
import type { DrawnCard } from '../../types';
import { drawCards } from '../../utils/tarotUtils';
import { spreads } from '../../data/spreads';
import TarotCard from '../Card/TarotCard';
import './ReadingLayout.css';

interface ReadingLayoutProps {
  spreadType: string;
}

export default function ReadingLayout({ spreadType }: ReadingLayoutProps) {
  const config = spreads.find(s => s.type === spreadType) || spreads[0];
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [phase, setPhase] = useState<'intro' | 'shuffling' | 'selecting' | 'revealed'>('intro');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleShuffle = useCallback(() => {
    setPhase('shuffling');
    setTimeout(() => {
      const cards = drawCards(config.cardCount);
      setDrawnCards(cards);
      setPhase('selecting');
    }, 1200);
  }, [config.cardCount]);

  const handleReveal = useCallback((index: number) => {
    setSelectedIndex(index);
    setTimeout(() => {
      setPhase('revealed');
    }, 600);
  }, []);

  const handleRevealAll = useCallback(() => {
    setPhase('revealed');
  }, []);

  const handleReset = useCallback(() => {
    setDrawnCards([]);
    setPhase('intro');
    setSelectedIndex(null);
  }, []);

  return (
    <div className="reading-layout">
      <div className="reading-header">
        <h1>{config.nameZh}</h1>
        <p className="reading-desc">{config.description}</p>
      </div>

      {phase === 'intro' && (
        <div className="reading-intro">
          <div className="reading-intro-cards">
            <div className="floating-cards">
              {[0, 1, 2].map(i => (
                <div key={i} className="floating-card" style={{ animationDelay: `${i * 0.3}s` }}>
                  <div className="mini-card-back">✦</div>
                </div>
              ))}
            </div>
          </div>
          <p className="intro-text">
            在心中默想你的问题，准备好后点击下方按钮开始洗牌
          </p>
          <button className="action-btn shuffle-btn" onClick={handleShuffle}>
            🔮 开始洗牌
          </button>
        </div>
      )}

      {phase === 'shuffling' && (
        <div className="reading-shuffling">
          <div className="shuffle-animation">
            <div className="shuffle-card c1">✦</div>
            <div className="shuffle-card c2">★</div>
            <div className="shuffle-card c3">✦</div>
          </div>
          <p className="shuffle-text">宇宙正在回应你的呼唤...</p>
        </div>
      )}

      {(phase === 'selecting' || phase === 'revealed') && (
        <div className="reading-spread-area">
          <div className={`spread-cards spread-${config.type}`}>
            {drawnCards.map((dc, i) => (
              <div key={i} className="spread-position">
                <div className="position-label">{config.positions[i].nameZh}</div>
                <div
                  className={`spread-card-wrapper ${i === selectedIndex || phase === 'revealed' ? 'selected' : ''}`}
                  onClick={() => !drawnCards[i] ? null : phase === 'selecting' && selectedIndex === null ? handleReveal(i) : null}
                >
                  <TarotCard
                    card={dc.card}
                    isRevealed={i === selectedIndex || phase === 'revealed'}
                    isReversed={dc.isReversed}
                    size="medium"
                  />
                </div>
                {phase === 'selecting' && selectedIndex === null && (
                  <button
                    className="reveal-btn-small"
                    onClick={() => handleReveal(i)}
                  >
                    揭示
                  </button>
                )}
              </div>
            ))}
          </div>

          {phase === 'selecting' && selectedIndex === null && (
            <button className="action-btn reveal-all-btn" onClick={handleRevealAll}>
              ✨ 全部揭示
            </button>
          )}

          {phase === 'revealed' && (
            <div className="reading-interpretation">
              <h2>📜 解读</h2>
              {drawnCards.map((dc, i) => (
                <div key={i} className="interpretation-card">
                  <div className="interp-header">
                    <span className="interp-position">{config.positions[i].nameZh}</span>
                    <span className="interp-card-name">
                      {dc.card.nameZh}
                      <span className={`interp-orientation ${dc.isReversed ? 'reversed' : ''}`}>
                        {dc.isReversed ? ' 逆位' : ' 正位'}
                      </span>
                    </span>
                  </div>
                  <p className="interp-desc">{config.positions[i].description}</p>
                  <div className="interp-keywords">
                    {(dc.isReversed ? dc.card.keywordsReversed : dc.card.keywords).map(k => (
                      <span key={k} className={`interp-keyword ${dc.isReversed ? 'rev' : ''}`}>{k}</span>
                    ))}
                  </div>
                  <p className="interp-meaning">
                    {dc.isReversed ? dc.card.descriptionReversed : dc.card.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {phase === 'revealed' && (
            <button className="action-btn reset-btn" onClick={handleReset}>
              🔄 重新占卜
            </button>
          )}
        </div>
      )}
    </div>
  );
}
