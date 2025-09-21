import sampleData from "../data/list.js";
import Book from "../models/book-model.js";

const insertBooks = async (req, res) => {
  try {    
    const result = await Book.insertMany(sampleData);

    res.status(200).json({
      success: true,
      message: `Inserted ${result.length} books`
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some Error occured"
    });
  }
}

export default insertBooks;