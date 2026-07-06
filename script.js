const container  = document.querySelector(".allTask");
const inp = document.querySelector("#task-input");
const cat = document.querySelector("#category");

const form = document.querySelector("#task-form");
const btntheme = document.querySelector(".theme");

let task = [];         
let editCard = null;    


btntheme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

function createTask(taskObj) {
    const card = document.createElement("div");
    card.classList.add("task-card");

    card.setAttribute("data-id", taskObj.id);
    card.setAttribute("data-status", taskObj.status);
    card.setAttribute("data-category", taskObj.category);

    const title = document.createElement("h3");
    title.textContent = taskObj.title;

    const category = document.createElement("p");
    category.classList.add("category-tag");

    category.textContent = taskObj.category;

 
    if (taskObj.status === "completed") {
        title.style.textDecoration = "line-through";
    }

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.setAttribute("data-action", "edit");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("data-action", "delete");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.setAttribute("data-action", "complete");

    const btnContainer = document.createElement("div");
    btnContainer.classList.add("btn-container");
    btnContainer.append(editBtn, deleteBtn, completeBtn);

    card.append(title, category, btnContainer);
    container.append(card);
}


form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = inp.value.trim();
    const val = cat.value;

    if (value === "" || val === "") return; 

    if (editCard) {
  
        editCard.querySelector("h3").textContent = value;
        editCard.querySelector("p").textContent = val;
        editCard.setAttribute("data-category", val);

        const id = Number(editCard.getAttribute("data-id"));
        const taskObj = task.find(t => t.id === id);
        if (taskObj) {
            taskObj.title = value;
            taskObj.category = val;
        }
        saveTask();

        editCard = null;
        inp.value = "";
        cat.value = "";
        return;
    }

    const newTask = {
        id: Date.now(),
        title: value,
        category: val,
        status: "Pending"
    };

    createTask(newTask);
    task.push(newTask);
    saveTask();

    inp.value = "";
    cat.value = "";
});

function saveTask() {
   
    localStorage.setItem("tasks", JSON.stringify(task));
}


function loadTask() {
    const storedTask = localStorage.getItem("tasks");

    if (storedTask) {

        task = JSON.parse(storedTask);
    } else {
        task = [
            {
                id: Date.now(),
                title: "Complete DOM Assignment",
                category: "Study",
                status: "Pending"
            }
        ];

        saveTask();
    }

    task.forEach(t => createTask(t));

}


container.addEventListener("click", (event) => {
    const action = event.target.getAttribute("data-action");
    const card = event.target.closest(".task-card");
    if (!card) return;

    const id = Number(card.getAttribute("data-id"));

    if (action === "delete") {
        card.remove();

        task = task.filter(t => t.id !== id);
        saveTask();
    }

    if (action === "complete") {
        const title = card.querySelector("h3");
        title.style.textDecoration = "line-through";
        card.setAttribute("data-status", "completed");


        const taskObj = task.find(t => t.id === id);
        if (taskObj) taskObj.status = "completed";
        saveTask();
    }

    if (action === "edit") {
        const title = card.querySelector("h3");
        const cat1 = card.querySelector("p");
        inp.value = title.textContent;
        cat.value = cat1.textContent;
        editCard = card;
    }
});


loadTask();




const grandparent = document.querySelector(".grandparent");
const parent = document.querySelector(".parent");
const child = document.querySelector(".child");
const eventLog = document.querySelector("#event-log");
const clearLogBtn = document.querySelector("#clear-log");

function logEvent(message) {
    console.log(message);
    if (!eventLog) return;
    const p = document.createElement("p");
    p.textContent = message;
    eventLog.prepend(p); // naya message sabse upar dikhega
}

// EVENT CAPTURING 
grandparent.addEventListener("click", () => {
    logEvent("🔽 CAPTURING: grandparent");
}, true);

parent.addEventListener("click", () => {
    logEvent("🔽 CAPTURING: parent");
}, true);

child.addEventListener("click", () => {
    logEvent("🔽 CAPTURING: child");
}, true);

// EVENT BUBBLING
child.addEventListener("click", () => {
    logEvent("🔼 BUBBLING: child");
});

parent.addEventListener("click", () => {
    logEvent("🔼 BUBBLING: parent");
});

grandparent.addEventListener("click", () => {
    logEvent("🔼 BUBBLING: grandparent");
});

if (clearLogBtn) {
    clearLogBtn.addEventListener("click", () => {
        eventLog.innerHTML = "";
    });
}