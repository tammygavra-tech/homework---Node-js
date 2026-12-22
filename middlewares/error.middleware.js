// ניתוב לא נמצא - רץ רק אם אף ניתוב לא התאים לבקשה
export const notFound = (req, res, next) => {
    next({ status: 404, message: `Not Found - ${req.originalUrl}` })
}

// טיפול בשגיאות - middleware עם 4 פרמטרים
// מגיעים אליו כשקוראים ל next עם ערך: next({ status, message }) או next(err)
export const errorHandler = (err, req, res, next) => {
    let status = err.status || 500
    // שגיאות של מונגו שהן באשמת הלקוח: קוד לא תקין או נתונים מסוג לא נכון
    if (err.name === 'CastError' || err.name === 'ValidationError') {
        status = 400
    }
    // 11000 - ערך שכבר קיים בשדה unique, למשל אימייל שכבר רשום
    if (err.code === 11000) {
        status = 400
        err.message = 'email already exists'
    }
    const message = err.message || 'Internal Server Error'
    const type = status === 500 ? 'server error' : 'client error'

    return res.status(status).json({ error: message, type: type })
}
