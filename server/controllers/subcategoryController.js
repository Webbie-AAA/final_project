const SubCategory = require('../models/SubCategory')

async function getSubcategories(req, res) {
    try {
        const categoryId = req.params.id
        const userId = req.user.user_id

        const subcategories = await SubCategory.getByCategoryId(
            categoryId, userId
        )

        res.json(subcategories)
    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: 'Failed to get subcategories'
        })
    }
}

async function updateSubcategory(req, res) {
    try {
        const { id } = req.params
        const { name } = req.body
        const userId = req.user.user_id

        const subcategory = await SubCategory.updateName(id, name, userId)

        res.json(subcategory)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to update subcategory' })
    }
}

async function deleteSubcategory(req, res) {
    try {
        const { id } = req.params
        const userId = req.user.user_id

        const subcategory = await SubCategory.deleteSubcategory(id, userId)

        res.json(subcategory)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to delete subcategory' })
    }
}

async function createSubcategory(req, res) {
    try {
        const userId = req.user.user_id
        const { name, categoryId } = req.body

        if (!name || !categoryId) {
            return res.status(400).json({
                error: 'Name and category ID are required'
            })
        }

        const subcategory = await SubCategory.create(userId, categoryId, name)

        if (!subcategory) {
            return res.status(404).json({
                error: 'Category not found'
            })
        }

        res.status(201).json(subcategory)

    } catch (error) {
        console.error(error)
        res.status(500).json({
            error: error.message
        })
    }
}

module.exports = { getSubcategories, updateSubcategory,deleteSubcategory,createSubcategory }