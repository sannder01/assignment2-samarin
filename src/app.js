const express = require('express');
const infoRoutes = require('./routes/info.routes');
const recipesRoutes = require('./routes/recipes.routes');

const app = express();

app.use(express.json());

app.use('/', infoRoutes);
app.use('/api/recipes', recipesRoutes);

module.exports = app;
