const Service = require('../models/Service');

module.exports = {
    getAllServices: async (req, res) => {
        try {
            const services = await Service.find();
            res.status(200).json(services);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving services', error });
        }
    },

    createService: async (req, res) => {
        try {
            const newService = new Service(req.body);
            await newService.save();
            res.status(201).json(newService);
        } catch (error) {
            res.status(400).json({ message: 'Error creating service', error });
        }
    },

    getServiceById: async (req, res) => {
        try {
            const service = await Service.findById(req.params.id);
            if (!service) {
                return res.status(404).json({ message: 'Service not found' });
            }
            res.status(200).json(service);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving service', error });
        }
    },

    updateService: async (req, res) => {
        try {
            const updatedService = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!updatedService) {
                return res.status(404).json({ message: 'Service not found' });
            }
            res.status(200).json(updatedService);
        } catch (error) {
            res.status(400).json({ message: 'Error updating service', error });
        }
    },

    deleteService: async (req, res) => {
        try {
            const deletedService = await Service.findByIdAndDelete(req.params.id);
            if (!deletedService) {
                return res.status(404).json({ message: 'Service not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting service', error });
        }
    }
};