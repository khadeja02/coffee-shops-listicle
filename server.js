const express = require('express');
const path = require('path');
const { shops } = require('./data/shops');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static('public'));

// Home route - display all shops
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// API route to get all shops data
app.get('/api/shops', (req, res) => {
    res.json(shops);
});

// Individual shop routes
app.get('/shops/:id', (req, res) => {
    const shopId = parseInt(req.params.id);
    const shop = shops.find(s => s.id === shopId);
    
    if (shop) {
        res.sendFile(path.join(__dirname, 'views', 'shop.html'));
    } else {
        res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
    }
});

// API route to get individual shop data
app.get('/api/shops/:id', (req, res) => {
    const shopId = parseInt(req.params.id);
    const shop = shops.find(s => s.id === shopId);
    
    if (shop) {
        res.json(shop);
    } else {
        res.status(404).json({ error: 'Shop not found' });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});