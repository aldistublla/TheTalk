function hapNews() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";

  const titulli = document.createElement("h1");
  titulli.textContent = "News";
  faqja.append(titulli);
}
