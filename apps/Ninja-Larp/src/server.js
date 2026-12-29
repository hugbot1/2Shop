const express = require('express');
const logger = require('./logger');
const config = require('./config.json');

const { http: { port } } = config;
const app = express();

// fuck you
logger.info('Importing routes');
const ROUTES = {
	main: require('./routes/wiiu/main')
};

// fuck you
logger.info('Applying imported routes');
app.use('/', ROUTES.main);

// fuck you more
logger.info('Starting server');
app.listen(port, () => {
	logger.success(`Server started on port ${port}`);
});