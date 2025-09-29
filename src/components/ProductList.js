import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';
import './Product.css';

const products = [
  {
    id: 1,
    name: 'Product A',
    price: 29.99,
    description: 'This is a fantastic product A.',
    image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=ProductA'
  },
  {
    id: 2,
    name: 'Product B',
    price: 49.99,
    description: 'This is an amazing product B.',
    image: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=ProductB'
  },
  {
    id: 3,
    name: 'Product C',
    price: 19.99,
    description: 'This is a wonderful product C.',
    image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=ProductC'
  },
];

const ProductList = () => {
  const { addToCart } = useCart();
  return (
    <div className="product-list-container">
      <h1>Our Products</h1>
      <div className="product-list">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <h2>{product.name}</h2>
            <p>${product.price.toFixed(2)}</p>
            <Link to={`/products/${product.id}`} className="view-details-link">View Details</Link>
            <button onClick={() => addToCart(product)} className="add-to-cart-button">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
