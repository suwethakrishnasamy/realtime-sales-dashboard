require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Order = require('./models/Order');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Order.deleteMany({});

    // Create Admin User
    const admin = await User.create({
      username: 'admin',
      password: 'admin123',
      role: 'admin'
    });

    // Create Regular Users
    const users = await User.insertMany([
      { username: 'john_doe', password: 'password123', role: 'user' },
      { username: 'jane_smith', password: 'password123', role: 'user' },
      { username: 'bob_wilson', password: 'password123', role: 'user' },
      { username: 'alice_brown', password: 'password123', role: 'user' },
      { username: 'charlie_davis', password: 'password123', role: 'user' }
    ]);

    console.log('✅ Users created');

    // Create Sample Orders
    const products = ['Laptop', 'Phone', 'Tablet', 'Headphones', 'Smartwatch', 'Camera', 'Monitor'];
    const orders = [];

    for (let i = 0; i < 50; i++) {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const randomAmount = Math.floor(Math.random() * 2000) + 100;
      const randomStatus = Math.random() > 0.2 ? 'completed' : 'pending';
      
      // Create orders spread across different months
      const monthsAgo = Math.floor(Math.random() * 6);
      const orderDate = new Date();
      orderDate.setMonth(orderDate.getMonth() - monthsAgo);

      orders.push({
        userId: randomUser._id,
        product: randomProduct,
        amount: randomAmount,
        status: randomStatus,
        createdAt: orderDate
      });
    }

    await Order.insertMany(orders);

    console.log('✅ Sample orders created');
    console.log('\n📊 Database seeded successfully!');
    console.log(`\n🔐 Admin Login Credentials:`);
    console.log(`Username: admin`);
    console.log(`Password: admin123\n`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();