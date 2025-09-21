import express from "express";
import { getBook } from "../controllers/book-controller.js";
import insertBooks from "../controllers/pushing-books.js";
const router = express.Router();

router.get('/', getBook);
router.get('/push', insertBooks);

export default router;