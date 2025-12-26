const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors({
    origin: ['http://localhost:5173']
}))

app.listen(3000, () => {
    console.log("server is up")
})

app.get('/', (req,res) => {
    res.send("hello from server")
})

app.get('/products', (req,res) => {
    res.json([
        {    id: 1, name: "pistola", price: 5},
        {   id: 2, name: "Torradeira",  price: 15}
    ])
})

app.get('/products/:id', (req,res) => {
    const id = Number(req.params.id);
    const products = [
        {    id: 1, name: "pistola", price: 5},
        {   id: 2, name: "Torradeira",  price: 15}
    ]
    const requestProducts = products.find((products) => products.id === id)
    res.json(requestProducts);
})