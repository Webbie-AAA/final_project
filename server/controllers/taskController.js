const Task = require('../models/Task')

async function getTasks(req, res) {
    try {
        const subcategoryId = req.params.id
        const userId = req.user.user_id

        const tasks = await Task.getBySubcategoryId(
            subcategoryId, userId
        )

        res.json(tasks)
    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: 'Failed to get tasks'
        })
    }
}

async function createTask(req, res) {
    try {
        const userId = req.user.user_id
        const { title, subcategoryId } = req.body

        if (!title || !subcategoryId) {
            return res.status(400).json({
                error: 'Task title and subcategory ID are required'
            })
        }

        const task = await Task.create(userId, subcategoryId, title)

        if (!task) {
            return res.status(404).json({
                error: 'Subcategory not found'
            })
        }

        res.status(201).json(task)

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: error.message
        })
    }
}

module.exports = { getTasks, createTask}