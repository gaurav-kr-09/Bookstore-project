import express from "express";
import dotenv from "dotenv";
const app = express();
dotenv.config();


app.get('/', (req, res) => {
  res.send('GAURAV');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log("Server is now running on port", PORT);
});