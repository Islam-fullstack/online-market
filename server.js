// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const products = [
    { id: 1, name: 'Telefon', description: 'Samsung Galaxy', price: 3000000 },
    { id: 2, name: 'Noutbuk', description: 'HP Laptop', price: 5000000 },
    { id: 3, name: 'Naushnik', description: 'Sony WH-1000', price: 800000 }
];

app.get('/products', (req, res) => {
    res.json(products);
});

app.listen(3000, () => {
    console.log('Server 3000-portda ishlamoqda');
});