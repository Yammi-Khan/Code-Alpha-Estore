const mongoose = require('mongoose');
require('dotenv').config({ path: './config.env' });

// Load your Product model
const Product = require('./models/Product');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('Connected to MongoDB ✅');

  // Find all products
  const products = await Product.find();

  for (let product of products) {
    // If path is missing "/uploads/", fix it
    if (product.imageUrl && !product.imageUrl.startsWith('/uploads/')) {
      // Extract only filename
      const fileName = product.imageUrl.split('\\').pop().split('/').pop();

      product.imageUrl = `/uploads/${fileName}`;
      await product.save();

      console.log(`✔ Fixed imageUrl for: ${product.name} → ${product.imageUrl}`);
    }
  }

  console.log('🎉 Image URLs update complete!');
  mongoose.disconnect();
})
.catch(err => {
  console.error('MongoDB connection error ❌:', err);
});
