import mongoose from "mongoose";
import logger from "../utils/logger.js";
import Admin from "../models/Admin.js";

const seedAdmin = async () => {
  try {
    const count = await Admin.countDocuments();
    if (count === 0) {
      const email = process.env.ADMIN_EMAIL || "admin@enclave.com";
      const password = process.env.ADMIN_PASSWORD || "admin12345";
      await Admin.create({ email, password });
      logger.info(`Default admin seeded successfully with email: ${email}`);
    }
  } catch (error) {
    logger.error(`Failed to seed default admin: ${error.message}`);
  }
};

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);

    logger.info(`MongoDB Connected: ${connection.connection.host}`);
    
    // Seed default admin user
    await seedAdmin();
  } catch (error) {
    logger.error(`MongoDB Connection Failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;