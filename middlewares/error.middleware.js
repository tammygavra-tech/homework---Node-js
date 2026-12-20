export const notFound = (req, res, next) => {
    next({ status: 404, message: `Not Found - ${req.originalUrl}` })
}

export const errorHandler = (err, req, res, next) => {
    const status = err.status || 500
    const message = err.message || 'Internal Server Error'
    const type = status === 500 ? 'server error' : 'client error'

    return res.status(status).json({ error: message, type: type })
}
