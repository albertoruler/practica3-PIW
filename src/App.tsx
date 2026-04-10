import { useState } from 'react';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Selected } from './pages/Selected';
import { Detail } from './pages/Detail';
import { Cart } from './pages/Cart';
import './App.css';

type Page = 'home' | 'favorites' | 'cart' | 'detail';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const handleNavigate = (page: 'home' | 'favorites' | 'cart') => {
    setCurrentPage(page);
  };

  const handleViewDetail = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage('detail');
  };

  return (
    <ProductProvider>
      <CartProvider>
        <div className="app-container">
          <Navbar onNavigate={handleNavigate} currentPage={currentPage === 'detail' ? 'home' : currentPage} />
          
          <main className="app-main">
            {currentPage === 'home' && <Home onViewDetail={handleViewDetail} />}
            {currentPage === 'favorites' && <Selected onViewDetail={handleViewDetail} />}
            {currentPage === 'cart' && <Cart onViewDetail={handleViewDetail} />}
            {currentPage === 'detail' && selectedProductId && (
              <Detail 
                productId={selectedProductId} 
                onBack={() => setCurrentPage('home')}
                onViewDetail={handleViewDetail}
              />
            )}
          </main>
        </div>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
