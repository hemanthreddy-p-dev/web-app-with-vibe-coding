import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';
import './Navbar.css';

const Navbar = () => {
  const { getTotalItems } = useCart();
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li className="nav-item">
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/products" className="nav-link">Products</Link>
        </li>
        <li className="nav-item">
          <Link to="/page1" className="nav-link">Page 1</Link>
        </li>
        <li className="nav-item">
          <Link to="/page2" className="nav-link">Page 2</Link>
        </li>
        <li className="nav-item">
          <Link to="/cart" className="nav-link">Cart ({getTotalItems()})</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
