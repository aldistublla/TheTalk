function hapFaqenKryesore() {
  document.getElementById("loginPage").style.display = "none";

  const nav = document.createElement("nav");
  nav.style.width = "150px";
  nav.style.height = "100vh";
  nav.style.borderRight = "1px solid black";

  const menu = document.createElement("ul");
  const faqet = ["Home", "Music", "Sports", "News", "Podcasts", "Radio"];

  for (let i = 0; i < faqet.length; i++) {
    const li = document.createElement("li");
    li.textContent = faqet[i];
    li.style.cursor = "pointer";

    li.addEventListener("click", function () {
      if (faqet[i] === "Home") {
        hapHome();
      } else if (faqet[i] === "Music") {
        hapMusic();
      } else if (faqet[i] === "Sports") {
        hapSports();
      } else if (faqet[i] === "News") {
        hapNews();
      } else if (faqet[i] === "Podcasts") {
        hapPodcasts();
      } else if (faqet[i] === "Radio") {
        hapRadio();
      }
    });

    menu.append(li);
  }

  nav.append(menu);

  const faqja = document.createElement("div");
  faqja.id = "faqja";
  faqja.style.marginLeft = "20px";

  document.body.style.display = "flex";
  document.body.style.margin = "0";
  document.body.append(nav, faqja);

  hapHome();
}

function hapHome() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";

  const titulli = document.createElement("h1");
  titulli.textContent = "The Talk";
  faqja.append(titulli);
}
