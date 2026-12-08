//const API_URL = process.env.EXPO_PUBLIC_API_URL

//async function getTaskData(user_id, task_id) {
  //  const response = await fetch(`${API_URL}/task-log/${user_id}/${task_id}`)
//const PORT = 3000

function getTaskData(data) {

//const response = await fetch(`http://localhost:${PORT}/task-log/${user_id}/${task_id}`)
    //const data = await response.json()
    
    const dates = data.map(e => new Date(e.logged_at).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}));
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
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    type: 'linear',
                    position: 'left',
                    beginAtZero: true,
                    min: 2
                    // title: {
                    //     display: true,
                    //     text: 'Duration (minutes)'
                    // }
                },
                y1: {
                    type: 'linear',
                    position: 'right',
                    min: 0,
                    max: 110,
                    // title: {
                    //     display: true,
                    //     text: 'Task Completion (%)'
                    // }, 
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    })
}

//getTaskData(2, 7);


function getMonthlyTaskData(data) {
    //const response = await fetch(`${API_URL}/task-log/${user_id}`)
    //const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    //const data = await response.json()

    const months = [...new Set(data.map(e => new Date(e.logged_at).toLocaleDateString('en-GB', {month: 'long'})))]
    const categories = [...new Set(data.map(e => e.category_name))]
    const categoriesTask = {}
    months.forEach(month => { categoriesTask[month] = {}
        categories.forEach(category => {categoriesTask[month][category] = 0})})
    data.forEach(e => { const month = new Date(e.logged_at).toLocaleDateString('en-GB', {month: 'long'}) 
        const category = e.category_name
        categoriesTask[month][category] ++
    });

    const datasets = categories.map(category => ({
        label: category,
        data: months.map(month => categoriesTask[month][category])}));


    const ctx = document.getElementById('taskPerMonthChart');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {stacked: true},
                y: {stacked: true}
            }
        }
    })
}

//getMonthlyTaskData(2)


function tasksPerCategoryOverall(data) {
    //const response = await fetch(`${API_URL}/task-log/categories/${user_id}`)
    //const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    //const data = await response.json()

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
        maintainAspectRatio: false,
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
//tasksPerCategoryOverall(2)

function tasksPerCategory(data) {
    //const response = await fetch(`${API_URL}/task-log/categories/${user_id}`)
    //const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    //const data = await response.json()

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
        maintainAspectRatio: false,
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

//tasksPerCategory(2)

function getYearlyTaskData(data) {
    //const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    //const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    //const data = await response.json()

    const years = ['2023', '2024', '2025', '2026'];
    // const years = [...new Set(data.map(e => new Date(e.logged_at).toLocaleDateString('en-GB', {year: 'numeric'})))]
    const categories = [...new Set(data.map(e => e.category_name))]
    const categoriesTask = {}
    years.forEach(years => { categoriesTask[years] = {}
        categories.forEach(category => {categoriesTask[years][category] = 0})})
    data.forEach(e => { const year = new Date(e.logged_at).toLocaleDateString('en-GB', {year: 'numeric'}) 
        const category = e.category_name
        if(categoriesTask[year]) {categoriesTask[year][category] ++}
    });

    const datasets = categories.map(category => ({
        label: category,
        data: years.map(year => categoriesTask[year][category])}));


    const ctx = document.getElementById('tasksPerYearChart');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: years,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {stacked: true},
                y: {stacked: true}
            }
        }
    })
}

//getYearlyTaskData(2)

// module.exports = { getTaskData, getMonthlyTaskData, tasksPerCategory, getYearlyTaskData }


// Receive authenticated backend data from Stats.tsx through WebView
window.renderCharts = function(data) {

    if (document.getElementById('taskPerMonthChart')) {
        getMonthlyTaskData(data)
    }

    if (document.getElementById('taskPerCatagoryPerChartOverall')) {
        tasksPerCategoryOverall(data)
    }

    if (document.getElementById('tasksPerWeek')) {
        tasksPerCategory(data)
    }

    if (document.getElementById('tasksPerYearChart')) {
        getYearlyTaskData(data)
    }
}