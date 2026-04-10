import React from 'react';
import { useProductContext } from '../context/ProductContext';
import { useCartContext } from '../context/CartContext';
import '../styles/Navbar.css';

interface NavbarProps {
  onNavigate: (page: 'home' | 'favorites' | 'cart') => void;
  currentPage: 'home' | 'favorites' | 'cart';
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const { selectedProducts } = useProductContext();
  const { cartItems } = useCartContext();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>ANEBRIJAZON</h1>
        </div>
        <ul className="navbar-menu">
          <li>
            <button
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => onNavigate('home')}
            >
              Catálogo
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === 'favorites' ? 'active' : ''}`}
              onClick={() => onNavigate('favorites')}
            >
              Favoritos ({selectedProducts.length})
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === 'cart' ? 'active' : ''}`}
              onClick={() => onNavigate('cart')}
            >
              Carrito ({cartItems.length})
            </button>
          </li>
        </ul>
        <div className="navbar-counter">
          <span className="badge">{selectedProducts.length + cartItems.length}</span>
        </div>
      </div>
    </nav>
  );
};
