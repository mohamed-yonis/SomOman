import dotenv from "dotenv";
import mongoose from "mongoose";
import Admin from "../src/models/Admin.js";

dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Get email and password from command line arguments
    const email = process.argv[2];
    const password = process.argv[3];

    if (!email || !password) {
      console.error("Usage: node scripts/createAdmin.js <email> <password>");
      console.error("Example: node scripts/createAdmin.js admin@example.com mypassword123");
      process.exit(1);
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      console.log(`Admin with email ${email} already exists!`);
      process.exit(0);
    }

    // Create new admin (password will be hashed automatically by the model)
    const admin = await Admin.create({
      email,
      password, // Will be hashed by pre-save hook
      role: "admin",
    });

    console.log("✅ Admin created successfully!");
    console.log(`Email: ${admin.email}`);
    console.log(`ID: ${admin._id}`);
    console.log(`Role: ${admin.role}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();

