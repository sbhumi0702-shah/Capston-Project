const mongoose = require("mongoose");
const Product = require("../models/Product");

const initialProducts = [
  {
    id: 101,
    name: "Laptop",
    price: 55000,
    quantity: 10,
    category: "Electronics"
  },
  {
    id: 102,
    name: "Mobile",
    price: 25000,
    quantity: 20,
    category: "Electronics"
  },
  {
    id: 103,
    name: "Shoes",
    price: 3000,
    quantity: 15,
    category: "Fashion"
  },
  {
    id: 104,
    name: "Watch",
    price: 5000,
    quantity: 8,
    category: "Accessories"
  }
];

let isConnected = false;

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/product-db";
  try {
    const conn = await mongoose.connect(uri);
    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`);

    // Seed initial products if collection is empty
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(initialProducts);
      console.log("📦 Sample products inserted into 'products' collection in product-db.");
    }
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // If localhost fails due to IPv6 resolution on Windows, try 127.0.0.1
    if (uri.includes("localhost")) {
      try {
        const fallbackUri = uri.replace("localhost", "127.0.0.1");
        console.log(`Retrying with fallback URI: ${fallbackUri}`);
        const fallbackConn = await mongoose.connect(fallbackUri);
        isConnected = true;
        console.log(`✅ MongoDB Connected via fallback: ${fallbackConn.connection.host}/${fallbackConn.connection.name}`);
        const count = await Product.countDocuments();
        if (count === 0) {
          await Product.insertMany(initialProducts);
          console.log("📦 Sample products inserted into 'products' collection in product-db.");
        }
        return;
      } catch (fallbackError) {
        console.error(`❌ Fallback MongoDB Connection Error: ${fallbackError.message}`);
      }
    }
    if (!process.env.VERCEL) {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
