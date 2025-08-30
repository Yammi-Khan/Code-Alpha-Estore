// Frontend Configuration
// This file centralizes all configuration values for the frontend

const config = {
  // API Configuration
  API_BASE_URL: 'http://localhost:5000',
  API_ENDPOINTS: {
    PRODUCTS: '/api/products',
    USERS: '/api/users',
    CART: '/api/cart',
    ORDERS: '/api/orders'
  },

  // Frontend Configuration
  FRONTEND_URL: 'http://localhost:3000',
  ENVIRONMENT: 'development',

  // Feature Flags
  FEATURES: {
    DARK_MODE: true,
    SEARCH: true,
    FILTERS: true,
    CART: true,
    ADMIN: true
  },

  // UI Configuration
  UI: {
    ANIMATION_DURATION: 300,
    MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    PRODUCTS_PER_PAGE: 12,
    MAX_DESCRIPTION_LENGTH: 100
  },

  // Validation Rules
  VALIDATION: {
    MIN_NAME_LENGTH: 3,
    MAX_NAME_LENGTH: 100,
    MIN_DESCRIPTION_LENGTH: 10,
    MAX_DESCRIPTION_LENGTH: 1000,
    MIN_PASSWORD_LENGTH: 6,
    MIN_PRICE: 0
  }
};

export default config;
