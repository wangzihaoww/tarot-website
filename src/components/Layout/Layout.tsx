import type { ReactNode } from 'react';
import Header from './Header';
import StarsBackground from './StarsBackground';
import './Layout.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="layout">
      <StarsBackground />
      <Header />
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>✨ 神秘塔罗 - 探索命运之轮 ✨</p>
      </footer>
    </div>
  );
}
