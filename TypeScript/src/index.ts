    let input = document.getElementById("taskInput") as HTMLInputElement
    let button = document.getElementById("addBtn") as HTMLButtonElement
    let list = document.getElementById("taskList") as HTMLUListElement

    button.onclick = function () {
    let task = input.value
    if (task === "") return

    let li = document.createElement("li")
    li.innerText = task 
    list.appendChild(li)
    input.value = ""
    
    let delBtn = document.createElement("button")
    delBtn.innerText = "Delete"
    delBtn.onclick = function () {
        li.remove()
    }}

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
