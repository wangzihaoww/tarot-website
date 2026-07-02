import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { drawCards } from '../utils/tarotUtils';
import type { DrawnCard } from '../types';
import TarotCard from '../components/Card/TarotCard';
import './HomePage.css';

export default function HomePage() {
  const [dailyCard, setDailyCard] = useState<DrawnCard | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('daily-card');
    const storedDate = localStorage.getItem('daily-card-date');
    const today = new Date().toDateString();

    if (stored && storedDate === today) {
      try {
        const parsed = JSON.parse(stored);
        setDailyCard(parsed);
        setRevealed(true);
      } catch {
        drawNewCard();
      }
    } else {
      drawNewCard();
    }
  }, []);

  const drawNewCard = () => {
    const cards = drawCards(1);
    setDailyCard(cards[0]);
    // Don't auto-reveal, let user click
  };

  const handleReveal = () => {
    if (!dailyCard) return;
    setRevealed(true);
    const today = new Date().toDateString();
    localStorage.setItem('daily-card', JSON.stringify(dailyCard));
    localStorage.setItem('daily-card-date', today);
  };

  const spreads = [
    { to: '/reading/single', icon: '🔮', name: '每日一牌', desc: '抽一张牌，获取今日指引' },
    { to: '/reading/three-card', icon: '✨', name: '三张牌阵', desc: '过去·现在·未来' },
    { to: '/reading/celtic-cross', icon: '🌟', name: '凯尔特十字', desc: '十张牌深度解读' },
  ];

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-icon">🔮</span>
            神秘塔罗
          </h1>
          <p className="hero-subtitle">探索命运之轮，聆听宇宙的低语</p>
          <p className="hero-desc">
            塔罗牌是古老的智慧工具，通过78张神秘卡牌，
            帮助你洞察过去、理解现在、预见未来。
          </p>
          <Link to="/reading/single" className="hero-cta">
            ✨ 开始你的第一次占卜
          </Link>
        </div>
        <div className="hero-visual">
          <div className="hero-cards-animation">
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                className="hero-floating-card"
                style={{
                  animationDelay: `${i * 0.5}s`,
                  transform: `rotate(${(i - 1.5) * 8}deg) translateY(${Math.abs(i - 1.5) * 15}px)`,
                }}
              >
                <div className="mini-tarot">
                  <div className="mini-tarot-inner">
                    <span>{['☀️', '🌙', '⭐', '🪄'][i]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Card */}
      <section className="daily-section">
        <h2>🌅 今日塔罗</h2>
        {dailyCard ? (
          <div className="daily-card-area">
            <div onClick={!revealed ? handleReveal : undefined}>
              <TarotCard
                card={dailyCard.card}
                isRevealed={revealed}
                isReversed={dailyCard.isReversed}
                size="large"
                onClick={!revealed ? handleReveal : undefined}
              />
            </div>
            {!revealed && (
              <p className="daily-hint">👆 点击卡牌，揭晓今日能量</p>
            )}
            {revealed && (
              <div className="daily-reading">
                <h3>
                  {dailyCard.card.nameZh}
                  <span className={`orientation-tag ${dailyCard.isReversed ? 'rev' : ''}`}>
                    {dailyCard.isReversed ? '逆位' : '正位'}
                  </span>
                </h3>
                <div className="daily-keywords">
                  {(dailyCard.isReversed ? dailyCard.card.keywordsReversed : dailyCard.card.keywords).map(k => (
                    <span key={k} className="daily-keyword">{k}</span>
                  ))}
                </div>
                <p className="daily-meaning">
                  {dailyCard.isReversed ? dailyCard.card.descriptionReversed : dailyCard.card.description}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="daily-loading">
            <div className="loading-spinner">🔮</div>
            <p>正在连接宇宙能量...</p>
          </div>
        )}
      </section>

      {/* Spreads */}
      <section className="spreads-section">
        <h2>📜 占卜牌阵</h2>
        <div className="spreads-grid">
          {spreads.map(s => (
            <Link key={s.to} to={s.to} className="spread-card">
              <span className="spread-card-icon">{s.icon}</span>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Browse Deck */}
      <section className="browse-section">
        <div className="browse-content">
          <h2>🃏 探索完整牌库</h2>
          <p>浏览全部78张塔罗牌，了解每张牌的深层含义</p>
          <Link to="/deck" className="browse-btn">浏览牌库 →</Link>
        </div>
      </section>
    </div>
  );
}
