import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { increaseQuantity, decreaseQuantity, removeItem, updateQuantity } from '../store/cartSlice';

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality will be available in the next update.');
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <nav className="navbar">
          <div className="navbar-logo"><Link to="/">🌿 Paradise Nursery</Link></div>
          <ul className="navbar-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Plants</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
          <Link to="/cart" className="cart-icon">🛒</Link>
        </nav>
        <div style={{ textAlign: 'center', padding: '80px' }}>
          <h2>Your cart is empty</h2>
          <Link to="/products"><button style={{ padding: '12px 25px', backgroundColor: '#2e7d32', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer' }}>Continue Shopping</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo"><Link to="/">🌿 Paradise Nursery</Link></div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Plants</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
        <Link to="/cart" className="cart-icon">
          🛒 {totalQuantity > 0 && <span className="cart-count">{totalQuantity}</span>}
        </Link>
      </nav>

      <div style={{ maxWidth: '1000px', margin: '30px auto', padding: '20px' }}>
        <h1>Shopping Cart</h1>
        
        <div>
          {cartItems.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '15px', borderBottom: '1px solid #ddd' }}>
              <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
              <div style={{ flex: 2 }}>
                <h3>{item.name}</h3>
                <p>Unit Price: ${item.price}</p>
                <p>Item Total: ${(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => dispatch(increaseQuantity(item.id))} style={{ padding: '5px 10px', cursor: 'pointer' }}>+</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(decreaseQuantity(item.id))} style={{ padding: '5px 10px', cursor: 'pointer' }}>-</button>
                <button onClick={() => dispatch(removeItem(item.id))} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: '30px', textAlign: 'right', paddingTop: '20px', borderTop: '2px solid #ddd' }}>
          <h3>Total Amount: ${calculateCartTotal().toFixed(2)}</h3>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '20px' }}>
            <Link to="/products">
              <button style={{ padding: '12px 25px', backgroundColor: '#666', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer' }}>Continue Shopping</button>
            </Link>
            <button onClick={handleCheckout} style={{ padding: '12px 25px', backgroundColor: '#2e7d32', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer' }}>Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
