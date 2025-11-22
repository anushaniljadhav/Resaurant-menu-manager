const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');


dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Simple request logger to help debug 404s
app.use((req, res, next) => {
	console.log(new Date().toISOString(), req.method, req.url);
	next();
});

// API routes
const categoryRoutes = require('./routes/categoryRoutes');
const itemRoutes = require('./routes/itemRoutes');

app.use('/api/categories', categoryRoutes);
app.use('/api/items', itemRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Serve app
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
	console.error(err);
	res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});