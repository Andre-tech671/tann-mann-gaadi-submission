import express from "express";
import cors from "cors";
import { Pool } from "pg";
import util from "util"; // For better console logging
const app = express();
const PORT = process.env.PORT || 3000;

// ===================================================
// 1. DATABASE CONNECTION (Using Pool)
// ===================================================

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'tann_mann_db',
    password: 'Andre2002,,',
    port: 5432,
});

// Test connection and initialize table for submission service
pool.query('SELECT NOW()')
    .then(async () => {
        console.log("Connected to PostgreSQL database successfully.");
        const result = await pool.query('SELECT current_database()');
        console.log("Connected to database:", result.rows[0].current_database);
    })
    .then(() => initializeDB())
    .catch((err) => {
        // CRITICAL: Shut down the server if DB connection fails
        console.error("CRITICAL: Database connection error. Shutting down.", err.stack);
        process.exit(1); 
    });

// Function to initialize the table
async function initializeDB() {
    try {
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                phone VARCHAR(15) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                registered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createTableQuery);
        console.log('Database initialized successfully: users table ready.');
    } catch (err) {
        console.error('Error initializing database:', err);
        throw err; // Reject the promise to prevent server start if initialization fails
    }
}


// ===================================================
// 2. MIDDLEWARE SETUP
// ===================================================

app.use(cors());
app.use(express.json()); // For the User Registration API (React)


// ===================================================
// 4. USER REGISTRATION ROUTES (JSON API) - HARDENED
// ===================================================

const userRouter = express.Router();

userRouter.post('/register', async (req, res) => {
    const { name, phone, email } = req.body;

    // 1. Input Validation
    if (!name || !phone || !email) {
        return res.status(400).json({ message: 'Missing required fields: name, phone, or email.' });
    }

    // Use a client from the pool for a short, isolated transaction
    const client = await pool.connect();

    try {
        // Begin Transaction
        await client.query('BEGIN');

        // 2. Check for existing email
        const checkResult = await client.query('SELECT email FROM users WHERE email = $1', [email]);
        if (checkResult.rows.length > 0) {
            await client.query('ROLLBACK');
            return res.status(409).json({ message: `Error: Email address "${email}" is already registered.` });
        }

        // 3. Insert data into PostgreSQL
        const insertQuery = `
            INSERT INTO users (name, phone, email)
            VALUES ($1, $2, $3)
            RETURNING id, name;
        `;
        const result = await client.query(insertQuery, [name, phone, email]);

        // Commit Transaction
        await client.query('COMMIT');

        // Log the successful operation to verify the database interaction happened
        console.log(util.inspect({
            operation: 'REGISTER_SUCCESS',
            id: result.rows[0].id,
            name: result.rows[0].name,
            email: email,
        }, { depth: null, colors: true }));

        // Success response
        return res.status(201).json({
            message: `Welcome, ${result.rows[0].name}! Your registration is complete.`,
            id: result.rows[0].id
        });

    } catch (error) {
        // Rollback Transaction on any error
        await client.query('ROLLBACK');

        // Log the detailed error from the database
        console.error('Database insertion error:', error.message || error);

        // Check for specific PostgreSQL error codes if needed,
        // but a general 500 covers most unexpected failures.
        return res.status(500).json({ message: 'Internal server error during user registration.' });
    } finally {
        // Release the client connection back to the pool
        client.release();
    }
});

userRouter.get('/users', async (req, res) => {
    try {
        const query = `
            SELECT id, name, email, phone, registered_at
            FROM users
            ORDER BY registered_at DESC;
        `;
        const result = await pool.query(query);
        return res.status(200).json({
            count: result.rows.length,
            users: result.rows
        });
    } catch (error) {
        console.error('Error retrieving data:', error);
        return res.status(500).json({ message: 'Internal server error during data retrieval.' });
    }
});

app.use('/api', userRouter);


// ===================================================
// 6. START SERVER
// ===================================================

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});