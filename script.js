let taskList = [];
let currentTime = 0;
let timerInterval;

const taskListElement = document.getElementById("task-list");
const addTaskButton = document.getElementById("add-task-btn");
const startTimerButton = document.getElementById("start-timer-btn");
const stopTimerButton = document.getElementById("stop-timer-btn");
const resetTimerButton = document.getElementById("reset-timer-btn");
const timerDisplay = document.getElementById("timer-display");

addTaskButton.addEventListener("click", addTask);
startTimerButton.addEventListener("click", startTimer);
stopTimerButton.addEventListener("click", stopTimer);
resetTimerButton.addEventListener("click", resetTimer);

function addTask() {
    const task = prompt("Ingrese la tarea");
    if (task) {
        taskList.push(task);
        renderTaskList();
    }
}

function renderTaskList() {
    taskListElement.innerHTML = "";
    taskList.forEach((task, index) => {
        const taskElement = document.createElement("li");
        taskElement.textContent = task;
        taskListElement.appendChild(taskElement);
    });
}

function startTimer() {
    timerInterval = setInterval(() => {
        currentTime++;
        const hours = Math.floor(currentTime / 3600);
        const minutes = Math.floor((currentTime % 3600) / 60);
        const seconds = currentTime % 60;
        timerDisplay.textContent = `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    clearInterval(timerInterval);
    currentTime = 0;
    timerDisplay.textContent = "00:00:00";
}

function padZero(number) {
    return (number < 10 ? "0" : "") + number;
}