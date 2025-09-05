require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors'); 
const dotenv = require('dotenv');   // ✅ dotenv import
const patientRoutes = require('./routes/patientRoutes');
const authRoutes = require('./routes/authRoutes');

dotenv.config();  // ✅ Load .env variables

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(express.json());
app.use(cors()); 

// Serve static files from the frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)   // ✅ Now using .env MONGO_URI
    .then(() => console.log('✅ MongoDB connected successfully'))
    .catch(err => console.log('❌ MongoDB connection error:', err));

// API Routes
app.use('/api/patients', patientRoutes);
app.use('/api/auth', authRoutes);

// Specific routes for login and signup pages
app.get('/login.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

app.get('/signup.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/signup.html'));
});

// The catch-all route that correctly handles all other paths
app.get('/*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dashboard.html'));
});

app.listen(PORT, () => console.log(`🚀 Server is running on port ${PORT}`));


// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors'); // <-- Add this line
// const path = require('path');
// const patientRoutes = require('./routes/patientRoutes');
// const authRoutes = require('./routes/authRoutes'); // Assuming you have this route

// const app = express();
// const PORT = process.env.PORT || 5001;

// // Middleware
// app.use(express.json());

// // Enable CORS for all requests
// app.use(cors()); // <-- Add this line

// // Serve static files from the frontend folder
// app.use(express.static(path.join(__dirname, '../frontend')));

// // MongoDB Connection
// mongoose.connect('mongodb://localhost:27017/hms_db')
//     .then(() => console.log('MongoDB connected successfully'))
//     .catch(err => console.log('MongoDB connection error:', err));

// // API Routes
// app.use('/api/patients', patientRoutes);
// app.use('/api/auth', authRoutes); // Assuming this is your auth route

// // Catch-all route to serve the main HTML file
// app.get('*', (req, res) => {
//     res.sendFile(path.join(__dirname, '../frontend/dashboard.html'));
// });

// app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));