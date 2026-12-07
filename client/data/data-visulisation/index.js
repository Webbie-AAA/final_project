function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

async function getMostTasksOverall(user_id) {
    const response = await fetch(`http://localhost:${PORT}/task-log/categories/${user_id}`)
    const data = await response.json()
    const taskCounts = {}
    console.log(data);
    data.forEach(e => {
      const taskName = e.tasks_name
      taskCounts[taskName] = (taskCounts[taskName] || 0) + 1
    })
    const topTasks = Object.entries(taskCounts).sort((a, b) => b[1] - a[1]).slice(0, 5)
    console.log(topTasks);
    return topTasks
}

async function displayTopTasks(user_id) {
    const tasks = await getMostTasksOverall(user_id);
    const list = document.getElementById("top-tasks");
    list.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = `${task[0]} - ${task[1]} times`;
        list.appendChild(li);
    });
}


displayTopTasks(2)