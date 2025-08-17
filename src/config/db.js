import mongoose from "mongoose";
import "dotenv/config";
import BookModel from "../models/Book.js";
import books from "./books.json" with { type: "json" };

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Database connected");

    // Creating Documents (insert many books)
    await BookModel.insertMany(books);
    console.log("Books inserted successfully");
    // process.exit();
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
