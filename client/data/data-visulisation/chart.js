const PORT = 3005

async function getTaskData(user_id, task_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/${user_id}/${task_id}`)
    const data = await response.json()
    console.log(data);
    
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


async function tasksPerCategory(user_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/${user_id}`)
    const data = await response.json()

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    const categories = data.map(e => e.category_name)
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
}