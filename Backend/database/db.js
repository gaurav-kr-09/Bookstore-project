import mongoose from "mongoose";
import { configDotenv } from "dotenv";
configDotenv();

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connection successfull");;
  } catch (error) {
    console.error("Error: ", error);
    process.exit(1)
  }
}

export default connectToDB;