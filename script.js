const button = document.getElementById("actionBtn");
const message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent = "🎉 Button clicked successfully!";
});
