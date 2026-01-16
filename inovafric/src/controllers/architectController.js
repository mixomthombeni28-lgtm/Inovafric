const Architect = require('../models/Architect');

// Get all architects
exports.getAllArchitects = async (req, res) => {
    try {
        const architects = await Architect.find();
        res.status(200).json(architects);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving architects', error });
    }
};

// Get architect by ID
exports.getArchitectById = async (req, res) => {
    const { id } = req.params;
    try {
        const architect = await Architect.findById(id);
        if (!architect) {
            return res.status(404).json({ message: 'Architect not found' });
        }
        res.status(200).json(architect);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving architect', error });
    }
};

// Create a new architect
exports.createArchitect = async (req, res) => {
    const newArchitect = new Architect(req.body);
    try {
        const savedArchitect = await newArchitect.save();
        res.status(201).json(savedArchitect);
    } catch (error) {
        res.status(400).json({ message: 'Error creating architect', error });
    }
};

// Update architect by ID
exports.updateArchitect = async (req, res) => {
    const { id } = req.params;
    try {
        const updatedArchitect = await Architect.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedArchitect) {
            return res.status(404).json({ message: 'Architect not found' });
        }
        res.status(200).json(updatedArchitect);
    } catch (error) {
        res.status(400).json({ message: 'Error updating architect', error });
    }
};

// Delete architect by ID
exports.deleteArchitect = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedArchitect = await Architect.findByIdAndDelete(id);
        if (!deletedArchitect) {
            return res.status(404).json({ message: 'Architect not found' });
        }
        res.status(200).json({ message: 'Architect deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting architect', error });
    }
};