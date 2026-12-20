import { users } from '../db.js'

export const getAllUsers = (req, res) => {
    res.status(200).json(users)
}

export const signUp = (req, res) => {
    const exists = users.find(u => u.email === req.body.email)
    if (exists) {
        return res.status(400).json({ error: "email already exists" })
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

export const signIn = (req, res) => {
    const user = users.find(u => u.email === req.body.email && u.password === req.body.password)
    if (!user) {
        return res.status(401).json({ error: "wrong email or password" })
    }
    return res.status(200).json(user)
}
