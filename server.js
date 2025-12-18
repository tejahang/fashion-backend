// server.js
const express = require("express");
const cors = require("cors"); // You will need this for the React frontend
const connectDB = require("./db"); // Import connection (Task 1.3)
const FashionModel = require("./FashionShopSchema"); // Import Schema (Task 1.2)

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to Database
connectDB();

app.get("/", async (req, res) => {
  // res.send("OK");
  try {
    const allProducts = await FashionModel.find({}); // Empty curly braces means "find everything"
    res.json(allProducts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// TEST ROUTE: Get ALL products
app.get("/api/test/all", async (req, res) => {
  try {
    const allProducts = await FashionModel.find({}); // Empty curly braces means "find everything"
    res.json(allProducts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------
// Task 1.5: POST - Add new data (All 9 fields)
// ---------------------------------------------------------
app.post("/api/addproduct", async (req, res) => {
  try {
    const newProduct = new FashionModel(req.body);
    await newProduct.save();
    res
      .status(201)
      .json({ message: "Product added successfully", data: newProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------
// Task 1.6: POST - Update a record by Product Name
// ---------------------------------------------------------
app.post("/api/updateproduct", async (req, res) => {
  try {
    const { "Product Name": prodName, ...updateData } = req.body;

    // findOneAndUpdate(filter, update, options)
    const updatedProduct = await FashionModel.findOneAndUpdate(
      { "Product Name": prodName },
      updateData,
      { new: true } // Returns the updated document
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product updated", data: updatedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------
// Task 1.7: POST - Delete a record by Product Name
// ---------------------------------------------------------
app.post("/api/deleteproduct", async (req, res) => {
  try {
    const prodName = req.body["Product Name"];

    const deletedProduct = await FashionModel.findOneAndDelete({
      "Product Name": prodName,
    });

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully", data: deletedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------
// Task 1.8: GET - Show Total Units, Returns, Revenue for a Season
// ---------------------------------------------------------
app.get("/api/seasontotals/:season", async (req, res) => {
  try {
    const season = req.params.season;

    const stats = await FashionModel.aggregate([
      { $match: { Season: season } },
      {
        $group: {
          _id: "$Season",
          totalUnitsSold: { $sum: "$Units Sold" },
          totalReturns: { $sum: "$Returns" },
          totalRevenue: { $sum: "$Revenue" },
        },
      },
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------
// Task 1.9: GET - Display first 10 records where Units Sold > Value
// ---------------------------------------------------------
app.get("/api/topsales", async (req, res) => {
  try {
    const { season, minUnits } = req.query;

    const products = await FashionModel.find({
      Season: season,
      "Units Sold": { $gt: Number(minUnits) },
    }).limit(10);

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------
// Task 1.10: GET - Display products where Avg Rating meets condition
// (Interpretation: Get products in a season with Rating > user value)
// ---------------------------------------------------------
app.get("/api/highrated", async (req, res) => {
  try {
    const { season, minRating } = req.query;

    const products = await FashionModel.find({
      Season: season,
      "Customer Rating": { $gte: Number(minRating) },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Task 1.4: Run the web server
const PORT = 5500;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
