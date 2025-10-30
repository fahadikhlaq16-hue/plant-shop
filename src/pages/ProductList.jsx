import React from 'react';
import { plants } from '../data/plants';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items || {});

  // group by category
  const grouped = plants.reduce((acc, p) => {
    acc[p.category] = acc[p.category] || [];
    acc[p.category].push(p);
    return acc;
  }, {});

  return (
    <div className="container">
      <h2>Our Plants</h2>
      {Object.keys(grouped).map(cat => (
        <section key={cat} style={{ marginBottom: 20 }}>
          <h3>{cat}</h3>
          <div className="product-grid">
            {grouped[cat].map(p => {
              const inCartQty = cart[p.id]?.qty ?? 0;
              return (
                <div key={p.id} className="product-card">
                  <img
                    src={p.thumbnail}
                    alt={p.name}
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/300x200?text=No+Img'; }}
                  />
                  <h4>{p.name}</h4>
                  <p>${p.price.toFixed(2)}</p>
                  <button
                    onClick={() => dispatch(addToCart(p))}
                    disabled={inCartQty > 0}
                    className={inCartQty > 0 ? 'disabled' : ''}
                  >
                    {inCartQty > 0 ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
