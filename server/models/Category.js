const db = require('../database/connect')

class Category {
    static async getByUserId(userId) {
        const result = await db.query('SELECT * FROM categories WHERE user_id = $1',[userId])

        return result.rows
    }
}

module.exports = Category