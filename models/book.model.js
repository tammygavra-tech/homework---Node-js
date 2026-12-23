// סכמה - תבנית של השדות שיכולים להיות באוסף (טבלה ב SQL)
import { model, Schema } from "mongoose"

const bookSchema = new Schema({
    name: String,
    price: Number,
    // מערך קטגוריות
    categories: [String],
    // אובייקט פרטי הסופר
    author: {
        name: String,
        phone: String,
        email: String
    },
    // שדות ההשאלה מהשלבים הקודמים
    isBorrowed: { type: Boolean, default: false },
    // customerId - הקוד של המשתמש במונגו
    borrows: [{ date: Date, customerId: String }]
})

// model - יוצר אוסף בשם books לפי התבנית שהגדרנו
export default model('books', bookSchema)
