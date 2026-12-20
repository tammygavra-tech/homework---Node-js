
export const addCurrentDate = (req, res, next) => {
    req.currentDate = new Date()
    next()
}

export const printGetDate = (req, res, next) => {
    if (req.method === 'GET') {
        console.log(`GET ${req.url} - ${req.currentDate}`)
    }
    next()
}

export const closedDays = (days) => {
    return (req, res, next) => {
        const day = req.currentDate.getDay()
        const hour = req.currentDate.getHours()

        const closed = days.find(d => d.day === day && hour >= d.from && hour < d.to)
        if (closed) {
            return res.status(403).json({ error: "האתר סגור כעת, נסו שוב מאוחר יותר" })
        }
        next()
    }
}
