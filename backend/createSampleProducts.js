const mongoose = require('mongoose');
require('dotenv').config({ path: './config.env' });

// Import the Product model
const Product = require('./models/Product');

// Sample products data
const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    category: "Electronics",
    description: "High-quality wireless headphones with noise cancellation, perfect for music lovers and professionals. Features include 30-hour battery life, premium sound quality, and comfortable over-ear design.",
    image: "/uploads/image-1756551956612-296039696.avif",
    stock: 25,
    rating: 4.5,
    numReviews: 12
  },
  {
    name: "Smart Fitness Watch",
    price: 199.99,
    category: "Electronics",
    description: "Advanced fitness tracking watch with heart rate monitor, GPS, and sleep tracking. Water-resistant design with 7-day battery life and smartphone connectivity.",
    image: "/uploads/image-1756551370543-739101413.jpg",
    stock: 15,
    rating: 4.8,
    numReviews: 28
  },
  {
    name: "Premium Coffee Maker",
    price: 149.99,
    category: "Home & Garden",
    description: "Professional-grade coffee maker with programmable settings, thermal carafe, and built-in grinder. Perfect for coffee enthusiasts who want barista-quality coffee at home.",
    image: "/uploads/image-1756541416504-720419652.jpg",
    stock: 8,
    rating: 4.6,
    numReviews: 19
  }
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Create sample products
const createSampleProducts = async () => {
  try {
    // Clear existing products (optional - remove this if you want to keep existing ones)
    // await Product.deleteMany({});
    
    // Check if products already exist
    const existingProducts = await Product.find({});
    if (existingProducts.length > 0) {
      console.log(`ℹ️  Found ${existingProducts.length} existing products. Skipping creation.`);
      console.log('📋 Existing products:');
      existingProducts.forEach(product => {
        console.log(`   - ${product.name} (${product.category}) - $${product.price}`);
      });
      return;
    }

    // Create new products
    const createdProducts = await Product.insertMany(sampleProducts);
    
    console.log(`✅ Successfully created ${createdProducts.length} sample products:`);
    createdProducts.forEach(product => {
      console.log(`   - ${product.name} (${product.category}) - $${product.price}`);
    });
    
    console.log('\n🎉 Sample products are now available in your e-store!');
    console.log('🌐 Visit http://localhost:3000/products to see them');
    
  } catch (error) {
    console.error('❌ Error creating sample products:', error);
  }
};

// Main execution
const main = async () => {
  console.log('🚀 Starting sample products creation...\n');
  
  await connectDB();
  await createSampleProducts();
  
  // Close connection
  await mongoose.connection.close();
  console.log('\n🔌 Database connection closed');
  process.exit(0);
};

// Run the script
main().catch(error => {
  console.error('❌ Script execution failed:', error);
  process.exit(1);
});
