function hapPodcasts() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";

  faqja.className = "faqja me-slider";

  const titulli = document.createElement("h1");
  titulli.textContent = "Podcasts";
  faqja.append(titulli, krijoSlider());
}
