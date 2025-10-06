import express from "express";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();
const PORT = 3000;

await connectDB();

app.use(express.json());

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Product Management API");
});

mongoose.connection.on("connected", () => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB Error:", err);
});
