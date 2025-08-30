import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useResponsive } from '../../hooks/useResponsive';
import ShoppingCart from './ShoppingCart';
import '../css/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const { getCartItemsCount } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { isMobile, isTablet } = useResponsive();

  // Only get cart count for non-admin users
  const cartCount = !isAdmin() ? getCartItemsCount() : 0;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const handleSearch = () => {
    // Search functionality placeholder
    // TODO: Implement search functionality
  };

  const handleUser = () => {
    // User profile functionality placeholder
    // TODO: Implement user profile functionality
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="header" role="banner">
        <div className="header-container">
          {/* Logo Section */}
          <div className="logo">
            <h1>
              <Link to="/" className="logo-link" aria-label="CodeAlpha E-Store Home">
                🛍️ CodeAlpha
              </Link>
            </h1>
            {/* Hide logo text on mobile for space */}
            {!isMobile && <span className="logo-text">E-Store</span>}
          </div>
          
          {/* Navigation - Hide on mobile, show in mobile menu */}
          {!isMobile && (
            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`} role="navigation" aria-label="Main navigation">
              <ul className="nav-list">
                <li><Link to="/" className="nav-link" onClick={closeMenu}>Home</Link></li>
                <li><Link to="/products" className="nav-link" onClick={closeMenu}>Products</Link></li>
                {isAdmin() && (
                  <li><Link to="/add-product" className="nav-link" onClick={closeMenu}>Add Product</Link></li>
                )}
                <li><Link to="/" className="nav-link" onClick={closeMenu}>About</Link></li>
                <li><Link to="/" className="nav-link" onClick={closeMenu}>Contact</Link></li>
              </ul>
            </nav>
          )}

          {/* Header Actions */}
          <div className="header-actions" role="group" aria-label="Header actions">
            {/* Search Button - Hide on mobile to save space */}
            {!isMobile && (
              <button 
                className="search-btn" 
                onClick={handleSearch}
                aria-label="Search products"
                title="Search products"
              >
                <span aria-hidden="true">🔍</span>
              </button>
            )}
            
            {/* Cart Button - Only show for non-admin users */}
            {!isAdmin() && (
              <button 
                className="cart-btn" 
                onClick={toggleCart}
                aria-label={`Shopping cart with ${cartCount} items`}
                title="View shopping cart"
              >
                <span aria-hidden="true">🛒</span>
                {cartCount > 0 && (
                  <span className="cart-count" aria-label={`${cartCount} items in cart`}>
                    {cartCount}
                  </span>
                )}
              </button>
            )}
            
            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <span aria-hidden="true">
                {isDarkMode ? '☀️' : '🌙'}
              </span>
            </button>
            
            {/* User Menu - Responsive layout */}
            {isAuthenticated() ? (
              <div className="user-menu">
                <button 
                  className="user-btn" 
                  onClick={handleUser}
                  aria-label="User account"
                  title={`Logged in as ${user?.name}`}
                >
                  <span aria-hidden="true">👤</span>
                  {/* Hide user name on mobile/tablet to save space */}
                  {!isMobile && !isTablet && (
                    <span className="user-name">{user?.name}</span>
                  )}
                </button>
                <div className="user-dropdown">
                  <div className="user-info">
                    <span className="user-email">{user?.email}</span>
                    <span className="user-role">{user?.role}</span>
                  </div>
                  <button 
                    className="logout-btn" 
                    onClick={logout}
                    aria-label="Logout"
                    title="Logout"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="auth-buttons">
                {/* Responsive auth buttons */}
                <Link 
                  to="/login" 
                  className="auth-btn login-btn"
                  style={{ 
                    padding: isMobile ? '0.5rem 0.75rem' : '0.75rem 1.5rem',
                    fontSize: isMobile ? '0.85rem' : '1rem'
                  }}
                >
                  {isMobile ? 'Login' : 'Login'}
                </Link>
                <Link 
                  to="/register" 
                  className="auth-btn register-btn"
                  style={{ 
                    padding: isMobile ? '0.5rem 0.75rem' : '0.75rem 1.5rem',
                    fontSize: isMobile ? '0.85rem' : '1rem'
                  }}
                >
                  {isMobile ? 'Sign Up' : 'Register'}
                </Link>
              </div>
            )}
            
            {/* Mobile Menu Button - Only show on mobile/tablet */}
            {(isMobile || isTablet) && (
              <button 
                className="mobile-menu-btn" 
                onClick={toggleMenu}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
              >
                <span className={`hamburger ${isMenuOpen ? 'open' : ''}`} aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Menu - Overlay style */}
        {(isMobile || isTablet) && (
          <div className={`mobile-nav-overlay ${isMenuOpen ? 'open' : ''}`}>
            <nav className="mobile-nav" role="navigation" aria-label="Mobile navigation">
              <ul className="mobile-nav-list">
                <li>
                  <Link to="/" className="mobile-nav-link" onClick={closeMenu}>
                    🏠 Home
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="mobile-nav-link" onClick={closeMenu}>
                    📦 Products
                  </Link>
                </li>
                {isAdmin() && (
                  <li>
                    <Link to="/add-product" className="mobile-nav-link" onClick={closeMenu}>
                      ➕ Add Product
                    </Link>
                  </li>
                )}
                <li>
                  <Link to="/" className="mobile-nav-link" onClick={closeMenu}>
                    ℹ️ About
                  </Link>
                </li>
                <li>
                  <Link to="/" className="mobile-nav-link" onClick={closeMenu}>
                    📞 Contact
                  </Link>
                </li>
                {/* Search in mobile menu */}
                <li className="mobile-search-item">
                  <button 
                    className="mobile-search-btn" 
                    onClick={handleSearch}
                    aria-label="Search products"
                  >
                    🔍 Search Products
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>
      
      {/* Shopping Cart - Only show for non-admin users */}
      {!isAdmin() && (
        <ShoppingCart isOpen={isCartOpen} onClose={closeCart} />
      )}
    </>
  );
};

export default Header;
