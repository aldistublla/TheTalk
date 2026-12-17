function hapFaqenKryesore(perdoruesi) {
  document.getElementById("loginPage").style.display = "none";

  const nav = document.createElement("nav");
  nav.className = "navbar";

  const brand = document.createElement("p");
  brand.className = "navbar-brand";
  brand.textContent = "The Talk";

  const menu = document.createElement("ul");
  const faqet = ["Home", "Music", "Sports", "News", "Podcasts", "Radio", "Hear me out?!"];

  for (let i = 0; i < faqet.length; i++) {
    const li = document.createElement("li");
    li.textContent = faqet[i];

    if (faqet[i] === "Hear me out?!") {
      li.className = "hear-me-out";
      li.innerHTML = '<i class="fa-solid fa-microphone"></i> Hear me out?!';
    }

    if (i === 0) {
      li.classList.add("aktive");
    }

    li.addEventListener("click", function () {
      const teGjitha = document.querySelectorAll(".navbar li");
      teGjitha.forEach(function (el) {
        el.classList.remove("aktive");
      });
      li.classList.add("aktive");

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
      } else if (faqet[i] === "Hear me out?!") {
        hapSoon();
      }
    });

    menu.append(li);
  }

  const fundi = document.createElement("div");
  fundi.className = "navbar-fundi";

  const profili = document.createElement("button");
  profili.className = "navbar-btn profili";
  profili.innerHTML = '<i class="fa-solid fa-user"></i> Profile';

  profili.addEventListener("click", function () {
    const teGjitha = document.querySelectorAll(".navbar li");
    teGjitha.forEach(function (el) {
      el.classList.remove("aktive");
    });
    hapProfili(perdoruesi);
  });

  const dalja = document.createElement("button");
  dalja.className = "navbar-btn dalja";
  dalja.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i> Log out';

  dalja.addEventListener("click", function () {
    nav.remove();
    permbajtja.remove();
    document.body.classList.remove("front-page");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("message").textContent = "";
    document.getElementById("loginPage").style.display = "flex";
  });

  fundi.append(profili, dalja);

  nav.append(brand, menu, fundi);

  const faqja = document.createElement("div");
  faqja.id = "faqja";
  faqja.className = "faqja";

  const permbajtja = document.createElement("div");
  permbajtja.className = "permbajtja";
  permbajtja.append(faqja, krijoFooter());

  document.body.classList.add("front-page");
  document.body.append(nav, permbajtja);

  hapHome();
}

function hapHome() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";

  faqja.className = "faqja me-slider";

  const titulli = document.createElement("h1");
  titulli.textContent = "The Talk";
  const butoni = document.createElement("button");
  butoni.className = "butoni-se-shpejti";
  butoni.textContent = "coming soon...";
  butoni.disabled = true;

  const emri = document.createElement("p");
  emri.className = "emri-butonit";
  emri.textContent = "Hear me out?!";

  const seksioni = document.createElement("div");
  seksioni.className = "seksioni-butonit";
  seksioni.append(emri, butoni);

  faqja.append(titulli, krijoSlider(), seksioni, krijoUpNext(), krijoLatestEpisodes());
}
