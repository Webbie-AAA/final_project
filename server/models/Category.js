const db = require('../database/connect')

class Category {
    static async getByUserId(userId) {
        const result = await db.query('SELECT * FROM categories WHERE user_id = $1',[userId])

        return result.rows
    }

    static async updateName(categoryId, name, userId) {
    const result = await db.query(
        `UPDATE categories SET name = $1 WHERE category_id = $2 AND user_id = $3 RETURNING *`,[name, categoryId, userId]);

    return result.rows[0];
    
    }
    static async deleteCategory(categoryId,userId) {
    const result = await db.query(`DELETE FROM categories WHERE category_id = $1 AND user_id = $2 RETURNING *`,[categoryId, userId]);

    return result.rows[0];
}
    static async create(name, userId) {
        const result = await db.query(
            `INSERT INTO categories (name, user_id) VALUES ($1, $2) RETURNING *`,
            [name, userId]
        )
        return result.rows[0]
    }
}

module.exports = Category