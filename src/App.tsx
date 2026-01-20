import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { DashboardPage } from './pages/DashboardPage';

type Page = 'home' | 'products' | 'product' | 'cart' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [showAuth, setShowAuth] = useState(false);

  const handleNavigate = (page: string, id?: string) => {
    setCurrentPage(page as Page);
    if (page === 'product' && id) {
      setSelectedProductId(id);
    } else if (page === 'products' && id) {
      setSelectedCategoryId(id);
    } else {
      setSelectedProductId('');
      setSelectedCategoryId('');
    }
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'products':
        return (
          <ProductsPage
            onNavigate={handleNavigate}
            selectedCategoryId={selectedCategoryId}
          />
        );
      case 'product':
        return (
          <ProductDetailPage
            productId={selectedProductId}
            onNavigate={handleNavigate}
            onShowAuth={() => setShowAuth(true)}
          />
        );
      case 'cart':
        return (
          <CartPage
            onNavigate={handleNavigate}
            onShowAuth={() => setShowAuth(true)}
          />
        );
      case 'dashboard':
        return (
          <DashboardPage
            onNavigate={handleNavigate}
            onShowAuth={() => setShowAuth(true)}
          />
        );
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AuthProvider>
      <Layout currentPage={currentPage} onNavigate={handleNavigate}>
        {renderPage()}
      </Layout>
    </AuthProvider>
  );
}

export default App;
