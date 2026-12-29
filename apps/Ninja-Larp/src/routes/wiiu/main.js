const router = require('express').Router();
const logger = require('../../logger');

router.get('/ninja/wood_index.html', (request, response) => {
	response.redirect('http://geisha-wup.cdn.nintendo.net/geisha');
});

module.exports = router;

// wiiu goes yo wsp to "/ninja/wood_index.html" so remeber to do dat
// holy spelling bee