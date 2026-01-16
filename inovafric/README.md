<<<<<<< HEAD
# Inovafric-website
=======
# Inovafric Project

## Overview
Inovafric is a web application that allows users to book services and consult architects. The application provides a user-friendly interface for browsing services, viewing architect profiles, and managing bookings.

## Project Structure
```
inovafric
├── src
│   ├── index.js
│   ├── server.js
│   ├── controllers
│   │   ├── authController.js
│   │   ├── serviceController.js
│   │   ├── bookingController.js
│   │   └── architectController.js
│   ├── routes
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── bookings.js
│   │   └── architects.js
│   ├── models
│   │   ├── User.js
│   │   ├── Service.js
│   │   ├── Booking.js
│   │   └── Architect.js
│   ├── middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   └── utils
│       ├── validators.js
│       └── helpers.js
├── public
│   ├── css
│   │   └── styles.css
│   └── js
│       └── main.js
├── views
│   ├── index.html
│   ├── services.html
│   ├── booking.html
│   └── architects.html
├── .env.example
├── package.json
└── README.md
```

## Features
- User authentication (registration and login)
- Service management (viewing and creating services)
- Booking management (creating and viewing bookings)
- Architect profiles (viewing architect details)

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd inovafric
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file based on the `.env.example` file and configure your environment variables.

## Usage
1. Start the server:
   ```
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000`.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License
This project is licensed under the MIT License.
>>>>>>> 2c0f72a (Initial commit)
