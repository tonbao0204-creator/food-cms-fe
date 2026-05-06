'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { api } from '@/lib/api';

export default function FoodsPage() {
  const [foods, setFoods] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFoods() {
      const res = await api.get('/foods');
      if (res.ok) setFoods(res.data.data);
      setLoading(false);
    }
    loadFoods();
  }, []);

  const currency = (n: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

  return (
    <div className="layout-wrapper">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2>Quản lý sản phẩm</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Danh sách các món ăn và đồ uống trong hệ thống.</p>
          </div>
          <button className="btn" style={{ width: 'auto', padding: '0.6rem 1.2rem' }}>
            + Thêm sản phẩm
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên sản phẩm</th>
                <th>Mô tả</th>
                <th>Giá</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>Đang tải...</td></tr>
              ) : foods.length > 0 ? foods.map(food => (
                <tr key={food.id}>
                  <td>{food.id}</td>
                  <td style={{ fontWeight: '600' }}>{food.name}</td>
                  <td style={{ color: 'var(--text-secondary)', maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {food.description}
                  </td>
                  <td>{currency(food.price)}</td>
                  <td>
                    <span className={`badge badge-${food.isAvailable ? 'success' : 'danger'}`}>
                      {food.isAvailable ? 'Đang bán' : 'Ngừng bán'}
                    </span>
                  </td>
                  <td>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', marginRight: '1rem' }}>Sửa</button>
                    <button style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>Xóa</button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>Không có sản phẩm nào</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
