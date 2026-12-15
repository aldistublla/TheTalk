function krijoSlider() {
  const fotot = ["images/slide1.jpg", "images/slide2.jpg", "images/slide3.jpg"];
  let indeksi = 0;

  const mbajtesi = document.createElement("div");
  mbajtesi.className = "slider-mbajtesi";

  const slider = document.createElement("div");
  slider.className = "slider";

  const foto = document.createElement("img");
  foto.src = fotot[indeksi];
  foto.alt = "The Talk";

  const majtas = document.createElement("button");
  majtas.className = "slider-btn majtas";
  majtas.setAttribute("aria-label", "Previous");

  const djathtas = document.createElement("button");
  djathtas.className = "slider-btn djathtas";
  djathtas.setAttribute("aria-label", "Next");

  const pikat = document.createElement("div");
  pikat.className = "slider-pikat";

  for (let i = 0; i < fotot.length; i++) {
    const pika = document.createElement("button");
    pika.className = "pika";
    pika.setAttribute("aria-label", "Foto " + (i + 1));
    pika.addEventListener("click", function () {
      indeksi = i;
      trego();
    });
    pikat.append(pika);
  }

  function trego() {
    foto.src = fotot[indeksi];
    const teGjithaPikat = pikat.querySelectorAll(".pika");
    teGjithaPikat.forEach(function (pika, i) {
      pika.classList.toggle("aktive", i === indeksi);
    });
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
  mbajtesi.append(slider, pikat);
  trego();
  return mbajtesi;
}
