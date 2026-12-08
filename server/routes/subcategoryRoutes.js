const express = require('express')
const router = express.Router()
const authenticator = require('../middleware/authenticator')

router.use(authenticator)

const subcategoryController = require('../controllers/subcategoryController')

router.get('/:id', subcategoryController.getSubcategories)
router.patch('/:id', subcategoryController.updateSubcategory)
router.delete('/:id', subcategoryController.deleteSubcategory)
router.post('/', subcategoryController.createSubcategory)

module.exports = router