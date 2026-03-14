const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const skincareImages = [
  {
    title: /Hydrating Facial Cleanser|Cleanser/i,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03"
  },
  {
    title: /Vitamin C Brightening Serum|Serum/i,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc"
  },
  {
    title: /Niacinamide/i,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273"
  },
  {
    title: /SPF 50 Mineral Sunscreen|Sunscreen|SPF/i,
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6"
  },
  {
    title: /Retinol Anti-Aging Cream|Retinol|Anti-Aging/i,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
  },
  {
    title: /Hydrating Hyaluronic Acid Toner|Toner|Hyaluronic/i,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd"
  },
  {
    title: /Moisturizing Body Lotion|Body Lotion|Lotion/i,
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30"
  },
  {
    title: /Nourishing Hair Mask|Hair Mask|Hair/i,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
  }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce')
  .then(async () => {
    console.log('✅ MongoDB Connected...');
    
    const totalProducts = await Product.countDocuments();
    console.log(`📊 Total products in database: ${totalProducts}`);
    
    if (totalProducts === 0) {
      console.log('❌ No products found!');
      console.log('👉 Please run: node scripts/insertProducts.js');
      process.exit();
    }
    
    let updatedCount = 0;
    for (const update of skincareImages) {
      const result = await Product.updateMany(
        { title: update.title },
        { $set: { image: update.image } }
      );
      if (result.modifiedCount > 0) {
        console.log(`✅ Updated ${result.modifiedCount} products: ${update.title}`);
        updatedCount += result.modifiedCount;
      }
    }
    
    console.log(`\n✅ ${updatedCount} products updated with skincare images!`);
    
    const products = await Product.find({});
    console.log('\n📸 Final Products with Images:');
    products.forEach(p => {
      console.log(`- ${p.title.substring(0, 30)}...`);
      console.log(`  Image: ${p.image}`);
    });
    
    process.exit();
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit();
  });