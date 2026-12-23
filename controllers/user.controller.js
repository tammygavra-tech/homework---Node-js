// כל הפונקציות הלוגיות שקשורות לאישות USER
import User, { generateToken } from '../models/user.model.js'

// הצגת כל המשתמשים - רק למנהל (הבדיקה ב route)
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (err) {
        return next(err)
    }
}

// הרשמה - הוספת משתמש חדש
// הסיסמה מוצפנת לבד ב pre save שבמודל
export const signUp = async (req, res, next) => {
    try {
        // role לא נלקח מה body - אחרת כל אחד היה נרשם כמנהל
        const u = new User({
            username: req.body.username,
            email: req.body.email,
            password: req.body.password
        })
        await u.save()
        // יצירת טוקן רק אחרי שההרשמה הצליחה
        const token = generateToken(u)
        return res.status(201).json({ user: u, token: token })
    } catch (err) {
        return next(err)
    }
}

// התחברות - בדיקת אימייל וסיסמה בעזרת הפונקציה הסטטית
export const signIn = async (req, res, next) => {
    try {
        const user = await User.checkPassword(req.body.email, req.body.password)
        if (!user) {
            return next({ status: 401, message: "wrong email or password" })
        }
        // יצירת טוקן רק אחרי שההתחברות הצליחה
        const token = generateToken(user)
        return res.status(200).json({ user: user, token: token })
    } catch (err) {
        return next(err)
    }
}

// עדכון משתמש - רק המשתמש עצמו (קוד זהה לקוד שבטוקן)
export const updateUser = async (req, res, next) => {
    const id = req.params.id
    if (req.user.id !== id) {
        return next({ status: 403, message: "you can update only your own user" })
    }
    try {
        const user = await User.findById(id)
        if (!user) {
            return next({ status: 404, message: "user not found" })
        }
        if (req.body.username) user.username = req.body.username
        if (req.body.email) user.email = req.body.email
        if (req.body.password) user.password = req.body.password
        // save ולא findByIdAndUpdate - כדי ש pre save יצפין סיסמה חדשה
        await user.save()
        return res.status(200).json(user)
    } catch (err) {
        return next(err)
    }
}
