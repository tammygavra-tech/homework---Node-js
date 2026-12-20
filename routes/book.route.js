import { Router } from "express";
import { getAllBooks, getBookById, createBook, updateBook, borrowBook, returnBook, deleteBook } from "../controllers/book.controller.js";

const router = Router()

router.get('/', getAllBooks)
router.get('/:id', getBookById)
router.post('/', createBook)
router.put('/:id', updateBook)
router.patch('/:id/borrow', borrowBook)
router.patch('/:id/return', returnBook)
router.delete('/:id', deleteBook)

export default router
