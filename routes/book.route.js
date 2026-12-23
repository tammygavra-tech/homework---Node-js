// כל הניתובים שקשורים לאישות BOOK
import { Router } from "express";
import { getAllBooks, getBookById, createBook, updateBook, borrowBook, returnBook, deleteBook } from "../controllers/book.controller.js";
import { checkAuth } from "../middlewares/auth.middleware.js";

const router = Router()

router.get('/', getAllBooks)
router.get('/:id', getBookById)
router.post('/', createBook)
router.put('/:id', updateBook)
// השאלת ספר - משתמש מחובר (בדיקת מנהל או קוד זהה ב controller)
router.patch('/:id/borrow', checkAuth, borrowBook)
router.patch('/:id/return', returnBook)
router.delete('/:id', deleteBook)

export default router
