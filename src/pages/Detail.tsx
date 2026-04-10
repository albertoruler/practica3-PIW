import React, { useState, useEffect } from 'react';
import type { Product } from '../types/Product';
import { apiService } from '../services/apiService';
import { useProductContext } from '../context/ProductContext';
import { useCartContext } from '../context/CartContext';
import '../styles/Detail.css';

interface DetailProps {
  productId: number;
  onBack: () => void;
  onViewDetail?: (id: number) => void;
}

export const Detail: React.FC<DetailProps> = ({ productId, onBack }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isSelected, addProduct, removeProduct } = useProductContext();
  const { cartItems, addToCart, removeFromCart } = useCartContext();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await apiService.getProductById(productId);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar el producto');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Cargando producto...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ padding: '2rem' }}>
        <button 
          onClick={onBack}
          style={{
            padding: '10px 20px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginBottom: '20px',
          }}
        >
          ← Volver al catálogo
        </button>
        <div style={{ color: '#ef4444', textAlign: 'center' }}>
          <p>{error || 'Producto no encontrado'}</p>
        </div>
      </div>
    );
  }

  const selected = isSelected(product.id);
  const inCart = cartItems.some((item) => item.id === product.id);

  const handleToggleFavorite = () => {
    if (selected) {
      removeProduct(product.id);
    } else {
      addProduct(product);
    }
  };

  const handleToggleCart = () => {
    if (inCart) {
      removeFromCart(product.id);
    } else {
      addToCart(product, 1);
    }
  };

  return (
    <div className="detail-page" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <button 
        onClick={onBack}
        style={{
          padding: '10px 20px',
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '30px',
          fontSize: '16px',
        }}
      >
        ← Volver al catálogo
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
        {/* Imagen */}
        <div>
          <img 
            src={product.image} 
            alt={product.title}
            style={{ width: '100%', borderRadius: '8px', objectFit: 'cover' }}
          />
        </div>

        {/* Información */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '12px', backgroundColor: '#dbeafe', padding: '4px 8px', borderRadius: '4px', color: '#2563eb' }}>
              {product.category}
            </span>
            <span style={{ fontSize: '12px', color: '#6b7280' }}>
              {product.brand || 'Sin marca'}
            </span>
          </div>

          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' }}>
            {product.title}
          </h1>

          <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '20px', lineHeight: '1.6' }}>
            {product.description}
          </p>

          <div style={{ 
            padding: '20px', 
            backgroundColor: '#f0f0f0', 
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '5px' }}>
              Precio
            </div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#2563eb' }}>
              ${product.price.toFixed(2)}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
            <div>
              <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '5px' }}>
                Stock disponible
              </div>
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
                {product.stock > 0 ? `${product.stock} unidades` : 'Agotado'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleToggleCart}
              style={{
                flex: 1,
                padding: '15px',
                backgroundColor: inCart ? '#ef4444' : '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
              }}
            >
              {inCart ? 'Quitar del Carrito' : 'Añadir al Carrito'}
            </button>
            <button
              onClick={handleToggleFavorite}
              style={{
                flex: 1,
                padding: '15px',
                backgroundColor: selected ? '#dc2626' : '#f59e0b',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
              }}
            >
              {selected ? '♥ Quitar de Favoritos' : '♡ Añadir a Favoritos'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};