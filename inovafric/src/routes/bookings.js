const express = require('express');
const router = express.Router();

// Route to create a new booking
router.post('/', (req, res) => {
    res.json({ message: 'Create booking' });
});

// Route to get all bookings
router.get('/', (req, res) => {
    res.json({ message: 'Get all bookings' });
});

module.exports = router;