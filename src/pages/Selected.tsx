import React from 'react';
import { useProductContext } from '../context/ProductContext';
import { useCartContext } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import '../styles/Selected.css';

interface SelectedProps {
  onViewDetail: (productId: number) => void;
}

export const Selected: React.FC<SelectedProps> = ({ onViewDetail }) => {
  const { selectedProducts, clearAll } = useProductContext();
  const { addToCart } = useCartContext();

  const handleAddAllToCart = () => {
    selectedProducts.forEach((product) => {
      addToCart(product, 1);
    });
  };

  return (
    <div className="selected-page" style={{ padding: '2rem' }}>
      <h2>Mis Favoritos ({selectedProducts.length})</h2>

      {selectedProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <p>Aún no tienes favoritos</p>
          <p>Navega por el catálogo y haz clic en el corazón para guardar tus productos favoritos</p>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button
              onClick={clearAll}
              style={{
                padding: '10px 20px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginBottom: '20px',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              Limpiar Favoritos
            </button>
            <button
              onClick={handleAddAllToCart}
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginBottom: '20px',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              Añadir Todo al Carrito
            </button>
          </div>

          <div className="products-grid">
            {selectedProducts.map((product) => (
              <div key={product.id} style={{ position: 'relative' }}>
                <ProductCard
                  product={product}
                  onViewDetail={onViewDetail}
                />
                <button
                  onClick={() => addToCart(product, 1)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    marginTop: '10px',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '14px',
                  }}
                >
                  Añadir al Carrito
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
