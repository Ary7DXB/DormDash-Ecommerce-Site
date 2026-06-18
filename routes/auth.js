const express = require("express");
const router = express.Router();
const authController = require('../controllers/auth');

router.post('/Registration',authController.Registration);
// router.post('/Login',authController.Login);
// router.get('/logout',authController.logout);

module.exports = router;