function hapMusic() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja me-slider";

  const titulli = document.createElement("h1");
  titulli.textContent = "Music";

  const platformat = [
    {
      emri: "Spotify",
      pershkrimi: "Listen to our playlists and the songs we talk about.",
      ikona: "fa-brands fa-spotify",
      linku: "https://open.spotify.com",
      ngjyra: "linear-gradient(160deg, #1ed760, #0b3d1d)"
    },
    {
      emri: "Apple Music",
      pershkrimi: "Find every song from the show on Apple Music.",
      ikona: "fa-brands fa-apple",
      linku: "https://music.apple.com",
      ngjyra: "linear-gradient(160deg, #fa2d48, #4a0b14)"
    },
    {
      emri: "SoundCloud",
      pershkrimi: "Discover new artists and fresh sounds on SoundCloud.",
      ikona: "fa-brands fa-soundcloud",
      linku: "https://soundcloud.com",
      ngjyra: "linear-gradient(160deg, #ff7a1a, #4d1f00)"
    }
  ];

  const seksioni = document.createElement("div");
  seksioni.className = "seksion-episodesh";

  const koka = document.createElement("h2");
  koka.className = "koka-seksionit";
  koka.textContent = "Listen on";

  const rreshti = document.createElement("div");
  rreshti.className = "muzika";

  for (let i = 0; i < platformat.length; i++) {
    const karta = document.createElement("a");
    karta.className = "karta muzika-karta";
    karta.href = platformat[i].linku;
    karta.target = "_blank";
    karta.style.background = platformat[i].ngjyra;

    const ikona = document.createElement("i");
    ikona.className = platformat[i].ikona + " muzika-ikona";

    const teksti = document.createElement("div");
    teksti.className = "karta-teksti";

    const emri = document.createElement("h3");
    emri.textContent = platformat[i].emri;

    const pershkrimi = document.createElement("p");
    pershkrimi.textContent = platformat[i].pershkrimi;

    const butoni = document.createElement("span");
    butoni.className = "karta-koha";
    butoni.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> Open';

    teksti.append(emri, pershkrimi, butoni);
    karta.append(ikona, teksti);
    rreshti.append(karta);
  }

  seksioni.append(koka, rreshti);
  faqja.append(titulli, seksioni);
}
