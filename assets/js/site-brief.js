"use strict";

const fields = {
  goal: {
    call: "Vizitatorul să poată suna sau trimite un mesaj fără să caute datele de contact.",
    visit: "Vizitatorul să găsească programul, adresa și indicațiile de acces.",
    book: "Vizitatorul să poată începe o programare. Stabilim dacă e suficient un contact direct sau merită un calendar."
  },
  scope: {
    one: "Un serviciu principal sau câteva servicii similare: pornesc cu o singură pagină.",
    many: "Mai multe servicii distincte: o pagină de prezentare și pagini separate unde explicațiile sunt utile.",
    unsure: "Încep cu o listă de servicii. Separ paginile doar dacă oamenii au întrebări diferite despre fiecare."
  },
  area: {
    local: "Afișez locația și programul, plus un link pentru indicații.",
    travel: "Spun clar în ce localități sau zone mă deplasez; nu trebuie afișat un sediu pe care clienții nu îl vizitează.",
    remote: "Explic unde lucrez și, dacă ofer servicii online, cum începe colaborarea de la distanță."
  },
  assets: {
    ready: "Am fotografii și texte; verific ce pot folosi pe site și ce informații trebuie actualizate.",
    some: "Am câteva materiale; listez ce poze sau informații lipsesc înainte de realizare.",
    none: "Am nevoie de ajutor la structură și la texte. Pregătesc o listă de servicii și stabilim de ce poze avem nevoie."
  },
  updates: {
    rare: "Informațiile se schimbă rar; vreau să știu cât costă o modificare la cerere.",
    often: "Vreau să actualizez singur informațiile frecvente; includ o variantă ușor de editat în ofertă.",
    unsure: "Vreau să compar o soluție simplă cu una pe care o pot actualiza singur."
  }
};
const form = document.getElementById("brief-form");
const result = document.getElementById("brief-result");
const resultTitle = document.getElementById("result-title");
const summary = document.getElementById("result-summary");
const output = document.getElementById("result-copy");
const copyStatus = document.getElementById("copy-status");

function clearResult() {
  result.hidden = true;
  summary.textContent = "";
  output.value = "";
  copyStatus.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const keys = Object.keys(fields);
  if (!keys.every((key) => Object.hasOwn(fields[key], data.get(key)))) return;

  if (data.get("scope") === "many") {
    summary.textContent = "Aș începe cu o pagină principală și aș separa serviciile care au explicații sau fotografii distincte.";
  } else if (data.get("scope") === "one") {
    summary.textContent = "Aș începe cu o singură pagină, cu serviciile, informațiile esențiale și o acțiune clară.";
  } else {
    summary.textContent = "Aș porni de la o listă scurtă de servicii înainte să aleg numărul de pagini.";
  }

  output.value = ["Brief pentru un site de prezentare", ...keys.map((key) => "• " + fields[key][data.get(key)]), "", "Aș vrea o ofertă cu realizarea, costurile recurente și opțiunile de actualizare separate."].join("\n");
  copyStatus.textContent = "";
  result.hidden = false;
  resultTitle.focus();
});

form.addEventListener("change", clearResult);
form.addEventListener("reset", clearResult);
document.getElementById("copy-brief").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    copyStatus.textContent = "Brief copiat. Îl poți lipi unde vrei.";
  } catch {
    output.focus();
    output.select();
    copyStatus.textContent = "Textul este selectat. Copiază-l manual.";
  }
});
form.hidden = false;
