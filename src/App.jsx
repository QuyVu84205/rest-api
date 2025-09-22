import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';
import CartPersistence from './components/CartPersistence.jsx';
import './index.css';

export default function App() {
  return (
    <div className="page">
      <div className="shell">
        <Header />
        <CartPersistence />
        <div className="grid-main">
          <ProductList />
          <Cart />
        </div>

       
      </div>
    </div>
  );
}
