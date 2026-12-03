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
        const id = req.params.id;
        const name = req.body.name;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: 'Category name is required'
            });
        }

        const category = await Category.updateName(id, name.trim());

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        res.json(category);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Failed to update category'
        });
    }
}

async function deleteCategory(req, res) {
    try {
        const id = req.params.id;

        const category = await Category.deleteCategory(id);

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        res.json(category);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Failed to delete category'
        });
    }
}

module.exports = { getCategories,updateCategory,deleteCategory }