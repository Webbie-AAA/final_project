const db = require('../database/connect')

class SubCategory {
    static async getByCategoryId(categoryId, userId) {
    const result = await db.query(`SELECT * FROM subcategories WHERE category_id = $1 AND user_id = $2`,[categoryId, userId])

    return result.rows
    }

    static async updateName(subcategoryId, name, userId) {
    const result = await db.query(`UPDATE subcategories SET name = $1 WHERE subcategory_id = $2 AND user_id = $3 RETURNING *`,
        [name, subcategoryId, userId])

    return result.rows[0]
    }

    static async deleteSubcategory(subcategoryId, userId) {
    const result = await db.query(`DELETE FROM subcategories WHERE subcategory_id = $1 AND user_id = $2 RETURNING *`,[subcategoryId, userId])

    return result.rows[0]
    }

    static async create(userId, categoryId, name) {
    const response = await db.query(`INSERT INTO subcategories (user_id, category_id, name) SELECT user_id, category_id, $3 FROM categories
        WHERE user_id = $1 AND category_id = $2 RETURNING *`,[userId, categoryId, name])

    return response.rows[0]
    }
}



module.exports = SubCategory