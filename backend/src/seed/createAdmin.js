import "dotenv/config";
import bcrypt from "bcryptjs";
import connectDB from "../config/database.js";
import userModel from "../models/user.model.js";

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await userModel.findOne({
      userType: "admin",
    });

    if (existingAdmin) {
      console.log("Admin account already exists");
      process.exit(0);
    }

    const { ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_USERNAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin environment variables are missing");
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    await userModel.create({
      username: ADMIN_USERNAME,
      email: ADMIN_EMAIL,
      password: hashedPassword,
      userType: "admin",
    });

    console.log("Admin account created successfully");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();
