// FashionShopSchema.js
const mongoose = require("mongoose");

// Task 1.2: Create a Mongoose Schema and Model
const fashionShopSchema = new mongoose.Schema({
  "Product Category": { type: String, required: true },
  "Product Name": { type: String, required: true },
  "Units Sold": { type: Number, required: true },
  Returns: { type: Number, required: true },
  Revenue: { type: Number, required: true },
  "Customer Rating": { type: Number, required: true },
  "Stock Level": { type: Number, required: true },
  Season: { type: String, required: true },
  "Trend Score": { type: Number, required: true },
});

// Create the model using the collection name 'FashionShopData' (Task 1.1)
// const FashionModel = mongoose.model("FashionShopData", fashionShopSchema);

module.exports = mongoose.model(
  "bookmodel",
  fashionShopSchema,
  "FashionShopData"
);
