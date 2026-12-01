const db = require('../database/connect').default

class User {
    static async createUser(username, password) {
        const result = await db.query('INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *', [username, password])

        return result.rows[0]
    }

    static async findByUsername(username) {
        const result = await db.query('SELECT * FROM users WHERE username = $1', [username])

        return result.rows[0]
    }
}

module.exports = User