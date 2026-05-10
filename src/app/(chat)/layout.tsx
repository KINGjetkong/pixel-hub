'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageSquare, Grid3X3, TrendingUp, Settings, Users, Sparkles } from 'lucide-react';
import './layout.css';

const navItems = [
  { href: '/chat', label: 'Chat', icon: MessageSquare },
  { href: '/pixel', label: 'Pixel', icon: Grid3X3 },
  { href: '/funnel', label: 'Funnel', icon: TrendingUp },
  { href: '/agents', label: 'Agents', icon: Sparkles },
  { href: '/personas', label: 'Personas', icon: Users },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="layout-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="logo">PIXEL HUB</h1>
          <span className="tagline">AI Agent Platform</span>
        </div>
        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <div className="status-indicator">
            <span className="status-dot" />
            <span>All systems operational</span>
          </div>
        </div>
      </aside>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}