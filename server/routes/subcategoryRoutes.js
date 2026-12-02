const express = require('express')
const router = express.Router()

const subcategoryController = require('../controllers/subcategoryController')

router.get('/:id', subcategoryController.getSubcategories)

module.exports = router