/*
Data una lista di utenti e le loro relative proprità: Nome, Cognome, Regione
Crei un oggetto dove i campi sono i nomi delle regioni che compaiono e il valore è il num di volte che compaiono all'interno dell'array degli utenti
*/

const utenti = [
  { nome: 'Anna', cognome: 'Bianchi', regione: "Veneto" },
  { nome: 'Luca', cognome: 'Verdi', regione: "Veneto" },
  { nome: 'Sara', cognome: 'Neri', regione: "Umbria" },
  { nome: 'Marco', cognome: 'Gialli', regione: "Lombardia" },
  { nome: 'Elena', cognome: 'Blu', regione: "Piemonte" },
];

const result = utenti.reduce((acc, { regione }) => {
  if (typeof acc[regione] === "undefined") {
    // se la regione non esiste ancora, la creo e la imposto a 1
    return {
      ...acc,
      [regione]: 1
    };
  } else {
    // se esiste già, la incremento di 1
    return {
      ...acc,
      [regione]: acc[regione] + 1
    };
  }
}, {});

console.log(result);