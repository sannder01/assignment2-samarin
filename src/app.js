const express = require('express');
const infoRoutes = require('./routes/info.routes');

const app = express();

app.use(express.json());

app.use('/', infoRoutes);

module.exports = app;
