import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useResponsive } from '../../hooks/useResponsive';
import ProductCard from './ProductCard';
import config from '../../config';
import '../css/Products.css';

const Products = () => {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { isDarkMode } = useTheme();
  const { isAdmin } = useAuth();
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const categories = [
    'all',
    'Electronics',
    'Fashion',
    'Home & Garden',
    'Sports',
    'Books',
    'Beauty',
    'Automotive',
    'Health',
    'Toys',
    'Other'
  ];

  // Fetch products from backend
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔄 Fetching products...');
      console.log('   API URL:', `${config.API_BASE_URL}${config.API_ENDPOINTS.PRODUCTS}`);
      
      const response = await fetch(`${config.API_BASE_URL}${config.API_ENDPOINTS.PRODUCTS}`);
      
      console.log('📡 Response status:', response.status);
      console.log('📡 Response ok:', response.ok);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}: Failed to fetch products`);
      }
      
      const data = await response.json();
      console.log('📦 Raw API response:', data);
      
      if (!data.data || !data.data.products || !Array.isArray(data.data.products)) {
        console.warn('❌ Invalid products data format:', data);
        setProducts([]);
      } else {
        console.log('✅ Products loaded successfully:', data.data.products);
        setProducts(data.data.products);
      }
      
    } catch (error) {
      console.error('❌ Error fetching products:', error);
      setError(`Failed to load products: ${error.message}`);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        default:
          return 0;
      }
    });

  const handleEditProduct = (productId) => {
    navigate(`/edit-product/${productId}`);
  };

  const handleDeleteProduct = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      try {
        const response = await fetch(`${config.API_BASE_URL}${config.API_ENDPOINTS.PRODUCTS}/${productId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to delete product');
        }

        // Remove product from local state
        setProducts(prevProducts => prevProducts.filter(p => p._id !== productId));
        alert('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
        alert(`Failed to delete product: ${error.message}`);
      }
    }
  };

  const handleStockUpdate = async (productId, newStock) => {
    try {
      const response = await fetch(`${config.API_BASE_URL}${config.API_ENDPOINTS.PRODUCTS}/${productId}/stock`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ stock: newStock })
      });

      if (!response.ok) {
        throw new Error('Failed to update stock');
      }

      // Update product in local state
      setProducts(prevProducts => 
        prevProducts.map(p => 
          p._id === productId ? { ...p, stock: newStock } : p
        )
      );

      alert(`Stock updated successfully to ${newStock} units!`);
    } catch (error) {
      console.error('Error updating stock:', error);
      alert(`Failed to update stock: ${error.message}`);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  if (loading) {
    return (
      <div className="products-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-container">
        <div className="error-container">
          <h3>Error Loading Products</h3>
          <p>{error}</p>
          <button onClick={fetchProducts} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`products-container ${isDarkMode ? 'dark' : ''}`}>
      {/* Responsive Header */}
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Discover amazing products at great prices</p>
      </div>

      <div className="products-content">
        {/* Responsive Filters Section */}
        <div className="filters-section">
          {/* Search Box - Full width on mobile/tablet */}
          <div className="search-box" style={{ 
            minWidth: isMobile || isTablet ? '100%' : '250px',
            marginBottom: isMobile ? '1rem' : '0'
          }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>

          {/* Filter Controls - Stack on mobile/tablet */}
          <div 
            className="filter-controls"
            style={{ 
              flexDirection: isMobile || isTablet ? 'column' : 'row',
              width: isMobile || isTablet ? '100%' : 'auto',
              gap: isMobile || isTablet ? '0.75rem' : '1rem'
            }}
          >
            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="category-select"
              style={{ minWidth: isMobile || isTablet ? '100%' : '150px' }}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={handleSortChange}
              className="sort-select"
              style={{ minWidth: isMobile || isTablet ? '100%' : '150px' }}
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>

            <button
              onClick={fetchProducts}
              className="refresh-btn"
              style={{ minWidth: isMobile || isTablet ? '100%' : '120px' }}
              title="Refresh Products"
            >
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Responsive Products Grid */}
        {!loading && !error && (
          <div className="products-grid">
            {filteredAndSortedProducts.length === 0 ? (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </div>
            ) : (
              filteredAndSortedProducts.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onEdit={handleEditProduct}
                  onDelete={handleDeleteProduct}
                  onStockUpdate={handleStockUpdate}
                />
              ))
            )}
          </div>
        )}

        {/* Add Product Button - Only show for admin users */}
        {isAdmin() && (
          <div className="add-product-section">
            <button
              onClick={() => navigate('/add-product')}
              className="btn-primary add-product-btn"
            >
              ➕ Add New Product
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
