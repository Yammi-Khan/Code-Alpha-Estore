import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/js/Header';
import Home from './components/js/Home';
import Products from './components/js/Products';
import ProductDetails from './components/js/ProductDetails';
import AddProduct from './components/js/AddProduct';
import EditProduct from './components/js/EditProduct';
import Login from './components/js/Login';
import Register from './components/js/Register';
import Footer from './components/js/Footer';

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AuthProvider>
          <Router>
            <div className="App">
              <Header />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/edit-product/:productId" element={<EditProduct />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Routes>
              <Footer />
            </div>
          </Router>
        </AuthProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
