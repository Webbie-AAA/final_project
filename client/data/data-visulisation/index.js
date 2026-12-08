function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
}
window.onclick = function (event) {
  if (!event.target.matches(".dropbtn")) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains("show")) {
        openDropdown.classList.remove("show");
      }
    }
  }
};

function getMostTasksOverall(data) {
  const taskCounts = {};
  data.forEach((e) => {
    const taskName = e.tasks_name;
    taskCounts[taskName] = (taskCounts[taskName] || 0) + 1;
  });

  return Object.entries(taskCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
}

function displayTopTasks(data) {
    const list = document.getElementById("top-tasks");

    if (!list) {
        report("Top tasks element not found");
        return;
    }

    const tasks = getMostTasksOverall(data);

    report(JSON.stringify(tasks));

    list.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = `${task[0]} - ${task[1]} times`;
        list.appendChild(li);
    });

    report(`Created ${list.children.length} list items`);
}
