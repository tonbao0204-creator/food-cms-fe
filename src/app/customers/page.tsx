'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { api } from '@/lib/api';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCustomers() {
      const res = await api.get('/customers');
      if (res.ok) setCustomers(res.data.data);
      setLoading(false);
    }
    loadCustomers();
  }, []);

  return (
    <div className="layout-wrapper">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2>Quản lý khách hàng</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Danh sách khách hàng đã đăng ký trên hệ thống.</p>
          </div>
          <button className="btn" style={{ width: 'auto', padding: '0.6rem 1.2rem' }}>
            + Thêm khách hàng
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Họ tên</th>
                <th>Số điện thoại</th>
                <th>Địa chỉ</th>
                <th>Ngày tạo</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>Đang tải...</td></tr>
              ) : customers.length > 0 ? customers.map(customer => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td style={{ fontWeight: '600' }}>{customer.fullName}</td>
                  <td>{customer.phoneNumber || '–'}</td>
                  <td>{customer.address || '–'}</td>
                  <td>{new Date(customer.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', marginRight: '1rem' }}>Sửa</button>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>Xóa</button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>Không có khách hàng nào</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
