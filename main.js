// Add a "checked" symbol when clicking on a list item
list = document.querySelector('ul');

list.addEventListener('click', function (event) {
  if (event.target.tagName === 'LI') {
    event.target.classList.toggle('checked');
    updateCompleted();
  }
});

list.addEventListener('dblclick', function (event) {
  if (event.target.tagName === 'LI') {
    newValue = prompt("Update Task Name");
    event.target.innerText = newValue;
  };
});

// Create a new list item when clicking on the "Add" button
function newElement() {
  li = document.createElement("li");
  inputValue = document.getElementById("myInput").value;
  li.textContent = inputValue;
  if (inputValue === '') {
    alert("Please Enter a Task Name!");
  } else {
    document.getElementById("myUL").appendChild(li);
  }
  document.getElementById("myInput").value = "";

  span = document.createElement("span");
  span.className = "close";
  span.textContent = "\u00D7";
  li.appendChild(span);

  updateTotal();
  close = document.getElementsByClassName("close");

  for (i = 0; i < close.length; i++) {
    close[i].onclick = function () {
      div = this.parentElement;
      list.removeChild(div);
      updateTotal();
      updateCompleted();
    };
  };
};

function deleteAll() {
  check_task = document.getElementsByClassName("checked")
  if (check_task.length == 0) {
    alert("Please Mark a Task as Complete")
  }
  else {
    for (i = check_task.length - 1; i >= 0; i--) {
      list.removeChild(check_task[i]);
      updateTotal();
      updateCompleted();
    };
    alert("All Completed Tasks Have Been Deleted");
  };
};

function updateTotal() {
  total_length = document.getElementsByTagName("li").length;
  task = document.getElementById("total_task");
  task.textContent = total_length;
};

function updateCompleted() {
  completed = document.getElementsByClassName('checked').length;
  document.getElementById("completed_task").textContent = completed;
};