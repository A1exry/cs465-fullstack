var express = require('express');
var router = express.Router();

// Import the main controller
var ctrlMain = require('../controllers/main');

/* GET home page routed through controller */
router.get('/', ctrlMain.index);

module.exports = router;