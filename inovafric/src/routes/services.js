const express = require('express');
const router = express.Router();

// Route to get all services
router.get('/', (req, res) => {
    res.json({ message: 'Get all services' });
});

// Route to create a new service
router.post('/', (req, res) => {
    res.json({ message: 'Create service' });
});

module.exports = router;