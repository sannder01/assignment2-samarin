const express = require('express');
const { getInfo } = require('../controllers/info.controller');

const router = express.Router();

router.route('/').get(getInfo);

module.exports = router;
