const express = require('express');
const {handleGetShortUrl, handleGetAnalystics} = require('../controllers/url');
const router = express.Router();

router.post('/', handleGetShortUrl);
router.get('/analytics/:shortId', handleGetAnalystics ); 

module.exports = router;