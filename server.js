const express = require('express');
const router = express.Router();
const { connectDB } = require('./config/db');
const Student = require('./models/student');
require('dotenv').config();


const app = express();

//middleware to parse JSON request bodies
app.use(express.json());

//connect to the database
connectDB();

//student routes
app.use('/students', require('./routes/studentRoutes'));

//default route
app.get('/', (req, res) => {
    res.send('Welcome to the Student Management API');
});

//start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});