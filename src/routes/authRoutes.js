const { login } = require('../controllers/authController');
const validateFields = require('../middlewares/validateMiddleware');
const { loginValidator } = require('../validator/userValidator');
const express = require("express");
const router = express.Router();

router.post("/login",loginValidator(), validateFields, login);

module.exports = router;
