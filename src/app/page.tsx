'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { api } from '@/lib/api';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    async function loadData() {
      const statsRes = await api.get('/orders/statistics/summary');
      if (statsRes.ok) setStats(statsRes.data.data);

      const ordersRes = await api.get('/orders?pageSize=5');
      if (ordersRes.ok) setRecentOrders(ordersRes.data.data);
    }

    loadData();
  }, [router]);

  const currency = (n: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

  return (
    <div className="layout-wrapper">
      <Sidebar />
      <main className="main-content">
        <header style={{ marginBottom: '2rem' }}>
          <h2>Tổng quan hệ thống</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Chào mừng bạn quay trở lại quản trị hệ thống.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div className="card" style={{ padding: '1.5rem', maxWidth: 'none' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Tổng đơn hàng</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '0.5rem' }}>{stats?.totalOrders || 0}</div>
          </div>
          <div className="card" style={{ padding: '1.5rem', maxWidth: 'none' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Đang chờ xử lý</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '0.5rem', color: 'var(--warning)' }}>{stats?.pendingOrders || 0}</div>
          </div>
          <div className="card" style={{ padding: '1.5rem', maxWidth: 'none' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Đã hoàn thành</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '0.5rem', color: 'var(--success)' }}>{stats?.completedOrders || 0}</div>
          </div>
          <div className="card" style={{ padding: '1.5rem', maxWidth: 'none', background: 'linear-gradient(135deg, var(--card-bg) 0%, rgba(108, 99, 255, 0.1) 100%)' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Doanh thu</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '0.5rem', color: 'var(--primary)' }}>{currency(stats?.totalRevenue || 0)}</div>
          </div>
        </div>

        <div className="card" style={{ maxWidth: 'none', padding: '0' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ margin: 0, fontSize: '1rem' }}>Đơn hàng gần đây</h3>
          </div>
          <div className="table-container" style={{ margin: 0, border: 'none' }}>
            <table>
              <thead>
                <tr>
                  <th>Mã đơn</th>
                  <th>Khách hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                  <th>Ngày đặt</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length > 0 ? recentOrders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.customerName}</td>
                    <td>{currency(order.totalAmount)}</td>
                    <td>
                      <span className={`badge badge-${order.status === 'Completed' ? 'success' : order.status === 'Cancelled' ? 'danger' : 'warning'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{new Date(order.orderDate).toLocaleDateString('vi-VN')}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                      Chưa có dữ liệu đơn hàng
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
