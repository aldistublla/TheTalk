function krijoSlider() {
  const fotot = ["images/slide1.jpg", "images/slide2.jpg", "images/slide3.jpg"];
  let indeksi = 0;

  const slider = document.createElement("div");
  slider.className = "slider";

  const foto = document.createElement("img");
  foto.src = fotot[indeksi];
  foto.alt = "The Talk";

  const majtas = document.createElement("button");
  majtas.className = "slider-btn majtas";
  majtas.textContent = "‹";

  const djathtas = document.createElement("button");
  djathtas.className = "slider-btn djathtas";
  djathtas.textContent = "›";

  function trego() {
    foto.src = fotot[indeksi];
  }

  majtas.addEventListener("click", function () {
    indeksi--;
    if (indeksi < 0) {
      indeksi = fotot.length - 1;
    }
    trego();
  });

  djathtas.addEventListener("click", function () {
    indeksi++;
    if (indeksi >= fotot.length) {
      indeksi = 0;
    }
    trego();
  });

  slider.append(foto, majtas, djathtas);
  return slider;
}
