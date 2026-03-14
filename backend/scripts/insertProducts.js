const mongoose = require('mongoose');
const Product = require('../models/Product');
const sampleProducts = require('./sampleProducts');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB Connected...');
    
    // Clear existing products (optional)
    await Product.deleteMany({});
    console.log('Existing products cleared');
    
    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`${products.length} products inserted successfully!`);
    
    process.exit();
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit();
  });