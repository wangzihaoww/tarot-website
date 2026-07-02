import './CardBack.css';

export default function CardBack() {
  return (
    <div className="card-back-design">
      <div className="card-back-border" />
      <div className="card-back-inner-border" />
      <div className="card-back-center">
        <div className="card-back-star">★</div>
        <div className="card-back-moon">☽</div>
      </div>
      <div className="card-back-corners">
        <span className="corner tl">✦</span>
        <span className="corner tr">✦</span>
        <span className="corner bl">✦</span>
        <span className="corner br">✦</span>
      </div>
      <div className="card-back-dots" />
    </div>
  );
}
