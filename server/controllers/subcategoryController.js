const SubCategory = require('../models/SubCategory')

async function getSubcategories(req, res) {
    try {
        const categoryId = req.params.id
        const subcategories = await SubCategory.getByCategoryId(categoryId)

        res.json(subcategories)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to get subcategories' })
    }
}

module.exports = { getSubcategories }