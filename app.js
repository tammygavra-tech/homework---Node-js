import express, { json, urlencoded } from 'express'
import bookRoute from './routes/book.route.js'
import userRoute from './routes/user.route.js'
import { addCurrentDate, printGetDate, closedDays } from './middlewares/date.middleware.js'
import { notFound, errorHandler } from './middlewares/error.middleware.js'
import { connectDB } from './config/db.js'

import cors from 'cors'
import morgan from 'morgan'

const app = express()

connectDB()

const port = 5000

app.use(cors())
app.use(morgan('dev'))

app.use(json())
app.use(urlencoded())

app.use(addCurrentDate)
app.use(printGetDate)
app.use(closedDays([
    { day: 5, from: 12, to: 24 },
    { day: 6, from: 0, to: 22 }
]))

app.all('/', (req, res) => {
    res.send('ברוכים הבאים לספריה')
})

app.use('/books', bookRoute)
app.use('/users', userRoute)

app.use(notFound)
app.use(errorHandler)

app.listen(port, () => {
    console.log(`app listening on http://localhost:${port}`)
})
