const TaskLog = require('../models/TaskLog')

async function getLogHistory(req, res) {
    console.log("Hit");
    try {
        
        const userId = req.user.user_id
        const taskId = req.params.task_id
        const taskHistory = await TaskLog.getTaskLog(userId, taskId)
        res.status(200).json(taskHistory)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

async function createTaskLog(req, res) {
    try {
        const userId = req.user.user_id
        const { task_id, duration, task_completion = 100 } = req.body

        const taskLog = await TaskLog.create(
            userId,
            task_id,
            duration,
            task_completion
        )

        if (!taskLog) {
            return res.status(404).json({ message: 'Task not found' })
        }

        res.status(201).json(taskLog)

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to create task log' })
    }
}

async function userTaskLog(req, res) {
    try {
        const userId = req.user.user_id
        const userTasks = await TaskLog.getUserTaskLogs(userId)
        res.status(200).json(userTasks)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

async function userCategoriesAndTasks(req, res){
    try {
        const userId = req.user.user_id
        const userCategories = await TaskLog.getUserCategoriesAmount(userId)
        res.status(200).json(userCategories)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

async function getStreak(req, res) {
    try {
        const userId = req.user.user_id

        const streak = await TaskLog.getStreak(userId)

        res.json({ streak })

    } catch (error) {
        console.error(error)
        res.status(500).json({
            error: error.message
        })
    }
}



module.exports = { getLogHistory, userTaskLog, userCategoriesAndTasks,createTaskLog, getStreak }