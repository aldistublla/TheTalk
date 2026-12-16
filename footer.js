function krijoFooter() {
  const footer = document.createElement("footer");
  footer.className = "footer";

  const teksti = document.createElement("p");
  teksti.textContent = "\u00A9 2026 The Talk | All Rights Reserved";

  const ikonat = document.createElement("div");
  ikonat.className = "footer-ikonat";

  const rrjetet = ["instagram", "facebook", "linkedin"];

  for (let i = 0; i < rrjetet.length; i++) {
    const ikona = document.createElement("span");
    ikona.className = "footer-ikona";
    ikona.innerHTML = '<i class="fa-brands fa-' + rrjetet[i] + '"></i>';
    ikonat.append(ikona);
  }

  footer.append(teksti, ikonat);
  return footer;
}

document.querySelectorAll(".auth-page").forEach(function (faqe) {
  faqe.append(krijoFooter());
});
