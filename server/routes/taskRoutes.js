const express = require('express')
const router = express.Router()
const authenticator = require('../middleware/authenticator')

router.use(authenticator)

const taskController = require('../controllers/taskController')

router.get('/:id', taskController.getTasks)
router.post('/', taskController.createTask)

module.exports = router