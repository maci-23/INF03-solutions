function oblicz() {
    const peeling = document.getElementById("peeling");
    const maska = document.getElementById("maska");
    const masaz = document.getElementById("masaz");
    const makijaz = document.getElementById("makijaz");
    const wynik = document.getElementById("wynik");

    let suma = 0;

    if (peeling.checked) suma += 45;
    if (maska.checked) suma += 30;
    if (masaz.checked) suma += 20;
    if (makijaz.checked) suma += 50;

    wynik.textContent = `Cena zabiegów: ${suma}`;
}