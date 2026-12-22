import { model, Schema } from "mongoose"

const bookSchema = new Schema({
    name: String,
    price: Number,
    categories: [String],
    author: {
        name: String,
        phone: String,
        email: String
    },
    isBorrowed: { type: Boolean, default: false },
    borrows: [{ date: Date, customerId: Number }]
})

export default model('books', bookSchema)
