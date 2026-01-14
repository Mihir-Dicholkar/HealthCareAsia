import "dotenv/config";             // loads env vars before anything
import "./config/cloudinary.js";    // side-effect: configures Cloudinary
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import path from "path";
// Now runtime code is safe
console.log("ENV CHECK:", {
  CLOUD: process.env.CLOUDINARY_CLOUD_NAME,
  KEY: process.env.CLOUDINARY_API_KEY,
});

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5174", "http://localhost:5175", "http://localhost:5173"],
    credentials: false,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);
app.get("/", (_req, res) => res.send("Backend is working!"));
app.use("/api/products", productRoutes);
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("MongoDB connected"))
  .catch(console.error);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
