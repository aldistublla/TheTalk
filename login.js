document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (username === "admin" && password === "1234") {
      message.textContent = "Incorrect Login";
    } else {
      message.textContent = "Wrong username or password";
    }
  });
