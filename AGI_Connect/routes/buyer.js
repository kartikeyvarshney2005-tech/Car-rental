const express = require('express');
const router = express.Router();
const Buyer = require('../models/Buyer');
const Farmer = require('../models/Farmer');
const { protect, optionalAuth } = require('../middleware/auth');

// @route   GET /buyer/home
// @desc    Get buyer home page
router.get('/home', optionalAuth, async (req, res) => {
    res.render('buyerinfo.ejs', {
        real: 'FARMER',
        find: 'Farmers',
        page1: 'buyer',
        page2: 'farmers',
        user: req.user || null
    });
});

// @route   POST /buyer/buyerinfo
// @desc    Add new buyer requirement
router.post('/buyerinfo', optionalAuth, async (req, res) => {
    try {
        const buyerData = {
            ...req.body,
            user: req.user ? req.user._id : null
        };
        await Buyer.create(buyerData);
        res.redirect('/buyer/home');
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route   GET /buyer/farmers/:cropName
// @desc    Find farmers by crop name
router.get('/farmers/:cropName', async (req, res) => {
    try {
        const { cropName } = req.params;
        const farmers = await Farmer.find({ 
            cropType: { $regex: cropName, $options: 'i' } 
        });
        res.render('farmer.ejs', { cropName, farmers });
    } catch (err) {
        res.render('farmer.ejs', { cropName: req.params.cropName, farmers: [] });
    }
});

// API Routes for getting data
// @route   GET /buyer/api/farmers
router.get('/api/farmers', async (req, res) => {
    try {
        const farmers = await Farmer.find().sort({ createdAt: -1 });
        res.json({ success: true, data: farmers });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route   GET /buyer/api/buyers
router.get('/api/buyers', async (req, res) => {
    try {
        const buyers = await Buyer.find().sort({ createdAt: -1 });
        res.json({ success: true, data: buyers });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;

