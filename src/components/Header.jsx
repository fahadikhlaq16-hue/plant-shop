import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalCount } from '../redux/cartSlice';

export default function Header() {
  const total = useSelector(selectTotalCount);

  return (
    <header>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Link to="/" style={{ fontWeight: 'bold', fontSize: '18px' }}>PlantCo</Link>
      </div>
      <div className="header-links">
        <Link to="/products">Products</Link>
        <Link to="/cart" style={{ marginLeft: 12 }}>🛒 {total}</Link>
      </div>
    </header>
  );
}
