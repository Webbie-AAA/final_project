const PORT = 3005

async function getTaskData(user_id, task_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/${user_id}/${task_id}`)
    const data = await response.json()
    
    const dates = data.map(e => new Date(e.logged_at).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'}));
    const duration = data.map(e => e.duration.minutes)
    const task_completion = data.map(e => e.task_completion)

    const ctx = document.getElementById('taskChart');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [{
                label: 'Duration (minutes)',
                data: duration,
                yAxisID: 'y',
                tension: 0.4
            }, 
            {
                label: 'Task Completion (%)',
                data: task_completion,
                yAxisID: 'y1',
                tension: 0.4
            }]
        },
        options: {
            resposive: true,
            scales: {
                y: {
                    type: 'linear',
                    position: 'left',
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Duration (minutes)'
                    }
                },
                y1: {
                    type: 'linear',
                    position: 'right',
                    min: 0,
                    max: 115,
                    title: {
                        display: true,
                        text: 'Task Completion (%)'
                    }, 
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    })
}

getTaskData(2, 7);


async function getMonthlyTaskData(user_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/${user_id}`)
    const data = await response.json()

    const monthlyTasks = {}

    data.forEach(e => { const month = new Date(e.logged_at).toLocaleDateString('en-GB', {month: 'long'}) 
        if (monthlyTasks[month]){
            monthlyTasks[month]++;
        } else {
            monthlyTasks[month] = 1;
        }
    });

    const months = Object.keys(monthlyTasks);
    const taskCounts = Object.values(monthlyTasks);

    const ctx = document.getElementById('taskPerMonthChart');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [{
                label: 'Total Tasks per Month',
                data: taskCounts
            }]
        }
    })
}

getMonthlyTaskData(2)


async function tasksPerCategoryOverall(user_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    const data = await response.json()

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    const categories = [...new Set(data.map(e => e.category_name))]
    const categoriesTask = {}
    days.forEach(day => { categoriesTask[day] = {}
        categories.forEach(category => {categoriesTask[day][category] = 0})
    })

    data.forEach(e => {
        const date = new Date(e.logged_at)
        const dayIndex = (date.getDay() + 6) % 7
        const day = days[dayIndex]
        const category = e.category_name
        categoriesTask[day][category] ++
    })

    const datasets = categories.map(category => ({
        label: category,
        data: days.map(day => categoriesTask[day][category])}));


    const ctx = document.getElementById('taskPerCatagoryPerChartOverall')
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: days, 
            datasets: datasets
        },
        options: {
        responsive: true,
        scales: {
            x: {
                stacked: false
            },
            y: {
                stacked: false,
                beginAtZero: true,
                ticks: {
                    stepSize: 1
                },
                title: {
                    display: true,
                    text: 'Number of Tasks'
                }
            }
        }
    }
    })
}
tasksPerCategoryOverall(2)

async function tasksPerCategory(user_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    const data = await response.json()

    const today = new Date()
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - ((today.getDay() + 6)%7))
    weekStart.setHours(0, 0, 0, 0)
    const nextWeekStart = new Date(weekStart)
    nextWeekStart.setDate(weekStart.getDate() + 7)

    const weekData = data.filter(e => { const date = new Date(e.logged_at)
        return date >=weekStart && date < nextWeekStart
    })

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    const categories = [...new Set(weekData.map(e => e.category_name))]
    const categoriesTask = {}
    days.forEach(day => { categoriesTask[day] = {}
        categories.forEach(category => {categoriesTask[day][category] = 0})
    })

    weekData.forEach(e => {
        const date = new Date(e.logged_at)
        const dayIndex = (date.getDay() + 6) % 7
        const day = days[dayIndex]
        const category = e.category_name
        categoriesTask[day][category] ++
    })

    const datasets = categories.map(category => ({
        label: category,
        data: days.map(day => categoriesTask[day][category])}));


    const ctx = document.getElementById('tasksPerWeek')
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: days, 
            datasets: datasets
        },
        options: {
        responsive: true,
        scales: {
            x: {
                stacked: false
            },
            y: {
                stacked: false,
                beginAtZero: true,
                ticks: {
                    stepSize: 1
                },
                title: {
                    display: true,
                    text: 'Number of Tasks'
                },
                max: 3
            }
        }
    }
    })
}

tasksPerCategory(2)

module.exports = { getTaskData, getMonthlyTaskData, tasksPerCategory }