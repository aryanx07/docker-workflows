const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const PORT = 8080;

// Enable CORS so the frontend on port 3000 can make requests to this backend on port 8080
app.use(cors());
app.use(express.json());

// Set up MySQL connection using environment variables from docker-compose
const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'rootpassword',
    database: process.env.DB_NAME || 'app_db'
});

let dbStatus = 'Connecting...';

// Connect to the database
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err.stack);
        dbStatus = 'Disconnected (Check Docker Logs)';
        return;
    }
    console.log('Successfully connected to MySQL database.');
    dbStatus = 'Connected to MySQL';
});

// Simple API endpoint
app.get('/api/status', (req, res) => {
    res.json({ 
        message: 'Backend is active and responding!',
        database: dbStatus 
    });
});

app.listen(PORT, () => {
    console.log(`Backend API is running on http://localhost:${PORT}`);
});