'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{username: string, role: string} | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: '📊' },
    { name: 'Sản phẩm', path: '/foods', icon: '🍔' },
    { name: 'Khách hàng', path: '/customers', icon: '👥' },
    { name: 'Đơn hàng', path: '/orders', icon: '📋' },
  ];

  return (
    <aside className="sidebar">
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <span style={{ fontSize: '1.5rem' }}>🍜</span>
        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Food CMS</span>
      </div>

      <nav style={{ flex: 1 }}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`nav-link ${pathname === item.path ? 'active' : ''}`}
          >
            <span style={{ marginRight: '0.75rem' }}>{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.8rem' }}>
             👤
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>{user?.username || 'Admin'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user?.role || 'Administrator'}</div>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          style={{ width: '100%', padding: '0.5rem', background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)', borderRadius: '6px', cursor: 'pointer', fontSize: '0.875rem' }}
          className="logout-btn"
        >
          Đăng xuất
        </button>
        <style jsx>{`
          .logout-btn {
            color: var(--danger);
            transition: all 0.2s;
          }
          .logout-btn:hover {
            background: rgba(255, 94, 107, 0.1);
          }
        `}</style>
      </div>
    </aside>
  );
}
