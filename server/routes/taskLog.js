const { Router } = require('express')
const taskController = require('../controllers/taskLog')
const taskRouter = Router()

taskRouter.get('/categories/:user_id', taskController.userCategoriesAndTasks)
taskRouter.get('/:user_id/:task_id', taskController.getLogHistory)
taskRouter.get('/:user_id', taskController.userTaskLog)


module.exports = taskRouter