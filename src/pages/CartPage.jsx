import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItemsArray, selectTotalCount, selectTotalPrice, increaseQty, decreaseQty, deleteItem } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItemsArray);
  const totalItems = useSelector(selectTotalCount);
  const totalPrice = useSelector(selectTotalPrice);

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      <p><strong>Total items:</strong> {totalItems}</p>
      <p><strong>Total price:</strong> ${totalPrice.toFixed(2)}</p>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        items.map(i => (
          <div className="cart-item" key={i.id}>
            <img
              src={i.thumbnail}
              alt={i.name}
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/150?text=No+Img'; }}
            />
            <div style={{ flex: 1 }}>
              <h4>{i.name}</h4>
              <p>Unit price: ${i.price.toFixed(2)}</p>
              <p>Subtotal: ${(i.price * i.qty).toFixed(2)}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button onClick={() => dispatch(decreaseQty(i.id))}>−</button>
              <span>{i.qty}</span>
              <button onClick={() => dispatch(increaseQty(i.id))}>+</button>
              <button onClick={() => dispatch(deleteItem(i.id))}>Delete</button>
            </div>
          </div>
        ))
      )}

      <div style={{ marginTop: 16 }}>
        <button onClick={() => alert('Coming Soon!')}>Checkout</button>
        <Link to="/products"><button style={{ marginLeft: 8 }}>Continue Shopping</button></Link>
      </div>
    </div>
  );
}
