const wzrost = document.querySelector("#wzrost");
const suwak = document.querySelector("#suwak");
const szosa = document.querySelector("#szosa");
const trekking = document.querySelector("#trekking");
const wynik = document.querySelector("#wynik");
const komorkaDaty = document.querySelector("#komorkaDaty");

function aktualizujPole() {
    wzrost.value = suwak.value;
}

function obliczRozmiarRamy() {
    let wspolczynnik = 0.26;

    if (szosa.checked) {
        wspolczynnik = 0.3;
    } else if (trekking.checked) {
        wspolczynnik = 0.28;
    }

    const rozmiar = Math.round((wzrost.value * wspolczynnik) / 2.54);

    wynik.textContent = "Zalecany rozmiar ramy to: " + rozmiar + " cali";
}

function wyswietlAktualnaDate() {
    const dzisiaj = new Date();

    //metoda padStart() uzupełnia ciąg znaków zerem z lewej strony, 
    //aż osiągnie długość dwóch znaków.

    const rok = dzisiaj.getFullYear();
    const miesiac = String(dzisiaj.getMonth() + 1).padStart(2, "0");
    const dzien = String(dzisiaj.getDate()).padStart(2, "0");

    komorkaDaty.textContent = `${dzien}.${miesiac}.${rok}`;
}

