const express = require('express')
const router = express.Router()
const authenticator = require('../middleware/authenticator')

router.use(authenticator)

const subcategoryController = require('../controllers/subcategoryController')

router.get('/:id', subcategoryController.getSubcategories)

module.exports = router