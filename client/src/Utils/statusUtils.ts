export type Period = 'week' | 'month' | 'year';

export type TaskLog = {
    user_id: number;
    category_name: string;
    subcategory_name: string;
    tasks_name: string;
    task_id: number;
    logged_at: string;
    duration_minutes: number | string;
    task_completion: number | string;
};

export function tasksPerCategory(
    data: TaskLog[],
    period: Period = 'week'
) {

    const today = new Date();

    let startDate = new Date(today);
    let endDate = new Date(today);
    let labels: string[] = [];

    // Weekly
    if (period === 'week') {

        startDate.setDate(
            today.getDate() - ((today.getDay() + 6) % 7)
        );

        startDate.setHours(0, 0, 0, 0);

        endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 7);

        labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    }

    // Monthly
    if (period === 'month') {

        startDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

        endDate = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            1
        );

        const daysInMonth = new Date(
            today.getFullYear(),
            today.getMonth() + 1,
            0
        ).getDate();

        labels = Array.from(
            { length: daysInMonth },
            (_, index) => String(index + 1)
        );
    }

    // Yearly
    if (period === 'year') {

        startDate = new Date(today.getFullYear(), 0, 1);
        endDate = new Date(today.getFullYear() + 1, 0, 1);

        labels = [
            'Jan', 'Feb', 'Mar', 'Apr',
            'May', 'Jun', 'Jul', 'Aug',
            'Sep', 'Oct', 'Nov', 'Dec'
        ];
    }

    // Filter task logs by selected period
    const filteredData = data.filter(e => {

        const date = new Date(e.logged_at);

        return date >= startDate && date < endDate;
    });

    const categories = [...new Set(
        data.map(e => e.category_name)
    )].sort();

    const colours = [
        '#007AFF',
        '#32ADE6',
        '#34C759',
        '#FF9500',
        '#AF52DE',
        '#FF2D55'
    ];

    // Create stacked bars
    const stackData = labels.map((label, index) => {

        const stacks = categories.map((category, categoryIndex) => {

            const count = filteredData.filter(e => {

                const date = new Date(e.logged_at);

                let dateIndex = 0;

                if (period === 'week') {
                    dateIndex = (date.getDay() + 6) % 7;
                }

                if (period === 'month') {
                    dateIndex = date.getDate() - 1;
                }

                if (period === 'year') {
                    dateIndex = date.getMonth();
                }

                return dateIndex === index &&
                    e.category_name === category;

            }).length;

            return {
                value: count,
                color: colours[categoryIndex % colours.length]
            };
        });

        const validStacks = stacks.filter(
            stack => stack.value > 0
        );

        return {
            label,
            stacks: validStacks.length > 0
                ? validStacks
                : [{ value: 0, color: 'transparent' }]
        };
    });

    return {
        stackData,
        categories,
        colours,
        totalTasks: filteredData.length
    };
}