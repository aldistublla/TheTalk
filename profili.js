function hapProfili(perdoruesi) {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja profili-faqja";

  const foto = document.createElement("div");
  foto.className = "profili-foto";
  foto.innerHTML = '<i class="fa-solid fa-user"></i>';

  const emri = document.createElement("h1");
  emri.textContent = perdoruesi;

  faqja.append(foto, emri);
}
