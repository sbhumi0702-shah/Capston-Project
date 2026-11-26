require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const Contact = require("./models/Contact");

const app = express();
const port = process.env.PORT || 8080;

// Connect to MongoDB
connectDB();

// ================= MIDDLEWARE =================

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("DB connection error:", err);
    res.status(500).json({ message: "Database connection failed", error: err.message });
  }
});

app.use(cors());
app.use(express.json());

// Custom Logger Middleware
const logger = (req, res, next) => {
  console.log("--------------------------------");
  console.log("Method:", req.method);
  console.log("URL:", req.url);
  console.log("Time:", new Date().toLocaleString());
  next();
};

app.use(logger);

// Helper function to build ID query (supports both numeric id and MongoDB _id)
const buildIdQuery = (idParam) => {
  if (!isNaN(idParam)) {
    return { id: Number(idParam) };
  }
  if (mongoose.Types.ObjectId.isValid(idParam)) {
    return { _id: idParam };
  }
  return { id: idParam };
};

// ================= HOME ROUTE =================

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Online Product Management API",
    status: "Active",
    database: "MongoDB (product-db)",
    endpoints: {
      getAllProducts: "GET /products",
      searchProducts: "GET /products/search?category=Electronics",
      getProductById: "GET /products/:id",
      addProduct: "POST /products",
      updateProduct: "PUT /products/:id",
      deleteProduct: "DELETE /products/:id",
      submitContact: "POST /contact",
      getMessages: "GET /contact"
    }
  });
});

// ================= GET ALL PRODUCTS =================

app.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ id: 1 });
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
});

// ================= SEARCH PRODUCTS =================
// Supports searching by Name, Category, or ID
// Example: /products/search?category=Electronics or /products/search?q=Fan

app.get("/products/search", async (req, res) => {
  try {
    const term = (req.query.q || req.query.category || req.query.name || req.query.search || "").trim();

    if (!term) {
      return res.status(400).json({
        message: "Search term is required"
      });
    }

    // Escape regex special characters safely
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedTerm, "i");

    const searchConditions = [
      { name: { $regex: regex } },
      { category: { $regex: regex } }
    ];

    if (!isNaN(term)) {
      searchConditions.push({ id: Number(term) });
    }

    const result = await Product.find({ $or: searchConditions }).sort({ id: 1 });

    if (result.length > 0) {
      res.status(200).json(result);
    } else {
      res.status(404).json({
        message: `No products found matching '${term}'`
      });
    }
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Error searching products", error: error.message });
  }
});

// ================= GET PRODUCT BY ID =================
// Example: /products/101

app.get("/products/:id", async (req, res) => {
  try {
    const query = buildIdQuery(req.params.id);
    const product = await Product.findOne(query);

    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({
        message: "Product not found"
      });
    }
  } catch (error) {
    console.error("Error getting product by ID:", error);
    res.status(500).json({ message: "Failed to get product", error: error.message });
  }
});

// ================= ADD PRODUCT =================

app.post("/products", async (req, res) => {
  try {
    const { name, price, quantity, category } = req.body;

    if (!name || price === undefined || quantity === undefined || !category) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Auto-calculate next integer ID
    const lastProduct = await Product.findOne().sort({ id: -1 });
    const nextId = lastProduct && typeof lastProduct.id === "number" ? lastProduct.id + 1 : 101;

    const newProduct = new Product({
      id: nextId,
      name: name.trim(),
      price: Number(price),
      quantity: Number(quantity),
      category: category.trim()
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product added successfully",
      product: newProduct
    });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ message: "Failed to add product", error: error.message });
  }
});

// ================= UPDATE PRODUCT =================

app.put("/products/:id", async (req, res) => {
  try {
    const { name, price, quantity, category } = req.body;

    if (!name || price === undefined || quantity === undefined || !category) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const query = buildIdQuery(req.params.id);

    const updatedProduct = await Product.findOneAndUpdate(
      query,
      {
        name: name.trim(),
        price: Number(price),
        quantity: Number(quantity),
        category: category.trim()
      },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Failed to update product", error: error.message });
  }
});

// ================= DELETE PRODUCT =================

app.delete("/products/:id", async (req, res) => {
  try {
    const query = buildIdQuery(req.params.id);

    const deletedProduct = await Product.findOneAndDelete(query);

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
});

// ================= CONTACT / FEEDBACK ROUTES =================

app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "All contact fields (name, email, message) are required"
      });
    }

    const newFeedback = new Contact({
      name: name.trim(),
      email: email.trim(),
      message: message.trim()
    });

    await newFeedback.save();

    res.status(201).json({
      message: "Thank you for reaching out! Your message was received.",
      feedback: newFeedback
    });
  } catch (error) {
    console.error("Error saving contact message:", error);
    res.status(500).json({ message: "Failed to save contact message", error: error.message });
  }
});

app.get("/contact", async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching contact messages:", error);
    res.status(500).json({ message: "Failed to fetch messages", error: error.message });
  }
});

// ================= 404 MIDDLEWARE =================

app.use((req, res) => {
  res.status(404).json({
    message: "API endpoint not found"
  });
});

// ================= START SERVER =================

if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Connected to MongoDB database: product-db`);
  });
}

module.exports = app;
