const todoInput = document.getElementById("todoInput");

const addBtn = document.getElementById("addBtn");

const todoList = document.getElementById("todoList");

/* JSON STORAGE */

let todos = JSON.parse(
    localStorage.getItem("todos")
) || [];

/* DISPLAY TODOS */

displayTodos();

/* ADD TASK */

addBtn.addEventListener("click", addTodo);

/* ENTER KEY */

todoInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTodo();
    }

});

/* ADD FUNCTION */

function addTodo(){

    const task = todoInput.value.trim();

    if(task === ""){

        alert("Please enter a task");

        return;
    }

    const todo = {

        id: Date.now(),

        task: task,

        status: "Active"
    };

    todos.push(todo);

    saveTodos();

    displayTodos();

    todoInput.value = "";
}

/* DISPLAY FUNCTION */

function displayTodos(){

    todoList.innerHTML = "";

    todos.forEach((todo) => {

        /* CARD */

        const card = document.createElement("div");

        card.classList.add("todo-card");

        /* LEFT */

        const left = document.createElement("div");

        left.classList.add("left");

        /* TASK */

        const task = document.createElement("h3");

        task.classList.add("task");

        task.innerText = todo.task;

        /* STATUS */

        const status = document.createElement("p");

        status.classList.add("status");

        status.innerText = todo.status;

        /* STATUS STYLE */

        if(todo.status === "Active"){

            status.classList.add("active");

        }else{

            status.classList.add("deactive");

            task.classList.add("deactive");
        }

        left.appendChild(task);

        left.appendChild(status);

        /* ACTIONS */

        const actions = document.createElement("div");

        actions.classList.add("actions");

        /* ACTIVE BUTTON */

        const activeBtn = document.createElement("button");

        activeBtn.innerHTML =
        '<i class="fa-solid fa-check"></i>';

        activeBtn.classList.add("activate-btn");

        activeBtn.addEventListener("click", () => {

            todo.status = "Active";

            saveTodos();

            displayTodos();
        });

        /* DEACTIVE BUTTON */

        const deactiveBtn = document.createElement("button");

        deactiveBtn.innerHTML =
        '<i class="fa-solid fa-ban"></i>';

        deactiveBtn.classList.add("deactivate-btn");

        deactiveBtn.addEventListener("click", () => {

            todo.status = "Deactive";

            saveTodos();

            displayTodos();
        });

        /* EDIT BUTTON */

        const editBtn = document.createElement("button");

        editBtn.innerHTML =
        '<i class="fa-solid fa-pen"></i>';

        editBtn.classList.add("edit-btn");

        editBtn.addEventListener("click", () => {

            const updatedTask = prompt(
                "Edit your task",
                todo.task
            );

            if(updatedTask !== null &&
               updatedTask.trim() !== ""){

                todo.task = updatedTask;

                saveTodos();

                displayTodos();
            }

        });

        /* DELETE BUTTON */

        const deleteBtn = document.createElement("button");

        deleteBtn.innerHTML =
        '<i class="fa-solid fa-trash"></i>';

        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", () => {

            todos = todos.filter(
                (item) => item.id !== todo.id
            );

            saveTodos();

            displayTodos();
        });

        /* APPEND BUTTONS */

        actions.appendChild(activeBtn);

        actions.appendChild(deactiveBtn);

        actions.appendChild(editBtn);

        actions.appendChild(deleteBtn);

        /* APPEND ALL */

        card.appendChild(left);

        card.appendChild(actions);

        todoList.appendChild(card);

    });

}

/* SAVE JSON */

function saveTodos(){

    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );
}