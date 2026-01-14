import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import dotenv from "dotenv";

dotenv.config();

const seedAdmin = async (): Promise<void> => {
  await mongoose.connect(process.env.MONGO_URI as string);

  const email = "admin@healthcare.com";
  const password = "123456";

  const exists = await Admin.findOne({ email });
  if (exists) {
    console.log("Admin already exists");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await Admin.create({
    email,
    password: hashedPassword,
  });

  console.log("Admin seeded successfully");
  process.exit(0);
};

seedAdmin();
