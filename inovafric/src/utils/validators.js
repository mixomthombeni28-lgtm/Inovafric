module.exports = {
    validateUserInput: (data) => {
        const errors = {};
        if (!data.username || data.username.trim() === '') {
            errors.username = 'Username is required';
        }
        if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) {
            errors.email = 'Valid email is required';
        }
        if (!data.password || data.password.length < 6) {
            errors.password = 'Password must be at least 6 characters long';
        }
        return {
            errors,
            isValid: Object.keys(errors).length === 0
        };
    },

    validateServiceInput: (data) => {
        const errors = {};
        if (!data.name || data.name.trim() === '') {
            errors.name = 'Service name is required';
        }
        if (!data.description || data.description.trim() === '') {
            errors.description = 'Service description is required';
        }
        return {
            errors,
            isValid: Object.keys(errors).length === 0
        };
    },

    validateBookingInput: (data) => {
        const errors = {};
        if (!data.serviceId) {
            errors.serviceId = 'Service ID is required';
        }
        if (!data.userId) {
            errors.userId = 'User ID is required';
        }
        if (!data.date) {
            errors.date = 'Booking date is required';
        }
        return {
            errors,
            isValid: Object.keys(errors).length === 0
        };
    },

    validateArchitectInput: (data) => {
        const errors = {};
        if (!data.name || data.name.trim() === '') {
            errors.name = 'Architect name is required';
        }
        if (!data.bio || data.bio.trim() === '') {
            errors.bio = 'Architect bio is required';
        }
        return {
            errors,
            isValid: Object.keys(errors).length === 0
        };
    }
};