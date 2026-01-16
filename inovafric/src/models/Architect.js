const mongoose = require('mongoose');

const architectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    specialty: String,
    phone: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Architect', architectSchema);