const express = equire('express');
const { controlRobot } = require('../controllers/controlRobot.controller.js');

const router = express.Router();
router.post('/control', controlRobot.startWS());

module.exports = router;
