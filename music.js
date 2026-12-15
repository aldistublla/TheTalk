function hapMusic() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja";

  const titulli = document.createElement("h1");
  titulli.textContent = "Music";
  faqja.append(titulli);
}
