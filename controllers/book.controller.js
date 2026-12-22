import Book from '../models/book.model.js'
import { users } from '../db.js'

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

export const updateBook = async (req, res, next) => {
    const id = req.params.id
    const update = {
        name: req.body.name,
        price: req.body.price,
        categories: req.body.categories,
        author: req.body.author
    }
    try {
        const book = await Book.findByIdAndUpdate(id, update, { new: true })
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}

export const borrowBook = async (req, res, next) => {
    const id = req.params.id
    try {
        const book = await Book.findById(id)
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        const user = users.find(u => u.id === req.body.customerId)
        if (!user) {
            return next({ status: 404, message: "user not found" })
        }
        if (book.isBorrowed) {
            return next({ status: 400, message: "book is already borrowed" })
        }
        book.borrows.push({ date: new Date(), customerId: user.id })
        book.isBorrowed = true
        await book.save()
        user.borrowedBooks.push(id)
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}

export const returnBook = async (req, res, next) => {
    const id = req.params.id
    try {
        const book = await Book.findById(id)
        if (!book) {
            return next({ status: 404, message: "book not found" })
        }
        const lastBorrow = book.borrows[book.borrows.length - 1]
        if (lastBorrow) {
            const user = users.find(u => u.id === lastBorrow.customerId)
            if (user) {
                user.borrowedBooks = user.borrowedBooks.filter(bookId => bookId !== id)
            }
        }
        book.isBorrowed = false
        await book.save()
        return res.status(200).json(book)
    } catch (err) {
        return next(err)
    }
}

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
