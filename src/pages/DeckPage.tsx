import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { getAllCards } from '../utils/tarotUtils';
import type { TarotCard as TarotCardType } from '../types';
import CardGrid from '../components/Deck/CardGrid';
import CardFilter from '../components/Deck/CardFilter';
import CardDetail from '../components/Card/CardDetail';
import './DeckPage.css';

export default function DeckPage() {
  const { id } = useParams<{ id: string }>();
  const [arcanaFilter, setArcanaFilter] = useState<'all' | 'major' | 'minor'>('all');
  const [suitFilter, setSuitFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState<TarotCardType | null>(null);

  const allCards = useMemo(() => getAllCards(), []);

  const filteredCards = useMemo(() => {
    return allCards.filter(card => {
      if (arcanaFilter === 'major' && card.arcana !== 'major') return false;
      if (arcanaFilter === 'minor' && card.arcana !== 'minor') return false;
      if (arcanaFilter !== 'major' && suitFilter !== 'all' && card.suit !== suitFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return card.nameZh.includes(q) || card.name.toLowerCase().includes(q) ||
          card.keywords.some(k => k.includes(q));
      }
      return true;
    });
  }, [allCards, arcanaFilter, suitFilter, searchQuery]);

  // Open detail from URL param
  useState(() => {
    if (id) {
      const card = allCards.find(c => c.id === parseInt(id));
      if (card) setSelectedCard(card);
    }
  });

  return (
    <div className="deck-page">
      <div className="deck-page-header">
        <h1>🃏 牌库</h1>
        <p className="deck-count">{filteredCards.length} 张牌</p>
      </div>

      <CardFilter
        arcanaFilter={arcanaFilter}
        suitFilter={suitFilter}
        searchQuery={searchQuery}
        onArcanaChange={(val) => { setArcanaFilter(val); if (val === 'major') setSuitFilter('all'); }}
        onSuitChange={setSuitFilter}
        onSearchChange={setSearchQuery}
      />

      <CardGrid cards={filteredCards} onCardClick={setSelectedCard} />

      {selectedCard && (
        <CardDetail card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </div>
  );
}
