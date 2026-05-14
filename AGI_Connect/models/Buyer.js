const mongoose = require('mongoose');

const buyerSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    cropname: {
        type: String,
        required: [true, 'Please provide crop name'],
        trim: true
    },
    buyername: {
        type: String,
        required: [true, 'Please provide buyer name']
    },
    contact: {
        type: String,
        required: [true, 'Please provide contact number']
    },
    location: {
        type: String,
        required: [true, 'Please provide location']
    },
    quantity: {
        type: String,
        required: [true, 'Please provide quantity range']
    },
    payment: {
        type: String,
        enum: ['Advance', 'On Delivery', 'Partial'],
        default: 'On Delivery'
    },
    gst: {
        type: String,
        default: ''
    },
    price: {
        type: Number,
        required: [true, 'Please provide price']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Buyer', buyerSchema);

