const db = require('../database/connect')

class TaskLog {
    constructor({ task_log_id, duration, task_completion, logged_at }) {
        this.task_log_id = task_log_id;
        this.duration = duration;
        this.task_completion = task_completion;
        this.logged_at = logged_at;
    }

    static async getTaskLog(user_id, task_id) {
        const user = user_id
        const task = task_id
        const response = await db.query(`SELECT task_log_id, duration, task_completion, logged_at FROM task_log WHERE user_id = $1 AND task_id = $2 ORDER BY logged_at ASC`, [user, task]);
        return response.rows.map(e => new TaskLog(e))
    }

    static async getUserTaskLogs(user_id){
        const user = user_id
        const response = await db.query('SELECT * FROM task_log WHERE user_id = $1 ORDER BY logged_at ASC', [user])
        return response.rows.map(e => new TaskLog(e))
    }

    static async getUserCategoriesAmount(user_id) {
    const response = await db.query(`
        SELECT
            users.user_id,
            categories.name AS category_name,
            subcategories.name AS subcategory_name,
            tasks.title AS tasks_name,
            tasks.task_id,
            task_log.logged_at,
            EXTRACT(EPOCH FROM task_log.duration) / 60
                AS duration_minutes,
            task_log.task_completion
        FROM users
        INNER JOIN categories
            ON users.user_id = categories.user_id
        INNER JOIN subcategories
            ON categories.category_id = subcategories.category_id
        INNER JOIN tasks
            ON subcategories.subcategory_id = tasks.subcategory_id
        INNER JOIN task_log
            ON tasks.task_id = task_log.task_id
            AND task_log.user_id = users.user_id
        WHERE users.user_id = $1
        ORDER BY task_log.logged_at ASC
    `, [user_id]);

    return response.rows;
}
    static async create(userId, taskId, duration, completion) {
        const result = await db.query(
            `INSERT INTO task_log
                (user_id, task_id, duration, task_completion)
             SELECT user_id, task_id, $3 * INTERVAL '1 second', $4
             FROM tasks
             WHERE user_id = $1 AND task_id = $2
             RETURNING *`,
            [userId, taskId, duration, completion]
        )

        return result.rows[0]
    }

    static async getStreak(userId) {
    let streak = 0

    if (Number(userId) === 2) {
        streak = 24
    }

    const response = await db.query(
        `SELECT COUNT(DISTINCT logged_at::date) AS active_days
        FROM task_log
        WHERE user_id = $1
        AND logged_at >= $2::date`,
        [userId, '2026-12-08']
    )

    streak += Number(response.rows[0].active_days)

    return streak
}
}

module.exports = TaskLog