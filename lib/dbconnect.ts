import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const DBURL = process.env.DBURL;

if (!DBURL) {
  throw new Error("Database connection string (DBURL) is not defined in environment variables.");
}


export const connectDB = async () => {
  try {
    await mongoose.connect(DBURL);
    console.log("Database connected successfully");
  } catch (err) {
    console.error("Database not connected:", err);
    throw err;
  }
};
