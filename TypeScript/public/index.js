var input = document.getElementById("taskInput");
var button = document.getElementById("addBtn");
var list = document.getElementById("taskList");
button.onclick = function () {
    var task = input.value;
    if (task === "")
        return;
    var li = document.createElement("li");
    li.innerText = task;
    list.appendChild(li);
    input.value = "";
    var delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = function () {
        li.remove();
    };
};
// let updateBtn = document.createElement("button")
// updateBtn.innerText = "Update"
// updateBtn.onclick = function () {
//     let newTask = prompt("Edit task", task)
//     if (newTask !== null && newTask.trim() !== "") {
//     li.firstChild!.textContent = newTask + " "
//     }
// }
// li.appendChild(delBtn)
// li.appendChild(updateBtn)
// }
