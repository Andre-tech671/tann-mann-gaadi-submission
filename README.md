# The Tann Mann Foundation

A full-stack web application for user registration and management, built with React on the frontend and Node.js/Express on the backend, connected to a PostgreSQL database.

## Project Overview

This project is a submission for the Tann Mann Gaadi challenge. It consists of a React-based frontend for collecting user registration details and a robust Node.js backend API that handles user registration, validation, and data retrieval. The backend uses PostgreSQL for data persistence and includes features like input validation, duplicate email checking, and transaction-based database operations.

## Features

- **User Registration Form**: Clean React interface for collecting name, phone, and email.
- **Input Validation**: Server-side validation for required fields and data integrity.
- **Duplicate Prevention**: Checks for existing email addresses before registration.
- **Database Transactions**: Ensures data consistency with rollback on errors.
- **RESTful API**: Endpoints for user registration and data retrieval.
- **Error Handling**: Comprehensive error responses for various failure scenarios.
- **CORS Support**: Configured for cross-origin requests.

## Tech Stack

### Frontend
- React 19.2.0
- Vite (for development and building)
- CSS (for styling)

### Backend
- Node.js
- Express 5.1.0
- PostgreSQL 8.16.3
- pg (PostgreSQL client)
- CORS 2.8.5
- Axios 1.13.2 (though not used in current code)
- dotenv 17.2.3 (for environment variables)

### Database
- PostgreSQL (local instance)

## Prerequisites

Before running this application, ensure you have the following installed:

- Node.js (version 14 or higher)
- PostgreSQL (running locally on port 5432)
- A PostgreSQL database named `tann_mann_db`
- PostgreSQL user `postgres` with password `Andre2002,,` (update in code for security)

## Installation

1. **Clone or navigate to the project directory**:
   ```
   cd "c:/Users/nyanj.DESKTOP-H5EPS11/OneDrive/Documentos/The Tann Mann Foundation"
   ```

2. **Set up the backend**:
   ```
   cd backend-service
   npm install
   ```
   - Ensure PostgreSQL is running and the database `tann_mann_db` exists.
   - The backend will automatically create the `users` table on startup.

3. **Set up the frontend**:
   ```
   cd ../tann-mann-frontend
   npm install
   ```

## Usage

1. **Start the backend server**:
   ```
   cd backend-service
   node index.js
   ```
   The server will run on `http://localhost:3000` and initialize the database if needed.

2. **Start the frontend development server**:
   ```
   cd ../tann-mann-frontend
   npm run dev
   ```
   The React app will be available at `http://localhost:5173` (default Vite port).

3. **Access the application**:
   - Open your browser and navigate to the frontend URL.
   - Fill out the registration form and submit.
   - The backend will process the registration and store data in PostgreSQL.

## API Endpoints

### POST /api/register
Registers a new user.

**Request Body**:
```json
{
  "name": "John Doe",
  "phone": "+1234567890",
  "email": "john@example.com"
}
```

**Response (Success - 201)**:
```json
{
  "message": "Welcome, John Doe! Your registration is complete.",
  "id": 1
}
```

**Response (Error - 400/409/500)**:
```json
{
  "message": "Error description"
}
```

### GET /api/users
Retrieves all registered users.

**Response (Success - 200)**:
```json
{
  "count": 2,
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "registered_at": "2023-10-01T12:00:00.000Z"
    },
    ...
  ]
}
```

## Database Schema

### users Table
- `id`: SERIAL PRIMARY KEY
- `name`: VARCHAR(100) NOT NULL
- `phone`: VARCHAR(15) NOT NULL
- `email`: VARCHAR(100) UNIQUE NOT NULL
- `registered_at`: TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP

## Project Structure

```
tann-mann-gaadi-submission/
├── frontend/                     # React Application
│   ├── src/
│   ├── package.json
│   └── ...
├── backend-service/              # Node.js/Express Application
│   ├── index.js                  # Main server file
│   ├── package.json
│   └── ...
├── PostgreSQL Database           # External database
│   └── tann_mann_db
│       └── submissions table
└── README.md                     # This file
```

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test thoroughly.
5. Submit a pull request.

## License

This project is licensed under the ISC License.
