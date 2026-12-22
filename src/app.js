const express = require('express');
const indexRoute = require('../routes/index.route');
const { errorHandler } = require('./middlewares/index.middleware');

const app = express();

app.use(express.json());
app.use('/api', indexRoute);
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});
app.use(errorHandler);

module.exports = app;
