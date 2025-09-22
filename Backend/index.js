import express from "express";
import { configDotenv } from "dotenv";
import connectToDB from "./database/db.js";
import bookRoute from "./routes/book-routes.js";
import userRoute from "./routes/user-routes.js";
import cors from "cors";

const app = express();
app.use(cors());
configDotenv();
connectToDB();
app.use(express.json())

// Defining routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("Server is now running on port", PORT);
});