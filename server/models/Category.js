const db = require('../database/connect')

class Category {
    static async getByUserId(userId) {
        const result = await db.query('SELECT * FROM categories WHERE user_id = $1',[userId])

        return result.rows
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