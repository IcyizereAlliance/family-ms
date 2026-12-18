const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Family Management System API is running!');
});

app.get('/api/test-db', (req, res) => {
    db.query('SELECT 1 AS result', (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Database test failed'
            });
        }

        res.json({
            message: 'Database is working!',
            result: results
        });
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on https://localhost: ${PORT}`);
});