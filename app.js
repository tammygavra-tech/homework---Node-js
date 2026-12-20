import express from 'express'
import { books } from './db.js'

const app = express()

app.use(express.json())

let booksList = books

const port = 5000

app.all('/', (req, res) => {
    res.send('ברוכים הבאים לספריה')
})

app.get('/books', (req, res) => {
    const name = req.query.name || ""
    const page = +req.query.page || 1
    const limit = +req.query.limit || 10

    const filteredBooks = booksList.filter((b) => b.name.includes(name))
    const start = (page - 1) * limit
    res.status(200).json(filteredBooks.slice(start, start + limit))
})

app.get('/books/:id', (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    return res.status(200).json(book)
})

app.post('/books', (req, res) => {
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
})

app.put('/books/:id', (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    book.name = req.body.name
    book.category = req.body.category
    book.price = req.body.price
    return res.status(200).json(book)
})

app.patch('/books/:id/borrow', (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    if (book.isBorrowed) {
        return res.status(400).json({ error: "book is already borrowed" })
    }
    book.borrows.push({ date: new Date(), customerId: req.body.customerId })
    book.isBorrowed = true
    return res.status(200).json(book)
})

app.patch('/books/:id/return', (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    book.isBorrowed = false
    return res.status(200).json(book)
})

app.delete('/books/:id', (req, res) => {
    const id = +req.params.id
    const book = booksList.find(b => b.id === id)
    if (!book) {
        return res.status(404).json({ error: "book not found" })
    }
    booksList = booksList.filter((b) => b.id !== id)
    return res.status(200).json(booksList)
})

app.listen(port, () => {
    console.log(`app listening on http://localhost:${port}`)
})
