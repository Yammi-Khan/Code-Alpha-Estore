import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import '../css/ProductDetails.css';
import { useAuth } from '../../context/AuthContext';

// Product data will be fetched from the backend API

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { isAdmin } = useAuth();
  const { isDarkMode } = useTheme();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/products/${id}`);
      
      if (!response.ok) {
        throw new Error('Product not found');
      }
      
      const data = await response.json();
      const foundProduct = data.data;
      setProduct(foundProduct);
      setQuantity(getItemQuantity(foundProduct._id) || 1);
      setError(null);
    } catch (error) {
      console.error('Error fetching product:', error);
      setError('Failed to load product. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      // Show success message
      alert(`${product.name} added to cart!`);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="product-details-loading">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-error">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Back to Products
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className={`product-details ${isDarkMode ? 'dark' : ''}`}>
      <div className="container">
        <nav className="breadcrumb">
          <button onClick={() => navigate('/')} className="breadcrumb-link">
            Home
          </button>
          <span className="breadcrumb-separator">/</span>
          <button onClick={() => navigate('/')} className="breadcrumb-link">
            {product.category}
          </button>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        <div className="product-details-content">
          <div className="product-image-section">
            <div className="product-image">
              {product.image ? (
                <img 
                  src={`http://localhost:5000/${product.image}`} 
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = '/placeholder-product.jpg';
                  }}
                />
              ) : (
                <span className="product-emoji" aria-hidden="true">📦</span>
              )}
            </div>
          </div>

          <div className="product-info-section">
            <div className="product-header">
              <span className="product-category">{product.category}</span>
              <h1 className="product-name">{product.name}</h1>
              <div className="product-rating">
                <span className="stars" aria-hidden="true">
                  {'⭐'.repeat(Math.floor(product.rating))}
                </span>
                <span className="rating-text">({product.rating})</span>
              </div>
              <div className="product-price">${product.price}</div>
            </div>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-features">
              <h3>Product Details</h3>
              <div className="product-details-grid">
                <div className="detail-item">
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">{product.category}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Price:</span>
                  <span className="detail-value">${product.price}</span>
                </div>
                {product.rating && (
                  <div className="detail-item">
                    <span className="detail-label">Rating:</span>
                    <span className="detail-value">
                      {'⭐'.repeat(Math.floor(product.rating))} ({product.rating})
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="product-actions">
              {/* Only show cart functionality for non-admin users */}
              {!isAdmin() && (
                <>
                  <div className="quantity-selector">
                    <label htmlFor="quantity">Quantity:</label>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(quantity - 1)}
                        disabled={quantity <= 1}
                      >
                        −
                      </button>
                      <input
                        id="quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                        className="quantity-input"
                      />
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button 
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                    disabled={isInCart(product._id)}
                  >
                    {isInCart(product._id) ? 'Already in Cart' : 'Add to Cart'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="product-actions-admin">
          <button 
            onClick={() => navigate(`/edit-product/${product._id}`)}
            className="btn-edit"
          >
            ✏️ Edit Product
          </button>
          <button 
            onClick={() => navigate('/products')}
            className="btn-secondary"
          >
            ← Back to Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
