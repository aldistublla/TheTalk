function hapSports() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja";

  const titulli = document.createElement("h1");
  titulli.textContent = "Sports";
  faqja.append(titulli);
}
