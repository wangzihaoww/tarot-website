import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          🔮 神秘塔罗
        </Link>
        <nav className="header-nav">
          <Link to="/" className={isActive('/') && location.pathname === '/' ? 'active' : ''}>首页</Link>
          <Link to="/deck" className={isActive('/deck') ? 'active' : ''}>牌库</Link>
          <Link to="/reading/single" className={isActive('/reading/single') ? 'active' : ''}>每日一牌</Link>
          <Link to="/reading/three-card" className={isActive('/reading/three-card') ? 'active' : ''}>三张牌阵</Link>
          <Link to="/reading/celtic-cross" className={isActive('/reading/celtic-cross') ? 'active' : ''}>凯尔特十字</Link>
        </nav>
      </div>
    </header>
  );
}
