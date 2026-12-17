function hapSports() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja";

  const titulli = document.createElement("h1");
  titulli.textContent = "Sports";
  const shenimi = document.createElement("p");
  shenimi.className = "pa-perfunduar";
  shenimi.textContent = "unfinished..";

  faqja.append(titulli, shenimi);
}
