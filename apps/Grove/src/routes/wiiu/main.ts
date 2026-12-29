import { Router, Request, Response } from 'express';

const router = Router();

// perm
router.get('/geisha', (request: Request, response: Response) => {
	response.render('geisha');
});

router.get('/debug', (request: Request, response: Response) => {
	response.render('debug');
});

// ajax
router.get('/geisha/ajax/news', (request: Request, response: Response) => {
	response.render('news');
});

router.get('/geisha/ajax/top', (request: Request, response: Response) => {
	response.render('top');
});

router.get('/geisha/ajax/redeem', (request: Request, response: Response) => {
	response.render('redeem');
});

export default router;