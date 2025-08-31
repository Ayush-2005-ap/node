const shortid = require('shortid');
const URL = require('../models/url');


async function handleGetShortUrl (req, res) {
    const body = req.body;
    if(!body.url) return res.status(400).json({Error: 'Url is required!'})
    const shortId = shortid();
    await URL.create({
        shortId: shortId,
        redirectUrl: body.url,
        visitHistory: [],
    })

    return res.json({id: shortId});
}

async function handleGetAnalystics (req, res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}

module.exports = {handleGetShortUrl, handleGetAnalystics }