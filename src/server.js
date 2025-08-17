import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import bookRoutes from "./routes/bookRoutes.js";

connectDB();

const app = express();
app.use(express.json());

// Routes
app.use("/api/books", bookRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server is connecting on port ${port}`));
