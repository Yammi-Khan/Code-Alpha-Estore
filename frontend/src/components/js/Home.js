import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useResponsive } from '../../hooks/useResponsive';
import '../css/Home.css';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isAdmin } = useAuth();
  const { isDarkMode } = useTheme();
  const { isMobile, isTablet } = useResponsive();

  const featuredProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$99.99",
      image: "🎧",
      category: "Electronics",
      rating: 4.5,
      description: "High-quality wireless headphones with noise cancellation"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$199.99",
      image: "⌚",
      category: "Electronics",
      rating: 4.8,
      description: "Feature-rich smartwatch with health monitoring"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "$79.99",
      image: "👟",
      category: "Sports",
      rating: 4.6,
      description: "Comfortable running shoes for all terrains"
    },
    {
      id: 4,
      name: "Designer Bag",
      price: "$149.99",
      image: "👜",
      category: "Fashion",
      rating: 4.7,
      description: "Elegant designer bag with premium materials"
    }
  ];

  const categories = [
    { id: "electronics", name: "Electronics", icon: "📱", count: "1,234", description: "Latest gadgets and technology" },
    { id: "fashion", name: "Fashion", icon: "👕", count: "2,567", description: "Trendy clothing and accessories" },
    { id: "home", name: "Home & Garden", icon: "🏠", count: "890", description: "Home improvement and decor" },
    { id: "sports", name: "Sports", icon: "⚽", count: "456", description: "Sports equipment and fitness gear" },
    { id: "books", name: "Books", icon: "📚", count: "789", description: "Books for all ages and interests" },
    { id: "beauty", name: "Beauty", icon: "💄", count: "1,123", description: "Beauty and personal care products" }
  ];

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    // Scroll to products section
    document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    // Show success message
    alert(`${product.name} added to cart!`);
  };

  const handleQuickView = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleViewProduct = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <main className="home" role="main">
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="hero-text">
            <h1 id="hero-title">Welcome to CodeAlpha E-Store</h1>
            <p>Discover amazing products at unbeatable prices. Shop the latest trends and find your perfect match.</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => navigate('/products')}>
                Shop Now
              </button>
              <button className="btn-secondary" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                Learn More
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card" role="complementary" aria-label="Special offer">
              <span className="card-icon" aria-hidden="true">🛍️</span>
              <h3>Special Offer</h3>
              <p>Up to 50% off</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="categories" aria-labelledby="categories-title">
        <div className="container">
          <h2 id="categories-title">Shop by Category</h2>
          <div className="categories-grid" role="grid" aria-label="Product categories">
            {categories.map((category) => (
              <div 
                key={category.id} 
                className={`category-card ${selectedCategory === category.id ? 'selected' : ''}`}
                role="gridcell"
                tabIndex={0}
                onClick={() => handleCategoryClick(category.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCategoryClick(category.id);
                  }
                }}
                aria-label={`${category.name} category with ${category.count} products`}
              >
                <div className="category-icon" aria-hidden="true">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.count} products</p>
                <p className="category-description">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured-products" className="featured-products" aria-labelledby="products-title">
        <div className="container">
          <h2 id="products-title">Featured Products</h2>
          <div className="products-grid" role="grid" aria-label="Featured products">
            {featuredProducts.map((product) => (
              <article key={product.id} className="product-card" role="gridcell">
                <div className="product-image" onClick={() => handleViewProduct(product.id)}>
                  <span className="product-emoji" aria-hidden="true">{product.image}</span>
                  <div className="product-overlay">
                    <button 
                      className="quick-view-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuickView(product.id);
                      }}
                      aria-label={`Quick view ${product.name}`}
                    >
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name" onClick={() => handleViewProduct(product.id)}>
                    {product.name}
                  </h3>
                  <p className="product-description" aria-label="Product description">
                    {product.description}
                  </p>
                  <div className="product-rating" aria-label={`Product rating: ${product.rating} out of 5 stars`}>
                    <span className="stars" aria-hidden="true">{'⭐'.repeat(Math.floor(product.rating))}</span>
                    <span className="rating-text">({product.rating})</span>
                  </div>
                  <div className="product-price" aria-label={`Price: ${product.price}`}>{product.price}</div>
                  
                  {/* Only show cart functionality for non-admin users */}
                  {!isAdmin() && (
                    <button 
                      className={`add-to-cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`}
                      onClick={() => handleAddToCart(product)}
                      disabled={isInCart(product.id)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features" aria-labelledby="features-title">
        <div className="container">
          <h2 id="features-title" className="sr-only">Store Features</h2>
          <div className="features-grid" role="list" aria-label="Store features">
            <div className="feature-item" role="listitem">
              <div className="feature-icon" aria-hidden="true">🚚</div>
              <h3>Free Shipping</h3>
              <p>Free shipping on orders over $50</p>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon" aria-hidden="true">🔄</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon" aria-hidden="true">🔒</div>
              <h3>Secure Payment</h3>
              <p>100% secure payment</p>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon" aria-hidden="true">📞</div>
              <h3>24/7 Support</h3>
              <p>Round the clock support</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;