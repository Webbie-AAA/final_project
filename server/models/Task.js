const db = require('../database/connect')

class Task {
    static async getBySubcategoryId(subcategoryId) {
        const result = await db.query(
            'SELECT * FROM tasks WHERE subcategory_id = $1 AND user_id = $2',
            [subcategoryId, 2]
        )

        return result.rows
    }
}

module.exports = Task