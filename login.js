document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    const users = JSON.parse(localStorage.getItem("users")) || {};

    if (
      (username === "admin" && password === "1234") ||
      users[username] === password
    ) {
      hapFaqenKryesore(username);
    } else {
      message.textContent = "Wrong username or password";
    }
  });
