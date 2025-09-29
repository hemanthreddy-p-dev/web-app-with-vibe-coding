import React from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from './CartContext';
import './Product.css';

const products = [
  {
    id: 1,
    name: 'Product A',
    price: 29.99,
    description: 'This is a fantastic product A. It has many features and is very durable.',
    image: 'https://via.placeholder.com/300/FF0000/FFFFFF?text=ProductA'
  },
  {
    id: 2,
    name: 'Product B',
    price: 49.99,
    description: 'This is an amazing product B. High quality and great performance.',
    image: 'https://via.placeholder.com/300/00FF00/FFFFFF?text=ProductB'
  },
  {
    id: 3,
    name: 'Product C',
    price: 19.99,
    description: 'This is a wonderful product C. Affordable and stylish.',
    image: 'https://via.placeholder.com/300/0000FF/FFFFFF?text=ProductC'
  },
];

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="product-detail-container">
      <img src={product.image} alt={product.name} className="product-detail-image" />
      <h1>{product.name}</h1>
      <p className="product-detail-price">${product.price.toFixed(2)}</p>
      <p className="product-detail-description">{product.description}</p>
      <button onClick={() => addToCart(product)} className="add-to-cart-button">Add to Cart</button>
    </div>
  );
};

export default ProductDetail;
