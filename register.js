document.getElementById("toRegister").addEventListener("click", function () {
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("registerPage").style.display = "flex";
});

document.getElementById("toLogin").addEventListener("click", function () {
  document.getElementById("registerPage").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
});

document
  .getElementById("registerForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("regUsername").value;
    const password = document.getElementById("regPassword").value;
    const password2 = document.getElementById("regPassword2").value;
    const message = document.getElementById("regMessage");

    const users = JSON.parse(localStorage.getItem("users")) || {};

    if (password !== password2) {
      message.textContent = "Passwords do not match";
    } else if (users[username] || username === "admin") {
      message.textContent = "Username already taken";
    } else {
      users[username] = password;
      localStorage.setItem("users", JSON.stringify(users));
      document.getElementById("registerPage").style.display = "none";
      hapFaqenKryesore(username);
    }
  });
