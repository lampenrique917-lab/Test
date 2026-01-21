import { useBasket } from './hooks/useBasket';
import { Header } from './components/Header/Header';
import { ProductList } from './components/ProductList/ProductList';
import { Basket } from './components/Basket/Basket';
import { basketConfig } from './config';
import './App.css';

function App() {
  const { items, total, addProduct, removeItem, clearBasket, getProduct } = useBasket();

  return (
    <div className="app">
      <Header title="Acme Widget Co" subtitle="Shopping Basket" />

      <main className="main">
        <ProductList
          products={basketConfig.products}
          onAddToBasket={addProduct}
        />
        <Basket
          items={items}
          total={total}
          getProduct={getProduct}
          onRemove={removeItem}
          onClear={clearBasket}
        />
      </main>
    </div>
  );
}

export default App;
