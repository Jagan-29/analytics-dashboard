const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Analytics = require('../models/Analytics');

const FIRST_NAMES = [
  'James', 'Olivia', 'Liam', 'Emma', 'Noah', 'Ava', 'Ethan', 'Sophia',
  'Mason', 'Isabella', 'Lucas', 'Mia', 'Logan', 'Amelia', 'Aiden', 'Harper',
  'Jackson', 'Evelyn', 'Sebastian', 'Abigail',
];
const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
];

const PRODUCT_CATEGORIES = ['Electronics', 'Apparel', 'Home & Kitchen', 'Beauty', 'Sports', 'Books'];
const PRODUCT_NAMES = [
  'Wireless Headphones', 'Smart Watch', 'Bluetooth Speaker', 'Laptop Stand',
  'USB-C Hub', 'Mechanical Keyboard', 'Wireless Mouse', '4K Monitor',
  'Running Shoes', 'Denim Jacket', 'Cotton T-Shirt', 'Winter Coat',
  'Leather Wallet', 'Sunglasses', 'Backpack', 'Yoga Mat',
  'Coffee Maker', 'Air Fryer', 'Blender', 'Cookware Set',
  'Face Serum', 'Moisturizer Cream', 'Shampoo Set', 'Perfume',
  'Dumbbell Set', 'Resistance Bands', 'Tennis Racket', 'Basketball',
  'Fiction Novel', 'Cookbook', 'Self-Help Book', 'Notebook Set',
  'Desk Lamp', 'Office Chair', 'Standing Desk', 'Wall Clock',
  'Phone Case', 'Tablet Stand', 'Power Bank', 'HDMI Cable',
];
const STATUSES_PRODUCT = ['in-stock', 'low-stock', 'out-of-stock'];
const STATUSES_ORDER = ['pending', 'processing', 'completed', 'cancelled'];
const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max, decimals = 2) =>
  Number((Math.random() * (max - min) + min).toFixed(decimals));

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Analytics.deleteMany();

    // ---------- USERS ----------
    console.log('Seeding users...');
    const users = [];

    users.push({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin@123',
      role: 'admin',
      status: 'active',
    });

    for (let i = 0; i < 19; i++) {
      const first = randomItem(FIRST_NAMES);
      const last = randomItem(LAST_NAMES);
      users.push({
        name: `${first} ${last}`,
        email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@example.com`,
        password: 'Password@123',
        role: i === 0 ? 'admin' : 'user',
        status: Math.random() > 0.15 ? 'active' : 'inactive',
      });
    }

    const createdUsers = [];
    for (const u of users) {
      createdUsers.push(await User.create(u));
    }
    console.log(`${createdUsers.length} users created.`);

    // ---------- PRODUCTS ----------
    console.log('Seeding products...');
    const products = [];
    for (let i = 0; i < 40; i++) {
      const quantity = randomInt(0, 200);
      let status = 'in-stock';
      if (quantity === 0) status = 'out-of-stock';
      else if (quantity < 20) status = 'low-stock';

      products.push({
        name: `${PRODUCT_NAMES[i % PRODUCT_NAMES.length]}${i >= PRODUCT_NAMES.length ? ` ${Math.ceil((i + 1) / PRODUCT_NAMES.length)}` : ''}`,
        category: randomItem(PRODUCT_CATEGORIES),
        price: randomFloat(9.99, 999.99),
        quantity,
        status,
      });
    }
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products created.`);

    // ---------- ORDERS ----------
    console.log('Seeding orders...');
    const orders = [];
    for (let i = 0; i < 100; i++) {
      const customer = randomItem(createdUsers);
      const product = randomItem(createdProducts);
      const daysAgo = randomInt(0, 365);
      const createdAt = new Date();
      createdAt.setDate(createdAt.getDate() - daysAgo);

      orders.push({
        customer: customer.name,
        product: product.name,
        amount: randomFloat(15, 1500),
        status: randomItem(STATUSES_ORDER),
        createdAt,
      });
    }
    const createdOrders = await Order.insertMany(orders);
    console.log(`${createdOrders.length} orders created.`);

    // ---------- ANALYTICS (12 months) ----------
    console.log('Seeding analytics...');
    const analyticsDocs = [];
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 12; i++) {
      analyticsDocs.push({
        month: MONTHS[i],
        year: currentYear,
        revenue: randomInt(8000, 50000),
        sales: randomInt(100, 800),
        visitors: randomInt(2000, 15000),
        newUsers: randomInt(50, 400),
        returningUsers: randomInt(100, 600),
        orders: randomInt(50, 300),
      });
    }
    const createdAnalytics = await Analytics.insertMany(analyticsDocs);
    console.log(`${createdAnalytics.length} analytics records created.`);

    console.log('\n✅ Seed data inserted successfully!');
    console.log('----------------------------------------');
    console.log('Admin login -> email: admin@example.com | password: Admin@123');
    console.log('----------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
