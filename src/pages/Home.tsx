import React, { useState, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import type { Product } from '../types/Product';
import { apiService } from '../services/apiService';
import '../styles/Home.css';

interface HomeProps {
  onViewDetail: (productId: number) => void;
}

const PRODUCTS_PER_PAGE = 12;

export const Home: React.FC<HomeProps> = ({ onViewDetail }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const skip = currentPage * PRODUCTS_PER_PAGE;
        const data = await apiService.getAllProducts(PRODUCTS_PER_PAGE, skip);
        setProducts(data.products);
        setTotalProducts(data.total);
      } catch (error) {
        console.error('Error cargando productos:', error);
      } finally {
        setLoading(false);
      }
    };

    if (!searchQuery) {
      loadProducts();
    }
  }, [currentPage, searchQuery]);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setCurrentPage(0);
    
    if (query.trim()) {
      try {
        setLoading(true);
        const data = await apiService.searchProducts(query);
        setProducts(data.products);
        setTotalProducts(data.total);
      } catch (error) {
        console.error('Error buscando:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);

  return (
    <div className="home-page" style={{ padding: '2rem' }}>
      <h2>Catálogo de Productos</h2>
      
      <input
        type="text"
        placeholder="🔍 Buscar productos..."
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '20px',
          fontSize: '16px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          boxSizing: 'border-box',
        }}
      />

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Cargando productos...</p>
        </div>
      )}
      
      {!loading && products.length > 0 && (
        <>
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetail={onViewDetail}
              />
            ))}
          </div>

          {!searchQuery && totalPages > 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              marginTop: '30px',
              flexWrap: 'wrap'
            }}>
              {Array.from({ length: totalPages }).map((_, page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    padding: '10px 15px',
                    backgroundColor: currentPage === page ? '#dc2626' : '#e5e7eb',
                    color: currentPage === page ? 'white' : '#000',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: currentPage === page ? 'bold' : 'normal',
                  }}
                >
                  {page + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {!loading && products.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>No se encontraron productos</p>
        </div>
      )}
    </div>
  );
};
