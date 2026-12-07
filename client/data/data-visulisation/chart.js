const PORT = 3005


const originalBrightPalette = [
        'rgb(54, 162, 235)',  // Blue
        'rgb(255, 99, 132)',  // Pink/Red
        'rgb(255, 159, 64)',  // Orange
        'rgb(255, 205, 86)',  // Yellow
        'rgb(75, 192, 192)',  // Teal
    ];

async function getTaskData(user_id, task_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/${user_id}/${task_id}`)
    const data = await response.json()
    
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

getTaskData(2, 7);

async function getTaskDataMopFloor(user_id, task_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/${user_id}/${task_id}`)
    const data = await response.json()
    
    const dates = data.map(e => new Date(e.logged_at).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'}));
    const duration = data.map(e => e.duration.minutes)
    const task_completion = data.map(e => e.task_completion)

    const ctx = document.getElementById('taskChartMopFloor');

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

getTaskDataMopFloor(2, 21);

async function getMonthlyTaskData(user_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    const data = await response.json()

    const months = [...new Set(data.map(e => new Date(e.logged_at).toLocaleDateString('en-GB', {month: 'long'})))]
    const categories = [...new Set(data.map(e => e.category_name))]
    const categoriesTask = {}
    months.forEach(month => { categoriesTask[month] = {}
        categories.forEach(category => {categoriesTask[month][category] = 0})})
    data.forEach(e => { const month = new Date(e.logged_at).toLocaleDateString('en-GB', {month: 'long'}) 
        const category = e.category_name
        categoriesTask[month][category] ++
    });

    const datasets = categories.map((category, index) => ({
        label: category,
        data: months.map(month => categoriesTask[month][category]),
        backgroundColor: originalBrightPalette[index % originalBrightPalette.length],
        borderRadius: 6}));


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
                x: {stacked: true, grid: {display: false},},
                y: {stacked: true, grid: {display: false},}
            },
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    boxWidth: 0,
                    font: {
                        weight: 'bold'
                    },
                    generateLabels(chart) {
                        const defaultLabels = Chart.defaults.plugins.legend.labels.generateLabels(chart)
                        return defaultLabels.map((label) => {
                            const dataset = chart.data.datasets[label.datasetIndex];
                            const total = dataset.data.reduce((sum, val) => sum + (Number(val) || 0), 0);
                            
                            label.text = `${label.text}: ${total}`;
                            label.fontColor = label.fillStyle
                            return label
                    })
                }
            }
        }
    }
        }
    })
}

getMonthlyTaskData(2)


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

    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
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

    const datasets = categories.map((category, index) => {
        return {label: category,
        data: days.map(day => categoriesTask[day][category]),
        backgroundColor: originalBrightPalette[index % originalBrightPalette.length],
        borderRadius: 6}
        });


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
                stacked: false,
                grid: {display: false},
            },
            y: {
                stacked: false,
                beginAtZero: true,
                grid: {display: false},
                ticks: {
                    stepSize: 1
                },
                // title: {
                //     display: true,
                //     text: 'Number of Tasks'
                // },
                max: 3
            }
        },
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    boxWidth: 0,
                    font: {
                        weight: 'bold'
                    },
                    generateLabels(chart) {
                        const defaultLabels = Chart.defaults.plugins.legend.labels.generateLabels(chart)
                        return defaultLabels.map((label) => {
                            const dataset = chart.data.datasets[label.datasetIndex];
                            const total = dataset.data.reduce((sum, val) => sum + (Number(val) || 0), 0);
                            
                            label.text = `${label.text}: ${total}`;
                            label.fontColor = label.fillStyle
                            return label
                    })
                }
            }
        }
    }
    }
    })
}

tasksPerCategory(2)

async function getYearlyTaskData(user_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    const data = await response.json()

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

    const datasets = categories.map((category, index) => ({
        label: category,
        data: years.map(year => categoriesTask[year][category]),
        backgroundColor: originalBrightPalette[index % originalBrightPalette.length],
        borderRadius: 6}));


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
                x: {stacked: true, grid: {display: false}},
                y: {stacked: true, grid: {display: false}}
            },
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    boxWidth: 0,
                    font: {
                        weight: 'bold'
                    },
                    generateLabels(chart) {
                        const defaultLabels = Chart.defaults.plugins.legend.labels.generateLabels(chart)
                        return defaultLabels.map((label) => {
                            const dataset = chart.data.datasets[label.datasetIndex];
                            const total = dataset.data.reduce((sum, val) => sum + (Number(val) || 0), 0);
                            
                            label.text = `${label.text}: ${total}`;
                            label.fontColor = label.fillStyle
                            return label
                    })
                }
            }
        }
    }
        }
    })
}

getYearlyTaskData(2)

// module.exports = { getTaskData, getMonthlyTaskData, tasksPerCategory, getYearlyTaskData }