import { books, users } from '../db.js'

let booksList = books

export const getAllBooks = (req, res) => {
    const name = req.query.name || ""
    const page = +req.query.page || 1
    const limit = +req.query.limit || 10

    const filteredBooks = booksList.filter((b) => b.name.includes(name))
    const start = (page - 1) * limit
    res.status(200).json(filteredBooks.slice(start, start + limit))
}

export const getBookById = (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    return res.status(200).json(book)
}

export const createBook = (req, res) => {
    const b = {
        id: req.body.id,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        isBorrowed: false,
        borrows: []
    }
    booksList.push(b)
    res.status(201).json(b)
}

export const updateBook = (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    book.name = req.body.name
    book.category = req.body.category
    book.price = req.body.price
    return res.status(200).json(book)
}

export const borrowBook = (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    const user = users.find(u => u.id === req.body.customerId)
    if (!user) {
        return res.status(404).json({ error: "user not found" })
    }
    if (book.isBorrowed) {
        return res.status(400).json({ error: "book is already borrowed" })
    }
    book.borrows.push({ date: new Date(), customerId: user.id })
    book.isBorrowed = true
    user.borrowedBooks.push(book.id)
    return res.status(200).json(book)
}

export const returnBook = (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    const lastBorrow = book.borrows[book.borrows.length - 1]
    if (lastBorrow) {
        const user = users.find(u => u.id === lastBorrow.customerId)
        if (user) {
            user.borrowedBooks = user.borrowedBooks.filter(bookId => bookId !== id)
        }
    }
    book.isBorrowed = false
    return res.status(200).json(book)
}

export const deleteBook = (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    booksList = booksList.filter((b) => b.id !== id)
    return res.status(200).json(booksList)
}
