const express = require('express')
const router = express.Router()

const authController = require('../controllers/authController')
const authenticator = require('../middleware/authenticator')

router.post('/register', authController.register)
router.post('/login', authController.login)

module.exports = router