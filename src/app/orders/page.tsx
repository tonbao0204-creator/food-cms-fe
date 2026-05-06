'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { api } from '@/lib/api';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      const res = await api.get('/orders');
      if (res.ok) setOrders(res.data.data);
      setLoading(false);
    }
    loadOrders();
  }, []);

  const currency = (n: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

  return (
    <div className="layout-wrapper">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2>Quản lý đơn hàng</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Danh sách các đơn hàng và trạng thái xử lý.</p>
          </div>
          <button className="btn" style={{ width: 'auto', padding: '0.6rem 1.2rem' }}>
            + Tạo đơn hàng
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Ngày đặt</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>Đang tải...</td></tr>
              ) : orders.length > 0 ? orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td style={{ fontWeight: '600' }}>{order.customerName}</td>
                  <td>{currency(order.totalAmount)}</td>
                  <td>
                    <span className={`badge badge-${order.status === 'Completed' ? 'success' : order.status === 'Cancelled' ? 'danger' : 'warning'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.orderDate).toLocaleString('vi-VN')}</td>
                  <td>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', marginRight: '1rem' }}>Chi tiết</button>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--warning)', cursor: 'pointer' }}>Trạng thái</button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>Không có đơn hàng nào</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
