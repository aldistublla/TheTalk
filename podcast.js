function hapPodcasts() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";

  faqja.className = "faqja me-slider";

  const titulli = document.createElement("h1");
  titulli.textContent = "Podcasts";
  const shenimi = document.createElement("p");
  shenimi.className = "pa-perfunduar";
  shenimi.textContent = "unfinished..";

  faqja.append(titulli, krijoSlider(), shenimi);
}
