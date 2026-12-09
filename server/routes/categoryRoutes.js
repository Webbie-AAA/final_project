const express = require('express')
const router = express.Router()
const authenticator = require('../middleware/authenticator')


const categoryController = require('../controllers/categoryController')
router.use(authenticator)

router.get('/', categoryController.getCategories)
router.post('/', categoryController.addCategory)

router.patch('/:id', categoryController.updateCategory);

router.delete('/:id', categoryController.deleteCategory);

module.exports = router