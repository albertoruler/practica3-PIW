import React from 'react';
import type { Product } from '../types/Product';
import { useProductContext } from '../context/ProductContext';
import '../styles/ProductCard.css';

interface ProductCardProps {
  product: Product;
  onViewDetail: (productId: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetail }) => {
  const { isSelected, addProduct, removeProduct } = useProductContext();
  const selected = isSelected(product.id);

  const handleToggleSelect = () => {
    if (selected) {
      removeProduct(product.id);
    } else {
      addProduct(product);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
        <div className="product-overlay">
          <button onClick={() => onViewDetail(product.id)} className="btn-detail">
            Ver Detalle
          </button>
        </div>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <div className="product-footer">
          <span className="product-stock">
            {product.stock > 0 ? `${product.stock} en stock` : 'Agotado'}
          </span>
          <button
            className={`btn-select ${selected ? 'selected' : ''}`}
            onClick={handleToggleSelect}
            title={selected ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          >
            {selected ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </div>
  );
};
