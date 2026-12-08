const express = require('express')
const taskRouter = express.Router()
const taskController = require('../controllers/taskLog')
const authenticator = require('../middleware/authenticator')

taskRouter.use(authenticator)

// Create a task log
taskRouter.post('/', taskController.createTaskLog)
taskRouter.get('/streak', taskController.getStreak)

// Existing routes
taskRouter.get('/categories/:user_id', taskController.userCategoriesAndTasks)
taskRouter.get('/:user_id/:task_id', taskController.getLogHistory)
taskRouter.get('/:user_id', taskController.userTaskLog)


module.exports = taskRouter