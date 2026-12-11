
// Display today's date
const today = document.getElementById("today");

today.textContent = new Date().toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric"
});

// Assignment tracker
const form = document.getElementById("assignment-form");
const input = document.getElementById("assignment-input");
const list = document.getElementById("assignment-list");

// Load previously saved assignments
let assignments =
    JSON.parse(localStorage.getItem("assignments")) || [];

function updateAssignments() {
    // Save assignments whenever they change
    localStorage.setItem("assignments", JSON.stringify(assignments));

    list.innerHTML = "";

    if (assignments.length === 0) {
        list.innerHTML =
            '<li class="empty-message">No assignments yet. Add your first one!</li>';
    }

    assignments.forEach((assignment, index) => {
        const item = document.createElement("li");

        if (assignment.done) {
            item.classList.add("assignment-done");
        }

        const name = document.createElement("span");
        name.className = "assignment-name";
        name.textContent = assignment.name;

        const actions = document.createElement("div");
        actions.className = "assignment-actions";

        const completeButton = document.createElement("button");
        completeButton.className = "small-button";
        completeButton.textContent = assignment.done ? "Undo" : "Done";

        completeButton.addEventListener("click", () => {
            assignments[index].done = !assignments[index].done;
            updateAssignments();
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "small-button delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            assignments.splice(index, 1);
            updateAssignments();
        });

        actions.append(completeButton, deleteButton);
        item.append(name, actions);
        list.appendChild(item);
    });

    document.getElementById("total-count").textContent =
        assignments.length;

    document.getElementById("completed-count").textContent =
        assignments.filter(a => a.done).length;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = input.value.trim();

    if (!name) return;

    assignments.push({
        name: name,
        done: false
    });

    input.value = "";
    updateAssignments();
});

// Study timer
let seconds = 25 * 60;
let timerInterval = null;
let sessions = 0;

const display = document.getElementById("timer-display");
const startButton = document.getElementById("start-timer");
const resetButton = document.getElementById("reset-timer");

function updateTimerDisplay() {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    display.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");
}

startButton.addEventListener("click", () => {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
        startButton.textContent = "Resume";
        return;
    }

    startButton.textContent = "Pause";

    timerInterval = setInterval(() => {
        seconds--;
        updateTimerDisplay();

        if (seconds <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            sessions++;
            document.getElementById("session-count").textContent = sessions;
            startButton.textContent = "Start";
            seconds = 25 * 60;
            updateTimerDisplay();
            alert("Great work! Your study session is complete.");
        }
    }, 1000);
});

resetButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    seconds = 25 * 60;
    startButton.textContent = "Start";
    updateTimerDisplay();
});

// Initial display
updateAssignments();
updateTimerDisplay();
