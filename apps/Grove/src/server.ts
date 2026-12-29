process.title = '2Shop UI';

import express from 'express';
import subdomain from 'express-subdomain';
import ejs from 'ejs';
import morgan from 'morgan';
import logger from './logger';
import config from './config.json';
import wiiuMain from './routes/wiiu/main';

const { http: { port } } = config;
const app = express();

const ROUTERS = {
	WUP: express.Router()
};

logger.info('Importing routes');
const ROUTES = {
	WUP: {
		main: wiiuMain
	}
};

app.set('etag', false);
app.disable('x-powered-by');
app.set('view engine', 'ejs');

app.engine('ejs', ejs.renderFile);

logger.info('Setting up Middleware');
app.use(morgan('dev'));
app.use(express.static(__dirname + '/../public'));
app.use(express.json());
app.use(express.urlencoded({
	extended: true
}));

logger.info('[WUP] Creating \'eshop\' subdomain');
app.use(subdomain('eshop', ROUTERS.WUP));

logger.info('[WUP] Applying imported routes');
ROUTERS.WUP.use('/', ROUTES.WUP.main);

logger.info('Creating 404 status handler');
app.use((request: express.Request, response: express.Response) => {
	response.status(404);
	response.send();
});

logger.info('Creating non-404 status handler');
app.use((error: express.ErrorRequestHandler & { status?: number; message: string }, request: express.Request, response: express.Response) => {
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