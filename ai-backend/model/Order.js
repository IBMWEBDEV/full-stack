const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer: {
        name: String,
        email: String,
        phone: String,
        address: String
    },
    items: Array,
    totalPrice: Number,
    status: { type: String, default: 'Pending' }, // অর্ডার স্ট্যাটাস
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);