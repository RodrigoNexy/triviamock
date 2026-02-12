import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ProdutoServiceProvider } from './context/ProdutoServiceContext';
import { getDefaultProdutoService } from './services/produtosService';
import { MenuPage } from './pages/MenuPage';
import { CartPage } from './pages/CartPage';
import { PaymentPage } from './pages/PaymentPage';
import { PaymentCartaoPage } from './pages/PaymentCartaoPage';

function App() {
  return (
    <BrowserRouter>
      <ProdutoServiceProvider service={getDefaultProdutoService()}>
        <CartProvider>
          <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/carrinho" element={<CartPage />} />
          <Route path="/pagamento" element={<PaymentPage />} />
          <Route path="/pagamento-cartao" element={<PaymentCartaoPage />} />
          </Routes>
        </CartProvider>
      </ProdutoServiceProvider>
    </BrowserRouter>
  );
}

export default App;
