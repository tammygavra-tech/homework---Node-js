import express, { json, urlencoded } from 'express'
import cors from 'cors'
import bookRoute from './routes/book.route.js'
import userRoute from './routes/user.route.js'

const app = express()

const port = 5000

app.use(json())
app.use(urlencoded())
app.use(cors())

app.all('/', (req, res) => {
    res.send('ברוכים הבאים לספריה')
})

app.use('/books', bookRoute)
app.use('/users', userRoute)

app.listen(port, () => {
    console.log(`app listening on http://localhost:${port}`)
})
