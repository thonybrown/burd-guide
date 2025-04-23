const express = require('express');
const path = require('path');
const serverless = require('serverless-http');

const app = express();

// Serve static files
/* app.use('/static', express.static(path.resolve(__dirname, '../frontend/static')));*/

// Handle all routes for SPA
/*app.get('/{*splat}', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../frontend/index.html'));
});*/

module.exports.handler = serverless(app);
