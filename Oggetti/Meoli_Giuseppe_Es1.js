/* Esercizio 3:
const dipendenti = [
  { nome: 'Giulia', stipendio: 1800, bonus: 200, erogato: 2, reparto: 'vendite' },
  { nome: 'Matteo', stipendio: 2200, bonus: 300,  erogato: 5, reparto: 'sviluppo' },
  { nome: 'Sara', stipendio: 1900, bonus: 150, erogato: 3, reparto: 'assistenza' },
  { nome: 'Luca', stipendio: 2500, bonus: 400, erogato: 1, reparto: 'sviluppo' },
  { nome: 'Elena', stipendio: 1600, bonus: 100, erogato: 6, reparto: 'vendite' },
];

Dato l’array dei dipendenti crea un nuovo array di dipendenti con una nuova proprietà “stipendioAnnuale” che calcola la somma delle 12 mensilità di stipendio e tutte le volte che è stato erogato il bonus.

Esempio:
stipendio: 1000, bonus 250, erogato: 4
stipendioAnnuale = 13000
*/ 

const dipendenti = [
  { nome: 'Giulia', stipendio: 1800, bonus: 200, erogato: 2, reparto: 'vendite' },
  { nome: 'Matteo', stipendio: 2200, bonus: 300,  erogato: 5, reparto: 'sviluppo' },
  { nome: 'Sara', stipendio: 1900, bonus: 150, erogato: 3, reparto: 'assistenza' },
  { nome: 'Luca', stipendio: 2500, bonus: 400, erogato: 1, reparto: 'sviluppo' },
  { nome: 'Elena', stipendio: 1600, bonus: 100, erogato: 6, reparto: 'vendite' },
];

const calcStipendio = dipendenti.map((dipendenti) => {
  return {
    nome: dipendenti.nome;
    reparto: dipendenti.reparto;
    tot: dipendenti.stipendio * 12 + (dipendenti.bonus * dipendenti.erogato);
  }
});

console.log("Stipendio annuale: " + calcStipendio);