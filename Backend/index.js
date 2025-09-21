import express from "express";
import { configDotenv } from "dotenv";
import connectToDB from "./database/db.js";
import bookRoute from "./routes/book-routes.js";
import cors from "cors";

const app = express();
app.use(cors());
configDotenv();
connectToDB();

// Defining routes
app.use("/book", bookRoute);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("Server is now running on port", PORT);
});