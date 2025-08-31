import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useResponsive } from '../../hooks/useResponsive';
import config from '../../config';
import '../css/ProductCard.css';

const ProductCard = ({ product, onDelete, onEdit, onStockUpdate }) => {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isAdmin, token } = useAuth();
  const { isMobile, isTablet } = useResponsive();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    alert(`${product.name} added to cart!`);
  };

  const handleViewProduct = () => {
    navigate(`/product/${product._id}`);
  };

  const handleEditProduct = (e) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(product._id);
    } else {
      navigate(`/edit-product/${product._id}`);
    }
  };

  const handleDeleteProduct = (e) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(product._id, product.name);
    }
  };

  const handleStockUpdate = async (e, action) => {
    e.stopPropagation();
    setIsSubmitting(true);
    
    try {
      let newStock = product.stock || 0;
      
      switch (action) {
        case 'increase':
          newStock += 1;
          break;
        case 'decrease':
          newStock = Math.max(0, newStock - 1);
          break;
        case 'set':
          const input = prompt(`Enter new stock amount for ${product.name}:`, newStock);
          if (input === null) return; // User cancelled
          newStock = Math.max(0, parseInt(input) || 0);
          break;
        default:
          return;
      }

      console.log(`🔄 Stock update requested for ${product.name}`);
      console.log(`📊 Current stock: ${product.stock || 0}`);
      console.log(`📊 New stock: ${newStock}`);
      console.log(`🔑 Token present: ${token ? 'Yes' : 'No'}`);

      // Call the stock update function
      if (onStockUpdate) {
        console.log(`🔄 Calling onStockUpdate callback for ${product.name}`);
        await onStockUpdate(product._id, newStock);
        console.log(`✅ Stock update callback completed for ${product.name}`);
      } else {
        // Direct API call if no callback provided
        console.log(`🔄 Making direct API call to update stock for ${product.name}`);
        console.log(`🔗 API URL: ${config.API_BASE_URL}/api/products/${product._id}/stock`);
        console.log(`📊 New stock value: ${newStock}`);
        console.log(`🔑 Token: ${token ? 'Present' : 'Missing'}`);
        
        const response = await fetch(`${config.API_BASE_URL}/api/products/${product._id}/stock`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ stock: newStock })
        });

        console.log(`📡 Response status: ${response.status}`);
        console.log(`📡 Response ok: ${response.ok}`);
        
        if (!response.ok) {
          const errorText = await response.text();
          console.log(`❌ Error response: ${errorText}`);
          throw new Error(`HTTP ${response.status}: ${errorText}`);
        }

        const result = await response.json();
        console.log(`✅ Stock update successful:`, result);
        
        // Refresh the page or update local state
        window.location.reload();
      }
    } catch (error) {
      console.error('❌ Error updating stock:', error);
      alert(`Failed to update stock: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageError = (e) => {
    console.log(`❌ Image failed to load for ${product.name}`);
    console.log(`🔗 Attempted URL: ${e.target.src}`);
    console.log(`📁 Product image path: ${product.image}`);
    console.log(`⚙️ API Base URL: ${config.API_BASE_URL}`);
    
    // Use data URL fallback image
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIyMCIgZmlsbD0iI2Y1ZjdmYSIvPgogIDx0ZXh0IHg9IjE1MCIgeT0iMTEwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NzY3NzciIHRleHQtYW5jaG9yPSJtaWRkbGUiPkltYWdlIE5vdCBBdmFpbGFibGU8L3RleHQ+Cjwvc3ZnPg==';
  };

  // Truncate description based on screen size
  const getTruncatedDescription = () => {
    const maxLength = isMobile ? 80 : isTablet ? 90 : 100;
    if (product.description && product.description.length > maxLength) {
      return `${product.description.substring(0, maxLength)}...`;
    }
    return product.description || 'No description available';
  };

  // Format price with proper currency
  const formatPrice = (price) => {
    if (!price && price !== 0) return '$0.00';
    return `$${parseFloat(price).toFixed(2)}`;
  };

  // Generate star rating display
  const renderRating = () => {
    if (!product.rating) return null;
    
    const stars = '⭐'.repeat(Math.floor(product.rating));
    const hasHalfStar = product.rating % 1 !== 0;
    
    return (
      <div className="product-rating">
        <span className="stars">
          {stars}
          {hasHalfStar && <span className="half-star">⭐</span>}
        </span>
        <span className="rating-text">({product.rating})</span>
      </div>
    );
  };

  return (
    <div className="product-card" onClick={handleViewProduct}>
      {/* Product Image */}
      <div className="product-image" style={{ border: '2px solid blue', padding: '10px' }}>
        <div style={{ color: 'red', fontSize: '12px' }}>
          DEBUG: Image container for {product.name}
        </div>
        {(() => {
          // Fix the double slash issue by ensuring proper URL construction
          let imageUrl;
          if (product.image) {
            // Remove leading slash if present, then add it back to avoid double slashes
            const cleanImagePath = product.image.startsWith('/') ? product.image.substring(1) : product.image;
            imageUrl = `${config.API_BASE_URL}/${cleanImagePath}`;
          } else {
            imageUrl = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIyMCIgZmlsbD0iI2Y1ZjdmYSIvPgogIDx0ZXh0IHg9IjE1MCIgeT0iMTEwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NzY3NzciIHRleHQtYW5jaG9yPSJtaWRkbGUiPkltYWdlIE5vdCBBdmFpbGFibGU8L3RleHQ+Cjwvc3ZnPg==';
          }
          
          console.log(`🖼️ ProductCard Debug for ${product.name}:`);
          console.log(`   Product image: ${product.image}`);
          console.log(`   API Base URL: ${config.API_BASE_URL}`);
          console.log(`   Clean image path: ${product.image ? (product.image.startsWith('/') ? product.image.substring(1) : product.image) : 'none'}`);
          console.log(`   Final image URL: ${imageUrl}`);
          console.log(`   Product object keys:`, Object.keys(product));
          console.log(`   Product full object:`, product);
          
          return (
            <img 
              src={imageUrl}
              alt={product.name}
              onError={handleImageError}
              onLoad={() => console.log(`✅ Image loaded successfully for ${product.name}:`, imageUrl)}
              loading="lazy"
              style={{ border: '2px solid red' }} // Add red border to see if image element exists
            />
          );
        })()}
        
        {/* Product Category Badge */}
        <div className="product-category-badge">
          {product.category || 'Uncategorized'}
        </div>
        
        {/* Stock Status Badge */}
        {product.stock !== undefined && (
          <div className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </div>
        )}
      </div>
      
      {/* Product Information */}
      <div className="product-info">
        {/* Product Name */}
        <h3 className="product-name" title={product.name}>
          {product.name}
        </h3>
        
        {/* Product Description */}
        <p className="product-description" title={product.description}>
          {getTruncatedDescription()}
        </p>
        
        {/* Price and Rating Row */}
        <div className="product-price-row">
          <div className="price-section">
            <span className="price">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="original-price">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          {renderRating()}
        </div>
        
        {/* Product Actions - Only show for non-admin users */}
        {!isAdmin() && (
          <div className="product-actions">
            <button
              onClick={handleViewProduct}
              className="btn-secondary view-btn"
              title="View Product Details"
            >
              👁️ View Details
            </button>
            
            <button
              onClick={handleAddToCart}
              className={`btn-primary add-to-cart-btn ${isInCart(product._id) ? 'in-cart' : ''}`}
              disabled={isInCart(product._id) || (product.stock !== undefined && product.stock <= 0)}
              title={isInCart(product._id) ? 'Already in cart' : 'Add to Cart'}
            >
              {isInCart(product._id) ? '✅ In Cart' : '🛒 Add to Cart'}
            </button>
          </div>
        )}

        {/* Admin Actions - Only show for admin users */}
        {isAdmin() && (
          <div className="admin-actions">
            <button
              onClick={handleEditProduct}
              className="btn-edit"
              title="Edit Product"
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleDeleteProduct}
              className="btn-delete"
              title="Delete Product"
            >
              🗑️ Delete
            </button>
            
            {/* Stock Management */}
            <div className="stock-management">
              <div className="stock-status">
                <span className="stock-label">Current Stock:</span>
                <span className={`stock-amount ${product.stock > 10 ? 'high' : product.stock > 0 ? 'medium' : 'low'}`}>
                  {product.stock || 0} units
                </span>
              </div>
              
              <div className="stock-actions">
                <button
                  onClick={(e) => handleStockUpdate(e, 'increase')}
                  className="btn-stock-increase"
                  title="Increase Stock"
                  disabled={isSubmitting}
                >
                  ➕ +1
                </button>
                <button
                  onClick={(e) => handleStockUpdate(e, 'decrease')}
                  className="btn-stock-decrease"
                  title="Decrease Stock"
                  disabled={isSubmitting || (product.stock || 0) <= 0}
                >
                  ➖ -1
                </button>
                <button
                  onClick={(e) => handleStockUpdate(e, 'set')}
                  className="btn-stock-set"
                  title="Set Stock Amount"
                  disabled={isSubmitting}
                >
                  🔢 Set
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Additional Product Details */}
        <div className="product-details">
          {/* Stock Information */}
          {product.stock !== undefined && (
            <div className="stock-info">
              <span className="stock-label">Stock:</span>
              <span className={`stock-amount ${product.stock > 10 ? 'high' : product.stock > 0 ? 'medium' : 'low'}`}>
                {product.stock} units
              </span>
            </div>
          )}
          
          {/* SKU/Product ID */}
          {product.sku && (
            <div className="sku-info">
              <span className="sku-label">SKU:</span>
              <span className="sku-value">{product.sku}</span>
            </div>
          )}
          
          {/* Created Date */}
          {product.createdAt && (
            <div className="date-info">
              <span className="stock-label">Added:</span>
              <span className="stock-amount">
                {new Date(product.createdAt).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
