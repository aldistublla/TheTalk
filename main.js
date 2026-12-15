function hapFaqenKryesore() {
  // hide the login
  document.getElementById("loginPage").style.display = "none";

  // left navbar
  const nav = document.createElement("nav");
  nav.style.width = "150px";
  nav.style.height = "100vh";
  nav.style.borderRight = "1px solid black";

  const menu = document.createElement("ul");
  const faqet = ["Home", "Music", "Sports", "News", "Podcasts", "Radio"];

  for (let i = 0; i < faqet.length; i++) {
    const li = document.createElement("li");
    li.textContent = faqet[i];
    menu.append(li);
  }

  nav.append(menu);

  // title
  const titulli = document.createElement("h1");
  titulli.textContent = "The Talk";
  titulli.style.marginLeft = "20px";

  document.body.style.display = "flex";
  document.body.style.margin = "0";
  document.body.append(nav, titulli);
}
