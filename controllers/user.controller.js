import { users } from '../db.js'

export const getAllUsers = (req, res, next) => {
    res.status(200).json(users)
}

export const signUp = (req, res, next) => {
    const exists = users.find(u => u.email === req.body.email)
    if (exists) {
        return next({ status: 400, message: "email already exists" })
    }
    const u = {
        id: users.length + 1,
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        borrowedBooks: []
    }
    users.push(u)
    return res.status(201).json(u)
}

export const signIn = (req, res, next) => {
    const user = users.find(u => u.email === req.body.email && u.password === req.body.password)
    if (!user) {
        return next({ status: 401, message: "wrong email or password" })
    }
    return res.status(200).json(user)
}
