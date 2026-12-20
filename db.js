export const books = [
    {id:1, name:"עולם החי", category:"טבע", price:85, isBorrowed:false, borrows:[]},
    {id:2, name:"עולם הצומח", category:"טבע", price:90, isBorrowed:true, borrows:[{date:"2026-12-01", customerId:1}]},
    {id:3, name:"אפייה ביתית", category:"בישול", price:70, isBorrowed:false, borrows:[]},
    {id:4, name:"חשבון בקלות", category:"לימוד", price:45, isBorrowed:false, borrows:[]},
]

export const users = [
    {id:1, username:"david", email:"david@gmail.com", password:"1234", borrowedBooks:[2]},
    {id:2, username:"yosef", email:"yosef@gmail.com", password:"5678", borrowedBooks:[]},
]
