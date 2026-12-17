function hapRadio() {
  const faqja = document.getElementById("faqja");
  faqja.textContent = "";
  faqja.className = "faqja me-slider";

  const titulli = document.createElement("h1");
  titulli.textContent = "Radio";

  const radiotBotes = [
    {
      emri: "BBC Radio 1",
      vendi: "United Kingdom",
      linku: "https://www.bbc.co.uk/sounds/play/live/bbc_radio_one",
      ngjyra: "linear-gradient(160deg, #5fc6ec, #1d4e66)"
    },
    {
      emri: "KEXP",
      vendi: "United States",
      linku: "https://www.kexp.org",
      ngjyra: "linear-gradient(160deg, #45b3dd, #12303f)"
    },
    {
      emri: "FIP",
      vendi: "France",
      linku: "https://www.radiofrance.fr/fip",
      ngjyra: "linear-gradient(160deg, #2c6e8f, #0b1c24)"
    },
    {
      emri: "triple j",
      vendi: "Australia",
      linku: "https://www.abc.net.au/triplej",
      ngjyra: "linear-gradient(160deg, #8fdcf5, #2c6e8f)"
    },
    {
      emri: "LOS40",
      vendi: "Spain",
      linku: "https://los40.com",
      ngjyra: "linear-gradient(160deg, #3a8fb7, #0b1c24)"
    },
    {
      emri: "NTS Radio",
      vendi: "United Kingdom",
      linku: "https://www.nts.live",
      ngjyra: "linear-gradient(160deg, #5fc6ec, #12303f)"
    },
    {
      emri: "CBC Radio",
      vendi: "Canada",
      linku: "https://www.cbc.ca/listen/live-radio",
      ngjyra: "linear-gradient(160deg, #45b3dd, #0b1c24)"
    },
    {
      emri: "Radio Swiss Jazz",
      vendi: "Switzerland",
      linku: "https://www.radioswissjazz.ch",
      ngjyra: "linear-gradient(160deg, #2c6e8f, #12303f)"
    }
  ];

  const radiotShqip = [
    {
      emri: "Radio Tirana",
      vendi: "Albania",
      linku: "https://radio.rtsh.al",
      ngjyra: "linear-gradient(160deg, #e41e20, #2a0506)"
    },
    {
      emri: "Top Albania Radio",
      vendi: "Albania",
      linku: "https://www.topalbaniaradio.com",
      ngjyra: "linear-gradient(160deg, #c8191b, #1a0304)"
    },
    {
      emri: "Club FM",
      vendi: "Albania",
      linku: "https://clubfm.al",
      ngjyra: "linear-gradient(160deg, #ff3b3d, #3a0708)"
    },
    {
      emri: "Radio Dukagjini",
      vendi: "Kosovo",
      linku: "https://www.radiodukagjini.com",
      ngjyra: "linear-gradient(160deg, #b01214, #120203)"
    }
  ];

  faqja.append(
    titulli,
    krijoSeksionRadio("Radios around the world", radiotBotes),
    krijoSeksionRadio("Albanian radio", radiotShqip)
  );
}

function krijoSeksionRadio(emriSeksionit, radiot) {
  const seksioni = document.createElement("div");
  seksioni.className = "seksion-episodesh";

  const koka = document.createElement("h2");
  koka.className = "koka-seksionit";
  koka.textContent = emriSeksionit;

  const rreshti = document.createElement("div");
  rreshti.className = "radiot";

  for (let i = 0; i < radiot.length; i++) {
    const karta = document.createElement("a");
    karta.className = "radio-karta";
    karta.href = radiot[i].linku;
    karta.target = "_blank";
    karta.style.background = radiot[i].ngjyra;

    const ikona = document.createElement("i");
    ikona.className = "fa-solid fa-tower-broadcast radio-ikona";

    const emri = document.createElement("h3");
    emri.textContent = radiot[i].emri;

    const vendi = document.createElement("p");
    vendi.textContent = radiot[i].vendi;

    const butoni = document.createElement("span");
    butoni.className = "karta-koha";
    butoni.innerHTML = '<i class="fa-solid fa-play"></i> Listen';

    karta.append(ikona, emri, vendi, butoni);
    rreshti.append(karta);
  }

  seksioni.append(koka, rreshti);
  return seksioni;
}
