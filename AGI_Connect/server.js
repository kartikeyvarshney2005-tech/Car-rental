require('dotenv').config();
const express = require("express");
const path = require("path");
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

// Route files
const authRoutes = require('./routes/auth');
const farmerRoutes = require('./routes/farmer');
const buyerRoutes = require('./routes/buyer');

const app = express();
const port = process.env.PORT || 3000;

// Connect to database
connectDB();

// View engine
app.set("view engine", "ejs");

// Body parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Auth page routes
app.get("/agriconnect", (req, res) => {
    res.render("auth.ejs");
});

app.get("/agriconnect/choose", (req, res) => {
    res.render("choose.ejs");
});

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/farmer', farmerRoutes);
app.use('/buyer', buyerRoutes);

// Home redirect
app.get('/', (req, res) => {
    res.redirect('/agriconnect');
});

// Start server
app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
});