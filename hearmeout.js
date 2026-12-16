function hapHearMeOut() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja";

  const titulli = document.createElement("h1");
  titulli.textContent = "Hear me out?!";
  faqja.append(titulli);
}
