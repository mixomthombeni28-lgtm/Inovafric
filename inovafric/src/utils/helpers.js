module.exports = {
    formatDate: (date) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(date).toLocaleDateString(undefined, options);
    },

    generateUniqueId: () => {
        return 'id-' + Math.random().toString(36).substr(2, 16);
    },

    calculateBookingPrice: (basePrice, additionalServices) => {
        const additionalCost = additionalServices.reduce((total, service) => total + service.price, 0);
        return basePrice + additionalCost;
    },

    sendResponse: (res, statusCode, message, data = null) => {
        res.status(statusCode).json({
            message,
            data
        });
    }
};