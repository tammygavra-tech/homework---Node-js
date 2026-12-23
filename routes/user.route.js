// כל הניתובים שקשורים לאישות USER
import { Router } from "express";
import { getAllUsers, signUp, signIn, updateUser } from "../controllers/user.controller.js";
import { checkAuth, checkAdmin } from "../middlewares/auth.middleware.js";

const router = Router()

// קבלת כל המשתמשים - הרשאת מנהל
router.get('/', checkAuth, checkAdmin, getAllUsers)
router.post('/sign-up', signUp)
router.post('/sign-in', signIn)
// עדכון משתמש - משתמש מחובר (בדיקת הקוד הזהה ב controller)
router.put('/:id', checkAuth, updateUser)

export default router
