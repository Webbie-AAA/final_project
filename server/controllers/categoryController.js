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

async function addCategory(req, res) {
    const { name } = req.body
    const userId = 2

    try {
        const newCategory = await Category.create(name, userId)
        res.status(201).json(newCategory)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to add category' })
    }
}

module.exports = { getCategories, addCategory }