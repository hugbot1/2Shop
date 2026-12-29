process.title = '2Shop SOAP';

const express = require('express');
const morgan = require('morgan');
const xmlparser = require('./xml-middleware');
const logger = require('./logger');
const config = require('./config.json');

const { http: { port } } = config;
const app = express();

const wup = require('./wup');
const ctr = require('./ctr');

app.set('etag', false);
app.disable('x-powered-by');

logger.info('Setting up Middleware');
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({
	extended: true
}));
app.use(xmlparser);

app.use(wup);
app.use(ctr);

logger.info('Creating 404 status handler');
app.use((request, response) => {
	response.status(404);
	response.send();
});

logger.info('Creating non-404 status handler');
app.use((error, request, response) => {
	const status = error.status || 500;

	response.status(status);

	response.json({
		app: 'api',
		status,
		error: error.message
	});
});

logger.info('Starting server');
app.listen(port, () => {
	logger.success(`Server started on port ${port}`);
});