const db = require('../database/connect')

class Task {
    static async getBySubcategoryId(subcategoryId, userId) {
        const result = await db.query(
            `SELECT tasks.*,

                (
                    SELECT AVG(duration)
                    FROM task_log
                    WHERE task_log.task_id = tasks.task_id
                    AND task_log.user_id = tasks.user_id
                ) AS average_time,

                (
                    SELECT duration
                    FROM task_log
                    WHERE task_log.task_id = tasks.task_id
                    AND task_log.user_id = tasks.user_id
                    ORDER BY logged_at DESC, task_log_id DESC
                    LIMIT 1
                ) AS last_time,

                (
                    SELECT logged_at
                    FROM task_log
                    WHERE task_log.task_id = tasks.task_id
                    AND task_log.user_id = tasks.user_id
                    ORDER BY logged_at DESC, task_log_id DESC
                    LIMIT 1
                ) AS last_date,

                (
                    SELECT task_completion
                    FROM task_log
                    WHERE task_log.task_id = tasks.task_id
                    AND task_log.user_id = tasks.user_id
                    ORDER BY logged_at DESC, task_log_id DESC
                    LIMIT 1
                ) AS last_completion

            FROM tasks
            WHERE subcategory_id = $1 AND user_id = $2`,
            [subcategoryId, userId]
        )

        return result.rows
    }
}

module.exports = Task