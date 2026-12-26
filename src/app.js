const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const requestId = require('./middleware/requestId');
const infoRoutes = require('./routes/info.routes');
const recipesRoutes = require('./routes/recipes.routes');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.use('/', infoRoutes);
app.use('/api/recipes', recipesRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
