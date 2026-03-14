const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@aroobrand.com' });
    if (existingAdmin) {
      console.log('❌ Admin already exists!');
      process.exit();
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@aroobrand.com',
      password: hashedPassword,
      isAdmin: true
    });

    console.log('✅ Admin user created successfully!');
    console.log('Email: admin@aroobrand.com');
    console.log('Password: admin123');
    console.log('User ID:', admin._id);
    
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit();
  }
};

createAdmin();