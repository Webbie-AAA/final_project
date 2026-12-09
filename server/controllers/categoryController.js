const Category = require('../models/Category')

async function getCategories(req, res) {
    try {
        const categories = await Category.getByUserId(req.user.user_id)
        res.json(categories)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to get categories' })
    }
}

async function updateCategory(req, res) {
    try {
        const { id } = req.params
        const { name } = req.body
        const userId = req.user.user_id

        const category = await Category.updateName(id, name, userId)

        res.json(category)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to update category' })
    }
}

async function deleteCategory(req, res) {
    try {
        const { id } = req.params
        const userId = req.user.user_id

        const category = await Category.deleteCategory(id, userId)

        res.json(category)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to delete category' })
    }
}

async function addCategory(req, res) {
    const { name } = req.body
    const userId = req.user.user_id

    try {
        const newCategory = await Category.create(name, userId)
        res.status(201).json(newCategory)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to add category' })
    }
}

module.exports = { getCategories, addCategory, updateCategory,deleteCategory  }
