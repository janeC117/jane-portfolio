function validateForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var message = document.getElementById("message").value;

  document.getElementById("nameError").style.display = "none";
  document.getElementById("emailError").style.display = "none";
  document.getElementById("phoneError").style.display = "none";
  document.getElementById("messageError").style.display = "none";

  var isValid = true;

  if (name == "") {
    document.getElementById("nameError").style.display = "block";
    isValid = false;
  }

  if (email == "" || !email.includes("@")) {
    document.getElementById("emailError").style.display = "block";
    isValid = false;
  }
  if (phone == "") {
    document.getElementById("phoneError").style.display = "block";
    isValid = false;
  } else {
    for (var i = 0; i < phone.length; i++) {
      if (phone[i] < "0" || phone[i] > "9") {
        document.getElementById("phoneError").style.display = "block";
        isValid = false;
        break;
      }
    }
  }
  if (message == "") {
    document.getElementById("messageError").style.display = "block";
    isValid = false;
  }
  if (isValid) {
    document.getElementById("successMsg").style.display = "block";
    document.getElementById("contactForm").reset();
  }

  return false;
}

var tasks = [];
var idCounter = 0;

function addTask() {
  var input = document.getElementById("taskInput");
  var taskText = input.value;

  if (taskText == "") {
    alert("Please enter a task.");
    return;
  }

  var task = {
    id: idCounter,
    text: taskText,
    completed: false,
  };

  idCounter++;
  tasks.push(task);
  input.value = "";
  renderTasks();
}

function completeTask(id) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id == id) {
      if (tasks[i].completed == false) {
        tasks[i].completed = true;
      } else {
        tasks[i].completed = false;
      }
    }
  }
  renderTasks();
}

function deleteTask(id) {
  var newTasks = [];
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id != id) {
      newTasks.push(tasks[i]);
    }
  }
  tasks = newTasks;
  renderTasks();
}

function renderTasks() {
  var taskList = document.getElementById("taskList");
  var taskCount = document.getElementById("taskCount");

  if (taskCount != null) {
    taskCount.innerHTML = tasks.length;
  }

  if (taskList == null) {
    return;
  }

  if (tasks.length == 0) {
    taskList.innerHTML = "<p>No tasks added yet.</p>";
    return;
  }

  var html = "";

  for (var i = 0; i < tasks.length; i++) {
    var task = tasks[i];
    var style = "";

    if (task.completed == true) {
      style = "text-decoration: line-through; opacity: 0.5;";
    }

    html +=
      "<div class='task-item'>" +
      "<span style='" +
      style +
      "'>" +
      task.text +
      "</span>" +
      "<button onclick='completeTask(" +
      task.id +
      ")'>Done</button>" +
      "<button onclick='deleteTask(" +
      task.id +
      ")'>Delete</button>" +
      "</div>";
  }
  taskList.innerHTML = html;
}
