// סכמה ומודל של המשתמשים
// התקנה: npm i bcryptjs - ספריה להצפנת סיסמאות
import { model, Schema } from "mongoose"
import bcrypt from "bcryptjs"

const userSchema = new Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // קודי הספרים שהמשתמש שאל
    borrowedBooks: [String]
}, {
    // מה חוזר ללקוח כשהמשתמש נשלח כ JSON
    toJSON: {
        virtuals: true, // מוסיף את השדה id
        transform: (doc, ret) => {
            delete ret._id      // יש id במקומו
            delete ret.__v
            delete ret.password // הסיסמה לא נשלחת ללקוח
            return ret
        }
    }
})

// pre save - פונקציה שרצה לפני כל שמירה, ומצפינה את הסיסמה
userSchema.pre('save', async function () {
    // מצפינים רק כשהסיסמה חדשה או השתנתה,
    // אחרת כל שמירה (למשל אחרי השאלה) תצפין שוב את הסיסמה המוצפנת
    if (!this.isModified('password')) return

    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
})

// פונקציה סטטית - נקראת על המודל עצמו: User.checkPassword(...)
// מחזירה את המשתמש אם האימייל והסיסמה נכונים, אחרת null
userSchema.statics.checkPassword = async function (email, password) {
    const user = await this.findOne({ email })
    if (!user) {
        return null
    }
    const isValid = await bcrypt.compare(password, user.password)
    return isValid ? user : null
}

export default model('users', userSchema)
