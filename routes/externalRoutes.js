const express = require('express');
const router = express.Router();
const c = require('../controllers/externalController');

router.get('/usuarios', c.getExternalUsers);

module.exports = router;