const express = require('express');
const router = express.Router();
const Farmer = require('../models/Farmer');
const Buyer = require('../models/Buyer');
const Professional = require('../models/Professional');
const Complaint = require('../models/Complaint');
const { protect, optionalAuth } = require('../middleware/auth');

// @route   GET /farmer/home
// @desc    Get farmer home page
router.get('/home', optionalAuth, async (req, res) => {
    res.render('index.ejs', {
        real: 'BUYER',
        find: 'Buyers',
        page1: 'farmer',
        page2: 'buyers',
        user: req.user || null
    });
});

// @route   POST /farmer/home
// @desc    Add new crop listing
router.post('/home', optionalAuth, async (req, res) => {
    try {
        const farmerData = {
            ...req.body,
            user: req.user ? req.user._id : null,
            organicCertification: req.body.organicCertification === 'on',
            qualityCertificates: req.body.qualityCertificates === 'on'
        };
        await Farmer.create(farmerData);
        res.redirect('/farmer/home');
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});



// @route   GET /farmer/agriculturists
router.get('/agriculturists', async (req, res) => {
    try {
        const professionals = await Professional.find().sort({ createdAt: -1 });
        res.render('agriculturists.ejs', { professionals });
    } catch (err) {
        res.render('agriculturists.ejs', { professionals: [] });
    }
});

// @route   POST /farmer/agriculturists
router.post('/agriculturists', async (req, res) => {
    try {
        await Professional.create(req.body);
        res.redirect('/farmer/agriculturists');
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route   GET /farmer/registration
router.get('/registration', (req, res) => {
    res.render('registration.ejs');
});

// @route   GET /farmer/helpDesk
router.get('/helpDesk', (req, res) => {
    res.render('helpDesk.ejs');
});

// @route   GET /farmer/buyers/:cropName
router.get('/buyers/:cropName', async (req, res) => {
    try {
        const { cropName } = req.params;
        const farmers = await Farmer.find({ 
            cropType: { $regex: cropName, $options: 'i' } 
        });
        res.render('buyer.ejs', { cropName, farmers });
    } catch (err) {
        res.render('buyer.ejs', { cropName: req.params.cropName, buyers: [] });
    }
});

// @route   GET /farmer/about
router.get('/about', (req, res) => {
    res.render('about.ejs');
});

// @route   GET /farmer/schemes
router.get('/schemes', (req, res) => {
    res.render('schemes.ejs');
});

// @route   GET /farmer/status
router.get('/status', (req, res) => {
    res.render('status.ejs');
});

// @route   GET /farmer/weather
router.get('/weather', (req, res) => {
    res.render('weather.ejs');
});

// @route   GET /farmer/knowRegNo
router.get('/knowRegNo', (req, res) => {
    res.render('knowRegNo.ejs');
});

// @route   GET /farmer/complain
router.get('/complain', (req, res) => {
    res.render('complain.ejs');
});

// @route   POST /farmer/complain
router.post('/complain', async (req, res) => {
    try {
        await Complaint.create(req.body);
        res.redirect('/farmer/home');
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// @route   GET /farmer/loan
router.get('/loan', (req, res) => {
    res.render('loan.ejs');
});

// @route   GET /farmer/purchase
router.get('/purchase', (req, res) => {
    res.render('purchase.ejs');
});

// @route   GET /farmer/mobileUpdate
router.get('/mobileUpdate', (req, res) => {
    res.render('mobileUpdate.ejs');
});

// @route   GET /farmer/nameUpdate
router.get('/nameUpdate', (req, res) => {
    res.render('nameUpdate.ejs');
});

// @route   GET /farmer/:city (rates)
router.get('/:city', (req, res) => {
    const { city } = req.params;
    res.render('rates.ejs', { city });
});

module.exports = router;

