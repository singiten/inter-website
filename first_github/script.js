function changeMessage() {
    const message = document.getElementById("message");
    message.textContent = "You clicked the button! Nice job.";
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}
