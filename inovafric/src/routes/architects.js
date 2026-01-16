const express = require('express');
const router = express.Router();

// Route to get all architects
router.get('/', (req, res) => {
    res.json({ message: 'Get all architects' });
});

// Route to create a new architect
router.post('/', (req, res) => {
    res.json({ message: 'Create architect' });
});

module.exports = router;