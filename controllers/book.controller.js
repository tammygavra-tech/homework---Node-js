// כל הפונקציות הלוגיות שקשורות לאישות BOOK
// כל הקריאות ל DB
import Book from '../models/book.model.js'
import User from '../models/user.model.js'

// קבלת כל הספרים, עם חיפוש לפי שם ודפדוף
// http://localhost:5000/books?name=עולם&page=1&limit=2
export const getAllBooks = async (req, res, next) => {
    const name = req.query.name || ""
    const page = +req.query.page || 1
    const limit = +req.query.limit || 10
    try {
        const books = await Book.find()
        const filteredBooks = books.filter((b) => (b.name || "").includes(name))
        const start = (page - 1) * limit
        res.status(200).json(filteredBooks.slice(start, start + limit))
    } catch (err) {
        return next(err)
    }
}

// קבלת ספר לפי קוד
// הקוד הוא _id שמונגו יוצר לבד
export const getBookById = async (req, res, next) => {
    const id = req.params.id
    try {
        const book = await Book.findById(id)
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}

// הוספת ספר
export const createBook = async (req, res, next) => {
    try {
        const b = new Book({
            name: req.body.name,
            price: req.body.price,
            categories: req.body.categories,
            author: req.body.author
        })
        await b.save()
        res.status(201).json(b)
    } catch (err) {
        return next(err)
    }
}

// עדכון ספר - בלי שדות ההשאלה
export const updateBook = async (req, res, next) => {
    const id = req.params.id
    const update = {
        name: req.body.name,
        price: req.body.price,
        categories: req.body.categories,
        author: req.body.author
    }
    try {
        // new: true - מחזיר את הספר אחרי העדכון ולא לפניו
        const book = await Book.findByIdAndUpdate(id, update, { new: true })
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}

// ביצוע השאלה - מעדכן גם את המשתמש
// מותר למנהל, או למשתמש שמשאיל לעצמו (קוד זהה לקוד שבטוקן)
export const borrowBook = async (req, res, next) => {
    const id = req.params.id
    if (req.user.role !== 'admin' && req.user.id !== req.body.customerId) {
        return next({ status: 403, message: "you can borrow only for yourself" })
    }
    try {
        const book = await Book.findById(id)
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        const user = await User.findById(req.body.customerId)
        if (!user) {
            return next({ status: 404, message: "user not found" })
        }
        if (book.isBorrowed) {
            return next({ status: 400, message: "book is already borrowed" })
        }
        book.borrows.push({ date: new Date(), customerId: user.id })
        book.isBorrowed = true
        // save - שומר במסד הנתונים את השינויים שעשינו באובייקט
        await book.save()
        user.borrowedBooks.push(id)
        await user.save()
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}

// ביצוע החזרה - מעדכן גם את המשתמש
export const returnBook = async (req, res, next) => {
    const id = req.params.id
    try {
        const book = await Book.findById(id)
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        // המשתמש ששאל את הספר נמצא בהשאלה האחרונה
        const lastBorrow = book.borrows[book.borrows.length - 1]
        if (lastBorrow) {
            const user = await User.findById(lastBorrow.customerId)
            if (user) {
                user.borrowedBooks = user.borrowedBooks.filter(bookId => bookId !== id)
                await user.save()
            }
        }
        book.isBorrowed = false
        await book.save()
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}

// מחיקת ספר לפי קוד
export const deleteBook = async (req, res, next) => {
    const id = req.params.id
    try {
        const book = await Book.findByIdAndDelete(id)
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}
