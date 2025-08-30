const express = require('express');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');
const { uploadSingle, deleteFile, getFileUrl } = require('../middleware/upload');

const router = express.Router();

// @desc    Get all products with filtering, search, and pagination
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    // Build filter object
    const filter = { isActive: true };
    
    // Category filter
    if (req.query.category) {
      filter.category = req.query.category;
    }
    
    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = parseFloat(req.query.maxPrice);
    }
    
    // Search filter
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }
    
    // Sort options
    let sort = {};
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price_asc':
          sort = { price: 1 };
          break;
        case 'price_desc':
          sort = { price: -1 };
          break;
        case 'rating':
          sort = { rating: -1 };
          break;
        case 'newest':
          sort = { createdAt: -1 };
          break;
        case 'oldest':
          sort = { createdAt: 1 };
          break;
        default:
          sort = { createdAt: -1 };
      }
    } else {
      sort = { createdAt: -1 };
    }
    
    // Execute query
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);
    
    // Get total count for pagination
    const total = await Product.countDocuments(filter);
    
    res.json({
      status: 'success',
      data: {
        products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching products'
    });
  }
});

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }
    
    res.json({
      status: 'success',
      data: product
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching product'
    });
  }
});

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
router.post('/', 
  protect, 
  admin, 
  uploadSingle,
  [
    body('name')
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage('Product name must be between 3 and 100 characters'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('category')
      .isIn(['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Automotive', 'Health', 'Toys', 'Other'])
      .withMessage('Please select a valid category'),
    body('description')
      .trim()
      .isLength({ min: 10, max: 1000 })
      .withMessage('Description must be between 10 and 1000 characters'),
    body('stock')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Stock must be a non-negative integer')
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: errors.array()
        });
      }
      
      // Check if image was uploaded
      if (!req.file) {
        return res.status(400).json({
          status: 'error',
          message: 'Product image is required'
        });
      }
      
      const productData = {
        name: req.body.name,
        price: parseFloat(req.body.price),
        category: req.body.category,
        description: req.body.description,
        image: getFileUrl(req.file.filename),
        stock: req.body.stock ? parseInt(req.body.stock) : 0
      };
      
      const product = await Product.create(productData);
      
      res.status(201).json({
        status: 'success',
        message: 'Product created successfully',
        data: product
      });
    } catch (error) {
      console.error('Create product error:', error);
      
      // Delete uploaded file if product creation fails
      if (req.file) {
        deleteFile(req.file.filename);
      }
      
      res.status(500).json({
        status: 'error',
        message: 'Error creating product'
      });
    }
  }
);

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
router.put('/:id',
  protect,
  admin,
  uploadSingle,
  [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage('Product name must be between 3 and 100 characters'),
    body('price')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('category')
      .optional()
      .isIn(['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Automotive', 'Health', 'Toys', 'Other'])
      .withMessage('Please select a valid category'),
    body('description')
      .optional()
      .trim()
      .isLength({ min: 10, max: 1000 })
      .withMessage('Description must be between 10 and 1000 characters'),
    body('stock')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Stock must be a non-negative integer')
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: errors.array()
        });
      }
      
      const product = await Product.findById(req.params.id);
      
      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
      }
      
      // Update product data
      const updateData = {};
      if (req.body.name) updateData.name = req.body.name;
      if (req.body.price) updateData.price = parseFloat(req.body.price);
      if (req.body.category) updateData.category = req.body.category;
      if (req.body.description) updateData.description = req.body.description;
      if (req.body.stock !== undefined) updateData.stock = parseInt(req.body.stock);
      
      // Handle image update
      if (req.file) {
        // Delete old image if exists
        if (product.image) {
          const oldFilename = product.image.split('/').pop();
          deleteFile(oldFilename);
        }
        updateData.image = getFileUrl(req.file.filename);
      }
      
      const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );
      
      res.json({
        status: 'success',
        message: 'Product updated successfully',
        data: updatedProduct
      });
    } catch (error) {
      console.error('Update product error:', error);
      
      // Delete uploaded file if update fails
      if (req.file) {
        deleteFile(req.file.filename);
      }
      
      res.status(500).json({
        status: 'error',
        message: 'Error updating product'
      });
    }
  }
);

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }
    
    // Delete product image
    if (product.image) {
      const filename = product.image.split('/').pop();
      deleteFile(filename);
    }
    
    await Product.findByIdAndDelete(req.params.id);
    
    res.json({
      status: 'success',
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error deleting product'
    });
  }
});

// @desc    Update product stock
// @route   PATCH /api/products/:id/stock
// @access  Private/Admin
router.patch('/:id/stock', protect, admin, async (req, res) => {
  try {
    const { stock } = req.body;
    
    // Validate stock input
    if (stock === undefined || stock === null) {
      return res.status(400).json({
        status: 'error',
        message: 'Stock value is required'
      });
    }
    
    if (!Number.isInteger(stock) || stock < 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Stock must be a non-negative integer'
      });
    }
    
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }
    
    // Update stock
    product.stock = stock;
    await product.save();
    
    res.json({
      status: 'success',
      message: 'Stock updated successfully',
      data: {
        productId: product._id,
        name: product.name,
        stock: product.stock
      }
    });
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating stock'
    });
  }
});

// @desc    Get product categories
// @route   GET /api/products/categories
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    
    res.json({
      status: 'success',
      data: categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error fetching categories'
    });
  }
});

module.exports = router;
