// כל הפונקציות הלוגיות שקשורות לאישות USER
// המשתמשים נשמרים עכשיו במונגו (במודל user.model.js)
import User from '../models/user.model.js'

// הצגת כל המשתמשים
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
        const u = new User({
            username: req.body.username,
            email: req.body.email,
            password: req.body.password
        })
        await u.save()
        return res.status(201).json(u)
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
        return res.status(200).json(user)
    } catch (err) {
        return next(err)
    }
}
