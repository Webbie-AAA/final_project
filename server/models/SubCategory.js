const db = require('../database/connect')

class SubCategory {
    static async getByCategoryId(categoryId) {
        const result = await db.query(
            'SELECT * FROM subcategories WHERE category_id = $1 AND user_id = $2',
            [categoryId, 2]
        )

        return result.rows
    }
}

module.exports = SubCategory