//your JS code here. If required.
const form = document.querySelector("form");
const username = document.getElementById("username");
const password = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const existing = document.getElementById("existing");

function updateExistingButton() {
    if (localStorage.getItem("username") !== null &&
        localStorage.getItem("password") !== null) {
        existing.style.display = "block";
    } else {
        existing.style.display = "none";
    }
}

updateExistingButton();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (checkbox.checked) {
        localStorage.setItem("username", username.value);
        localStorage.setItem("password", password.value);
    } else {
        localStorage.removeItem("username");
        localStorage.removeItem("password");
    }

    alert(`Logged in as ${username.value}`);

    updateExistingButton();
});

existing.addEventListener("click", function () {
    const savedUsername = localStorage.getItem("username");

    alert(`Logged in as ${savedUsername}`);
});