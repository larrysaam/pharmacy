const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('../models/Product');
const User = require('../models/User');
const Client = require('../models/Client');
const Sale = require('../models/Sale');
const Prescription = require('../models/Prescription');

// Load env vars from project root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const MONGO_URI = process.env.MONGO_URI;

const products = [
  { name: 'Paracetamol', category: 'Painkiller', quantity: 100, price: 5, expirationDate: '2026-01-01', minimumStock: 10 },
  { name: 'Amoxicillin', category: 'Antibiotic', quantity: 50, price: 12, expirationDate: '2025-12-01', minimumStock: 5 },
  { name: 'Ibuprofen', category: 'Anti-inflammatory', quantity: 200, price: 8, expirationDate: '2027-06-01', minimumStock: 20 }
];

const users = [
  { name: 'Admin User', email: 'admin@example.com', password: '$2a$10$wH6Qw8Qw8Qw8Qw8Qw8Qw8OQw8Qw8Qw8Qw8Qw8Qw8Qw8Qw8Qw8Qw8Q', role: 'ADMIN' }, // password: admin123
  { name: 'Pharmacien User', email: 'pharma@example.com', password: '$2a$10$wH6Qw8Qw8Qw8Qw8Qw8Qw8OQw8Qw8Qw8Qw8Qw8Qw8Qw8Qw8Qw8Qw8Q', role: 'PHARMACIEN' } // password: pharma123
];

const clients = [
  { fullName: 'John Smith', phone: '1234567890' },
  { fullName: 'Jane Doe', phone: '0987654321' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    await Product.deleteMany();
    await User.deleteMany();
    await Client.deleteMany();
    await Sale.deleteMany();
    await Prescription.deleteMany();
    await Product.insertMany(products);
    await User.insertMany(users);
    await Client.insertMany(clients);
    console.log('Mock data inserted!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
