// התחברות למסד הנתונים MONGODB בעזרת MONGOOSE
import mongoose from 'mongoose'

export const connectDB = async () => {
    // כתובת ההתחברות נמצאת בקובץ .env - כך הסיסמה לא עולה ל-GitHub
    // קוראים אותה בתוך הפונקציה, אחרי ש dotenv.config() כבר רץ ב app.js
    const MONGO_URI = process.env.MONGO_URI
    try {
        await mongoose.connect(MONGO_URI)
        console.log('MongoDB connected successfully')
    } catch (err) {
        console.error(err.message)
    }
}
