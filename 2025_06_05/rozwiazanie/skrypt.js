function oblicz() {
    const plik = document.getElementById("plik").files[0];
    const kopie = document.getElementById("liczba").value;
    const rodzaj = document.querySelector('input[name="papier"]:checked').value;

    rodzaj === "blyszczacy" ? cenaJednostkowa = 1.5 : cenaJednostkowa = 2;

    const cenaCalkowita = kopie * cenaJednostkowa;

    const blok = document.getElementById("wynik");

    const obraz = document.createElement("img");
    obraz.src = "img/" + plik.name;

    const paragrafKopie = document.createElement("p");
    paragrafKopie.textContent = "Liczba kopii: " + kopie;

    const paragrafCena = document.createElement("p");
    paragrafCena.textContent = "Cena: " + cenaCalkowita + " zł";

    blok.appendChild(obraz);
    blok.appendChild(paragrafKopie);
    blok.appendChild(paragrafCena);
}
