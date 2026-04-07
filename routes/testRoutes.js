const express = require('express');
const router = express.Router();
const c = require('../controllers/testController');

router.get('/test', c.test);

module.exports = router;