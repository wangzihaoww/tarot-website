import './CardFilter.css';

interface CardFilterProps {
  arcanaFilter: 'all' | 'major' | 'minor';
  suitFilter: string;
  searchQuery: string;
  onArcanaChange: (val: 'all' | 'major' | 'minor') => void;
  onSuitChange: (val: string) => void;
  onSearchChange: (val: string) => void;
}

export default function CardFilter({
  arcanaFilter, suitFilter, searchQuery,
  onArcanaChange, onSuitChange, onSearchChange,
}: CardFilterProps) {
  return (
    <div className="card-filter">
      <div className="filter-row">
        <div className="filter-group">
          <button
            className={`filter-btn ${arcanaFilter === 'all' ? 'active' : ''}`}
            onClick={() => onArcanaChange('all')}
          >全部</button>
          <button
            className={`filter-btn ${arcanaFilter === 'major' ? 'active' : ''}`}
            onClick={() => onArcanaChange('major')}
          >大阿卡纳</button>
          <button
            className={`filter-btn ${arcanaFilter === 'minor' ? 'active' : ''}`}
            onClick={() => onArcanaChange('minor')}
          >小阿卡纳</button>
        </div>

        {arcanaFilter !== 'major' && (
          <div className="filter-group">
            <button
              className={`filter-btn ${suitFilter === 'all' ? 'active' : ''}`}
              onClick={() => onSuitChange('all')}
            >全部花色</button>
            <button
              className={`filter-btn ${suitFilter === 'wands' ? 'active' : ''}`}
              onClick={() => onSuitChange('wands')}
            >🪄 权杖</button>
            <button
              className={`filter-btn ${suitFilter === 'cups' ? 'active' : ''}`}
              onClick={() => onSuitChange('cups')}
            >🏆 圣杯</button>
            <button
              className={`filter-btn ${suitFilter === 'swords' ? 'active' : ''}`}
              onClick={() => onSuitChange('swords')}
            >⚔️ 宝剑</button>
            <button
              className={`filter-btn ${suitFilter === 'pentacles' ? 'active' : ''}`}
              onClick={() => onSuitChange('pentacles')}
            >🪙 星币</button>
          </div>
        )}
      </div>

      <div className="filter-search">
        <input
          type="text"
          placeholder="🔍 搜索牌名..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
    </div>
  );
}
