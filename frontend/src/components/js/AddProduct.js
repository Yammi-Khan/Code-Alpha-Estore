import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useResponsive } from '../../hooks/useResponsive';
import config from '../../config';
import '../css/AddProduct.css';

const AddProduct = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const { token, isAdmin } = useAuth();
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    stock: '' // Added stock field
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check authentication on component mount
  useEffect(() => {
    if (!token) {
      alert('Please log in to access this page');
      navigate('/login');
      return;
    }

    if (!isAdmin()) {
      alert('You need admin privileges to access this page');
      navigate('/');
      return;
    }
  }, [token, isAdmin, navigate]);

  // Prevent navigation if not authenticated
  if (!token || !isAdmin()) {
    return null;
  }

  const categories = [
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          image: 'Please select a valid image file'
        }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image: 'Image size should be less than 5MB'
        }));
        return;
      }

      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      
      // Clear image error
      if (errors.image) {
        setErrors(prev => ({
          ...prev,
          image: ''
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Valid price is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Product description is required';
    }

    if (formData.stock !== undefined && formData.stock !== '') {
      const stockValue = parseInt(formData.stock);
      if (isNaN(stockValue) || stockValue < 0) {
        newErrors.stock = 'Stock must be a non-negative number';
      }
    }

    if (!imageFile) {
      newErrors.image = 'Product image is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Check if user is authenticated and is admin
    if (!token) {
      alert('Please log in to add products');
      navigate('/login');
      return;
    }

    if (!isAdmin()) {
      alert('You need admin privileges to add products');
      navigate('/');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('stock', formData.stock); // Append stock
      formDataToSend.append('image', imageFile);

      // Send data to backend API
      const response = await fetch(`${config.API_BASE_URL}${config.API_ENDPOINTS.PRODUCTS}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend,
        // Don't set Content-Type header - let browser set it with boundary for FormData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add product');
      }

      const result = await response.json();

      // Show success message
      alert('Product added successfully!');
      
      // Reset form
      setFormData({
        name: '',
        price: '',
        category: '',
        description: '',
        stock: '' // Reset stock
      });
      setImageFile(null);
      setImagePreview(null);
      
      // Trigger custom event to refresh products list
      window.dispatchEvent(new CustomEvent('productAdded'));
      
      // Navigate to products page to see the new product
      navigate('/products');
      
    } catch (error) {
      console.error('Error adding product:', error);
      alert(`Error adding product: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className={`add-product ${isDarkMode ? 'dark' : ''}`}>
      <div className="container">
        <div className="add-product-header">
          <h1>Add New Product</h1>
          <p>Fill in the details below to add a new product to your store</p>
        </div>

        <form className="add-product-form" onSubmit={handleSubmit}>
          {/* Responsive Form Layout */}
          <div 
            className="form-row"
            style={{ flexDirection: isMobile || isTablet ? 'column' : 'row' }}
          >
            <div className="form-group" style={{ 
              width: isMobile || isTablet ? '100%' : '50%',
              marginBottom: isMobile || isTablet ? '1rem' : '0'
            }}>
              <label htmlFor="name">Product Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter product name"
                className={errors.name ? 'error' : ''}
                disabled={isSubmitting}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group" style={{ 
              width: isMobile || isTablet ? '100%' : '50%',
              marginBottom: isMobile || isTablet ? '1rem' : '0'
            }}>
              <label htmlFor="price">Price *</label>
              <div className="price-input-wrapper">
                <span className="currency-symbol">$</span>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={errors.price ? 'error' : ''}
                  disabled={isSubmitting}
                />
              </div>
              {errors.price && <span className="error-message">{errors.price}</span>}
            </div>
          </div>

          <div 
            className="form-row"
            style={{ flexDirection: isMobile || isTablet ? 'column' : 'row' }}
          >
            <div className="form-group" style={{ 
              width: isMobile || isTablet ? '100%' : '50%',
              marginBottom: isMobile || isTablet ? '1rem' : '0'
            }}>
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={errors.category ? 'error' : ''}
                disabled={isSubmitting}
              >
                <option value="">Select a category</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && <span className="error-message">{errors.category}</span>}
            </div>

            <div className="form-group" style={{ 
              width: isMobile || isTablet ? '100%' : '50%',
              marginBottom: isMobile || isTablet ? '1rem' : '0'
            }}>
              <label htmlFor="stock">Stock *</label>
              <input
                type="number"
                id="stock"
                name="stock"
                value={formData.stock}
                onChange={handleInputChange}
                placeholder="0"
                step="1"
                min="0"
                className={errors.stock ? 'error' : ''}
                disabled={isSubmitting}
              />
              {errors.stock && <span className="error-message">{errors.stock}</span>}
            </div>

            <div className="form-group" style={{ 
              width: isMobile || isTablet ? '100%' : '50%',
              marginBottom: isMobile || isTablet ? '1rem' : '0'
            }}>
              <label htmlFor="image">Image Upload *</label>
              <div className="image-upload-wrapper">
                <input
                  type="file"
                  id="image"
                  name="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="image-input"
                  disabled={isSubmitting}
                />
                <label htmlFor="image" className="image-upload-label">
                  {imagePreview ? (
                    <div className="image-preview">
                      <img src={imagePreview} alt="Preview" />
                      <span className="change-image">Change Image</span>
                    </div>
                  ) : (
                    <div className="upload-placeholder">
                      <span className="upload-icon">📷</span>
                      <span className="upload-text">Choose an image</span>
                    </div>
                  )}
                </label>
              </div>
              {errors.image && <span className="error-message">{errors.image}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description..."
              rows={isMobile ? 4 : isTablet ? 5 : 6}
              className={errors.description ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          {/* Responsive Button Layout */}
          <div 
            className="form-actions"
            style={{ flexDirection: isMobile || isTablet ? 'column' : 'row' }}
          >
            <button
              type="button"
              onClick={handleCancel}
              className="btn-secondary"
              disabled={isSubmitting}
              style={{ 
                width: isMobile || isTablet ? '100%' : 'auto',
                marginBottom: isMobile || isTablet ? '1rem' : '0'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
              style={{ width: isMobile || isTablet ? '100%' : 'auto' }}
            >
              {isSubmitting ? 'Adding Product...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct; 