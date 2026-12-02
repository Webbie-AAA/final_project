const Category = require('../models/Category')

async function getCategories(req, res) {
    try {
        const categories = await Category.getByUserId(2)
        res.json(categories)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to get categories' })
    }
}

module.exports = { getCategories }