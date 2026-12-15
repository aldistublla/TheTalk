function krijoUpNext() {
  const episodet = [
    {
      titulli: "Hear me out: the first talk",
      pershkrimi: "We sit down for the very first time and talk about everything.",
      kohezgjatja: "45 min",
      ngjyra: "linear-gradient(160deg, #5fc6ec, #1d4e66)"
    },
    {
      titulli: "Music that made us",
      pershkrimi: "The songs that shaped our childhood and why we still play them.",
      kohezgjatja: "38 min",
      ngjyra: "linear-gradient(160deg, #45b3dd, #12303f)"
    },
    {
      titulli: "Sports talk: who is the GOAT?",
      pershkrimi: "A heated debate that nobody wins but everybody enjoys.",
      kohezgjatja: "52 min",
      ngjyra: "linear-gradient(160deg, #2c6e8f, #0b1c24)"
    },
    {
      titulli: "Late night news",
      pershkrimi: "The biggest stories of the week, explained in plain words.",
      kohezgjatja: "29 min",
      ngjyra: "linear-gradient(160deg, #8fdcf5, #2c6e8f)"
    }
  ];

  const seksioni = document.createElement("div");
  seksioni.className = "seksion-episodesh";

  const koka = document.createElement("h2");
  koka.className = "koka-seksionit";
  koka.textContent = "Up Next";

  const rreshti = document.createElement("div");
  rreshti.className = "up-next";

  for (let i = 0; i < episodet.length; i++) {
    const karta = document.createElement("div");
    karta.className = "karta";
    karta.style.background = episodet[i].ngjyra;

    const teksti = document.createElement("div");
    teksti.className = "karta-teksti";

    const titulli = document.createElement("h3");
    titulli.textContent = episodet[i].titulli;

    const pershkrimi = document.createElement("p");
    pershkrimi.textContent = episodet[i].pershkrimi;

    const koha = document.createElement("span");
    koha.className = "karta-koha";
    koha.innerHTML = '<i class="fa-solid fa-play"></i> ' + episodet[i].kohezgjatja;

    teksti.append(titulli, pershkrimi, koha);
    karta.append(teksti);
    rreshti.append(karta);
  }

  seksioni.append(koka, rreshti);
  return seksioni;
}

function krijoLatestEpisodes() {
  const episodet = [
    {
      data: "DEC 15",
      titulli: "Why we started The Talk",
      pershkrimi: "The story behind the podcast and where we want to take it.",
      ngjyra: "#5fc6ec"
    },
    {
      data: "DEC 12",
      titulli: "Student life: the real version",
      pershkrimi: "Exams, deadlines and the coffee that keeps us alive.",
      ngjyra: "#3a8fb7"
    },
    {
      data: "DEC 9",
      titulli: "Radio days",
      pershkrimi: "Why radio never really died and what we still love about it.",
      ngjyra: "#2c6e8f"
    },
    {
      data: "DEC 5",
      titulli: "Hot takes only",
      pershkrimi: "Ten opinions in ten minutes. No excuses, no regrets.",
      ngjyra: "#45b3dd"
    }
  ];

  const seksioni = document.createElement("div");
  seksioni.className = "seksion-episodesh";

  const koka = document.createElement("h2");
  koka.className = "koka-seksionit";
  koka.textContent = "Latest Episodes";

  const lista = document.createElement("div");
  lista.className = "latest";

  for (let i = 0; i < episodet.length; i++) {
    const episodi = document.createElement("div");
    episodi.className = "episodi";

    const katrori = document.createElement("div");
    katrori.className = "episodi-foto";
    katrori.style.background = episodet[i].ngjyra;
    katrori.innerHTML = '<i class="fa-solid fa-microphone"></i>';

    const teksti = document.createElement("div");

    const data = document.createElement("p");
    data.className = "episodi-data";
    data.textContent = episodet[i].data;

    const titulli = document.createElement("h3");
    titulli.textContent = episodet[i].titulli;

    const pershkrimi = document.createElement("p");
    pershkrimi.className = "episodi-pershkrimi";
    pershkrimi.textContent = episodet[i].pershkrimi;

    teksti.append(data, titulli, pershkrimi);
    episodi.append(katrori, teksti);
    lista.append(episodi);
  }

  seksioni.append(koka, lista);
  return seksioni;
}
