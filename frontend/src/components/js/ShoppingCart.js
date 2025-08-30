import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import config from '../../config';
import '../css/ShoppingCart.css';

const ShoppingCart = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { isDarkMode } = useTheme();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      alert('Thank you for your purchase! Your order has been placed.');
      clearCart();
      setIsCheckingOut(false);
      onClose();
    }, 2000);
  };

  const formatPrice = (price) => {
    if (!price && price !== 0) return '$0.00';
    if (typeof price === 'string') {
      return price.startsWith('$') ? price : `$${parseFloat(price).toFixed(2)}`;
    }
    return `$${parseFloat(price).toFixed(2)}`;
  };

  const handleImageError = (e) => {
    e.target.src = `https://via.placeholder.com/60x60/f5f7fa/c3cfe2?text=${encodeURIComponent('Product')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className={`cart-sidebar ${isDarkMode ? 'dark' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button 
            className="cart-close-btn" 
            onClick={onClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started!</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item._id || item.id} className="cart-item">
                    <div className="cart-item-image">
                      {item.image ? (
                        <img 
                          src={`${config.API_BASE_URL}${item.image}`}
                          alt={item.name}
                          onError={handleImageError}
                          loading="lazy"
                        />
                      ) : (
                        <span className="product-emoji">📦</span>
                      )}
                    </div>
                    
                    <div className="cart-item-details">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <p className="cart-item-category">{item.category || 'Uncategorized'}</p>
                      <div className="cart-item-price">{formatPrice(item.price)}</div>
                    </div>

                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button 
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item._id || item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item._id || item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item._id || item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <div className="total-row">
                    <span className="total-label">Subtotal:</span>
                    <span className="total-amount">{formatPrice(getCartTotal())}</span>
                  </div>
                  <div className="total-row">
                    <span className="total-label">Shipping:</span>
                    <span className="total-amount">Free</span>
                  </div>
                  <div className="total-row total-final">
                    <span className="total-label">Total:</span>
                    <span className="total-amount">{formatPrice(getCartTotal())}</span>
                  </div>
                </div>

                <div className="cart-actions">
                  <button 
                    className="clear-cart-btn"
                    onClick={clearCart}
                    disabled={isCheckingOut}
                  >
                    Clear Cart
                  </button>
                  <button 
                    className="checkout-btn"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? 'Processing...' : 'Checkout'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;

