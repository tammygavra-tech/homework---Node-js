// MIDDLEWARES לבדיקת הרשאות
import jwt from 'jsonwebtoken'

// האם למשתמש יש הרשאה - יש טוקן והוא בתוקף
export const checkAuth = (req, res, next) => {
    // הטוקן נשלח בכותרת: Authorization: Bearer <token>
    const token = req.header('Authorization')?.replace('Bearer ', '')
    if (!token) {
        return next({ status: 401, message: 'Access denied. No token provided.' })
    }
    try {
        // verify בודק שהטוקן נחתם במחרוזת הסודית שלנו ושעוד לא פג תוקפו
        // ומחזיר את מה ששמרנו בו: { id, role }
        req.user = jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch (err) {
        return next({ status: 401, message: 'Invalid or expired token.' })
    }
}

// האם המשתמש מנהל - רץ אחרי checkAuth, שכבר שם את req.user
export const checkAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return next({ status: 403, message: 'Access denied. Admins only.' })
    }
    next()
}
