const obrazGlowny = document.getElementById("obraz");
const blokOkna = document.getElementById("okno");
const obrazOkna = document.getElementById("obrazOkno");

function podmien(miniatura) {
    obrazGlowny.src = miniatura;
}

function otworzOkno() {
    blokOkna.style.display = "block";
    
    obrazOkna.src = obrazGlowny.src;
}

function zamknij() {
    blokOkna.style.display = "none";
}
