const fushatPassword = document.querySelectorAll('input[type="password"]');

fushatPassword.forEach(function (fusha) {
  const mbajtesi = document.createElement("div");
  mbajtesi.className = "password-mbajtesi";

  const butoni = document.createElement("button");
  butoni.type = "button";
  butoni.className = "password-btn";
  butoni.setAttribute("aria-label", "Show password");
  butoni.innerHTML = '<i class="fa-solid fa-eye"></i>';

  butoni.addEventListener("click", function () {
    if (fusha.type === "password") {
      fusha.type = "text";
      butoni.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
      butoni.setAttribute("aria-label", "Hide password");
    } else {
      fusha.type = "password";
      butoni.innerHTML = '<i class="fa-solid fa-eye"></i>';
      butoni.setAttribute("aria-label", "Show password");
    }
  });

  fusha.before(mbajtesi);
  mbajtesi.append(fusha, butoni);
});
