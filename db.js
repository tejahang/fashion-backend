// const mongoose = require("mongoose");

// // Task 1.3: Create a separate file to make a connection with MongoDB
// const connectDB = async () => {
//   try {
//     // UPDATED: Removed deprecated options
//     await mongoose.connect("mongodb://127.0.0.1:27017/FashionShop");
//     console.log("MongoDB Connected Successfully");
//   } catch (err) {
//     console.error("MongoDB connection error:", err);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;

mongoose = require("mongoose");
// const MONG_URI = "mongodb://localhost:27017/BooksData";

// import mongoose from "mongoose";

console.log(`Mongoose installed version: ${mongoose.version}`);

const MONG_URI =
  process.env.MONG_URI || "mongodb://localhost:27017/FashionShop";

async function connectDB() {
  try {
    await mongoose.connect(MONG_URI);
    (" Connection successful to ${MONG_URI}");
    console.log("Current Mongoose version: ${mongoose.version}");
  } catch (error) {
    console.error(" Error occurred: ${error.message}");
    process.exit(1);
  }
}

// Optional: Handle connection events
mongoose.connection.on("disconnected", () => {
  console.log(" MongoDB disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB error: ${err}");
});

// Graceful shutdown
process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("MongoDB connection closed due to app termination");
  process.exit(0);
});

// export default connectDB;
module.exports = connectDB;
