function hapSoon() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja soon";

  const teksti = document.createElement("h1");
  teksti.textContent = "Coming Soon...";
  faqja.append(teksti);
}
