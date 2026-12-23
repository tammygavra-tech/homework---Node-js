// 1. יבוא של EXPRESS ושל קבצי הניתוב
import express, { json, urlencoded } from 'express'
import bookRoute from './routes/book.route.js'
import userRoute from './routes/user.route.js'
import { addCurrentDate, printGetDate, closedDays } from './middlewares/date.middleware.js'
import { notFound, errorHandler } from './middlewares/error.middleware.js'
import { connectDB } from './config/db.js'

// קריאת המשתנים מקובץ .env לתוך process.env
// התקנה: npm i dotenv
import dotenv from 'dotenv'
dotenv.config()

// THIRD PARTY MIDDLEWARES
import cors from 'cors'
import morgan from 'morgan'

// 2. יצירת השרת
const app = express()

// התחברות למסד הנתונים
connectDB()

// 3. הגדרת PORT
const port = 5000

// MIDDLEWARES - הסדר חשוב! כל בקשה עוברת בהם מלמעלה למטה
// third party - הרשאה לכל לקוח לגשת לשרת
app.use(cors())
// third party - הדפסת פרטי כל בקשה בטרמינל (מצב פיתוח)
app.use(morgan('dev'))

// build-in - קריאת JSON ונתוני טופס שנשלחים ב BODY
app.use(json())
app.use(urlencoded())

// custom - קודם שומרים את התאריך, כי הבאים אחריו משתמשים בו
app.use(addCurrentDate)
app.use(printGetDate)
// רשות: סגור בשישי מ-12:00 ובשבת עד 22:00
app.use(closedDays([
    { day: 5, from: 12, to: 24 },
    { day: 6, from: 0, to: 22 }
]))

// http://localhost:5000/ - עבור כל סוגי המתודות
app.all('/', (req, res) => {
    res.send('ברוכים הבאים לספריה')
})

// app.use - מחפש התאמה של תחילת הניתוב
app.use('/books', bookRoute)
app.use('/users', userRoute)

// טיפול בשגיאות - חייב להיות בסוף, אחרי כל הניתובים
app.use(notFound)
app.use(errorHandler)

// 4. הרצת השרת על הפורט שהגדרנו
app.listen(port, () => {
    console.log(`app listening on http://localhost:${port}`)
})
