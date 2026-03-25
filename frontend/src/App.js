import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import store from './app/store';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <nav style={{ background: '#4f46e5', padding: '0.75rem 1.5rem', display: 'flex', gap: '1.5rem' }}>
          <Link to="/"    style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>Products</Link>
          <Link to="/add" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>Add Product</Link>
        </nav>
        <Routes>
          <Route path="/"    element={<ProductList />} />
          <Route path="/add" element={<AddProduct />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
