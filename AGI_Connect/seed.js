require('dotenv').config();
const mongoose = require('mongoose');
const Farmer = require('./models/Farmer');
const Buyer = require('./models/Buyer');
const Professional = require('./models/Professional');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await Farmer.deleteMany({});
        await Buyer.deleteMany({});
        await Professional.deleteMany({});

        // Seed Farmers
        const farmers = [
            {
                cropType: "Wheat",
                quantity: 500,
                harvestDate: new Date("2024-03-15"),
                pricePerUnit: 2200,
                priceNegotiable: "negotiable",
                farmLocation: "Mathura, Uttar Pradesh",
                cropImage: "wheat.jpg",
                farmerName: "Rajesh Kumar",
                contactInfo: "9876543210",
                communicationMode: "phone",
                minOrderQuantity: 100
            },
            {
                cropType: "Rice",
                quantity: 800,
                harvestDate: new Date("2024-04-20"),
                pricePerUnit: 1800,
                priceNegotiable: "fixed",
                farmLocation: "Varanasi, Uttar Pradesh",
                cropImage: "rice.jpg",
                farmerName: "Suresh Yadav",
                contactInfo: "9123456780",
                communicationMode: "whatsapp",
                minOrderQuantity: 200
            }
        ];

        // Seed Buyers
        const buyers = [
            {
                cropname: "Wheat",
                buyername: "Agrawal Traders",
                contact: "8630882547",
                location: "Delhi, India",
                quantity: "500-1000",
                payment: "Advance",
                gst: "09AAAAA0000A1Z5",
                price: 2300
            },
            {
                cropname: "Rice",
                buyername: "Kumar Foods Pvt Ltd",
                contact: "9876543210",
                location: "Mumbai, Maharashtra",
                quantity: "1000-2000",
                payment: "On Delivery",
                gst: "27BBBBB0000B1Z6",
                price: 1900
            }
        ];

        // Seed Professionals
        const professionals = [
            {
                naam: "Dr. Ramesh Singh",
                location: "Lucknow, Uttar Pradesh",
                specialization: "Crop Science",
                experience: 15,
                email: "ramesh.singh@agri.com",
                photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500"
            },
            {
                naam: "Dr. Priya Sharma",
                location: "Jaipur, Rajasthan",
                specialization: "Soil Science",
                experience: 10,
                email: "priya.sharma@agri.com",
                photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500"
            }
        ];

        await Farmer.insertMany(farmers);
        await Buyer.insertMany(buyers);
        await Professional.insertMany(professionals);

        console.log('Seed data inserted successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();

