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

module.exports = { getTasks }