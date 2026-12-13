function pokazWzory() {
    const blokWzorow = document.getElementById("wzory");

    for (let i = 1; i <= 10; i++) {
        const obraz = document.createElement("img");

        obraz.src = `img/${i}.jpg`;
        obraz.alt = "wzory";
        obraz.classList.add("wzory");
        obraz.title = i;

        blokWzorow.appendChild(obraz);
    }
}

function zmienSekcje(idSekcji, idPrzycisku) {
    const sekcje = document.querySelectorAll("main section");
    const przyciski = document.querySelectorAll("nav button");
    const wybranaSekcja = document.getElementById(idSekcji);
    const wybranyPrzycisk = document.getElementById(idPrzycisku);

    sekcje.forEach(sekcja => sekcja.style.display = "none");
    przyciski.forEach(przycisk => przycisk.style.backgroundColor = "Crimson");

    wybranaSekcja.style.display = "block";
    wybranyPrzycisk.style.backgroundColor = "Salmon";
}