const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    cropType: {
        type: String,
        required: [true, 'Please provide crop type'],
        trim: true
    },
    quantity: {
        type: Number,
        required: [true, 'Please provide quantity']
    },
    harvestDate: {
        type: Date,
        required: [true, 'Please provide harvest date']
    },
    pricePerUnit: {
        type: Number,
        required: [true, 'Please provide price per unit']
    },
    priceNegotiable: {
        type: String,
        enum: ['negotiable', 'fixed'],
        default: 'negotiable'
    },
    farmLocation: {
        type: String,
        required: [true, 'Please provide farm location']
    },
    cropImage: {
        type: String,
        default: 'default-crop.jpg'
    },
    farmerName: {
        type: String,
        required: [true, 'Please provide farmer name']
    },
    contactInfo: {
        type: String,
        required: [true, 'Please provide contact info']
    },
    communicationMode: {
        type: String,
        enum: ['phone', 'whatsapp', 'email'],
        default: 'phone'
    },
    minOrderQuantity: {
        type: Number,
        default: 0
    },
    organicCertification: {
        type: Boolean,
        default: false
    },
    qualityCertificates: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Farmer', farmerSchema);

