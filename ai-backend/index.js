require('dotenv').config();
const express = require('express');
const cors = require('cors');

const Order = require('./model/Order');
const dbConection = require('./config/dbConection');

const app = express();

app.use(cors());
app.use(express.json());

dbConection();


// =====================
// CREATE ORDER
// =====================
app.post('/api/orders', async(req, res) => {
    try {
        const { customer, items, totalPrice } = req.body;

        const newOrder = new Order({
            customer,
            items,
            totalPrice
        });

        const savedOrder = await newOrder.save();

        res.status(201).json({
            success: true,
            message: "Order placed!",
            orderId: savedOrder._id
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});


// =====================
// GET ALL ORDERS
// =====================
app.get('/api/orders', async(req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            data: orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});


// SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));