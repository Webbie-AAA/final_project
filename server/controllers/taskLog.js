const TaskLog = require('../models/TaskLog')

async function getLogHistory(req, res) {
    try {
        const { user_id, task_id } = req.params;
        const taskHistory = await TaskLog.getTaskLog(user_id, task_id)
        res.status(200).json(taskHistory)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

async function userTaskLog(req, res) {
    try {
        const { user_id } = req.params
        const userTasks = await TaskLog.getUserTaskLogs(user_id)
        res.status(200).json(userTasks)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

async function userCategoriesAndTasks(req, res){
    try {
        const { user_id } = req.params
        const userCategories = await TaskLog.getUserCategoriesAmount(user_id)
        res.status(200).json(userCategories)
    } catch (err) {
        res.status(500).json({
            error: err.message
        })
    }
}

module.exports = { getLogHistory, userTaskLog, userCategoriesAndTasks }