// This file contains the JavaScript for client-side functionality.

document.addEventListener('DOMContentLoaded', () => {
    const serviceForm = document.getElementById('service-form');
    const bookingForm = document.getElementById('booking-form');
    const contactForm = document.getElementById('contactForm');

    if (serviceForm) {
        serviceForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const formData = new FormData(serviceForm);
            const response = await fetch('/api/services', {
                method: 'POST',
                body: formData,
            });
            const result = await response.json();
            alert(result.message);
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const formData = new FormData(bookingForm);
            const response = await fetch('/api/bookings', {
                method: 'POST',
                body: formData,
            });
            const result = await response.json();
            alert(result.message);
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };
            
            console.log('Form submitted:', formData);
            alert('Thank you for contacting us! We will get back to you soon.');
            contactForm.reset();
        });
    }
});