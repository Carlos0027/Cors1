const avesController = require('../controller/avesController');
const express = require('express');
const router = express.Router();

router.get('/aves', avesController.traerAves);

module.exports = router;
