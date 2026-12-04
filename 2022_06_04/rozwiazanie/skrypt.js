let idZamowienia = 0;

function braki() {
    for (let i = 1; i <= 4; i++) {
        const komorka = document.getElementById("ilosc" + i);
        const ilosc = parseInt(komorka.textContent);

        if (ilosc === 0)
            komorka.style.backgroundColor = "red";
        else if (ilosc >= 1 && ilosc <= 5)
            komorka.style.backgroundColor = "yellow";
        else if (ilosc > 5)
            komorka.style.backgroundColor = "honeydew";
    }
}

function aktualizuj(id) {
    const ilosc2 = prompt("Podaj nową ilość");

    document.getElementById(id).textContent = ilosc2;

    braki();
}

function zamow(produkt) {
    idZamowienia++;

    alert("Zamówienie nr: " + idZamowienia + " Produkt: " + produkt);
}

braki();
