const express = require('express');
const cors = require('cors');
const productsRoutes = require('./routes/products.routes')
const paypalRoutes = require('./routes/paypal.routes')

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', productsRoutes);
app.use('/api/paypal', paypalRoutes);

module.exports = app;