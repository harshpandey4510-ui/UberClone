

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const mongoose = require('mongoose');


// Middleware to parse JSON
app.use(express.json());

// Basic route to test
app.get('/', (req, res) => {
    res.send('Hello from the backend!');
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
