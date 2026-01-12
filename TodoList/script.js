// Récupération des éléments HTML
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const welcomeMessage = document.getElementById("welcome-message");

// Compteur de tâches
let taskCount = 0;

// Mettre à jour le compteur
function updateCounter() {
    taskCounter.textContent = `Total des tâches : ${taskCount}`;
}

// Afficher / masquer le message de bienvenue
function toggleWelcomeMessage() {
    if (taskCount === 0) {
        welcomeMessage.style.display = "block";
    } else {
        welcomeMessage.style.display = "none";
    }
}

// Ajouter une tâche
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    // Création de la tâche
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    // Actions (modifier / supprimer)
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    // Bouton modifier
    const editBtn = document.createElement("button");
    editBtn.textContent = "Modifier";
    editBtn.className = "edit-btn";

    editBtn.addEventListener("click", () => {
        if (editBtn.textContent === "Modifier") {
            const inputEdit = document.createElement("input");
            inputEdit.type = "text";
            inputEdit.value = span.textContent;

            li.replaceChild(inputEdit, span);
            editBtn.textContent = "Sauvegarder";

            inputEdit.focus();
        } else {
            const newText = li.querySelector("input").value.trim();
            if (newText !== "") {
                span.textContent = newText;
                li.replaceChild(span, li.querySelector("input"));
                editBtn.textContent = "Modifier";
            }
        }
    });

    // Bouton supprimer
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Supprimer";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
        li.remove();
        taskCount--;
        updateCounter();
        toggleWelcomeMessage();
    });

    // Assemblage
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actionsDiv);
    taskList.appendChild(li);

    // Mise à jour
    taskInput.value = "";
    taskCount++;
    updateCounter();
    toggleWelcomeMessage();
}

// Événement bouton ajouter
addTaskBtn.addEventListener("click", addTask);

// Ajouter avec la touche Entrée
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Initialisation
updateCounter();
toggleWelcomeMessage();
