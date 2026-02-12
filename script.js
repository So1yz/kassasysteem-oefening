// BTW percentage
const BTW = 0.21;
let totaal = 0;

// Bereken functie
function bereken(prijs, aantal) {
  return prijs * aantal * (1 + BTW);
}

// DOM elementen
const prijsInput = document.querySelector("#prijs");
const aantalInput = document.querySelector("#aantal");
const berekenBtn = document.querySelector("#bereken");
const meldingEl = document.querySelector("#melding");
const totaalEl = document.querySelector("#totaal");

// Click event
berekenBtn.addEventListener("click", () => {
  const prijs = Number(prijsInput.value);
  const aantal = Number(aantalInput.value);

  // Lege invoer check
  if (!prijsInput.value || !aantalInput.value) {
    meldingEl.textContent = "Vul alles in, geen magie hier.";
    totaalEl.textContent = "";
    return;
  }

  // Geldige invoer check
  if (Number.isNaN(prijs) || Number.isNaN(aantal) || prijs < 0 || aantal <= 0) {
    meldingEl.textContent =
      "Gebruik geldige nummers (prijs ≥ 0, aantal > 0).";
    totaalEl.textContent = "";
    return;
  }

  // Berekenen
  totaal = bereken(prijs, aantal);

  // Toon resultaat
  meldingEl.textContent = "";
  totaalEl.textContent =
    "Totaal (incl. btw): €" + totaal.toFixed(2);

  // Opslaan als JSON (console)
  const berekening = {
    prijs,
    aantal,
    totaal: Number(totaal.toFixed(2))
  };

  console.log(JSON.stringify(berekening));
});
