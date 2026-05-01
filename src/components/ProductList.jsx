import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from '../store/cartSlice';

const plants = [
  { id: 1, name: 'Monstera Deliciosa', price: 35, category: 'Indoor', image: 'https://images.unsplash.com/photo-1614594971025-7b6d8f1b5a9c?w=200', description: 'Beautiful Swiss Cheese Plant' },
  { id: 2, name: 'Snake Plant', price: 25, category: 'Indoor', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae0f1a?w=200', description: 'Low maintenance air purifier' },
  { id: 3, name: 'Fiddle Leaf Fig', price: 45, category: 'Indoor', image: 'https://images.unsplash.com/photo-1604760647728-6b6a4b0e3f6b?w=200', description: 'Statement piece for any room' },
  { id: 4, name: 'Spider Plant', price: 20, category: 'Indoor', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200', description: 'Easy to grow and propagate' },
  { id: 5, name: 'Pothos', price: 18, category: 'Indoor', image: 'https://images.unsplash.com/photo-1615282721614-5a2f6f0f1f4c?w=200', description: 'Trailing vine perfect for shelves' },
  { id: 6, name: 'ZZ Plant', price: 30, category: 'Indoor', image: 'https://images.unsplash.com/photo-1562705121-e624542c7b5b?w=200', description: 'Thrives on neglect' },
  { id: 7, name: 'Lavender', price: 15, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1615461066841-6116e6100f6c?w=200', description: 'Fragrant purple blooms' },
  { id: 8, name: 'Rose Bush', price: 30, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=200', description: 'Classic garden favorite' },
  { id: 9, name: 'Hydrangea', price: 28, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1563259978-058d7ec1e9e3?w=200', description: 'Large colorful blooms' },
  { id: 10, name: 'Sunflower', price: 12, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1597848212624-19a9b1f3e2e6?w=200', description: 'Bright and cheerful annual' },
  { id: 11, name: 'Maple Tree', price: 55, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=200', description: 'Beautiful fall colors' },
  { id: 12, name: 'Bamboo', price: 40, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1614594971025-7b6d8f1b5a9c?w=200', description: 'Fast-growing privacy screen' },
  { id: 13, name: 'Orchid', price: 40, category: 'Flowering', image: 'https://images.unsplash.com/photo-1562705121-e624542c7b5b?w=200', description: 'Exotic elegant flowers' },
  { id: 14, name: 'Peace Lily', price: 32, category: 'Flowering', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200', description: 'Beautiful white blooms' },
  { id: 15, name: 'African Violet', price: 18, category: 'Flowering', image: 'https://images.unsplash.com/photo-1615282721614-5a2f6f0f1f4c?w=200', description: 'Compact colorful flowers' },
  { id: 16, name: 'Hibiscus', price: 25, category: 'Flowering', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=200', description: 'Tropical blooms all summer' },
  { id: 17, name: 'Gardenia', price: 35, category: 'Flowering', image: 'https://images.unsplash.com/photo-1614594971025-7b6d8f1b5a9c?w=200', description: 'Fragrant white flowers' },
  { id: 18, name: 'Jasmine', price: 22, category: 'Flowering', image: 'https://images.unsplash.com/photo-1615461066841-6116e6100f6c?w=200', description: 'Sweet smelling climber' },
];

function ProductList() {
  const dispatch = useDispatch();
  const totalQuantity = useSelector(state => state.cart.totalQuantity);
  const [addedItems, setAddedItems] = useState({});

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems({ ...addedItems, [plant.id]: true });
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [plant.id]: false }));
    }, 2000);
  };

  const categories = ['Indoor', 'Outdoor', 'Flowering'];

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">🌿 Paradise Nursery</Link>
        </div>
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

      <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', color: '#2e7d32' }}>Our Plants</h1>
        
        {categories.map(category => (
          <div key={category} style={{ marginBottom: '50px' }}>
            <h2 style={{ color: '#2e7d32', borderBottom: '2px solid #2e7d32', display: 'inline-block' }}>
              {category} Plants
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px', marginTop: '20px' }}>
              {plants.filter(p => p.category === category).map(plant => (
                <div key={plant.id} style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '15px', textAlign: 'center' }}>
                  <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px' }} />
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <p style={{ color: '#2e7d32', fontSize: '1.2rem', fontWeight: 'bold' }}>${plant.price}</p>
                  <button
                    onClick={() => handleAddToCart(plant)}
                    disabled={addedItems[plant.id]}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: addedItems[plant.id] ? '#ccc' : '#2e7d32',
                      color: 'white',
                      border: 'none',
                      borderRadius: '25px',
                      cursor: addedItems[plant.id] ? 'default' : 'pointer'
                    }}
                  >
                    {addedItems[plant.id] ? '✓ Added!' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
