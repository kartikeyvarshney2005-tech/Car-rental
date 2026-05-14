const mongoose = require('mongoose');

const professionalSchema = new mongoose.Schema({
    naam: {
        type: String,
        required: [true, 'Please provide name'],
        trim: true
    },
    location: {
        type: String,
        required: [true, 'Please provide location']
    },
    specialization: {
        type: String,
        required: [true, 'Please provide specialization']
    },
    experience: {
        type: Number,
        required: [true, 'Please provide years of experience']
    },
    email: {
        type: String,
        required: [true, 'Please provide email'],
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide valid email']
    },
    photo: {
        type: String,
        default: 'https://via.placeholder.com/150'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Professional', professionalSchema);

