import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/terraphile';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin exists
    const existingAdmin = await User.findOne({ email: 'admin@terraphile.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
    } else {
      // Create admin user
      const admin = new User({
        email: 'admin@terraphile.com',
        password: 'admin123', // Change this!
        displayName: 'Admin',
        location: 'System',
        bio: 'Platform administrator',
        isAdmin: true
      });

      await admin.save();
      console.log('✅ Admin user created');
      console.log('   Email: admin@terraphile.com');
      console.log('   Password: admin123 (CHANGE THIS!)');
    }

    await mongoose.disconnect();
    console.log('✅ Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seed();
